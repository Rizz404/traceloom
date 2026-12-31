import { type Located, unsupported } from "../errors";
import { type Code, defaultOf, type Flow, type LocalVar, machineName, shown, signature, type Typed } from "./check";
import { Expressions } from "./expressions";
import { makeMethod, readType, readTypeParameters } from "./library";
import type { Block, Case, ClassNode, Declarator, Expr, MethodNode, Pattern, Program, Stmt } from "./parse";
import type { Position } from "./tokens";
import {
  type Access,
  ArrayType,
  CHAR,
  ClassInfo,
  ClassType,
  core,
  erased,
  type FieldInfo,
  functionOf,
  inherited,
  InferVar,
  INT,
  isReference,
  isString,
  isSubtype,
  type MethodInfo,
  methodsOf,
  NULL,
  objectType,
  sameParameters,
  settle,
  stringType,
  type Type,
  typeName,
  type TypeVar,
  unboxed,
  UNKNOWN,
  upperOf,
  VOID,
} from "./types";
import { Arr, type Exc, type Frame, type Inst, type Str, Throw, type Value } from "./values";

export interface Jump {
  kind: "break" | "continue" | "return" | "yield";
  label: string | null;
}

/** Runs a statement. A jump travels outward until something takes it. */
export type Exec = (f: Frame) => Jump | null;

/** What a `break` or `continue` can aim at. */
interface Target {
  kind: "loop" | "switch" | "label" | "expression";
  labels: string[];
  breaks: Flow | null;
  continues: Flow | null;
}

type Of<T extends Stmt["type"]> = Extract<Stmt, { type: T }>;
type SwitchNode = Extract<Expr, { type: "Switch" }>;

const RETURN: Jump = { kind: "return", label: null };
const YIELD: Jump = { kind: "yield", label: null };
const nothing: Exec = () => null;

const accessRank: Record<Access, number> = { private: 0, "": 1, protected: 2, public: 3 };

const isConstantShape = (e: Expr): boolean => {
  switch (e.type) {
    case "Literal":
      return e.kind !== "null";
    case "Name":
      return true;
    case "Field":
      return isConstantShape(e.object);
    case "Unary":
      return isConstantShape(e.value);
    case "Cast":
      return !e.to.dims && isConstantShape(e.value);
    case "Binary":
      return isConstantShape(e.left) && isConstantShape(e.right);
    case "Conditional":
      return isConstantShape(e.test) && isConstantShape(e.then) && isConstantShape(e.otherwise);
    default:
      return false;
  }
};

/** Turns the program into functions that run it, and refuses what javac refuses. */
export class Compiler extends Expressions {
  private readonly targets: Target[] = [];
  private methodVars: TypeVar[] = [];
  private yields: { v: Typed; put: { run: ((f: Frame) => Value) | null } }[] = [];
  private yieldTarget: Type | null = null;
  /** Pattern variables that the statement before made for the rest of its block. */
  private introduced: LocalVar[] = [];
  /** Final fields without a value, while the code that must give them one is read. */
  private blanks = new Map<FieldInfo, LocalVar>();
  private serial = 0;

  // ------------------------------------------------------------ program

  program(program: Program, needsMain: boolean): { cls: ClassInfo; main: MethodInfo | null } {
    const { members } = program;
    const isCompact = !members.length || members.some((m) => m.type !== "ClassNode");
    this.imports(program, isCompact);
    const all: ClassInfo[] = [];
    let cls: ClassInfo;
    if (isCompact) {
      const at: Position = members[0] ?? { start: 0, end: 0, loc: { start: { line: 1, column: 0 } } };
      const node: ClassNode = {
        start: at.start,
        end: at.start,
        loc: at.loc,
        type: "ClassNode",
        kind: "class",
        modifiers: new Set(["final"]),
        name: "Main",
        typeParameters: [],
        parent: null,
        interfaces: [],
        constants: [],
        components: [],
        members,
      };
      cls = this.declareClass(node, null, "Main", "Main", all);
      cls.isImplicit = true;
      this.top.set("Main", cls);
      this.finish(all);
    } else {
      for (const node of members as ClassNode[]) {
        if (this.top.has(node.name)) this.fail(`class ${node.name} is already defined`, node);
        this.top.set(node.name, this.declareClass(node, null, node.name, node.name, all));
      }
      const isMain = (c: ClassInfo) => c.node!.members.some((m) => m.type === "MethodNode" && m.name === "main");
      const classes = [...this.top.values()];
      cls = classes.find(isMain) ?? classes[0];
      this.rt.mainClass = cls;
      this.finish(all);
    }
    const candidates = cls.methods.filter((m) => m.name === "main" && m.params.length < 2);
    const main = candidates.find((m) => m.params.length === 1 && typeName(m.params[0]) === "String[]") ?? candidates.find((m) => !m.params.length) ?? null;
    if (!main && needsMain)
      this.fail(
        isCompact ? "the program needs a main method: void main() { ... }" : `main method not found in class ${cls.name}: public static void main(String[] args)`,
        members[0] ?? { loc: { start: { line: 1, column: 0 } } },
      );
    return { cls, main };
  }

  /** Compiles an expression, or a block with a `return`, that runs after the program. */
  result(node: Expr | Block, cls: ClassInfo): { type: Type; slots: { size: number }; run: (f: Frame) => Value } {
    this.importAll();
    this.cls = cls;
    const slots = { size: 0 };
    this.code = this.newCode(!cls.isImplicit, slots, null);
    this.enterMethod();
    if (node.type !== "Block") {
      const v = this.value(node);
      return { type: v.type, slots, run: v.run };
    }
    const run = this.block(node);
    const [first] = this.code.found;
    return {
      type: first ?? VOID,
      slots,
      run: (f) => {
        run(f);
        return f.result;
      },
    };
  }

  private newCode(isStatic: boolean, slots: { size: number }, returns: Type | null): Code {
    return { kind: "method", parent: null, cls: this.cls, isStatic, slots, captures: [], returns, found: [], loops: 0 };
  }

  private enterMethod(): void {
    this.flow = this.vars.length ? this.copyFlow(this.flow) : { isVoid: false, assigned: new Set(), touched: new Set() };
    this.isAlive = true;
    this.thrown = [];
  }

  // ------------------------------------------------------------ classes

  declareClass(node: ClassNode, outer: ClassInfo | null, name: string, fullName: string, all: ClassInfo[] = []): ClassInfo {
    const info = new ClassInfo(name, fullName, false);
    const { modifiers, kind } = node;
    info.kind = kind;
    info.isAbstract = kind === "interface" || modifiers.has("abstract");
    info.isFinal = modifiers.has("final") || kind === "record" || kind === "enum";
    info.isSealed = modifiers.has("sealed");
    info.isStatic = !outer || kind !== "class" || modifiers.has("static") || outer.kind === "interface";
    info.access = (["public", "protected", "private"] as const).find((m) => modifiers.has(m)) ?? "";
    info.params = readTypeParameters(node.typeParameters);
    info.outer = outer;
    info.node = node;
    all.push(info);
    for (const m of node.members)
      if (m.type === "ClassNode") {
        if (info.nested.has(m.name)) this.fail(`class ${m.name} is already defined`, m);
        info.nested.set(m.name, this.declareClass(m, info, m.name, `${fullName}$${m.name}`, all));
      }
    return info;
  }

  /** Reads headers, then members, then code, because each step needs the one before of all classes. */
  private finish(all: ClassInfo[], base?: ClassType): void {
    const kept = { cls: this.cls, code: this.code, methodVars: this.methodVars };
    const each = (step: (info: ClassInfo) => void) => {
      for (const info of all) {
        this.cls = info;
        step(info);
      }
    };
    this.methodVars = [];
    each((info) => this.header(info, base));
    each((info) => this.checkCycle(info));
    each((info) => this.members(info));
    each((info) => this.layout(info));
    for (let i = 0; i < 2; i++) each((info) => this.constants(info));
    each((info) => this.checkMembers(info));
    each((info) => this.bodies(info));
    Object.assign(this, kept);
  }

  protected typeVar(name: string): TypeVar | undefined {
    const own = this.methodVars.find((v) => v.name === name);
    if (own) return own;
    for (let c: ClassInfo | null = this.cls; c; c = c.outer) {
      const found = c.params.find((p) => p.name === name);
      if (found) return found;
    }
  }

  private header(info: ClassInfo, base?: ClassType): void {
    const node = info.node!;
    info.params.forEach((p, i) => (p.bounds = node.typeParameters[i].bounds.map((b) => readType(b, this.names))));
    if (!info.name && base) {
      const isInterface = base.info.kind === "interface";
      info.parent = isInterface ? objectType() : base;
      if (isInterface) info.interfaces = [base];
    } else if (info.kind === "enum") info.parent = new ClassType(core.Enum, [info.type]);
    else if (info.kind === "record") info.parent = new ClassType(core.Record);
    else if (info.kind === "class") info.parent = node.parent ? (readType(node.parent, this.names) as ClassType) : objectType();
    if (info.name) info.interfaces = node.interfaces.map((i) => readType(i, this.names) as ClassType);

    const { parent } = info;
    const at = node.parent ?? node;
    if (parent) {
      const { info: up } = parent;
      if (!(parent instanceof ClassType)) this.fail("unexpected type: a class is required here", at);
      if (up.kind === "interface") this.fail("no interface expected here: use implements", at);
      if (up.isFinal && info.name) this.fail(`cannot inherit from final ${up.name}`, at);
      const isOpen = up === core.Object || up === core.Enum || up === core.Record || up.extends(core.Throwable);
      if (up.library && !isOpen) unsupported(`extending ${up.name}`, at);
      up.children.push(info);
    }
    for (const i of info.interfaces) {
      if (!(i instanceof ClassType) || i.info.kind !== "interface") this.fail("interface expected here", node);
      const { name } = i.info;
      if (i.info.library && !functionOf(i.info) && !["Iterable", "Iterator", "Comparable"].includes(name)) unsupported(`implementing ${name}`, node);
      i.info.children.push(info);
    }
  }

  private checkCycle(info: ClassInfo): void {
    const visit = (c: ClassInfo, depth: number) => {
      if (depth > 100) this.fail(`cyclic inheritance involving ${info.name}`, info.node!);
      for (const s of c.supers()) if (!s.info.library) visit(s.info, depth + 1);
    };
    visit(info, 0);
  }

  private newField(info: ClassInfo, name: string, type: Type, modifiers: Set<string>, at: Located): FieldInfo {
    if (info.fields.has(name)) this.fail(`variable ${name} is already defined in class ${info.name}`, at);
    if (type === VOID) this.fail("illegal use of type void", at);
    const isInterface = info.kind === "interface";
    const field: FieldInfo = {
      owner: info,
      name,
      type,
      isStatic: modifiers.has("static") || isInterface,
      isFinal: modifiers.has("final") || isInterface,
      access: (["public", "protected", "private"] as const).find((m) => modifiers.has(m)) ?? "",
      index: 0,
      value: defaultOf(type),
      binding: 0,
    };
    info.fields.set(name, field);
    return field;
  }

  private members(info: ClassInfo): void {
    const node = info.node!;
    for (const c of node.constants) this.newField(info, c.name, info.type, new Set(["public", "static", "final"]), c);
    info.constants = node.constants.map((c) => c.name);
    info.components = node.components.map((c) => this.newField(info, c.name, readType(c.of, this.names), new Set(["private", "final"]), c));
    for (const m of node.members) {
      if (m.type === "FieldNode") {
        if (info.kind === "record" && !m.modifiers.has("static")) this.fail("field declaration must be static (consider replacing field with record component)", m);
        for (const v of m.variables) {
          if (!v.of) this.fail("'var' is not allowed here", v);
          this.newField(info, v.name, readType(v.of!, this.names), m.modifiers, v);
        }
      }
      if (m.type !== "MethodNode") continue;
      const method = makeMethod(info, m, this.names);
      if (!m.params) {
        method.params = info.components.map((c) => c.type);
        method.names = info.components.map((c) => c.name);
      }
      const list = m.returns ? info.methods : info.constructors;
      if (list.some((o) => o.name === method.name && sameParameters(o.params, method.params)))
        this.fail(`${m.returns ? "method" : "constructor"} ${method.name}(${method.params.map(typeName).join(",")}) is already defined in class ${info.name}`, m);
      list.push(method);
      if (!m.returns) continue;
      if (method.isAbstract && m.body) this.fail(info.kind === "interface" ? "interface abstract methods cannot have body" : "abstract methods cannot have a body", m);
      if (!method.isAbstract && !m.body) this.fail("missing method body, or declare abstract", m);
      if (method.isAbstract && !info.isAbstract && info.kind !== "enum") this.fail(`${info.name} is not abstract and does not override abstract method ${m.name}() in ${info.name}`, node);
    }
    if (info.kind === "record") this.recordMembers(info);
    if (info.kind === "enum") this.enumMembers(info);
  }

  private automatic(info: ClassInfo, name: string, params: Type[], returns: Type, isStatic: boolean, quick: NonNullable<MethodInfo["quick"]>): MethodInfo {
    return {
      owner: info,
      name,
      typeParams: [],
      params,
      returns,
      varargs: false,
      isStatic,
      isAbstract: false,
      access: "public",
      throws: [],
      node: null,
      slots: { size: 0 },
      names: [],
      body: null,
      quick,
    };
  }

  private recordMembers(info: ClassInfo): void {
    for (const c of info.components)
      if (!info.methods.some((m) => m.name === c.name && !m.params.length))
        info.methods.push(this.automatic(info, c.name, [], c.type, false, (self) => self!.fields[c.index]));
    const types = info.components.map((c) => c.type);
    if (!info.constructors.some((c) => sameParameters(c.params, types)))
      info.constructors.push(
        this.automatic(info, info.name, types, VOID, false, (self, args) => {
          args.forEach((a, i) => (self!.fields[info.components[i].index] = a));
          return null;
        }),
      );
  }

  private enumMembers(info: ClassInfo): void {
    const { rt } = this;
    const all = () => {
      if (info.start) rt.start(info);
      return info.constants.map((name) => info.fields.get(name)!.value);
    };
    info.methods.push(this.automatic(info, "values", [], new ArrayType(info.type), true, () => new Arr(info.type, all())));
    info.methods.push(
      this.automatic(info, "valueOf", [stringType()], info.type, true, (_, [name]) => {
        if (name === null) return rt.fail("NullPointerException", "Name is null");
        const at = info.constants.indexOf((name as Str).value);
        return at < 0 ? rt.fail("IllegalArgumentException", `No enum constant ${info.fullName.replaceAll("$", ".")}.${(name as Str).value}`) : all()[at];
      }),
    );
  }

  /** Numbers the fields of an object, those of the parent first. */
  private layout(info: ClassInfo): void {
    const up = info.parent?.info;
    if (info.slots.length) return;
    if (up && !up.library && up !== info) {
      const { cls } = this;
      this.layout(up);
      this.cls = cls;
    }
    info.slots = [...(up?.slots ?? []), ...[...info.fields.values()].filter((f) => !f.isStatic)];
    info.slots.forEach((f, i) => (f.index = i));
  }

  private constants(info: ClassInfo): void {
    for (const m of info.node!.members)
      if (m.type === "FieldNode")
        for (const v of m.variables) {
          const field = info.fields.get(v.name)!;
          if (!field.isFinal || !v.init || !isConstantShape(v.init) || field.constant !== undefined) continue;
          if (isReference(field.type) && !isString(field.type)) continue;
          this.code = this.newCode(field.isStatic, { size: 0 }, null);
          const known = this.constantOf(v.init, field.type);
          if (known !== undefined) field.constant = known;
        }
  }

  private constantOf(node: Expr, to: Type): Typed["constant"] {
    // Names that are not constants are left for the real pass, which reports them.
    const names = (e: Expr): boolean => {
      if (e.type === "Name") return this.findVariable(e.name)?.constant !== undefined || this.fieldNamed(e.name)?.constant !== undefined;
      if (e.type === "Field") {
        const info = e.object.type === "Name" ? this.findClass(e.object.name) : undefined;
        return Boolean(info && (info.library ? this.findField(info, e.name) : this.findField(info, e.name)?.constant !== undefined));
      }
      return e.type === "Literal" ? true : e.type === "Unary" || e.type === "Cast" ? names(e.value) : e.type === "Binary" ? names(e.left) && names(e.right) : e.type === "Conditional" && names(e.test) && names(e.then) && names(e.otherwise);
    };
    if (!names(node)) return undefined;
    this.enterMethod();
    const v = this.value(node);
    if (v.constant === undefined) return undefined;
    if (isString(to)) return typeof v.constant === "string" ? v.constant : undefined;
    return this.convert(v, to)(null as never) as Typed["constant"];
  }

  private fieldNamed(name: string): FieldInfo | undefined {
    for (let c: ClassInfo | null = this.cls; c; c = c.outer) {
      const found = this.findField(c, name);
      if (found) return found;
    }
  }

  private checkMembers(info: ClassInfo): void {
    const node = info.node!;
    const all = [...methodsOf(info)];
    for (const m of info.methods) {
      if (!m.node) continue;
      const own = inherited(m, info);
      const above = m.isStatic ? [] : all.filter((o) => o.owner !== info && o.name === m.name && !o.isStatic && o.access !== "private" && sameParameters(inherited(o, info).params, own.params));
      if (!above.length && m.node.modifiers.has("@Override")) this.fail("method does not override or implement a method from a supertype", m.node);
      for (const o of above) {
        const where = `${m.name}() in ${info.name || "this class"} cannot ${o.isAbstract ? "implement" : "override"} ${o.name}() in ${o.owner.name}`;
        if (o.node?.modifiers.has("final")) this.fail(`${where}: overridden method is final`, m.node);
        if (accessRank[m.access] < accessRank[o.access]) this.fail(`${where}: attempting to assign weaker access privileges; was ${o.access || "package"}`, m.node);
        const wanted = inherited(o, info).returns;
        const fits = isReference(own.returns) && isReference(wanted) ? isSubtype(erased(own.returns), erased(wanted)) : own.returns === wanted;
        if (!fits) this.fail(`${where}: return type ${typeName(m.returns)} is not compatible with ${typeName(wanted)}`, m.node);
      }
    }
    if (info.isAbstract || (info.kind === "enum" && node.constants.some((c) => c.body))) return;
    for (const m of all) {
      if (!m.isAbstract) continue;
      const found = this.rt.implementation(info, m);
      if (found.isAbstract && !core.Object.methods.some((o) => o.name === m.name && sameParameters(o.params, m.params)))
        this.fail(`${info.name || "the anonymous class"} is not abstract and does not override abstract method ${signatureOf(m)} in ${m.owner.name}`, node);
    }
  }

  // ------------------------------------------------------------- bodies

  private bodies(info: ClassInfo): void {
    const { rt } = this;
    const node = info.node!;
    const kept = { flow: this.flow, isAlive: this.isAlive, thrown: this.thrown, code: this.code, vars: this.vars, blanks: this.blanks };
    // Only a class inside a method sees the variables around it.
    if (!this.isLocal(info)) this.vars = [];
    const targets = this.targets.splice(0);

    const statics = this.initializers(info, true);
    const isShown = info === rt.mainClass || info.isImplicit;
    info.start = () => {
      info.start = null;
      const up = info.parent?.info;
      if (up?.start) rt.start(up);
      for (const field of info.fields.values()) if (field.isStatic && !isShown && !info.constants.includes(field.name)) rt.showStatic(field, `${info.name}.${field.name}`);
      statics.run(null);
    };
    const own = this.initializers(info, false);
    info.initialize = own.run;

    const hasConstructor = info.constructors.some((c) => c.node);
    if (!hasConstructor && info.kind === "class") {
      const blank = [...this.blanks.keys()].find((b) => b.owner === info && !b.isStatic && !own.assigned.has(b));
      if (blank) this.fail(`variable ${blank.name} not initialized in the default constructor`, node);
      if (info.name) this.parentConstructor(info, [], node);
    }
    for (const c of info.constructors) if (c.node) this.constructorBody(info, c, c.node, own.assigned);
    for (const m of info.methods) if (m.node?.body) this.methodBody(m, m.node);
    Object.assign(this, kept);
    this.targets.push(...targets);
  }

  private isLocal(info: ClassInfo): boolean {
    for (let c: ClassInfo | null = info; c; c = c.outer) if (this.classCode.has(c)) return true;
    return false;
  }

  /** Field values and initializer blocks, in the order of the source. */
  private initializers(info: ClassInfo, isStatic: boolean): { run: (self: Inst | null) => void; assigned: Set<FieldInfo> } {
    const { rt } = this;
    const node = info.node!;
    const slots = { size: 0 };
    this.code = this.newCode(isStatic, slots, VOID);
    this.methodVars = [];
    this.enterMethod();
    this.blanks = new Map();
    const at: Expr = { start: node.start, end: node.end, loc: node.loc, type: "Held", code: null };
    for (const f of info.fields.values()) {
      const isGiven = info.constants.includes(f.name) || info.components.includes(f) || node.members.some((m) => m.type === "FieldNode" && m.variables.some((v) => v.name === f.name && v.init));
      if (f.isFinal && f.isStatic === isStatic && !isGiven)
        this.blanks.set(f, { name: f.name, type: f.type, slot: 0, owner: this.code, isFinal: true, isChanged: false, loops: 0, captured: null });
    }
    const isShown = isStatic ? info === rt.mainClass || info.isImplicit : info.isImplicit;
    const runs: ((f: Frame) => void)[] = [];
    if (isStatic)
      node.constants.forEach((c, ordinal) => {
        const field = info.fields.get(c.name)!;
        const from: Expr = { ...at, start: c.start, end: c.end, loc: c.loc };
        const cls = c.body ? this.anonymousClass(c.body, info.type, c) : info;
        const make = this.create(from, cls, info.type, c.args, null, null, c.body ? info.type : null).run;
        runs.push((f) => {
          rt.naming = { label: c.name, ordinal };
          field.value = make(f);
        });
      });
    for (const m of node.members) {
      if (m.type === "Initializer" && m.isStatic === isStatic) {
        const run = this.block(m.body);
        if (!this.isAlive) this.fail("initializer must be able to complete normally", m);
        runs.push(run);
      }
      if (m.type !== "FieldNode") continue;
      for (const v of m.variables) {
        const field = info.fields.get(v.name)!;
        if (field.isStatic !== isStatic) continue;
        const get = v.init ? this.assigned(v.init, field.type) : null;
        const { index } = field;
        runs.push((f) => {
          rt.begin(v);
          const value = get ? get(f) : isStatic ? field.value : (f.self as Inst).fields[index];
          if (isShown) rt.showField(field, value, v, f.self as Inst | null);
          else if (isStatic) rt.setStatic(field, value);
          else if (get) rt.setField(f.self as Inst, field, value);
        });
      }
    }
    const [unreported] = this.thrown;
    if (unreported) this.fail(`unreported exception ${typeName(unreported.type)}; must be caught or declared to be thrown`, unreported.at);
    const assigned = new Set([...this.blanks].filter(([, v]) => this.flow.assigned.has(v)).map(([f]) => f));
    if (isStatic) for (const [f] of this.blanks) if (!assigned.has(f)) this.fail(`variable ${f.name} not initialized in the default constructor`, node);
    return {
      assigned,
      run: (self) => {
        if (!runs.length) return;
        const f = rt.newFrame(slots.size, self);
        for (const run of runs) run(f);
      },
    };
  }

  protected canInitialize(field: FieldInfo, target: Expr): boolean {
    const blank = this.blanks.get(field);
    const isOwn = target.type === "Name" || (target.type === "Field" && target.object.type === "This");
    if (!blank || !isOwn || this.code.kind === "lambda" || blank.owner.cls !== this.cls || blank.owner !== this.code) return false;
    if (this.flow.touched.has(blank) || this.code.loops) this.fail(`variable ${field.name} might already have been assigned`, target);
    this.initialized(blank);
    return true;
  }

  private checkThrown(m: MethodInfo): void {
    const unreported = this.thrown.find((t) => !m.throws.some((d) => isSubtype(t.type, d)));
    if (unreported) this.fail(`unreported exception ${typeName(unreported.type)}; must be caught or declared to be thrown`, unreported.at);
  }

  private methodBody(m: MethodInfo, node: MethodNode): void {
    this.code = this.newCode(m.isStatic, m.slots, m.returns);
    this.blanks = new Map();
    this.methodVars = m.typeParams;
    this.enterMethod();
    m.body = this.inside(() => {
      node.params!.forEach((p, i) => this.declareVariable(p.name, m.params[i], p, p.isFinal));
      const run = this.statements(node.body!.body);
      if (this.isAlive && m.returns !== VOID) this.fail("missing return statement", node.body!.close);
      return run;
    });
    this.checkThrown(m);
    this.methodVars = [];
  }

  /** The call of the constructor above, which every constructor starts with. */
  private parentConstructor(info: ClassInfo, args: Expr[], at: Located): (f: Frame) => void {
    const { rt } = this;
    const up = info.parent!;
    if (up.info === core.Object || up.info === core.Record || up.info === core.Enum) return () => {};
    const from: Expr = { ...(at as Position), type: "Held", code: null };
    const { method, args: runs } = this.constructorCall(up.info, up, args, from);
    return (f) => {
      const values = runs.map((r) => r(f));
      rt.construct(up.info, method, f.self as Inst, values, null);
    };
  }

  private constructorBody(info: ClassInfo, c: MethodInfo, node: MethodNode, given: Set<FieldInfo>): void {
    const { rt } = this;
    this.code = this.newCode(false, c.slots, VOID);
    this.methodVars = c.typeParams;
    this.enterMethod();
    this.blanks = new Map();
    for (const f of info.fields.values()) {
      const hasValue = node.params ? given.has(f) || info.node!.members.some((m) => m.type === "FieldNode" && m.variables.some((v) => v.name === f.name && v.init)) : true;
      if (f.isFinal && !f.isStatic && !hasValue)
        this.blanks.set(f, { name: f.name, type: f.type, slot: 0, owner: this.code, isFinal: true, isChanged: false, loops: 0, captured: null });
    }
    const params = node.params ?? info.node!.components;
    c.body = this.inside(() => {
      params.forEach((p, i) => this.declareVariable(p.name, c.params[i], p, node.params ? p.isFinal : false));
      let { body } = node.body!;
      const [first] = body;
      let before: (f: Frame) => void;
      const call = first?.type === "Expression" && first.value.type === "Constructor" ? first.value : null;
      if (call) body = body.slice(1);
      if (call?.which === "this") {
        this.blanks = new Map();
        const { method, args } = this.constructorCall(info, info.type, call.args, call);
        if (method === c) this.fail("recursive constructor invocation", call);
        before = (f) => {
          rt.position = call;
          rt.construct(info, method, f.self as Inst, args.map((r) => r(f)), null);
        };
      } else {
        const up = info.kind === "class" ? this.parentConstructor(info, call?.args ?? [], call ?? node) : () => {};
        before = (f) => {
          up(f);
          info.initialize!(f.self as Inst);
        };
      }
      const run = this.statements(body);
      if (this.isAlive) {
        const blank = [...this.blanks].find(([, v]) => !this.flow.assigned.has(v));
        if (blank) this.fail(`variable ${blank[0].name} might not have been initialized`, node.body!.close);
      }
      const { components } = info;
      const isCompact = !node.params;
      return (f) => {
        before(f);
        const done = run(f);
        if (isCompact) components.forEach((field, i) => rt.setField(f.self as Inst, field, f.locals[i]));
        return done;
      };
    });
    this.checkThrown(c);
    this.methodVars = [];
  }

  anonymousClass(node: ClassNode, base: ClassType, at: Located): ClassInfo {
    if (base.info.isFinal && base.info.kind !== "enum") this.fail(`cannot inherit from final ${base.info.name}`, at);
    const top = this.cls.fullName;
    const all: ClassInfo[] = [];
    const info = this.declareClass(node, this.cls, "", `${top}$${++this.serial}`, all);
    this.classCode.set(info, { info, code: this.code });
    this.finish(all, base);
    return info;
  }

  // ---------------------------------------------------------- statements

  lambdaBody(body: Block, code: Code): (f: Frame) => Value {
    const targets = this.targets.splice(0);
    const run = this.statements(body.body);
    if (this.isAlive && code.returns !== VOID) this.fail("incompatible types: bad return type in lambda expression: missing return value", body.close);
    this.targets.push(...targets);
    return (f) => {
      run(f);
      return f.result;
    };
  }

  private statements(list: Stmt[]): Exec {
    const runs: Exec[] = [];
    for (const s of list) {
      if (!this.isAlive) this.fail("unreachable statement", s);
      this.introduced = [];
      runs.push(this.statement(s));
      this.vars.push(...this.introduced);
      this.introduced = [];
    }
    if (runs.length === 1) return runs[0];
    return (f) => {
      for (const run of runs) {
        const done = run(f);
        if (done) return done;
      }
      return null;
    };
  }

  private block(node: Block): Exec {
    const run = this.inside(() => this.statements(node.body));
    return node.body.some((s) => s.type === "Local") ? this.scoped(run) : run;
  }

  private scoped(run: Exec, kind: "block" | "loop" = "block"): Exec {
    const { rt } = this;
    return (f) => rt.inBlock(kind, () => run(f));
  }

  private statement(node: Stmt, labels: string[] = []): Exec {
    const { rt } = this;
    if (node.type === "Block") return this.block(node);
    if (node.type === "Empty") return nothing;
    const run = this.simple(node, labels);
    const cost = 1 + ((node.type === "Expression" || node.type === "Local" ? node.end - node.start : 0) >> 5);
    return (f) => {
      rt.begin(node, cost);
      return run(f);
    };
  }

  private simple(node: Exclude<Stmt, Block>, labels: string[]): Exec {
    switch (node.type) {
      case "Local": {
        const runs = node.variables.map((v) => this.local(v, node.isFinal));
        return (f) => {
          for (const run of runs) run(f);
          return null;
        };
      }
      case "LocalClass": {
        const { name } = node.node;
        if (this.localClasses.some((l) => l.info.name === name && l.code === this.code)) this.fail(`class ${name} is already defined`, node);
        const all: ClassInfo[] = [];
        const info = this.declareClass(node.node, this.cls, name, `${this.cls.fullName}$1${name}`, all);
        const entry = { info, code: this.code };
        this.localClasses.push(entry);
        this.classCode.set(info, entry);
        this.finish(all);
        return nothing;
      }
      case "Expression": {
        const { value } = node;
        const run = value.type === "Switch" ? this.switchStatement(value) : null;
        if (run) return run;
        const v = this.value(value);
        const { rt } = this;
        return (f) => {
          if (value.type === "Call") rt.callStatement(node, () => v.run(f));
          else v.run(f);
          return null;
        };
      }
      case "If":
        return this.if(node);
      case "While":
        return this.while(node, labels);
      case "DoWhile":
        return this.doWhile(node, labels);
      case "For":
        return this.for(node, labels);
      case "ForEach":
        return this.forEach(node, labels);
      case "Labeled": {
        const { label, body } = node;
        if (this.targets.some((t) => t.labels.includes(label))) this.fail(`label ${label} is already in use`, node);
        if (["While", "DoWhile", "For", "ForEach"].includes(body.type)) return this.statement(body, [...labels, label]);
        const target = this.enter("label", [label]);
        const run = this.statement(body);
        this.leave(target);
        return (f) => {
          const done = run(f);
          return done?.kind === "break" && done.label === label ? null : done;
        };
      }
      case "Return":
        return this.return(node);
      case "Break":
      case "Continue":
        return this.jump(node);
      case "Yield": {
        if (!this.targets.some((t) => t.kind === "expression")) this.fail("yield outside of switch expression", node);
        const put = this.result_(node.value);
        this.dead();
        return (f) => {
          const v = put.run!(f);
          f.result = v;
          return YIELD;
        };
      }
      case "Throw":
        return this.throw(node);
      case "Try":
        return this.try(node);
      case "Assert": {
        this.condition(node.test);
        if (node.message) this.value(node.message);
        // Java skips assertions unless it is started with -ea.
        return nothing;
      }
      case "Empty":
        return nothing;
    }
  }

  private local(node: Declarator, isFinal: boolean): (f: Frame) => void {
    const { name, init } = node;
    let type: Type;
    let get: ((f: Frame) => Value) | null = null;
    let constant: Typed["constant"];
    if (node.of) {
      type = readType(node.of, this.names);
      if (type === VOID) this.fail("illegal start of expression", node);
      // The variable already hides others inside its own value.
      const v = this.declareVariable(name, type, node, isFinal, false);
      if (init) {
        if (isFinal && isConstantShape(init) && (!isReference(type) || isString(type))) constant = this.constantOfLocal(init, type);
        get = this.assigned(init, type);
        this.initialized(v);
        v.constant = constant;
      }
      return this.declaration(node, v, type, get);
    }
    const cannot = (why: string) => this.fail(`cannot infer type for local variable ${name}: ${why}`, node);
    if (!init) return cannot("var needs a value");
    if (init.type === "ArrayInit") return cannot("an array initializer needs an explicit type");
    if (init.type === "Lambda") return cannot("a lambda expression needs an explicit type");
    if (init.type === "MethodRef") return cannot("a method reference needs an explicit type");
    const value = this.value(init);
    if (value.type === NULL) return cannot("the value is null");
    if (value.type === VOID) return cannot("the value is void");
    const v = this.declareVariable(name, value.type, node, isFinal);
    return this.declaration(node, v, value.type, value.run);
  }

  private constantOfLocal(init: Expr, type: Type): Typed["constant"] {
    const { flow, isAlive, thrown } = this;
    const known = this.constantOf(init, type);
    Object.assign(this, { flow, isAlive, thrown });
    return known;
  }

  private declaration(node: Declarator, { name, slot }: LocalVar, type: Type, get: ((f: Frame) => Value) | null): (f: Frame) => void {
    const { rt } = this;
    if (!get) return (f) => rt.reserveLocal(f, slot);
    return (f) => {
      const value = get(f);
      f.locals[slot] = value;
      const visible = shown(type, value);
      rt.declareLocal(f, slot, name, visible);
      rt.step("declare", node, visible, name);
    };
  }

  /** A condition that is recorded each time it is tested. */
  private test(node: Expr): { v: Typed; run: (f: Frame) => boolean } {
    const { rt } = this;
    const v = this.condition(node);
    const { run } = v;
    return {
      v,
      run: (f) => {
        const result = run(f) as boolean;
        rt.step("condition", node, result);
        return result;
      },
    };
  }

  private branch(node: Stmt, more?: LocalVar[]): Exec {
    return this.inside(() => this.statement(node), more);
  }

  private if(node: Of<"If">): Exec {
    const { v, run: test } = this.test(node.test);
    const { yes, no } = this.flowsOf(v);
    this.flow = this.copyFlow(yes);
    const then = this.branch(node.then, v.binds?.yes);
    const first = { flow: this.flow, isAlive: this.isAlive };
    this.flow = this.copyFlow(no);
    this.isAlive = true;
    const otherwise = node.otherwise ? this.branch(node.otherwise, v.binds?.no) : nothing;
    this.introduced = [];
    // `if (!(o instanceof Circle c)) return;` makes c for the statements that follow.
    if (!first.isAlive && this.isAlive) this.introduced = v.binds?.no ?? [];
    else if (first.isAlive && !this.isAlive) this.introduced = v.binds?.yes ?? [];
    this.flow = this.merge(first.flow, this.flow);
    this.isAlive ||= first.isAlive;
    return (f) => (test(f) ? then(f) : otherwise(f));
  }

  // --------------------------------------------------------------- loops

  private enter(kind: Target["kind"], labels: string[] = []): Target {
    const target: Target = { kind, labels, breaks: null, continues: null };
    this.targets.push(target);
    return target;
  }

  private leave(target: Target): void {
    this.targets.pop();
    if (!target.breaks) return;
    this.flow = this.isAlive ? this.merge(this.flow, target.breaks) : target.breaks;
    this.isAlive = true;
  }

  private loopBody(body: Stmt, labels: string[], binds?: LocalVar[]): { run: Exec; target: Target } {
    const target = this.enter("loop", labels);
    this.code.loops++;
    const run = this.branch(body, binds);
    this.code.loops--;
    return { run, target };
  }

  /** What to do after the body of a loop: go on, stop, or let the jump travel on. */
  private static after(done: Jump, labels: string[]): "next" | "stop" | "leave" {
    if (done.label !== null && !labels.includes(done.label)) return "leave";
    return done.kind === "continue" ? "next" : done.kind === "break" ? "stop" : "leave";
  }

  private while(node: Of<"While">, labels: string[]): Exec {
    const { rt } = this;
    this.code.loops++;
    const { v, run: test } = this.test(node.test);
    this.code.loops--;
    const { yes, no } = this.flowsOf(v);
    const after = this.copyFlow(no);
    this.flow = this.copyFlow(yes);
    if (v.constant === false) this.fail("unreachable statement", node.body);
    const { run, target } = this.loopBody(node.body, labels, v.binds?.yes);
    this.afterLoop(after, v.constant !== true, target);
    return (f) => {
      while (test(f)) {
        const done = run(f);
        if (done) {
          const next = Compiler.after(done, labels);
          if (next === "leave") return done;
          if (next === "stop") return null;
        }
        rt.begin(node);
      }
      return null;
    };
  }

  private afterLoop(flow: Flow, isAlive: boolean, target: Target): void {
    this.flow = flow;
    if (isAlive) this.isAlive = true;
    else this.dead();
    this.leave(target);
  }

  private doWhile(node: Of<"DoWhile">, labels: string[]): Exec {
    const { rt } = this;
    const { run, target } = this.loopBody(node.body, labels);
    if (target.continues) this.flow = this.isAlive ? this.merge(this.flow, target.continues) : target.continues;
    const isTested = this.isAlive || target.continues !== null;
    this.code.loops++;
    const { v, run: test } = this.test(node.test);
    this.code.loops--;
    this.afterLoop(this.copyFlow(this.flowsOf(v).no), isTested && v.constant !== true, target);
    return (f) => {
      do {
        rt.begin(node);
        const done = run(f);
        if (!done) continue;
        const next = Compiler.after(done, labels);
        if (next === "leave") return done;
        if (next === "stop") return null;
      } while (test(f));
      return null;
    };
  }

  private for(node: Of<"For">, labels: string[]): Exec {
    const { rt } = this;
    const loop = this.inside(() => {
      const init = node.init.map((s) => this.statement(s));
      this.code.loops++;
      const tested = node.test ? this.test(node.test) : null;
      this.code.loops--;
      const flows = tested ? this.flowsOf(tested.v) : null;
      const after = flows ? this.copyFlow(flows.no) : this.copyFlow(this.flow);
      if (flows) this.flow = this.copyFlow(flows.yes);
      if (tested?.v.constant === false) this.fail("unreachable statement", node.body);
      const { run, target } = this.loopBody(node.body, labels, tested?.v.binds?.yes);
      if (target.continues) this.flow = this.isAlive ? this.merge(this.flow, target.continues) : target.continues;
      this.code.loops++;
      const update = node.update.map((u) => this.value(u).run);
      this.code.loops--;
      const isAlive = tested !== null && tested.v.constant !== true;
      this.afterLoop(isAlive ? after : this.flow, isAlive, target);
      const test = tested?.run;
      const loop: Exec = (f) => {
        for (const run of init) run(f);
        for (; !test || test(f); ) {
          const done = run(f);
          if (done) {
            const next = Compiler.after(done, labels);
            if (next === "leave") return done;
            if (next === "stop") return null;
          }
          rt.begin(node);
          for (const u of update) u(f);
        }
        return null;
      };
      return loop;
    });
    return node.init.some((s) => s.type === "Local") ? this.scoped(loop, "loop") : loop;
  }

  private forEach(node: Of<"ForEach">, labels: string[]): Exec {
    const { rt } = this;
    const { variable, iterable } = node;
    const source = this.value(iterable);
    const element = this.elementOf(source.type);
    if (!element) return this.fail(`for-each not applicable to expression type: an array or a collection is needed, but ${typeName(source.type)} was found`, iterable);
    const type = variable.of ? readType(variable.of, this.names) : element;
    const before = this.copyFlow(this.flow);
    const isArray = upperOf(source.type) instanceof ArrayType;
    return this.inside(() => {
      // The element waits in a slot, where the conversion to the type of the variable finds it.
      const held = this.code.slots.size++;
      const convert = this.convert({ node: iterable, type: element, run: (f) => f.locals[held] }, type);
      const v = this.declareVariable(variable.name, type, variable, node.isFinal);
      const { run, target } = this.loopBody(node.body, labels);
      this.afterLoop(before, true, target);
      const { slot, name } = v;
      const once = (f: Frame, item: Value): Jump | null =>
        rt.inBlock("loop", () => {
          f.locals[held] = item;
          rt.position = variable;
          const value = convert(f);
          f.locals[slot] = value;
          const visible = shown(type, value);
          rt.declareLocal(f, slot, name, visible);
          rt.step("iterate", variable, visible, name);
          return run(f);
        });
      const get = this.notNull(source, isArray ? "Cannot read the array length" : `Cannot invoke "${machineName(source.type)}.iterator()"`, iterable);
      const loop: Exec = (f) => {
        const all = get(f);
        const items = rt.walk(all);
        while (true) {
          rt.position = iterable;
          if (!items.hasNext()) return null;
          const done = once(f, items.next());
          if (done) {
            const next = Compiler.after(done, labels);
            if (next === "leave") return done;
            if (next === "stop") return null;
          }
          rt.begin(node);
        }
      };
      return loop;
    });
  }

  // --------------------------------------------------------------- jumps

  private jump(node: Of<"Break"> | Of<"Continue">): Exec {
    const { rt } = this;
    const { label } = node;
    const isBreak = node.type === "Break";
    const kind = isBreak ? "break" : "continue";
    const target = this.targets.findLast((t) =>
      t.kind === "expression" ? true : label ? t.labels.includes(label) : t.kind === "loop" || (isBreak && t.kind === "switch"),
    );
    if (target?.kind === "expression") this.fail(`attempt to ${kind} out of a switch expression`, node);
    if (!target) this.fail(label ? `undefined label: ${label}` : isBreak ? "break outside switch or loop" : "continue outside of loop", node);
    if (!isBreak && target!.kind !== "loop") this.fail(`not a loop label: ${label}`, node);
    const known = isBreak ? target!.breaks : target!.continues;
    const flow = known ? this.merge(known, this.flow) : this.copyFlow(this.flow);
    if (isBreak) target!.breaks = flow;
    else target!.continues = flow;
    this.dead();
    const done: Jump = { kind, label };
    return () => {
      rt.step(kind, node);
      return done;
    };
  }

  private return(node: Of<"Return">): Exec {
    const { rt } = this;
    if (this.targets.some((t) => t.kind === "expression")) this.fail("attempt to return out of a switch expression", node);
    const { returns } = this.code;
    const isLambda = this.code.kind === "lambda";
    const bad = (why: string) => this.fail(isLambda ? `incompatible types: bad return type in lambda expression: ${why}` : `incompatible types: ${why}`, node.value ?? node);
    if (!node.value) {
      if (returns !== VOID && returns) bad("missing return value");
      this.dead();
      return () => {
        rt.step("return", node);
        return RETURN;
      };
    }
    if (returns === VOID) bad("unexpected return value");
    const v = this.expression(node.value, returns);
    const run = returns ? this.convert(v, returns) : this.settled(v).run;
    const type = settle(returns ?? v.type);
    this.code.found.push(type);
    this.dead();
    return (f) => {
      const value = run(f);
      f.result = value;
      rt.step("return", node, shown(type, value));
      return RETURN;
    };
  }

  private throw(node: Of<"Throw">): Exec {
    const { rt } = this;
    const v = this.value(node.value);
    if (!isSubtype(v.type, new ClassType(core.Throwable))) this.incompatible(v.type, new ClassType(core.Throwable), node.value);
    const variable = node.value.type === "Name" ? this.findVariable(node.value.name) : undefined;
    // A caught exception that is thrown again is still only what the block could throw.
    for (const t of variable?.rethrows && !variable.isChanged ? variable.rethrows : [v.type]) this.throws(t, node);
    this.dead();
    const get = this.notNull(v, "Cannot throw exception", node);
    return (f) => {
      const e = get(f) as Exc;
      rt.step("throw", node, e);
      throw new Throw(e, node.loc);
    };
  }

  private try(node: Of<"Try">): Exec {
    const { rt } = this;
    const outer = this.thrown;
    const before = this.copyFlow(this.flow);
    this.thrown = [];
    const body = this.block(node.body);
    const thrown = this.thrown;
    let left = thrown;
    let after = { flow: this.flow, isAlive: this.isAlive };
    this.thrown = outer;
    const caught: ClassType[] = [];
    const handlers = node.catches.map((c) => {
      const types = c.types.map((t) => {
        const type = readType(t, this.names);
        if (!(type instanceof ClassType) || !type.info.extends(core.Throwable)) return this.fail(`incompatible types: ${typeName(type)} cannot be converted to Throwable`, t);
        if (caught.some((k) => type.info.extends(k.info))) this.fail(`exception ${typeName(type)} has already been caught`, t);
        const isGeneral = core.RuntimeException.extends(type.info) || core.Error.extends(type.info);
        if (this.isChecked(type) && !isGeneral && !thrown.some((x) => isSubtype(x.type, type) || isSubtype(type, x.type)))
          this.fail(`exception ${typeName(type)} is never thrown in body of corresponding try statement`, c);
        return type;
      });
      caught.push(...types);
      const own = left.filter((x) => types.some((t) => isSubtype(x.type, t)));
      left = left.filter((x) => !own.includes(x));
      this.flow = { ...this.copyFlow(before), touched: new Set([...before.touched, ...after.flow.touched]) };
      this.isAlive = true;
      const { slot, run } = this.inside(() => {
        const v = this.declareVariable(c.name, types.length > 1 ? new ClassType(core.Throwable) : types[0], c, types.length > 1);
        v.rethrows = own.map((x) => x.type);
        return { slot: v.slot, run: this.block(c.body) };
      });
      after = { flow: this.isAlive ? (after.isAlive ? this.merge(after.flow, this.flow) : this.flow) : { ...after.flow, touched: new Set([...after.flow.touched, ...this.flow.touched]) }, isAlive: after.isAlive || this.isAlive };
      return { infos: types.map((t) => t.info), slot, run, c };
    });
    this.thrown.push(...left);
    let last: Exec | null = null;
    this.flow = after.flow;
    this.isAlive = after.isAlive;
    if (node.last) {
      this.flow = { ...this.copyFlow(before), touched: new Set(after.flow.touched) };
      this.isAlive = true;
      last = this.block(node.last);
      const { assigned, touched } = this.flow;
      if (!this.isAlive || !after.isAlive) this.dead();
      else this.flow = { isVoid: after.flow.isVoid, assigned: new Set([...after.flow.assigned, ...assigned]), touched };
    }
    const handle = (f: Frame, e: Throw): Jump | null => {
      const found = handlers.find((h) => h.infos.some((i) => e.value.cls.extends(i)));
      if (!found) throw e;
      return rt.inBlock("block", () => {
        f.locals[found.slot] = e.value;
        rt.declareLocal(f, found.slot, found.c.name, e.value);
        rt.step("catch", found.c, e.value);
        return found.run(f);
      });
    };
    const guarded: Exec = (f) => {
      try {
        return body(f);
      } catch (e) {
        if (!(e instanceof Throw)) throw e;
        return handle(f, e);
      }
    };
    if (!last) return guarded;
    const end = last;
    return (f) => {
      let done: Jump | null = null;
      let thrown: Throw | null = null;
      try {
        done = guarded(f);
      } catch (e) {
        if (!(e instanceof Throw)) throw e;
        thrown = e;
      }
      const { result } = f;
      const override = end(f);
      if (override) return override;
      if (thrown) throw thrown;
      f.result = result;
      return done;
    };
  }

  // -------------------------------------------------------------- switch

  /** A result of a switch expression. How it is converted is known once all results are. */
  private result_(node: Expr): { run: ((f: Frame) => Value) | null } {
    const v = this.expression(node, this.yieldTarget);
    if (v.type === VOID) this.fail("incompatible types: bad type in switch expression: void cannot be used as a value", node);
    const put = { run: null };
    this.yields.push({ v, put });
    return put;
  }

  private switchStatement(node: SwitchNode): Exec {
    const target = this.enter("switch");
    const run = this.cases(node, false);
    this.leave(target);
    return (f) => {
      const done = run(f);
      return done?.kind === "break" && done.label === null ? null : done;
    };
  }

  switchExpression(node: SwitchNode, target: Type | null): Typed {
    const kept = { yields: this.yields, yieldTarget: this.yieldTarget };
    this.yields = [];
    this.yieldTarget = target;
    const outer = { isAlive: this.isAlive };
    const jump = this.enter("expression");
    const run = this.cases(node, true);
    this.targets.pop();
    if (!this.yields.length) this.fail("switch expression does not have any result expressions", node);
    const { yields } = this;
    const values = yields.map((y) => y.v);
    const use = (to: Type) => {
      for (const { v, put } of yields) put.run = this.convert(v, to);
    };
    const isKnown = target !== null && !(target instanceof InferVar) && target !== UNKNOWN;
    const type = isKnown ? target : this.branchType(values, null, "bad type in switch expression");
    use(type);
    Object.assign(this, kept, outer);
    this.flow = jump.breaks ?? this.flow;
    return {
      node,
      type,
      ...(!isKnown && { results: { values, use } }),
      run: (f) => {
        const { result } = f;
        run(f);
        const value = f.result;
        f.result = result;
        return value;
      },
    };
  }

  private cases(node: SwitchNode, isExpression: boolean): Exec {
    const { rt } = this;
    const subject = this.value(node.subject);
    const plain = unboxed(subject.type);
    const upper = upperOf(subject.type);
    const isEnum = upper instanceof ClassType && upper.info.kind === "enum";
    const isText = isString(subject.type);
    const isNumber = plain === INT || plain === CHAR || typeName(plain) === "byte" || typeName(plain) === "short";
    const hasPattern = node.cases.some((c) => c.pattern);
    if (!isReference(plain) && !isNumber) this.fail(`selector type ${typeName(plain)} is not allowed`, node.subject);
    if (subject.type === VOID) this.fail("'void' type not allowed here", node.subject);
    if (isReference(plain) && !isEnum && !isText && !hasPattern && node.cases.some((c) => c.labels.some((l) => !(l.type === "Literal" && l.kind === "null"))))
      this.fail(`constant label is not compatible with switch selector type ${typeName(subject.type)}`, node.subject);

    const before = this.copyFlow(this.flow);
    const byKey = new Map<unknown, number>();
    const tests: { at: number; test: (f: Frame, v: Value) => boolean }[] = [];
    const covered: Pattern[] = [];
    let defaultAt = -1;
    let nullAt = -1;
    let result: Flow | null = null;
    const isKeyed = !hasPattern;

    const runs = this.inside(() =>
      node.cases.map((c, at) => {
        if (c.isDefault) {
          if (defaultAt >= 0) this.fail("duplicate default label", c);
          defaultAt = at;
        }
        for (const label of c.labels) {
          if (label.type === "Literal" && label.kind === "null") {
            nullAt = at;
            continue;
          }
          const key = this.labelKey(label, subject.type, isEnum ? (upper as ClassType).info : null);
          if (byKey.has(key)) this.fail("duplicate case label", label);
          byKey.set(key, at);
        }
        const binds: LocalVar[] = [];
        // Falling into this case brings along what the case before knew.
        this.flow = !node.arrows && at && this.isAlive ? this.merge(this.flow, before) : this.copyFlow(before);
        if (c.pattern) {
          if (!node.arrows && at && this.isAlive && c.pattern.name) this.fail("illegal fall-through to a pattern", c);
          const { pattern } = c;
          const dominated = covered.some((p) => p.of && pattern.of && !p.parts && isSubtype(erased(readType(pattern.of, this.names)), erased(readType(p.of, this.names))));
          if (dominated) this.fail("this case label is dominated by a preceding case label", c);
          const matches = this.pattern(pattern, subject.type, binds);
          for (const b of binds) this.initialized(b);
          const guard = c.guard ? this.inside(() => this.condition(c.guard!), binds) : null;
          tests.push({ at, test: guard ? (f, v) => matches(f, v) && (guard.run(f) as boolean) : matches });
          if (!guard || guard.constant === true) covered.push(pattern);
        }
        this.isAlive = true;
        const run = this.caseBody(c, node.arrows, isExpression, binds);
        if (node.arrows) {
          if (this.isAlive) {
            if (isExpression) this.fail("switch rule completes without providing a value", c);
            result = result ? this.merge(result, this.flow) : this.copyFlow(this.flow);
          }
        }
        return run;
      }),
    );

    const isComplete = defaultAt >= 0 || this.covers(isEnum ? (upper as ClassType).info : null, byKey, subject.type, covered);
    if (!isComplete && (isExpression || hasPattern || nullAt >= 0))
      this.fail(`the switch ${isExpression ? "expression" : "statement"} does not cover all possible input values`, node);
    if (isExpression && !node.arrows && node.cases.length && this.isAlive) this.fail("switch expression completes without providing a value", node);
    // An old switch over all constants of an enum still counts as one that can do nothing.
    const isTotal = defaultAt >= 0 || (isComplete && (hasPattern || isExpression));
    const ends = node.arrows ? result : this.isAlive && node.cases.length ? this.flow : null;
    const flows = [ends, isTotal ? null : before].filter((x) => x !== null) as Flow[];
    if (!isExpression) {
      this.isAlive = flows.length > 0;
      this.flow = flows.length ? flows.reduce((a, b) => this.merge(a, b)) : { ...before, isVoid: true };
    } else this.flow = this.copyFlow(before);

    const get = isReference(subject.type) && !isReference(plain) ? this.coerce(subject, plain) : subject.run;
    const shownType = isReference(plain) ? subject.type : plain;
    const isMissing = `${isText ? 'Cannot invoke "String.hashCode()"' : `Cannot invoke "${machineName(subject.type)}.ordinal()"`}${this.nullReason(subject)}`;
    const heads = node.cases;
    const { arrows } = node;
    const run: Exec = (f) => {
      const v = get(f);
      rt.position = node.subject;
      if (v === null && nullAt < 0) rt.fail("NullPointerException", hasPattern ? null : isMissing);
      rt.step("condition", node.subject, shown(shownType, v));
      let at = -1;
      if (v === null) at = nullAt;
      else if (isKeyed) at = byKey.get(isText ? (v as Str).value : isEnum ? (v as Inst).label : v) ?? -1;
      else {
        if (byKey.size) at = byKey.get(isText ? (v as Str).value : isEnum ? (v as Inst).label : v) ?? -1;
        if (at < 0) at = tests.find((t) => t.test(f, v))?.at ?? -1;
      }
      if (at < 0) at = defaultAt;
      if (at < 0) return null;
      rt.step("condition", heads[at], true);
      if (arrows) return runs[at](f);
      for (let i = at; i < runs.length; i++) {
        const done = runs[i](f);
        if (done) return done;
      }
      return null;
    };
    const needsScope = hasPattern || (!arrows && node.cases.some((c) => c.body.some((s) => s.type === "Local")));
    return needsScope ? this.scoped(run) : run;
  }

  private caseBody(c: Case, arrows: boolean, isExpression: boolean, binds: LocalVar[]): Exec {
    const { rt } = this;
    if (!arrows) {
      this.vars.push(...binds);
      return c.body.length ? this.statements(c.body) : nothing;
    }
    return this.inside(() => {
      if (!c.value) return this.statements(c.body);
      const { value } = c;
      if (isExpression) {
        const put = this.result_(value);
        this.isAlive = false;
        return (f) => {
          rt.begin(value);
          f.result = put.run!(f);
          return YIELD;
        };
      }
      if (!["Call", "New", "Assign", "Update"].includes(value.type)) this.fail("not a statement", value);
      const { run } = this.value(value);
      return (f) => {
        rt.begin(value);
        run(f);
        return null;
      };
    }, binds);
  }

  private labelKey(label: Expr, type: Type, of: ClassInfo | null): unknown {
    if (of) {
      const name = label.type === "Name" ? label.name : label.type === "Field" ? label.name : null;
      if (name === null || !of.constants.includes(name)) return this.fail(`an enum switch case label must be the name of a constant of ${of.name}`, label);
      return name;
    }
    const v = this.value(label);
    if (v.constant === undefined) this.fail("constant expression required", label);
    const plain = unboxed(type);
    if (isString(type) !== (typeof v.constant === "string") || (!isString(type) && isReference(plain))) this.fail(`constant label of type ${typeName(v.type)} is not assignment compatible with ${typeName(type)}`, label);
    if (!isString(type)) this.convert(v, plain);
    return v.constant;
  }

  /** Whether the cases of a switch leave nothing out. */
  private covers(of: ClassInfo | null, keys: Map<unknown, number>, type: Type, patterns: Pattern[]): boolean {
    if (of && of.constants.length && of.constants.every((c) => keys.has(c))) return true;
    const upper = upperOf(type);
    if (!(upper instanceof ClassType)) return false;
    return this.isCovered(upper.info, patterns);
  }

  private isCovered(info: ClassInfo, patterns: Pattern[], depth = 0): boolean {
    for (const p of patterns) {
      const to = p.of ? erased(readType(p.of, this.names)) : objectType();
      if (!(to instanceof ClassType) || !info.extends(to.info)) continue;
      if (!p.parts || this.isTotal(p, to.info)) return true;
    }
    if (info.kind === "record" && this.partsCover(info, patterns)) return true;
    return depth < 20 && info.isSealed && info.isAbstract && info.children.length > 0 && info.children.every((c) => this.isCovered(c, patterns, depth + 1));
  }

  private isTotal(p: Pattern, info: ClassInfo): boolean {
    return p.parts!.every((part, i) => {
      if (!part.of) return true;
      const type = erased(info.components[i].type);
      if (!isReference(type)) return true;
      const to = erased(readType(part.of, this.names));
      return isSubtype(type, to) && (!part.parts || this.isTotal(part, (to as ClassType).info));
    });
  }

  /** Several patterns for one record can cover it together, when they differ in one part. */
  private partsCover(info: ClassInfo, patterns: Pattern[]): boolean {
    const own = patterns.filter((p) => p.parts && p.of && (erased(readType(p.of, this.names)) as ClassType).info === info);
    return info.components.some((c, i) => {
      const type = erased(c.type);
      const others = own.filter((p) => p.parts!.every((part, k) => k === i || this.isTotal({ ...p, parts: p.parts!.map((q, n) => (n === k ? part : { ...q, of: null, parts: null })) }, info)));
      return others.length > 0 && type instanceof ClassType && this.isCovered(type.info, others.map((p) => p.parts![i]));
    });
  }
}

const signatureOf = (m: MethodInfo) => signature(m).replace(/java\.(\w+\.)+/g, "");

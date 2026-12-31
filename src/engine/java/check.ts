import { type Located, unsupported } from "../errors";
import { type Names, packages, unavailable, unavailableMethods } from "./library";
import type { ClassNode, Expr, Program, TypeNode } from "./parse";
import type { Runtime } from "./runtime";
import { syntaxError } from "./tokens";
import {
  BOOLEAN,
  BYTE,
  CHAR,
  type ClassInfo,
  ClassType,
  type Constant,
  converts,
  core,
  DOUBLE,
  type FieldInfo,
  FLOAT,
  inherited,
  InferVar,
  INT,
  isReference,
  LONG,
  type MethodInfo,
  methodsOf,
  NULL,
  Prim,
  sameParameters,
  settle,
  SHORT,
  type Type,
  typeName,
  TypeVar,
  unboxed,
  UNKNOWN,
  upperOf,
  VOID,
} from "./types";
import { Box, type BoxKind, type Frame, type Inst, type Value } from "./values";

export type Run = (f: Frame) => Value;

/** What is certain about the local variables at one place. */
export interface Flow {
  /** The place cannot be reached, so everything is certain. */
  isVoid: boolean;
  assigned: Set<LocalVar>;
  /** Variables that may have a value. */
  touched: Set<LocalVar>;
}

export interface LocalVar {
  name: string;
  type: Type;
  slot: number;
  owner: Code;
  isFinal: boolean;
  /** Assigned again after its first value, so a lambda cannot use it. */
  isChanged: boolean;
  constant?: Constant;
  loops: number;
  /** The first use inside a lambda or an inner class. */
  captured: { at: Located; by: "a lambda expression" | "an inner class" } | null;
  /** For the parameter of a catch: what the block threw. */
  rethrows?: Type[];
}

/** One body of code with a frame of its own: a method, a lambda or an initializer. */
export interface Code {
  kind: "method" | "lambda";
  parent: Code | null;
  cls: ClassInfo;
  isStatic: boolean;
  slots: { size: number };
  /** What a lambda copies when it is made. */
  captures: { variable: LocalVar; slot: number; get: Run }[];
  /** The type a return needs. Null while a lambda finds out. */
  returns: Type | null;
  found: Type[];
  loops: number;
}

export interface Typed {
  node: Expr;
  type: Type;
  run: Run;
  constant?: Constant;
  /** How an error message calls the value when it is null. */
  source?: string;
  isCall?: boolean;
  /** For a switch expression: its results, each of which is converted on its own. */
  results?: { values: Typed[]; use: (to: Type) => void };
  flows?: { yes: Flow; no: Flow };
  /** Pattern variables that exist when the condition is true or false. */
  binds?: { yes: LocalVar[]; no: LocalVar[] };
}

const kinds = new Map<Type, BoxKind>([
  [INT, "Integer"],
  [LONG, "Long"],
  [DOUBLE, "Double"],
  [FLOAT, "Float"],
  [BOOLEAN, "Boolean"],
  [CHAR, "Character"],
  [BYTE, "Byte"],
  [SHORT, "Short"],
]);
export const boxKind = (t: Type): BoxKind => kinds.get(t)!;

/** Keeps the type of a primitive that a trace could not tell from an int. */
export const shown = (t: Type, v: Value): Value =>
  t === INT || t === BOOLEAN || v === null || typeof v === "object" ? v : new Box(kinds.get(t) ?? "Integer", v);

export const defaultOf = (t: Type): Value => (isReference(t) ? null : t === BOOLEAN ? false : t === LONG ? 0n : 0);

const ranges = new Map<Type, [number, number]>([
  [BYTE, [-128, 127]],
  [SHORT, [-32768, 32767]],
  [CHAR, [0, 65535]],
]);

/** The name a class has inside an error message of the virtual machine. */
export const machineName = (t: Type): string => {
  const upper = upperOf(t);
  if (upper instanceof ClassType) return upper.info === core.String ? "String" : upper.info === core.Object ? "Object" : upper.info.fullName;
  return typeName(upper);
};

export const signature = (m: MethodInfo): string => `${m.name}(${m.params.map(machineName).join(", ")})`;

/** Names, types and conversions: the rules that every part of the compiler needs. */
export abstract class Checker {
  protected cls!: ClassInfo;
  protected code!: Code;
  protected vars: LocalVar[] = [];
  protected flow: Flow = { isVoid: false, assigned: new Set(), touched: new Set() };
  protected isAlive = true;
  /** Exceptions the code so far can throw. */
  protected thrown: { type: Type; at: Located }[] = [];
  /** Classes at the top level. */
  protected readonly top = new Map<string, ClassInfo>();
  protected localClasses: { info: ClassInfo; code: Code }[] = [];
  private readonly imported = new Map<string, ClassInfo>();
  private readonly importedAll: Map<string, ClassInfo>[] = [packages.get("java.lang")!];

  constructor(protected readonly rt: Runtime) {}

  // ------------------------------------------------------------- errors

  protected fail(message: string, at: Located): never {
    return syntaxError(message, at);
  }

  protected incompatible(from: Type, to: Type, at: Located): never {
    const [a, b] = [settle(from), settle(to)];
    if (a === VOID) return this.fail("incompatible types: void cannot be used as a value", at);
    if (a instanceof Prim && b instanceof Prim && a !== BOOLEAN && b !== BOOLEAN && a !== NULL)
      return this.fail(`incompatible types: possible lossy conversion from ${typeName(a)} to ${typeName(b)}`, at);
    return this.fail(`incompatible types: ${typeName(a)} cannot be converted to ${typeName(b)}`, at);
  }

  protected unknown(kind: string, name: string, at: Located, owner?: ClassInfo): never {
    if ((!owner || owner.library) && (unavailable.has(name) || (kind !== "variable" && unavailableMethods.has(name)))) unsupported(name, at);
    if (owner?.library && unavailableMethods.has(name)) unsupported(`${owner.name}.${name}`, at);
    return this.fail(`cannot find symbol: ${kind} ${name}${owner ? ` in ${owner.isImplicit ? "this program" : owner.name}` : ""}`, at);
  }

  // ------------------------------------------------------------- imports

  protected imports({ imports }: Program, isCompact: boolean): void {
    // A compact source file sees all of java.base.
    if (isCompact) this.importedAll.push(...packages.values());
    for (const at of imports) {
      if (at.isStatic) unsupported("import static", at);
      const dot = at.name.lastIndexOf(".");
      const [from, name] = [at.name.slice(0, dot), at.name.slice(dot + 1)];
      let classes = packages.get(from);
      const owner = packages.get(from.slice(0, from.lastIndexOf(".")))?.get(from.slice(from.lastIndexOf(".") + 1));
      if (owner) classes = owner.nested;
      if (!classes) {
        if (/^javax?\./.test(at.name)) unsupported(`import ${at.name}`, at);
        this.fail(`package ${from} does not exist`, at);
      }
      if (name === "*") {
        this.importedAll.push(classes!);
        continue;
      }
      const found = classes!.get(name);
      if (!found) unavailable.has(name) ? unsupported(`import ${at.name}`, at) : this.fail(`cannot find symbol: class ${name} in ${from}`, at);
      this.imported.set(name, found!);
    }
  }

  /** The expression a grader adds may use every class. */
  protected importAll(): void {
    this.importedAll.push(...packages.values());
  }

  // --------------------------------------------------------------- types

  protected findClass(name: string): ClassInfo | undefined {
    const local = this.localClasses.findLast((l) => l.info.name === name);
    if (local) return local.info;
    for (let c: ClassInfo | null = this.cls; c; c = c.outer) {
      if (c.name === name) return c;
      const nested = this.nestedClass(c, name);
      if (nested) return nested;
    }
    return this.top.get(name) ?? this.imported.get(name) ?? this.importedAll.find((p) => p.has(name))?.get(name);
  }

  private nestedClass(info: ClassInfo, name: string, depth = 0): ClassInfo | undefined {
    const own = info.nested.get(name);
    if (own || depth > 50) return own;
    for (const s of info.supers()) {
      const found = this.nestedClass(s.info, name, depth + 1);
      if (found) return found;
    }
  }

  protected abstract typeVar(name: string): TypeVar | undefined;

  protected readonly names: Names = {
    type: (name: string, at: TypeNode): Type => {
      const variable = this.typeVar(name);
      if (variable) return variable;
      const parts = name.split(".");
      if (parts.length > 2 && parts[0] === "java") {
        const found = packages.get(parts.slice(0, -1).join("."))?.get(parts.at(-1)!);
        return found ? this.applied(found, at) : unsupported(name, at);
      }
      let info = this.findClass(parts[0]);
      if (!info) {
        if (parts[0] === "var") this.fail("'var' is not allowed here", at);
        const home = [...packages].find(([, classes]) => classes.has(parts[0]));
        if (home) this.fail(`cannot find symbol: class ${parts[0]} (is \`import ${home[0]}.${parts[0]};\` missing?)`, at);
        this.unknown("class", parts[0], at);
      }
      for (const part of parts.slice(1)) info = info!.nested.get(part) ?? this.unknown("class", part, at, info);
      return this.applied(info!, at);
    },
  };

  private applied(info: ClassInfo, at: TypeNode): Type {
    const count = at.args?.length ?? 0;
    if (count && !info.params.length) this.fail(`type ${info.name} does not take parameters`, at);
    if (count && count !== info.params.length) this.fail(`wrong number of type arguments; required ${info.params.length}`, at);
    for (const a of at.args ?? [])
      if (!a.dims && ["int", "long", "double", "float", "boolean", "char", "byte", "short"].includes(a.name))
        this.fail(`unexpected type: a class such as ${boxNameOf(a.name)} is required here, but ${a.name} was found`, a);
    return new ClassType(info);
  }

  // --------------------------------------------------------------- flow

  protected copyFlow = (flow: Flow): Flow => ({ isVoid: flow.isVoid, assigned: new Set(flow.assigned), touched: new Set(flow.touched) });

  protected merge(a: Flow, b: Flow): Flow {
    const touched = new Set([...a.touched, ...b.touched]);
    if (a.isVoid) return { isVoid: b.isVoid, assigned: new Set(b.assigned), touched };
    if (b.isVoid) return { isVoid: false, assigned: new Set(a.assigned), touched };
    return { isVoid: false, assigned: new Set([...a.assigned].filter((v) => b.assigned.has(v))), touched };
  }

  protected dead(): void {
    this.isAlive = false;
    this.flow = { isVoid: true, assigned: new Set(), touched: new Set(this.flow.touched) };
  }

  protected flowsOf(v: Typed): { yes: Flow; no: Flow } {
    if (v.flows) return v.flows;
    const nothing: Flow = { isVoid: true, assigned: new Set(), touched: new Set(this.flow.touched) };
    if (v.constant === true) return { yes: this.flow, no: nothing };
    if (v.constant === false) return { yes: nothing, no: this.flow };
    return { yes: this.copyFlow(this.flow), no: this.flow };
  }

  // ---------------------------------------------------------- variables

  /** The method, or the initializer, that a piece of code is in. */
  private rootOf(code: Code): Code {
    while (code.kind === "lambda") code = code.parent!;
    return code;
  }

  protected createVariable(name: string, type: Type, at: Located, isFinal = false): LocalVar {
    const root = this.rootOf(this.code);
    if (this.vars.some((v) => v.name === name && this.rootOf(v.owner) === root)) this.fail(`variable ${name} is already defined`, at);
    return { name, type, slot: this.code.slots.size++, owner: this.code, isFinal, isChanged: false, loops: this.code.loops, captured: null };
  }

  protected declareVariable(name: string, type: Type, at: Located, isFinal = false, isAssigned = true): LocalVar {
    const v = this.createVariable(name, type, at, isFinal);
    this.vars.push(v);
    if (isAssigned) this.initialized(v);
    return v;
  }

  protected initialized(v: LocalVar): void {
    this.flow.assigned.add(v);
    this.flow.touched.add(v);
  }

  /** Runs `body` with variables that only exist inside it. */
  protected inside<T>(body: () => T, more: LocalVar[] = []): T {
    const [count, classes] = [this.vars.length, this.localClasses.length];
    this.vars.push(...more);
    const result = body();
    for (const v of this.vars.slice(count))
      if (v.captured && v.isChanged) this.fail(`local variables referenced from ${v.captured.by} must be final or effectively final`, v.captured.at);
    this.vars.length = count;
    this.localClasses.length = classes;
    return result;
  }

  protected findVariable(name: string): LocalVar | undefined {
    return this.vars.findLast((v) => v.name === name);
  }

  /** Reads a variable from the frame of the code that runs, wherever it was declared. */
  protected access(v: LocalVar, at: Located, code = this.code): Run {
    const { slot } = v;
    if (code === v.owner) return (f) => f.locals[slot];
    v.captured ??= { at, by: code.kind === "lambda" ? "a lambda expression" : "an inner class" };
    if (code.kind === "lambda") {
      let known = code.captures.find((c) => c.variable === v);
      if (!known) {
        known = { variable: v, slot: code.slots.size++, get: this.access(v, at, code.parent!) };
        code.captures.push(known);
      }
      const { slot: own } = known;
      return (f) => f.locals[own];
    }
    return this.accessAround(v, at, code);
  }

  private readonly aroundIndex = new Map<ClassInfo, Map<LocalVar, number>>();

  protected aroundVariables = (cls: ClassInfo): LocalVar[] => [...(this.aroundIndex.get(cls)?.keys() ?? [])];

  private accessAround(v: LocalVar, at: Located, code: Code): Run {
    const { cls } = code;
    const local = this.localClasses.find((l) => l.info === cls) ?? this.classCode.get(cls);
    if (!local) return this.fail(`cannot find symbol: variable ${v.name}`, at);
    const known = this.aroundIndex.get(cls) ?? new Map<LocalVar, number>();
    this.aroundIndex.set(cls, known);
    let index = known.get(v);
    if (index === undefined) {
      index = cls.around.length;
      known.set(v, index);
      cls.around.push(this.access(v, at, local.code));
    }
    const i = index;
    return (f) => (f.self as Inst).around!.get(cls)!.values[i];
  }

  /** Where each local or anonymous class was declared. */
  protected readonly classCode = new Map<ClassInfo, { info: ClassInfo; code: Code }>();

  // ------------------------------------------------------------- members

  protected isInside(cls: ClassInfo, outer: ClassInfo): boolean {
    for (let c: ClassInfo | null = cls; c; c = c.outer) if (c === outer) return true;
    return false;
  }

  private topOf(info: ClassInfo): ClassInfo {
    while (info.outer) info = info.outer;
    return info;
  }

  protected canUse(member: { access: string; owner: ClassInfo }): boolean {
    return member.access !== "private" || this.topOf(member.owner) === this.topOf(this.cls);
  }

  protected findField(info: ClassInfo, name: string): FieldInfo | undefined {
    const own = info.fields.get(name);
    if (own) return own;
    for (const s of info.supers()) {
      const found = this.findField(s.info, name);
      if (found) return found;
    }
  }

  /** Methods with this name, without those that are overridden. */
  protected findMethods(info: ClassInfo, name: string): MethodInfo[] {
    const found: { method: MethodInfo; params: Type[] }[] = [];
    for (const method of methodsOf(info)) {
      if (method.name !== name || (method.isStatic && method.owner.kind === "interface" && method.owner !== info)) continue;
      const { params } = inherited(method, info);
      if (!found.some((o) => sameParameters(o.params, params))) found.push({ method, params });
    }
    return found.map((f) => f.method);
  }

  // --------------------------------------------------------- conversions

  /** Whether a constant fits into a smaller type, as in `byte b = 10`. */
  protected fits(v: Typed, to: Type): boolean {
    const range = ranges.get(unboxed(to));
    if (!range || typeof v.constant !== "number" || ![INT, SHORT, CHAR, BYTE].includes(v.type as Prim)) return false;
    return v.constant >= range[0] && v.constant <= range[1];
  }

  /** `isCall`: a constant does not become smaller on its way into a method. */
  protected convert(v: Typed, to: Type, isCall = false): Run {
    if (v.type === VOID) this.incompatible(VOID, to, v.node);
    if (v.results && !(to instanceof InferVar) && to !== UNKNOWN) {
      v.results.use(to);
      return v.run;
    }
    if (!isCall && this.fits(v, to)) return isReference(to) ? this.boxing(v.run, unboxed(to)) : v.run;
    if (!converts(v.type, to)) this.incompatible(v.type, to, v.node);
    return this.coerce(v, to);
  }

  protected boxing(run: Run, from: Type): Run {
    const { rt } = this;
    const kind = boxKind(from);
    return (f) => rt.box(kind, run(f) as number);
  }

  /** Changes how a value is stored. The types must be known to fit. */
  protected coerce(v: Typed, to: Type): Run {
    const from = v.type === UNKNOWN ? to : v.type;
    const target = to instanceof Prim && to !== NULL && to !== UNKNOWN;
    if (from instanceof Prim && from !== NULL) return target ? this.widen(v.run, from, to) : this.boxing(v.run, from);
    if (!target) return v.run;
    const plain = unboxed(settle(from));
    return this.widen(this.unboxing(v, plain), plain, to);
  }

  private unboxing(v: Typed, plain: Type): Run {
    const { rt } = this;
    const { run, node } = v;
    const why = this.nullReason(v);
    const kind = boxKind(plain);
    const read = `${typeName(plain)}Value()`;
    return (f) => {
      const box = run(f);
      if (box === null) {
        rt.position = node;
        rt.fail("NullPointerException", `Cannot invoke "java.lang.${kind}.${read}"${why}`);
      }
      return (box as Box).value;
    };
  }

  protected widen(run: Run, from: Type, to: Type): Run {
    if (from === to || to === INT || to === SHORT || to === CHAR || to === BYTE || to === BOOLEAN) return run;
    if (to === LONG) return (f) => BigInt(run(f) as number);
    if (from === LONG) return to === FLOAT ? (f) => Math.fround(Number(run(f))) : (f) => Number(run(f));
    return to === FLOAT && from === INT ? (f) => Math.fround(run(f) as number) : run;
  }

  protected nullReason({ source, isCall }: Typed): string {
    if (source === undefined) return "";
    return ` because ${isCall ? "the return value of " : ""}"${source}" is null`;
  }

  /** Checks an object before one of its members is used. */
  protected notNull(v: Typed, action: string, at: Located = v.node): Run {
    const { rt } = this;
    const { run } = v;
    if (v.source === "this") return run;
    const message = action + this.nullReason(v);
    return (f) => {
      const o = run(f);
      if (o === null) {
        rt.position = at;
        rt.fail("NullPointerException", message);
      }
      return o;
    };
  }

  protected settled(v: Typed): Typed {
    v.type = settle(v.type);
    return v;
  }

  /** Whether an exception must be declared or caught. */
  protected isChecked(t: Type): boolean {
    const upper = upperOf(t);
    return upper instanceof ClassType && !upper.info.extends(core.RuntimeException) && !upper.info.extends(core.Error);
  }

  protected throws(type: Type, at: Located): void {
    if (this.isChecked(type)) this.thrown.push({ type, at });
  }

  abstract declareClass(node: ClassNode, outer: ClassInfo | null, name: string, fullName: string): ClassInfo;
}

const boxNameOf = (name: string): string => ({ int: "Integer", char: "Character" })[name] ?? name[0].toUpperCase() + name.slice(1);

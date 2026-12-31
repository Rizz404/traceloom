import { EngineError, type Located, unsupported } from "../errors";
import { encodeRune, isRune as isValidRune, REPLACEMENT } from "./bytes";
import { compare, compute, constantText, type Failure, represent, tooLarge } from "./constants";
import { packagePaths, sources } from "./library";
import { type Constant, isRational } from "./numbers";
import {
  bare,
  type Block,
  type Call,
  type Case,
  type Composite,
  type Decl,
  type Expr,
  type File,
  type FuncDecl,
  type FunctionNode,
  guarded,
  type Name,
  parseFile,
  parseResult,
  show,
  type SignatureNode,
  type Spec,
  type Statement,
  type Stmt,
  type TypeParamNode,
  type TypeSpec,
} from "./parse";
import { type Position, refuse } from "./tokens";
import {
  any,
  ArrayType,
  type Basic,
  basics,
  bool,
  Builtin,
  byte,
  comparable,
  Const,
  type Conversion,
  core,
  defaultType,
  error,
  type Field,
  find,
  Func,
  hasNil,
  identical,
  int,
  Interface,
  invalid,
  isBoolean,
  isByte,
  isComparable,
  isFloat,
  isHidden,
  isInteger,
  isInterface,
  isNumeric,
  isOrdered,
  isRune,
  isString,
  isUntyped,
  MapType,
  Named,
  Nil,
  nothing,
  type Obj,
  Package,
  Pending,
  Pointer,
  rune,
  type Selection,
  Signature,
  signatureText,
  Slice,
  string,
  Struct,
  type Term,
  termsOf,
  Tuple,
  type Type,
  TypeName,
  TypeParam,
  typeText,
  under,
  untypedBool,
  untypedFloat,
  untypedInt,
  untypedNil,
  untypedRune,
  untypedString,
  Var,
} from "./types";

type Mode = "none" | "nil" | "constant" | "variable" | "mapindex" | "commaok" | "value" | "type" | "builtin";

/** What the checker knows about an expression. */
interface Operand {
  mode: Mode;
  type: Type;
  expr: Expr;
  value?: Constant;
  /** The name of a built-in function. */
  builtin?: string;
}

/** The names of a block, function or package. */
class Env {
  names = new Map<string, Obj>();
  constructor(
    readonly parent: Env | null,
    readonly fn: Body | null,
  ) {}
}

/** The function whose body is being checked. */
interface Body {
  results: Type[];
  named: Var[];
  vars: Var[];
  defers: boolean;
}

/** Where a statement stands, for `break`, `continue` and `fallthrough`. */
interface Place {
  labels: { name: string; loop: boolean }[];
  breaks: boolean;
  loops: boolean;
  falls: "yes" | "final" | "type switch" | "no";
}

const outside: Place = { labels: [], breaks: false, loops: false, falls: "no" };

/** Something went wrong earlier and has been reported there. */
class FollowOn {}

const comparisons = new Set(["==", "!=", "<", "<=", ">", ">="]);

const universe = new Env(null, null);
for (const t of basics) universe.names.set(t.name, new TypeName(t.name, t, null));
universe.names.set("any", new TypeName("any", any, null));
universe.names.set("comparable", new TypeName("comparable", comparable, null));
universe.names.set("error", new TypeName("error", error, null));
universe.names.set("true", new Const("true", untypedBool, true, null));
universe.names.set("false", new Const("false", untypedBool, false, null));
universe.names.set("nil", new Nil());
for (const name of "append cap clear copy delete len make max min new panic print println recover close complex imag real".split(" "))
  universe.names.set(name, new Builtin(name));
const unavailableTypes = new Set(["complex64", "complex128"]);

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;
const quoted = (path: string) => `"${path}"`;

function operandText({ mode, type, expr, value }: Operand): string {
  const text = show(expr);
  if (mode === "nil") return "nil";
  if (mode === "none") return `${text} (no value)`;
  if (mode === "builtin") return `${text} (built-in)`;
  if (mode === "type") return `${text} (type)`;
  const kind = { mapindex: "map index expression", commaok: "comma, ok expression" }[mode as string] ?? mode;
  const shown = value === undefined ? "" : constantText(value);
  const what = kind + (shown && shown !== text ? ` ${shown}` : "");
  if (isUntyped(type)) return `${text} (${type.name} ${what})`;
  const u = under(type);
  const described =
    type.kind === "named" ? `${u.kind === "basic" ? u.name : u.kind} type ` : "type ";
  const constraint = type.kind === "param" ? ` constrained by ${typeText(type.constraint)}` : "";
  return `${text} (${what} of ${described}${typeText(type)}${constraint})`;
}

/** The types of arguments or results, as "have (number, string)" shows them. */
function summary(types: Type[], variadic = false, spread = false): string {
  const list = types.map((t, i) => {
    const last = i === types.length - 1;
    const text = isUntyped(t) ? (isNumeric(t) ? "number" : t.name.replace("untyped ", "")) : typeText(t);
    if (last && variadic) return `...${typeText((t as Slice).element)}`;
    return last && spread ? `${text}...` : text;
  });
  return `(${list.join(", ")})`;
}

export interface Program {
  /** Package variables, in the order in which Go gives them their values. */
  globals: Spec[];
  constants: Spec[];
  main: Func | null;
}

export class Checker {
  private env = new Env(universe, null);
  private readonly packages = new Map<string, Env>([["main", this.env]]);
  private pkg = "main";
  private body: Body | null = null;
  private iota: bigint | null = null;
  /** The current expression runs a function of the program. */
  private called = false;
  private errors: EngineError[] = [];
  /** Packages can be used without an import in a piece of a program. */
  private loose = true;
  private imports: Package[] = [];
  /** The package variable or function that is being read, and what each of them needs. */
  private owner: Var | Func | null = null;
  private readonly needs = new Map<Var | Func, Set<Var | Func>>();
  private readonly instances = new Map<Func | Named, (Func | Named)[]>();
  private readonly selections = new Map<Type, Map<string, Selection | null>>();
  /** The initial values of package variables of the library, which are computed when they are needed. */
  readonly initial = new Map<Var, Spec>();

  // -------------------------------------------------------------- errors

  private fail(message: string, at: Located): never {
    return refuse(message, at, "compile");
  }

  /** Reports a mistake that does not stop the rest of the check. */
  private report(message: string, at: Located): void {
    this.attempt(() => this.fail(message, at));
  }

  private attempt(run: () => void, ...nodes: unknown[]): void {
    try {
      run();
    } catch (e) {
      if (e instanceof EngineError && e.kind === "syntax") this.errors.push(e);
      else if (!(e instanceof FollowOn)) throw e;
      for (const n of nodes) this.use(n);
    }
  }

  /** Marks every variable in a faulty piece of code as used. */
  private use(node: unknown): void {
    if (Array.isArray(node)) for (const n of node) this.use(n);
    if (typeof node !== "object" || node === null || Object.getPrototypeOf(node) !== Object.prototype) return;
    const e = node as Expr;
    const inner = e.type === "Selector" ? e.object : e;
    if (inner.type !== "Name") return Object.values(node).forEach((child) => this.use(child));
    for (let env: Env | null = this.env; env; env = env.parent) {
      const found = env.names.get(inner.name);
      // The name of a package alone does not use it.
      if (found?.kind === "var" || (found?.kind === "package" && inner !== e)) found.used = true;
      if (found) return;
    }
  }

  /** Go lists its errors by line, so the first of them is the one to show. */
  private finish(): void {
    const { errors } = this;
    this.errors = [];
    if (!errors.length) return;
    const place = (e: EngineError) => (e.line ?? 0) * 100_000 + (e.column ?? 0);
    throw errors.reduce((first, e) => (place(e) < place(first) ? e : first));
  }

  // ------------------------------------------------------------- package

  program(file: File, needsMain: boolean): Program {
    this.loose = !file.whole;
    const { env } = this;
    for (const node of file.imports) this.attempt(() => this.import(node));
    const { functions, globals, constants } = this.collect(file.decls);
    for (const obj of env.names.values()) if (obj.kind === "pending") this.resolve(obj);
    for (const fn of functions) this.checkFunction(fn);
    for (const p of this.imports)
      if (!p.used) {
        const last = p.path.split("/").at(-1);
        this.report(`${quoted(p.path)} imported${last === p.name ? "" : ` as ${p.name}`} and not used`, p.at!);
      }
    const found = env.names.get("main");
    const main = found?.kind === "func" ? found : null;
    if (found && !main) this.report("cannot declare main - must be func", found.kind === "type" || found.kind === "var" || found.kind === "const" ? found.at! : {});
    this.finish();
    if (!main && needsMain) refuse("function main is undeclared in the main package", null, "compile");
    return { globals: this.ordered(globals), constants, main };
  }

  private import({ path, name, ...at }: File["imports"][number]): void {
    if (!Object.hasOwn(sources, path)) unsupported(`import ${quoted(path)}`, at);
    if (name?.name === "_") unsupported("import _", at);
    const own = name?.name ?? path.split("/").at(-1)!;
    if (this.env.names.has(own)) this.fail(`${own} redeclared in this block`, name ?? at);
    const p = new Package(own, path, this.library(path).names, at);
    this.imports.push(p);
    this.env.names.set(own, p);
  }

  /** The names of a package of the standard library. */
  private library(path: string): Env {
    let env = this.packages.get(path);
    if (env) return env;
    env = new Env(universe, null);
    this.packages.set(path, env);
    this.inside(env, path, () => this.collect(parseFile(sources[path]).decls));
    return env;
  }

  /** Works in another package, away from the function that is being checked. */
  private inside<T>(env: Env, pkg: string, run: () => T): T {
    const { env: oldEnv, pkg: oldPkg, body, iota, called, loose, owner } = this;
    Object.assign(this, { env, pkg, body: null, iota: null, loose: pkg !== "main" || loose });
    try {
      return run();
    } finally {
      Object.assign(this, { env: oldEnv, pkg: oldPkg, body, iota, called, loose, owner });
    }
  }

  /** Makes the declarations of a package known, without reading them yet. */
  private collect(decls: Decl[]): { functions: Func[]; globals: Spec[]; constants: Spec[] } {
    const { env, pkg } = this;
    const functions: Func[] = [];
    const methods: FuncDecl[] = [];
    const globals: Spec[] = [];
    const constants: Spec[] = [];
    const later = (name: Name, read: () => void) =>
      this.attempt(() => this.declare(name, new Pending(name.name, name, () => this.inside(env, pkg, read))));
    for (const d of decls)
      if (d.type === "Func") {
        if (d.receiver) {
          methods.push(d);
          continue;
        }
        const { name } = d;
        const fn = new Func(name.name, pkg, null, d);
        if (!d.fn.body && pkg === "main") this.report("missing function body", d.name);
        if (name.name === "init" && pkg === "main") unsupported("func init", name);
        if (name.name === "main" && pkg === "main" && (d.params.length || d.fn.signature.params.length || d.fn.signature.results.length))
          this.report("func main must have no arguments and no return values", name);
        later(name, () => this.header(fn));
        if (name.name === "_") this.inside(env, pkg, () => this.header(fn));
        functions.push(fn);
      } else if (d.type === "Type") for (const spec of d.specs) later(spec.name, () => this.typeDecl(spec, true));
      else
        for (const spec of d.specs) {
          let busy = false;
          const read = () => {
            if (spec.vars) return;
            if (busy) this.fail(`initialization cycle or refers to itself: ${spec.names[0].name}`, spec.names[0]);
            busy = true;
            const vars = d.type === "Var" ? spec.names.map((n) => new Var(n.name, null, n, true)) : [];
            this.owner = vars[0] ?? null;
            try {
              if (d.type === "Var") this.varSpec(spec, vars);
              else this.constSpec(spec, true);
            } catch (e) {
              for (const v of vars) v.type = invalid;
              throw e;
            } finally {
              for (const v of vars) {
                if (v.name !== "_") env.names.set(v.name, v);
                if (pkg !== "main") this.initial.set(v, spec);
              }
            }
          };
          for (const n of spec.names) later(n, read);
          if (spec.names.every((n) => n.name === "_")) this.attempt(() => this.inside(env, pkg, read));
          (d.type === "Var" ? globals : constants).push(spec);
        }
    for (const d of methods) this.attempt(() => functions.push(this.method(d)));
    return { functions, globals, constants };
  }

  /** Attaches a method to its type, whose fields need not be known yet. */
  private method(d: FuncDecl): Func {
    let typ = bare(d.receiver!.typ);
    const pointer = typ.type === "Star";
    if (typ.type === "Star") typ = bare(typ.value);
    const base = typ.type === "Index" ? typ.object : typ;
    if (base.type !== "Name") return this.fail(`invalid receiver type ${show(base)}`, base);
    let found = this.env.names.get(base.name);
    if (found?.kind === "pending") {
      this.resolve(found);
      found = this.env.names.get(base.name);
    }
    if (!found) {
      if (universe.names.has(base.name)) this.fail(`cannot define new methods on non-local type ${base.name}`, base);
      return this.fail(`undefined: ${base.name}`, base);
    }
    if (found.kind !== "type") return this.fail(`${base.name} is not a type`, base);
    const named = found.type;
    if (named.kind !== "named" || named.pkg !== this.pkg) return this.fail(`cannot define new methods on non-local type ${typeText(named)}`, base);
    if (named.resolved && ["pointer", "interface"].includes(under(named).kind))
      this.fail(`invalid receiver type ${named.name} (pointer or interface type)`, base);
    if (d.params.length) this.fail("syntax error: method must have no type parameters", d.name);
    const fn = new Func(d.name.name, this.pkg, null, d);
    fn.receiver = named;
    fn.pointer = pointer;
    if (fn.name === "_") return fn;
    if (named.methods.has(fn.name)) this.fail(`method ${named.name}.${fn.name} already declared`, d.name);
    const u = under(named);
    if (u.kind === "struct" && u.fields.some((f) => f.name === fn.name)) this.fail(`field and method with the same name ${fn.name}`, d.name);
    named.methods.set(fn.name, fn);
    return fn;
  }

  private resolve(p: Pending): void {
    if (p.busy) return;
    p.busy = true;
    this.attempt(p.read);
  }

  /** Reads the types of the parameters and results. */
  private header(fn: Func): void {
    const { decl, receiver } = fn;
    if (!decl || fn.type) return;
    const env = new Env(this.packages.get(fn.pkg)!, null);
    if (!receiver) this.packages.get(fn.pkg)!.names.set(fn.name, fn);
    try {
      this.inside(env, fn.pkg, () => {
        const generic = receiver ? [] : this.typeParams(decl.params, env);
        if (receiver) this.bindReceiver(fn, receiver.params);
        fn.type = this.signature(decl.fn.signature, generic);
      });
    } catch (e) {
      fn.type = new Signature([], [invalid]);
      throw e;
    }
  }

  private typeParams(nodes: TypeParamNode[], env: Env): TypeParam[] {
    const params = nodes.map(({ name }) => {
      const p = new TypeParam(name.name);
      this.declareIn(env, name, new TypeName(name.name, p, name));
      return p;
    });
    nodes.forEach(({ constraint }, i) => (params[i].constraint = this.constraint(constraint)));
    for (const p of params) p.ready = true;
    return params;
  }

  private constraint(e: Expr): Type {
    const type = this.typ(e, true);
    if (type.kind === "param") return this.fail("cannot use a type parameter as constraint", e);
    return under(type).kind === "interface" ? type : new Interface(new Map(), [{ tilde: false, type }]);
  }

  /** `func (s *Stack[T])` gives the type parameters of Stack its own names. */
  private bindReceiver({ decl }: Func, types: Type[]): void {
    let typ = bare(decl!.receiver!.typ);
    if (typ.type === "Star") typ = bare(typ.value);
    const names = typ.type === "Index" ? typ.indexes : [];
    if (names.length !== types.length)
      this.fail(
        names.length ? `receiver declares ${names.length} type parameters, but receiver base type declares ${types.length}` : `cannot use generic type ${show(typ)} without instantiation`,
        typ,
      );
    names.forEach((n, i) => {
      if (n.type !== "Name") return this.fail(`receiver type parameter ${show(n)} must be an identifier`, n);
      this.declare(n, new TypeName(n.name, types[i], n, types[i].kind !== "param"));
    });
  }

  private checkFunction(fn: Func): void {
    if (!fn.decl?.fn.body) return;
    if (!fn.type) this.attempt(() => this.header(fn));
    const generic = fn.type?.generic ?? [];
    // The mistake in its header has been reported.
    if (!fn.receiver && generic.length !== fn.decl.params.length) return this.use(fn.decl.fn.body);
    const params = fn.receiver ? fn.receiver.params : generic;
    const node = params.length ? structuredClone(fn.decl) : fn.decl;
    this.attempt(() => this.function(fn, node, params));
    if (!params.length) fn.fn = node.fn;
  }

  /** Checks the body of a declared function, with its type parameters bound to `types`. */
  private function(fn: Func, decl: FuncDecl, types: Type[]): void {
    const env = new Env(this.packages.get(fn.pkg)!, null);
    this.inside(env, fn.pkg, () => {
      this.owner = fn;
      if (fn.receiver) this.bindReceiver(fn, types);
      else decl.params.forEach(({ name }, i) => this.declare(name, new TypeName(name.name, types[i], name, types[i].kind !== "param")));
      const signature = this.signature(decl.fn.signature);
      let receiver: Var | null = null;
      if (decl.receiver) {
        const { name, typ } = decl.receiver;
        receiver = new Var(name?.name ?? "_", this.typ(typ), name ?? decl);
      }
      this.functionBody(decl.fn, signature, receiver);
    });
  }

  /** The body of a function the program calls, checked for the types it is called with. */
  load(fn: Func): FunctionNode {
    if (fn.fn) return fn.fn;
    const decl = structuredClone(fn.decl!);
    const errors = this.errors;
    this.errors = [];
    guarded(() => this.function(fn, decl, fn.args));
    this.finish();
    this.errors = errors;
    return (fn.fn = decl.fn);
  }

  /** The order in which package variables get their values: each after those it needs. */
  private ordered(specs: Spec[]): Spec[] {
    const waiting = specs.filter((s) => s.values.length || s.typ);
    const out: Spec[] = [];
    const owner = new Map(waiting.flatMap((s) => (s.vars ?? []).map((v) => [v, s] as const)));
    const done = new Set<Spec>();
    const visit = (spec: Spec, path: Set<Spec>) => {
      if (done.has(spec)) return;
      if (path.has(spec)) this.fail(`initialization cycle or refers to itself: ${spec.names[0].name}`, spec.names[0]);
      path.add(spec);
      const seen = new Set<Var | Func>();
      const wanted: Spec[] = [];
      const walk = (o: Var | Func) => {
        if (seen.has(o)) return;
        seen.add(o);
        for (const n of this.needs.get(o) ?? []) {
          const s = n.kind === "var" ? owner.get(n) : undefined;
          if (s) wanted.push(s);
          else walk(n);
        }
      };
      if (spec.vars) walk(spec.vars[0]);
      for (const s of waiting) if (wanted.includes(s)) visit(s, path);
      path.delete(spec);
      done.add(spec);
      out.push(spec);
    };
    for (const s of waiting) visit(s, new Set());
    return out;
  }

  private need(o: Var | Func): void {
    if (!this.owner) return;
    const known = this.needs.get(this.owner);
    if (known) known.add(o);
    else this.needs.set(this.owner, new Set([o]));
  }

  /** Checks the expressions to evaluate after the program. A single call may return several values. */
  result(code: string, line: number): { exprs: Expr[]; types: Type[] } {
    return guarded(() => {
      const exprs = parseResult(code, line);
      const types: Type[] = [];
      this.inside(new Env(this.packages.get("main")!, null), "main", () => {
        this.loose = true;
        this.body = { results: [], named: [], vars: [], defers: false };
        for (const e of exprs)
          this.attempt(() => {
            const x = this.raw(e);
            if (x.mode === "none") return;
            if (exprs.length === 1 && x.type.kind === "tuple") {
              types.push(...x.type.types);
              return;
            }
            if (x.mode === "nil") {
              types.push(untypedNil);
              return;
            }
            this.single(x);
            this.assign(x, null, "result");
            types.push(x.type);
          });
      });
      this.finish();
      return { exprs, types };
    });
  }

  // --------------------------------------------------------------- names

  private declareIn(env: Env, name: Name, obj: Obj): void {
    if (name.name === "_") return;
    const old = env.names.get(name.name);
    if (old) this.fail(`${name.name} redeclared in this block`, name);
    env.names.set(name.name, obj);
  }

  private declare(name: Name, obj: Obj): void {
    this.declareIn(this.env, name, obj);
  }

  private variable(name: Name, type: Type | null): Var {
    const v = new Var(name.name, type, name);
    if (name.name !== "_") this.body?.vars.push(v);
    return v;
  }

  private inner<T>(run: () => T): { result: T; declares: boolean } {
    const outer = this.env;
    const env = new Env(outer, this.body);
    this.env = env;
    try {
      return { result: run(), declares: env.names.size > 0 };
    } finally {
      this.env = outer;
    }
  }

  private lookup(name: string): Obj | undefined {
    for (let env: Env | null = this.env; env; env = env.parent) {
      let found = env.names.get(name);
      if (found?.kind === "pending") {
        if (found.busy) return this.fail(`initialization cycle or refers to itself: ${name}`, found.at);
        this.resolve(found);
        found = env.names.get(name);
        if (found?.kind === "pending") throw new FollowOn();
      }
      if (!found) continue;
      if (found.kind === "var" && (found.global || env.fn !== this.body)) found.shared = true;
      return found;
    }
    const path = this.loose ? packagePaths.get(name) : undefined;
    return path ? new Package(name, path, this.library(path).names) : undefined;
  }

  private known(name: string, at: Located): Obj {
    if (name === "_") this.fail("cannot use _ as value or type", at);
    const found = this.lookup(name);
    if (found) return found;
    if (unavailableTypes.has(name)) unsupported("complex numbers", at);
    return this.fail(`undefined: ${name}`, at);
  }

  /** A name of an imported package. */
  private member(p: Package, name: string, at: Position): Obj {
    p.used = true;
    const env = this.library(p.path);
    let found = env.names.get(name);
    if (found?.kind === "pending") {
      this.resolve(found);
      found = env.names.get(name);
    }
    if (found && found.kind !== "pending" && !isHidden(name, p.path, this.pkg)) return found;
    const other = [...env.names.keys()].find((k) => k !== name && !isHidden(k, p.path, this.pkg) && k.toLowerCase() === name.toLowerCase());
    if (other) this.fail(`undefined: ${p.name}.${name} (but have ${other})`, at);
    if (isHidden(name, p.path, this.pkg)) this.fail(`undefined: ${p.name}.${name}`, at);
    return unsupported(`${p.name}.${name}`, at);
  }

  /** A type of the library, for values the interpreter makes itself. */
  libraryType(path: string, name: string): Named {
    return this.inside(this.library(path), path, () => (this.known(name, {}) as TypeName).type as Named);
  }

  // --------------------------------------------------------------- types

  typ(e: Expr, constraint = false): Type {
    const type = this.typeOf(e, constraint);
    if (type === invalid) throw new FollowOn();
    const u = constraint || type.kind === "param" || (type.kind === "named" && !type.resolved) ? null : under(type);
    if (u?.kind === "interface" && (u.terms || u.comparable))
      this.fail(`cannot use type ${typeText(type)} outside a type constraint: interface ${u.comparable && !u.terms ? "is (or embeds) comparable" : "contains type constraints"}`, e);
    return type;
  }

  private typeOf(e: Expr, constraint: boolean): Type {
    switch (e.type) {
      case "Name":
      case "Selector": {
        const found = this.typeObject(e);
        if (found.type.kind === "named" && found.type.params.length && !found.type.origin)
          this.fail(`cannot use generic type ${typeText(found.type)}[${found.type.params.map((p) => `${p.name} ${typeText(p.constraint)}`).join(", ")}] without instantiation`, e);
        return found.type;
      }
      case "Paren":
        return this.typ(e.value, constraint);
      case "Star":
        return new Pointer(this.typ(e.value));
      case "ArrayType": {
        if (e.length === null) return new Slice(this.typ(e.element));
        if (e.length === "...") return this.fail("invalid use of [...] array (outside a composite literal)", e);
        const length = this.arrayLength(e.length);
        return new ArrayType(this.typ(e.element), length);
      }
      case "MapType": {
        const key = this.typ(e.key);
        const value = this.typ(e.value);
        const isKnown = key.kind === "named" ? key.resolved : key.kind !== "param" || key.ready;
        if (isKnown && !isComparable(key)) this.fail(`invalid map key type ${typeText(key)}`, e.key);
        return new MapType(key, value);
      }
      case "FuncType":
        return this.signature(e.signature);
      case "StructType": {
        const fields: Field[] = [];
        const seen = new Set<string>();
        for (const f of e.fields) {
          const type = this.typ(f.typ);
          const { name } = f.name;
          if (name !== "_" && seen.has(name)) this.fail(`${name} redeclared`, f.name);
          seen.add(name);
          if (f.embedded && type.kind === "param") this.fail("embedded field type cannot be a type parameter", f.typ);
          fields.push({ name, type, embedded: f.embedded, pkg: this.pkg });
        }
        return new Struct(fields);
      }
      case "InterfaceType": {
        const methods = new Map<string, Signature>();
        let terms: Term[] | null = null;
        let isComparable = false;
        for (const m of e.members) {
          if (m.name) {
            if (methods.has(m.name.name)) this.fail(`duplicate method ${m.name.name}`, m.name);
            methods.set(m.name.name, this.signature(m.signature!));
            continue;
          }
          const own: Term[] = [];
          let all = false;
          for (const { tilde, typ } of m.terms!) {
            const type = this.typ(typ, true);
            const u = under(type);
            if (type.kind === "param") this.fail("term cannot be a type parameter", typ);
            if (tilde && u.kind === "interface") this.fail(`invalid use of ~ (${typeText(type)} is an interface)`, typ);
            if (tilde && !identical(u, type)) this.fail(`invalid use of ~ (underlying type of ${typeText(type)} is ${typeText(u)})`, typ);
            if (u.kind !== "interface") own.push({ tilde, type });
            else {
              if (m.terms!.length > 1 && (u.methods.size || u.comparable)) this.fail(`cannot use ${typeText(type)} in union`, typ);
              for (const [name, signature] of u.methods) methods.set(name, signature);
              isComparable ||= u.comparable;
              if (u.terms) own.push(...u.terms);
              else all = true;
            }
          }
          if (!all) terms = terms ? terms.filter((t) => own.some((o) => identical(o.type, t.type))) : own;
        }
        return new Interface(methods, terms, isComparable);
      }
      case "Index": {
        const { type } = this.typeObject(e.object);
        if (type.kind !== "named" || !type.params.length) return this.fail(`invalid operation: ${show(e)} (${show(e.object)} is not a generic type)`, e.object);
        const args = e.indexes.map((i) => this.typ(i));
        if (args.length !== type.params.length)
          this.fail(`${args.length < type.params.length ? "not enough" : "too many"} type arguments for type ${type.name}: have ${args.length}, want ${type.params.length}`, e);
        this.verify(type.params, args, e.indexes);
        return this.instantiate(type, args);
      }
      case "Ellipsis":
        return this.fail("invalid use of ...", e);
      default:
        return this.fail(`${show(e)} is not a type`, e);
    }
  }

  private typeObject(e: Expr): TypeName {
    let found: Obj;
    if (e.type === "Name") found = this.known(e.name, e);
    else if (e.type === "Selector" && e.object.type === "Name") {
      const p = this.known(e.object.name, e.object);
      if (p.kind !== "package") return this.fail(`${show(e)} is not a type`, e);
      found = this.member(p, e.name, e.at);
    } else return this.fail(`${show(e)} is not a type`, e);
    if (found.kind !== "type") {
      if (found.kind === "var" || found.kind === "package") found.used = true;
      const kinds: Record<string, string> = { nil: "untyped nil", const: "constant", func: "function", package: "package name", builtin: "built-in function" };
      const kind = found.kind === "var" ? `${found.global ? "package-level" : "local"} variable` : kinds[found.kind];
      return this.fail(`${show(e)} (${kind}) is not a type`, e);
    }
    return found;
  }

  private arrayLength(e: Expr): number {
    const x = this.expr(e);
    if (x.mode !== "constant") return this.fail(`invalid array length ${show(e)}`, e);
    const done = isUntyped(x.type) || isInteger(x.type) ? represent(x.value!, int) : "invalid";
    if (typeof done === "string") return this.fail(`array length ${operandText(x)} must be integer`, e);
    if ((done.value as bigint) < 0n) return this.fail(`invalid array length ${show(e)} (${operandText(x)})`, e);
    return Number(done.value as bigint);
  }

  private signature({ params, results }: SignatureNode, generic: TypeParam[] = []): Signature {
    let variadic = false;
    const list = params.map((p, i) => {
      if (p.typ.type !== "Ellipsis") return this.typ(p.typ);
      if (i < params.length - 1) this.fail("can only use ... with final parameter in list", p.typ);
      variadic = true;
      return new Slice(this.typ(p.typ.element));
    });
    return new Signature(list, results.map((r) => this.typ(r.typ)), variadic, generic);
  }

  private typeDecl(spec: TypeSpec, isGlobal = false): void {
    const { name } = spec;
    const put = (type: Type) => {
      const obj = new TypeName(name.name, type, name);
      if (isGlobal) this.packages.get(this.pkg)!.names.set(name.name, obj);
      else this.declare(name, obj);
    };
    if (spec.alias) return put(this.typ(spec.typ));
    const named = new Named(name.name, this.pkg);
    put(named);
    const run = () => {
      try {
        const own = this.typ(spec.typ, true);
        if (own.kind === "param") this.fail("cannot use a type parameter as RHS in type declaration", spec.typ);
        named.underlying = under(own);
        this.checkSize(named, spec);
      } catch (e) {
        named.underlying = invalid;
        throw e;
      }
    };
    if (!spec.params.length) return run();
    this.inner(() => {
      named.params = this.typeParams(spec.params, this.env);
      run();
    });
  }

  /** A struct cannot contain itself, only a pointer to itself. */
  private checkSize(named: Named, spec: TypeSpec): void {
    const visit = (t: Type, path: Named[]): void => {
      if (t.kind === "named") {
        const base = t.origin ?? t;
        if (path.includes(base)) {
          if (base !== named) return;
          const names = [...path, base].map((p) => p.name);
          const cycle = names.length > 2 ? `\n${names.slice(1).map((n, i) => `\t${names[i]} refers to ${n}`).join("\n")}` : `: ${named.name} refers to itself`;
          this.fail(`invalid recursive type${cycle.startsWith(":") ? cycle : ` ${named.name}${cycle}`}`, spec.name);
        }
        if (base.resolved) visit(base.underlying, [...path, base]);
      } else if (t.kind === "struct") for (const f of t.fields) visit(f.type, path);
      else if (t.kind === "array") visit(t.element, path);
    };
    visit(named, []);
  }

  private instantiate(origin: Named, args: Type[]): Named {
    const known = (this.instances.get(origin) ?? []) as Named[];
    const old = known.find((n) => n.args.every((a, i) => identical(a, args[i])));
    if (old) return old;
    if (known.length > MAX_INSTANCES || args.some((a) => typeDepth(a) > MAX_DEPTH)) this.fail("instantiation cycle", {});
    const named = new Named(origin.name, origin.pkg, origin, args);
    named.expand = () => this.substitute(origin.underlying, origin.params, args);
    this.instances.set(origin, [...known, named]);
    return named;
  }

  /** Puts types in the place of type parameters. */
  private substitute(type: Type, params: TypeParam[], args: (Type | undefined)[]): Type {
    if (!params.length) return type;
    const go = (t: Type): Type => {
      switch (t.kind) {
        case "param":
          return args[params.indexOf(t)] ?? t;
        case "named":
          return t.args.length ? this.instantiate(t.origin!, t.args.map(go)) : t;
        case "pointer":
          return new Pointer(go(t.to));
        case "slice":
          return new Slice(go(t.element));
        case "array":
          return new ArrayType(go(t.element), t.length);
        case "map":
          return new MapType(go(t.key), go(t.value));
        case "struct":
          return new Struct(t.fields.map((f) => ({ ...f, type: go(f.type) })));
        case "func":
          return new Signature(t.params.map(go), t.results.map(go), t.variadic, t.generic);
        case "interface":
          if (!t.methods.size && !t.terms) return t;
          return new Interface(
            new Map([...t.methods].map(([name, s]) => [name, go(s) as Signature])),
            t.terms && t.terms.map((x) => ({ ...x, type: go(x.type) })),
            t.comparable,
          );
        case "tuple":
          return new Tuple(t.types.map(go));
        default:
          return t;
      }
    };
    return go(type);
  }

  /** The method of an instance of a generic type. */
  private instanceMethod = (named: Named, method: Func): Func => {
    if (!method.type) this.header(method);
    if (!named.origin) return method;
    const old = named.methods.get(method.name);
    if (old) return old;
    const type = this.substitute(method.type!, named.origin.params, named.args) as Signature;
    const fn = new Func(method.name, method.pkg, type, method.decl);
    fn.receiver = named;
    fn.pointer = method.pointer;
    fn.args = named.args;
    named.methods.set(fn.name, fn);
    return fn;
  };

  private instanceFunction(fn: Func, args: Type[]): Func {
    const known = (this.instances.get(fn) ?? []) as Func[];
    const old = known.find((f) => f.args.every((a, i) => identical(a, args[i])));
    if (old) return old;
    if (known.length > MAX_INSTANCES || args.some((a) => typeDepth(a) > MAX_DEPTH)) this.fail("instantiation cycle", fn.decl!.name);
    const { params, results, variadic, generic } = fn.type!;
    const plain = new Signature(params, results, variadic);
    const instance = new Func(fn.name, fn.pkg, this.substitute(plain, generic, args) as Signature, fn.decl);
    instance.args = args;
    this.instances.set(fn, [...known, instance]);
    return instance;
  }

  private find(type: Type, name: string): Selection | "ambiguous" | null {
    return find(type, name, this.instanceMethod);
  }

  /** A method that values of a type have when they are inside an interface. */
  methodOf(type: Type, name: string): Selection | null {
    let known = this.selections.get(type);
    if (!known) this.selections.set(type, (known = new Map()));
    let found = known.get(name);
    if (found === undefined) {
      const any = this.find(type, name);
      found = !any || any === "ambiguous" || any.field || (any.method?.pointer && !any.indirect) ? null : any;
      known.set(name, found);
    }
    return found;
  }

  /** Why a type does not implement an interface, or null when it does. */
  implements(type: Type, wanted: Type, verb = "implement"): string | null {
    const u = under(wanted) as Interface;
    const refuse = (why: string) => `${typeText(type)} does not ${verb} ${typeText(wanted)} ${why}`;
    for (const [name, signature] of u.methods) {
      const found = this.find(type, name);
      if (!found || found === "ambiguous") {
        const to = type.kind === "pointer" ? type.to : null;
        if (to && isInterface(to)) return refuse(`(type ${typeText(type)} is pointer to interface, not interface)`);
        return refuse(`(missing method ${name})`);
      }
      if (found.field) return refuse(`(missing method ${name})`);
      if (!identical(found.type, signature))
        return refuse(`(wrong type for method ${name})\n\t\thave ${name}${signatureText(found.type as Signature)}\n\t\twant ${name}${signatureText(signature)}`);
      if (found.method?.pointer && !found.indirect) return refuse(`(method ${name} has pointer receiver)`);
    }
    if (u.comparable && !isComparable(type)) return `${typeText(type)} does not ${verb} comparable`;
    if (!u.terms) return null;
    const fits = (t: Type) => u.terms!.some((x) => identical(x.type, t) || (x.tilde && identical(x.type, under(t))));
    const own = termsOf(type);
    if (own ? own.every((x) => fits(x.type)) : type.kind !== "param" && fits(type)) return null;
    const near = u.terms.find((x) => !x.tilde && identical(x.type, under(type)));
    if (near) return refuse(`(possibly missing ~ for ${typeText(near.type)} in ${typeText(wanted)})`);
    if (type.kind === "param") return refuse("").trim();
    return refuse(`(${typeText(type)} missing in ${u.terms.map((x) => (x.tilde ? "~" : "") + typeText(x.type)).join(" | ")})`);
  }

  /** Whether a value of this type can be taken out of an interface as `to`. */
  matches(type: Type, to: Type): boolean {
    return isInterface(to) ? this.implements(type, to) === null : identical(type, to);
  }

  private verify(params: TypeParam[], args: Type[], at: Located | Expr[]): void {
    params.forEach((p, i) => {
      if (args[i].kind === "named" && !(args[i] as Named).resolved) return;
      const cause = this.implements(args[i], this.substitute(p.constraint, params, args), "satisfy");
      if (cause !== null) this.fail(cause, Array.isArray(at) ? at[i] : at);
    });
  }

  // --------------------------------------------------------- conversions

  /** Whether an untyped operand can take a type, with the value it then has. */
  private implicit(x: Operand, target: Type): { type: Type; value?: Constant } | Failure {
    if (isUntyped(target)) {
      if (x.type === target) return { type: target };
      const both = isNumeric(x.type) && isNumeric(target);
      return both ? { type: (x.type as Basic).untyped > target.untyped ? x.type : target } : "invalid";
    }
    if (x.mode === "nil") return hasNil(target) ? { type: target } : "invalid";
    if (target.kind === "param") {
      const terms = termsOf(target);
      const fits = terms?.length && terms.every((t) => typeof this.implicit(x, t.type) !== "string");
      return fits ? { type: target, value: x.value } : "invalid";
    }
    const u = under(target);
    if (u.kind === "interface") return u.methods.size ? "invalid" : { type: defaultType(x.type), value: x.value };
    if (u.kind !== "basic") return "invalid";
    if (x.mode === "constant") {
      const done = represent(x.value!, u);
      return typeof done === "string" ? done : { type: target, value: done.value };
    }
    const fits = isBoolean(x.type) ? isBoolean(target) : isNumeric(x.type) && isNumeric(target);
    return fits ? { type: target } : "invalid";
  }

  /** Records the type that an untyped operand has got. */
  private give(x: Operand, { type, value }: { type: Type; value?: Constant }): void {
    if (x.value !== undefined && value !== undefined) {
      if (isFloat(type) && typeof value === "bigint") value = { num: value, den: 1n };
      x.value = value;
      x.expr.constant = value;
    }
    this.settle(x.expr, type);
    x.type = type;
  }

  private settle(e: Expr, type: Type): void {
    if (!e.of || !isUntyped(e.of)) return;
    e.of = type;
    if (e.type === "Paren" || e.type === "Unary") this.settle(e.value, type);
    if (e.type !== "Binary" || comparisons.has(e.operator)) return;
    const isShift = e.operator === "<<" || e.operator === ">>";
    if (isShift && e.constant === undefined && !isUntyped(type)) {
      if (!isInteger(type)) this.fail(`invalid operation: shifted operand ${show(e.left)} (type ${typeText(type)}) must be integer`, e.left);
      const { constant } = e.left;
      const u = under(type);
      if (constant !== undefined && u.kind === "basic") {
        const done = represent(constant, u);
        if (typeof done === "string") this.fail(`cannot use ${show(e.left)} (untyped int constant) as ${typeText(type)} value (${done})`, e.left);
      }
    }
    this.settle(e.left, type);
    if (!isShift) this.settle(e.right, type);
  }

  private misfit(x: Operand, target: Type, why: Failure): never {
    const [text, type] = [operandText(x), typeText(target)];
    return this.fail(why === "truncated" ? `${text} truncated to ${type}` : why === "overflows" ? `${text} overflows ${type}` : `cannot convert ${text} to type ${type}`, x.expr);
  }

  private convertUntyped(x: Operand, target: Type): void {
    if (!isUntyped(x.type)) return;
    const done = this.implicit(x, target);
    if (typeof done === "string") this.misfit(x, target.kind === "param" ? target : under(target), done);
    else this.give(x, done);
  }

  /** Why an operand cannot be assigned to a type: null when it can, "" when there is nothing to add. */
  private assignable(x: Operand, to: Type): string | null {
    const from = x.type;
    if (identical(from, to)) return null;
    if (isUntyped(from)) return typeof this.implicit(x, to) === "string" ? "" : null;
    const [a, b] = [from.kind === "param" ? from : under(from), to.kind === "param" ? to : under(to)];
    const isPlain = (t: Type) => t.kind !== "named" && t.kind !== "basic" && t.kind !== "param";
    if (a.kind !== "param" && b.kind !== "param" && (isPlain(from) || isPlain(to)) && identical(a, b)) return null;
    if (isInterface(to)) {
      const cause = this.implements(from, to);
      return cause && isInterface(from) && this.implements(to, from) === null ? "need type assertion" : cause;
    }
    if (b.kind === "pointer" && isInterface(b.to) && a.kind !== "pointer") return `type ${typeText(to)} is pointer to interface, not interface`;
    if (isInterface(from) && this.implements(to, from) === null) return "need type assertion";
    return "";
  }

  /** Stores an operand in something of a type. A null type takes the type of the operand. */
  private assign(x: Operand, type: Type | null, context: string): void {
    if (isUntyped(x.type)) {
      let target = type;
      if (x.mode === "nil") {
        if (!type) this.fail(`use of untyped nil in ${context}`, x.expr);
      } else if (!type || isInterface(type)) target = defaultType(x.type);
      const done = this.implicit(x, target!);
      if (typeof done === "string")
        this.fail(`cannot use ${operandText(x)} as ${typeText(target!)} value in ${context}${done === "invalid" ? "" : ` (${done})`}`, x.expr);
      else this.give(x, done);
    }
    if (x.type.kind === "func" && x.type.generic.length) this.instantiateFor(x, type);
    if (!type) return;
    const cause = x.mode === "nil" ? null : this.assignable(x, type);
    if (cause !== null) this.fail(`cannot use ${operandText(x)} as ${typeText(type)} value in ${context}${cause && `: ${cause}`}`, x.expr);
    if (x.mode !== "nil" && isInterface(type) && !isInterface(x.type)) x.expr.box = x.type;
  }

  /** One result of a call that returns several. Returns what has to happen to it. */
  private assignResult(from: Type, type: Type | null, context: string, expr: Expr): Conversion {
    const x: Operand = { mode: "value", type: from, expr };
    if (!type) return null;
    if (isUntyped(from)) {
      if (!isBoolean(type) && !isInterface(type)) this.fail(`cannot use ${operandText(x)} as ${typeText(type)} value in ${context}`, expr);
      return isInterface(type) ? bool : null;
    }
    const cause = this.assignable(x, type);
    if (cause !== null) this.fail(`cannot use ${operandText(x)} as ${typeText(type)} value in ${context}${cause && `: ${cause}`}`, expr);
    return isInterface(type) && !isInterface(from) ? from : null;
  }

  private convertible(x: Operand, to: Type): boolean {
    if (this.assignable(x, to) === null) return true;
    const spread = (t: Type): Type[] => (t.kind === "param" ? (termsOf(t) ?? []).map((x) => x.type) : [t]);
    if (x.type.kind === "param" || to.kind === "param") {
      const [a, b] = [spread(x.type), spread(to)];
      return a.length > 0 && b.length > 0 && a.every((f) => b.every((t) => this.convertible({ ...x, type: f }, t)));
    }
    const [a, b] = [under(x.type), under(to)];
    if (identical(a, b)) return true;
    if (a.kind === "pointer" && b.kind === "pointer") return identical(under(a.to), under(b.to));
    if (isNumeric(a) && isNumeric(b)) return true;
    const isText = (t: Type) => t.kind === "slice" && (isByte(t.element) || isRune(t.element));
    if (isString(b)) return isInteger(a) || isText(a);
    if (isString(a)) return isText(b);
    if (a.kind !== "slice") return false;
    if (b.kind === "array") return identical(a.element, b.element);
    if (b.kind === "pointer" && under(b.to).kind === "array") unsupported("converting a slice to an array pointer", x.expr);
    return false;
  }

  private conversion(e: Call, to: Type, isParam: boolean): Operand {
    if (e.args.length !== 1)
      this.fail(e.args.length ? `too many arguments in conversion to ${typeText(to)}` : `missing argument in conversion to ${typeText(to)}`, e.args.at(-1) ?? e.close);
    if (e.spread) this.fail(`invalid use of ... in conversion to ${typeText(to)}`, e.args[0]);
    const x = this.expr(e.args[0], to);
    e.action = "convert";
    const u = under(to);
    if (x.mode === "constant" && u.kind === "basic" && to.kind !== "param") {
      let done = represent(x.value!, u);
      if (typeof done === "string" && isInteger(x.type) && u.group === "string") {
        const code = x.value as bigint;
        done = { value: encodeRune(code >= 0n && code <= 0x10ffffn && isValidRune(Number(code)) ? Number(code) : REPLACEMENT) };
      }
      if (typeof done === "string") {
        if (isInteger(x.type) && isInteger(to)) this.fail(`cannot convert ${operandText(x)} to type ${typeText(to)} (constant ${constantText(x.value!)} overflows ${typeText(to)})`, x.expr);
        this.fail(`cannot convert ${operandText(x)} to type ${typeText(to)}`, x.expr);
      }
      if (isUntyped(x.type)) this.give(x, { type: u.group === "string" && isInteger(x.type) ? defaultType(x.type) : to });
      const { value } = done as { value: Constant };
      return { mode: isParam ? "value" : "constant", type: to, expr: e, ...(!isParam && { value }) };
    }
    if (x.type.kind === "func" && x.type.generic.length) this.instantiateFor(x, to);
    if (!this.convertible(x, to)) this.fail(`cannot convert ${operandText(x)} to type ${typeText(to)}${this.conversionCause(x, to)}`, x.expr);
    if (isUntyped(x.type)) {
      const keeps = x.mode === "nil" || (u.kind === "basic" && x.mode !== "constant");
      this.give(x, { type: keeps ? to : defaultType(x.type) });
    }
    if (isInterface(to) && !isInterface(x.type) && x.mode !== "nil") x.expr.box = x.type;
    return { mode: "value", type: to, expr: e };
  }

  private conversionCause(x: Operand, to: Type): string {
    const cause = isInterface(to) && !isUntyped(x.type) ? this.implements(x.type, to) : null;
    return cause ? `: ${cause}` : "";
  }

  // --------------------------------------------------------- expressions

  /** Checks an expression that must have exactly one value. */
  private expr(e: Expr, hint?: Type): Operand {
    const x = this.raw(e, hint);
    this.single(x);
    return x;
  }

  private single(x: Operand): void {
    if (x.mode === "none") this.fail(`${operandText(x)} used as value`, x.expr);
    if (x.mode === "type") this.fail(`${operandText(x)} is not an expression`, x.expr);
    if (x.mode === "builtin") this.fail(`${operandText(x)} must be called`, x.expr);
    if (x.type.kind === "tuple") this.fail(`multiple-value ${operandText(x)} in single-value context`, x.expr);
  }

  private raw(e: Expr, hint?: Type): Operand {
    const { called } = this;
    this.called = false;
    const x = this.visit(e, hint);
    x.expr = e;
    if (x.type === invalid) throw new FollowOn();
    if (e.type !== "Composite") e.of = x.type;
    e.constant = x.mode === "constant" ? x.value : undefined;
    e.box = undefined;
    e.calls = this.called;
    this.called ||= called;
    return x;
  }

  private visit(e: Expr, hint?: Type): Operand {
    switch (e.type) {
      case "Literal": {
        const type = { int: untypedInt, float: untypedFloat, rune: untypedRune, string: untypedString }[e.kind];
        return { mode: "constant", type, expr: e, value: e.constant };
      }
      case "Name":
        return this.name(e);
      case "Paren":
        return { ...this.raw(e.value, hint) };
      case "Function":
        return this.literal(e);
      case "Composite":
        return this.composite(e, hint);
      case "Selector":
        return this.selector(e);
      case "Index":
        return this.index(e);
      case "Slice":
        return this.slice(e);
      case "Assert": {
        const x = this.expr(e.object);
        if (!e.to) return this.fail("invalid syntax tree: use of .(type) outside type switch", e);
        if (!isInterface(x.type)) return this.fail(`invalid operation: ${operandText(x)} is not an interface`, e.object);
        const type = this.typ(e.to);
        this.assertable(x, type, e, false);
        e.target = type;
        return { mode: "commaok", type, expr: e };
      }
      case "Call":
        return this.call(e);
      case "Star": {
        const x = this.raw(e.value);
        if (x.mode === "type") return { mode: "type", type: new Pointer(x.type), expr: e };
        this.single(x);
        if (x.mode === "nil") return this.fail("invalid operation: cannot indirect nil", e);
        const u = core(x.type);
        if (u?.kind !== "pointer") return this.fail(`invalid operation: cannot indirect ${operandText(x)}`, e);
        return { mode: "variable", type: u.to, expr: e };
      }
      case "Unary":
        return this.unary(e);
      case "Binary":
        return this.binary(e, e.operator, e.left, e.right);
      default:
        return { mode: "type", type: this.typ(e), expr: e };
    }
  }

  private name(e: Name): Operand {
    if (e.name === "iota" && this.iota !== null && !this.lookup("iota")) return { mode: "constant", type: untypedInt, expr: e, value: this.iota };
    const found = e.name === "iota" && !this.lookup("iota") ? this.fail("cannot use iota outside constant declaration", e) : this.known(e.name, e);
    if (found.kind === "package") this.fail(`use of package ${e.name} not in selector`, e);
    return this.object(found, e);
  }

  /** The operand for a name, also for one of another package. */
  private object(found: Obj, e: Extract<Expr, { type: "Name" | "Selector" }>): Operand {
    switch (found.kind) {
      case "var":
        found.used = true;
        e.refers = found;
        if (found.global) this.need(found);
        if (!found.type) this.fail(`initialization cycle or refers to itself: ${found.name}`, found.at ?? e);
        return { mode: "variable", type: found.type!, expr: e };
      case "const":
        return { mode: "constant", type: found.type, expr: e, value: found.value };
      case "type":
        return { mode: "type", type: this.typeOf(e, false), expr: e };
      case "func":
        if (!found.type) this.header(found);
        this.need(found);
        e.refers = found;
        return { mode: "value", type: found.type!, expr: e };
      case "builtin":
        return { mode: "builtin", type: nothing, expr: e, builtin: found.name };
      case "nil":
        return { mode: "nil", type: untypedNil, expr: e };
      default:
        throw new FollowOn();
    }
  }

  private literal(e: Extract<Expr, { type: "Function" }>): Operand {
    const type = this.signature(e.fn.signature);
    const { called } = this;
    this.functionBody(e.fn, type, null);
    this.called = called;
    return { mode: "value", type, expr: e };
  }

  private functionBody(fn: FunctionNode, type: Signature, receiver: Var | null): void {
    const outer = this.body;
    const body: Body = { results: type.results, named: [], vars: [], defers: false };
    this.body = body;
    this.inner(() => {
      const { params, results } = fn.signature;
      const put = (name: Name | undefined, t: Type) => {
        const v = new Var(name?.name ?? "_", t, name ?? fn);
        if (name) this.declare(name, v);
        return name && name.name !== "_" ? v : null;
      };
      fn.of = type;
      fn.receiver = receiver;
      if (receiver && receiver.name !== "_") this.env.names.set(receiver.name, receiver);
      fn.params = params.map((p, i) => put(p.name, type.params[i]));
      if (results[0]?.name) {
        body.named = results.map((r, i) => put(r.name, type.results[i]) ?? new Var("_", type.results[i], fn));
        fn.results = body.named;
      }
      const block = fn.body!;
      this.statements(block.body, outside);
      this.labels(block.body);
      if (type.results.length && !terminates(block)) this.report("missing return", block.close);
    });
    fn.defers = body.defers;
    this.body = outer;
    for (const v of body.vars) if (!v.used) this.report(`declared and not used: ${v.name}`, v.at!);
  }

  private composite(e: Composite, hint?: Type): Operand {
    let type: Type;
    let base: Type;
    if (e.typ?.type === "ArrayType" && e.typ.length === "...") {
      type = base = new ArrayType(this.typ(e.typ.element), -1);
    } else if (e.typ) type = base = this.typ(e.typ);
    else if (hint) {
      type = base = hint;
      const u = core(hint);
      if (u?.kind === "pointer") {
        base = u.to;
        e.pointer = true;
      }
    } else return this.fail("invalid composite literal type: missing type", e);
    e.of = base;
    const u = core(base);
    if (u?.kind === "struct") this.structItems(e, base, u);
    else if (u?.kind === "array" || u?.kind === "slice") {
      const length = this.elements(e, u.element, u.kind === "array" ? u.length : -1);
      if (u.kind === "array" && u.length < 0) u.length = length;
      e.length = u.kind === "array" ? u.length : length;
    } else if (u?.kind === "map") {
      const seen = new Set<string>();
      for (const { key, value } of e.items) {
        if (!key) return this.fail("missing key in map literal", value);
        const x = this.expr(key, u.key);
        this.assign(x, u.key, "map literal");
        if (x.mode === "constant") {
          const text = `${typeText(x.type)} ${constantText(x.value!)}`;
          if (seen.has(text)) this.fail(`duplicate key ${constantText(x.value!)} in map literal`, key);
          seen.add(text);
        }
        this.assign(this.expr(value, u.value), u.value, "map literal");
      }
    } else return this.fail(`invalid composite literal type ${typeText(type)}`, e);
    return { mode: "value", type, expr: e };
  }

  private structItems(e: Composite, type: Type, u: Struct): void {
    const name = typeText(type);
    if (e.items.some((i) => i.key)) {
      const seen = new Set<string>();
      for (const item of e.items) {
        const { key, value } = item;
        if (!key) return this.fail("mixture of field:value and value elements in struct literal", value);
        if (key.type !== "Name") return this.fail(`invalid field name ${show(key)} in struct literal`, key);
        const index = u.fields.findIndex((f) => f.name === key.name);
        const field = u.fields[index];
        if (!field) {
          const near = u.fields.find((f) => f.name.toLowerCase() === key.name.toLowerCase());
          if (this.find(u, key.name)) unsupported("a promoted field in a struct literal", key);
          return this.fail(`unknown field ${key.name} in struct literal of type ${name}${near ? `, but does have ${near.name}` : ""}`, key);
        }
        if (isHidden(field.name, field.pkg, this.pkg)) this.fail(`cannot refer to unexported field ${field.name} in struct literal of type ${name}`, key);
        if (seen.has(key.name)) this.fail(`duplicate field name ${key.name} in struct literal`, key);
        seen.add(key.name);
        item.index = index;
        this.assign(this.expr(value, field.type), field.type, "struct literal");
      }
      return;
    }
    e.items.forEach((item, i) => {
      const field = u.fields[i];
      if (!field) return this.fail(`too many values in struct literal of type ${name}`, item.value);
      if (isHidden(field.name, field.pkg, this.pkg)) this.fail(`implicit assignment to unexported field ${field.name} in struct literal of type ${name}`, item.value);
      item.index = i;
      this.assign(this.expr(item.value, field.type), field.type, "struct literal");
    });
    if (e.items.length && e.items.length < u.fields.length) this.fail(`too few values in struct literal of type ${name}`, e.close);
  }

  /** Checks the items of an array or slice literal and returns its length. */
  private elements(e: Composite, element: Type, length: number): number {
    const seen = new Set<number>();
    let next = 0;
    let max = 0;
    for (const item of e.items) {
      if (item.key) {
        const x = this.expr(item.key);
        const done = x.mode === "constant" && isNumeric(x.type) ? represent(x.value!, int) : "invalid";
        if (typeof done === "string" || (done.value as bigint) < 0n) return this.fail(`index ${show(item.key)} must be integer constant`, item.key);
        next = Number(done.value as bigint);
      }
      if (length >= 0 && next >= length) this.fail(`index ${next} is out of bounds (>= ${length})`, item.value);
      if (seen.has(next)) this.fail(`duplicate index ${next} in array or slice literal`, item.key ?? item.value);
      seen.add(next);
      item.index = next++;
      max = Math.max(max, next);
      this.assign(this.expr(item.value, element), element, "array or slice literal");
    }
    return length >= 0 ? length : max;
  }

  private selector(e: Extract<Expr, { type: "Selector" }>): Operand {
    if (e.object.type === "Name") {
      const p = this.lookup(e.object.name);
      if (p?.kind === "package") return this.object(this.member(p, e.name, e.at), e);
    }
    const x = this.raw(e.object);
    if (x.mode === "type") {
      if (this.find(x.type, e.name)) unsupported("method expressions", e);
      return this.fail(`${show(e)} undefined (type ${typeText(x.type)} has no field or method ${e.name})`, e.at);
    }
    this.single(x);
    if (e.name === "_") this.fail("cannot refer to blank field or method", e.at);
    const found = x.mode === "nil" ? null : this.find(x.type, e.name);
    const missing = (why: string) => this.fail(`${show(e)} undefined (${why})`, e.at);
    if (found === "ambiguous") return this.fail(`ambiguous selector ${show(e)}`, e.at);
    if (!found || (found.field && isHidden(e.name, found.field.pkg, this.pkg)) || (found.method && isHidden(e.name, found.method.pkg, this.pkg))) {
      const type = typeText(x.type);
      const u = under(x.type);
      if (u.kind === "pointer" && isInterface(u.to)) return missing(`type ${type} is pointer to interface, not interface`);
      if (found) return missing(`cannot refer to unexported ${found.field ? "field" : "method"} ${e.name}`);
      const near = find(x.type, e.name, this.instanceMethod, (own) => own.toLowerCase() === e.name.toLowerCase());
      const hint = near && near !== "ambiguous" ? `, but does have ${near.field ? `field ${near.field.name}` : `method ${near.method?.name ?? ""}`.trim()}` : "";
      return missing(`type ${type} has no field or method ${e.name}${hint}`);
    }
    e.selection = found;
    if (found.field) return { mode: x.mode === "variable" || found.indirect ? "variable" : "value", type: found.type, expr: e };
    if (found.method) {
      this.need(found.method);
      if (found.method.pointer && !found.indirect) {
        if (x.mode !== "variable") this.fail(`cannot call pointer method ${e.name} on ${typeText(x.type)}`, e.at);
        this.share(e.object);
      }
    }
    return { mode: "value", type: found.type, expr: e };
  }

  /** Something can now change the variable behind an expression from afar. */
  private share(e: Expr): void {
    const inner = bare(e);
    if (inner.refers?.kind === "var") inner.refers.shared = true;
    else if (inner.type === "Selector" || inner.type === "Index") this.share(inner.object);
  }

  private index(e: Extract<Expr, { type: "Index" }>): Operand {
    const inner = bare(e.object);
    if (inner.type === "Name" || inner.type === "Selector") {
      const isType = inner.type === "Name" && this.lookup(inner.name)?.kind === "type";
      if (isType) return { mode: "type", type: this.typ(e), expr: e };
    }
    const x = this.raw(e.object);
    if (x.mode === "type") return { mode: "type", type: this.typ(e), expr: e };
    this.single(x);
    if (x.type.kind === "func" && x.type.generic.length) {
      const args = e.indexes.map((i) => this.typ(i));
      const { generic } = x.type;
      if (args.length > generic.length) this.fail(`got ${args.length} type arguments but ${show(e.object)} has ${generic.length} type parameters`, e.indexes[generic.length]);
      if (args.length < generic.length) return this.fail(`not enough type arguments for ${show(e.object)}; give all of them or none`, e);
      this.verify(generic, args, e.indexes);
      const fn = this.instanceFunction(inner.refers as Func, args);
      this.functions.set(e, fn);
      return { mode: "value", type: fn.type!, expr: e };
    }
    if (e.indexes.length > 1) this.fail("invalid operation: more than one index", e.indexes[1]);
    const [at] = e.indexes;
    const u = core(x.type);
    const cannot = () => this.fail(`cannot index ${operandText(x)}`, e.object);
    if (!u) return cannot();
    if (u.kind === "map") {
      this.assign(this.expr(at, u.key), u.key, "map index");
      return { mode: "mapindex", type: u.value, expr: e };
    }
    let length = -1;
    let element: Type;
    let mode: Mode = "variable";
    if (u.kind === "basic" && u.group === "string") {
      if (x.mode === "constant") length = (x.value as string).length;
      if (isUntyped(x.type)) this.convertUntyped(x, string);
      element = byte;
      mode = "value";
    } else if (u.kind === "slice") element = u.element;
    else {
      const array = u.kind === "pointer" ? core(u.to) : u;
      if (array?.kind !== "array") return cannot();
      ({ element, length } = array);
      if (u.kind === "array") mode = x.mode === "variable" ? "variable" : "value";
    }
    this.position(at, "index", length);
    return { mode, type: element, expr: e };
  }

  /** Checks an index or size. Returns its value when it is constant. */
  private position(e: Expr, what: string, length = -1): number | null {
    const x = this.expr(e);
    if (isUntyped(x.type)) {
      const done = isNumeric(x.type) ? this.implicit(x, int) : "invalid";
      if (done === "truncated") this.fail(`invalid argument: ${what} ${operandText(x)} truncated to int`, e);
      if (typeof done === "string") return this.misfit(x, int, "invalid");
      this.give(x, done);
    }
    if (!isInteger(x.type)) this.fail(`invalid argument: ${what} ${operandText(x)} must be integer`, e);
    if (x.mode !== "constant") return null;
    const value = x.value as bigint;
    if (value < 0n) this.fail(`invalid argument: ${what} ${operandText(x)} must not be negative`, e);
    if (length >= 0 && value >= BigInt(length)) this.fail(`invalid argument: ${what} ${value} out of bounds [0:${length}]`, e);
    return Number(value);
  }

  private slice(e: Extract<Expr, { type: "Slice" }>): Operand {
    const x = this.expr(e.object);
    const u = core(x.type);
    const cannot = () => this.fail(`cannot slice ${operandText(x)}`, e.object);
    if (!u) return cannot();
    let type: Type;
    let length = -1;
    if (u.kind === "basic" && u.group === "string") {
      if (e.parts.length === 3) this.fail("invalid operation: 3-index slice of string", e);
      if (x.mode === "constant") length = (x.value as string).length;
      if (isUntyped(x.type)) this.convertUntyped(x, string);
      type = x.type;
    } else if (u.kind === "slice") type = x.type;
    else {
      const array = u.kind === "pointer" ? core(u.to) : u;
      if (array?.kind !== "array") return cannot();
      if (u.kind === "array" && x.mode !== "variable") this.fail(`cannot slice unaddressable value ${operandText(x)}`, e.object);
      if (u.kind === "array") this.share(e.object);
      type = new Slice(array.element);
      ({ length } = array);
    }
    const known = e.parts.map((p) => (p ? this.position(p, "index", length < 0 ? -1 : length + 1) : null)).filter((v) => v !== null);
    for (let i = 1; i < known.length; i++)
      if (known[i] < known[i - 1]) this.fail(`invalid slice indices: ${known[i]} < ${known[i - 1]}`, e.parts.findLast(Boolean)!);
    return { mode: "value", type, expr: e };
  }

  private assertable(x: Operand, type: Type, at: Expr, isSwitch: boolean): void {
    if (isInterface(type)) return;
    const cause = this.implements(type, x.type);
    if (cause === null) return;
    const why = cause.slice(cause.indexOf("("));
    if (isSwitch) this.fail(`impossible type switch case: ${operandText(x)} cannot have dynamic type ${typeText(type)} ${why}`, at);
    this.fail(`impossible type assertion: ${show(at)}\n\t${typeText(type)} does not implement ${typeText(x.type)} ${why}`, at);
  }

  private unary(e: Extract<Expr, { type: "Unary" }>): Operand {
    const { operator, value: inner } = e;
    if (operator === "~") this.fail("cannot use ~ outside of interface or type constraint (use ^ for bitwise complement)", e);
    const x = this.expr(inner);
    if (operator === "&") {
      if (x.mode !== "variable" && bare(inner).type !== "Composite") this.fail(`invalid operation: cannot take address of ${operandText(x)}`, e);
      this.share(inner);
      return { mode: "value", type: new Pointer(x.type), expr: e };
    }
    const fits = operator === "!" ? isBoolean(x.type) : operator === "^" ? isInteger(x.type) : isNumeric(x.type);
    if (!fits || x.mode === "nil") this.fail(`invalid operation: operator ${operator} not defined on ${operandText(x)}`, e);
    if (x.mode !== "constant") return { mode: "value", type: x.type, expr: e };
    const u = under(x.type) as Basic;
    let value = x.value!;
    if (operator === "!") value = !value;
    else if (operator === "-") value = isRational(value) ? { num: -value.num, den: value.den } : -(value as bigint);
    else if (operator === "^") value = u.unsigned ? (value as bigint) ^ ((1n << BigInt(u.bits)) - 1n) : ~(value as bigint);
    return this.constant(e, x.type, value, operator);
  }

  /** A computed constant, which must fit in its type. */
  private constant(e: Expr, type: Type, value: Constant, operator: string): Operand {
    if (isUntyped(type)) {
      const problem = tooLarge(value, operator);
      if (problem) this.fail(`constant ${problem}`, e);
      return { mode: "constant", type, expr: e, value };
    }
    const done = represent(value, under(type) as Basic);
    if (typeof done === "string") {
      const what = `${show(e)} (constant ${constantText(value)} of type ${typeText(type)})`;
      return this.fail(done === "overflows" ? `${what} overflows ${typeText(type)}` : `${what} truncated to ${typeText(type)}`, e);
    }
    return { mode: "constant", type, expr: e, value: done.value };
  }

  /** `e` is the whole expression, or the target of an assignment such as `x += 1`. */
  private binary(e: Expr, operator: string, left: Expr, right: Expr, isAssign = false): Operand {
    const x = this.expr(left);
    const y = this.expr(right);
    if (operator === "<<" || operator === ">>") return this.shift(e, operator, x, y);
    this.match(x, y);
    const whole = isAssign ? `${show(left)} ${operator}= ${show(right)}` : show(e);
    if (comparisons.has(operator)) return this.comparison(e, operator, x, y);
    if (!identical(x.type, y.type))
      this.fail(`invalid operation: ${whole} (mismatched types ${typeText(x.type)} and ${typeText(y.type)})`, isAssign ? left : e);
    const fits =
      operator === "&&" || operator === "||" ? isBoolean : operator === "+" ? isOrdered : "-*/".includes(operator) ? isNumeric : isInteger;
    if (!fits(x.type)) this.fail(`invalid operation: operator ${operator} not defined on ${operandText(x)}`, left);
    if (operator === "/" || operator === "%") {
      const zero = y.mode === "constant" && (isRational(y.value!) ? !y.value.num : !y.value);
      if (zero && (x.mode === "constant" || isInteger(x.type))) this.fail("invalid operation: division by zero", right);
    }
    if (x.mode !== "constant" || y.mode !== "constant") return { mode: "value", type: x.type, expr: e };
    return this.constant(e, x.type, compute(operator, x.value!, y.value!, x.type, e), operator);
  }

  /** Gives an untyped operand the type of the other one. */
  private match(x: Operand, y: Operand): void {
    if (!isUntyped(x.type) && !isUntyped(y.type)) return;
    const [a, b] = [x.type, y.type];
    const may = () => {
      if (isNumeric(a) !== isNumeric(b)) return false;
      if (isInterface(a) || isInterface(b)) return true;
      if (isBoolean(a) !== isBoolean(b) || isString(a) !== isString(b)) return false;
      if (x.mode === "nil") return hasNil(b);
      if (y.mode === "nil") return hasNil(a);
      return a.kind !== "pointer" && b.kind !== "pointer";
    };
    if (!may()) return;
    const box = (from: Operand, to: Type) => {
      this.convertUntyped(from, to);
      if (isInterface(to) && from.mode !== "nil" && !isInterface(from.type)) from.expr.box = from.type;
    };
    box(x, b);
    box(y, x.type === a ? a : b);
  }

  private comparison(e: Expr, operator: string, x: Operand, y: Operand, switched = false): Operand {
    const fail = (at: Operand, why: string) =>
      this.fail(
        switched
          ? `invalid case ${show(x.expr)} in switch on ${show(y.expr)} (${why})`
          : `invalid operation: ${show(x.expr)} ${operator} ${show(y.expr)} (${why})`,
        switched ? x.expr : at === x ? x.expr : e,
      );
    if (this.assignable(x, y.type) !== null && this.assignable(y, x.type) !== null)
      fail(y, `mismatched types ${typeText(x.type)} and ${typeText(y.type)}`);
    const describe = (t: Type) => (under(t).kind === "basic" || t.kind === "param" ? typeText(t) : under(t).kind);
    if (operator === "==" || operator === "!=") {
      if (x.mode === "nil" && y.mode === "nil") fail(y, `operator ${operator} not defined on nil`);
      if (x.mode !== "nil" && y.mode !== "nil")
        for (const o of [x, y])
          if (!isComparable(o.type)) {
            const { kind } = under(o.type);
            const nilOnly = kind === "slice" || kind === "map" || kind === "func";
            if (o.type.kind === "param") fail(o, `incomparable types in type set`);
            if (!nilOnly) fail(o, `${incomparablePart(o.type)} cannot be compared`);
            fail(o, `${kind} can only be compared to nil`);
          }
    } else
      for (const o of [x, y])
        if (!isOrdered(o.type)) {
          if (o.type.kind === "param") fail(o, `type parameter ${typeText(o.type)} cannot use operator ${operator}`);
          fail(o, `operator ${operator} not defined on ${o.mode === "nil" ? "nil" : describe(o.type)}`);
        }
    if (x.mode === "constant" && y.mode === "constant") return { mode: "constant", type: untypedBool, expr: e, value: compare(operator, x.value!, y.value!) };
    for (const [o, other] of [[x, y], [y, x]]) {
      if (isUntyped(o.type)) this.give(o, { type: o.mode === "nil" ? other.type : defaultType(o.type) });
      if (isInterface(other.type) && !isInterface(o.type) && o.mode !== "nil") o.expr.box = o.type;
    }
    return { mode: "value", type: untypedBool, expr: e };
  }

  private shift(e: Expr, operator: string, x: Operand, y: Operand): Operand {
    const whole = x.mode === "constant" && isUntyped(x.type) && isNumeric(x.type) ? represent(x.value!, untypedInt) : null;
    if (!isInteger(x.type) && (!whole || typeof whole === "string")) this.fail(`invalid operation: shifted operand ${operandText(x)} must be integer`, x.expr);
    if (y.mode === "constant") {
      const count = isNumeric(y.type) ? represent(y.value!, untypedInt) : "invalid";
      if (typeof count === "string") return this.fail(`invalid operation: shift count ${operandText(y)} must be integer`, y.expr);
      if ((count.value as bigint) < 0n) this.fail(`invalid operation: negative shift count ${operandText(y)}`, y.expr);
      if (isUntyped(y.type)) this.convertUntyped(y, int);
    } else if (!isInteger(y.type)) this.fail(`invalid operation: shift count ${operandText(y)} must be integer`, y.expr);
    if (x.mode === "constant" && y.mode === "constant") {
      const count = y.value as bigint;
      if (count > 1074n) this.fail(`invalid shift count ${operandText(y)}`, y.expr);
      const value = whole && typeof whole !== "string" ? (whole.value as bigint) : (x.value as bigint);
      return this.constant(e, isInteger(x.type) ? x.type : untypedInt, operator === "<<" ? value << count : value >> count, operator);
    }
    // An untyped left side takes its type from what is around the shift.
    return { mode: "value", type: x.type, expr: e };
  }

  // --------------------------------------------------------------- calls

  /** Functions that an expression with type arguments stands for. */
  private readonly functions = new Map<Expr, Func>();

  /** The declared function an expression names, with its type arguments. */
  functionOf(e: Expr): Func | undefined {
    const inner = bare(e);
    return this.functions.get(inner) ?? (inner.refers?.kind === "func" ? inner.refers : undefined);
  }

  private call(e: Call): Operand {
    const callee = this.raw(e.callee);
    if (callee.mode === "type") {
      const inner = bare(e.callee);
      const found = inner.type === "Name" ? this.lookup(inner.name) : undefined;
      return this.conversion(e, callee.type, found?.kind === "type" && found.param);
    }
    if (callee.mode === "builtin") {
      e.action = "builtin";
      return this.builtin(e, callee.builtin!);
    }
    this.single(callee);
    const u = core(callee.type);
    if (u?.kind !== "func") return this.fail(`invalid operation: cannot call ${operandText(callee)}: ${typeText(callee.type)} is not a function`, e);
    const signature = callee.type.kind === "func" && callee.type.generic.length ? callee.type : u;
    const { results } = this.arguments(e, signature);
    e.action = "call";
    this.called = true;
    if (results.length === 1) return { mode: "value", type: results[0], expr: e };
    return results.length ? { mode: "value", type: new Tuple(results), expr: e } : { mode: "none", type: nothing, expr: e };
  }

  /** Checks the arguments of a call and returns the signature without type parameters. */
  private arguments(e: Call, signature: Signature): Signature {
    const { generic, variadic, params } = signature;
    const name = show(e.callee);
    // `f(g())` passes all results of g.
    const first = e.args.length === 1 ? this.raw(e.args[0], generic.length ? undefined : params[0]) : null;
    const many = first?.type.kind === "tuple" && first.mode === "value" ? first.type.types : null;
    const given: Operand[] = many
      ? many.map((type) => ({ mode: "value", type, expr: e.args[0] }))
      : e.args.map((a, i) => {
          const x = first ?? this.raw(a, generic.length ? undefined : (params[i] ?? params.at(-1)));
          this.single(x);
          return x;
        });
    if (e.spread && !variadic) this.fail(`cannot use ... in call to non-variadic ${name}`, e.args.at(-1)!);
    if (e.spread && many) this.fail(`cannot use ... with multi-valued ${show(e.args[0])}`, e.args[0]);
    const fixed = variadic ? params.length - 1 : params.length;
    const enough = e.spread ? given.length === params.length : variadic ? given.length >= fixed : given.length === fixed;
    if (!enough) {
      const tooMany = given.length > fixed;
      const at = tooMany ? given[Math.min(fixed, given.length - 1)].expr : e.close;
      const have = summary(given.map((x) => x.type), false, e.spread);
      this.fail(`${tooMany ? "too many" : "not enough"} arguments in call to ${name}\n\thave ${have}\n\twant ${summary(params, variadic)}`, at);
    }
    const typeOfParam = (own: Type[], i: number): Type =>
      variadic && !e.spread && i >= fixed ? (own.at(-1) as Slice).element : own[i];
    let plain = signature;
    if (generic.length) {
      const args = this.infer(e, signature, given, (i) => typeOfParam(params, i));
      const fn = this.instanceFunction(this.functionOf(e.callee)!, args);
      this.functions.set(bare(e.callee), fn);
      plain = fn.type!;
      this.verify(generic, args, e.callee);
    }
    const context = `argument to ${name}`;
    if (many) e.converts = given.map((x, i) => this.assignResult(x.type, typeOfParam(plain.params, i), context, x.expr));
    else given.forEach((x, i) => this.assign(x, typeOfParam(plain.params, i), context));
    if (variadic && !e.spread) e.rest = { from: fixed, type: (plain.params.at(-1) as Slice).element };
    return plain;
  }

  /** Finds the type arguments that make the arguments of a call fit. */
  private infer(e: Call, { generic }: Signature, given: Operand[], param: (i: number) => Type): Type[] {
    const found: (Type | undefined)[] = generic.map(() => undefined);
    const names = () => generic.filter((_, i) => !found[i]).map((p) => p.name);
    given.forEach((x, i) => {
      if (isUntyped(x.type) || (x.type.kind === "func" && x.type.generic.length)) return;
      const wanted = param(i);
      if (this.unify(wanted, x.type, generic, found)) return;
      const known = this.substitute(wanted, generic, found);
      const text = typeText(x.type);
      this.fail(
        found.every((f) => !f)
          ? `in call to ${show(e.callee)}, type ${text} of ${show(x.expr)} does not match ${typeText(wanted)} (cannot infer ${names().join(", ")})`
          : `in call to ${show(e.callee)}, type ${text} of ${show(x.expr)} does not match inferred type ${typeText(known)} for ${typeText(wanted)}`,
        x.expr,
      );
    });
    const fromConstraints = () =>
      generic.forEach((p, i) => {
        const terms = termsOf(p);
        const [term] = terms ?? [];
        if (terms?.length !== 1) return;
        const own = found[i];
        if (own) this.unify(term.type, term.tilde ? under(own) : own, generic, found);
        else if (!mentions(this.substitute(term.type, generic, found), generic)) found[i] = this.substitute(term.type, generic, found);
      });
    fromConstraints();
    const defaults = new Map<number, Basic>();
    given.forEach((x, i) => {
      const wanted = param(i);
      const at = wanted.kind === "param" ? generic.indexOf(wanted) : -1;
      if (at < 0 || found[at] || !isUntyped(x.type) || x.mode === "nil") return;
      const old = defaults.get(at);
      if (old && isNumeric(old) !== isNumeric(x.type)) this.fail(`in call to ${show(e.callee)}, mismatched types ${old.name} and ${x.type.name} (cannot infer ${generic[at].name})`, x.expr);
      if (!old || x.type.untyped > old.untyped) defaults.set(at, x.type);
    });
    for (const [i, t] of defaults) found[i] = defaultType(t);
    fromConstraints();
    const missing = names();
    if (missing.length) this.fail(`in call to ${show(e.callee)}, cannot infer ${missing[0]}`, e.close);
    return found as Type[];
  }

  /** Whether two types can be the same, which decides what type parameters stand for. */
  private unify(a: Type, b: Type, params: TypeParam[], found: (Type | undefined)[]): boolean {
    if (a.kind === "param" && params.includes(a)) {
      const i = params.indexOf(a);
      const old = found[i];
      if (!old) {
        found[i] = b;
        return true;
      }
      if (identical(old, b)) return true;
      // Of a named type and the type behind it, the named one wins.
      if (old.kind !== "named" && b.kind === "named" && identical(old, under(b)) && under(b).kind !== "basic") found[i] = b;
      return identical(under(old), under(b)) && (old.kind !== "named" || b.kind !== "named") && under(b).kind !== "basic";
    }
    const all = (x: Type[], y: Type[]) => x.length === y.length && x.every((t, i) => this.unify(t, y[i], params, found));
    if (a.kind === "named" && b.kind === "named" && a.origin) return a.origin === b.origin && all(a.args, b.args);
    if (a.kind === "named" && a.origin && b.kind !== "named") a = under(a);
    if (b.kind === "named" && a.kind !== "named") b = under(b);
    if (a.kind === "pointer" && b.kind === "pointer") return this.unify(a.to, b.to, params, found);
    if (a.kind === "slice" && b.kind === "slice") return this.unify(a.element, b.element, params, found);
    if (a.kind === "array" && b.kind === "array") return a.length === b.length && this.unify(a.element, b.element, params, found);
    if (a.kind === "map" && b.kind === "map") return all([a.key, a.value], [b.key, b.value]);
    if (a.kind === "func" && b.kind === "func") return a.variadic === b.variadic && all(a.params, b.params) && all(a.results, b.results);
    if (!mentions(a, params)) return isInterface(a) || this.assignable({ mode: "value", type: b, expr: noExpr }, a) === null;
    return identical(a, b);
  }

  /** A generic function as a value takes its type arguments from where it goes. */
  private instantiateFor(x: Operand, target: Type | null): void {
    const { generic, params, results, variadic } = x.type as Signature;
    const found: (Type | undefined)[] = generic.map(() => undefined);
    const u = target && core(target);
    if (u?.kind !== "func" || !this.unify(new Signature(params, results, variadic), u, generic, found) || found.includes(undefined))
      return this.fail(`cannot use generic function ${show(x.expr)} without instantiation`, x.expr);
    this.verify(generic, found as Type[], x.expr);
    const fn = this.instanceFunction(this.functionOf(x.expr)!, found as Type[]);
    this.functions.set(bare(x.expr), fn);
    x.type = fn.type!;
    x.expr.of = x.type;
  }

  private builtin(e: Call, name: string): Operand {
    const { args } = e;
    if (["close", "complex", "imag", "real"].includes(name)) unsupported(name === "close" ? "channels" : "complex numbers", e);
    if (name === "print" || name === "println") unsupported(`the built-in ${name} (use fmt.Println)`, e);
    if (e.spread && name !== "append") this.fail(`invalid operation: invalid use of ... with built-in ${name}`, e);
    const count = (min: number, max = min) => {
      if (args.length >= min && args.length <= max) return;
      const few = args.length < min;
      this.fail(`invalid operation: ${few ? "not enough" : "too many"} arguments for ${show(e)} (expected ${few ? min : max}, found ${args.length})`, few ? e.close : args[max]);
    };
    const value = (type: Type): Operand => ({ mode: "value", type, expr: e });
    const none: Operand = { mode: "none", type: nothing, expr: e };
    switch (name) {
      case "len":
      case "cap": {
        count(1);
        const x = this.expr(args[0]);
        const u = core(x.type);
        const base = u?.kind === "pointer" ? core(u.to) : u;
        const isText = name === "len" && isString(x.type);
        if (!isText && !(u?.kind === "slice" || base?.kind === "array" || (u?.kind === "map" && name === "len")))
          this.fail(`invalid argument: ${operandText(x)} for built-in ${name}`, args[0]);
        if (x.mode === "constant") {
          if (isUntyped(x.type)) this.convertUntyped(x, string);
          return { mode: "constant", type: int, expr: e, value: BigInt((x.value as string).length) };
        }
        if (base?.kind === "array" && !args[0].calls && x.type.kind !== "param") return { mode: "constant", type: int, expr: e, value: BigInt(base.length) };
        return value(int);
      }
      case "append": {
        count(1, Infinity);
        const x = this.expr(args[0]);
        if (x.mode === "nil") this.fail("invalid append: argument must be a slice; have untyped nil", args[0]);
        const u = core(x.type);
        if (u?.kind !== "slice") return this.fail(`invalid append: argument must be a slice; have ${operandText(x)}`, args[0]);
        if (e.spread) {
          if (args.length !== 2) this.fail(`can only use ... with final argument in list`, args.at(-1)!);
          const y = this.expr(args[1]);
          if (isString(y.type) && isByte(u.element)) {
            if (isUntyped(y.type)) this.convertUntyped(y, string);
          } else this.assign(y, new Slice(u.element), "argument to append");
          return value(x.type);
        }
        for (const a of args.slice(1)) this.assign(this.expr(a, u.element), u.element, "argument to append");
        return value(x.type);
      }
      case "copy": {
        count(2);
        const [to, from] = args.map((a) => this.expr(a));
        const [a, b] = [core(to.type), core(from.type)];
        if (a?.kind !== "slice") return this.fail(`invalid argument: copy expects slice arguments; found ${operandText(to)} and ${operandText(from)}`, e);
        if (isString(from.type) && isByte(a.element)) {
          if (isUntyped(from.type)) this.convertUntyped(from, string);
        } else if (b?.kind !== "slice") this.fail(`invalid argument: copy expects slice arguments; found ${operandText(to)} and ${operandText(from)}`, e);
        else if (!identical(a.element, b.element))
          this.fail(`invalid copy: arguments ${operandText(to)} and ${operandText(from)} have different element types ${typeText(a.element)} and ${typeText(b.element)}`, e);
        return value(int);
      }
      case "delete": {
        count(2);
        const x = this.expr(args[0]);
        const u = core(x.type);
        if (u?.kind !== "map") return this.fail(`invalid argument: ${operandText(x)} is not a map`, args[0]);
        this.assign(this.expr(args[1], u.key), u.key, "argument to delete");
        return none;
      }
      case "clear": {
        count(1);
        const x = this.expr(args[0]);
        const u = core(x.type);
        if (u?.kind !== "map" && u?.kind !== "slice") this.fail(`invalid argument: cannot clear ${operandText(x)}: argument must be (or constrained by) map or slice`, args[0]);
        return none;
      }
      case "make": {
        if (!args.length) this.fail("not enough arguments for make() (expected 1, found 0)", e.close);
        const type = this.typ(args[0]);
        const u = core(type);
        if (u?.kind !== "slice" && u?.kind !== "map") return this.fail(`invalid argument: cannot make ${show(args[0])}: type must be slice, map, or channel`, args[0]);
        const min = u.kind === "slice" ? 2 : 1;
        if (args.length < min) this.fail(`invalid operation: ${show(e)} expects ${min} or ${min + 1} arguments; found ${args.length}`, e);
        if (args.length > min + 1) this.fail(`invalid operation: ${show(e)} expects ${min} or ${min + 1} arguments; found ${args.length}`, e);
        const sizes = args.slice(1).map((a) => this.position(a, "index"));
        if (sizes.length === 2 && sizes[0] !== null && sizes[1] !== null && sizes[0] > sizes[1]) this.fail("invalid argument: length and capacity swapped", args[1]);
        args[0].of = type;
        return value(type);
      }
      case "new": {
        count(1);
        const inner = this.raw(args[0]);
        // Since Go 1.26 it also takes a value.
        if (inner.mode !== "type") unsupported("new with a value", args[0]);
        args[0].of = this.typ(args[0]);
        return value(new Pointer(args[0].of));
      }
      case "min":
      case "max": {
        count(1, Infinity);
        const list = args.map((a) => this.expr(a));
        let x = list[0];
        for (const a of list) {
          if (!isOrdered(a.type)) this.fail(`invalid argument: ${operandText(a)} cannot be ordered`, a.expr);
          if (a === x) continue;
          this.match(x, a);
          if (!identical(x.type, a.type))
            this.fail(`invalid argument: mismatched types ${typeText(x.type)} (previous argument) and ${typeText(a.type)} (type of ${show(a.expr)})`, a.expr);
          if (x.mode === "constant" && a.mode === "constant") {
            if (compare(name === "min" ? "<" : ">", a.value!, x.value!)) x = { ...a };
          } else if (x.mode === "constant") x = { ...a, mode: "value", value: undefined };
          else x = { ...x, mode: "value" };
        }
        if (x.mode === "constant") return { ...x };
        for (const a of list) if (isUntyped(a.type)) this.convertUntyped(a, x.type);
        return value(x.type);
      }
      case "panic":
        count(1);
        this.assign(this.expr(args[0]), any, "argument to panic");
        this.called = true;
        return none;
      default:
        count(0);
        this.called = true;
        return value(any);
    }
  }

  // ---------------------------------------------------------- statements

  private statements(list: Stmt[], place: Place): void {
    list.forEach((s, i) => {
      // Only the last statement of a case can fall through.
      const last = list.slice(i + 1).every((x) => x.type === "Empty");
      this.statement(s, last ? place : { ...place, falls: "no" });
    });
  }

  private block(b: Block, place: Place): void {
    b.declares = this.inner(() => this.statements(b.body, { ...place, falls: "no" })).declares;
  }

  private statement(s: Stmt, place: Place, label?: string): void {
    const inside: Place = { ...place, falls: "no" };
    const loop = (): Place => ({ breaks: true, loops: true, falls: "no", labels: label ? [...place.labels, { name: label, loop: true }] : place.labels });
    const outer = (): Place => ({ ...place, breaks: true, labels: label ? [...place.labels, { name: label, loop: false }] : place.labels });
    switch (s.type) {
      case "Empty":
        return;
      case "Block":
        return this.block(s, inside);
      case "Expression":
        return this.attempt(() => this.expressionStatement(s.value), s);
      case "Assign":
        return this.attempt(() => this.assignment(s, place), s);
      case "Var":
        for (const spec of s.specs) this.attempt(() => this.localVars(spec), spec.values, spec.typ);
        return;
      case "Const":
        for (const spec of s.specs) this.attempt(() => this.constSpec(spec, false), spec.values);
        return;
      case "Type":
        for (const spec of s.specs) this.attempt(() => this.typeDecl(spec));
        return;
      case "If": {
        s.declares = this.inner(() => {
          if (s.init) this.statement(s.init, inside);
          this.attempt(() => this.condition(s.test, "if"), s.test);
          this.block(s.body, inside);
          if (s.otherwise) this.statement(s.otherwise, inside);
        }).declares;
        return;
      }
      case "For":
        s.declares = this.inner(() => {
          if (s.init) this.statement(s.init, inside);
          if (s.test) this.attempt(() => this.condition(s.test!, "for"), s.test);
          if (s.post) this.statement(s.post, inside);
          this.block(s.body, loop());
        }).declares;
        return;
      case "Range":
        this.inner(() => {
          this.attempt(() => this.range(s), s.subject, s.targets);
          this.block(s.body, loop());
        });
        return;
      case "Switch":
        s.declares = this.inner(() => {
          if (s.init) this.statement(s.init, inside);
          this.switch(s, outer());
        }).declares;
        return;
      case "TypeSwitch":
        s.declares = this.inner(() => {
          if (s.init) this.statement(s.init, inside);
          this.typeSwitch(s, outer());
        }).declares;
        return;
      case "Labeled":
        return this.statement(s.body, place, s.label.name);
      case "Return":
        return this.attempt(() => this.return(s), s);
      case "Break":
      case "Continue": {
        const isBreak = s.type === "Break";
        const word = isBreak ? "break" : "continue";
        if (!s.label) {
          if (!(isBreak ? place.breaks : place.loops))
            this.report(isBreak ? "break is not in a loop, switch, or select" : "continue is not in a loop", s);
          return;
        }
        const { name } = s.label;
        const target = place.labels.find((l) => l.name === name);
        if (!target) this.report(`${word} label not defined: ${name}`, s.label);
        else if (!isBreak && !target.loop) this.report(`invalid continue label ${name}`, s.label);
        return;
      }
      case "Fallthrough":
        if (place.falls === "yes") return;
        return this.report(
          place.falls === "final"
            ? "cannot fallthrough final case in switch"
            : place.falls === "type switch"
              ? "cannot fallthrough in type switch"
              : "fallthrough statement out of place",
          s,
        );
      case "Defer":
        this.body!.defers = true;
        return this.attempt(() => {
          if (s.call.type !== "Call") this.fail("expression in defer must be function call", s.call);
          const x = this.raw(s.call);
          const { action } = s.call as Call;
          if (action === "convert") this.fail(`defer requires function call, not conversion ${operandText(x)}`, s.call);
          const { callee } = s.call as Call;
          if (action === "builtin" && !["copy", "delete", "panic", "recover", "clear"].includes(show(callee)))
            this.fail(`defer discards result of ${operandText(x)}`, s.call);
        }, s);
    }
  }

  private condition(e: Expr, statement: string): void {
    const x = this.expr(e);
    if (!isBoolean(x.type)) this.fail(`non-boolean condition in ${statement} statement`, e);
    if (isUntyped(x.type)) this.convertUntyped(x, bool);
  }

  private expressionStatement(e: Expr): void {
    const x = this.raw(e);
    if (x.mode === "builtin") this.fail(`${operandText(x)} must be called`, e);
    if (x.mode === "type") this.fail(`${operandText(x)} is not an expression`, e);
    const inner = bare(e);
    const isCall = inner.type === "Call" && (inner.action === "call" || (inner.action === "builtin" && (x.mode === "none" || ["copy", "recover"].includes(show(inner.callee)))));
    if (!isCall) this.fail(`${operandText(x)} is not used`, e);
  }

  /** Lets the call stack show the name of the variable that holds a function literal. */
  private christen(name: string, value: Expr | undefined): void {
    const inner = value && bare(value);
    if (inner?.type === "Function" && !inner.fn.name && name !== "_") inner.fn.name = name;
  }

  private mismatch(left: number, values: Expr[], right: number): never {
    const inner = bare(values[0]);
    const vars = plural(left, "variable");
    if (values.length === 1 && inner.type === "Call")
      return this.fail(`assignment mismatch: ${vars} but ${show(inner.callee)} returns ${plural(right, "value")}`, values[0]);
    return this.fail(`assignment mismatch: ${vars} but ${plural(right, "value")}`, values[0]);
  }

  /**
   * Checks values against the places they go to. `put` takes one value, or the type of one of the
   * results of a call. Returns what has to happen to these results.
   */
  private distribute(
    count: number,
    values: Expr[],
    hint: (i: number) => Type | undefined,
    put: (i: number, x: Operand | Type) => Conversion,
    mismatch: (given: Operand[] | null, count: number) => never,
  ): Conversion[] | undefined {
    if (values.length === count && count !== 1) {
      // All values are read before any of them is stored.
      const list = values.map((v, i) => this.expr(v, hint(i)));
      list.forEach((x, i) => put(i, x));
      return undefined;
    }
    if (values.length !== 1) return mismatch(values.map((v) => this.expr(v)), values.length);
    const x = this.raw(values[0], hint(0));
    if (x.type.kind === "tuple" && x.mode === "value") {
      const { types } = x.type;
      if (types.length !== count) return mismatch(null, types.length);
      return types.map((t, i) => put(i, t));
    }
    if (count === 2 && (x.mode === "mapindex" || x.mode === "commaok")) {
      const inner = bare(values[0]) as Extract<Expr, { type: "Index" | "Assert" }>;
      inner.pair = true;
      return [put(0, x.type), put(1, untypedBool)];
    }
    this.single(x);
    if (count !== 1) return mismatch([x], 1);
    put(0, x);
    return undefined;
  }

  private varSpec(spec: Spec, vars: Var[]): void {
    const { typ, values, names } = spec;
    spec.vars = vars;
    const type = typ ? this.typ(typ) : null;
    for (const v of vars) v.type = type;
    if (!values.length) return;
    names.forEach((n, i) => values.length === names.length && this.christen(n.name, values[i]));
    const context = vars.length === 1 || values.length > 1 ? "variable declaration" : "multiple assignment";
    spec.converts = this.distribute(
      vars.length,
      values,
      () => type ?? undefined,
      (i, x) => {
        if ("mode" in x) {
          this.assign(x, type, context);
          vars[i].type = type ?? x.type;
          return null;
        }
        vars[i].type = type ?? defaultType(x);
        return this.assignResult(x, type, context, values[0]);
      },
      (_, right) => {
        if (values.length > 1) {
          if (values.length > vars.length) return this.fail(`assignment mismatch: ${plural(vars.length, "variable")} but ${plural(right, "value")}`, names[0]);
          return this.fail(`assignment mismatch: ${plural(vars.length, "variable")} but ${plural(right, "value")}`, names[0]);
        }
        return this.mismatch(vars.length, values, right);
      },
    );
  }

  private localVars(spec: Spec): void {
    const vars = spec.names.map((n) => this.variable(n, null));
    try {
      this.varSpec(spec, vars);
    } catch (e) {
      for (const v of vars) this.spoil(v);
      throw e;
    } finally {
      spec.names.forEach((n, i) => this.declare(n, vars[i]));
    }
  }

  /** A variable whose declaration is faulty causes no further errors. */
  private spoil(v: Var): void {
    v.type = invalid;
    v.used = true;
  }

  private constSpec(spec: Spec, isGlobal: boolean): void {
    const { names, typ, values, iota } = spec;
    const env = isGlobal ? this.packages.get(this.pkg)! : this.env;
    const old = this.iota;
    this.iota = BigInt(iota);
    const vars: Var[] = [];
    const made: Const[] = [];
    try {
      const type = typ ? this.typ(typ) : null;
      if (type && under(type).kind !== "basic") this.fail(`invalid constant type ${typeText(type)}`, typ!);
      names.forEach((name, i) => {
        const at = spec.repeats ? name : undefined;
        if (!values[i]) this.fail(`missing init expr for const declaration`, name);
        const x = this.expr(values[i]);
        if (x.mode !== "constant") this.fail(`${operandText(x)} is not constant`, at ?? values[i]);
        if (type) {
          try {
            this.assign(x, type, "constant declaration");
          } catch (e) {
            // The mistake belongs to the line that repeats the expression.
            if (at && e instanceof EngineError) this.fail(e.message, at);
            throw e;
          }
        }
        made.push(new Const(name.name, x.type, x.value!, name));
        vars.push(new Var(name.name, defaultType(x.type), name, isGlobal));
      });
      if (values.length > names.length && !spec.repeats) this.fail("extra init expr", values[names.length]);
      spec.vars = vars;
    } finally {
      this.iota = old;
      names.forEach((name, i) => {
        const obj = made[i] ?? new Const(name.name, invalid, 0n, name);
        if (isGlobal) env.names.set(name.name, obj);
        else this.declare(name, obj);
        if (vars[i]) this.constants.set(vars[i], obj);
      });
    }
  }

  /** The values of the constants, for the trace. */
  readonly constants = new Map<Var, Const>();

  /** Notes what the compiler knows about the memory behind a slice variable. */
  private follow(v: Var | Func | undefined, value: Expr, place: Place): void {
    if (v?.kind !== "var") return;
    const e = bare(value);
    const own = (x: Expr) => bare(x).type === "Name" && (bare(x) as Name).name === v.name;
    if (e.type === "Call" && show(e.callee) === "append" && own(e.args[0])) v.appends += place.loops ? 2 : 1;
    else if (!(e.type === "Composite" || (e.type === "Slice" && own(e.object)) || (e.type === "Name" && e.name === "nil"))) v.foreign = true;
  }

  private assignment(s: Statement<"Assign">, place: Place): void {
    const { targets, operator, values } = s;
    if (operator === ":=") return this.define(s, place);
    if (operator === "=") {
      targets.forEach((t, i) => t.type === "Name" && targets.length === values.length && this.christen(t.name, values[i]));
      const context = targets.length > 1 ? "multiple assignment" : "assignment";
      const types = targets.map((t) => this.target(t));
      if (targets.length === values.length) targets.forEach((t, i) => this.follow(bare(t).refers, values[i], place));
      s.converts = this.distribute(
        targets.length,
        values,
        (i) => types[i] ?? undefined,
        (i, x) => {
          if (!("mode" in x)) return this.assignResult(x, types[i], context, values[0]);
          this.assign(x, types[i], types[i] || x.mode !== "nil" ? context : "assignment");
          return null;
        },
        (_, right) => this.mismatch(targets.length, values, right),
      );
      return;
    }
    if (targets.length !== 1 || values.length > 1) this.fail(`assignment operation ${operator} requires single-valued expressions`, s);
    const [target] = targets;
    if (operator === "++" || operator === "--") {
      const x = this.expr(target);
      if (!isNumeric(x.type)) this.fail(`invalid operation: ${show(target)}${operator} (non-numeric type ${typeText(x.type)})`, target);
      this.target(target);
      return;
    }
    const result = this.binary(target, operator.slice(0, -1), target, values[0], true);
    target.constant = undefined;
    const type = this.target(target, true);
    if (type && isUntyped(result.type)) this.fail(`cannot assign to ${show(target)}`, target);
  }

  /** The type of a place that can be assigned to, or null for `_`. */
  private target(e: Expr, isUsed = false): Type | null {
    const inner = bare(e);
    if (inner.type === "Name" && inner.name === "_") return null;
    // Assigning to a variable does not count as using it.
    const found = inner.type === "Name" ? this.lookup(inner.name) : undefined;
    const used = found?.kind === "var" && found.used;
    const x = this.expr(e);
    if (found?.kind === "var" && !isUsed) found.used = used as boolean;
    if (x.mode === "variable" || x.mode === "mapindex") return x.type;
    if (inner.type === "Selector" && inner.object.type === "Index" && under(inner.object.object.of ?? invalid).kind === "map")
      this.fail(`cannot assign to struct field ${show(e)} in map`, e);
    return this.fail(`cannot assign to ${operandText(x).replace(/\((.*)\)$/, "(neither addressable nor a map index expression)")}`, e);
  }

  private define(s: Statement<"Assign">, place: Place): void {
    const { targets, values } = s;
    if (values.length === 1 && values[0].type === "Assert" && !values[0].to) this.fail("use of .(type) outside type switch", values[0]);
    const context = targets.length > 1 ? "multiple assignment" : "assignment";
    const seen = new Set<string>();
    const fresh: (Var | null)[] = [];
    const names: Name[] = targets.map((t) => (t.type === "Name" ? t : this.fail(`non-name ${show(t)} on left side of :=`, t)));
    let isNew = false;
    const types: (Type | null)[] = names.map((n) => {
      if (n.name !== "_" && seen.has(n.name)) this.fail(`${n.name} repeated on left side of :=`, n);
      seen.add(n.name);
      const old = this.env.names.get(n.name);
      if (old && old.kind !== "var") this.fail(`cannot assign to ${n.name}`, n);
      if (old?.kind === "var") {
        n.refers = old;
        n.of = old.type!;
        fresh.push(null);
        return old.type;
      }
      isNew ||= n.name !== "_";
      const v = this.variable(n, null);
      fresh.push(v);
      return null;
    });
    s.fresh = fresh;
    names.forEach((n, i) => targets.length === values.length && this.christen(n.name, values[i]));
    try {
      s.converts = this.distribute(
        names.length,
        values,
        (i) => types[i] ?? undefined,
        (i, x) => {
          const v = fresh[i];
          if ("mode" in x) {
            this.assign(x, types[i], context);
            if (v) v.type = x.type;
            return null;
          }
          if (v) v.type = defaultType(x);
          return this.assignResult(x, types[i], context, values[0]);
        },
        (_, right) => this.mismatch(names.length, values, right),
      );
      if (!isNew) this.fail("no new variables on left side of :=", s);
      if (targets.length === values.length) names.forEach((n, i) => this.follow(fresh[i] ?? n.refers, values[i], place));
    } catch (e) {
      for (const v of fresh) if (v && !v.type) this.spoil(v);
      throw e;
    } finally {
      names.forEach((n, i) => {
        if (fresh[i] && n.name !== "_") this.env.names.set(n.name, fresh[i]!);
      });
    }
  }

  private return(s: Statement<"Return">): void {
    const { results, named } = this.body!;
    const { values } = s;
    if (!values.length) {
      if (results.length && !named.length) this.fail(`not enough return values\n\thave ()\n\twant ${summary(results)}`, s);
      for (const v of named)
        if (v.name !== "_" && this.lookup(v.name) !== v) this.fail(`result parameter ${v.name} not in scope at return`, s);
      return;
    }
    const wrong = (have: Type[], at: Expr) =>
      this.fail(`${have.length > results.length ? "too many" : "not enough"} return values\n\thave ${summary(have)}\n\twant ${summary(results)}`, at);
    if (!results.length) {
      const have = values.map((v) => this.raw(v));
      if (have.length === 1 && have[0].mode === "none") this.fail(`${operandText(have[0])} used as value`, values[0]);
      return wrong(have.map((x) => x.type), values[0]);
    }
    s.converts = this.distribute(
      results.length,
      values,
      (i) => results[i],
      (i, x) => {
        if (!("mode" in x)) return this.assignResult(x, results[i], "return statement", values[0]);
        this.assign(x, results[i], "return statement");
        return null;
      },
      (given, count) => {
        const have = given ? given.map((x) => x.type) : (values[0].of as Tuple).types;
        return wrong(have, count > results.length ? (values[results.length] ?? values[0]) : values.at(-1)!);
      },
    );
  }

  private range(s: Statement<"Range">): void {
    const { targets, define, subject } = s;
    const names = targets.filter((t): t is Name => t.type === "Name" && t.name !== "_");
    try {
      const x = this.expr(subject);
      const text = operandText(x);
      const u = core(x.type);
      const cannot = (why = "") => this.fail(`cannot range over ${text}${why}`, subject);
      if (!u) return cannot();
      let types: Type[];
      if (u.kind === "slice" || u.kind === "array") types = [int, u.element];
      else if (u.kind === "pointer") {
        const array = core(u.to);
        if (array?.kind !== "array") return cannot();
        types = [int, array.element];
      } else if (u.kind === "map") types = [u.key, u.value];
      else if (u.kind === "func") {
        const [yields] = u.params.map((p) => core(p));
        if (u.params.length !== 1 || u.results.length || yields?.kind !== "func" || yields.params.length > 2 || yields.results.length !== 1 || !isBoolean(yields.results[0]))
          return cannot(": func must be func(yield func(...) bool)");
        types = yields.params;
        this.called = true;
      } else if (isString(u)) {
        if (isUntyped(x.type)) this.convertUntyped(x, string);
        types = [int, rune];
      } else if (isNumeric(x.type) && (isInteger(x.type) || isUntyped(x.type))) {
        const own = !define && targets[0] ? this.target(targets[0]) : null;
        this.assign(x, own, "range clause");
        types = [x.type];
        if (!isInteger(x.type)) return cannot();
      } else return cannot();
      if (targets.length > types.length)
        this.fail(`range over ${text} permits ${types.length ? "only one iteration variable" : "no iteration variables"}`, targets[types.length]);
      if (!define) {
        const to = targets.map((t) => this.target(t));
        s.converts = to.map((t, i) => this.assignResult(types[i], t, "assignment", targets[i]));
        return;
      }
      s.fresh = targets.map((t, i) => {
        if (t.type !== "Name") return this.fail(`non-name ${show(t)} on left side of :=`, t);
        const v = this.variable(t, types[i]);
        this.declare(t, v);
        return t.name === "_" ? null : v;
      });
      if (!names.length) this.fail("no new variables on left side of :=", s);
    } catch (e) {
      if (define)
        for (const n of names) {
          const v = new Var(n.name, invalid, n);
          this.env.names.set(n.name, v);
        }
      throw e;
    }
  }

  private cases(list: Case[]): void {
    const defaults = list.filter((c) => !c.tests);
    if (defaults.length > 1) this.report("multiple defaults", defaults[1]);
  }

  private switch(s: Statement<"Switch">, place: Place): void {
    let tag: Operand | null = null;
    this.attempt(() => {
      if (!s.tag) return;
      const x = this.expr(s.tag);
      this.assign(x, null, "switch expression");
      if (!isComparable(x.type) && !hasNil(x.type)) this.fail(`cannot switch on ${operandText(x)}`, s.tag);
      tag = x;
    }, s.tag);
    this.cases(s.cases);
    const seen = new Set<string>();
    s.cases.forEach((c, i) => {
      for (const test of c.tests ?? [])
        this.attempt(() => {
          const x = this.expr(test);
          const subject = tag as Operand | null;
          if (s.tag && !subject) return;
          if (subject) {
            if (isInterface(x.type) && !isInterface(subject.type)) unsupported("comparing with an interface in switch", test);
            this.convertUntyped(x, subject.type);
            this.comparison(test, "==", x, { ...subject }, true);
          } else {
            if (!isBoolean(x.type)) this.fail(`invalid case ${show(test)} in switch (mismatched types ${typeText(x.type)} and bool)`, test);
            if (isUntyped(x.type)) this.convertUntyped(x, bool);
          }
          if (x.mode !== "constant") return;
          const text = `${typeText(x.type)} ${constantText(x.value!)}`;
          if (seen.has(text)) this.fail(`duplicate case ${operandText(x)} in expression switch`, test);
          seen.add(text);
        }, test);
      const falls = i < s.cases.length - 1 ? "yes" : "final";
      c.declares = this.inner(() => this.statements(c.body, { ...place, falls })).declares;
    });
  }

  private typeSwitch(s: Statement<"TypeSwitch">, place: Place): void {
    let subject: Operand | null = null;
    this.attempt(() => {
      const x = this.expr(s.subject);
      if (!isInterface(x.type)) this.fail(`${operandText(x)} is not an interface`, s.subject);
      subject = x;
    }, s.subject);
    if (s.name?.name === "_") this.report("no new variable on left side of :=", s.name);
    this.cases(s.cases);
    const bound: Var[] = [];
    const seen: (Type | null)[] = [];
    for (const c of s.cases) {
      const x = subject as Operand | null;
      c.types = [];
      for (const test of c.tests ?? [])
        this.attempt(() => {
          const isNil = test.type === "Name" && test.name === "nil" && this.lookup("nil")?.kind === "nil";
          const type = isNil ? null : this.typ(test);
          if (type && x) this.assertable(x, type, test, true);
          if (seen.some((t) => (t && type ? identical(t, type) : t === type))) this.fail(`duplicate case ${show(test)} in type switch`, test);
          seen.push(type);
          c.types!.push(type);
        });
      c.declares = this.inner(() => {
        if (s.name && s.name.name !== "_") {
          const only = c.tests?.length === 1 ? c.types![0] : null;
          const v = new Var(s.name.name, x ? (only ?? x.type) : invalid, s.name);
          bound.push(v);
          c.bound = v;
          this.env.names.set(v.name, v);
        }
        this.statements(c.body, { ...place, falls: "type switch" });
      }).declares;
    }
    if (s.name && subject && s.name.name !== "_" && !bound.some((v) => v.used)) this.report(`${s.name.name} declared and not used`, s.name);
  }

  /** Finds labels that are declared twice or never used. */
  private labels(list: Stmt[]): void {
    const declared = new Map<string, Name>();
    const used = new Set<string>();
    const visit = (node: unknown): void => {
      if (Array.isArray(node)) return node.forEach(visit);
      if (typeof node !== "object" || node === null || Object.getPrototypeOf(node) !== Object.prototype) return;
      const s = node as Stmt | Expr;
      if (s.type === "Function") return;
      if (s.type === "Labeled") {
        if (declared.has(s.label.name)) this.report(`label ${s.label.name} already defined`, s.label);
        declared.set(s.label.name, s.label);
      }
      if ((s.type === "Break" || s.type === "Continue") && s.label) used.add(s.label.name);
      for (const [key, child] of Object.entries(s)) if (key !== "loc" && key !== "of") visit(child);
    };
    visit(list);
    for (const [name, at] of declared) if (!used.has(name)) this.report(`label ${name} defined and not used`, at);
  }
}

/** Beyond these a generic function or type calls for new instances of itself without end. */
const MAX_INSTANCES = 200;
const MAX_DEPTH = 12;

function typeDepth(t: Type): number {
  const deepest = (types: Type[]) => 1 + Math.max(0, ...types.map(typeDepth));
  if (t.kind === "named") return t.args.length ? deepest(t.args) : 1;
  if (t.kind === "pointer") return deepest([t.to]);
  if (t.kind === "slice" || t.kind === "array") return deepest([t.element]);
  if (t.kind === "map") return deepest([t.key, t.value]);
  return t.kind === "func" ? deepest([...t.params, ...t.results]) : 1;
}

/** Names what keeps a type from being compared. */
function incomparablePart(t: Type): string {
  const u = under(t);
  if (u.kind !== "struct") return typeText(t);
  return `struct containing ${typeText(u.fields.find((f) => !isComparable(f.type))!.type)}`;
}

const noExpr: Expr = { type: "Name", name: "value", start: 0, end: 0, loc: { start: { line: 1, column: 0 } } };

function mentions(t: Type, params: TypeParam[]): boolean {
  const list = (types: Type[]) => types.some((x) => mentions(x, params));
  switch (t.kind) {
    case "param":
      return params.includes(t);
    case "named":
      return list(t.args);
    case "pointer":
      return mentions(t.to, params);
    case "slice":
    case "array":
      return mentions(t.element, params);
    case "map":
      return list([t.key, t.value]);
    case "struct":
      return list(t.fields.map((f) => f.type));
    case "func":
      return list([...t.params, ...t.results]);
    case "interface":
      return list([...t.methods.values()]) || list((t.terms ?? []).map((x) => x.type));
    default:
      return false;
  }
}

/** Whether a function cannot run past this statement, as Go defines it. */
function terminates(s: Stmt | undefined, label?: string): boolean {
  switch (s?.type) {
    case "Block":
      return terminates(s.body.findLast((x) => x.type !== "Empty"));
    case "Return":
    case "Fallthrough":
      return true;
    case "Expression": {
      const e = bare(s.value);
      return e.type === "Call" && e.action === "builtin" && show(e.callee) === "panic";
    }
    case "If":
      return Boolean(s.otherwise) && terminates(s.body) && terminates(s.otherwise);
    case "For":
      return !s.test && !breaks(s.body, label, true);
    case "Labeled":
      return terminates(s.body, s.label.name);
    case "Switch":
    case "TypeSwitch":
      return (
        s.cases.some((c) => !c.tests) &&
        s.cases.every((c) => terminates(c.body.findLast((x) => x.type !== "Empty")) && !c.body.some((x) => breaks(x, label, true)))
      );
    default:
      return false;
  }
}

/** Whether a statement contains a `break` that leaves the statement around it. */
function breaks(s: Stmt | undefined, label: string | undefined, direct: boolean): boolean {
  const any = (list: Stmt[], own = direct) => list.some((x) => breaks(x, label, own));
  switch (s?.type) {
    case "Break":
      return s.label ? s.label.name === label : direct;
    case "Block":
      return any(s.body);
    case "If":
      return breaks(s.body, label, direct) || breaks(s.otherwise, label, direct);
    case "Labeled":
      return breaks(s.body, label, direct);
    case "For":
    case "Range":
      return breaks(s.body, label, false);
    case "Switch":
    case "TypeSwitch":
      return s.cases.some((c) => any(c.body, false));
    default:
      return false;
  }
}

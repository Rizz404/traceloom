import type { ClassNode, MethodNode } from "./parse";
import type { Frame, Inst, Value } from "./values";

export class Prim {
  constructor(readonly name: string) {}
}

export class ClassType {
  /** Without arguments for a generic class, it is a raw type. */
  constructor(
    readonly info: ClassInfo,
    readonly args: Type[] = [],
  ) {}
}

export class ArrayType {
  constructor(readonly of: Type) {}
}

export class TypeVar {
  bounds: Type[] = [];
  constructor(readonly name: string) {}
}

export class Wildcard {
  constructor(
    readonly kind: "any" | "extends" | "super",
    readonly bound: Type | null,
  ) {}
}

/** A type parameter whose value is still being worked out for one call. */
export class InferVar {
  equal: Type[] = [];
  lower: Type[] = [];
  upper: Type[] = [];
  value: Type | null = null;
  /** The bound of the parameter, with the other variables of the call in it. */
  bound: Type | null = null;
  constructor(readonly of: TypeVar) {}

  get isOpen(): boolean {
    return !this.value && !this.equal.length && !this.lower.length;
  }
}

/** `UNKNOWN` fits everything: a part of a target type that is not known yet. */
export const UNKNOWN = new Prim("?");
export const INT = new Prim("int");
export const LONG = new Prim("long");
export const DOUBLE = new Prim("double");
export const FLOAT = new Prim("float");
export const BOOLEAN = new Prim("boolean");
export const CHAR = new Prim("char");
export const BYTE = new Prim("byte");
export const SHORT = new Prim("short");
export const VOID = new Prim("void");
export const NULL = new Prim("<null>");

export type Type = Prim | ClassType | ArrayType | TypeVar | Wildcard | InferVar;

export const prims = new Map([INT, LONG, DOUBLE, FLOAT, BOOLEAN, CHAR, BYTE, SHORT, VOID].map((p) => [p.name, p]));

export type Access = "public" | "protected" | "" | "private";

export interface FieldInfo {
  owner: ClassInfo;
  name: string;
  type: Type;
  isStatic: boolean;
  isFinal: boolean;
  access: Access;
  constant?: Constant;
  /** The place in `Inst.fields`. */
  index: number;
  /** The value of a static field. */
  value: Value;
  /** Id of the trace binding of a field that is shown like a variable. */
  binding: number;
}

export type Constant = number | bigint | boolean | string;

export interface MethodInfo {
  owner: ClassInfo;
  name: string;
  typeParams: TypeVar[];
  params: Type[];
  returns: Type;
  varargs: boolean;
  isStatic: boolean;
  isAbstract: boolean;
  access: Access;
  throws: Type[];
  node: MethodNode | null;
  /** Set by the compiler. */
  slots: { size: number };
  names: string[];
  body: ((f: Frame) => unknown) | null;
  /** The code of a method that Java writes itself, such as `values()`. */
  quick?: (self: Inst | null, args: Value[]) => Value;
}

export class ClassInfo {
  kind: ClassNode["kind"] = "class";
  isAbstract = false;
  isFinal = false;
  isSealed = false;
  /** Has no instance of a class around it. */
  isStatic = true;
  access: Access = "";
  params: TypeVar[] = [];
  parent: ClassType | null = null;
  interfaces: ClassType[] = [];
  fields = new Map<string, FieldInfo>();
  methods: MethodInfo[] = [];
  constructors: MethodInfo[] = [];
  nested = new Map<string, ClassInfo>();
  outer: ClassInfo | null = null;
  node: ClassNode | null = null;
  components: FieldInfo[] = [];
  /** Enum constants, in order. */
  constants: string[] = [];
  /** Classes in the program that name this one as a parent. */
  children: ClassInfo[] = [];
  /** Which method runs for a call of a method of this class or a parent. */
  table = new Map<MethodInfo, MethodInfo>();
  /** Runs static initializers; null once they ran. */
  start: (() => void) | null = null;
  /** Fills the fields of a new object with their initial values. */
  initialize: ((self: Inst) => void) | null = null;
  /** All fields of an object, with those of the parents first. */
  slots: FieldInfo[] = [];
  /** Local variables and outer objects that code inside the class uses. */
  around: ((f: Frame) => Value)[] = [];
  /** The class body needs the object of the class around it. */
  needsOuter = false;
  /** The class around everything in a compact source file. */
  isImplicit = false;

  constructor(
    readonly name: string,
    /** The name `getClass().getName()` gives. */
    readonly fullName: string,
    readonly library: boolean,
  ) {}

  get type(): ClassType {
    return new ClassType(this, this.params);
  }

  extends(other: ClassInfo): boolean {
    if (this === other) return true;
    return Boolean(this.parent?.info.extends(other)) || this.interfaces.some((i) => i.info.extends(other));
  }

  *supers(): Generator<ClassType> {
    if (this.parent) yield this.parent;
    yield* this.interfaces;
  }
}

/** Classes the type rules themselves need. Filled by library.ts. */
export const core = {} as Record<
  "Object" | "String" | "Integer" | "Long" | "Double" | "Float" | "Boolean" | "Character" | "Byte" | "Short" | "Number" | "Throwable" | "RuntimeException" | "Error" | "Iterable" | "Enum" | "Record" | "Comparable",
  ClassInfo
>;

const boxes: [Prim, keyof typeof core][] = [
  [INT, "Integer"],
  [LONG, "Long"],
  [DOUBLE, "Double"],
  [FLOAT, "Float"],
  [BOOLEAN, "Boolean"],
  [CHAR, "Character"],
  [BYTE, "Byte"],
  [SHORT, "Short"],
];

export const objectType = () => new ClassType(core.Object);
export const stringType = () => new ClassType(core.String);

export function boxed(t: Type): Type {
  const found = boxes.find(([p]) => p === t);
  return found ? new ClassType(core[found[1]]) : t;
}

export function unboxed(t: Type): Type {
  const upper = t instanceof TypeVar || t instanceof Wildcard ? upperOf(t) : t;
  if (!(upper instanceof ClassType)) return t;
  return boxes.find(([, name]) => core[name] === upper.info)?.[0] ?? t;
}

export const isString = (t: Type) => t instanceof ClassType && t.info === core.String;
export const isObject = (t: Type) => t instanceof ClassType && t.info === core.Object;
export const isReference = (t: Type) => !(t instanceof Prim) || t === NULL;

const ranks = ["byte", "short", "int", "long", "float", "double"];
export const isNumeric = (t: Type) => t === CHAR || (t instanceof Prim && ranks.includes(t.name));
export const isIntegral = (t: Type) => t === CHAR || t === BYTE || t === SHORT || t === INT || t === LONG;

/** Widening between primitive types. */
export function widens(from: Type, to: Type): boolean {
  if (from === to) return true;
  if (!isNumeric(from) || !isNumeric(to) || to === CHAR) return false;
  if (from === CHAR) return ranks.indexOf((to as Prim).name) >= 2;
  return ranks.indexOf((from as Prim).name) < ranks.indexOf((to as Prim).name);
}

export function typeName(t: Type): string {
  if (t instanceof Prim || t instanceof TypeVar) return t.name;
  if (t instanceof InferVar) return t.value ? typeName(t.value) : t.of.name;
  if (t instanceof ArrayType) return `${typeName(t.of)}[]`;
  if (t instanceof Wildcard) return t.bound ? `? ${t.kind} ${typeName(t.bound)}` : "?";
  return t.info.name + (t.args.length ? `<${t.args.map(typeName).join(",")}>` : "");
}

/** What a value of this type can surely be used as. */
export function upperOf(t: Type): Type {
  if (t instanceof Wildcard) return t.kind === "extends" ? upperOf(t.bound!) : objectType();
  if (t instanceof TypeVar) return t.bounds.length ? upperOf(t.bounds[0]) : objectType();
  if (t instanceof InferVar) return t.value ? upperOf(t.value) : objectType();
  return t;
}

export function erased(t: Type): Type {
  const upper = upperOf(t);
  if (upper instanceof ArrayType) return new ArrayType(erased(upper.of));
  return upper instanceof ClassType ? new ClassType(upper.info) : upper;
}

export function substitute(t: Type, map: Map<TypeVar, Type>): Type {
  if (!map.size) return t;
  if (t instanceof TypeVar) return map.get(t) ?? t;
  if (t instanceof ArrayType) return new ArrayType(readable(substitute(t.of, map)));
  if (t instanceof ClassType) return t.args.length ? new ClassType(t.info, t.args.map((a) => substitute(a, map))) : t;
  if (t instanceof Wildcard && t.bound) {
    const bound = substitute(t.bound, map);
    if (!(bound instanceof Wildcard)) return new Wildcard(t.kind, bound);
    // A wildcard inside a wildcard: `? super (? extends X)` is as good as `? super X` here.
    if (bound.kind === "any") return t.kind === "super" ? new Wildcard("super", objectType()) : bound;
    return new Wildcard(t.kind, bound.kind === t.kind || t.kind === "super" ? bound.bound : objectType());
  }
  return t;
}

/** The type of a value that is read from a place of this type. */
export const readable = (t: Type): Type => (t instanceof Wildcard ? upperOf(t) : t);
/** The type a value must have to be written to a place of this type. */
export const writable = (t: Type): Type => (t instanceof Wildcard ? (t.kind === "super" ? t.bound! : NULL) : t);

export function argumentsOf(t: ClassType): Map<TypeVar, Type> {
  const { params } = t.info;
  return new Map(params.map((p, i) => [p, t.args[i] ?? erased(p)]));
}

/** The supertype of `t` that belongs to `info`, with its type arguments. */
export function asSuper(t: Type, info: ClassInfo): ClassType | null {
  const upper = upperOf(t);
  if (t instanceof TypeVar)
    for (const b of t.bounds) {
      const found = asSuper(b, info);
      if (found) return found;
    }
  if (!(upper instanceof ClassType)) return info === core.Object && isReference(upper) ? new ClassType(info) : null;
  if (upper.info === info) return upper;
  const isRaw = upper.info.params.length > 0 && !upper.args.length;
  const map = argumentsOf(upper);
  for (const s of upper.info.supers()) {
    if (!s.info.extends(info)) continue;
    const found = asSuper(isRaw ? new ClassType(s.info) : (substitute(s, map) as ClassType), info);
    if (found) return found;
  }
  return info === core.Object ? new ClassType(info) : null;
}

export function sameType(a: Type, b: Type): boolean {
  if (a === b || a === UNKNOWN || b === UNKNOWN) return true;
  if (a instanceof InferVar && a.value) return sameType(a.value, b);
  if (b instanceof InferVar && b.value) return sameType(a, b.value);
  if (a instanceof InferVar) return learn(a, "equal", b);
  if (b instanceof InferVar) return learn(b, "equal", a);
  if (a instanceof ArrayType) return b instanceof ArrayType && sameType(a.of, b.of);
  if (a instanceof Wildcard)
    return b instanceof Wildcard && a.kind === b.kind && (!a.bound || sameType(a.bound, b.bound!));
  if (!(a instanceof ClassType && b instanceof ClassType) || a.info !== b.info) return false;
  return a.args.length !== b.args.length || a.args.every((x, i) => sameType(x, b.args[i]));
}

function contains(wanted: Type, given: Type): boolean {
  if (wanted instanceof Wildcard) {
    if (wanted.kind === "any") return true;
    if (wanted.kind === "extends") return isSubtype(readable(given), wanted.bound!);
    if (given instanceof Wildcard) return given.kind === "super" && isSubtype(wanted.bound!, given.bound!);
    return isSubtype(wanted.bound!, given);
  }
  return sameType(given, wanted);
}

/** Every bound that was added, so that a failed attempt can be undone. */
const journal: Type[][] = [];

/** Runs a check and forgets what it taught the inference variables. */
export function attempt(check: () => boolean): boolean {
  const from = journal.length;
  const result = check();
  while (journal.length > from) journal.pop()!.pop();
  return result;
}

function learn(v: InferVar, kind: "equal" | "lower" | "upper", t: Type): boolean {
  if (t === v || t === UNKNOWN) return true;
  if (!isReference(t)) return false;
  if (v[kind].includes(t)) return true;
  const fits =
    kind === "equal"
      ? v.equal.every((e) => sameType(t, e)) && v.lower.every((l) => isSubtype(l, t)) && v.upper.every((u) => isSubtype(t, u))
      : kind === "lower"
        ? v.equal.every((e) => isSubtype(t, e)) && v.upper.every((u) => isSubtype(t, u))
        : v.equal.every((e) => isSubtype(e, t)) && v.lower.every((l) => isSubtype(l, t));
  v[kind].push(t);
  journal.push(v[kind]);
  return fits;
}

/** Between reference types. Learns about the inference variables it meets. */
export function isSubtype(a: Type, b: Type): boolean {
  if (a === b || a === UNKNOWN || b === UNKNOWN) return true;
  if (b instanceof InferVar) {
    if (b.value) return isSubtype(a, b.value);
    return a === NULL || learn(b, "lower", a);
  }
  if (a instanceof InferVar) {
    if (a.value) return isSubtype(a.value, b);
    return learn(a, "upper", b);
  }
  if (a instanceof Prim || b instanceof Prim) return a === NULL && isReference(b);
  if (a instanceof Wildcard) return isSubtype(upperOf(a), b);
  if (b instanceof Wildcard) return b.kind === "super" && isSubtype(a, b.bound!);
  if (b instanceof TypeVar) return a instanceof TypeVar && a.bounds.some((x) => isSubtype(x, b));
  if (b instanceof ArrayType) return a instanceof ArrayType && (a.of instanceof Prim || b.of instanceof Prim ? sameType(a.of, b.of) : isSubtype(a.of, b.of));
  if (a instanceof ArrayType) return b.info === core.Object;
  const found = asSuper(a, b.info);
  if (!found) return false;
  if (!found.args.length || !b.args.length) return true;
  return b.args.every((arg, i) => contains(arg, found.args[i]));
}

export type Phase = "strict" | "loose";

/** Whether a value can be passed or assigned. The narrowing of constants is not included. */
export function converts(from: Type, to: Type, phase: Phase = "loose"): boolean {
  if (from === UNKNOWN || to === UNKNOWN) return true;
  if (from === VOID || to === VOID) return false;
  const [a, b] = [from instanceof Prim && from !== NULL, to instanceof Prim && to !== NULL];
  if (a && b) return widens(from, to);
  if (!a && !b) return isSubtype(from, to);
  if (phase === "strict") return false;
  if (a) return isSubtype(boxed(from), to);
  const plain = unboxed(from instanceof InferVar && from.value ? from.value : from);
  return plain instanceof Prim && plain !== NULL && widens(plain, to);
}

/** The most specific type that all of these fit. */
export function commonType(types: Type[]): Type {
  const list = types.filter((t) => t !== NULL).map(boxed);
  if (!list.length) return types.length ? NULL : objectType();
  for (const t of list) if (list.every((o) => isSubtype(o, t))) return t;
  if (list.some((t) => !(upperOf(t) instanceof ClassType))) return objectType();
  const shared: ClassInfo[] = [];
  const visit = (info: ClassInfo) => {
    if (list.every((t) => (upperOf(t) as ClassType).info.extends(info)) && !shared.includes(info)) shared.push(info);
    for (const s of info.supers()) visit(s.info);
  };
  visit((upperOf(list[0]) as ClassType).info);
  const best = shared.find((i) => i !== core.Object && i.kind !== "interface") ?? shared.find((i) => i !== core.Object) ?? core.Object;
  const [first, ...rest] = list.map((t) => asSuper(t, best)!);
  if (!first.args.length) return first;
  return new ClassType(best, first.args.map((a, i) => (rest.every((r) => r.args[i] && sameType(a, r.args[i])) ? a : new Wildcard("any", null))));
}

export function resolve(v: InferVar): Type {
  if (v.value) return v.value;
  const known = (t: Type) => !(t instanceof InferVar && !t.value) && !mentionsOpen(t);
  const equal = v.equal.find(known) ?? v.equal[0];
  if (equal) return (v.value = settle(equal));
  if (v.lower.length) return (v.value = commonType(v.lower.map(settle)));
  const upper = v.upper.find((t) => known(t) && !isObject(t));
  return (v.value = upper ? settle(upper) : objectType());
}

export const mentionsOpen = (t: Type): boolean =>
  t instanceof InferVar ? !t.value : t instanceof ClassType ? t.args.some(mentionsOpen) : t instanceof ArrayType ? mentionsOpen(t.of) : t instanceof Wildcard ? Boolean(t.bound && mentionsOpen(t.bound)) : false;

/** Replaces the inference variables, which get a value if they had none. */
export function settle(t: Type): Type {
  if (t instanceof InferVar) return resolve(t);
  if (t instanceof ArrayType) return new ArrayType(settle(t.of));
  if (t instanceof Wildcard) return t.bound ? new Wildcard(t.kind, settle(t.bound)) : t;
  return t instanceof ClassType && t.args.length ? new ClassType(t.info, t.args.map(settle)) : t;
}

/** What is known so far. The rest is `UNKNOWN`, which keeps it out of the way. */
export function preview(t: Type): Type {
  if (t instanceof InferVar) {
    if (t.value) return t.value;
    if (t.equal.length) return preview(t.equal[0]);
    return t.lower.length ? commonType(t.lower.map(preview)) : UNKNOWN;
  }
  if (t instanceof ArrayType) return new ArrayType(preview(t.of));
  if (t instanceof Wildcard) return t.bound ? new Wildcard(t.kind, preview(t.bound)) : t;
  return t instanceof ClassType && t.args.length ? new ClassType(t.info, t.args.map(preview)) : t;
}

export const mentions = (t: Type, vars: TypeVar[]): boolean =>
  t instanceof TypeVar
    ? vars.includes(t)
    : t instanceof ClassType
      ? t.args.some((a) => mentions(a, vars))
      : t instanceof ArrayType
        ? mentions(t.of, vars)
        : t instanceof Wildcard && Boolean(t.bound && mentions(t.bound, vars));

/** Whether two methods have the same parameters, seen from a common class. */
export function sameParameters(a: Type[], b: Type[]): boolean {
  const key = (t: Type) => typeName(erased(t));
  return a.length === b.length && a.every((t, i) => key(t) === key(b[i]));
}

/** The parameters of a method as a class that inherits it sees them. */
export function inherited(m: MethodInfo, by: ClassInfo): { params: Type[]; returns: Type } {
  const map = argumentsOf(asSuper(by.type, m.owner) ?? m.owner.type);
  return { params: m.params.map((p) => substitute(p, map)), returns: substitute(m.returns, map) };
}

/** All methods of a class and its parents, the class itself first. */
export function* methodsOf(info: ClassInfo, seen = new Set<ClassInfo>()): Generator<MethodInfo> {
  if (seen.has(info)) return;
  seen.add(info);
  yield* info.methods;
  for (const s of info.supers()) yield* methodsOf(s.info, seen);
  if (!info.parent && info !== core.Object) yield* methodsOf(core.Object, seen);
}

const isObjectMethod = (m: MethodInfo) => core.Object.methods.some((o) => o.name === m.name && o.params.length === m.params.length);

const functional = new WeakMap<ClassInfo, MethodInfo | null>();

/** The only abstract method of an interface, which a lambda implements. */
export function functionOf(info: ClassInfo): MethodInfo | null {
  if (info.kind !== "interface") return null;
  let found = functional.get(info);
  if (found === undefined) {
    const all = [...methodsOf(info)];
    const open = all.filter(
      (m, i) => m.isAbstract && !isObjectMethod(m) && !all.slice(0, i).some((o) => o.name === m.name && sameParameters(inherited(o, info).params, inherited(m, info).params)),
    );
    functional.set(info, (found = open.length === 1 ? open[0] : null));
  }
  return found;
}

/** Parameter and result types of the function that a value of this interface is. */
export function functionType(t: ClassType): { method: MethodInfo; params: Type[]; returns: Type } | null {
  const method = functionOf(t.info);
  if (!method) return null;
  const owner = asSuper(t, method.owner)!;
  // A lambda for `Function<? super T, ? extends R>` is one from T to R.
  const map = new Map([...argumentsOf(owner)].map(([p, a]): [TypeVar, Type] => [p, a instanceof Wildcard ? (a.bound ?? upperOf(p)) : a]));
  return { method, params: method.params.map((p) => substitute(p, map)), returns: substitute(method.returns, map) };
}

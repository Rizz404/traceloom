import type { Position } from "./tokens";
import type { Constant } from "./numbers";
import type { FunctionNode, FuncDecl } from "./parse";

export type Type = Basic | Named | Pointer | Slice | ArrayType | MapType | Struct | Signature | Interface | Tuple | TypeParam;

/** The type a value has when it is stored in an interface, or null when nothing has to change. */
export type Conversion = Type | null;

type Group = "int" | "float" | "string" | "bool" | "nil" | "invalid";

export class Basic {
  readonly kind = "basic";
  constructor(
    readonly name: string,
    readonly group: Group,
    readonly bits = 0,
    readonly unsigned = false,
    /** The order in which untyped numbers win from each other; 0 for a type of its own. */
    readonly untyped = 0,
    /** `byte` and `rune` are other names for these types. */
    readonly same: Basic | null = null,
  ) {}
}

let serial = 0;

export class Named {
  readonly kind = "named";
  readonly serial = ++serial;
  methods = new Map<string, Func>();
  params: TypeParam[] = [];
  /** Null until the declaration has been read. */
  private own: Type | null = null;
  /** Finds the type behind an instance of a generic type, once it is needed. */
  expand: (() => Type) | null = null;
  constructor(
    readonly name: string,
    readonly pkg: string,
    /** The generic type this one was made from. */
    readonly origin: Named | null = null,
    readonly args: Type[] = [],
  ) {}

  get underlying(): Type {
    if (!this.own && this.expand) {
      const { expand } = this;
      this.expand = null;
      this.own = expand();
    }
    return this.own ?? invalid;
  }
  set underlying(type: Type) {
    this.own = type;
  }
  get resolved(): boolean {
    return this.own !== null || (this.expand !== null && this.origin!.resolved);
  }
}

export class Pointer {
  readonly kind = "pointer";
  constructor(readonly to: Type) {}
}

export class Slice {
  readonly kind = "slice";
  constructor(readonly element: Type) {}
}

export class ArrayType {
  readonly kind = "array";
  constructor(
    readonly element: Type,
    public length: number,
  ) {}
}

export class MapType {
  readonly kind = "map";
  constructor(
    readonly key: Type,
    readonly value: Type,
  ) {}
}

export interface Field {
  name: string;
  type: Type;
  embedded: boolean;
  /** The package whose code may use a field that starts with a small letter. */
  pkg: string;
}

export class Struct {
  readonly kind = "struct";
  constructor(readonly fields: Field[]) {}
}

export class Signature {
  readonly kind = "func";
  constructor(
    readonly params: Type[],
    readonly results: Type[],
    /** The last parameter is a slice that collects the other arguments. */
    readonly variadic = false,
    /** Set for a generic function that has no type arguments yet. */
    readonly generic: TypeParam[] = [],
  ) {}
}

export interface Term {
  tilde: boolean;
  type: Type;
}

export class Interface {
  readonly kind = "interface";
  constructor(
    readonly methods: Map<string, Signature>,
    /** The types a constraint allows, or null when it allows all. */
    readonly terms: Term[] | null = null,
    readonly comparable = false,
    readonly name = "",
  ) {}
}

/** The results of a call that returns none or several values. */
export class Tuple {
  readonly kind = "tuple";
  constructor(readonly types: Type[]) {}
}

export class TypeParam {
  readonly kind = "param";
  constraint: Type = any;
  /** False while the constraints of its declaration are being read. */
  ready = false;
  constructor(readonly name: string) {}
}

// ---------------------------------------------------------------- objects

export class Var {
  readonly kind = "var";
  used = false;
  /** A closure, a pointer or the whole package can reach it, so a call may change it. */
  shared = false;
  /** How often `x = append(x, ...)` stands in the code; a loop counts twice. */
  appends = 0;
  /** Also holds slices that the compiler does not follow. */
  foreign = false;
  constructor(
    readonly name: string,
    public type: Type | null,
    readonly at: Position | null,
    readonly global = false,
  ) {}
}

export class Const {
  readonly kind = "const";
  constructor(
    readonly name: string,
    readonly type: Type,
    readonly value: Constant,
    readonly at: Position | null,
  ) {}
}

export class TypeName {
  readonly kind = "type";
  constructor(
    readonly name: string,
    public type: Type,
    readonly at: Position | null,
    /** Stands for a type parameter, so a conversion to it is never constant. */
    readonly param = false,
  ) {}
}

export class Func {
  readonly kind = "func";
  /** Filled in when the body has been checked. */
  fn: FunctionNode | null = null;
  /** The base type of the receiver. */
  receiver: Named | null = null;
  pointer = false;
  /** What the type parameters stand for, in an instance of a generic function or method. */
  args: Type[] = [];
  constructor(
    readonly name: string,
    readonly pkg: string,
    public type: Signature | null,
    readonly decl: FuncDecl | null,
  ) {}

  /** The name in the call stack, such as `Stack.Push`. */
  get label(): string {
    return this.receiver ? `${this.receiver.name}.${this.name}` : this.name;
  }
}

export class Builtin {
  readonly kind = "builtin";
  constructor(readonly name: string) {}
}

export class Package {
  readonly kind = "package";
  used = false;
  constructor(
    readonly name: string,
    readonly path: string,
    readonly members: Map<string, Obj>,
    readonly at: Position | null = null,
  ) {}
}

export class Nil {
  readonly kind = "nil";
}

/** A declaration of the package that is read when something first needs it. */
export class Pending {
  readonly kind = "pending";
  busy = false;
  constructor(
    readonly name: string,
    readonly at: Position,
    readonly read: () => void,
  ) {}
}

export type Obj = Var | Const | TypeName | Func | Builtin | Package | Nil | Pending;

// ------------------------------------------------------------ basic types

export const invalid = new Basic("invalid type", "invalid");
export const bool = new Basic("bool", "bool");
export const int = new Basic("int", "int", 64);
export const string = new Basic("string", "string");
export const float64 = new Basic("float64", "float", 64);
const uint8 = new Basic("uint8", "int", 8, true);
const int32 = new Basic("int32", "int", 32);
export const byte = new Basic("byte", "int", 8, true, 0, uint8);
export const rune = new Basic("rune", "int", 32, false, 0, int32);

export const untypedBool = new Basic("untyped bool", "bool", 0, false, 1);
export const untypedString = new Basic("untyped string", "string", 0, false, 1);
export const untypedInt = new Basic("untyped int", "int", 0, false, 1);
export const untypedRune = new Basic("untyped rune", "int", 0, false, 2);
export const untypedFloat = new Basic("untyped float", "float", 0, false, 3);
export const untypedNil = new Basic("untyped nil", "nil", 0, false, 1);

export const basics: Basic[] = [
  bool,
  string,
  int,
  new Basic("int8", "int", 8),
  new Basic("int16", "int", 16),
  int32,
  new Basic("int64", "int", 64),
  new Basic("uint", "int", 64, true),
  uint8,
  new Basic("uint16", "int", 16, true),
  new Basic("uint32", "int", 32, true),
  new Basic("uint64", "int", 64, true),
  new Basic("uintptr", "int", 64, true),
  new Basic("float32", "float", 32),
  float64,
  byte,
  rune,
];

export const any = new Interface(new Map(), null, false, "any");
export const comparable = new Interface(new Map(), null, true, "comparable");
export const error = new Named("error", "");
error.underlying = new Interface(new Map([["Error", new Signature([], [string])]]));
export const nothing = new Tuple([]);

// -------------------------------------------------------------- questions

/** The type that decides how values behave: a type parameter behaves like its constraint. */
export function under(type: Type): Type {
  while (type.kind === "named") type = type.underlying;
  return type.kind === "param" ? under(type.constraint) : type;
}

export const isInterface = (t: Type): t is Named | Interface => t.kind !== "param" && under(t).kind === "interface";

/** The types a type parameter can stand for, or null when it may be any type. */
export const termsOf = (t: Type): Term[] | null => {
  const u = under(t);
  return t.kind === "param" && u.kind === "interface" ? u.terms : null;
};

/** Whether something holds for a type, and for every type a type parameter can stand for. */
export function every(t: Type, test: (u: Type) => boolean): boolean {
  if (t.kind !== "param") return test(under(t));
  const terms = termsOf(t);
  return Boolean(terms?.length) && terms!.every((x) => every(x.type, test));
}

const inGroup = (...groups: Group[]) => (t: Type) => every(t, (u) => u.kind === "basic" && groups.includes(u.group));
export const isInteger = inGroup("int");
export const isFloat = inGroup("float");
export const isNumeric = inGroup("int", "float");
export const isString = inGroup("string");
export const isBoolean = inGroup("bool");
export const isOrdered = inGroup("int", "float", "string");

export const isUntyped = (t: Type): t is Basic => t.kind === "basic" && t.untyped > 0;
export const isByte = (t: Type) => identical(under(t), byte);
export const isRune = (t: Type) => identical(under(t), rune);

/** The one type below all types a type parameter can stand for. Null when they differ. */
export function core(t: Type): Type | null {
  if (t.kind !== "param") return under(t);
  const terms = termsOf(t);
  if (!terms?.length) return null;
  const first = core(terms[0].type);
  return first && terms.every((x) => identical(core(x.type) ?? invalid, first)) ? first : null;
}

export const hasNil = (t: Type): boolean =>
  every(t, (u) => u === untypedNil || ["pointer", "slice", "map", "func", "interface"].includes(u.kind));

/** `strict` also refuses interfaces, whose values may turn out not to be comparable. */
export function isComparable(t: Type, strict = false): boolean {
  if (t.kind === "param") {
    const u = under(t) as Interface;
    return u.comparable || Boolean(u.terms?.length && u.terms.every((x) => isComparable(x.type, strict)));
  }
  const u = under(t);
  switch (u.kind) {
    case "basic":
      return u !== untypedNil;
    case "pointer":
      return true;
    case "interface":
      return !strict || u.comparable;
    case "struct":
      return u.fields.every((f) => isComparable(f.type, strict));
    case "array":
      return isComparable(u.element, strict);
    default:
      return false;
  }
}

export function identical(a: Type, b: Type): boolean {
  if (a === b) return true;
  if (a.kind === "basic" && b.kind === "basic") return (a.same ?? a) === (b.same ?? b);
  if (a.kind === "named" && b.kind === "named")
    return a.origin !== null && a.origin === b.origin && a.args.every((x, i) => identical(x, b.args[i]));
  if (a.kind === "pointer" && b.kind === "pointer") return identical(a.to, b.to);
  if (a.kind === "slice" && b.kind === "slice") return identical(a.element, b.element);
  if (a.kind === "array" && b.kind === "array") return a.length === b.length && identical(a.element, b.element);
  if (a.kind === "map" && b.kind === "map") return identical(a.key, b.key) && identical(a.value, b.value);
  if (a.kind === "struct" && b.kind === "struct")
    return (
      a.fields.length === b.fields.length &&
      a.fields.every((f, i) => f.name === b.fields[i].name && f.embedded === b.fields[i].embedded && identical(f.type, b.fields[i].type))
    );
  if (a.kind === "func" && b.kind === "func")
    return a.variadic === b.variadic && sameList(a.params, b.params) && sameList(a.results, b.results);
  if (a.kind === "interface" && b.kind === "interface")
    return (
      a.methods.size === b.methods.size &&
      a.comparable === b.comparable &&
      (a.terms?.length ?? -1) === (b.terms?.length ?? -1) &&
      (a.terms ?? []).every((t, i) => t.tilde === b.terms![i].tilde && identical(t.type, b.terms![i].type)) &&
      [...a.methods].every(([name, type]) => b.methods.has(name) && identical(type, b.methods.get(name)!))
    );
  return a.kind === "tuple" && b.kind === "tuple" && sameList(a.types, b.types);
}

export const sameList = (a: Type[], b: Type[]) => a.length === b.length && a.every((t, i) => identical(t, b[i]));

/** The type a constant gets when nothing else gives it one. */
export function defaultType(t: Type): Type {
  switch (t) {
    case untypedBool:
      return bool;
    case untypedString:
      return string;
    case untypedInt:
      return int;
    case untypedRune:
      return rune;
    case untypedFloat:
      return float64;
    default:
      return t;
  }
}

// ------------------------------------------------------------------ names

/**
 * Writes a type. `running` gives the form a running program shows, for `%T` and panics; otherwise
 * it is the form of the compiler's messages.
 */
export function typeText(t: Type, running = false): string {
  const text = (x: Type) => typeText(x, running);
  switch (t.kind) {
    case "basic":
      return running && t.same ? t.same.name : t.name;
    case "named": {
      const pkg = t.pkg === "main" && !running ? "" : t.pkg.split("/").at(-1)!;
      return `${pkg && `${pkg}.`}${t.name}${t.args.length ? `[${t.args.map(text).join(",")}]` : ""}`;
    }
    case "pointer":
      return `*${text(t.to)}`;
    case "slice":
      return `[]${text(t.element)}`;
    case "array":
      return `[${t.length}]${text(t.element)}`;
    case "map":
      return `map[${text(t.key)}]${text(t.value)}`;
    case "struct": {
      const fields = t.fields.map((f) => (f.embedded ? "" : `${f.name} `) + text(f.type)).join("; ");
      return running ? (fields ? `struct { ${fields} }` : "struct {}") : `struct{${fields}}`;
    }
    case "func":
      return `func${signatureText(t, running)}`;
    case "interface": {
      if (t.name && !running) return t.name;
      const parts = [...t.methods].map(([name, type]) => name + signatureText(type, running));
      if (t.comparable) parts.push("comparable");
      if (t.terms) parts.push(t.terms.map((x) => (x.tilde ? "~" : "") + text(x.type)).join(" | "));
      if (t.terms && parts.length === 1 && !running) return parts[0];
      return running ? (parts.length ? `interface { ${parts.join("; ")} }` : "interface {}") : `interface{${parts.join("; ")}}`;
    }
    case "tuple":
      return `(${t.types.map(text).join(", ")})`;
    case "param":
      return t.name;
  }
}

export function signatureText({ params, results, variadic }: Signature, running = false): string {
  const list = params.map((p, i) =>
    variadic && i === params.length - 1 && p.kind === "slice" ? `...${typeText(p.element, running)}` : typeText(p, running),
  );
  const out = results.map((r) => typeText(r, running)).join(", ");
  return `(${list.join(", ")})${results.length > 1 ? ` (${out})` : out && ` ${out}`}`;
}

// --------------------------------------------------------------- members

export interface Selection {
  /** The positions of the fields that lead to the member. */
  path: number[];
  field?: Field;
  /** A method with a body, or null for a method of an interface. */
  method?: Func | null;
  type: Type;
  /** The way there goes through a pointer. */
  indirect: boolean;
  /** The type that holds the method. */
  holder: Type;
}

const isExported = (name: string) => /^\p{Lu}/u.test(name);
export const isHidden = (name: string, pkg: string, from: string) => !isExported(name) && pkg !== from;

/**
 * Finds a field or method, first in the type itself and then in what it embeds. `instance` gives
 * the method of a generic type for the type arguments at hand.
 */
export function find(
  type: Type,
  name: string,
  instance: (named: Named, method: Func) => Func,
  test: (own: string) => boolean = (own) => own === name,
): Selection | "ambiguous" | null {
  let level: { type: Type; path: number[]; indirect: boolean }[] = [{ type, path: [], indirect: false }];
  if (type.kind === "named" && under(type).kind === "pointer") {
    // A named pointer type has the fields of what it points to, but not the methods.
    level = [{ type: under(type), path: [], indirect: false }];
  }
  const seen = new Set<Type>();
  while (level.length) {
    const found: Selection[] = [];
    const next: typeof level = [];
    for (const { type: holder, path, indirect: before } of level) {
      const isPointer = holder.kind === "pointer";
      const base = isPointer ? holder.to : holder;
      const indirect = before || isPointer;
      if (base.kind === "named") {
        const key = base.origin && !base.args.length ? base.origin : base;
        if (seen.has(key)) continue;
        seen.add(key);
        for (const [own, method] of (base.origin ?? base).methods)
          if (test(own)) {
            const fn = instance(base, method);
            found.push({ path, method: fn, type: fn.type!, indirect, holder });
          }
      }
      const u = under(base);
      if (u.kind === "interface" && !isPointer) {
        for (const [own, signature] of u.methods)
          if (test(own)) found.push({ path, method: null, type: signature, indirect, holder });
      } else if (u.kind === "struct")
        for (const [i, field] of u.fields.entries()) {
          if (test(field.name)) found.push({ path: [...path, i], field, type: field.type, indirect, holder });
          else if (field.embedded) next.push({ type: field.type, path: [...path, i], indirect });
        }
    }
    if (found.length) return found.length > 1 ? "ambiguous" : found[0];
    level = next;
  }
  return null;
}

// ------------------------------------------------------------------- sizes

/** The bytes a value takes in memory, which decide how much room `append` makes. */
export const sizeOf = (t: Type): number => layout(t).size;

interface Layout {
  size: number;
  align: number;
}

const layouts = new WeakMap<Type, Layout>();

function layout(t: Type): Layout {
  let known = layouts.get(t);
  if (!known) layouts.set(t, (known = measure(t)));
  return known;
}

function measure(t: Type): Layout {
  const u = under(t);
  switch (u.kind) {
    case "basic": {
      const size = u.group === "string" ? 16 : u.group === "bool" ? 1 : u.bits / 8;
      return { size, align: Math.min(size, 8) };
    }
    case "slice":
      return { size: 24, align: 8 };
    case "interface":
      return { size: 16, align: 8 };
    case "array": {
      const { size, align } = layout(u.element);
      return { size: size * u.length, align };
    }
    case "struct": {
      let size = 0;
      let align = 1;
      let last = 1;
      for (const f of u.fields) {
        const own = layout(f.type);
        size = Math.ceil(size / own.align) * own.align + own.size;
        align = Math.max(align, own.align);
        last = own.size;
      }
      // An empty last field takes a byte, so that its address stays inside.
      if (size && !last) size++;
      return { size: Math.ceil(size / align) * align, align };
    }
    default:
      return { size: 8, align: 8 };
  }
}

export function hasPointers(t: Type): boolean {
  const u = under(t);
  if (u.kind === "basic") return u.group === "string";
  if (u.kind === "array") return u.length > 0 && hasPointers(u.element);
  return u.kind !== "struct" || u.fields.some((f) => hasPointers(f.type));
}

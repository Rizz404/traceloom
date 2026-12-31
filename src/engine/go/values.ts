import type { HeapItem, MachineScope } from "../machine";
import type { BindingKind } from "../trace";
import type { FunctionNode } from "./parse";
import {
  type Func,
  hasPointers,
  identical,
  type MapType,
  sizeOf,
  type Struct as StructType,
  type Type,
  typeText,
  under,
  type Var,
} from "./types";

/**
 * Whole numbers are bigint, floats are number, and a string holds one byte per character. nil is
 * null, whatever its type. Structs and arrays are containers that are copied when they are stored.
 */
export type Value = null | boolean | bigint | number | string | Struct | Arr | Slice | MapObj | Pointer | Fn | Box | Many;

export class Struct implements HeapItem {
  id = 0;
  self: Pointer | null = null;
  /** Pointers to single fields. */
  refs: Map<number, Pointer> | null = null;
  constructor(
    readonly type: Type,
    readonly items: Value[],
  ) {}
  get fields() {
    return (under(this.type) as StructType).fields;
  }
}

/** A Go array, or the memory behind slices. */
export class Arr implements HeapItem {
  id = 0;
  self: Pointer | null = null;
  refs: Map<number, Pointer> | null = null;
  /** The slices of it that the trace shows. */
  views: Map<string, View> | null = null;
  /** Arrays that are one and the same in some builds of the program. */
  twins: Twins | null = null;
  /** The place of its first element in what the twins share. */
  shift = 0;
  constructor(
    readonly items: Value[],
    readonly element: Type | null = null,
  ) {}
}

/**
 * Whether an append copies can depend on the compiler. The engine copies then, and notes who wrote
 * an element last: reading it from another twin gives a result that Go does not promise.
 */
export class Twins {
  last = new Map<number, { by: Arr; value: Value }>();
}

/** What the trace shows for a slice. */
export class View implements HeapItem {
  id = 0;
  /** How many variables and containers in the trace refer to it, or more. */
  holders = 0;
  constructor(public slice: Slice) {}
}

export class Slice {
  constructor(
    readonly array: Arr,
    readonly start: number,
    readonly length: number,
    readonly caps: Caps,
  ) {}
  /** Whether the capacity is the same wherever the compiler keeps the memory. */
  get isSure(): boolean {
    const [a, b, c] = this.caps;
    return a === b && b === c;
  }
}

/**
 * How much room append makes depends on where the compiler keeps the memory: always on the heap,
 * in a small buffer on the stack, or in such a buffer that moves to the heap later.
 */
export type Caps = readonly [heap: number, stack: number, moved: number];

export class MapObj implements HeapItem {
  id = 0;
  entries = new Map<Key, [Value, Value]>();
  constructor(readonly type: MapType) {}
}

/** What a map finds an entry by. */
export type Key = boolean | bigint | number | string | symbol | Pointer;

/**
 * There is one pointer object for each place, so equal pointers are the same object. `to` is the
 * struct or array it points at; a pointer to anything else reads and writes through `place`.
 */
export class Pointer implements HeapItem {
  id = 0;
  constructor(
    readonly to: Struct | Arr | null,
    readonly place: Place | null = null,
  ) {}
}

export interface Place {
  get(): Value;
  set(value: Value): void;
}

export class Fn implements HeapItem {
  id = 0;
  constructor(
    readonly name: string,
    readonly scope: Scope,
    /** A function literal, or a declared function that may still have to be loaded. */
    readonly code: FunctionNode | Func | null,
    readonly receiver?: Value,
    /** Replaces the code, for the function a range loop hands to an iterator. */
    readonly run?: (args: Value[]) => Value,
  ) {}
}

/** A value inside an interface, with the type it had. */
export class Box {
  constructor(
    readonly type: Type,
    readonly value: Value,
  ) {}
}

/** The results of a call that returns several values, or none. */
export class Many {
  constructor(readonly values: Value[]) {}
}

export const none = new Many([]);

export interface Binding {
  id: number;
  kind: BindingKind;
  value: Value;
  self?: Pointer;
}

export class Scope implements MachineScope {
  vars = new Map<Var, Binding>();
  captured = false;
  constructor(
    readonly id: number,
    readonly parent: Scope | null,
  ) {}
}

/** A panic on its way up through the calls. */
export class Panic {
  recovered = false;
  constructor(
    readonly value: Value,
    readonly at: { line: number; column: number } | undefined,
  ) {}
}

export const isContainer = (v: Value): v is Struct | Arr => v instanceof Struct || v instanceof Arr;

export function pointerTo(o: Struct | Arr): Pointer {
  return (o.self ??= new Pointer(o));
}

/** The value of a variable that was not given one. `size` is called with the size of every part. */
export function zero(type: Type, size: (length: number) => void): Value {
  const u = under(type);
  if (u.kind === "struct") {
    size(u.fields.length);
    return new Struct(
      type,
      u.fields.map((f) => zero(f.type, size)),
    );
  }
  if (u.kind === "array") {
    size(u.length);
    const { element, length } = u;
    const { kind } = under(element);
    const isPlain = kind !== "struct" && kind !== "array";
    const items = isPlain ? Array<Value>(length).fill(zero(element, size)) : Array.from({ length }, () => zero(element, size));
    return new Arr(items, element);
  }
  if (u.kind !== "basic") return null;
  return u.group === "int" ? 0n : u.group === "float" ? 0 : u.group === "string" ? "" : u.group === "bool" ? false : null;
}

export const exactly = (n: number): Caps => [n, n, n];

export const sliceOf = (items: Value[], element: Type, caps = exactly(items.length)): Slice =>
  new Slice(new Arr(items, element), 0, items.length, caps);

// ---------------------------------------------------------------- append

/** The sizes in which the Go runtime hands out memory. */
const sizes = [
  8, 16, 24, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208, 224, 240, 256, 288, 320, 352, 384, 416, 448, 480, 512,
  576, 640, 704, 768, 896, 1024, 1152, 1280, 1408, 1536, 1792, 2048, 2304, 2688, 3072, 3200, 3456, 4096, 4864, 5376, 6144,
  6528, 6784, 6912, 8192, 9472, 9728, 10240, 10880, 12288, 13568, 14336, 16384, 18432, 19072, 20480, 21760, 24576, 27264,
  28672, 32768,
];
const PAGE = 8192;
/** Bytes of a small buffer on the stack. */
const BUFFER = 32;

function roundUp(size: number, pointers: boolean): number {
  if (size > 32768 - 8) return Math.ceil(size / PAGE) * PAGE;
  // Larger blocks with pointers begin with a header.
  const header = pointers && size > 512 ? 8 : 0;
  return sizes.find((s) => s >= size + header)! - header;
}

/** How many elements fit in the memory that Go takes for `count` of them. */
export function room(count: number, element: Type): number {
  const size = sizeOf(element);
  return size ? Math.floor(roundUp(count * size, hasPointers(element)) / size) : count;
}

function grow(length: number, cap: number, element: Type): number {
  let next = cap;
  if (length > 2 * cap) next = length;
  else if (cap < 256) next = 2 * cap;
  else while (next < length) next += Math.floor((next + 768) / 4);
  return room(next, element);
}

/**
 * The capacities after an append. `listed` means that the new elements are written out one by one, and
 * `moves` that the compiler may move the memory of this variable to the heap later.
 */
export function grown(old: Slice | null, length: number, element: Type, listed: boolean, moves: boolean): Caps {
  const size = sizeOf(element);
  const buffer = listed && size ? Math.floor(BUFFER / size) : 0;
  const [heap, stack, moved] = old?.caps ?? exactly(0);
  const next = (cap: number) => (length <= cap ? cap : size ? grow(length, cap, element) : length);
  return [
    next(heap),
    !old?.length && length <= buffer && stack < length ? buffer : next(stack),
    moves && length > moved && length <= buffer ? room(length, element) : next(moved),
  ];
}

// -------------------------------------------------------------- equality

/** Thrown when values of a type that has no `==` meet inside interfaces. */
export class Incomparable {
  constructor(readonly type: Type) {}
}

export function equals(a: Value, b: Value, tick: () => void): boolean {
  tick();
  if (a instanceof Box && b instanceof Box) {
    if (!identical(a.type, b.type)) return false;
    const { kind } = under(a.type);
    if (kind === "slice" || kind === "map" || kind === "func") throw new Incomparable(a.type);
    return equals(a.value, b.value, tick);
  }
  if ((a instanceof Struct && b instanceof Struct) || (a instanceof Arr && b instanceof Arr))
    return a.items.every((v, i) => equals(v, b.items[i], tick));
  return a === b;
}

const serials = new WeakMap<object, number>();
let lastSerial = 0;
function serial(o: object): number {
  let n = serials.get(o);
  if (!n) serials.set(o, (n = ++lastSerial));
  return n;
}

/** Writes a value so that equal values, and only those, give the same text. */
export function identity(v: Value, tick: () => void): string {
  tick();
  if (v instanceof Box) {
    const { kind } = under(v.type);
    if (kind === "slice" || kind === "map" || kind === "func") throw new Incomparable(v.type);
    return `${v.type.kind === "named" ? v.type.serial : typeText(v.type, true)}:${identity(v.value, tick)}`;
  }
  if (isContainer(v)) return `{${v.items.map((x) => identity(x, tick)).join()}}`;
  if (typeof v === "string") return `${v.length}"${v}`;
  if (typeof v === "number") return Number.isNaN(v) ? `NaN${++lastSerial}` : `f${v + 0}`;
  return typeof v === "object" && v !== null ? `#${serial(v)}` : String(v);
}

export function keyOf(v: Value, tick: () => void): Key {
  if (typeof v === "number") return Number.isNaN(v) ? Symbol("NaN") : v;
  if (v === null) return "nil";
  return typeof v !== "object" || v instanceof Pointer ? v : identity(v, tick);
}

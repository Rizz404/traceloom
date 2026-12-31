import { unsupported } from "../errors";
import { exp, hypotenuse, logarithm, power } from "../python/numbers";
import { boxKind, defaultOf } from "./check";
import { formatText } from "./format";
import { lib } from "./library";
import { compareFloats, doubleBits, floatText, long, parseFloating, parseInteger, toInt, toLong } from "./numbers";
import { compileRegex, replacement, splitText } from "./regex";
import type { Runtime } from "./runtime";
import { collectorNatives, iterate, streamNatives } from "./streams";
import { HashTable, LinkedTable, ShuffledTable, SortedTable, SubTable } from "./tables";
import {
  ArrayType,
  CHAR,
  type ClassInfo,
  ClassType,
  type Constant,
  core,
  DOUBLE,
  erased,
  FLOAT,
  functionOf,
  INT,
  isReference,
  LONG,
  type MethodInfo,
  type Type,
  typeName,
} from "./types";
import {
  Arr,
  Box,
  Builder,
  ClassObj,
  Entry,
  type Exc,
  Fn,
  type Inst,
  IterObj,
  MapObj,
  MapView,
  Obj,
  Opt,
  RandomObj,
  Seq,
  SetObj,
  Str,
  type Table,
  type Value,
} from "./values";

export type NativeCode = (rt: Runtime, self: Value, args: Value[]) => Value;
export type Natives = Record<string, (rt: Runtime, self: never, args: never[]) => Value | void>;

// ------------------------------------------------------------------ helpers

export const run = (rt: Runtime, f: Value) => {
  if (!(f instanceof Fn)) return rt.fail("NullPointerException");
  return (...args: Value[]) => f.run(args);
};

export const func = (name: string, code: (args: Value[]) => Value): Fn => new Fn(lib(name), functionOf(lib(name))!, code, name);
const comparator = (code: (a: Value, b: Value) => number) => func("Comparator", ([a, b]) => code(a, b));

/** The characters of a String or StringBuilder. */
function chars(rt: Runtime, v: Value): string {
  if (v instanceof Str) return v.value;
  return v instanceof Builder ? v.text : rt.fail("NullPointerException");
}

const outside = (rt: Runtime, i: number, length: number, type = "IndexOutOfBoundsException"): never => rt.fail(type, `Index ${i} out of bounds for length ${length}`);
const STRING = "StringIndexOutOfBoundsException";

function range(rt: Runtime, from: number, to: number, length: number, type = STRING): void {
  if (from < 0 || from > to || to > length) rt.fail(type, `Range [${from}, ${to}) out of bounds for length ${length}`);
}

const list = (items: Value[], cls = "ArrayList") => new Seq(lib(cls), items);
export const opt = (value: Value | undefined, cls = "Optional") => new Opt(lib(cls), value);

/** A list or a table that must not change. */
const locked = <T extends Seq | SetObj | MapObj>(o: T): T => {
  if (o instanceof Seq) o.lock = "all";
  else o.isLocked = true;
  return o;
};
export const lockedList = (items: Value[]): Seq => locked(list(items));

function strictList(rt: Runtime, items: Value[]): Seq {
  const out = lockedList(noNulls(rt, items));
  out.isStrict = true;
  return out;
}

function noNulls(rt: Runtime, items: Value[]): Value[] {
  if (items.includes(null)) rt.fail("NullPointerException");
  return items;
}

// -------------------------------------------------------------- collections

const canChange = (rt: Runtime, o: Seq | SetObj | MapObj | MapView, resizes = true): void => {
  const isLocked = o instanceof Seq ? o.lock === "all" || (resizes && o.lock === "fixed") : o instanceof MapView ? o.map.isLocked : o.isLocked;
  if (isLocked) rt.fail("UnsupportedOperationException");
};

/** Checks an index the way the class of the list complains about it. */
function checkIndex(rt: Runtime, o: Seq, i: number): void {
  const { length } = rt.sync(o).items;
  if (i >= 0 && i < length) return;
  if (o.cls.name === "LinkedList") rt.fail("IndexOutOfBoundsException", `Index: ${i}, Size: ${length}`);
  if (o.cls.name === "Stack" || o.cls.name === "Vector") rt.fail("ArrayIndexOutOfBoundsException", i < 0 ? `Index ${i} out of bounds for length ${length}` : `Array index out of range: ${i}`);
  if (o.lock === "all" && length < 3) rt.fail("IndexOutOfBoundsException", `Index: ${i} Size: ${length}`);
  outside(rt, i, length, o.lock ? "ArrayIndexOutOfBoundsException" : undefined);
}

function getAt(rt: Runtime, o: Seq, i: number): Value {
  checkIndex(rt, o, i);
  if (o.cls.name === "LinkedList") rt.tick(Math.min(i, o.items.length - i) >> 2);
  return o.items[i];
}

function setAt(rt: Runtime, o: Seq, i: number, v: Value): Value {
  canChange(rt, o, false);
  checkIndex(rt, o, i);
  const old = o.items[i];
  o.items[i] = v;
  rt.replaced(o, i);
  return old;
}

function removeAt(rt: Runtime, o: Seq, i: number): Value {
  canChange(rt, o);
  checkIndex(rt, o, i);
  rt.tick((o.items.length - i) >> 4);
  if (i === o.items.length - 1) {
    const v = o.items.pop()!;
    rt.shortened(o);
    return v;
  }
  const [v] = o.items.splice(i, 1);
  if (!i) o.head++;
  rt.changed(o);
  return v;
}

const isHeap = (o: Seq) => o.cls.name === "PriorityQueue";

function siftUp(rt: Runtime, o: Seq, at: number, v: Value): void {
  while (at > 0) {
    const parent = (at - 1) >>> 1;
    if (rt.compare(o.comparator, v, o.items[parent]) >= 0) break;
    o.items[at] = o.items[parent];
    at = parent;
  }
  o.items[at] = v;
}

function siftDown(rt: Runtime, o: Seq, at: number, v: Value): void {
  const { items, comparator: c } = o;
  const half = items.length >>> 1;
  while (at < half) {
    let child = 2 * at + 1;
    if (child + 1 < items.length && rt.compare(c, items[child], items[child + 1]) > 0) child++;
    if (rt.compare(c, v, items[child]) <= 0) break;
    items[at] = items[child];
    at = child;
  }
  items[at] = v;
}

function heapify(rt: Runtime, o: Seq): void {
  for (let i = (o.items.length >>> 1) - 1; i >= 0; i--) siftDown(rt, o, i, o.items[i]);
}

function pollHeap(rt: Runtime, o: Seq): Value {
  const top = o.items[0];
  const last = o.items.pop()!;
  if (o.items.length) siftDown(rt, o, 0, last);
  rt.changed(o);
  return top;
}

function append(rt: Runtime, o: Seq, v: Value): void {
  canChange(rt, o);
  rt.sync(o);
  if (isHeap(o)) {
    if (v === null) rt.fail("NullPointerException");
    if (o.comparator === null && !rt.classOf(v)?.extends(core.Comparable)) rt.failCast(v, new ClassType(core.Comparable));
    o.items.push(v);
    siftUp(rt, o, o.items.length - 1, v);
    if (o.items.at(-1) !== v) return rt.changed(o);
  } else {
    if (v === null && o.cls.name === "ArrayDeque") rt.fail("NullPointerException");
    o.items.push(v);
  }
  rt.appended(o);
}

function insertAt(rt: Runtime, o: Seq, i: number, items: Value[]): void {
  canChange(rt, o);
  const { length } = rt.sync(o).items;
  const isVector = o.cls.name === "Stack" || o.cls.name === "Vector";
  if (i < 0 || i > length) rt.fail(isVector ? "ArrayIndexOutOfBoundsException" : "IndexOutOfBoundsException", isVector ? `${i} > ${length}` : `Index: ${i}, Size: ${length}`);
  rt.checkSize(length + items.length);
  rt.tick((length - i + items.length) >> 4);
  o.items.splice(i, 0, ...items);
  if (!i) o.head -= items.length;
  rt.changed(o);
}

function addKey(rt: Runtime, o: SetObj, key: Value): boolean {
  canChange(rt, o);
  if (o.table.find(rt, key)) return false;
  o.table.add(rt, key, null);
  return true;
}

function add(rt: Runtime, o: Value, v: Value): boolean {
  if (o instanceof Seq) {
    append(rt, o, v);
    return true;
  }
  if (!(o instanceof SetObj)) return rt.fail("UnsupportedOperationException");
  const isNew = addKey(rt, o, v);
  if (isNew) rt.tableChanged(o);
  return isNew;
}

function addAll(rt: Runtime, o: Value, source: Value): boolean {
  if (o instanceof SetObj) {
    const before = o.table.size;
    pour(rt, source, o.table, () => [...rt.itemsOf(source)], (items) => {
      for (const v of items) addKey(rt, o, v);
    });
    if (o.table.size !== before) rt.tableChanged(o);
    return o.table.size !== before;
  }
  const items = [...rt.itemsOf(source)];
  if (o instanceof Seq) {
    if (isHeap(o)) for (const v of items) append(rt, o, v);
    else {
      if (o.cls.name === "ArrayDeque") noNulls(rt, items);
      insertAt(rt, o, rt.sync(o).items.length, items);
    }
    return items.length > 0;
  }
  return rt.fail("UnsupportedOperationException");
}

function indexOf(rt: Runtime, o: Value, v: Value): number {
  if (v === null && o instanceof Seq && o.isStrict) rt.fail("NullPointerException");
  if (v === null && o instanceof SetObj) return o.table.find(rt, v) ? 0 : -1;
  const items = rt.quietItems(o);
  return items.findIndex((i) => (v === null ? i === null : rt.equals(v, i)));
}

function lastIndexOf(rt: Runtime, o: Value, v: Value): number {
  const items = rt.quietItems(o);
  return items.findLastIndex((i) => (v === null ? i === null : rt.equals(v, i)));
}

function removeValue(rt: Runtime, o: Value, v: Value): boolean {
  if (o instanceof Seq) {
    canChange(rt, o);
    const at = indexOf(rt, o, v);
    if (at < 0) return false;
    if (!isHeap(o)) {
      removeAt(rt, o, at);
      return true;
    }
    const last = o.items.pop()!;
    if (at < o.items.length) {
      siftDown(rt, o, at, last);
      if (o.items[at] === last) siftUp(rt, o, at, last);
    }
    rt.changed(o);
    return true;
  }
  const from = o as SetObj | MapView;
  canChange(rt, from);
  if (from instanceof SetObj || from.kind === "keys") {
    const holder = from instanceof SetObj ? from : from.map;
    const isGone = holder.table.remove(rt, v) !== null;
    if (isGone) rt.tableChanged(holder);
    return isGone;
  }
  const found = from.map.table.entries().find((e) => (from.kind === "values" ? rt.equals(v, e.value) || e.value === v : rt.equals(v, e)));
  if (!found) return false;
  from.map.table.remove(rt, found.key);
  rt.tableChanged(from.map);
  return true;
}

/** Removes what the test finds. */
function removeWhere(rt: Runtime, o: Value, test: (v: Value) => boolean): boolean {
  if (o instanceof Seq) {
    canChange(rt, o);
    const kept = [...rt.sync(o).items].filter((v) => !test(v));
    if (kept.length === o.items.length) return false;
    o.items.splice(0, o.items.length, ...kept);
    if (isHeap(o)) heapify(rt, o);
    rt.changed(o);
    return true;
  }
  const from = o as SetObj | MapView;
  canChange(rt, from);
  const holder = from instanceof SetObj ? from : from.map;
  const entries = [...holder.table.entries()];
  const gone = entries.filter((e) => test(from instanceof SetObj || from.kind === "keys" ? e.key : from.kind === "values" ? e.value : e));
  for (const e of gone) holder.table.remove(rt, e.key);
  if (gone.length) rt.tableChanged(holder);
  return gone.length > 0;
}

function clear(rt: Runtime, o: Value): void {
  if (o instanceof Seq) {
    canChange(rt, o);
    o.items.length = 0;
    rt.changed(o);
    return;
  }
  const from = o as SetObj | MapObj | MapView;
  canChange(rt, from);
  const holder = from instanceof MapView ? from.map : from;
  holder.table.clear();
  rt.tableChanged(holder);
}

const first = (rt: Runtime, o: Seq): Value | undefined => rt.sync(o).items[0];
const last = (rt: Runtime, o: Seq): Value | undefined => rt.sync(o).items.at(-1);
const orMissing = (rt: Runtime, v: Value | undefined): Value => (v === undefined ? rt.fail("NoSuchElementException") : v);

function takeFirst(rt: Runtime, o: Seq): Value | undefined {
  if (first(rt, o) === undefined) {
    canChange(rt, o);
    return undefined;
  }
  return isHeap(o) ? pollHeap(rt, o) : removeAt(rt, o, 0);
}

const takeLast = (rt: Runtime, o: Seq): Value | undefined => (last(rt, o) === undefined ? undefined : removeAt(rt, o, o.items.length - 1));
const prepend = (rt: Runtime, o: Seq, v: Value): void => {
  if (v === null && o.cls.name === "ArrayDeque") rt.fail("NullPointerException");
  insertAt(rt, o, 0, [v]);
};

const iterator = (rt: Runtime, o: Value): IterObj => {
  const walk = rt.walk(o);
  return new IterObj(walk.hasNext, walk.next, walk.remove);
};

const extreme = (rt: Runtime, o: Value, c: Value, sign: number): Value => {
  const items = rt.itemsOf(o);
  if (!items.length) rt.fail("NoSuchElementException");
  return items.reduce((a, b) => (rt.compare(c, b, a) * sign > 0 ? b : a));
};

const makeSet = (cls: string, table: Table) => new SetObj(lib(cls), table);
const makeMap = (cls: string, table: Table) => new MapObj(lib(cls), table);

export function hashSet(rt: Runtime, items: Value[]): SetObj {
  const out = makeSet("HashSet", new HashTable());
  for (const v of items) addKey(rt, out, v);
  return out;
}

export function putAll(rt: Runtime, to: MapObj, entries: Entry[]): void {
  for (const e of entries) put(rt, to, e.key, e.value);
}

function capacity(rt: Runtime, n: number): number {
  return n < 0 ? rt.fail("IllegalArgumentException", `Illegal initial capacity: ${n}`) : Math.min(n, 1 << 16);
}

/** Reads a source whose order may be up to chance, and checks whether `to` still shows that order. */
function pour<T>(rt: Runtime, from: Value, to: Table, read: () => T, put: (all: T) => void): void {
  const source = from instanceof SetObj || from instanceof MapObj ? from.table : from instanceof MapView ? from.map.table : null;
  const isPlain = to instanceof SortedTable || (to instanceof HashTable && !(to instanceof LinkedTable));
  if (!source?.isLoose || !isPlain) return put(read());
  put(rt.settling(read));
  if (to instanceof HashTable) to.arrivedLoosely();
}

/** What a new list copies from another collection. */
const copied = (rt: Runtime, c: Value) => [...rt.itemsOf(c)];

const setFrom = (rt: Runtime, cls: string, table: Table, c: Value): SetObj => {
  const out = makeSet(cls, table);
  pour(rt, c, table, () => rt.itemsOf(c), (items) => {
    for (const v of items) addKey(rt, out, v);
  });
  return out;
};

const sizedList =
  (cls: string) =>
  (rt: Runtime, _: never, [n]: number[]): Value =>
    n < 0 ? rt.fail("IllegalArgumentException", `Illegal Capacity: ${n}`) : list([], cls);

const sortedOf = (c: Value): Value => (c instanceof SetObj || c instanceof MapObj ? ((c.table as SortedTable).comparator ?? null) : null);

const collectionNatives: Natives = {
  "Iterable.iterator": (rt, o) => iterator(rt, o),
  "Iterable.forEach": (rt, o, [f]) => {
    const call = run(rt, f);
    const walk = rt.walk(o);
    while (walk.hasNext()) call(walk.next());
  },
  "Iterator.hasNext": (_, o: IterObj) => o.hasNext(),
  "Iterator.next": (_, o: IterObj) => o.next(),
  "Iterator.remove": (rt, o: IterObj) => (o instanceof IterObj && o.remove ? o.remove() : rt.fail("UnsupportedOperationException", "remove")),
  "Iterator.forEachRemaining": (rt, o, [f]) => {
    const call = run(rt, f);
    const walk = rt.walk(o);
    while (walk.hasNext()) call(walk.next());
  },
  "Collection.size": (rt, o) => rt.quietItems(o).length,
  "Collection.isEmpty": (rt, o) => !rt.quietItems(o).length,
  "Collection.contains": (rt, o, [v]) => (v === null ? indexOf(rt, o, v) >= 0 : rt.contains(o, v)),
  "Collection.add": (rt, o, [v]) => add(rt, o, v),
  "Collection.remove": (rt, o, [v]) => removeValue(rt, o, v),
  "Collection.clear": clear,
  "Collection.addAll": (rt, o, [c]) => addAll(rt, o, c),
  "Collection.containsAll": (rt, o, [c]) => rt.quietItems(c).every((v) => rt.contains(o, v)),
  "Collection.removeAll": (rt, o, [c]) => removeWhere(rt, o, (v) => rt.contains(c, v)),
  "Collection.retainAll": (rt, o, [c]) => removeWhere(rt, o, (v) => !rt.contains(c, v)),
  "Collection.removeIf": (rt, o, [f]) => {
    const test = run(rt, f);
    return removeWhere(rt, o, (v) => test(v) as boolean);
  },
  "Collection.toArray()": (rt, o) => new Arr(new ClassType(core.Object), copied(rt, o)),
  "Collection.toArray(Object[])": (rt, o, [a]: Arr[]) => {
    const items = copied(rt, o);
    if (items.length > a.items.length) return new Arr(a.of, items);
    items.forEach((v, i) => (a.items[i] = v));
    if (items.length < a.items.length) a.items[items.length] = null;
    arrayChanged(rt, a);
    return a;
  },
  "Collection.toArray(IntFunction)": (rt, o, [f]) => new Arr((run(rt, f)(0) as Arr).of, copied(rt, o)),
  "Collection.stream": (rt, o) => iterate(rt, "Stream", () => rt.itemsOf(o)),

  "List.get": (rt, o, [i]) => getAt(rt, o, i),
  "List.set": (rt, o, [i, v]) => setAt(rt, o, i, v),
  "List.add(int,Object)": (rt, o, [i, v]) => insertAt(rt, o, i, [v]),
  "List.remove(int)": (rt, o, [i]) => removeAt(rt, o, i),
  "List.indexOf": (rt, o, [v]) => indexOf(rt, o, v),
  "List.lastIndexOf": (rt, o, [v]) => lastIndexOf(rt, o, v),
  "List.addAll": (rt, o, [i, c]) => {
    const items = copied(rt, c);
    insertAt(rt, o, i, items);
    return items.length > 0;
  },
  "List.subList": (rt, o: Seq, [from, to]: number[]) => {
    const { length } = rt.sync(o).items;
    if (from < 0) rt.fail("IndexOutOfBoundsException", `fromIndex = ${from}`);
    if (to > length) rt.fail("IndexOutOfBoundsException", `toIndex = ${to}`);
    if (from > to) rt.fail("IllegalArgumentException", `fromIndex(${from}) > toIndex(${to})`);
    const out = list(o.items.slice(from, to));
    out.lock = o.lock;
    out.origin = { list: o, from, size: to - from, changes: o.changes };
    return out;
  },
  "List.sort": (rt, o: Seq, [c]) => {
    canChange(rt, o, false);
    const items = rt.sorted(rt.sync(o).items, c);
    o.items.splice(0, items.length, ...items);
    o.changes++;
    rt.changed(o, false);
  },
  "List.replaceAll": (rt, o: Seq, [f]) => {
    canChange(rt, o, false);
    const call = run(rt, f);
    rt.sync(o).items.forEach((v, i) => (o.items[i] = call(v)));
    rt.changed(o, false);
  },
  "List.getFirst": (rt, o) => orMissing(rt, first(rt, o)),
  "List.getLast": (rt, o) => orMissing(rt, last(rt, o)),
  "List.removeFirst": (rt, o) => orMissing(rt, takeFirst(rt, o)),
  "List.removeLast": (rt, o) => orMissing(rt, takeLast(rt, o)),
  "List.addFirst": prependArgs,
  "List.addLast": (rt, o, [v]) => append(rt, o, v),
  // shortcut: a copy instead of a view, make it a view when a lesson writes to a reversed list.
  "List.reversed": (rt, o) => lockedList(copied(rt, o).reverse()),
  "List.of": (rt, _, [a]: Arr[]) => strictList(rt, [...a.items]),
  "List.copyOf": (rt, _, [c]) => strictList(rt, copied(rt, c)),

  "Queue.offer": (rt, o, [v]) => add(rt, o, v),
  "Queue.poll": (rt, o) => takeFirst(rt, o) ?? null,
  "Queue.peek": (rt, o) => first(rt, o) ?? null,
  "Queue.remove": (rt, o) => orMissing(rt, takeFirst(rt, o)),
  "Queue.element": (rt, o) => orMissing(rt, first(rt, o)),
  "Deque.addFirst": prependArgs,
  "Deque.addLast": (rt, o, [v]) => append(rt, o, v),
  "Deque.offerFirst": (rt, o, args) => {
    prependArgs(rt, o, args);
    return true;
  },
  "Deque.offerLast": (rt, o, [v]) => add(rt, o, v),
  "Deque.removeFirst": (rt, o) => orMissing(rt, takeFirst(rt, o)),
  "Deque.removeLast": (rt, o) => orMissing(rt, takeLast(rt, o)),
  "Deque.pollFirst": (rt, o) => takeFirst(rt, o) ?? null,
  "Deque.pollLast": (rt, o) => takeLast(rt, o) ?? null,
  "Deque.getFirst": (rt, o) => orMissing(rt, first(rt, o)),
  "Deque.getLast": (rt, o) => orMissing(rt, last(rt, o)),
  "Deque.peekFirst": (rt, o) => first(rt, o) ?? null,
  "Deque.peekLast": (rt, o) => last(rt, o) ?? null,
  "Deque.push": prependArgs,
  "Deque.pop": (rt, o) => orMissing(rt, takeFirst(rt, o)),
  "Deque.descendingIterator": (rt, o) => iterator(rt, list(copied(rt, o).reverse())),
  "Deque.removeFirstOccurrence": (rt, o, [v]) => removeValue(rt, o, v),
  "Deque.removeLastOccurrence": (rt, o, [v]) => {
    const at = lastIndexOf(rt, o, v);
    if (at >= 0) removeAt(rt, o, at);
    return at >= 0;
  },
  "Vector.elementAt": (rt, o, [i]) => getAt(rt, o, i),
  "Vector.firstElement": (rt, o) => orMissing(rt, first(rt, o)),
  "Vector.lastElement": (rt, o) => orMissing(rt, last(rt, o)),
  "Vector.addElement": (rt, o, [v]) => append(rt, o, v),
  "Stack.push": (rt, o, [v]) => {
    append(rt, o, v);
    return v;
  },
  "Stack.pop": (rt, o) => takeLast(rt, o) ?? emptyStack(rt, o),
  "Stack.peek": (rt, o) => last(rt, o) ?? emptyStack(rt, o),
  "Stack.empty": (_, o: Seq) => !o.items.length,
  "Stack.search": (rt, o: Seq, [v]) => {
    const at = lastIndexOf(rt, o, v);
    return at < 0 ? -1 : o.items.length - at;
  },
  "ArrayList.ensureCapacity": () => {},
  "ArrayList.trimToSize": () => {},
  "PriorityQueue.comparator": (_, o: Seq) => o.comparator,

  ...Object.fromEntries(
    ["ArrayList", "LinkedList", "Vector", "Stack", "ArrayDeque"].flatMap((cls) => [
      [`new ${cls}()`, () => list([], cls)],
      [`new ${cls}(int)`, cls === "ArrayDeque" ? () => list([], cls) : sizedList(cls)],
      [`new ${cls}(Collection)`, (rt: Runtime, _: never, [c]: Value[]) => list(cls === "ArrayDeque" ? noNulls(rt, copied(rt, c)) : copied(rt, c), cls)],
    ]),
  ),
  "new PriorityQueue()": () => list([], "PriorityQueue"),
  "new PriorityQueue(int)": (rt, _, [n]) => (n < 1 ? rt.fail("IllegalArgumentException") : list([], "PriorityQueue")),
  "new PriorityQueue(Comparator)": (_, __, [c]) => ordered(c),
  "new PriorityQueue(int,Comparator)": (rt, _, [n, c]) => (n < 1 ? rt.fail("IllegalArgumentException") : ordered(c)),
  "new PriorityQueue(Collection)": (rt, _, [c]: Value[]) => {
    const isSorted = c instanceof SetObj && c.table instanceof SortedTable;
    const out = ordered(c instanceof Seq && isHeap(c) ? c.comparator : isSorted ? sortedOf(c) : null);
    out.items.push(...noNulls(rt, copied(rt, c)));
    if (!isSorted && !(c instanceof Seq && isHeap(c))) heapify(rt, out);
    return out;
  },

  "Set.of": (rt, _, [a]: Arr[]) => {
    const out = makeSet("HashSet", new ShuffledTable());
    for (const v of noNulls(rt, a.items)) if (!addKey(rt, out, v)) rt.fail("IllegalArgumentException", `duplicate element: ${rt.toText(v)}`);
    return locked(out);
  },
  "Set.copyOf": (rt, _, [c]) => locked(setFrom(rt, "HashSet", new ShuffledTable(), c)),
  "new HashSet()": () => makeSet("HashSet", new HashTable()),
  "new HashSet(int)": (rt, _, [n]) => makeSet("HashSet", new HashTable(capacity(rt, n))),
  "new HashSet(int,float)": (rt, _, [n]) => makeSet("HashSet", new HashTable(capacity(rt, n))),
  "new HashSet(Collection)": (rt, _, [c]) => setFrom(rt, "HashSet", new HashTable(Math.ceil(Math.max(rt.quietItems(c).length, 12) / 0.75)), c),
  "new LinkedHashSet()": () => makeSet("LinkedHashSet", new LinkedTable()),
  "new LinkedHashSet(int)": (rt, _, [n]) => makeSet("LinkedHashSet", new LinkedTable(capacity(rt, n))),
  "new LinkedHashSet(Collection)": (rt, _, [c]) => setFrom(rt, "LinkedHashSet", new LinkedTable(), c),
  "new TreeSet()": () => makeSet("TreeSet", new SortedTable(null)),
  "new TreeSet(Comparator)": (_, __, [c]) => makeSet("TreeSet", new SortedTable(c)),
  "new TreeSet(Collection)": (rt, _, [c]) => setFrom(rt, "TreeSet", new SortedTable(sortedOf(c)), c),
  "SortedSet.first": (rt, o) => orMissing(rt, end(o, 0)?.key),
  "SortedSet.last": (rt, o) => orMissing(rt, end(o, -1)?.key),
  "SortedSet.comparator": (_, o) => sortedOf(o),
  "SortedSet.headSet": (rt, o, [to]) => part(rt, o, {}, { key: to, isIn: false }),
  "SortedSet.tailSet": (rt, o, [from]) => part(rt, o, { key: from, isIn: true }, {}),
  "SortedSet.subSet": (rt, o, [from, to]) => part(rt, o, { key: from, isIn: true }, { key: to, isIn: false }),
  "NavigableSet.headSet": (rt, o, [to, isIn]) => part(rt, o, {}, { key: to, isIn }),
  "NavigableSet.tailSet": (rt, o, [from, isIn]) => part(rt, o, { key: from, isIn }, {}),
  "NavigableSet.subSet": (rt, o, [from, a, to, b]) => part(rt, o, { key: from, isIn: a }, { key: to, isIn: b }),
  "NavigableSet.descendingSet": (rt, o) => part(rt, o, {}, {}, true),
  "NavigableSet.descendingIterator": (rt, o) => iterator(rt, part(rt, o, {}, {}, true)),
  "NavigableSet.floor": (rt, o, [k]) => near(rt, o, k, "floor")?.key ?? null,
  "NavigableSet.ceiling": (rt, o, [k]) => near(rt, o, k, "ceiling")?.key ?? null,
  "NavigableSet.lower": (rt, o, [k]) => near(rt, o, k, "lower")?.key ?? null,
  "NavigableSet.higher": (rt, o, [k]) => near(rt, o, k, "higher")?.key ?? null,
  "NavigableSet.pollFirst": (rt, o) => pollEnd(rt, o, 0)?.key ?? null,
  "NavigableSet.pollLast": (rt, o) => pollEnd(rt, o, -1)?.key ?? null,
};

function prependArgs(rt: Runtime, o: Value, [v]: Value[]): void {
  prepend(rt, o as Seq, v);
}

function emptyStack(rt: Runtime, o: Seq): Value {
  return o.items.length ? null : rt.fail("EmptyStackException");
}

function ordered(c: Value): Seq {
  const out = list([], "PriorityQueue");
  out.comparator = c;
  return out;
}

// --------------------------------------------------------------------- maps

type Bound = { key?: Value; isIn?: boolean };

/** `headMap`, `tailSet` and the like: a window of the same table. */
function part<T extends SetObj | MapObj>(rt: Runtime, o: T, low: Bound, high: Bound, isReversed = false): T {
  const table = new SubTable(rt, o.table as SortedTable, low, high, isReversed);
  const out = (o instanceof SetObj ? new SetObj(o.cls, table) : new MapObj(o.cls, table)) as T;
  out.family = o.family;
  o.family.push(out);
  return out;
}

const end = (o: SetObj | MapObj, at: 0 | -1): Entry | undefined => o.table.entries().at(at);

function pollEnd(rt: Runtime, o: SetObj | MapObj, at: 0 | -1): Entry | undefined {
  const found = end(o, at);
  if (!found) return undefined;
  o.table.remove(rt, found.key);
  rt.tableChanged(o);
  return found;
}

function near(rt: Runtime, o: SetObj | MapObj, key: Value, kind: "floor" | "ceiling" | "lower" | "higher"): Entry | undefined {
  const table = o.table as SortedTable;
  const entries = table.entries();
  if (!entries.length) return undefined;
  const { at, isFound } = table.search(rt, key);
  if (isFound && (kind === "floor" || kind === "ceiling")) return entries[at];
  if (kind === "floor" || kind === "lower") return entries[at - 1];
  return entries[isFound ? at + 1 : at];
}

/** An entry that no longer belongs to its map. */
const fixed = (e: Entry | undefined): Value => {
  if (!e) return null;
  const out = new Entry(e.key, e.value);
  out.isFixed = true;
  return out;
};

function lookup(rt: Runtime, o: MapObj, key: Value): Entry | null {
  const found = o.table.find(rt, key);
  if (found && o.table instanceof LinkedTable) o.table.used(found);
  return found;
}

function put(rt: Runtime, o: MapObj, key: Value, value: Value, isLate = false): Value {
  canChange(rt, o);
  const found = lookup(rt, o, key);
  if (!found) {
    const entry = o.table.add(rt, key, value, isLate);
    rt.tableChanged(o, rt.isLinked(o.table) ? entry : undefined);
    return null;
  }
  const old = found.value;
  found.value = value;
  rt.tableChanged(o, found);
  return old;
}

function drop(rt: Runtime, o: MapObj, key: Value): Value {
  canChange(rt, o);
  const gone = o.table.remove(rt, key);
  if (!gone) return null;
  rt.tableChanged(o);
  return gone.value;
}

/** Runs the function of a compute method, which must not change the map itself. */
function computed(rt: Runtime, o: MapObj, compute: () => Value): Value {
  const { changes } = o.table;
  const v = compute();
  if (o.table.changes !== changes) rt.fail("ConcurrentModificationException");
  return v;
}

function store(rt: Runtime, o: MapObj, key: Value, v: Value): Value {
  if (v === null) drop(rt, o, key);
  else put(rt, o, key, v, true);
  return v;
}

const view =
  (kind: MapView["kind"]): Natives[string] =>
  (_, o: MapObj) => {
    const known = o.family.find((v) => v instanceof MapView && v.kind === kind && v.map === o);
    if (known) return known;
    const made = new MapView(o, kind, lib(kind === "values" ? "Collection" : "Set"));
    o.family.push(made);
    return made;
  };

function copyMap(rt: Runtime, cls: string, table: Table, m: Value): MapObj {
  if (!(m instanceof MapObj)) return rt.fail("NullPointerException");
  const out = makeMap(cls, table);
  if (table instanceof HashTable) table.reserve(m.table.size);
  pour(rt, m, table, () => rt.entriesOf(m.table), (entries) => putAll(rt, out, entries));
  return out;
}

function mapOf(rt: Runtime, pairs: Value[]): MapObj {
  const out = makeMap("HashMap", new ShuffledTable());
  noNulls(rt, pairs);
  for (let i = 0; i < pairs.length; i += 2) {
    if (out.table.find(rt, pairs[i])) rt.fail("IllegalArgumentException", `duplicate key: ${rt.toText(pairs[i])}`);
    out.table.add(rt, pairs[i], pairs[i + 1]);
  }
  return locked(out);
}

const byEntry = (pick: "key" | "value"): Natives[string] => (rt, _, [c]) => comparator((a, b) => rt.compare(c ?? null, (a as Entry)[pick], (b as Entry)[pick]));

const mapNatives: Natives = {
  "Map.size": (_, o: MapObj) => o.table.size,
  "Map.isEmpty": (_, o: MapObj) => !o.table.size,
  "Map.get": (rt, o, [k]) => lookup(rt, o, k)?.value ?? null,
  "Map.getOrDefault": (rt, o, [k, v]) => {
    const found = lookup(rt, o, k);
    return found ? found.value : v;
  },
  "Map.put": (rt, o, [k, v]) => put(rt, o, k, v),
  "Map.putIfAbsent": (rt, o, [k, v]) => {
    canChange(rt, o);
    const found = lookup(rt, o, k);
    if (found && found.value !== null) return found.value;
    put(rt, o, k, v);
    return null;
  },
  "Map.putAll": (rt, o: MapObj, [m]: MapObj[]) => {
    canChange(rt, o);
    if (o.table instanceof HashTable) o.table.reserve(m.table.size);
    pour(rt, m, o.table, () => [...rt.entriesOf(m.table)], (entries) => putAll(rt, o, entries));
  },
  "Map.remove(Object)": (rt, o, [k]) => drop(rt, o, k),
  "Map.remove(Object,Object)": (rt, o: MapObj, [k, v]) => {
    const found = o.table.find(rt, k);
    if (!found || !(found.value === v || rt.equals(v, found.value))) return false;
    drop(rt, o, k);
    return true;
  },
  "Map.replace(Object,Object)": (rt, o: MapObj, [k, v]) => (o.table.find(rt, k) ? put(rt, o, k, v) : null),
  "Map.replace(Object,Object,Object)": (rt, o: MapObj, [k, a, b]) => {
    const found = o.table.find(rt, k);
    if (!found || !rt.equals(found.value, a)) return false;
    put(rt, o, k, b);
    return true;
  },
  "Map.containsKey": (rt, o: MapObj, [k]) => o.table.find(rt, k) !== null,
  "Map.containsValue": (rt, o: MapObj, [v]) => o.table.entries().some((e) => e.value === v || (v !== null && rt.equals(v, e.value))),
  "Map.clear": clear,
  "Map.keySet": view("keys"),
  "Map.values": view("values"),
  "Map.entrySet": view("entries"),
  "Map.computeIfAbsent": (rt, o: MapObj, [k, f]) => {
    canChange(rt, o);
    const found = lookup(rt, o, k);
    if (found && found.value !== null) return found.value;
    const v = computed(rt, o, () => run(rt, f)(k));
    if (v !== null) put(rt, o, k, v, true);
    return v;
  },
  "Map.computeIfPresent": (rt, o: MapObj, [k, f]) => {
    canChange(rt, o);
    const found = o.table.find(rt, k);
    if (!found || found.value === null) return null;
    return store(rt, o, k, computed(rt, o, () => run(rt, f)(k, found.value)));
  },
  "Map.compute": (rt, o: MapObj, [k, f]) => {
    canChange(rt, o);
    const old = o.table.find(rt, k)?.value ?? null;
    return store(rt, o, k, computed(rt, o, () => run(rt, f)(k, old)));
  },
  "Map.merge": (rt, o: MapObj, [k, v, f]) => {
    canChange(rt, o);
    if (v === null) rt.fail("NullPointerException");
    const old = o.table.find(rt, k)?.value ?? null;
    return store(rt, o, k, old === null ? v : computed(rt, o, () => run(rt, f)(old, v)));
  },
  "Map.forEach": (rt, o: MapObj, [f]) => {
    const call = run(rt, f);
    const { changes } = o.table;
    const check = () => {
      if (o.table.changes !== changes) rt.fail("ConcurrentModificationException");
    };
    for (const e of [...rt.entriesOf(o.table)]) {
      call(e.key, e.value);
      if (o.table instanceof SortedTable) check();
    }
    // A HashMap only looks after its loop.
    check();
  },
  "Map.replaceAll": (rt, o: MapObj, [f]) => {
    canChange(rt, o);
    const call = run(rt, f);
    for (const e of rt.entriesOf(o.table)) e.value = call(e.key, e.value);
    rt.tableChanged(o);
  },
  "Map.of": (rt, _, args) => mapOf(rt, args),
  "Map.entry": (rt, _, [k, v]) => {
    noNulls(rt, [k, v]);
    return fixed(new Entry(k, v));
  },
  "Map.ofEntries": (rt, _, [a]: Arr[]) => mapOf(rt, a.items.flatMap((e) => [(e as Entry).key, (e as Entry).value])),
  "Map.copyOf": (rt, _, [m]) => locked(copyMap(rt, "HashMap", new ShuffledTable(), m)),
  "Entry.getKey": (_, e: Entry) => e.key,
  "Entry.getValue": (_, e: Entry) => e.value,
  "Entry.setValue": (rt, e: Entry, [v]) => {
    if (e.isFixed) rt.fail("UnsupportedOperationException");
    const old = e.value;
    e.value = v;
    rt.mutated(e);
    if (e.owner) rt.tableChanged(e.owner, e);
    return old;
  },
  "Entry.comparingByKey": byEntry("key"),
  "Entry.comparingByValue": byEntry("value"),
  "new HashMap()": () => makeMap("HashMap", new HashTable()),
  "new HashMap(int)": (rt, _, [n]) => makeMap("HashMap", new HashTable(capacity(rt, n))),
  "new HashMap(int,float)": (rt, _, [n]) => makeMap("HashMap", new HashTable(capacity(rt, n))),
  "new HashMap(Map)": (rt, _, [m]) => copyMap(rt, "HashMap", new HashTable(), m),
  "new LinkedHashMap()": () => makeMap("LinkedHashMap", new LinkedTable()),
  "new LinkedHashMap(int)": (rt, _, [n]) => makeMap("LinkedHashMap", new LinkedTable(capacity(rt, n))),
  "new LinkedHashMap(int,float)": (rt, _, [n]) => makeMap("LinkedHashMap", new LinkedTable(capacity(rt, n))),
  "new LinkedHashMap(int,float,boolean)": (rt, _, [n, __, byAccess]) => makeMap("LinkedHashMap", new LinkedTable(capacity(rt, n), byAccess)),
  "new LinkedHashMap(Map)": (rt, _, [m]) => copyMap(rt, "LinkedHashMap", new LinkedTable(), m),
  "new TreeMap()": () => makeMap("TreeMap", new SortedTable(null)),
  "new TreeMap(Comparator)": (_, __, [c]) => makeMap("TreeMap", new SortedTable(c)),
  "new TreeMap(Map)": (rt, _, [m]) => copyMap(rt, "TreeMap", new SortedTable(sortedOf(m)), m),
  "SortedMap.firstKey": (rt, o) => orMissing(rt, end(o, 0)?.key),
  "SortedMap.lastKey": (rt, o) => orMissing(rt, end(o, -1)?.key),
  "SortedMap.comparator": (_, o) => sortedOf(o),
  "SortedMap.headMap": (rt, o, [to]) => part(rt, o, {}, { key: to, isIn: false }),
  "SortedMap.tailMap": (rt, o, [from]) => part(rt, o, { key: from, isIn: true }, {}),
  "SortedMap.subMap": (rt, o, [from, to]) => part(rt, o, { key: from, isIn: true }, { key: to, isIn: false }),
  "NavigableMap.headMap": (rt, o, [to, isIn]) => part(rt, o, {}, { key: to, isIn }),
  "NavigableMap.tailMap": (rt, o, [from, isIn]) => part(rt, o, { key: from, isIn }, {}),
  "NavigableMap.descendingMap": (rt, o) => part(rt, o, {}, {}, true),
  "NavigableMap.navigableKeySet": (_, o: MapObj) => new SetObj(lib("TreeSet"), o.table),
  "NavigableMap.descendingKeySet": (rt, o) => new SetObj(lib("TreeSet"), part(rt, o as MapObj, {}, {}, true).table),
  "NavigableMap.firstEntry": (_, o) => fixed(end(o, 0)),
  "NavigableMap.lastEntry": (_, o) => fixed(end(o, -1)),
  "NavigableMap.pollFirstEntry": (rt, o) => fixed(pollEnd(rt, o, 0)),
  "NavigableMap.pollLastEntry": (rt, o) => fixed(pollEnd(rt, o, -1)),
  ...Object.fromEntries(
    (["floor", "ceiling", "lower", "higher"] as const).flatMap((kind) => [
      [`NavigableMap.${kind}Key`, (rt: Runtime, o: MapObj, [k]: Value[]) => near(rt, o, k, kind)?.key ?? null],
      [`NavigableMap.${kind}Entry`, (rt: Runtime, o: MapObj, [k]: Value[]) => fixed(near(rt, o, k, kind))],
    ]),
  ),
};

// -------------------------------------------------------------------- texts

const blank = /^[\s\x1c-\x1f]*$/;
const compareInCase = (s: string) => s.toUpperCase().toLowerCase();

function repeat(rt: Runtime, s: string, n: number): Str {
  if (n < 0) rt.fail("IllegalArgumentException", `count is negative: ${n}`);
  rt.checkText(s.length * n);
  return rt.str(s.repeat(n));
}

const joined = (rt: Runtime, by: Value, parts: Value[]): Str => {
  let out = "";
  const separator = chars(rt, by);
  parts.forEach((p, i) => {
    out += (i ? separator : "") + rt.toText(p);
    rt.checkText(out.length);
  });
  return rt.str(out);
};

const textOfChars = (rt: Runtime, a: Value, from = 0, count?: number): string => {
  if (!(a instanceof Arr)) return rt.fail("NullPointerException");
  if (count !== undefined && (from < 0 || count < 0 || from + count > a.items.length)) rt.fail(STRING, `Range [${from}, ${from} + ${count}) out of bounds for length ${a.items.length}`);
  return (a.items as number[]).slice(from, count === undefined ? undefined : from + count).map((c) => String.fromCharCode(c)).join("");
};

const charArray = (s: string) => new Arr(CHAR, Array.from({ length: s.length }, (_, i) => s.charCodeAt(i)));

function substring(rt: Runtime, s: string, from: number, to = s.length): Str {
  range(rt, from, to, s.length);
  return rt.str(s.slice(from, to));
}

const find_ =
  (isLast: boolean): Natives[string] =>
  (rt, self, [what, from]: Value[]) => {
    const s = chars(rt, self);
    rt.tick(s.length >> 5);
    const needle = typeof what === "number" ? String.fromCodePoint(Math.max(0, what)) : chars(rt, what);
    if (from === undefined) return isLast ? s.lastIndexOf(needle) : s.indexOf(needle);
    if (isLast) return (from as number) < 0 ? -1 : s.lastIndexOf(needle, from as number);
    const at = s.indexOf(needle, from as number);
    return at;
  };

const stringNatives: Natives = {
  "new String()": () => new Str(""),
  "new String(String)": (rt, _, [s]) => new Str(chars(rt, s)),
  "new String(StringBuilder)": (rt, _, [s]) => new Str(chars(rt, s)),
  "new String(char[])": (rt, _, [a]) => rt.str(textOfChars(rt, a)),
  "new String(char[],int,int)": (rt, _, [a, from, count]) => rt.str(textOfChars(rt, a, from, count)),
  "CharSequence.length": (rt, s) => chars(rt, s).length,
  "CharSequence.charAt": (rt, self, [i]) => {
    const s = chars(rt, self);
    return i < 0 || i >= s.length ? outside(rt, i, s.length, STRING) : s.charCodeAt(i);
  },
  "CharSequence.isEmpty": (rt, s) => !chars(rt, s),
  "CharSequence.subSequence": (rt, s, [a, b]) => substring(rt, chars(rt, s), a, b),
  "CharSequence.chars": (rt, self) =>
    iterate(rt, "IntStream", function* () {
      const s = chars(rt, self);
      for (let i = 0; i < s.length; i++) yield s.charCodeAt(i);
    }),
  "String.isBlank": (rt, s) => blank.test(chars(rt, s)),
  "String.codePointAt": (rt, self, [i]) => {
    const s = chars(rt, self);
    return s.codePointAt(i) ?? outside(rt, i, s.length, STRING);
  },
  "String.substring": (rt, s, [a, b]) => substring(rt, chars(rt, s), a, b),
  "String.indexOf": find_(false),
  "String.lastIndexOf": find_(true),
  "String.contains": (rt, s, [t]) => chars(rt, s).includes(chars(rt, t)),
  "String.startsWith": (rt, s, [t, from]) => (from ?? 0) >= 0 && chars(rt, s).startsWith(chars(rt, t), from),
  "String.endsWith": (rt, s, [t]) => chars(rt, s).endsWith(chars(rt, t)),
  "String.equalsIgnoreCase": (rt, s, [t]) => t !== null && compareInCase(chars(rt, s)) === compareInCase(chars(rt, t)),
  "String.compareTo": (rt, s, [t]) =>
    t === null ? rt.fail("NullPointerException", 'Cannot read field "value" because "anotherString" is null') : rt.compareText(chars(rt, s), chars(rt, t)),
  "String.compareToIgnoreCase": (rt, s, [t]) => rt.compareText(compareInCase(chars(rt, s)), compareInCase(chars(rt, t))),
  "String.contentEquals": (rt, s, [t]) => chars(rt, s) === chars(rt, t),
  "String.toUpperCase": (rt, s) => rt.str(chars(rt, s).toUpperCase()),
  "String.toLowerCase": (rt, s) => rt.str(chars(rt, s).toLowerCase()),
  "String.trim": (rt, s) => rt.str(chars(rt, s).replace(/^[\0-\x20]+|[\0-\x20]+$/g, "")),
  "String.strip": (rt, s) => rt.str(chars(rt, s).trim()),
  "String.stripLeading": (rt, s) => rt.str(chars(rt, s).trimStart()),
  "String.stripTrailing": (rt, s) => rt.str(chars(rt, s).trimEnd()),
  "String.replace(char,char)": (rt, s, [a, b]) => rt.str(chars(rt, s).replaceAll(String.fromCharCode(a), () => String.fromCharCode(b))),
  "String.replace(CharSequence,CharSequence)": (rt, self, [a, b]) => {
    const [s, from, to] = [chars(rt, self), chars(rt, a), chars(rt, b)];
    const count = from ? s.split(from).length - 1 : s.length + 1;
    rt.checkText(s.length + count * (to.length - from.length));
    return rt.str(s.replaceAll(from, () => to));
  },
  "String.replaceAll": (rt, self, [pattern, by]) => {
    const s = chars(rt, self);
    const { regex } = compileRegex(rt, chars(rt, pattern), s.length);
    const put = replacement(rt, chars(rt, by));
    let size = s.length;
    return rt.str(
      s.replace(regex, (m) => {
        const text = put(m);
        rt.checkText((size += text.length - m.length));
        return text;
      }),
    );
  },
  "String.replaceFirst": (rt, self, [pattern, by]) => {
    const s = chars(rt, self);
    const { regex } = compileRegex(rt, chars(rt, pattern), s.length);
    const put = replacement(rt, chars(rt, by));
    return rt.str(s.replace(new RegExp(regex.source, "u"), put));
  },
  "String.matches": (rt, self, [pattern]) => {
    const s = chars(rt, self);
    return new RegExp(`^(?:${compileRegex(rt, chars(rt, pattern), s.length).regex.source})$`, "u").test(s);
  },
  "String.split": (rt, s, [pattern, limit]) => {
    const parts = splitText(rt, chars(rt, s), chars(rt, pattern), limit ?? 0);
    rt.checkSize(parts.length);
    rt.tick(parts.length);
    return new Arr(new ClassType(core.String), parts.map((p) => new Str(p)));
  },
  "String.concat": (rt, s, [t]) => rt.str(chars(rt, s) + chars(rt, t)),
  "String.repeat": (rt, s, [n]) => repeat(rt, chars(rt, s), n),
  "String.toCharArray": (rt, self) => {
    const s = chars(rt, self);
    rt.checkSize(s.length);
    return charArray(s);
  },
  "String.lines": (rt, s) => iterate(rt, "Stream", () => chars(rt, s).replace(/\r\n|\r/g, "\n").replace(/\n$/, "").split("\n").map((l) => new Str(l))),
  "String.intern": (rt, s) => rt.intern(chars(rt, s)),
  "String.formatted": (rt, s, [a]) => rt.str(formatText(rt, chars(rt, s), (a as Arr).items)),
  "String.format": (rt, _, [s, a]) => rt.str(formatText(rt, chars(rt, s), (a as Arr).items)),
  "String.join(CharSequence,CharSequence[])": (rt, _, [by, a]) => joined(rt, by, (a as Arr).items),
  "String.join(CharSequence,Iterable)": (rt, _, [by, c]) => joined(rt, by, rt.itemsOf(c)),
  "String.copyValueOf": (rt, _, [a]) => rt.str(textOfChars(rt, a)),
};

function edited(rt: Runtime, b: Builder, text: string): Builder {
  rt.checkText(text.length);
  rt.tick(text.length >> 6);
  b.text = text;
  rt.mutated(b);
  return b;
}

const builderNatives: Natives = {
  "new StringBuilder()": () => new Builder("", lib("StringBuilder")),
  "new StringBuilder(int)": (rt, _, [n]) => (n < 0 ? rt.fail("NegativeArraySizeException", String(n)) : new Builder("", lib("StringBuilder"))),
  "new StringBuilder": (rt, _, [s]) => new Builder(chars(rt, s), lib("StringBuilder")),
  "StringBuilder.append(CharSequence,int,int)": (rt, b: Builder, [s, from, to]) => {
    const text = s === null ? "null" : chars(rt, s);
    if (from < 0 || from > to || to > text.length) rt.fail("IndexOutOfBoundsException", `Range [${from}, ${to}) out of bounds for length ${text.length}`);
    return edited(rt, b, b.text + text.slice(from, to));
  },
  "StringBuilder.reverse": (rt, b: Builder) => {
    rt.tick(b.text.length >> 4);
    return edited(rt, b, [...b.text].reverse().join(""));
  },
  "StringBuilder.deleteCharAt": (rt, b: Builder, [i]) => {
    if (i < 0 || i >= b.text.length) outside(rt, i, b.text.length, STRING);
    return edited(rt, b, b.text.slice(0, i) + b.text.slice(i + 1));
  },
  "StringBuilder.delete": (rt, b: Builder, [from, to]) => {
    const stop = Math.min(to, b.text.length);
    range(rt, from, stop, b.text.length);
    return edited(rt, b, b.text.slice(0, from) + b.text.slice(stop));
  },
  "StringBuilder.replace": (rt, b: Builder, [from, to, s]) => {
    const stop = Math.min(to, b.text.length);
    range(rt, from, stop, b.text.length);
    return edited(rt, b, b.text.slice(0, from) + chars(rt, s) + b.text.slice(stop));
  },
  "StringBuilder.setCharAt": (rt, b: Builder, [i, c]) => {
    if (i < 0 || i >= b.text.length) outside(rt, i, b.text.length, STRING);
    edited(rt, b, b.text.slice(0, i) + String.fromCharCode(c) + b.text.slice(i + 1));
  },
  "StringBuilder.setLength": (rt, b: Builder, [n]) => {
    if (n < 0) rt.fail(STRING, `String index out of range: ${n}`);
    rt.checkText(n);
    edited(rt, b, b.text.slice(0, n).padEnd(n, "\0"));
  },
  "StringBuilder.substring": (rt, b, [from, to]) => substring(rt, chars(rt, b), from, to),
  "StringBuilder.indexOf": find_(false),
  "StringBuilder.lastIndexOf": find_(true),
  "StringBuilder.compareTo": (rt, a, [b]) => rt.compareText(chars(rt, a), chars(rt, b)),
  "StringBuilder.capacity": (_, b: Builder) => Math.max(16, b.text.length),
};

/** `append` and `insert` have one version for every type. */
const appended =
  (type: Type): Natives[string] =>
  (rt, b: Builder, [v]) =>
    edited(rt, b, b.text + argumentText(rt, v, type));

const inserted =
  (type: Type): Natives[string] =>
  (rt, b: Builder, [i, v]) => {
    range(rt, i, b.text.length, b.text.length);
    return edited(rt, b, b.text.slice(0, i) + argumentText(rt, v, type) + b.text.slice(i));
  };

/** The text of an argument, by the type of the parameter. */
function argumentText(rt: Runtime, v: Value, type: Type): string {
  if (type instanceof ArrayType) return textOfChars(rt, v);
  return isReference(type) ? rt.toText(v) : rt.primitiveText(v, type);
}

// ------------------------------------------------------------------ numbers

const isLetter = (c: number) => /^\p{L}$/u.test(String.fromCodePoint(c));
const isDigit = (c: number) => /^\p{Nd}$/u.test(String.fromCodePoint(c));
const oneCase = (c: number, change: (s: string) => string): number => {
  const text = change(String.fromCodePoint(c));
  return text.length === 1 || [...text].length === 1 ? text.codePointAt(0)! : c;
};

function parsed(rt: Runtime, s: Value, radix: number, bits: number): bigint {
  if (s === null) return rt.fail("NumberFormatException", "Cannot parse null string");
  const text = chars(rt, s);
  const n = parseInteger(text, radix, bits);
  return n ?? rt.fail("NumberFormatException", `For input string: ${JSON.stringify(text)}${radix === 10 ? "" : ` under radix ${radix}`}`);
}

function parsedFloat(rt: Runtime, s: Value): number {
  const text = chars(rt, s);
  if (!text.trim()) rt.fail("NumberFormatException", "empty String");
  return parseFloating(text) ?? rt.fail("NumberFormatException", `For input string: ${JSON.stringify(text)}`);
}

const bitCount = (n: bigint) => n.toString(2).replaceAll("0", "").length;
const zerosBehind = (n: bigint, bits: number) => (n ? n.toString(2).length - n.toString(2).lastIndexOf("1") - 1 : bits);
const divide = (rt: Runtime, b: bigint) => b || rt.fail("ArithmeticException", "/ by zero");
const floorMod = (a: bigint, b: bigint) => {
  const r = a % b;
  return r && r < 0n !== b < 0n ? r + b : r;
};
const floorDiv = (a: bigint, b: bigint) => (a - floorMod(a, b)) / b;

/** The methods that Integer and Long share. \`to\` turns a result into the type of the class. */
function wholeNatives(cls: "Integer" | "Long", bits: 32 | 64): Natives {
  const to = (n: bigint): Value => (bits === 32 ? Number(BigInt.asIntN(32, n)) : long(n));
  const unsigned = (n: Value) => BigInt.asUintN(bits, BigInt(n as number));
  const text = (base: number): Natives[string] => (rt, _, [v]) => rt.str(unsigned(v).toString(base));
  const name = cls === "Integer" ? "parseInt" : "parseLong";
  return Object.fromEntries(
    Object.entries({
      valueOf: ((rt, _, [v, radix]: Value[]) => rt.box(cls, (v === null || typeof v === "object" ? to(parsed(rt, v, (radix as number) ?? 10, bits)) : v) as number)) as Natives[string],
      [name]: ((rt, _, [s, radix]) => to(parsed(rt, s, radix ?? 10, bits))) as Natives[string],
      toString: ((rt, _, [v, radix]: Value[]) => rt.str((v as number).toString((radix as number) ?? 10))) as Natives[string],
      toBinaryString: text(2),
      toHexString: text(16),
      toOctalString: text(8),
      compare: ((_, __, [a, b]) => (a < b ? -1 : a > b ? 1 : 0)) as Natives[string],
      compareTo: ((rt, a, [b]) => rt.compare(null, a, b)) as Natives[string],
      max: ((_, __, [a, b]) => (a > b ? a : b)) as Natives[string],
      min: ((_, __, [a, b]) => (a < b ? a : b)) as Natives[string],
      sum: ((_, __, [a, b]) => to(BigInt(a) + BigInt(b))) as Natives[string],
      signum: ((_, __, [a]) => (a > 0 ? 1 : a < 0 ? -1 : 0)) as Natives[string],
      bitCount: ((_, __, [v]) => bitCount(unsigned(v))) as Natives[string],
      numberOfTrailingZeros: ((_, __, [v]) => zerosBehind(unsigned(v), bits)) as Natives[string],
      numberOfLeadingZeros: ((_, __, [v]) => (v ? bits - unsigned(v).toString(2).length : bits)) as Natives[string],
      hashCode: ((rt, _, [v]) => rt.hashPrimitive(cls, v)) as Natives[string],
      highestOneBit: ((_, __, [v]) => (v ? to(1n << BigInt(unsigned(v).toString(2).length - 1)) : v)) as Natives[string],
      lowestOneBit: ((_, __, [v]: number[]) => v & -v) as Natives[string],
      reverse: ((_, __, [v]) => to(BigInt(`0b${unsigned(v).toString(2).padStart(bits, "0").split("").reverse().join("")}`))) as Natives[string],
      divideUnsigned: ((rt, _, [a, b]) => to(unsigned(a) / divide(rt, unsigned(b)))) as Natives[string],
      remainderUnsigned: ((rt, _, [a, b]) => to(unsigned(a) % divide(rt, unsigned(b)))) as Natives[string],
      rotateLeft: ((_, __, [v, n]: number[]) => (v << n) | (v >>> -n)) as Natives[string],
      rotateRight: ((_, __, [v, n]: number[]) => (v >>> n) | (v << -n)) as Natives[string],
    }).map(([key, code]) => [`${cls}.${key}`, code]),
  );
}

function floatNatives(cls: "Double" | "Float"): Natives {
  const isFloat = cls === "Float";
  const cut = isFloat ? Math.fround : (x: number) => x;
  return Object.fromEntries(
    Object.entries({
      valueOf: ((rt, _, [v]: Value[]) => rt.box(cls, typeof v === "number" ? v : cut(parsedFloat(rt, v)))) as Natives[string],
      [`parse${cls}`]: ((rt, _, [s]) => cut(parsedFloat(rt, s))) as Natives[string],
      toString: ((rt, _, [v]) => rt.str(floatText(v, isFloat))) as Natives[string],
      compare: ((_, __, [a, b]) => compareFloats(a, b)) as Natives[string],
      compareTo: ((rt, a, [b]) => rt.compare(null, a, b)) as Natives[string],
      max: ((_, __, [a, b]) => Math.max(a, b)) as Natives[string],
      min: ((_, __, [a, b]) => Math.min(a, b)) as Natives[string],
      sum: ((_, __, [a, b]: number[]) => cut(a + b)) as Natives[string],
      isNaN: ((_, self: Box | null, [v]: Value[]) => Number.isNaN(self ? self.value : v)) as Natives[string],
      isInfinite: ((_, self: Box | null, [v]: Value[]) => Math.abs((self ? self.value : v) as number) === Infinity) as Natives[string],
      isFinite: ((_, __, [v]) => Number.isFinite(v)) as Natives[string],
      hashCode: ((rt, _, [v]) => rt.hashPrimitive(cls, v)) as Natives[string],
      doubleToLongBits: ((_, __, [v]) => doubleBits(v)) as Natives[string],
    }).map(([key, code]) => [`${cls}.${key}`, code]),
  );
}

const small = (cls: "Short" | "Byte", bits: 16 | 8): Natives => ({
  [`${cls}.valueOf`]: (rt, _, [v]) => rt.box(cls, v),
  [`${cls}.parse${cls}`]: (rt, _, [s]) => Number(parsed(rt, s, 10, bits)),
  [`${cls}.compare`]: (_, __, [a, b]: number[]) => a - b,
  [`${cls}.compareTo`]: (rt, a, [b]) => rt.compare(null, a, b),
  [`${cls}.toString`]: (rt, _, [v]) => rt.str(String(v)),
});

const inBox = (change: (v: number | bigint) => Value): Natives[string] => (_, self: Box) => change(self.value as number);

const isEither = (test: (c: number) => boolean): Natives[string] => (_, __, [c]) => test(c);

const boxNatives: Natives = {
  ...wholeNatives("Integer", 32),
  ...wholeNatives("Long", 64),
  ...floatNatives("Double"),
  ...floatNatives("Float"),
  ...small("Short", 16),
  ...small("Byte", 8),
  "Number.intValue": inBox((v) => (typeof v === "bigint" ? Number(BigInt.asIntN(32, v)) : toInt(v))),
  "Number.longValue": inBox((v) => (typeof v === "bigint" ? v : toLong(v))),
  "Number.doubleValue": inBox(Number),
  "Number.floatValue": inBox((v) => Math.fround(Number(v))),
  "Number.shortValue": inBox((v) => (toInt(Number(v)) << 16) >> 16),
  "Number.byteValue": inBox((v) => (toInt(Number(v)) << 24) >> 24),
  "Boolean.booleanValue": (_, self: Box) => self.value,
  "Boolean.valueOf": (rt, _, [v]: Value[]) => rt.box("Boolean", typeof v === "boolean" ? v : v instanceof Str && v.value.toLowerCase() === "true"),
  "Boolean.parseBoolean": (_, __, [s]: Value[]) => s instanceof Str && s.value.toLowerCase() === "true",
  "Boolean.toString": (rt, _, [v]) => rt.str(String(v)),
  "Boolean.compare": (_, __, [a, b]) => (a === b ? 0 : a ? 1 : -1),
  "Boolean.compareTo": (rt, a, [b]) => rt.compare(null, a, b),
  "Boolean.logicalAnd": (_, __, [a, b]) => a && b,
  "Boolean.logicalOr": (_, __, [a, b]) => a || b,
  "Boolean.logicalXor": (_, __, [a, b]) => a !== b,
  "Boolean.hashCode": (_, __, [v]) => (v ? 1231 : 1237),
  "Character.charValue": (_, self: Box) => self.value,
  "Character.valueOf": (rt, _, [c]) => rt.box("Character", c),
  "Character.toString": (rt, _, [c]) => rt.str(String.fromCharCode(c)),
  "Character.compare": (_, __, [a, b]: number[]) => a - b,
  "Character.compareTo": (rt, a, [b]) => rt.compare(null, a, b),
  "Character.hashCode": (_, __, [c]) => c,
  "Character.isDigit": isEither(isDigit),
  "Character.isLetter": isEither(isLetter),
  "Character.isLetterOrDigit": isEither((c) => isLetter(c) || isDigit(c)),
  "Character.isAlphabetic": isEither((c) => /^\p{Alphabetic}$/u.test(String.fromCodePoint(c))),
  "Character.isUpperCase": isEither((c) => /^\p{Uppercase}$/u.test(String.fromCodePoint(c))),
  "Character.isLowerCase": isEither((c) => /^\p{Lowercase}$/u.test(String.fromCodePoint(c))),
  "Character.isWhitespace": isEither((c) => (c >= 9 && c <= 13) || (c >= 28 && c <= 32) || (/^\p{Z}$/u.test(String.fromCodePoint(c)) && ![0xa0, 0x2007, 0x202f].includes(c))),
  "Character.toUpperCase": (_, __, [c]) => oneCase(c, (s) => s.toUpperCase()),
  "Character.toLowerCase": (_, __, [c]) => oneCase(c, (s) => s.toLowerCase()),
  "Character.getNumericValue": (_, __, [c]) => {
    const d = parseInt(String.fromCodePoint(c), 36);
    return Number.isNaN(d) ? -1 : d;
  },
  "Character.digit": (_, __, [c, radix]) => {
    const d = parseInt(String.fromCharCode(c), 36);
    return Number.isNaN(d) || d >= radix ? -1 : d;
  },
  "Character.forDigit": (_, __, [d, radix]: number[]) => (d >= 0 && d < radix && radix >= 2 && radix <= 36 ? d.toString(36).charCodeAt(0) : 0),
};

// --------------------------------------------------------------------- math

const real = (code: (x: number, y: number) => number): Natives[string] => (_, __, [x, y]) => code(x, y);

/** Exact arithmetic that fails instead of losing digits. */
const exact =
  (code: (a: bigint, b: bigint) => bigint): Natives[string] =>
  (rt, _, [a, b]: (number | bigint)[]) => {
    const isLong = typeof a === "bigint";
    const n = code(BigInt(a), BigInt(b ?? 0));
    if (BigInt.asIntN(isLong ? 64 : 32, n) !== n) rt.fail("ArithmeticException", `${isLong ? "long" : "integer"} overflow`);
    return isLong ? n : Number(n);
  };

const either = (pick: (a: number, b: number) => number): Natives[string] => (_, __, [a, b]: Value[]) =>
  typeof a === "bigint" ? (pick(0, 1) === 1 === (a as bigint) > (b as bigint) ? a : b) : pick(a as number, b as number);

const whole = (code: (a: bigint, b: bigint) => bigint, isInt: (m: Value[]) => boolean): Natives[string] => (rt, _, [a, b]: Value[]) => {
  const n = code(BigInt(a as number), divide(rt, BigInt(b as number)));
  return isInt([a, b]) ? Number(BigInt.asIntN(32, n)) : long(n);
};

const log = (x: number, base: "e" | 10) => (x > 0 && Number.isFinite(x) ? logarithm(x, base) : Math.log(x));

const mathNatives: Natives = {
  "Math.abs": (_, __, [v]: Value[]) => (typeof v === "bigint" ? long(v < 0n ? -v : v) : Math.abs(v as number)),
  "Math.abs(int)": (_, __, [v]: number[]) => (v < 0 ? -v | 0 : v),
  "Math.max": either(Math.max),
  "Math.min": either(Math.min),
  "Math.sqrt": real(Math.sqrt),
  "Math.cbrt": real(Math.cbrt),
  "Math.pow": real((x, y) => (Math.abs(x) === 1 && !Number.isFinite(y) ? NaN : power(x, y))),
  "Math.exp": real((x) => (Number.isFinite(x) ? exp(x) : Math.exp(x))),
  "Math.log": real((x) => log(x, "e")),
  "Math.log10": real((x) => log(x, 10)),
  "Math.hypot": real((x, y) => hypotenuse([x, y])),
  "Math.floor": real(Math.floor),
  "Math.ceil": real(Math.ceil),
  "Math.rint": real((x) => {
    const r = Math.round(x);
    return Math.abs(x % 1) === 0.5 && r % 2 ? r - 1 : r;
  }),
  "Math.round(double)": (_, __, [x]) => toLong(Math.round(x)),
  "Math.round(float)": (_, __, [x]) => toInt(Math.round(x)),
  "Math.signum": real(Math.sign),
  "Math.sin": real(Math.sin),
  "Math.cos": real(Math.cos),
  "Math.tan": real(Math.tan),
  "Math.asin": real(Math.asin),
  "Math.acos": real(Math.acos),
  "Math.atan": real(Math.atan),
  "Math.atan2": real(Math.atan2),
  "Math.toRadians": real((x) => x * (Math.PI / 180)),
  "Math.toDegrees": real((x) => x * (180 / Math.PI)),
  "Math.random": (rt) => {
    rt.leaveOpen();
    return nextDouble(rt.randomness());
  },
  "Math.floorMod(int,int)": whole(floorMod, () => true),
  "Math.floorMod(long,int)": whole(floorMod, () => true),
  "Math.floorMod(long,long)": whole(floorMod, () => false),
  "Math.floorDiv(int,int)": whole(floorDiv, () => true),
  "Math.floorDiv": whole(floorDiv, () => false),
  "Math.ceilDiv": whole((a, b) => -floorDiv(-a, b), () => true),
  "Math.clamp(long,int,int)": (_, __, [v, a, b]: Value[]) => Math.min(b as number, Math.max(a as number, Number(v))),
  "Math.clamp(double,double,double)": (_, __, [v, a, b]) => Math.min(b, Math.max(a, v)),
  "Math.addExact": exact((a, b) => a + b),
  "Math.subtractExact": exact((a, b) => a - b),
  "Math.multiplyExact": exact((a, b) => a * b),
  "Math.negateExact": exact((a) => -a),
  "Math.incrementExact": exact((a) => a + 1n),
  "Math.decrementExact": exact((a) => a - 1n),
  "Math.toIntExact": (rt, _, [v]) => (BigInt.asIntN(32, v) === v ? Number(v) : rt.fail("ArithmeticException", "integer overflow")),
};

function nextBits(r: RandomObj, bits: number): number {
  r.seed = (r.seed * 0x5deece66dn + 0xbn) & ((1n << 48n) - 1n);
  return Number(BigInt.asIntN(32, r.seed >> BigInt(48 - bits)));
}

const nextDouble = (r: RandomObj) => (nextBits(r, 26) * 2 ** 27 + nextBits(r, 27)) * 2 ** -53;

function nextBelow(rt: Runtime, r: RandomObj, bound: number): number {
  if (bound <= 0) rt.fail("IllegalArgumentException", "bound must be positive");
  let bits = nextBits(r, 31);
  if ((bound & (bound - 1)) === 0) return Number((BigInt(bound) * BigInt(bits)) >> 31n);
  for (; ((bits - (bits % bound) + (bound - 1)) | 0) < 0; bits = nextBits(r, 31)) rt.tick();
  return bits % bound;
}

export const seeded = (seed: bigint) => new RandomObj((seed ^ 0x5deece66dn) & ((1n << 48n) - 1n));

function shuffle(rt: Runtime, o: Seq, r: RandomObj): void {
  for (let i = rt.sync(o).items.length; i > 1; i--) {
    const at = nextBelow(rt, r, i);
    [o.items[i - 1], o.items[at]] = [o.items[at], o.items[i - 1]];
  }
  rt.changed(o, false);
}

// ------------------------------------------------------------------- arrays

function arrayChanged(rt: Runtime, a: Arr): void {
  rt.mutated(a);
  if (a.view) rt.mutated(a.view);
}

const elements = (rt: Runtime, a: Value): Value[] => {
  if (!(a instanceof Arr)) return rt.fail("NullPointerException");
  rt.tick(a.items.length >> 2);
  return a.items;
};

function checkRange(rt: Runtime, length: number, from: number, to: number): void {
  if (from > to) rt.fail("IllegalArgumentException", `fromIndex(${from}) > toIndex(${to})`);
  if (from < 0 || to > length) rt.fail("ArrayIndexOutOfBoundsException", `Array index out of range: ${from < 0 ? from : to}`);
}

/** Compares two elements of an array of primitives. */
const plainOrder = (of: Type) => (a: Value, b: Value) => (of === DOUBLE || of === FLOAT ? compareFloats(a as number, b as number) : a === b ? 0 : (a as number) < (b as number) ? -1 : 1);

function sortArray(rt: Runtime, a: Arr, from: number, to: number, c: Value): void {
  elements(rt, a);
  checkRange(rt, a.items.length, from, to);
  const items = a.items.slice(from, to);
  rt.tick(items.length);
  const isPlain = !isReference(a.of);
  const sorted = isPlain ? items.sort(plainOrder(a.of)) : rt.sorted(items, c);
  sorted.forEach((v, i) => (a.items[from + i] = v));
  arrayChanged(rt, a);
}

function search(rt: Runtime, items: Value[], from: number, to: number, order: (v: Value) => number): number {
  let [low, high] = [from, to - 1];
  while (low <= high) {
    rt.tick();
    const middle = (low + high) >>> 1;
    const c = order(items[middle]);
    if (c < 0) low = middle + 1;
    else if (c > 0) high = middle - 1;
    else return middle;
  }
  return -(low + 1);
}

const arrayText = (rt: Runtime, a: Value, isDeep: boolean, seen: Value[] = []): string => {
  if (a === null) return "null";
  if (seen.includes(a)) return "[...]";
  let out = "[";
  const { of } = a as Arr;
  elements(rt, a).forEach((v, i) => {
    out += (i ? ", " : "") + (isDeep && v instanceof Arr ? arrayText(rt, v, true, [...seen, a]) : argumentText(rt, v, of instanceof ArrayType ? new ClassType(core.Object) : of));
    rt.checkText(out.length);
  });
  return `${out}]`;
};

const sameArrays = (rt: Runtime, a: Value, b: Value, isDeep: boolean): boolean => {
  if (a === b) return true;
  if (!(a instanceof Arr && b instanceof Arr) || a.items.length !== b.items.length) return false;
  const order = plainOrder(a.of);
  return elements(rt, a).every((v, i) => {
    const w = b.items[i];
    if (isDeep && v instanceof Arr && w instanceof Arr) return sameArrays(rt, v, w, true);
    return isReference(a.of) ? rt.equals(v, w) : order(v, w) === 0;
  });
};

const arrayHash = (rt: Runtime, a: Value, isDeep: boolean): number =>
  a === null
    ? 0
    : elements(rt, a).reduce<number>((h, v) => {
        const { of } = a as Arr;
        const own = isDeep && v instanceof Arr ? arrayHash(rt, v, true) : isReference(of) ? rt.hash(v) : rt.hashPrimitive(boxKind(of), v as number);
        return (Math.imul(h, 31) + own) | 0;
      }, 1);

const vagueHash = (rt: Runtime, code: () => number): number => {
  const before = rt.isVague;
  rt.isVague = false;
  const h = code();
  if (rt.isVague) rt.leaveOpen();
  else rt.isVague = before;
  return h;
};

function copyRange(rt: Runtime, a: Arr, from: number, to: number): Arr {
  const { of } = a;
  const items = elements(rt, a);
  if (to < from) rt.fail("IllegalArgumentException", `${from} > ${to}`);
  if (from > items.length) rt.fail("ArrayIndexOutOfBoundsException", `arraycopy: length ${items.length - from} is negative`);
  if (from < 0) rt.fail("ArrayIndexOutOfBoundsException", `arraycopy: source index ${from} out of bounds for ${isReference(of) ? "object array" : typeName(of)}[${items.length}]`);
  rt.checkSize(to - from);
  const empty = defaultOf(of);
  return new Arr(of, Array.from({ length: to - from }, (_, i) => (from + i < items.length ? items[from + i] : empty)));
}

const setAll: Natives[string] = (rt, _, [a, f]: Value[]) => {
  const call = run(rt, f);
  const { items } = a as Arr;
  for (let i = 0; i < items.length; i++) items[i] = call(i);
  arrayChanged(rt, a as Arr);
};

const streamOf = (of: Type) => (of === INT ? "IntStream" : of === LONG ? "LongStream" : of === DOUBLE ? "DoubleStream" : "Stream");

const arraysNatives: Natives = {
  "Arrays.toString": (rt, _, [a]) => rt.str(arrayText(rt, a, false)),
  "Arrays.deepToString": (rt, _, [a]) => rt.str(arrayText(rt, a, true)),
  "Arrays.equals": (rt, _, [a, b]) => sameArrays(rt, a, b, false),
  "Arrays.deepEquals": (rt, _, [a, b]) => sameArrays(rt, a, b, true),
  "Arrays.hashCode": (rt, _, [a]) => vagueHash(rt, () => arrayHash(rt, a, false)),
  "Arrays.deepHashCode": (rt, _, [a]) => vagueHash(rt, () => arrayHash(rt, a, true)),
  "Arrays.sort": (rt, _, args: Value[]) => {
    const a = args[0] as Arr;
    const c = args.length % 2 ? null : args.at(-1)!;
    sortArray(rt, a, args.length > 2 ? (args[1] as number) : 0, args.length > 2 ? (args[2] as number) : elements(rt, a).length, c);
  },
  "Arrays.fill": (rt, _, args: Value[]) => {
    const a = args[0] as Arr;
    const [from, to] = args.length > 2 ? [args[1] as number, args[2] as number] : [0, elements(rt, a).length];
    checkRange(rt, elements(rt, a).length, from, to);
    a.items.fill(args.at(-1)!, from, to);
    arrayChanged(rt, a);
  },
  "Arrays.copyOf": (rt, _, [a, n]: Value[]) => ((n as number) < 0 ? rt.fail("NegativeArraySizeException", String(n)) : copyRange(rt, a as Arr, 0, n as number)),
  "Arrays.copyOfRange": (rt, _, [a, from, to]) => copyRange(rt, a, from, to),
  "Arrays.binarySearch": (rt, _, args: Value[]) => {
    const a = args[0] as Arr;
    const v = args.length > 3 ? args[3] : args[1];
    const c = args.length === 3 ? args[2] : null;
    const order = isReference(a.of) ? (x: Value) => rt.compare(c, x, v) : (x: Value) => plainOrder(a.of)(x, v);
    return search(rt, a.items, args.length > 3 ? (args[1] as number) : 0, args.length > 3 ? (args[2] as number) : a.items.length, order);
  },
  "Arrays.asList": (rt, _, [a]: Arr[]) => {
    elements(rt, a);
    if (a.view) return a.view;
    const out = new Seq(lib("ArrayList"), a.items);
    out.lock = "fixed";
    out.array = a;
    a.view = out;
    return out;
  },
  "Arrays.stream": (rt, _, [a, from, to]: Value[]) => iterate(rt, streamOf((a as Arr).of), () => elements(rt, a).slice(from as number, to as number)),
  "Arrays.setAll": setAll,
};

const collectionsNatives: Natives = {
  "Collections.sort": (rt, _, [o, c]) => collectionNatives["List.sort"](rt, o, [c ?? null] as never[]),
  "Collections.reverse": (rt, _, [o]: Seq[]) => {
    canChange(rt, o, false);
    rt.sync(o).items.reverse();
    rt.changed(o, false);
  },
  "Collections.swap": (rt, _, [o, i, j]) => {
    setAt(rt, o, i, setAt(rt, o, j, getAt(rt, o, i)));
  },
  "Collections.addAll": (rt, _, [o, a]: Value[]) => {
    let isChanged = false;
    for (const v of (a as Arr).items) isChanged = add(rt, o, v) || isChanged;
    return isChanged;
  },
  "Collections.max": (rt, _, [o, c]) => extreme(rt, o, c ?? null, 1),
  "Collections.min": (rt, _, [o, c]) => extreme(rt, o, c ?? null, -1),
  "Collections.frequency": (rt, _, [o, v]) => rt.quietItems(o).filter((i) => (v === null ? i === null : rt.equals(v, i))).length,
  "Collections.nCopies": (rt, _, [n, v]) => {
    if (n < 0) rt.fail("IllegalArgumentException", `List length = ${n}`);
    rt.checkSize(n);
    return lockedList(Array(n).fill(v));
  },
  "Collections.fill": (rt, _, [o, v]) => {
    canChange(rt, o, false);
    rt.sync(o as Seq).items.fill(v);
    rt.changed(o, false);
  },
  "Collections.reverseOrder": (rt, _, [c]) => comparator((a, b) => rt.compare(c ?? null, b, a)),
  "Collections.unmodifiableList": (rt, _, [o]: Seq[]) => locked(new Seq(o.cls, rt.sync(o).items)),
  "Collections.unmodifiableSet": (rt, _, [o]) => guarded(rt, o),
  "Collections.unmodifiableMap": (rt, _, [o]) => guarded(rt, o),
  "Collections.unmodifiableCollection": (rt, _, [o]) => guarded(rt, o),
  "Collections.emptyList": () => lockedList([]),
  "Collections.emptySet": () => locked(makeSet("HashSet", new HashTable())),
  "Collections.emptyMap": () => locked(makeMap("HashMap", new HashTable())),
  "Collections.singletonList": (_, __, [v]) => lockedList([v]),
  "Collections.singleton": (rt, _, [v]) => locked(hashSet(rt, [v])),
  "Collections.shuffle(List)": (rt, _, [o]) => {
    rt.leaveOpen();
    shuffle(rt, o, rt.randomness());
  },
  "Collections.shuffle(List,Random)": (rt, _, [o, r]) => shuffle(rt, o, r),
  "Collections.binarySearch": (rt, _, [o, v, c]) => {
    const items = rt.quietItems(o);
    return search(rt, items, 0, items.length, (x) => rt.compare(c ?? null, x, v));
  },
  "Collections.rotate": (rt, _, [o, n]: Value[]) => {
    const { items } = rt.sync(o as Seq);
    const by = items.length ? (((n as number) % items.length) + items.length) % items.length : 0;
    items.unshift(...items.splice(items.length - by, by));
    rt.changed(o as Seq, false);
  },
  "Collections.disjoint": (rt, _, [a, b]) => !rt.quietItems(a).some((v) => rt.contains(b, v)),
};

/** An unmodifiable view: the same table behind a lock. */
function guarded(rt: Runtime, o: Value): Value {
  if (o instanceof Seq) return locked(new Seq(o.cls, rt.sync(o).items));
  if (o instanceof SetObj || o instanceof MapObj) {
    const out = locked(o instanceof SetObj ? new SetObj(o.cls, o.table) : new MapObj(o.cls, o.table));
    out.family = o.family;
    o.family.push(out);
    return out;
  }
  return o ?? rt.fail("NullPointerException");
}

// ---------------------------------------------------------------- functions

const then = (rt: Runtime, c: Value, next: (a: Value, b: Value) => number) => comparator((a, b) => rt.compare(c, a, b) || next(a, b));
const byKey = (rt: Runtime, f: Value, c: Value) => {
  const key = run(rt, f);
  return (a: Value, b: Value) => rt.compare(c, key(a), key(b));
};
const byNumber = (rt: Runtime, f: Value) => {
  const key = run(rt, f);
  return (a: Value, b: Value) => {
    const [x, y] = [key(a) as number, key(b) as number];
    return typeof x === "number" ? compareFloats(x, y) : x === y ? 0 : x < y ? -1 : 1;
  };
};

const nulls = (sign: number): Natives[string] => (rt, _, [c]) => comparator((a, b) => (a === null ? (b === null ? 0 : -sign) : b === null ? sign : rt.compare(c, a, b)));

const functionNatives: Natives = {
  "Comparator.reversed": (rt, c) => comparator((a, b) => rt.compare(c, b, a)),
  "Comparator.thenComparing(Comparator)": (rt, c, [d]) => then(rt, c, (a, b) => rt.compare(d, a, b)),
  "Comparator.thenComparing": (rt, c, [f, d]) => then(rt, c, byKey(rt, f, d ?? null)),
  "Comparator.comparing": (rt, _, [f, c]) => comparator(byKey(rt, f, c ?? null)),
  "Comparator.naturalOrder": (rt) => comparator((a, b) => rt.compare(null, a, b)),
  "Comparator.reverseOrder": (rt) => comparator((a, b) => rt.compare(null, b, a)),
  "Comparator.nullsFirst": nulls(1),
  "Comparator.nullsLast": nulls(-1),
  ...Object.fromEntries(
    ["Int", "Long", "Double"].flatMap((t) => [
      [`Comparator.comparing${t}`, (rt: Runtime, _: never, [f]: Value[]) => comparator(byNumber(rt, f))],
      [`Comparator.thenComparing${t}`, (rt: Runtime, c: Value, [f]: Value[]) => then(rt, c, byNumber(rt, f))],
    ]),
  ),
  "Function.andThen": (rt, f, [g]) => func("Function", ([v]) => run(rt, g)(run(rt, f)(v))),
  "Function.compose": (rt, f, [g]) => func("Function", ([v]) => run(rt, f)(run(rt, g)(v))),
  "Function.identity": () => func("Function", ([v]) => v),
  "UnaryOperator.identity": () => func("UnaryOperator", ([v]) => v),
  "BiFunction.andThen": (rt, f, [g]) => func("BiFunction", (args) => run(rt, g)(run(rt, f)(...args))),
  "BinaryOperator.minBy": (rt, _, [c]) => func("BinaryOperator", ([a, b]) => (rt.compare(c, a, b) <= 0 ? a : b)),
  "BinaryOperator.maxBy": (rt, _, [c]) => func("BinaryOperator", ([a, b]) => (rt.compare(c, a, b) >= 0 ? a : b)),
  "Consumer.andThen": (rt, f, [g]) =>
    func("Consumer", ([v]) => {
      run(rt, f)(v);
      return run(rt, g)(v);
    }),
  "Predicate.not": (rt, _, [f]) => func("Predicate", ([v]) => !run(rt, f)(v)),
  "Predicate.isEqual": (rt, _, [o]) => func("Predicate", ([v]) => o === v || (o !== null && rt.equals(o, v))),
  ...Object.fromEntries(
    ["Predicate", "IntPredicate", "LongPredicate", "DoublePredicate"].flatMap((name) => [
      [`${name}.and`, (rt: Runtime, f: Value, [g]: Value[]) => func(name, ([v]) => run(rt, f)(v) && run(rt, g)(v))],
      [`${name}.or`, (rt: Runtime, f: Value, [g]: Value[]) => func(name, ([v]) => run(rt, f)(v) || run(rt, g)(v))],
      [`${name}.negate`, (rt: Runtime, f: Value) => func(name, ([v]) => !run(rt, f)(v))],
    ]),
  ),
  ...Object.fromEntries(
    ["IntUnaryOperator", "LongUnaryOperator", "DoubleUnaryOperator"].flatMap((name) => [
      [`${name}.andThen`, (rt: Runtime, f: Value, [g]: Value[]) => func(name, ([v]) => run(rt, g)(run(rt, f)(v)))],
      [`${name}.compose`, (rt: Runtime, f: Value, [g]: Value[]) => func(name, ([v]) => run(rt, f)(run(rt, g)(v)))],
    ]),
  ),
};

const present = (rt: Runtime, o: Opt): Value => (o.value === undefined ? rt.fail("NoSuchElementException", "No value present") : o.value);

const optionalNatives: Natives = {
  "Optional.of": (rt, _, [v]) => (v === null ? rt.fail("NullPointerException") : opt(v)),
  "Optional.ofNullable": (_, __, [v]) => opt(v ?? undefined),
  "Optional.empty": () => opt(undefined),
  "Optional.get": present,
  "Optional.orElse": (_, o: Opt, [v]) => (o.value === undefined ? v : o.value),
  "Optional.orElseGet": (rt, o: Opt, [f]) => (o.value === undefined ? run(rt, f)() : o.value),
  "Optional.orElseThrow()": present,
  "Optional.orElseThrow(Supplier)": (rt, o: Opt, [f]) => (o.value === undefined ? rt.throwNew(run(rt, f)() as Exc) : o.value),
  "Optional.ifPresentOrElse": (rt, o: Opt, [f, r]) => void (o.value === undefined ? run(rt, r)() : run(rt, f)(o.value)),
  "Optional.map": (rt, o: Opt, [f]) => (o.value === undefined ? o : opt(run(rt, f)(o.value) ?? undefined)),
  "Optional.filter": (rt, o: Opt, [f]) => (o.value === undefined || run(rt, f)(o.value) ? o : opt(undefined)),
  ...Object.fromEntries(
    ["", "Int", "Long", "Double"].flatMap((t) => [
      [`Optional${t}.isPresent`, (_: Runtime, o: Opt) => o.value !== undefined],
      [`Optional${t}.isEmpty`, (_: Runtime, o: Opt) => o.value === undefined],
      [`Optional${t}.ifPresent`, (rt: Runtime, o: Opt, [f]: Value[]) => void (o.value !== undefined && run(rt, f)(t ? (o.value as Box).value : o.value))],
      ...(t
        ? [
            [`Optional${t}.getAs${t}`, (rt: Runtime, o: Opt) => (present(rt, o) as Box).value],
            [`Optional${t}.orElseThrow`, (rt: Runtime, o: Opt) => (present(rt, o) as Box).value],
            [`Optional${t}.orElse`, (_: Runtime, o: Opt, [v]: Value[]) => (o.value === undefined ? v : (o.value as Box).value)],
          ]
        : []),
    ]),
  ),
};

// ------------------------------------------------------------------ objects

const classObjects = new WeakMap<Runtime, Map<string, ClassObj>>();

function classObject(rt: Runtime, v: Value): ClassObj {
  let known = classObjects.get(rt);
  if (!known) classObjects.set(rt, (known = new Map()));
  const info: ClassInfo | null = rt.classOf(v);
  const isArray = v instanceof Arr;
  const name = info?.fullName ?? (isArray ? `${typeName(v.of)}[]` : "java.lang.Object");
  let found = known.get(name);
  if (!found) known.set(name, (found = new ClassObj(name, info?.name ?? name)));
  return found;
}

const printer = (isLine: boolean): Natives[string] => (rt, _, [text]: Value[]) => {
  const out = text === undefined ? "" : (text as Str).value;
  if (isLine) rt.print(out);
  else if (out.endsWith("\n")) rt.print(out.slice(0, -1));
  else rt.print(out, true);
};

const objectNatives: Natives = {
  "new Object()": () => new Obj(),
  "Object.equals": (rt, a, [b]) => rt.plainOrOwnEquals(a, b),
  "Object.hashCode": (rt, o) => vagueHash(rt, () => rt.plainOrOwnHash(o)),
  "Object.toString": (rt, o) => rt.str(rt.plainOrOwnText(o)),
  "Object.getClass": classObject,
  "Class.getSimpleName": (rt, c: ClassObj) => rt.str(c.simpleName),
  "Class.getName": (rt, c: ClassObj) => rt.str(c.name),
  "Comparable.compareTo": (rt, a, [b]) => rt.compare(null, a, b),
  "Enum.name": (rt, e: Inst) => rt.str(e.label),
  "Enum.ordinal": (_, e: Inst) => e.ordinal,
  "Enum.compareTo": (rt, a, [b]) => rt.compare(null, a, b),
  "Throwable.getMessage": (_, e: Exc) => e.message,
  "Throwable.getLocalizedMessage": (_, e: Exc) => e.message,
  "Throwable.getCause": (_, e: Exc) => e.cause,
  "Throwable.initCause": (_, e: Exc, [c]) => {
    e.cause = c;
    return e;
  },
  "Objects.equals": (rt, _, [a, b]) => rt.equals(a, b),
  "Objects.hash": (rt, _, [a]) => vagueHash(rt, () => arrayHash(rt, a, false)),
  "Objects.hashCode": (rt, _, [o]) => vagueHash(rt, () => rt.hash(o)),
  "Objects.toString": (rt, _, [o, other]) => (o === null && other !== undefined ? other : rt.str(rt.toText(o))),
  "Objects.isNull": (_, __, [o]) => o === null,
  "Objects.nonNull": (_, __, [o]) => o !== null,
  "Objects.requireNonNull": (rt, _, [o, m]: Value[]) => o ?? rt.fail("NullPointerException", (m as Str | undefined)?.value ?? null),
  "Objects.requireNonNullElse": (rt, _, [o, other]) => o ?? other ?? rt.fail("NullPointerException", "defaultObj"),
  "Objects.compare": (rt, _, [a, b, c]) => (a === b ? 0 : rt.compare(c, a, b)),
  "Objects.checkIndex": (rt, _, [i, n]) => (i < 0 || i >= n ? outside(rt, i, n) : i),
  "System.arraycopy": (rt, _, [from, start, to, at, count]: Value[]) => {
    const [a, b] = [elements(rt, from), elements(rt, to)];
    const [i, k, n] = [start as number, at as number, count as number];
    const what = typeName((from as Arr).of);
    const word = isReference((from as Arr).of) ? "object array" : what;
    const bad = (text: string): never => rt.fail("ArrayIndexOutOfBoundsException", `arraycopy: ${text}`);
    if (n < 0) bad(`length ${n} is negative`);
    if (i < 0) bad(`source index ${i} out of bounds for ${word}[${a.length}]`);
    if (k < 0) bad(`destination index ${k} out of bounds for ${word}[${b.length}]`);
    if (i + n > a.length) bad(`last source index ${i + n} out of bounds for ${word}[${a.length}]`);
    if (k + n > b.length) bad(`last destination index ${k + n} out of bounds for ${word}[${b.length}]`);
    a.slice(i, i + n).forEach((v, x) => (b[k + x] = v));
    arrayChanged(rt, to as Arr);
  },
  "System.identityHashCode": (rt, _, [o]) => {
    rt.leaveOpen();
    return o === null ? 0 : rt.identity(o);
  },
  "System.lineSeparator": (rt) => rt.str("\n"),
  "System.currentTimeMillis": (rt) => rt.clock(),
  "System.nanoTime": (rt) => rt.clock() * 1_000_000n,
  "PrintStream.println()": printer(true),
  "PrintStream.printf": (rt, o, [f, a]) => {
    printer(false)(rt, o, [new Str(formatText(rt, chars(rt, f), (a as Arr).items))] as never[]);
    return o;
  },
  "IO.println()": printer(true),
  "new Random()": (rt) => {
    rt.leaveOpen();
    return seeded(42n);
  },
  "new Random(long)": (_, __, [seed]) => seeded(seed),
  "Random.nextInt()": (_, r) => nextBits(r, 32),
  "Random.nextInt(int)": (rt, r, [n]) => nextBelow(rt, r, n),
  "Random.nextInt(int,int)": (rt, r, [from, to]: number[]) => {
    if (from >= to) rt.fail("IllegalArgumentException", "bound must be greater than origin");
    let v = nextBits(r, 32);
    const n = (to - from) | 0;
    if (n > 0 && (n & (n - 1)) === 0) return (v & (n - 1)) + from;
    if (n > 0) {
      for (let u = v >>> 1; ((u + n - 1 - (v = u % n)) | 0) < 0; u = nextBits(r, 32) >>> 1) rt.tick();
      return v + from;
    }
    while (v < from || v >= to) v = nextBits(r, 32);
    return v;
  },
  "Random.nextLong": (_, r) => long((BigInt(nextBits(r, 32)) << 32n) + BigInt(nextBits(r, 32))),
  "Random.nextDouble": (_, r) => nextDouble(r),
  "Random.nextBoolean": (_, r) => nextBits(r, 1) !== 0,
};

// ------------------------------------------------------------------- lookup

const table = new Map<string, NativeCode>(
  Object.entries({
    ...objectNatives,
    ...stringNatives,
    ...builderNatives,
    ...boxNatives,
    ...mathNatives,
    ...arraysNatives,
    ...collectionsNatives,
    ...collectionNatives,
    ...mapNatives,
    ...functionNatives,
    ...optionalNatives,
    ...streamNatives,
    ...collectorNatives,
  }).map(([key, code]) => [key, (rt, self, args) => (code as unknown as NativeCode)(rt, self, args) ?? null]),
);

/** Methods with one version for each type of argument. */
function byType(owner: string, name: string, params: Type[]): NativeCode | undefined {
  const type = params.at(-1)!;
  if (owner === "String" && name === "valueOf") return (rt, _, [v]) => rt.str(argumentText(rt, v, type));
  if (owner === "StringBuilder" && name === "append") return appended(type) as unknown as NativeCode;
  if (owner === "StringBuilder" && name === "insert") return inserted(type) as unknown as NativeCode;
  if ((owner === "PrintStream" || owner === "IO") && (name === "println" || name === "print")) {
    const out = printer(name === "println") as unknown as NativeCode;
    return (rt, _, [v]) => out(rt, null, [new Str(argumentText(rt, v, type))]) ?? null;
  }
}

const found = new WeakMap<MethodInfo, NativeCode>();

/** The code of a library method or constructor. */
export function find(m: MethodInfo, _self: Value, isConstructor = false): NativeCode {
  let code = found.get(m);
  if (code) return code;
  const params = `(${m.params.map((p) => typeName(erased(p))).join()})`;
  const { name: owner } = m.owner;
  const name = isConstructor ? `new ${owner}` : `${owner}.${m.name}`;
  // Strings and builders share what every CharSequence has.
  const shared = m.owner.extends(lib("CharSequence")) ? table.get(`CharSequence.${m.name}`) : undefined;
  code = table.get(name + params) ?? byType(owner, m.name, m.params) ?? table.get(name) ?? shared ?? (() => unsupported(name.replace(/^new (.*)$/, "new $1()")));
  found.set(m, code);
  return code;
}

const constants: Record<string, Constant> = {
  "Integer.MAX_VALUE": 2147483647,
  "Integer.MIN_VALUE": -2147483648,
  "Integer.SIZE": 32,
  "Integer.BYTES": 4,
  "Long.MAX_VALUE": (1n << 63n) - 1n,
  "Long.MIN_VALUE": -(1n << 63n),
  "Long.SIZE": 64,
  "Long.BYTES": 8,
  "Double.MAX_VALUE": Number.MAX_VALUE,
  "Double.MIN_VALUE": Number.MIN_VALUE,
  "Double.POSITIVE_INFINITY": Infinity,
  "Double.NEGATIVE_INFINITY": -Infinity,
  "Double.NaN": NaN,
  "Float.MAX_VALUE": 3.4028234663852886e38,
  "Float.MIN_VALUE": 1.401298464324817e-45,
  "Float.POSITIVE_INFINITY": Infinity,
  "Float.NEGATIVE_INFINITY": -Infinity,
  "Float.NaN": NaN,
  "Short.MAX_VALUE": 32767,
  "Short.MIN_VALUE": -32768,
  "Byte.MAX_VALUE": 127,
  "Byte.MIN_VALUE": -128,
  "Character.MAX_VALUE": 65535,
  "Character.MIN_VALUE": 0,
  "Math.PI": Math.PI,
  "Math.E": Math.E,
};

const printStream = new Obj();

export function constantOf(rt: Runtime, owner: string, name: string): Constant | Obj {
  if (owner === "String") return comparator((a, b) => rt.compareText(compareInCase(chars(rt, a)), compareInCase(chars(rt, b))));
  if (owner === "System") return printStream;
  return owner === "Boolean" ? rt.box("Boolean", name === "TRUE") : constants[`${owner}.${name}`];
}

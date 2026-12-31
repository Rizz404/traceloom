import type { Runtime } from "./runtime";
import { Entry, type Table, type Value } from "./values";

/** The end of a `headMap` or `tailSet`; without a key it is open. */
export interface Bound {
  key?: Value;
  isIn?: boolean;
}

const spread = (hash: number) => hash ^ (hash >>> 16);

function sizeFor(capacity: number): number {
  let n = 1;
  while (n < capacity) n *= 2;
  return n;
}

/**
 * java.util.HashMap, kept close to the original because learners see its order.
 * tests/engine/java/parity.test.ts compares the two.
 */
export class HashTable implements Table {
  size = 0;
  changes = 0;
  isLoose = false;
  private buckets: (Entry | null)[] | null = null;
  /** The size of the first table, while there is none. */
  private first: number;
  /** The key that was looked up last, so that adding it does not ask for its hash code again. */
  private last: { key: Value; hash: number; isVague: boolean } | null = null;

  constructor(capacity = 16) {
    this.first = sizeFor(capacity);
  }

  private hashOf(rt: Runtime, key: Value): { hash: number; isVague: boolean } {
    rt.isVague = false;
    const hash = spread(rt.hash(key));
    return { hash, isVague: rt.isVague };
  }

  find(rt: Runtime, key: Value): Entry | null {
    this.last = { key, ...this.hashOf(rt, key) };
    if (!this.buckets) return null;
    const { hash } = this.last;
    for (let e = this.buckets[hash & (this.buckets.length - 1)]; e; e = e.next) {
      rt.tick();
      if (e.hash === hash && (e.key === key || rt.equals(key, e.key))) return e;
    }
    return null;
  }

  add(rt: Runtime, key: Value, value: Value, late = false): Entry {
    const { hash, isVague } = this.last?.key === key ? this.last : this.hashOf(rt, key);
    this.last = null;
    const entry = this.entry(key, value, hash);
    if (isVague) this.isLoose = true;
    this.buckets ??= Array(this.first).fill(null);
    if (late && this.size > this.buckets.length * 0.75) this.grow();
    const at = entry.hash & (this.buckets.length - 1);
    const head = this.buckets[at];
    let length = 0;
    let last = head;
    for (let e = head; e; e = e.next) {
      length++;
      last = e;
    }
    if (late || !last) {
      entry.next = head;
      this.buckets[at] = entry;
    } else last.next = entry;
    this.changes++;
    this.size++;
    if (length >= (late ? 7 : 8)) {
      // Java makes the table larger first, and only then turns the bucket into a tree.
      if (this.buckets.length < 64) this.grow();
      else this.isLoose = true;
    }
    if (!late && this.size > this.buckets.length * 0.75) this.grow();
    return entry;
  }

  protected entry(key: Value, value: Value, hash: number): Entry {
    return new Entry(key, value, hash);
  }

  private grow(): void {
    const old = this.buckets!;
    const size = old.length * 2;
    const buckets: (Entry | null)[] = Array(size).fill(null);
    const ends: (Entry | null)[] = Array(size).fill(null);
    for (let e of old)
      while (e) {
        const { next } = e;
        const at = e.hash & (size - 1);
        e.next = null;
        const end = ends[at];
        if (end) end.next = e;
        else buckets[at] = e;
        ends[at] = e;
        e = next;
      }
    this.buckets = buckets;
  }

  /** After elements arrived in an order that is up to chance: only a shared bucket still shows it. */
  arrivedLoosely(): void {
    if (this.buckets?.some((e) => e?.next)) this.isLoose = true;
  }

  /** Makes room before `putAll` and copies. */
  reserve(count: number): void {
    if (!count) return;
    if (!this.buckets) {
      if (Math.ceil(count / 0.75) > this.first) this.first = sizeFor(Math.ceil(count / 0.75));
    } else while (count > this.buckets.length * 0.75) this.grow();
  }

  remove(rt: Runtime, key: Value): Entry | null {
    const found = this.find(rt, key);
    if (!found) return null;
    const at = found.hash & (this.buckets!.length - 1);
    if (this.buckets![at] === found) this.buckets![at] = found.next;
    else {
      let e = this.buckets![at]!;
      while (e.next !== found) e = e.next!;
      e.next = found.next;
    }
    this.size--;
    this.changes++;
    return found;
  }

  clear(): void {
    this.buckets?.fill(null);
    this.size = 0;
    this.changes++;
  }

  entries(): Entry[] {
    const out: Entry[] = [];
    for (let e of this.buckets ?? []) for (; e; e = e.next) out.push(e);
    return out;
  }
}

/** LinkedHashMap: a HashMap that remembers the order of insertion, or of use. */
export class LinkedTable extends HashTable {
  private order = new Set<Entry>();

  constructor(
    capacity?: number,
    readonly byAccess = false,
  ) {
    super(capacity);
  }

  protected entry(key: Value, value: Value, hash: number): Entry {
    const entry = super.entry(key, value, hash);
    this.order.add(entry);
    return entry;
  }

  used(entry: Entry): void {
    if (!this.byAccess) return;
    this.order.delete(entry);
    this.order.add(entry);
    this.changes++;
  }

  remove(rt: Runtime, key: Value): Entry | null {
    const found = super.remove(rt, key);
    if (found) this.order.delete(found);
    return found;
  }

  clear(): void {
    super.clear();
    this.order.clear();
  }

  entries(): Entry[] {
    this.isLoose = false;
    return [...this.order];
  }
}

/** `Map.of` and `Set.of`: Java mixes their order anew for every run. */
export class ShuffledTable extends LinkedTable {
  find(rt: Runtime, key: Value): Entry | null {
    return key === null ? rt.fail("NullPointerException") : super.find(rt, key);
  }

  add(rt: Runtime, key: Value, value: Value): Entry {
    const entry = super.add(rt, key, value);
    this.isLoose = this.size > 1;
    return entry;
  }

  entries(): Entry[] {
    const entries = super.entries();
    this.isLoose = this.size > 1;
    return entries;
  }
}

/** TreeMap, as a sorted array. */
export class SortedTable implements Table {
  readonly isLoose = false;
  changes = 0;
  protected sorted: Entry[] = [];

  /** Null is the natural order. */
  constructor(readonly comparator: Value) {}

  get size(): number {
    return this.sorted.length;
  }

  /** The position of the first key that is not less than this one, and whether it is equal. */
  search(rt: Runtime, key: Value): { at: number; isFound: boolean } {
    const entries = this.entries();
    let [low, high] = [0, entries.length];
    // Java also compares the first key, which rejects null and values without an order.
    if (!high) rt.compare(this.comparator, key, key);
    else if (key === null && this.comparator === null) rt.fail("NullPointerException");
    while (low < high) {
      const middle = (low + high) >> 1;
      const order = this.order(rt, key, entries[middle].key);
      if (!order) return { at: middle, isFound: true };
      if (order < 0) high = middle;
      else low = middle + 1;
    }
    return { at: low, isFound: false };
  }

  find(rt: Runtime, key: Value): Entry | null {
    if (!this.size) return null;
    const { at, isFound } = this.search(rt, key);
    return isFound ? this.entries()[at] : null;
  }

  protected order(rt: Runtime, a: Value, b: Value): number {
    return rt.compare(this.comparator, a, b);
  }

  add(rt: Runtime, key: Value, value: Value): Entry {
    const entry = new Entry(key, value);
    this.sorted.splice(this.search(rt, key).at, 0, entry);
    this.changes++;
    return entry;
  }

  remove(rt: Runtime, key: Value): Entry | null {
    const found = this.find(rt, key);
    if (!found) return null;
    this.sorted.splice(this.sorted.indexOf(found), 1);
    this.changes++;
    return found;
  }

  clear(): void {
    this.sorted = [];
    this.changes++;
  }

  drop(gone: Set<Entry>): void {
    this.sorted = this.sorted.filter((e) => !gone.has(e));
    this.changes++;
  }

  entries(): Entry[] {
    return this.sorted;
  }
}

/** Part of a TreeMap, or all of it backwards. It shares the entries of the whole. */
export class SubTable extends SortedTable {
  constructor(
    rt: Runtime,
    private readonly whole: SortedTable,
    private readonly low: Bound,
    private readonly high: Bound,
    private readonly isReversed: boolean,
  ) {
    super(whole.comparator);
    if (low.key !== undefined && high.key !== undefined && this.order(rt, low.key, high.key) > 0) rt.fail("IllegalArgumentException", "fromKey > toKey");
    this.isInside = (key) => {
      const [a, b] = [low.key === undefined ? 1 : this.order(rt, key, low.key), high.key === undefined ? -1 : this.order(rt, key, high.key)];
      return (a > 0 || (a === 0 && Boolean(low.isIn))) && (b < 0 || (b === 0 && Boolean(high.isIn)));
    };
  }

  private readonly isInside: (key: Value) => boolean;

  protected order(rt: Runtime, a: Value, b: Value): number {
    const order = this.whole instanceof SubTable ? this.whole.order(rt, a, b) : super.order(rt, a, b);
    return this.isReversed ? -order : order;
  }

  get size(): number {
    return this.entries().length;
  }

  find(rt: Runtime, key: Value): Entry | null {
    return this.isInside(key) ? this.whole.find(rt, key) : null;
  }

  add(rt: Runtime, key: Value, value: Value): Entry {
    if (!this.isInside(key)) rt.fail("IllegalArgumentException", "key out of range");
    return this.whole.add(rt, key, value);
  }

  remove(rt: Runtime, key: Value): Entry | null {
    return this.isInside(key) ? this.whole.remove(rt, key) : null;
  }

  clear(): void {
    const gone = new Set(this.entries());
    this.whole.drop(gone);
  }

  drop(gone: Set<Entry>): void {
    this.whole.drop(gone);
  }

  entries(): Entry[] {
    const found = this.whole.entries().filter((e) => (this.low.key === undefined && this.high.key === undefined) || this.isInside(e.key));
    return this.isReversed ? found.reverse() : found;
  }
}

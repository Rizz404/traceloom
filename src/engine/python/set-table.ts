import type { Key } from "./values";

interface Entry {
  key: Key;
  hash: bigint;
}

const REMOVED = Symbol("removed");
const LINEAR_PROBES = 9;
const WORD = (1n << 64n) - 1n;

/**
 * The hash table of CPython's set (Objects/setobject.c), kept only for its order: learners see
 * `{3, 1, 2}` printed as `{1, 2, 3}`. tests/engine/python/parity.test.ts compares the two.
 */
export class SetTable {
  private slots: (Entry | typeof REMOVED | undefined)[] = Array(8).fill(undefined);
  /** Used slots, with and without the removed ones. */
  private fill = 0;
  private used = 0;
  private finger = 0;
  private collided = false;
  /** Whether the order depends on the version of Python. */
  loose = false;

  private get mask(): number {
    return this.slots.length - 1;
  }

  private *probe(hash: bigint): Generator<number> {
    const mask = BigInt(this.mask);
    let perturb = hash & WORD;
    let at = perturb & mask;
    for (;;) {
      const from = Number(at);
      const probes = from + LINEAR_PROBES <= this.mask ? LINEAR_PROBES : 0;
      for (let i = 0; i <= probes; i++) yield from + i;
      perturb >>= 5n;
      at = (at * 5n + 1n + perturb) & mask;
    }
  }

  /** Returns whether the entry took a new slot instead of a removed one. */
  private place(entry: Entry): boolean {
    let removed = -1;
    for (const i of this.probe(entry.hash)) {
      if (this.slots[i] === REMOVED) removed = i;
      if (this.slots[i] !== undefined) {
        this.collided = true;
        continue;
      }
      this.slots[removed < 0 ? i : removed] = entry;
      this.used++;
      if (removed < 0) this.fill++;
      return removed < 0;
    }
    return false;
  }

  private resize(minimum: number): void {
    let size = 8;
    while (size <= minimum) size *= 2;
    const entries = this.entries();
    this.slots = Array(size).fill(undefined);
    this.fill = this.used = 0;
    for (const e of entries) this.place(e);
  }

  private entries(): Entry[] {
    return this.slots.filter((s): s is Entry => typeof s === "object");
  }

  /** The key must not be in the table yet. */
  add(key: Key, hash: bigint): void {
    if (this.place({ key, hash }) && this.fill * 5 >= this.mask * 3) this.resize(this.used * 4);
  }

  delete(key: Key, hash: bigint): void {
    for (const i of this.probe(hash)) {
      const slot = this.slots[i];
      if (typeof slot !== "object" || slot.key !== key) continue;
      this.slots[i] = REMOVED;
      this.used--;
      return;
    }
  }

  /** Makes room for the elements of another set or dict, as an update does. */
  reserve(count: number): void {
    if ((this.fill + count) * 5 >= this.mask * 3) this.resize((this.used + count) * 2);
  }

  /** Python 3.12 and 3.15 order the clashing values of a constant literal differently. */
  fromConstants(): void {
    this.loose = this.collided;
  }

  /** Drops the removed slots once they are more than a quarter, after a difference. */
  compact(): void {
    if (this.fill - this.used > this.mask / 4) this.resize(this.used * 4);
  }

  /** The key `pop()` takes next. */
  next(): Key {
    let i = this.finger & this.mask;
    while (typeof this.slots[i] !== "object") i = (i + 1) & this.mask;
    this.finger = i + 1;
    return (this.slots[i] as Entry).key;
  }

  /** Whether the table can be copied slot by slot into an empty one of the same size. */
  copyInto(other: SetTable): boolean {
    if (other.fill || other.mask !== this.mask || this.fill !== this.used) return false;
    other.slots = [...this.slots];
    other.fill = other.used = this.used;
    return true;
  }

  keys(): Key[] {
    return this.entries().map((e) => e.key);
  }
}

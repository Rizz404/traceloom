import { boxKind } from "./check";
import { lib } from "./library";
import { compareFloats, long } from "./numbers";
import type { Natives } from "./natives";
import type { Runtime } from "./runtime";
import { HashTable } from "./tables";
import { type ArrayType, ClassType, core, DOUBLE, INT, LONG, type Type } from "./types";
import { Arr, CollectorObj, Fn, IterObj, MapObj, Opt, Seq, SetObj, StreamObj, type Value } from "./values";

type Name = "Stream" | "IntStream" | "LongStream" | "DoubleStream";

const elementTypes: Record<string, Type> = { IntStream: INT, LongStream: LONG, DoubleStream: DOUBLE };

/** A stream over values that are only read when something asks for them. */
export function iterate(rt: Runtime, name: string, source: () => Iterable<Value>): StreamObj {
  function* walk(): Generator<Value> {
    for (const v of source()) {
      rt.tick(3);
      yield v;
    }
  }
  return new StreamObj(lib(name), walk());
}

function open(rt: Runtime, s: StreamObj): Iterator<Value> & Iterable<Value> {
  if (s.isUsed) rt.fail("IllegalStateException", "stream has already been operated upon or closed");
  s.isUsed = true;
  return s.items as Iterator<Value> & Iterable<Value>;
}

const call = (rt: Runtime, f: Value) => {
  if (!(f instanceof Fn)) return rt.fail("NullPointerException");
  return (...args: Value[]) => f.run(args);
};

function all(rt: Runtime, s: StreamObj): Value[] {
  const out: Value[] = [];
  for (const v of open(rt, s)) rt.checkSize(out.push(v));
  return out;
}

const boxed = (rt: Runtime, name: string, v: Value): Value => (elementTypes[name] ? rt.box(boxKind(elementTypes[name]), v as number) : v);
const optional = (rt: Runtime, name: string, v: Value | undefined) =>
  new Opt(lib(`Optional${name.replace("Stream", "")}`), v === undefined ? undefined : boxed(rt, name, v));
const locked = (items: Value[]): Seq => {
  const out = new Seq(lib("ArrayList"), items);
  out.lock = "all";
  return out;
};

/** Adds doubles with a correction for lost digits, as DoubleStream does. */
function sumDoubles(values: Iterable<number>): number {
  let [sum, lost, simple] = [0, 0, 0];
  for (const v of values) {
    simple += v;
    const y = v - lost;
    const t = sum + y;
    lost = t - sum - y;
    sum = t;
  }
  const result = sum - lost;
  return Number.isNaN(result) && Math.abs(simple) === Infinity ? simple : result;
}

const total = (name: string, values: Value[]): Value =>
  name === "DoubleStream" ? sumDoubles(values as number[]) : name === "LongStream" ? long((values as bigint[]).reduce((a, b) => a + b, 0n)) : (values as number[]).reduce((a, b) => (a + b) | 0, 0);

const order = (rt: Runtime, name: string, c: Value) => (a: Value, b: Value) => (name === "Stream" ? rt.compare(c, a, b) : name === "DoubleStream" ? compareFloats(a as number, b as number) : a === b ? 0 : (a as number) < (b as number) ? -1 : 1);

function sortedValues(rt: Runtime, name: string, values: Value[], c: Value): Value[] {
  return name === "Stream" ? rt.sorted(values, c) : values.sort(order(rt, name, null));
}

function distinct(rt: Runtime, name: string, values: Iterable<Value>): () => Generator<Value> {
  return function* () {
    const seen = new HashTable();
    for (const v of values) {
      const key = boxed(rt, name, v);
      if (seen.find(rt, key)) continue;
      seen.add(rt, key, null);
      yield v;
    }
  };
}

function extreme(rt: Runtime, name: string, c: Value, sign: number) {
  return (values: Value[]) => (values.length ? values.reduce((a, b) => (order(rt, name, c)(b, a) * sign > 0 || (sign > 0 && order(rt, name, c)(b, a) === 0) ? b : a)) : undefined);
}

function common(name: Name): Natives {
  const own: Natives = {
    filter: (rt, s, [f]) => {
      const [values, test] = [open(rt, s), call(rt, f)];
      return iterate(rt, name, function* () {
        for (const v of values) if (test(v)) yield v;
      });
    },
    map: (rt, s, [f]) => mapped(rt, s, f, name),
    mapToObj: (rt, s, [f]) => mapped(rt, s, f, "Stream"),
    mapToInt: (rt, s, [f]) => mapped(rt, s, f, "IntStream"),
    mapToLong: (rt, s, [f]) => mapped(rt, s, f, "LongStream"),
    mapToDouble: (rt, s, [f]) => mapped(rt, s, f, "DoubleStream"),
    boxed: (rt, s) => {
      const values = open(rt, s);
      return iterate(rt, "Stream", function* () {
        for (const v of values) yield boxed(rt, name, v);
      });
    },
    asLongStream: (rt, s) => {
      const values = open(rt, s);
      return iterate(rt, "LongStream", function* () {
        for (const v of values) yield BigInt(v as number);
      });
    },
    asDoubleStream: (rt, s) => {
      const values = open(rt, s);
      return iterate(rt, "DoubleStream", () => values);
    },
    flatMap: (rt, s, [f]) => {
      const [values, make] = [open(rt, s), call(rt, f)];
      return iterate(rt, name, function* () {
        for (const v of values) {
          const inner = make(v);
          if (inner instanceof StreamObj) yield* open(rt, inner);
        }
      });
    },
    distinct: (rt, s) => iterate(rt, name, distinct(rt, name, open(rt, s))),
    sorted: (rt, s, [c]) => {
      const values = new StreamObj(lib(name), open(rt, s));
      return iterate(rt, name, () => sortedValues(rt, name, all(rt, values), c ?? null));
    },
    peek: (rt, s, [f]) => {
      const [values, look] = [open(rt, s), call(rt, f)];
      return iterate(rt, name, function* () {
        for (const v of values) {
          look(v);
          yield v;
        }
      });
    },
    limit: (rt, s, [n]: bigint[]) => {
      const values = open(rt, s);
      if (n < 0n) rt.fail("IllegalArgumentException", String(n));
      return iterate(rt, name, function* () {
        for (let left = n; left > 0n; left--) {
          const next = values.next();
          if (next.done) return;
          yield next.value;
        }
      });
    },
    skip: (rt, s, [n]: bigint[]) => {
      const values = open(rt, s);
      if (n < 0n) rt.fail("IllegalArgumentException", String(n));
      return iterate(rt, name, function* () {
        let left = n;
        for (const v of values) if (left > 0n) left--;
          else yield v;
      });
    },
    takeWhile: (rt, s, [f]) => {
      const [values, test] = [open(rt, s), call(rt, f)];
      return iterate(rt, name, function* () {
        for (const v of values) {
          if (!test(v)) return;
          yield v;
        }
      });
    },
    dropWhile: (rt, s, [f]) => {
      const [values, test] = [open(rt, s), call(rt, f)];
      return iterate(rt, name, function* () {
        let isDropping = true;
        for (const v of values) if (!(isDropping &&= test(v) as boolean)) yield v;
      });
    },
    forEach: (rt, s, [f]) => {
      const act = call(rt, f);
      for (const v of open(rt, s)) act(v);
    },
    "toArray()": (rt, s) => new Arr(elementTypes[name] ?? new ClassType(core.Object), all(rt, s)),
    "toArray(IntFunction)": (rt, s, [make]) => {
      const values = all(rt, s);
      return new Arr((call(rt, make)(values.length) as Arr).of as Type | ArrayType, values);
    },
    count: (rt, s) => BigInt(all(rt, s).length),
    sum: (rt, s) => total(name, all(rt, s)),
    average: (rt, s) => {
      const values = all(rt, s);
      const sum = name === "DoubleStream" ? sumDoubles(values as number[]) : Number((values as number[]).reduce((a, b) => a + BigInt(b), 0n));
      return optional(rt, "DoubleStream", values.length ? sum / values.length : undefined);
    },
    min: (rt, s, [c]) => optional(rt, name, extreme(rt, name, c ?? null, -1)(all(rt, s))),
    max: (rt, s, [c]) => optional(rt, name, extreme(rt, name, c ?? null, 1)(all(rt, s))),
    reduce: (rt, s, args: Value[]) => {
      const values = open(rt, s);
      const isOpen = args.length === 1;
      const f = call(rt, args[isOpen ? 0 : 1]);
      let result: Value | undefined = isOpen ? undefined : args[0];
      for (const v of values) result = result === undefined ? v : f(result, v);
      return isOpen ? optional(rt, name, result) : result!;
    },
    anyMatch: (rt, s, [f]) => some(rt, s, f, true),
    allMatch: (rt, s, [f]) => !some(rt, s, f, false),
    noneMatch: (rt, s, [f]) => !some(rt, s, f, true),
    findFirst: (rt, s) => found(rt, s),
    findAny: (rt, s) => found(rt, s),
    iterator: (rt, s) => {
      const values = open(rt, s);
      let next = values.next();
      return new IterObj(
        () => !next.done,
        () => {
          if (next.done) return rt.fail("NoSuchElementException");
          const { value } = next;
          next = values.next();
          return value;
        },
      );
    },
    toList: (rt, s) => locked(all(rt, s)),
    collect: (rt, s, [c]: CollectorObj[]) => {
      let state = c.start();
      for (const v of open(rt, s)) state = c.add(state, v);
      return c.finish(state);
    },
    of: (rt, _, [a]: Arr[]) => iterate(rt, name, () => a.items),
    empty: (rt) => iterate(rt, name, () => []),
    iterate: (rt, _, args: Value[]) => {
      const f = call(rt, args.at(-1)!);
      const test = args.length === 3 ? call(rt, args[1]) : null;
      return iterate(rt, name, function* () {
        for (let v = args[0]; !test || test(v); v = f(v)) yield v;
      });
    },
    generate: (rt, _, [f]) => {
      const make = call(rt, f);
      return iterate(rt, name, function* () {
        while (true) yield make();
      });
    },
    concat: (rt, _, [a, b]: StreamObj[]) => {
      const [first, second] = [open(rt, a), open(rt, b)];
      return iterate(rt, name, function* () {
        yield* first;
        yield* second;
      });
    },
    range: (rt, _, [a, b]) => ranged(rt, name, a, b, false),
    rangeClosed: (rt, _, [a, b]) => ranged(rt, name, a, b, true),
  };
  function found(rt: Runtime, s: StreamObj): Value {
    const next = open(rt, s).next();
    if (!next.done && next.value === null) rt.fail("NullPointerException");
    return optional(rt, name, next.done ? undefined : next.value);
  }
  return Object.fromEntries(Object.entries(own).map(([key, code]) => [`${name}.${key}`, code]));
}

function ranged(rt: Runtime, name: string, from: number | bigint, to: number | bigint, isClosed: boolean): StreamObj {
  return iterate(rt, name, function* () {
    for (let i = from; isClosed ? i <= to : i < to; i++) yield i;
  });
}

function some(rt: Runtime, s: StreamObj, f: Value, wanted: boolean): boolean {
  const test = call(rt, f);
  for (const v of open(rt, s)) if (test(v) === wanted) return true;
  return false;
}

function mapped(rt: Runtime, s: StreamObj, f: Value, to: Name): StreamObj {
  const [values, change] = [open(rt, s), call(rt, f)];
  return iterate(rt, to, function* () {
    for (const v of values) yield change(v);
  });
}

export const streamNatives: Natives = { ...common("Stream"), ...common("IntStream"), ...common("LongStream"), ...common("DoubleStream") };

// --------------------------------------------------------------- collectors

const collector = <S>(start: () => S, add: (state: S, v: Value) => S, finish: (state: S) => Value) =>
  new CollectorObj(start, add as (state: unknown, v: Value) => unknown, finish as (state: unknown) => Value);

const listing = (rt: Runtime, finish: (items: Value[]) => Value) =>
  collector<Value[]>(
    () => [],
    (items, v) => {
      rt.checkSize(items.push(v));
      return items;
    },
    finish,
  );

const inList = (items: Value[]) => new Seq(lib("ArrayList"), items);

const joining: Natives[string] = (rt, _, [by, before, after]: Value[]) => {
  const text = (v: Value | undefined) => (v === undefined ? "" : rt.toText(v));
  return listing(rt, (items) => {
    let out = text(before);
    items.forEach((v, i) => {
      out += (i ? text(by) : "") + rt.toText(v);
      rt.checkText(out.length);
    });
    return rt.str(out + text(after));
  });
};

const summing =
  (name: Name, isAverage = false): Natives[string] =>
  (rt, _, [f]) => {
    const pick = call(rt, f);
    return listing(rt, (items) => {
      const values = items.map((v) => pick(v));
      if (!isAverage) return boxed(rt, name, total(name, values));
      const sum = name === "DoubleStream" ? sumDoubles(values as number[]) : Number((values as number[]).reduce((a, b) => a + BigInt(b), 0n));
      return rt.box("Double", values.length ? sum / values.length : 0);
    });
  };

/** Puts elements into groups and collects each group on its own. */
function grouping(rt: Runtime, f: Value, make: () => MapObj, inner: CollectorObj): CollectorObj {
  const key = call(rt, f);
  return collector(
    make,
    (map, v) => {
      const k = key(v);
      if (k === null) rt.fail("NullPointerException", "element cannot be mapped to a null key");
      const entry = map.table.find(rt, k) ?? map.table.add(rt, k, inner.start() as Value, true);
      entry.value = inner.add(entry.value, v) as Value;
      return map;
    },
    (map) => {
      for (const e of map.table.entries()) e.value = inner.finish(e.value);
      return map;
    },
  );
}

const newMap = () => new MapObj(lib("HashMap"), new HashTable());
const toList = (rt: Runtime) => listing(rt, inList);

/** `partitioningBy` always has both groups, false first. */
function partition(rt: Runtime, f: Value, inner: CollectorObj): CollectorObj {
  const test = call(rt, f);
  return collector(
    () => [inner.start(), inner.start()],
    (groups, v) => {
      const at = test(v) ? 1 : 0;
      groups[at] = inner.add(groups[at], v);
      return groups;
    },
    (groups) => {
      const map = newMap();
      groups.forEach((g, i) => map.table.add(rt, rt.box("Boolean", i === 1), inner.finish(g)));
      return map;
    },
  );
}

const best = (sign: number): Natives[string] => (rt, _, [c]) => listing(rt, (items) => optional(rt, "Stream", extreme(rt, "Stream", c, sign)(items)));

export const collectorNatives: Natives = {
  "Collectors.toList": toList,
  "Collectors.toUnmodifiableList": (rt) => listing(rt, locked),
  "Collectors.toSet": (rt) =>
    listing(rt, (items) => {
      const out = new SetObj(lib("HashSet"), new HashTable());
      for (const v of items) if (!out.table.find(rt, v)) out.table.add(rt, v, null);
      return out;
    }),
  "Collectors.toCollection": (rt, _, [make]) =>
    listing(rt, (items) => {
      const out = call(rt, make)();
      const add = lib("Collection").methods.find((m) => m.name === "add")!;
      for (const v of items) rt.callMethod(add, out, [v]);
      return out;
    }),
  "Collectors.joining": joining,
  "Collectors.counting": (rt) => collector(() => 0, (n: number) => n + 1, (n) => rt.box("Long", BigInt(n))),
  "Collectors.summingInt": summing("IntStream"),
  "Collectors.summingLong": summing("LongStream"),
  "Collectors.summingDouble": summing("DoubleStream"),
  "Collectors.averagingInt": summing("IntStream", true),
  "Collectors.averagingDouble": summing("DoubleStream", true),
  "Collectors.minBy": best(-1),
  "Collectors.maxBy": best(1),
  "Collectors.mapping": (rt, _, [f, c]: Value[]) => {
    const [change, inner] = [call(rt, f), c as CollectorObj];
    return new CollectorObj(inner.start, (state, v) => inner.add(state, change(v)), inner.finish);
  },
  "Collectors.filtering": (rt, _, [f, c]: Value[]) => {
    const [test, inner] = [call(rt, f), c as CollectorObj];
    return new CollectorObj(inner.start, (state, v) => (test(v) ? inner.add(state, v) : state), inner.finish);
  },
  "Collectors.groupingBy(Function)": (rt, _, [f]) => grouping(rt, f, newMap, toList(rt)),
  "Collectors.groupingBy(Function,Collector)": (rt, _, [f, c]) => grouping(rt, f, newMap, c),
  "Collectors.groupingBy(Function,Supplier,Collector)": (rt, _, [f, make, c]) => grouping(rt, f, () => call(rt, make)() as MapObj, c),
  "Collectors.partitioningBy(Predicate)": (rt, _, [f]) => partition(rt, f, toList(rt)),
  "Collectors.partitioningBy(Predicate,Collector)": (rt, _, [f, c]) => partition(rt, f, c),
  "Collectors.toMap": (rt, _, [k, v, merge, make]: Value[]) => {
    const [key, value] = [call(rt, k), call(rt, v)];
    return collector(
      () => (make ? (call(rt, make)() as MapObj) : newMap()),
      (map, item) => {
        const [own, mine] = [key(item), value(item)];
        if (mine === null) rt.fail("NullPointerException");
        const known = map.table.find(rt, own);
        if (!known) map.table.add(rt, own, mine, Boolean(merge));
        else if (merge) known.value = call(rt, merge)(known.value, mine);
        else rt.fail("IllegalStateException", `Duplicate key ${rt.toText(own)} (attempted merging values ${rt.toText(known.value)} and ${rt.toText(mine)})`);
        return map;
      },
      (map) => map,
    );
  },
};

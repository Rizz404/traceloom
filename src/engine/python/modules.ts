import { native, types } from "./builtins";
import type { PythonInterpreter } from "./interpreter";
import { bitLength, divideHalfEven, exp, floatRepr, hypotenuse, logarithm, power, squareRoot } from "./numbers";
import { Cls, Hint, Inst, Iter, List, Module, type Native, type NativeRun, Ranked, Tuple, type Value } from "./values";

type Runtime = PythonInterpreter;
type Table = Record<string, [string, NativeRun]>;

const natives = (table: Table): [string, Value][] =>
  Object.entries(table).map(([name, [parameters, run]]) => [name, native(name, parameters, run)]);

function define(name: string, table: Table, values: Record<string, Value> = {}): void {
  types.modules.set(name, new Module(name, new Map([...Object.entries(values), ...natives(table)])));
}

const { deque, defaultdict, Counter, OrderedDict } = types;
define("collections", {}, { deque, defaultdict, Counter, OrderedDict });

const hints = `Any Callable ClassVar Collection Counter DefaultDict Deque Dict Final FrozenSet Generic Hashable
Iterable Iterator List Literal Mapping MutableMapping MutableSequence Never NoReturn Optional OrderedDict
Protocol Self Sequence Set Sized Tuple Type TypeAlias TypeVar Union`.split(/\s+/);
const typing = Object.fromEntries(hints.map((name) => [name, new Hint(name)]));
define("typing", {}, typing);
define("collections.abc", {}, typing);
define("__future__", {}, { annotations: new Hint("annotations") });

// -------------------------------------------------------------------- heapq

const heap = (rt: Runtime, v: Value) =>
  v instanceof List ? v : rt.fail("TypeError", `heap argument must be a list, not ${rt.typeOf(v).name}`);

/** Moves a value up to its place, like `_siftdown` in heapq.py. */
function rise(rt: Runtime, items: Value[], start: number, at: number): void {
  const value = items[at];
  while (at > start) {
    const parent = (at - 1) >> 1;
    if (!rt.less(value, items[parent])) break;
    items[at] = items[parent];
    at = parent;
  }
  items[at] = value;
}

/** Fills a hole from below, then lets the value rise, like `_siftup` in heapq.py. */
function sink(rt: Runtime, items: Value[], at: number): void {
  const start = at;
  const value = items[at];
  for (let child = 2 * at + 1; child < items.length; child = 2 * at + 1) {
    if (child + 1 < items.length && !rt.less(items[child], items[child + 1])) child++;
    items[at] = items[child];
    at = child;
  }
  items[at] = value;
  rise(rt, items, start, at);
}

function replaceTop(rt: Runtime, h: List, value: Value): Value {
  const [top] = h.items;
  h.items[0] = value;
  sink(rt, h.items, 0);
  rt.mutated(h);
  return top;
}

const best =
  (reverse: boolean): NativeRun =>
  (rt, [n, source, key]) => {
    const rank = key == null ? null : (v: Value) => rt.call(key, [v]);
    return new List(rt.sorted(rt.collect(source), rank, reverse).slice(0, Math.max(0, Number(rt.toInt(n)))));
  };

define("heapq", {
  heappush: [
    "heap item",
    (rt, [h, v]) => {
      const { items } = heap(rt, h);
      rt.checkSize(items.push(v));
      rise(rt, items, 0, items.length - 1);
      rt.mutated(h as List);
      return null;
    },
  ],
  heappop: [
    "heap",
    (rt, [h]) => {
      const list = heap(rt, h);
      const last = list.items.pop();
      if (last === undefined) return rt.fail("IndexError", "index out of range");
      if (list.items.length) return replaceTop(rt, list, last);
      rt.mutated(list);
      return last;
    },
  ],
  heapify: [
    "heap",
    (rt, [h]) => {
      const { items } = heap(rt, h);
      for (let i = (items.length >> 1) - 1; i >= 0; i--) sink(rt, items, i);
      rt.mutated(h as List);
      return null;
    },
  ],
  heappushpop: [
    "heap item",
    (rt, [h, v]) => {
      const list = heap(rt, h);
      return list.items.length && rt.less(list.items[0], v) ? replaceTop(rt, list, v) : v;
    },
  ],
  heapreplace: [
    "heap item",
    (rt, [h, v]) => {
      const list = heap(rt, h);
      return list.items.length ? replaceTop(rt, list, v) : rt.fail("IndexError", "index out of range");
    },
  ],
  nlargest: ["n= iterable= key?=", best(true)],
  nsmallest: ["n= iterable= key?=", best(false)],
});

// --------------------------------------------------------------------- math

const float =
  (run: (x: number) => number): NativeRun =>
  (rt, [v]) => {
    const x = rt.toFloat(v);
    const y = run(x);
    if (Number.isNaN(y) && !Number.isNaN(x)) rt.fail("ValueError", "math domain error");
    if (!Number.isFinite(y) && Number.isFinite(x)) rt.fail("OverflowError", "math range error");
    return y;
  };

const toWhole =
  (run: (x: number) => number): NativeRun =>
  (rt, [v]) =>
    typeof v === "number" ? rt.truncate(Number.isFinite(v) ? run(v) : v) : (rt.toFloat(v), rt.toInt(v));

function log(rt: Runtime, v: Value, base: "e" | 2 | 10): number {
  if (typeof v === "bigint" && v > 0n) return logarithm(v, base);
  const x = typeof v === "bigint" ? 0 : rt.toFloat(v);
  if (x > 0 && x < Infinity) return logarithm(x, base);
  if (x > 0 || Number.isNaN(x)) return x;
  return rt.fail("ValueError", `expected a positive input${typeof v === "number" ? `, got ${floatRepr(x)}` : ""}`);
}

const gcd = (rt: Runtime, a: bigint, b: bigint): bigint => {
  while (b) {
    rt.tick(1 + bitLength(b) / 64);
    [a, b] = [b, a % b];
  }
  return a < 0n ? -a : a;
};

const whole = (rt: Runtime, v: Value, name: string, message = `${name} must be a non-negative integer`): bigint => {
  const n = rt.toInt(v);
  return n < 0n ? rt.fail("ValueError", message) : n;
};

/** `n * (n - 1) * ...` with `k` factors. */
function falling(rt: Runtime, n: bigint, k: bigint): bigint {
  let product: Value = 1n;
  for (let i = 0n; i < k; i++) {
    rt.tick();
    product = rt.binary("*", product, n - i);
  }
  return product as bigint;
}

const factorial = (rt: Runtime, n: bigint) => falling(rt, n, n);

define(
  "math",
  {
    floor: ["x", toWhole(Math.floor)],
    ceil: ["x", toWhole(Math.ceil)],
    trunc: ["x", toWhole(Math.trunc)],
    fabs: ["x", float(Math.abs)],
    exp: ["x", float(exp)],
    sin: ["x", float(Math.sin)],
    cos: ["x", float(Math.cos)],
    tan: ["x", float(Math.tan)],
    degrees: ["x", float((x) => x * (180 / Math.PI))],
    radians: ["x", float((x) => x * (Math.PI / 180))],
    atan2: ["y x", (rt, [y, x]) => Math.atan2(rt.toFloat(y), rt.toFloat(x))],
    sqrt: [
      "x",
      (rt, [v]) => {
        const x = rt.toFloat(v);
        return x < 0 ? rt.fail("ValueError", `expected a nonnegative input, got ${floatRepr(x)}`) : Math.sqrt(x);
      },
    ],
    pow: [
      "x y",
      (rt, [a, b]) => {
        const [x, e] = [rt.toFloat(a), rt.toFloat(b)];
        const y = power(x, e);
        if (Number.isFinite(y) || !Number.isFinite(x) || !Number.isFinite(e)) return y;
        return Number.isNaN(y) || !x ? rt.fail("ValueError", "math domain error") : rt.fail("OverflowError", "math range error");
      },
    ],
    log: [
      "x base?",
      (rt, [v, base]) => base === undefined ? log(rt, v, "e") : (rt.binary("/", log(rt, v, "e"), log(rt, base, "e"))),
    ],
    log2: ["x", (rt, [v]) => log(rt, v, 2)],
    log10: ["x", (rt, [v]) => log(rt, v, 10)],
    hypot: ["*xs", (rt, _, rest) => hypotenuse(rest.map((v) => rt.toFloat(v)))],
    dist: [
      "p q",
      (rt, [p, q]) => {
        const [a, b] = [p, q].map((v) => rt.collect(v).map((x) => rt.toFloat(x)));
        if (a.length !== b.length) rt.fail("ValueError", "both points must have the same number of dimensions");
        return hypotenuse(a.map((x, i) => x - b[i]));
      },
    ],
    isnan: ["x", (rt, [v]) => Number.isNaN(rt.toFloat(v))],
    isinf: ["x", (rt, [v]) => Math.abs(rt.toFloat(v)) === Infinity],
    isfinite: ["x", (rt, [v]) => Number.isFinite(rt.toFloat(v))],
    isclose: [
      "a b * rel_tol? abs_tol?",
      (rt, [a, b, rel = 1e-9, abs = 0]) => {
        const [x, y] = [rt.toFloat(a), rt.toFloat(b)];
        if (x === y) return true;
        const size = Math.max(Math.abs(x), Math.abs(y));
        return size < Infinity && Math.abs(x - y) <= Math.max(rt.toFloat(rel) * size, rt.toFloat(abs));
      },
    ],
    isqrt: [
      "n",
      (rt, [v]) => {
        const n = whole(rt, v, "n", "isqrt() argument must be nonnegative");
        return squareRoot(n, () => rt.tick(1 + bitLength(n) / 64));
      },
    ],
    gcd: ["*ns", (rt, _, rest) => rest.reduce<bigint>((a, b) => gcd(rt, a, rt.toInt(b)), 0n)],
    lcm: [
      "*ns",
      (rt, _, rest) =>
        rest.reduce<bigint>((a, v) => {
          const b = rt.toInt(v);
          const n = a && b ? (a / gcd(rt, a, b)) * b : 0n;
          return rt.sized(n < 0n ? -n : n);
        }, 1n),
    ],
    factorial: ["n", (rt, [v]) => factorial(rt, whole(rt, v, "n", "factorial() not defined for negative values"))],
    perm: [
      "n k?",
      (rt, [n, k]) => {
        const [a, b] = [whole(rt, n, "n"), k == null ? whole(rt, n, "n") : whole(rt, k, "k")];
        return b > a ? 0n : falling(rt, a, b);
      },
    ],
    comb: [
      "n k",
      (rt, [n, k]) => {
        const [a, b] = [whole(rt, n, "n"), whole(rt, k, "k")];
        if (b > a) return 0n;
        const small = a - b < b ? a - b : b;
        return divideHalfEven(falling(rt, a, small), factorial(rt, small));
      },
    ],
    prod: [
      "iterable * start?",
      (rt, [v, start = 1n]) => rt.collect(v, true).reduce((a, b) => rt.binary("*", a, b), start),
    ],
  },
  { pi: Math.PI, e: Math.E, tau: 2 * Math.PI, inf: Infinity, nan: NaN },
);

// ---------------------------------------------------------------- functools

/** A function that remembers its results, up to `max` of them. */
function remember(fn: Value, max: number | null): Native {
  const known = new Map<unknown, Value>();
  let hits = 0;
  let misses = 0;
  const cached = native(functionName(fn), "*args **", (rt, _, args, named) => {
    const parts = [...args, ...[...named].map(([k, v]) => new Tuple([k, v]))];
    const key = rt.keyOf(new Tuple([BigInt(args.length), ...parts]));
    const old = known.get(key);
    if (old !== undefined) {
      hits++;
      known.delete(key);
      known.set(key, old);
      return old;
    }
    misses++;
    const value = rt.call(fn, args, named);
    if (max === 0) return value;
    known.set(key, value);
    rt.checkSize(known.size);
    if (max !== null && known.size > max) known.delete(known.keys().next().value);
    return value;
  });
  cached.members = new Map([
    [
      "cache_clear",
      native("cache_clear", "", () => {
        known.clear();
        hits = misses = 0;
        return null;
      }),
    ],
    [
      "cache_info",
      native("cache_info", "", () => {
        const cls = new Cls("CacheInfo", types.object);
        const text = `CacheInfo(hits=${hits}, misses=${misses}, maxsize=${max ?? "None"}, currsize=${known.size})`;
        cls.attrs.set("__repr__", native("__repr__", "", () => text));
        for (const [name, n] of Object.entries({ hits, misses, currsize: known.size })) cls.attrs.set(name, BigInt(n));
        return new Inst(cls);
      }),
    ],
  ]);
  return cached;
}

const functionName = (fn: Value) => (fn !== null && typeof fn === "object" && "name" in fn ? String(fn.name) : "function");

define("functools", {
  cache: ["fn", (_, [fn]) => remember(fn, null)],
  lru_cache: [
    "maxsize?= typed?=",
    (rt, [size = 128n]) => {
      if (size === null || typeof size === "bigint") {
        const max = size === null ? null : Math.max(0, Number(size));
        return native("lru_cache", "fn", (_, [fn]) => remember(fn, max));
      }
      return rt.typeOf(size).name === "function" ? remember(size, 128) : rt.fail("TypeError", "Expected first argument to be an integer, a callable, or None");
    },
  ],
  reduce: [
    "fn iterable start?=",
    (rt, [fn, source, start]) => {
      const values = rt.iterate(source);
      let total = start;
      if (total === undefined) {
        const first = values.next();
        if (first.done) return rt.fail("TypeError", "reduce() of empty iterable with no initial value");
        total = first.value;
      }
      for (const v of values) total = rt.call(fn, [total, v]);
      return total;
    },
  ],
  partial: [
    "fn *args **",
    (_, [fn], first, preset) =>
      native("partial", "*args **", (rt, __, args, named) => rt.call(fn, [...first, ...args], new Map([...preset, ...named]))),
  ],
  cmp_to_key: ["fn", (_, [fn]) => native("K", "obj", (__, [v]) => new Ranked(v, fn))],
});

// ---------------------------------------------------------------- itertools

type Steps = (rt: Runtime, args: Value[], rest: Value[]) => Generator<Value>;

const lazy =
  (name: string, steps: Steps): NativeRun =>
  (rt, args, rest) =>
    new Iter(`itertools.${name}`, steps(rt, args, rest));

/** Picks `size` positions out of `n`; `next` gives the positions allowed after the ones picked. */
function* choose(rt: Runtime, pool: Value[], size: number, next: (picked: number[]) => Iterable<number>, picked: number[] = []): Generator<Value> {
  rt.tick();
  if (picked.length === size) {
    yield new Tuple(picked.map((i) => pool[i]));
    return;
  }
  for (const i of next(picked)) yield* choose(rt, pool, size, next, [...picked, i]);
}

const from = (start: number, end: number) => Array.from({ length: Math.max(0, end - start) }, (_, i) => start + i);

const choosing =
  (name: string, next: (picked: number[], n: number) => number[]): NativeRun =>
  (rt, [source, r]) => {
    const pool = rt.collect(source);
    const size = r == null ? pool.length : Number(whole(rt, r, "r"));
    if (size > pool.length && name !== "combinations_with_replacement") return new Iter(name, [].values());
    // Deeper than any real use, and each level is a nested call of the host.
    rt.checkSize(size * 20);
    return new Iter(`itertools.${name}`, choose(rt, pool, size, (picked) => next(picked, pool.length)));
  };

const chain: Steps = function* (rt, _, rest) {
  for (const source of rest) yield* rt.iterate(source);
};

define("itertools", {
  permutations: ["iterable r?=", choosing("permutations", (picked, n) => from(0, n).filter((i) => !picked.includes(i)))],
  combinations: ["iterable r=", choosing("combinations", (picked, n) => from((picked.at(-1) ?? -1) + 1, n))],
  combinations_with_replacement: ["iterable r=", choosing("combinations_with_replacement", (picked, n) => from(picked.at(-1) ?? 0, n))],
  product: [
    "*iterables repeat?",
    (rt, [repeat = 1n], rest) => {
      const times = Number(whole(rt, repeat, "repeat"));
      rt.checkSize(times * Math.max(1, rest.length) * 20);
      const once = rest.map((v) => rt.collect(v));
      const pools = Array.from({ length: times }, () => once).flat();
      const steps = function* (row: Value[]): Generator<Value> {
        rt.tick();
        if (row.length === pools.length) yield new Tuple(row);
        else for (const v of pools[row.length]) yield* steps([...row, v]);
      };
      return new Iter("itertools.product", steps([]));
    },
  ],
  accumulate: [
    "iterable fn?= * initial?",
    lazy("accumulate", function* (rt, [source, fn, initial]) {
      let total: Value | undefined = initial ?? undefined;
      if (total !== undefined) yield total;
      for (const v of rt.iterate(source)) {
        total = total === undefined ? v : fn == null ? rt.binary("+", total, v) : rt.call(fn, [total, v]);
        yield total;
      }
    }),
  ],
  chain: ["*iterables", lazy("chain", chain)],
  count: [
    "start?= step?=",
    lazy("count", function* (rt, [start = 0n, step = 1n]) {
      for (let n = start; ; n = rt.binary("+", n, step)) {
        rt.tick();
        yield n;
      }
    }),
  ],
  cycle: [
    "iterable",
    lazy("cycle", function* (rt, [source]) {
      const items = rt.collect(source);
      while (items.length)
        for (const v of items) {
          rt.tick();
          yield v;
        }
    }),
  ],
  repeat: [
    "object times?=",
    lazy("repeat", function* (rt, [v, times]) {
      for (let i = 0n; times === undefined || i < rt.toInt(times); i++) {
        rt.tick();
        yield v;
      }
    }),
  ],
  islice: [
    "iterable a b? c?",
    lazy("islice", function* (rt, [source, a, b, c]) {
      const [start, stop, step] = b === undefined ? [null, a, null] : [a, b, c ?? null];
      const values = rt.iterate(source);
      const end = stop === null ? Infinity : Number(whole(rt, stop, "stop"));
      const by = step === null ? 1 : Number(whole(rt, step, "step")) || rt.fail("ValueError", "Step for islice() must be a positive integer or None.");
      let next = start === null ? 0 : Number(whole(rt, start, "start"));
      for (let i = 0; i < end; i++) {
        const v = values.next();
        if (v.done) return;
        if (i !== next) continue;
        yield v.value;
        next += by;
      }
    }),
  ],
  takewhile: [
    "fn iterable",
    lazy("takewhile", function* (rt, [fn, source]) {
      for (const v of rt.iterate(source)) {
        if (!rt.truthy(rt.call(fn, [v]))) return;
        yield v;
      }
    }),
  ],
  dropwhile: [
    "fn iterable",
    lazy("dropwhile", function* (rt, [fn, source]) {
      let dropping = true;
      for (const v of rt.iterate(source)) if (!(dropping &&= rt.truthy(rt.call(fn, [v])))) yield v;
    }),
  ],
  pairwise: [
    "iterable",
    lazy("pairwise", function* (rt, [source]) {
      let before: Value | undefined;
      for (const v of rt.iterate(source)) {
        if (before !== undefined) yield new Tuple([before, v]);
        before = v;
      }
    }),
  ],
  zip_longest: [
    "*iterables fillvalue?",
    lazy("zip_longest", function* (rt, [fill = null], rest) {
      const sources = rest.map((v) => rt.iterate(v));
      for (;;) {
        const row = sources.map((s) => s.next());
        if (row.every((r) => r.done)) return;
        yield new Tuple(row.map((r) => (r.done ? fill : r.value)));
      }
    }),
  ],
  // shortcut: every group is read at once, so its iterator stays valid longer than in Python.
  groupby: [
    "iterable= key?=",
    lazy("groupby", function* (rt, [source, key]) {
      let group: Value[] = [];
      let current: Value = null;
      for (const v of rt.iterate(source)) {
        const k = key == null ? v : rt.call(key, [v]);
        if (group.length && !rt.equals(k, current)) {
          yield new Tuple([current, new Iter("itertools._grouper", rt.iterate(new List(group)))]);
          group = [];
        }
        if (!group.length) current = k;
        group.push(v);
      }
      if (group.length) yield new Tuple([current, new Iter("itertools._grouper", rt.iterate(new List(group)))]);
    }),
  ],
});

const { members } = types.modules.get("itertools")!;
(members.get("chain") as Native).members = new Map([
  ["from_iterable", native("from_iterable", "iterable", lazy("chain", (rt, [v]) => chain(rt, [], rt.collect(v))))],
]);

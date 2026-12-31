import { unsupported } from "./errors";
import { inspect } from "./inspect";
import type { Interpreter } from "./interpreter";
import {
  Arr,
  Cls,
  IterObj,
  isCallable,
  MapObj,
  Native,
  type NativeRun,
  Obj,
  SetObj,
  type Value,
} from "./values";

type Methods = Map<string, Native>;

/** Types the methods whose names also exist on Object, where inference gives up. */
const typed = (run: NativeRun): NativeRun => run;

const methods = (table: Record<string, NativeRun>): Methods =>
  new Map(Object.entries(table).map(([name, run]) => [name, new Native(name, run)]));

const callback = (rt: Interpreter, self: Value, args: Value[]) => {
  const fn = args[0];
  if (!isCallable(fn)) return rt.fail("TypeError", `${inspect(fn)} is not a function`);
  return (v: Value, i: number) => rt.call(fn, args[1], [v, i, self]);
};

const test = (rt: Interpreter, self: Value, args: Value[]) => {
  const run = callback(rt, self, args);
  return (v: Value, i: number) => Boolean(run(v, i));
};

const comparator = (rt: Interpreter, fn: Value) => {
  if (fn === undefined)
    return (a: Value, b: Value) => {
      const [x, y] = [rt.toText(a), rt.toText(b)];
      return x < y ? -1 : x > y ? 1 : 0;
    };
  if (!isCallable(fn))
    return rt.fail("TypeError", "The comparison function must be either a function or undefined");
  return (a: Value, b: Value) => rt.toNumber(rt.call(fn, undefined, [a, b]));
};

const optionalNumber = (rt: Interpreter, v: Value) => (v === undefined ? undefined : rt.toNumber(v));

const items = (self: Value): Value[] => (self as Arr).items;

function* pairs(source: Iterable<[Value, Value]>): Generator<Value> {
  for (const [k, v] of source) yield new Arr([k, v]);
}

/** Array methods that change the array in place. */
const mutating =
  (run: NativeRun): NativeRun =>
  (rt, self, args) => {
  if ((self as Arr).frozen)
    rt.fail("TypeError", "Cannot assign to read only property '0' of object '[object Array]'");
  const result = run(rt, self, args);
  rt.checkSize(items(self).length);
  rt.mutated(self as Arr);
  return result;
};

function flatten(rt: Interpreter, source: Value[], depth: number, out: Value[] = []): Value[] {
  source.forEach((v) => {
    rt.tick();
    if (v instanceof Arr && depth >= 1) flatten(rt, v.items, depth - 1, out);
    else rt.checkSize(out.push(v));
  });
  return out;
}

export const arrayMethods = methods({
  push(rt, self, args) {
    const arr = self as Arr;
    if (arr.frozen)
      rt.fail("TypeError", `Cannot add property ${arr.items.length}, object is not extensible`);
    for (const v of args) {
      rt.checkSize(arr.items.push(v));
      rt.itemWritten(arr, arr.items.length - 1, v);
    }
    return arr.items.length;
  },
  pop(rt, self) {
    const arr = self as Arr;
    if (arr.frozen) rt.fail("TypeError", "Cannot delete property of a frozen array");
    const v = arr.items.pop();
    rt.lengthChanged(arr);
    return v;
  },
  shift: mutating((_, self) => items(self).shift()),
  unshift: mutating((_, self, args) => items(self).unshift(...args)),
  splice: mutating((rt, self, args) => {
    const [start, count, ...added] = args;
    if (args.length === 0) return new Arr([]);
    const from = rt.toNumber(start);
    return new Arr(
      args.length === 1
        ? items(self).splice(from)
        : items(self).splice(from, rt.toNumber(count), ...added),
    );
  }),
  reverse: mutating((_, self) => {
    items(self).reverse();
    return self;
  }),
  sort: mutating((rt, self, args) => {
    items(self).sort(comparator(rt, args[0]));
    return self;
  }),
  fill: mutating((rt, self, args) => {
    items(self).fill(args[0], optionalNumber(rt, args[1]), optionalNumber(rt, args[2]));
    return self;
  }),
  slice: (rt, self, args) =>
    new Arr(items(self).slice(optionalNumber(rt, args[0]), optionalNumber(rt, args[1]))),
  concat(rt, self, args) {
    const out = items(self).slice();
    for (const v of args) {
      rt.checkSize(out.length + (v instanceof Arr ? v.items.length : 1));
      if (v instanceof Arr) for (const x of v.items) out.push(x);
      else out.push(v);
    }
    return new Arr(out);
  },
  flat: (rt, self, args) =>
    new Arr(flatten(rt, items(self), args[0] === undefined ? 1 : rt.toNumber(args[0]))),
  flatMap: (rt, self, args) => new Arr(flatten(rt, items(self).map(callback(rt, self, args)), 1)),
  map: (rt, self, args) => new Arr(items(self).map(callback(rt, self, args))),
  filter: (rt, self, args) => new Arr(items(self).filter(test(rt, self, args))),
  forEach: (rt, self, args) => void items(self).forEach(callback(rt, self, args)),
  find: (rt, self, args) => items(self).find(test(rt, self, args)),
  findIndex: (rt, self, args) => items(self).findIndex(test(rt, self, args)),
  findLast: (rt, self, args) => items(self).findLast(test(rt, self, args)),
  findLastIndex: (rt, self, args) => items(self).findLastIndex(test(rt, self, args)),
  some: (rt, self, args) => items(self).some(test(rt, self, args)),
  every: (rt, self, args) => items(self).every(test(rt, self, args)),
  reduce: (rt, self, args) => reduce(rt, self, args, "reduce"),
  reduceRight: (rt, self, args) => reduce(rt, self, args, "reduceRight"),
  includes: (rt, self, args) => items(self).includes(args[0], optionalNumber(rt, args[1])),
  indexOf: (rt, self, args) => items(self).indexOf(args[0], optionalNumber(rt, args[1])),
  lastIndexOf: (rt, self, args) =>
    args.length > 1
      ? items(self).lastIndexOf(args[0], rt.toNumber(args[1]))
      : items(self).lastIndexOf(args[0]),
  join: (rt, self, args) => rt.join(self as Arr, args[0] === undefined ? "," : rt.toText(args[0])),
  toString: typed((rt, self) => rt.join(self as Arr, ",")),
  at: (rt, self, args) => items(self).at(rt.toNumber(args[0])),
  with: (rt, self, args) => new Arr(items(self).with(rt.toNumber(args[0]), args[1])),
  toSorted: (rt, self, args) => new Arr(items(self).toSorted(comparator(rt, args[0]))),
  toReversed: (_, self) => new Arr(items(self).toReversed()),
  keys: (_, self) => new IterObj(items(self).keys()),
  values: (_, self) => new IterObj(items(self).values()),
  entries: (_, self) => new IterObj(pairs(items(self).entries() as Iterable<[Value, Value]>)),
});

function reduce(
  rt: Interpreter,
  self: Value,
  args: Value[],
  direction: "reduce" | "reduceRight",
): Value {
  const fn = args[0];
  if (!isCallable(fn)) return rt.fail("TypeError", `${inspect(fn)} is not a function`);
  const step = (acc: Value, v: Value, i: number) => rt.call(fn, undefined, [acc, v, i, self]);
  return args.length > 1 ? items(self)[direction](step, args[1]) : items(self)[direction](step);
}

const plainStringMethods = [
  "at",
  "charAt",
  "charCodeAt",
  "codePointAt",
  "concat",
  "endsWith",
  "includes",
  "indexOf",
  "lastIndexOf",
  "slice",
  "startsWith",
  "substring",
  "toLowerCase",
  "toString",
  "toUpperCase",
  "trim",
  "trimEnd",
  "trimStart",
] as const;

const replace =
  (all: boolean): NativeRun =>
  (rt, self, args) => {
    const text = self as string;
    const pattern = rt.toText(args[0]);
    const by = args[1];
    const replacement = isCallable(by) ? "" : rt.toText(by);
    if (replacement.includes("$")) unsupported("$ patterns in a replacement");
    const matches = all ? text.split(pattern).length : 1;
    rt.checkText(text.length + matches * replacement.length);
    const run = (match: string, offset: number) =>
      isCallable(by) ? rt.toText(rt.call(by, undefined, [match, offset, text])) : replacement;
    return all ? text.replaceAll(pattern, run) : text.replace(pattern, run);
  };

const pad =
  (side: "padStart" | "padEnd"): NativeRun =>
  (rt, self, args) => {
    const length = rt.toNumber(args[0]);
    rt.checkText(length);
    return (self as string)[side](length, args[1] === undefined ? " " : rt.toText(args[1]));
  };

export const stringMethods = methods({
  ...Object.fromEntries(
    plainStringMethods.map((name): [string, NativeRun] => [
      name,
      (rt, self, args) =>
        (String.prototype[name] as (...a: unknown[]) => Value).apply(
          self as string,
          args.map((v) => rt.toPrimitive(v, "string")),
        ),
    ]),
  ),
  // Fixed locale, so a browser and the server agree.
  localeCompare: (rt, self, args) => (self as string).localeCompare(rt.toText(args[0]), "en"),
  padStart: pad("padStart"),
  padEnd: pad("padEnd"),
  repeat(rt, self, args) {
    const count = rt.toNumber(args[0]);
    if (count > 0 && count !== Infinity) rt.checkText((self as string).length * count);
    return (self as string).repeat(count);
  },
  replace: replace(false),
  replaceAll: replace(true),
  split: (rt, self, args) =>
    new Arr(
      args[0] === undefined
        ? [self]
        : (self as string).split(rt.toText(args[0]), optionalNumber(rt, args[1])),
    ),
});

export const numberMethods = methods({
  toFixed: (rt, self, args) => (self as number).toFixed(optionalNumber(rt, args[0])),
  toPrecision: (rt, self, args) => (self as number).toPrecision(optionalNumber(rt, args[0])),
  toString: typed((rt, self, args) => (self as number).toString(optionalNumber(rt, args[0]))),
});

export const booleanMethods = methods({ toString: typed((_, self) => String(self)) });

export const mapMethods = methods({
  get: (_, self, args) => (self as MapObj).entries.get(args[0]),
  has: (_, self, args) => (self as MapObj).entries.has(args[0]),
  set(rt, self, args) {
    const map = self as MapObj;
    // Map stores -0 as 0; the trace has to show the same key.
    const key = args[0] === 0 ? 0 : args[0];
    map.entries.set(key, args[1]);
    rt.checkSize(map.entries.size);
    rt.entryWritten(map, key, args[1]);
    return map;
  },
  delete(rt, self, args) {
    const deleted = (self as MapObj).entries.delete(args[0]);
    if (deleted) rt.mutated(self as MapObj);
    return deleted;
  },
  clear(rt, self) {
    (self as MapObj).entries.clear();
    rt.mutated(self as MapObj);
    return undefined;
  },
  forEach(rt, self, args) {
    const run = callback(rt, self, args) as (v: Value, k: Value) => Value;
    (self as MapObj).entries.forEach((v, k) => void run(v, k));
    return undefined;
  },
  keys: (_, self) => new IterObj((self as MapObj).entries.keys()),
  values: (_, self) => new IterObj((self as MapObj).entries.values()),
  entries: (_, self) => new IterObj(pairs((self as MapObj).entries)),
});

export const setMethods = methods({
  has: (_, self, args) => (self as SetObj).values.has(args[0]),
  add(rt, self, args) {
    const set = self as SetObj;
    if (set.values.has(args[0])) return set;
    set.values.add(args[0]);
    rt.checkSize(set.values.size);
    rt.itemWritten(set, set.values.size - 1, args[0]);
    return set;
  },
  delete(rt, self, args) {
    const deleted = (self as SetObj).values.delete(args[0]);
    if (deleted) rt.mutated(self as SetObj);
    return deleted;
  },
  clear(rt, self) {
    (self as SetObj).values.clear();
    rt.mutated(self as SetObj);
    return undefined;
  },
  forEach(rt, self, args) {
    const run = callback(rt, self, args) as (v: Value, k: Value) => Value;
    (self as SetObj).values.forEach((v) => void run(v, v));
    return undefined;
  },
  keys: (_, self) => new IterObj((self as SetObj).values.values()),
  values: (_, self) => new IterObj((self as SetObj).values.values()),
  entries: (_, self) => new IterObj(pairs((self as SetObj).values.entries())),
});

export const iteratorMethods = methods({
  next(_, self) {
    const { value, done } = (self as IterObj).iterator.next();
    const result = new Obj();
    result.props.value = value;
    result.props.done = Boolean(done);
    return result;
  },
});

export const functionMethods = methods({
  call: (rt, self, [thisArg, ...args]) => rt.call(self, thisArg, args),
  apply: (rt, self, [thisArg, list]) =>
    rt.call(self, thisArg, list == null ? [] : rt.collect(list)),
  bind: (rt, self, [thisArg, ...bound]) => {
    if (!isCallable(self)) return rt.fail("TypeError", "Bind must be called on a function");
    return new Native(`bound ${self.name}`, (r, _, args) => r.call(self, thisArg, [...bound, ...args]));
  },
});

export const objectMethods = methods({
  hasOwnProperty: typed((rt, self, args) => rt.hasOwn(self, rt.toKey(args[0]))),
  toString: typed((rt, self) => rt.defaultText(self as Obj)),
  valueOf: typed((_, self) => self),
});

// ---------------------------------------------------------------- globals

function namespace(name: string, props: Record<string, Value>): Obj {
  const o = new Obj();
  Object.assign(o.props, props);
  o.builtin = name;
  o.frozen = true;
  return o;
}

function native(
  name: string,
  run: NativeRun,
  extra: { props?: Record<string, Value>; construct?: NativeRun; matches?: Native["matches"] } = {},
): Native {
  const fn = new Native(name, run);
  Object.assign(fn.props, extra.props);
  fn.construct = extra.construct;
  fn.matches = extra.matches;
  return fn;
}

const statics = (table: Record<string, NativeRun>): Record<string, Value> =>
  Object.fromEntries(methods(table));

const makeArray: NativeRun = (rt, _, args) => {
  if (args.length !== 1 || typeof args[0] !== "number") return new Arr(args);
  if (args[0] >= 0) rt.checkSize(args[0]);
  return new Arr(new Array(args[0]));
};

const print: NativeRun = (rt, _, args) => {
  if (args.length > 1 && typeof args[0] === "string" && /%[sdifjoOc%]/.test(args[0]))
    unsupported("format specifiers in console.log");
  rt.print(args.map((v) => inspect(v, () => rt.tick())).join(" "));
  return undefined;
};

const mathNames = (
  "abs acos asin atan atan2 cbrt ceil clz32 cos exp floor hypot log log10 log1p log2 " +
  "max min pow round sign sin sqrt tan trunc"
).split(" ") as Exclude<keyof Math, symbol>[];

const math = namespace("Math", {
  ...statics(
    Object.fromEntries(
      mathNames.map((name): [string, NativeRun] => [
        name,
        (rt, _, args) =>
          (Math[name] as (...n: number[]) => number)(...args.map((v) => rt.toNumber(v))),
      ]),
    ),
  ),
  ...statics({ random: (rt) => rt.random() }),
  E: Math.E,
  LN2: Math.LN2,
  LN10: Math.LN10,
  LOG2E: Math.LOG2E,
  LOG10E: Math.LOG10E,
  PI: Math.PI,
  SQRT2: Math.SQRT2,
  SQRT1_2: Math.SQRT1_2,
});

const numberParsers = statics({
  parseInt: (rt, _, args) => parseInt(rt.toText(args[0]), optionalNumber(rt, args[1])),
  parseFloat: (rt, _, args) => parseFloat(rt.toText(args[0])),
});

const object = native("Object", () => unsupported("Object()"), {
  construct: () => new Obj(),
  matches: (v) => v instanceof Obj,
  props: statics({
    keys: (rt, _, [o]) => new Arr(rt.ownKeys(o)),
    values: (rt, _, [o]) => new Arr(rt.ownKeys(o).map((k) => rt.getProperty(o, k))),
    entries: (rt, _, [o]) =>
      new Arr(rt.ownKeys(o).map((k) => new Arr([k, rt.getProperty(o, k)]))),
    assign(rt, _, [target, ...sources]) {
      for (const source of sources)
        if (source != null)
          for (const k of rt.ownKeys(source)) rt.setProperty(target, k, rt.getProperty(source, k));
      return target;
    },
    freeze(_, __, [o]) {
      if (o instanceof MapObj || o instanceof SetObj) unsupported("freezing a Map or Set");
      if (o instanceof Obj) o.frozen = true;
      return o;
    },
    isFrozen: (_, __, [o]) => !(o instanceof Obj) || o.frozen,
    fromEntries(rt, _, [source]) {
      const o = new Obj();
      for (const pair of rt.collect(source))
        o.props[rt.toKey(rt.getProperty(pair, "0"))] = rt.getProperty(pair, "1");
      return o;
    },
  }),
});

const array = native("Array", makeArray, {
  construct: makeArray,
  matches: (v) => v instanceof Arr,
  props: statics({
    isArray: (_, __, [v]) => v instanceof Arr,
    of: (_, __, args) => new Arr(args),
    from(rt, _, [source, fn, thisArg]) {
      let list: Value[];
      if (source instanceof Obj && !rt.isIterable(source)) {
        const length = Math.max(0, Math.trunc(rt.toNumber(rt.getProperty(source, "length"))) || 0);
        rt.checkSize(length);
        list = Array.from({ length }, (_, i) => rt.getProperty(source, String(i)));
      } else list = rt.collect(source);
      if (fn === undefined) return new Arr(list);
      if (!isCallable(fn)) return rt.fail("TypeError", `${inspect(fn)} is not a function`);
      return new Arr(list.map((v, i) => rt.call(fn, thisArg, [v, i])));
    },
  }),
});

const map = native("Map", (rt) => rt.fail("TypeError", "Constructor Map requires 'new'"), {
  matches: (v) => v instanceof MapObj,
  construct(rt, _, [source]) {
    const m = new MapObj();
    if (source != null)
      for (const pair of rt.collect(source)) {
        if (!(pair instanceof Obj))
          rt.fail("TypeError", `Iterator value ${inspect(pair)} is not an entry object`);
        m.entries.set(rt.getProperty(pair, "0"), rt.getProperty(pair, "1"));
      }
    return m;
  },
});

const set = native("Set", (rt) => rt.fail("TypeError", "Constructor Set requires 'new'"), {
  matches: (v) => v instanceof SetObj,
  construct(rt, _, [source]) {
    const s = new SetObj();
    if (source != null) for (const v of rt.collect(source)) s.values.add(v);
    return s;
  },
});

function errorClass(name: string, parent: Cls | null): Cls {
  const cls = new Cls(name, parent, null, null);
  cls.builtin = name;
  cls.frozen = true;
  return cls;
}

const baseError = errorClass("Error", null);
export const errorClasses: Record<string, Cls> = {
  Error: baseError,
  RangeError: errorClass("RangeError", baseError),
  ReferenceError: errorClass("ReferenceError", baseError),
  SyntaxError: errorClass("SyntaxError", baseError),
  TypeError: errorClass("TypeError", baseError),
};

const json = namespace(
  "JSON",
  statics({
    stringify(rt, _, [value, replacer, space]) {
      if (replacer != null) unsupported("a JSON.stringify replacer");
      const indent =
        typeof space === "number"
          ? " ".repeat(Math.max(0, Math.min(10, space)))
          : typeof space === "string"
            ? space.slice(0, 10)
            : "";
      return toJson(rt, value, indent, "", []);
    },
    parse(rt, _, [text, reviver]) {
      if (reviver !== undefined) unsupported("a JSON.parse reviver");
      return fromJson(JSON.parse(rt.toText(text)));
    },
  }),
);

function toJson(
  rt: Interpreter,
  value: Value,
  indent: string,
  outer: string,
  path: Obj[],
): string | undefined {
  rt.tick();
  if (typeof value === "string") return JSON.stringify(value);
  if (value === undefined || isCallable(value)) return undefined;
  if (!(value instanceof Obj)) return JSON.stringify(value);
  if (path.includes(value)) rt.fail("TypeError", "Converting circular structure to JSON");
  if (isCallable(rt.getProperty(value, "toJSON"))) unsupported("toJSON");
  const inner = outer + indent;
  const nested = [...path, value];
  const parts: string[] = [];
  let size = 0;
  const add = (part: string) => {
    rt.checkText((size += part.length));
    parts.push(part);
  };
  if (value instanceof Arr)
    for (const v of value.items) add(toJson(rt, v, indent, inner, nested) ?? "null");
  else
    for (const k of rt.ownKeys(value)) {
      const text = toJson(rt, value.props[k], indent, inner, nested);
      if (text !== undefined) add(`${JSON.stringify(k)}:${indent ? " " : ""}${text}`);
    }
  const [open, close] = value instanceof Arr ? "[]" : "{}";
  if (!parts.length) return open + close;
  return indent
    ? `${open}\n${inner}${parts.join(`,\n${inner}`)}\n${outer}${close}`
    : open + parts.join(",") + close;
}

function fromJson(value: unknown): Value {
  if (Array.isArray(value)) return new Arr(value.map(fromJson));
  if (value === null || typeof value !== "object") return value as Value;
  const o = new Obj();
  for (const [k, v] of Object.entries(value)) o.props[k] = fromJson(v);
  return o;
}

export const globals = new Map<string, Value>([
  ["undefined", undefined],
  ["NaN", NaN],
  ["Infinity", Infinity],
  ["Math", math],
  ["JSON", json],
  [
    "console",
    namespace("console", statics({ log: print, info: print, debug: print, warn: print, error: print })),
  ],
  ["Object", object],
  ["Array", array],
  ["Map", map],
  ["Set", set],
  [
    "Number",
    native("Number", (rt, _, args) => (args.length ? rt.toNumber(args[0]) : 0), {
      props: {
        ...numberParsers,
        ...statics({
          isFinite: (_, __, [v]) => Number.isFinite(v),
          isInteger: (_, __, [v]) => Number.isInteger(v),
          isNaN: (_, __, [v]) => Number.isNaN(v),
          isSafeInteger: (_, __, [v]) => Number.isSafeInteger(v),
        }),
        EPSILON: Number.EPSILON,
        MAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER,
        MIN_SAFE_INTEGER: Number.MIN_SAFE_INTEGER,
        MAX_VALUE: Number.MAX_VALUE,
        MIN_VALUE: Number.MIN_VALUE,
        POSITIVE_INFINITY: Infinity,
        NEGATIVE_INFINITY: -Infinity,
        NaN,
      },
    }),
  ],
  [
    "String",
    native("String", (rt, _, args) => (args.length ? rt.toText(args[0]) : ""), {
      props: statics({
        fromCharCode: (rt, _, args) => String.fromCharCode(...args.map((v) => rt.toNumber(v))),
      }),
    }),
  ],
  ["Boolean", native("Boolean", (_, __, args) => Boolean(args[0]))],
  ...Object.entries(numberParsers),
  ...Object.entries(
    statics({
      isNaN: (rt, _, args) => isNaN(rt.toNumber(args[0])),
      isFinite: (rt, _, args) => isFinite(rt.toNumber(args[0])),
    }),
  ),
  ...Object.entries(errorClasses),
]);

/** Names that exist in browsers or Node but are deliberately out of reach. */
export const unavailable = new Set(
  (
    "arguments eval globalThis window self document process require module exports global Buffer fetch " +
    "setTimeout setInterval setImmediate clearTimeout clearInterval queueMicrotask structuredClone " +
    "Promise Proxy Reflect Symbol BigInt Date RegExp Function WeakMap WeakSet WeakRef Intl alert prompt " +
    "confirm localStorage performance crypto Int8Array Uint8Array Int16Array Uint16Array Int32Array " +
    "Uint32Array Float32Array Float64Array"
  ).split(" "),
);

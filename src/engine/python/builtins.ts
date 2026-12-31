import { unsupported } from "../errors";
import type { PythonInterpreter } from "./interpreter";
import {
  bitLength,
  divideHalfEven,
  exactBits,
  fixed,
  floatDivmod,
  floorDivide,
  floorModulo,
  parseFloatText,
  parseInteger,
  roundToInt,
  roundToTens,
} from "./numbers";
import { SetTable } from "./set-table";
import { errorText, format, formatBraces, repr, str } from "./text";
import {
  Bound,
  Cls,
  Deque,
  Descriptor,
  Dict,
  Exc,
  Func,
  Hint,
  Inst,
  Iter,
  List,
  type Module,
  Native,
  type NativeRun,
  PySet,
  Range,
  Slice,
  Tuple,
  type Value,
  View,
} from "./values";

type Runtime = PythonInterpreter;

/**
 * Reads parameters such as `iterable start?= *rest key?`. `?` marks an optional one and `=` one that
 * can also be given by name. Everything after `*` or `*rest` can only be given by name, and `**`
 * takes any other name.
 */
export function native(name: string, parameters: string, run: NativeRun, owner = ""): Native {
  const names: string[] = [];
  const byName = new Set<string>();
  let required = 0;
  let keywordOnly = -1;
  let rest = false;
  let keywords = false;
  for (const p of parameters.split(" ").filter(Boolean)) {
    if (p === "**") keywords = true;
    else if (p.startsWith("*")) {
      rest = p.length > 1;
      keywordOnly = names.length;
    } else {
      const key = p.replace(/[?=]/g, "");
      if (!p.includes("?")) required++;
      if (p.includes("=") || keywordOnly >= 0) byName.add(key);
      names.push(key);
    }
  }
  if (keywordOnly < 0) keywordOnly = names.length;
  const fn = new Native(name, { names, byName, required, keywordOnly, rest, keywords }, run);
  fn.owner = owner;
  return fn;
}

type Method<T> = (rt: Runtime, self: T, args: Value[], rest: Value[], named: Map<string, Value>) => Value | void;

function methods<T extends Value>(classes: Cls[], table: Record<string, [string, Method<T>]>): void {
  for (const cls of classes)
    for (const [name, [parameters, run]] of Object.entries(table))
      cls.attrs.set(
        name,
        native(
          name,
          `self ${parameters}`,
          (rt, [self, ...args], rest, named) => {
            if (!rt.typeOf(self).extends(cls))
              rt.fail("TypeError", `descriptor '${name}' for '${cls.name}' objects doesn't apply to a '${rt.typeOf(self).name}' object`);
            return run(rt, self as T, args, rest, named) ?? null;
          },
          cls.name,
        ),
      );
}

// -------------------------------------------------------------------- types

const object = new Cls("object", null, true);
const type = (name: string, parent = object) => new Cls(name, parent, true);
const int = type("int");
const dict = type("dict");
const others = new Map<string, Cls>();

export const types = {
  object,
  int,
  dict,
  bool: type("bool", int),
  float: type("float"),
  str: type("str"),
  list: type("list"),
  tuple: type("tuple"),
  set: type("set"),
  frozenset: type("frozenset"),
  range: type("range"),
  type: type("type"),
  deque: type("deque"),
  defaultdict: type("defaultdict", dict),
  Counter: type("Counter", dict),
  OrderedDict: type("OrderedDict", dict),
  NoneType: type("NoneType"),
  function: type("function"),
  method: type("method"),
  module: type("module"),
  builtin_function_or_method: type("builtin_function_or_method"),
  /** Types that only show up by name, such as `dict_keys`. */
  named(name: string): Cls {
    let cls = others.get(name);
    if (!cls) others.set(name, (cls = type(name)));
    return cls;
  },
  /** Filled by modules.ts. */
  modules: new Map<string, Module>(),
};

const errors: [string, string][] = [
  ["Exception", "BaseException"],
  ["KeyboardInterrupt", "BaseException"],
  ["ArithmeticError", "Exception"],
  ["ZeroDivisionError", "ArithmeticError"],
  ["OverflowError", "ArithmeticError"],
  ["AssertionError", "Exception"],
  ["AttributeError", "Exception"],
  ["LookupError", "Exception"],
  ["IndexError", "LookupError"],
  ["KeyError", "LookupError"],
  ["MemoryError", "Exception"],
  ["NameError", "Exception"],
  ["UnboundLocalError", "NameError"],
  ["RuntimeError", "Exception"],
  ["NotImplementedError", "RuntimeError"],
  ["RecursionError", "RuntimeError"],
  ["StopIteration", "Exception"],
  ["SyntaxError", "Exception"],
  ["TypeError", "Exception"],
  ["ValueError", "Exception"],
];

export const exceptions: Record<string, Cls> = { BaseException: type("BaseException") };
for (const [name, parent] of errors) exceptions[name] = type(name, exceptions[parent]);

methods<Value>([object], {
  __init__: ["", () => null],
});
methods<Exc>([exceptions.BaseException], {
  __init__: ["*args", (_, self, __, rest) => void (self.args = rest)],
  __str__: ["", (rt, self) => errorText(rt, self)],
});

// ------------------------------------------------------------------ helpers

/** A function argument, where None stands for "not given". */
const optional = (rt: Runtime, fn: Value | undefined) => (fn == null ? null : (v: Value) => rt.call(fn, [v]));

const iter = (type: string, iterator: Iterator<Value>) => new Iter(type, iterator);

function text(rt: Runtime, v: Value, what: string): string {
  return typeof v === "string" ? v : rt.fail("TypeError", `${what} must be str, not ${rt.typeOf(v).name}`);
}

const count = (rt: Runtime, v: Value | undefined, fallback: number) => (v === undefined ? fallback : Number(rt.toInt(v)));

/** `start` and `stop` of methods such as `index`, as positions inside a sequence. `start` may lie behind it. */
function bounds(rt: Runtime, size: number, start: Value, stop: Value): [number, number] {
  const at = (v: Value, fallback: number) => {
    if (v == null) return fallback;
    const i = Number(rt.toInt(v));
    return Math.min(size + 1, Math.max(0, i < 0 ? i + size : i));
  };
  return [at(start, 0), Math.min(size, at(stop, size))];
}

function find(rt: Runtime, items: Value[], v: Value, from = 0, to = items.length): number {
  for (let i = from; i < Math.min(to, items.length); i++) if (items[i] === v || rt.equals(items[i], v)) return i;
  return -1;
}

const tally = (rt: Runtime, items: Value[], v: Value) => BigInt(items.filter((x) => rt.equals(x, v)).length);

/** Whether some element is as true as `wanted`. */
function anyOf(rt: Runtime, source: Value, wanted: boolean): boolean {
  for (const v of rt.iterate(source, true)) if (rt.truthy(v) === wanted) return true;
  return false;
}

function extreme(name: "min" | "max"): NativeRun {
  return (rt, [first, key, fallback], rest) => {
    if (first === undefined) return rt.fail("TypeError", `${name} expected at least 1 argument, got 0`);
    if (rest.length && fallback !== undefined)
      rt.fail("TypeError", `Cannot specify a default for ${name}() with multiple positional arguments`);
    const rank = optional(rt, key);
    let best: Value | undefined;
    let bestRank: Value = null;
    for (const v of rest.length ? [first, ...rest] : rt.iterate(first, !rank)) {
      const r: Value = rank ? rank(v) : v;
      if (best !== undefined && !(name === "min" ? rt.less(r, bestRank) : rt.greater(r, bestRank))) continue;
      best = v;
      bestRank = r;
    }
    if (best !== undefined) return best;
    return fallback === undefined ? rt.fail("ValueError", `${name}() iterable argument is empty`) : fallback;
  };
}

/** Floats are added with a correction for lost digits, as Python has done since 3.12. */
function sum(rt: Runtime, [source, start = 0n]: Value[]): Value {
  if (typeof start === "string") rt.fail("TypeError", "sum() can't sum strings [use ''.join(seq) instead]");
  let total: Value = start;
  let lost = 0;
  for (const v of rt.iterate(source, true)) {
    if (typeof total === "number" && typeof v === "number") {
      const next: number = total + v;
      lost += Math.abs(total) >= Math.abs(v) ? total - next + v : v - next + total;
      total = next;
    } else total = rt.binary("+", total, v);
  }
  return typeof total === "number" && lost && Number.isFinite(lost) ? total + lost : total;
}

function round(rt: Runtime, [x, digits]: Value[]): Value {
  if (x instanceof Inst) {
    const own = rt.special(x, "__round__");
    if (own) return rt.call(own, digits === undefined ? [] : [digits]);
  }
  const places = digits == null ? null : Number(rt.toInt(digits));
  if (typeof x === "number") {
    if (places === null) return Number.isFinite(x) ? roundToInt(x) : rt.truncate(x);
    if (!Number.isFinite(x) || places > 330) return x;
    const size = Number(places >= 0 ? fixed(x, places) : roundToTens(Math.abs(x), Math.min(400, -places)));
    if (!Number.isFinite(size)) rt.fail("OverflowError", "rounded value too large to represent");
    return x < 0 || Object.is(x, -0) ? -size : size;
  }
  if (typeof x !== "bigint" && typeof x !== "boolean")
    return rt.fail("TypeError", `type ${rt.typeOf(x).name} doesn't define __round__ method`);
  const n = BigInt(x);
  return places === null || places >= 0 ? n : -places > n.toString().length ? 0n : tens(n, -places);
}

const tens = (n: bigint, places: number) => divideHalfEven(n, 10n ** BigInt(places)) * 10n ** BigInt(places);

const inBase = (prefix: string, base: number): NativeRun => (rt, [v]) => {
  const n = rt.toInt(v);
  rt.tick(bitLength(n) >> 6);
  return `${n < 0n ? "-" : ""}${prefix}${(n < 0n ? -n : n).toString(base)}`;
};

const isCallable = (rt: Runtime, v: Value) =>
  [Func, Native, Bound, Cls].some((T) => v instanceof T) || (v instanceof Inst && rt.special(v, "__call__") !== undefined);

function isInstance(rt: Runtime, cls: Cls, of: Value, name: string): boolean {
  if (of instanceof Tuple) return of.items.some((t) => isInstance(rt, cls, t, name));
  if (of instanceof Hint) unsupported(`${name} with a type hint`, rt.position);
  if (!(of instanceof Cls)) return rt.fail("TypeError", `${name}() arg 2 must be a type, a tuple of types, or a union`);
  return cls.extends(of);
}

// ---------------------------------------------------------------- functions

const functions: Record<string, [string, NativeRun]> = {
  print: [
    "*values sep? end? file? flush?",
    (rt, [sep, end, file], rest) => {
      if (file != null) unsupported("print with file", rt.position);
      for (const [name, v] of [["sep", sep], ["end", end]] as const)
        if (v != null && typeof v !== "string") rt.fail("TypeError", `${name} must be None or a string, not ${rt.typeOf(v).name}`);
      let out = "";
      rest.forEach((v, i) => {
        out += (i ? ((sep as string) ?? " ") : "") + str(rt, v);
        rt.checkText(out.length);
      });
      out += (end as string) ?? "\n";
      if (out.endsWith("\n")) rt.print(out.slice(0, -1));
      else rt.print(out, true);
      return null;
    },
  ],
  len: ["obj", (rt, [v]) => rt.length(v)],
  repr: ["obj", (rt, [v]) => repr(rt, v)],
  format: ["value spec?", (rt, [v, spec = ""]) => format(rt, v, text(rt, spec, "format() argument 2"))],
  abs: [
    "x",
    (rt, [v]) => {
      if (typeof v === "number") return Math.abs(v);
      if (typeof v === "bigint" || typeof v === "boolean") return rt.sized(BigInt(v) < 0n ? -BigInt(v) : BigInt(v));
      const own = v instanceof Inst && rt.special(v, "__abs__");
      return own ? rt.call(own, []) : rt.fail("TypeError", `bad operand type for abs(): '${rt.typeOf(v).name}'`);
    },
  ],
  round: ["number ndigits?=", round],
  divmod: [
    "a b",
    (rt, [a, b]) => {
      if (typeof a !== "number" && typeof b !== "number") {
        const [x, y] = [rt.toInt(a), rt.toInt(b)];
        if (!y) rt.fail("ZeroDivisionError", "division by zero");
        return new Tuple([floorDivide(x, y), floorModulo(x, y)]);
      }
      const [x, y] = [rt.toFloat(a), rt.toFloat(b)];
      if (!y) rt.fail("ZeroDivisionError", "division by zero");
      return new Tuple(floatDivmod(x, y));
    },
  ],
  pow: [
    "base= exp= mod?=",
    (rt, [a, b, m]) => {
      if (m == null) return rt.binary("**", a, b);
      let [base, exponent, modulus] = [rt.toInt(a), rt.toInt(b), rt.toInt(m)];
      if (!modulus) rt.fail("ValueError", "pow() 3rd argument cannot be 0");
      base = floorModulo(base, modulus);
      if (exponent < 0n) {
        // Extended Euclid finds the inverse.
        let [r, next, s, t] = [modulus, base, 0n, 1n];
        while (next) {
          rt.tick();
          const q = floorDivide(r, next);
          [r, next, s, t] = [next, r - q * next, t, s - q * t];
        }
        if (r !== 1n && r !== -1n) rt.fail("ValueError", "base is not invertible for the given modulus");
        base = floorModulo(s * r, modulus);
        exponent = -exponent;
      }
      let result = floorModulo(1n, modulus);
      const cost = 1 + bitLength(modulus) ** 2 / 2 ** 18;
      for (const bit of exponent.toString(2)) {
        rt.tick(cost);
        result = floorModulo(result * result, modulus);
        if (bit === "1") result = floorModulo(result * base, modulus);
      }
      return result;
    },
  ],
  min: ["first? *rest key? default?", extreme("min")],
  max: ["first? *rest key? default?", extreme("max")],
  sum: ["iterable start?=", sum],
  any: ["iterable", (rt, [v]) => anyOf(rt, v, true)],
  all: ["iterable", (rt, [v]) => !anyOf(rt, v, false)],
  sorted: [
    "iterable * key? reverse?",
    (rt, [v, key, reverse]) =>
      new List(rt.sorted(rt.collect(v, key == null), optional(rt, key), reverse !== undefined && rt.truthy(reverse))),
  ],
  enumerate: [
    "iterable= start?=",
    (rt, [v, start = 0n]) => {
      const source = rt.iterate(v);
      let i = rt.toInt(start);
      return iter("enumerate", (function* () {
        for (const x of source) yield new Tuple([i++, x]);
      })());
    },
  ],
  zip: [
    "*iterables strict?",
    (rt, [strict], rest) => {
      const sources = rest.map((v) => rt.iterate(v));
      const exact = strict !== undefined && rt.truthy(strict);
      return iter("zip", (function* () {
        for (;;) {
          const row: Value[] = [];
          for (const source of sources) {
            const next = source.next();
            if (!next.done) row.push(next.value);
            else {
              const longer = exact && (row.length > 0 || sources.slice(1).some((s) => !s.next().done));
              if (longer) rt.fail("ValueError", "zip() arguments have different lengths");
              return;
            }
          }
          if (!row.length) return;
          yield new Tuple(row);
        }
      })());
    },
  ],
  map: [
    "fn first *rest",
    (rt, [fn, first], rest) => {
      const sources = [first, ...rest].map((v) => rt.iterate(v));
      return iter("map", (function* () {
        for (;;) {
          const row: Value[] = [];
          for (const source of sources) {
            const next = source.next();
            if (next.done) return;
            row.push(next.value);
          }
          yield rt.call(fn, row);
        }
      })());
    },
  ],
  filter: [
    "fn iterable",
    (rt, [fn, v]) => {
      const test = optional(rt, fn);
      const source = rt.iterate(v);
      return iter("filter", (function* () {
        for (const x of source) if (rt.truthy(test ? test(x) : x)) yield x;
      })());
    },
  ],
  reversed: [
    "sequence",
    (rt, [v]) => {
      const own = v instanceof Inst && rt.special(v, "__reversed__");
      if (own) return rt.call(own, []);
      if (v instanceof Range)
        return iter("range_iterator", rt.iterate(new Range(v.start + (v.length - 1n) * v.step, v.start - v.step, -v.step)));
      const ordered = v instanceof Dict || v instanceof View;
      if (!(ordered || v instanceof List || v instanceof Tuple || v instanceof Deque || typeof v === "string"))
        return rt.fail("TypeError", `'${rt.typeOf(v).name}' object is not reversible`);
      const items = rt.collect(v).reverse();
      return iter(v instanceof List ? "list_reverseiterator" : "reversed", rt.iterate(new List(items)));
    },
  ],
  iter: [
    "obj",
    (rt, [v]) => {
      if (v instanceof Iter) return v;
      const own = v instanceof Inst && rt.special(v, "__iter__");
      if (own) return rt.call(own, []);
      return iter(v instanceof Inst ? "iterator" : `${rt.typeOf(v).name}_iterator`, rt.iterate(v));
    },
  ],
  next: [
    "iterator default?",
    (rt, [v, fallback]) => {
      const next = rt.next(v);
      if (next !== undefined) return next;
      return fallback === undefined ? rt.stopIteration() : fallback;
    },
  ],
  ord: [
    "c",
    (rt, [v]) => {
      if (typeof v !== "string") return rt.fail("TypeError", `ord() expected string of length 1, but ${rt.typeOf(v).name} found`);
      const c = v;
      if (rt.size(c) !== 1) rt.fail("TypeError", `ord() expected a character, but string of length ${rt.size(c)} found`);
      return BigInt(c.codePointAt(0)!);
    },
  ],
  chr: ["i", (rt, [v]) => rt.character(rt.toInt(v))],
  bin: ["n", inBase("0b", 2)],
  oct: ["n", inBase("0o", 8)],
  hex: ["n", inBase("0x", 16)],
  hash: [
    "obj",
    (rt, [v]) => {
      rt.keyOf(v);
      const hash = rt.hash(v);
      if (hash !== null) return hash;
      rt.leaveOpen();
      return BigInt([...str(rt, v)].reduce((h, c) => (h * 31 + c.codePointAt(0)!) | 0, 7));
    },
  ],
  id: [
    "obj",
    (rt, [v]) => {
      rt.leaveOpen();
      return v !== null && typeof v === "object" ? 0x7f0000000000n + BigInt(rt.serial(v)) * 16n : 0x7e0000000000n;
    },
  ],
  callable: [
    "obj",
    (rt, [v]) => isCallable(rt, v),
  ],
  isinstance: ["obj cls", (rt, [v, cls]) => isInstance(rt, rt.typeOf(v), cls, "isinstance")],
  issubclass: [
    "cls parent",
    (rt, [cls, parent]) =>
      cls instanceof Cls ? isInstance(rt, cls, parent, "issubclass") : rt.fail("TypeError", "issubclass() arg 1 must be a class"),
  ],
  super: ["from? self?", (rt, [from, self]) => rt.makeSuper(from, self)],
  property: ["fn", (_, [fn]) => new Descriptor("property", fn)],
  staticmethod: ["fn", (_, [fn]) => new Descriptor("staticmethod", fn)],
  classmethod: ["fn", (_, [fn]) => new Descriptor("classmethod", fn)],
};

const makers: [Cls, string, NativeRun][] = [
  [
    types.int,
    "x? base?=",
    (rt, [v = 0n, base]) => {
      if (typeof v === "string") {
        const radix = base === undefined ? 10 : Number(rt.toInt(base));
        if (radix !== 0 && (radix < 2 || radix > 36)) rt.fail("ValueError", "int() base must be >= 2 and <= 36, or 0");
        rt.tick(v.length ** 2 / 1024);
        if (radix === 10 && v.replace(/\D/g, "").length > 4300)
          rt.fail("ValueError", "Exceeds the limit (4300 digits) for integer string conversion");
        return parseInteger(v, radix) ?? rt.fail("ValueError", `invalid literal for int() with base ${radix}: ${repr(rt, v)}`);
      }
      if (base !== undefined) rt.fail("TypeError", "int() can't convert non-string with explicit base");
      const own = v instanceof Inst && rt.special(v, "__int__");
      if (own) return rt.call(own, []);
      if (typeof v === "number" || typeof v === "bigint" || typeof v === "boolean") return rt.truncate(v);
      return rt.fail(
        "TypeError",
        `int() argument must be a string, a bytes-like object or a real number, not '${rt.typeOf(v).name}'`,
      );
    },
  ],
  [
    types.float,
    "x?",
    (rt, [v = 0]) => {
      if (typeof v === "string")
        return parseFloatText(v) ?? rt.fail("ValueError", `could not convert string to float: ${repr(rt, v)}`);
      const own = v instanceof Inst && rt.special(v, "__float__");
      if (own) return rt.call(own, []);
      if (typeof v === "object") return rt.fail("TypeError", `float() argument must be a string or a real number, not '${rt.typeOf(v).name}'`);
      return rt.toFloat(v);
    },
  ],
  [types.bool, "x?", (rt, [v = false]) => rt.truthy(v)],
  [types.str, "object?=", (rt, [v = ""]) => str(rt, v)],
  [types.list, "iterable?", (rt, [v]) => new List(v === undefined ? [] : rt.collect(v))],
  [types.tuple, "iterable?", (rt, [v]) => (v instanceof Tuple ? v : new Tuple(v === undefined ? [] : rt.collect(v)))],
  [types.set, "iterable?", (rt, [v]) => (v === undefined ? new PySet() : rt.toSet(v))],
  [types.frozenset, "iterable?", (rt, [v]) => (v === undefined ? new PySet(true) : rt.toSet(v, true))],
  [types.dict, "source? **", (rt, [v], _, named) => fill(rt, new Dict(), v, named)],
  [
    types.range,
    "start stop? step?",
    (rt, [a, b, c]) => {
      const [start, stop, step] = b === undefined ? [0n, rt.toInt(a), 1n] : [rt.toInt(a), rt.toInt(b), c === undefined ? 1n : rt.toInt(c)];
      return step ? new Range(start, stop, step) : rt.fail("ValueError", "range() arg 3 must not be zero");
    },
  ],
  [types.type, "obj", (rt, [v]) => rt.typeOf(v)],
];
for (const [cls, parameters, run] of makers) cls.make = native(cls.name, parameters, run);

/** Adds the entries of a dict, a list of pairs and named arguments to a dict. */
export function fill(rt: Runtime, dict: Dict, source: Value | undefined, named: Map<string, Value>): Dict {
  if (source instanceof Dict) rt.tick(source.entries.size);
  if (source instanceof Dict) for (const [k, v] of [...source.entries.values()]) rt.dictSet(dict, k, v, false);
  else if (source !== undefined)
    for (const pair of rt.iterate(source)) {
      const items = rt.isIterable(pair) ? rt.collect(pair) : rt.fail("TypeError", "object is not iterable");
      if (items.length !== 2)
        rt.fail("ValueError", `dictionary update sequence element #${dict.entries.size} has length ${items.length}; 2 is required`);
      rt.dictSet(dict, items[0], items[1], false);
    }
  for (const [k, v] of named) rt.dictSet(dict, k, v, false);
  return dict;
}

// ------------------------------------------------------------------ numbers

methods<bigint | boolean>([types.int], {
  bit_length: ["", (_, self) => BigInt(exactBits(BigInt(self)))],
  bit_count: ["", (_, self) => BigInt(BigInt(self).toString(2).replace(/[^1]/g, "").length)],
});
methods<number>([types.float], {
  is_integer: ["", (_, self) => Number.isInteger(self)],
});

// -------------------------------------------------------------------- texts

const is = (pattern: RegExp): [string, Method<string>] => ["", (_, self) => pattern.test(self)];

/** Finds a text inside a part of another one; -1 when it is not there. */
function search(rt: Runtime, self: string, [sub, start, stop]: Value[], last: boolean): bigint {
  const needle = text(rt, sub, "argument");
  const [from, to] = bounds(rt, rt.size(self), start, stop);
  const part = rt.getItem(self, new Slice(BigInt(from), BigInt(to), null)) as string;
  const at = from > to ? -1 : last ? part.lastIndexOf(needle) : part.indexOf(needle);
  return at < 0 ? -1n : BigInt(from + rt.size(part.slice(0, at)));
}

const found = (rt: Runtime, at: bigint) => (at < 0n ? rt.fail("ValueError", "substring not found") : at);

function affix(rt: Runtime, self: string, [value, start, stop]: Value[], test: (part: string, v: string) => boolean): boolean {
  const [from, to] = bounds(rt, rt.size(self), start, stop);
  const part = rt.getItem(self, new Slice(BigInt(from), BigInt(to), null)) as string;
  return (value instanceof Tuple ? value.items : [value]).some((v) => test(part, text(rt, v, "argument")) && from <= to);
}

function strip(rt: Runtime, self: string, set: Value, left: boolean, right: boolean): string {
  const chars = set == null ? null : new Set(text(rt, set, "strip arg"));
  const drop = (c: string) => (chars ? chars.has(c) : /\s/.test(c));
  const all = [...self];
  let [from, to] = [0, all.length];
  while (left && from < to && drop(all[from])) from++;
  while (right && to > from && drop(all[to - 1])) to--;
  return all.slice(from, to).join("");
}

function split(rt: Runtime, self: string, sep: Value, max: Value, fromRight: boolean): List {
  const limit = max === undefined || rt.toInt(max) < 0n ? Infinity : Number(rt.toInt(max));
  const parts: string[] = [];
  if (sep == null) {
    const words = [...self.matchAll(/\S+/g)];
    if (words.length <= limit) parts.push(...words.map((w) => w[0]));
    else if (fromRight) {
      const kept = words.slice(words.length - limit);
      const end = words[words.length - limit - 1];
      parts.push(self.slice(0, end.index + end[0].length), ...kept.map((w) => w[0]));
    } else parts.push(...words.slice(0, limit).map((w) => w[0]), self.slice(words[limit].index));
  } else {
    const by = text(rt, sep, "separator");
    if (!by) rt.fail("ValueError", "empty separator");
    const all = self.split(by);
    const joined = all.length - 1 > limit;
    if (!joined) parts.push(...all);
    else if (fromRight) parts.push(all.slice(0, all.length - limit).join(by), ...all.slice(all.length - limit));
    else parts.push(...all.slice(0, limit), all.slice(limit).join(by));
  }
  rt.tick(parts.length);
  rt.checkSize(parts.length);
  return new List(parts);
}

function pad(rt: Runtime, self: string, width: Value, fill: Value, share: (missing: number, wide: number) => number): string {
  const wide = Number(rt.toInt(width));
  const c = fill === undefined ? " " : text(rt, fill, "The fill character");
  if (rt.size(c) !== 1) rt.fail("TypeError", "The fill character must be exactly one character long");
  const missing = Math.max(0, wide - rt.size(self));
  rt.checkText(self.length + missing);
  const left = share(missing, wide);
  return c.repeat(left) + self + c.repeat(missing - left);
}

const capital = (word: string) => {
  const [first = "", ...rest] = word;
  return first.toUpperCase() + rest.join("").toLowerCase();
};

const cased = (self: string, wanted: string) => wanted === self && self.toLowerCase() !== self.toUpperCase();

methods<string>([types.str], {
  upper: ["", (_, self) => self.toUpperCase()],
  lower: ["", (_, self) => self.toLowerCase()],
  casefold: ["", (_, self) => self.toLowerCase().replaceAll("ß", "ss")],
  capitalize: ["", (_, self) => capital(self)],
  title: ["", (_, self) => self.replace(/\p{L}+/gu, capital)],
  swapcase: ["", (_, self) => [...self].map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join("")],
  isalpha: is(/^\p{L}+$/u),
  isdigit: is(/^[\p{Nd}²³¹⁰⁴-⁹₀-₉]+$/u),
  isdecimal: is(/^\p{Nd}+$/u),
  isnumeric: is(/^\p{N}+$/u),
  isalnum: is(/^[\p{L}\p{N}]+$/u),
  isspace: is(/^\s+$/),
  isidentifier: is(/^[\p{ID_Start}_]\p{ID_Continue}*$/u),
  isupper: ["", (_, self) => cased(self, self.toUpperCase())],
  islower: ["", (_, self) => cased(self, self.toLowerCase())],
  strip: ["chars?", (rt, self, [set]) => strip(rt, self, set, true, true)],
  lstrip: ["chars?", (rt, self, [set]) => strip(rt, self, set, true, false)],
  rstrip: ["chars?", (rt, self, [set]) => strip(rt, self, set, false, true)],
  split: ["sep?= maxsplit?=", (rt, self, [sep, max]) => split(rt, self, sep, max, false)],
  rsplit: ["sep?= maxsplit?=", (rt, self, [sep, max]) => split(rt, self, sep, max, true)],
  splitlines: [
    "",
    (rt, self) => {
      const lines = self.split(/\r\n|\r|\n/);
      if (lines.at(-1) === "") lines.pop();
      rt.checkSize(lines.length);
      return new List(lines);
    },
  ],
  join: [
    "iterable",
    (rt, self, [v]) => {
      let out = "";
      let i = 0;
      for (const item of rt.iterate(v)) {
        if (typeof item !== "string")
          return rt.fail("TypeError", `sequence item ${i}: expected str instance, ${rt.typeOf(item).name} found`);
        out += (i++ ? self : "") + item;
        rt.checkText(out.length);
      }
      return out;
    },
  ],
  replace: [
    "old new count?=",
    (rt, self, [old, by, times]) => {
      const [from, to] = [text(rt, old, "replace() argument 1"), text(rt, by, "replace() argument 2")];
      const parts = from ? self.split(from) : ["", ...self, ""];
      const limit = count(rt, times, -1);
      const n = limit < 0 ? parts.length - 1 : Math.min(limit, parts.length - 1);
      rt.checkText(self.length + n * (to.length - from.length));
      const head = parts.slice(0, n + 1).join(to);
      return n < parts.length - 1 ? head + from + parts.slice(n + 1).join(from) : head;
    },
  ],
  find: ["sub start? end?", (rt, self, args) => search(rt, self, args, false)],
  rfind: ["sub start? end?", (rt, self, args) => search(rt, self, args, true)],
  index: ["sub start? end?", (rt, self, args) => found(rt, search(rt, self, args, false))],
  rindex: ["sub start? end?", (rt, self, args) => found(rt, search(rt, self, args, true))],
  count: [
    "sub start? end?",
    (rt, self, [sub, start, stop]) => {
      const needle = text(rt, sub, "argument");
      const [from, to] = bounds(rt, rt.size(self), start, stop);
      const part = rt.getItem(self, new Slice(BigInt(from), BigInt(to), null)) as string;
      if (from > to) return 0n;
      return BigInt(needle ? part.split(needle).length - 1 : rt.size(part) + 1);
    },
  ],
  startswith: ["prefix start? end?", (rt, self, args) => affix(rt, self, args, (part, v) => part.startsWith(v))],
  endswith: ["suffix start? end?", (rt, self, args) => affix(rt, self, args, (part, v) => part.endsWith(v))],
  removeprefix: [
    "prefix",
    (rt, self, [v]) => {
      const prefix = text(rt, v, "removeprefix() argument");
      return self.startsWith(prefix) ? self.slice(prefix.length) : self;
    },
  ],
  removesuffix: [
    "suffix",
    (rt, self, [v]) => {
      const suffix = text(rt, v, "removesuffix() argument");
      return suffix && self.endsWith(suffix) ? self.slice(0, -suffix.length) : self;
    },
  ],
  partition: [
    "sep",
    (rt, self, [v]) => {
      const sep = text(rt, v, "separator");
      if (!sep) rt.fail("ValueError", "empty separator");
      const at = self.indexOf(sep);
      return new Tuple(at < 0 ? [self, "", ""] : [self.slice(0, at), sep, self.slice(at + sep.length)]);
    },
  ],
  rpartition: [
    "sep",
    (rt, self, [v]) => {
      const sep = text(rt, v, "separator");
      if (!sep) rt.fail("ValueError", "empty separator");
      const at = self.lastIndexOf(sep);
      return new Tuple(at < 0 ? ["", "", self] : [self.slice(0, at), sep, self.slice(at + sep.length)]);
    },
  ],
  ljust: ["width fill?", (rt, self, [width, fill]) => pad(rt, self, width, fill, () => 0)],
  rjust: ["width fill?", (rt, self, [width, fill]) => pad(rt, self, width, fill, (missing) => missing)],
  // CPython puts the odd blank on the left only when the width is odd, too.
  center: ["width fill?", (rt, self, [width, fill]) => pad(rt, self, width, fill, (m, wide) => (m >> 1) + (m & wide & 1))],
  zfill: [
    "width",
    (rt, self, [width]) => {
      const sign = /^[-+]/.exec(self)?.[0] ?? "";
      return sign + pad(rt, self.slice(sign.length), rt.toInt(width) - BigInt(sign.length), "0", (missing) => missing);
    },
  ],
  format: ["*values **", (rt, self, _, rest, named) => formatBraces(rt, self, rest, named)],
});

// ---------------------------------------------------------------- sequences

const shared: Record<string, [string, Method<List | Tuple | Deque>]> = {
  index: [
    "value start? stop?",
    (rt, self, [v, start, stop]) => {
      const at = find(rt, self.items, v, ...bounds(rt, self.items.length, start, stop));
      const { name } = rt.typeOf(self);
      return at < 0 ? rt.fail("ValueError", `${name}.index(x): x not in ${name}`) : BigInt(at);
    },
  ],
  count: ["value", (rt, self, [v]) => tally(rt, self.items, v)],
};

const changing: Record<string, [string, Method<List | Deque>]> = {
  clear: [
    "",
    (rt, self) => {
      self.items = [];
      rt.lengthChanged(self);
    },
  ],
  remove: [
    "value",
    (rt, self, [v]) => {
      const at = find(rt, self.items, v);
      const { name } = rt.typeOf(self);
      if (at < 0) rt.fail("ValueError", `${name}.remove(x): x not in ${name}`);
      self.items.splice(at, 1);
      rt.mutated(self);
    },
  ],
  reverse: [
    "",
    (rt, self) => {
      self.items.reverse();
      rt.mutated(self);
    },
  ],
  insert: [
    "index value",
    (rt, self, [index, v]) => {
      const i = Number(rt.toInt(index));
      if (self instanceof Deque && self.items.length === self.max) rt.fail("IndexError", "deque already at its maximum size");
      self.items.splice(i < 0 ? Math.max(0, i + self.items.length) : i, 0, v);
      rt.checkSize(self.items.length);
      rt.mutated(self);
    },
  ],
};

for (const cls of [types.list, types.tuple, types.deque]) methods([cls], shared);
for (const cls of [types.list, types.deque]) methods([cls], changing);

methods<List>([types.list], {
  append: [
    "value",
    (rt, self, [v]) => {
      rt.checkSize(self.items.push(v));
      rt.itemWritten(self, self.items.length - 1, v);
    },
  ],
  extend: ["iterable", (rt, self, [v]) => rt.extend(self, v)],
  pop: [
    "index?",
    (rt, self, [index = -1n]) => {
      const { items } = self;
      if (!items.length) rt.fail("IndexError", "pop from empty list");
      const i = Number(rt.toInt(index));
      const at = i < 0 ? i + items.length : i;
      if (at < 0 || at >= items.length) rt.fail("IndexError", "pop index out of range");
      if (at < items.length - 1) {
        const [v] = items.splice(at, 1);
        rt.mutated(self);
        return v;
      }
      const v = items.pop()!;
      rt.lengthChanged(self);
      return v;
    },
  ],
  copy: ["", (_, self) => new List([...self.items])],
  sort: [
    "* key? reverse?",
    (rt, self, [key, reverse]) => {
      self.items = rt.sorted(self.items, optional(rt, key), reverse !== undefined && rt.truthy(reverse));
      rt.mutated(self);
    },
  ],
});

/** Changes a deque and records it as a whole. */
const moving =
  (run: Method<Deque>): Method<Deque> =>
  (rt, self, args, rest, named) => {
    const result = run(rt, self, args, rest, named);
    rt.mutated(self);
    return result;
  };

function pushLeft(rt: Runtime, self: Deque, v: Value): void {
  if (self.max === 0) return;
  if (self.items.length === self.max) self.items.pop();
  self.items.unshift(v);
  rt.checkSize(self.items.length);
}

types.deque.make = native("deque", "iterable?= maxlen?=", (rt, [v, max]) => {
  const size = max == null ? null : Number(rt.toInt(max));
  if (size !== null && size < 0) rt.fail("ValueError", "maxlen must be non-negative");
  const out = new Deque([], size);
  if (v !== undefined) for (const item of rt.iterate(v)) rt.push(out, item);
  return out;
});

methods<Deque>([types.deque], {
  append: [
    "value",
    (rt, self, [v]) => {
      const full = self.items.length === self.max;
      rt.push(self, v);
      if (full) rt.mutated(self);
      else rt.itemWritten(self, self.items.length - 1, v);
    },
  ],
  appendleft: ["value", moving((rt, self, [v]) => pushLeft(rt, self, v))],
  pop: [
    "",
    (rt, self) => {
      const v = self.items.pop();
      if (v === undefined) return rt.fail("IndexError", "pop from an empty deque");
      rt.lengthChanged(self);
      return v;
    },
  ],
  popleft: [
    "",
    moving((rt, self) => (self.items.length ? self.items.shift() : rt.fail("IndexError", "pop from an empty deque"))),
  ],
  extend: ["iterable", moving((rt, self, [v]) => rt.collect(v).forEach((x) => rt.push(self, x)))],
  extendleft: ["iterable", moving((rt, self, [v]) => rt.collect(v).forEach((x) => pushLeft(rt, self, x)))],
  rotate: [
    "n?",
    moving((rt, self, [n = 1n]) => {
      const { length } = self.items;
      if (!length) return;
      const by = Number(floorModulo(rt.toInt(n), BigInt(length)));
      self.items = [...self.items.slice(length - by), ...self.items.slice(0, length - by)];
    }),
  ],
  copy: ["", (_, self) => new Deque([...self.items], self.max)],
});

// -------------------------------------------------------------------- dicts

const view = (kind: View["type"]): [string, Method<Dict>] => ["", (_, self) => new View(self, kind)];

methods<Dict>([types.dict], {
  keys: view("dict_keys"),
  values: view("dict_values"),
  items: view("dict_items"),
  get: ["key default?", (rt, self, [k, fallback = null]) => self.entries.get(rt.keyOf(k))?.[1] ?? fallback],
  setdefault: [
    "key default?",
    (rt, self, [k, fallback = null]) => {
      const known = self.entries.get(rt.keyOf(k));
      if (known) return known[1];
      rt.dictSet(self, k, fallback);
      return fallback;
    },
  ],
  pop: [
    "key default?",
    (rt, self, [k, fallback]) => {
      const key = rt.keyOf(k);
      const known = self.entries.get(key);
      if (!known) return fallback === undefined ? rt.failKey(k) : fallback;
      self.entries.delete(key);
      rt.mutated(self);
      return known[1];
    },
  ],
  popitem: ["", (rt, self) => popItem(rt, self, true)],
  update: [
    "source? **",
    (rt, self, [v], _, named) => {
      fill(rt, self, v, named);
      rt.mutated(self);
    },
  ],
  clear: [
    "",
    (rt, self) => {
      self.entries.clear();
      rt.mutated(self);
    },
  ],
  copy: ["", (rt, self) => fill(rt, new Dict(self.type, self.factory), self, new Map())],
});

function popItem(rt: Runtime, self: Dict, last: boolean): Value {
  const keys = [...self.entries.keys()];
  if (!keys.length) return rt.failKey(self.type === "OrderedDict" ? "dictionary is empty" : "popitem(): dictionary is empty");
  const key = last ? keys.at(-1)! : keys[0];
  const entry = self.entries.get(key)!;
  self.entries.delete(key);
  rt.mutated(self);
  return new Tuple([...entry]);
}

types.dict.attrs.set(
  "fromkeys",
  native("fromkeys", "iterable value?", (rt, [keys, v = null]) => {
    const out = new Dict();
    for (const k of rt.iterate(keys)) rt.dictSet(out, k, v, false);
    return out;
  }),
);

types.defaultdict.make = native("defaultdict", "factory? source? **", (rt, [factory = null, source], _, named) => {
  if (factory !== null && !isCallable(rt, factory))
    rt.fail("TypeError", "first argument must be callable or None");
  return fill(rt, new Dict("defaultdict", factory), source, named);
});

types.OrderedDict.make = native("OrderedDict", "source? **", (rt, [v], _, named) => fill(rt, new Dict("OrderedDict"), v, named));
methods<Dict>([types.OrderedDict], {
  popitem: ["last?=", (rt, self, [last = true]) => popItem(rt, self, rt.truthy(last))],
  move_to_end: [
    "key last?=",
    (rt, self, [k, last = true]) => {
      const key = rt.keyOf(k);
      const entry = self.entries.get(key);
      if (!entry) return rt.failKey(k);
      self.entries.delete(key);
      if (rt.truthy(last)) self.entries.set(key, entry);
      else self.entries = new Map([[key, entry], ...self.entries]);
      rt.mutated(self);
    },
  ],
});

/** Adds the counts of a dict, or counts the elements of anything else. */
function countInto(rt: Runtime, self: Dict, source: Value | undefined, named: Map<string, Value>, operator = "+"): void {
  const add = (k: Value, n: Value) => {
    const known = self.entries.get(rt.keyOf(k))?.[1] ?? 0n;
    rt.dictSet(self, k, rt.binary(operator, known, n), false);
  };
  if (source instanceof Dict) for (const [k, n] of [...source.entries.values()]) add(k, n);
  else if (source != null) for (const v of rt.iterate(source)) add(v, 1n);
  for (const [k, n] of named) add(k, n);
}

types.Counter.make = native("Counter", "source? **", (rt, [v], _, named) => {
  const out = new Dict("Counter");
  countInto(rt, out, v, named);
  return out;
});
methods<Dict>([types.Counter], {
  most_common: [
    "n?=",
    (rt, self, [n]) => {
      const ranked = rt.mostCommon(self).map((e) => new Tuple([...e]));
      return new List(n == null ? ranked : ranked.slice(0, Math.max(0, Number(rt.toInt(n)))));
    },
  ],
  elements: [
    "",
    (rt, self) =>
      iter("itertools.chain", (function* () {
        for (const [k, n] of [...self.entries.values()])
          for (let i = 0n; i < rt.toInt(n); i++) {
            rt.tick();
            yield k;
          }
      })()),
  ],
  total: ["", (rt, self) => sum(rt, [new List([...self.entries.values()].map((e) => e[1]))])],
  update: [
    "source? **",
    (rt, self, [v], _, named) => {
      countInto(rt, self, v, named);
      rt.mutated(self);
    },
  ],
  subtract: [
    "source? **",
    (rt, self, [v], _, named) => {
      countInto(rt, self, v, named, "-");
      rt.mutated(self);
    },
  ],
});

// --------------------------------------------------------------------- sets

const combining = (operator: string): [string, Method<PySet>] => [
  "*others",
  (rt, self, _, rest) => {
    let out = rt.combine("|", self, new PySet());
    for (const other of rest) {
      if (operator === "|") rt.addAll(out, other);
      else if (other instanceof PySet || other instanceof Dict) out = rt.combine(operator, out, asSet(rt, other));
      else if (operator === "-") rt.removeAll(out, other);
      else {
        const kept = new PySet(self.frozen);
        for (const v of rt.iterate(other)) if (rt.contains(out, v)) rt.setAdd(kept, v);
        out = kept;
      }
    }
    return out;
  },
];

const updating = (operator: string): [string, Method<PySet>] => [
  "*others",
  (rt, self, _, rest) => {
    for (const other of rest) {
      if (operator === "|") rt.addAll(self, other);
      else if (operator === "-" && other !== self) rt.removeAll(self, other);
      else rt.updateSet(operator, self, asSet(rt, other));
    }
    rt.mutated(self);
  },
];

const asSet = (rt: Runtime, v: Value) => (v instanceof PySet ? v : rt.toSet(v));

methods<PySet>([types.set, types.frozenset], {
  copy: ["", (rt, self) => rt.combine("|", self, new PySet())],
  union: combining("|"),
  intersection: combining("&"),
  difference: combining("-"),
  symmetric_difference: ["other", (rt, self, [other]) => rt.combine("^", self, asSet(rt, other))],
  issubset: ["other", (rt, self, [other]) => isSubset(self, asSet(rt, other))],
  issuperset: ["other", (rt, self, [other]) => isSubset(asSet(rt, other), self)],
  isdisjoint: ["other", (rt, self, [other]) => ![...asSet(rt, other).values.keys()].some((k) => self.values.has(k))],
});

const isSubset = (a: PySet, b: PySet) => [...a.values.keys()].every((k) => b.values.has(k));

methods<PySet>([types.set], {
  add: [
    "value",
    (rt, self, [v]) => {
      if (rt.setAdd(self, v)) rt.mutated(self);
    },
  ],
  discard: [
    "value",
    (rt, self, [v]) => {
      if (rt.setDelete(self, v)) rt.mutated(self);
    },
  ],
  remove: [
    "value",
    (rt, self, [v]) => {
      if (!rt.setDelete(self, v)) rt.failKey(v);
      rt.mutated(self);
    },
  ],
  pop: [
    "",
    (rt, self) => {
      if (!self.values.size) return rt.failKey("pop from an empty set");
      if (!self.table && self.values.size > 1) rt.leaveOpen();
      const key = self.table ? self.table.next() : [...self.values.keys()][0];
      const v = self.values.get(key)!;
      rt.setDelete(self, v);
      rt.mutated(self);
      return v;
    },
  ],
  clear: [
    "",
    (rt, self) => {
      self.values.clear();
      self.table = new SetTable();
      rt.mutated(self);
    },
  ],
  update: updating("|"),
  intersection_update: updating("&"),
  difference_update: updating("-"),
  symmetric_difference_update: ["other", (rt, self, [other]) => rt.updateSet("^", self, asSet(rt, other))],
});

// -------------------------------------------------------------------- names

/** `return NotImplemented` lets the other operand try. */
export const notImplemented = new Hint("NotImplemented");

export const builtins = new Map<string, Value>([
  ...Object.entries(functions).map(([name, [parameters, run]]): [string, Value] => [name, native(name, parameters, run)]),
  ...Object.entries(exceptions),
  ...[
    types.object,
    types.int,
    types.float,
    types.bool,
    types.str,
    types.list,
    types.tuple,
    types.set,
    types.frozenset,
    types.dict,
    types.range,
    types.type,
  ].map((cls): [string, Value] => [cls.name, cls]),
  ["NotImplemented", notImplemented],
  ["__name__", "__main__"],
]);

/** Names real Python has. They are refused by name instead of reported as undefined. */
export const unavailable = new Set(
  `aiter anext ascii breakpoint bytearray bytes compile complex copyright credits delattr dir eval exec exit
  getattr globals hasattr help input license locals memoryview open quit setattr slice vars Ellipsis
  BaseExceptionGroup BufferError EOFError ExceptionGroup FileNotFoundError FloatingPointError ImportError IOError
  ModuleNotFoundError OSError PermissionError ReferenceError SystemError SystemExit TimeoutError UnicodeError
  Warning __builtins__ __doc__ __file__ __import__ __loader__ __package__ __spec__ __debug__`.split(/\s+/),
);

/** The same for methods of the built-in types. */
export const unavailableMethods = new Set(
  `as_integer_ratio conjugate denominator encode expandtabs format_map fromhex from_bytes gi_frame hex imag
  isascii isprintable istitle maketrans mro numerator real to_bytes translate with_traceback add_note
  send throw close default_factory func_globals`.split(/\s+/),
);

import { unsupported } from "../errors";
import { decode, encode, encodeRune, isRune, pieces, runeCount } from "./bytes";
import { sprint, sprintf, sprintln } from "./format";
import type { GoInterpreter } from "./interpreter";
import { formatFloat, hypot, log, log10, log2, pow, round, roundToEven, wrap } from "./numbers";
import { quote } from "./quote";
import { sort, type Sortable, stableSort } from "./sort";
import { error, isComparable, isInterface, string, under } from "./types";
import { Box, Many, none, Pointer, pointerTo, Slice, sliceOf, Struct, type Value } from "./values";

type Run = (rt: GoInterpreter, args: Value[]) => Value;

const items = (rt: GoInterpreter, v: Value) => rt.items(v as Slice | null);
const strings = (list: string[]) => sliceOf(list, string);
const refuse = (rt: GoInterpreter, text: string): never => rt.panic(new Box(string, text));

// -------------------------------------------------------------------- fmt

function print(rt: GoInterpreter, text: string): Value {
  const shown = decode(text);
  if (shown.endsWith("\n")) rt.print(shown.slice(0, -1));
  else rt.print(shown, true);
  return new Many([BigInt(text.length), null]);
}

function errorf(rt: GoInterpreter, format: string, args: Value[]): Value {
  const { text, wrapped } = sprintf(rt, format, args);
  const make = (path: string, name: string, fields: Value[]) => {
    const type = rt.libraryType(path, name);
    return new Box(rt.pointerType(type), pointerTo(new Struct(type, fields)));
  };
  const errors = [...new Set(wrapped)].sort((a, b) => a - b).map((i) => args[i]);
  if (!errors.length) return make("errors", "errorString", [text]);
  return errors.length === 1 ? make("fmt", "wrapError", [text, errors[0]]) : make("fmt", "wrapErrors", [text, sliceOf(errors, error)]);
}

// ---------------------------------------------------------------- strings

const SPACE = "[\\t\\n\\v\\f\\r \\u0085\\u00a0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000]";
const spaces = new RegExp(`${SPACE}+`);
const outerSpaces = new RegExp(`^${SPACE}+|${SPACE}+$`, "g");

/** Changes every rune by itself, so that the number of runes stays the same. */
const mapCase = (s: string, change: (c: string) => string) =>
  Array.from(s, (c) => {
    const other = change(c);
    return [...other].length === 1 ? other : c;
  }).join("");
const upper = (s: string) => mapCase(s, (c) => c.toUpperCase());
const lower = (s: string) => mapCase(s, (c) => c.toLowerCase());

/** Undoes `decode(s, true)`. */
const encodeKept = (text: string) =>
  Array.from(text, (c) => (/^[\udc80-\udcff]$/.test(c) ? String.fromCharCode(c.charCodeAt(0) & 0xff) : encode(c))).join("");

function split(s: string, separator: string, most: number): string[] {
  const parts = separator ? s.split(separator) : pieces(s);
  if (most < 0 || parts.length <= most) return parts;
  return [...parts.slice(0, most - 1), parts.slice(most - 1).join(separator)];
}

function replace(rt: GoInterpreter, s: string, old: string, by: string, most: number): string {
  if (old === by || !most) return s;
  if (!old && !s) return by;
  const parts = old ? s.split(old) : ["", ...pieces(s), ""];
  const count = Math.min(parts.length - 1, most < 0 ? Infinity : most);
  rt.checkText(s.length + count * (by.length - old.length));
  return [...parts.slice(0, count), parts.slice(count).join(old)].join(by);
}

function write(rt: GoInterpreter, builder: Value, text: string): bigint {
  const o = rt.deref(builder) as Struct;
  const all = (o.items[0] as string) + text;
  rt.checkText(all.length);
  rt.store(o, 0, all);
  return BigInt(text.length);
}

// ---------------------------------------------------------------- strconv

/** Returns a number and what is wrong: 0 for nothing, 1 for the form and 2 for the size. */
function parse(s: string, base: number, bits: number, unsigned: boolean): [bigint, bigint] {
  const [, sign, rest] = /^([-+]?)(.*)$/s.exec(s)!;
  let digits = rest.toLowerCase();
  if (!base) {
    const prefix = /^0[xbo]/.exec(digits)?.[0];
    base = prefix === "0x" ? 16 : prefix === "0b" ? 2 : prefix || /^0./.test(digits) ? 8 : 10;
    if (/__|_$|^_/.test(digits)) return [0n, 1n];
    digits = digits.slice(prefix ? 2 : 0).replaceAll("_", "");
  }
  if ((unsigned && sign) || !digits || [...digits].some((d) => !/[\da-z]/.test(d) || parseInt(d, 36) >= base)) return [0n, 1n];
  let value = 0n;
  for (const d of digits) if ((value = value * BigInt(base) + BigInt(parseInt(d, 36))) >> 64n) break;
  if (sign === "-") value = -value;
  const size = BigInt(bits || 64);
  const [low, high] = unsigned ? [0n, (1n << size) - 1n] : [-(1n << (size - 1n)), (1n << (size - 1n)) - 1n];
  const nearest = value < low ? low : value > high ? high : value;
  return [wrap(nearest, 64, false), nearest === value ? 0n : 2n];
}

function parseFloat(s: string, bits: number): [number, bigint] {
  const special = /^([-+]?)(inf|infinity|nan)$/i.exec(s);
  if (special) return [special[2].toLowerCase() === "nan" ? NaN : special[1] === "-" ? -Infinity : Infinity, 0n];
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return [0, 1n];
  const x = bits === 32 ? Math.fround(Number(s)) : Number(s);
  return [x, Number.isFinite(x) ? 0n : 2n];
}

// ---------------------------------------------------------------- sorting

function sortable(rt: GoInterpreter, slice: Slice, less: (i: number, j: number) => boolean): Sortable {
  return {
    less(i, j) {
      rt.tick();
      return less(i, j);
    },
    swap(i, j) {
      rt.tick();
      const [a, b] = [rt.dup(rt.element(slice, i)), rt.dup(rt.element(slice, j))];
      rt.setElement(slice, i, b);
      rt.setElement(slice, j, a);
    },
  };
}

type How = typeof sort;

const sortSlice =
  (how: How): Run =>
  (rt, [x, less]) => {
    if (!(x instanceof Box) || under(x.type).kind !== "slice") return refuse(rt, "reflect: call of Swapper on a value that is not a slice");
    const slice = x.value as Slice | null;
    if (slice) how(sortable(rt, slice, (i, j) => rt.call(less, [BigInt(i), BigInt(j)]) as boolean), slice.length);
    return none;
  };

const sortBy =
  (how: How): Run =>
  (rt, [x, compare]) => {
    const slice = x as Slice | null;
    const less = (i: number, j: number) => (rt.call(compare, [rt.element(slice!, i), rt.element(slice!, j)]) as bigint) < 0n;
    if (slice) how(sortable(rt, slice, less), slice.length);
    return none;
  };

const sortInterface =
  (how: How): Run =>
  (rt, [data]) => {
    if (!(data instanceof Box)) return rt.fail("errorString", "invalid memory address or nil pointer dereference");
    const at = (name: string, i: number, j: number) => rt.callMethod(data, name, [BigInt(i), BigInt(j)]);
    how({ less: (i, j) => at("Less", i, j) as boolean, swap: (i, j) => void at("Swap", i, j) }, Number(rt.callMethod(data, "Len", [])));
    return none;
  };

const sortOrdered: Run = (rt, [slice]) => {
  const list = items(rt, slice);
  rt.tick(list.length * 4);
  const isNaN = (v: Value) => Number(Number.isNaN(v));
  const sorted = list.toSorted((a, b) => isNaN(b) - isNaN(a) || (a! < b! ? -1 : a! > b! ? 1 : 0));
  sorted.forEach((v, i) => v !== list[i] && rt.setElement(slice as Slice, i, v));
  return none;
};

// ----------------------------------------------------------------- errors

function fill(rt: GoInterpreter, err: Box, target: Value): boolean {
  if (!(target instanceof Box)) return refuse(rt, "errors: target cannot be nil");
  const pointer = under(target.type);
  if (pointer.kind !== "pointer" || !(target.value instanceof Pointer)) return refuse(rt, "errors: target must be a non-nil pointer");
  if (!rt.checker.matches(err.type, pointer.to)) return false;
  rt.setThrough(target.value, isInterface(pointer.to) ? err : err.value);
  return true;
}

// ------------------------------------------------------------------- math

const math: Record<string, (x: number) => number> = {
  Abs: Math.abs,
  Acos: Math.acos,
  Asin: Math.asin,
  Atan: Math.atan,
  Cbrt: Math.cbrt,
  Ceil: Math.ceil,
  Cos: Math.cos,
  Exp: Math.exp,
  Floor: Math.floor,
  Log: log,
  Log10: log10,
  Log2: log2,
  Round: round,
  RoundToEven: roundToEven,
  Sin: Math.sin,
  Sqrt: Math.sqrt,
  Tan: Math.tan,
  Trunc: Math.trunc,
};

const isNegative = (x: Value) => (x as number) < 0 || Object.is(x, -0);

const classes = new Map(["L", "Lu", "Ll", "Nd", "N", "P"].map((name) => [name, new RegExp(`^\\p{${name}}$`, "u")]));
const changeRune = (r: Value, change: (s: string) => string): Value =>
  isRune(Number(r)) ? BigInt(change(String.fromCodePoint(Number(r))).codePointAt(0)!) : r;

/** The library functions that are not written in Go, by package and name. */
export const natives: Record<string, Run> = {
  "fmt.Print": (rt, [a]) => print(rt, sprint(rt, items(rt, a))),
  "fmt.Println": (rt, [a]) => print(rt, sprintln(rt, items(rt, a))),
  "fmt.Printf": (rt, [format, a]) => print(rt, sprintf(rt, format as string, items(rt, a)).text),
  "fmt.Sprint": (rt, [a]) => sprint(rt, items(rt, a)),
  "fmt.Sprintln": (rt, [a]) => sprintln(rt, items(rt, a)),
  "fmt.Sprintf": (rt, [format, a]) => sprintf(rt, format as string, items(rt, a)).text,
  "fmt.Errorf": (rt, [format, a]) => errorf(rt, format as string, items(rt, a)),

  "errors.same": (rt, [a, b]) => a instanceof Box && isComparable(a.type) && rt.equal(a, b),
  "errors.fill": (rt, [err, target]) => fill(rt, err as Box, target),

  "strings.Builder.WriteString": (rt, [b, s]) => new Many([write(rt, b, s as string), null]),
  "strings.Builder.WriteByte": (rt, [b, c]) => {
    write(rt, b, String.fromCharCode(Number(c)));
    return null;
  },
  "strings.Builder.WriteRune": (rt, [b, r]) => new Many([write(rt, b, encodeRune(Number(r))), null]),
  "strings.Builder.Write": (rt, [b, p]) =>
    new Many([write(rt, b, items(rt, p).map((c) => String.fromCharCode(Number(c))).join("")), null]),
  "strings.HasPrefix": (_, [s, prefix]) => (s as string).startsWith(prefix as string),
  "strings.HasSuffix": (_, [s, suffix]) => (s as string).endsWith(suffix as string),
  "strings.Index": (_, [s, part]) => BigInt((s as string).indexOf(part as string)),
  "strings.LastIndex": (_, [s, part]) => BigInt((s as string).lastIndexOf(part as string)),
  "strings.SplitN": (_, [s, separator, most]) => (most ? strings(split(s as string, separator as string, Number(most))) : null),
  "strings.Fields": (_, [s]) => strings(decode(s as string, true).split(spaces).filter(Boolean).map(encodeKept)),
  "strings.Join": (rt, [list, separator]) => {
    const parts = items(rt, list) as string[];
    rt.checkText(parts.reduce((sum, p) => sum + p.length, 0) + Math.max(0, parts.length - 1) * (separator as string).length);
    return parts.join(separator as string);
  },
  "strings.Repeat": (rt, [s, count]) => {
    if ((count as bigint) < 0n) return refuse(rt, "strings: negative Repeat count");
    rt.checkText((s as string).length * Number(count));
    return s ? (s as string).repeat(Number(count)) : "";
  },
  "strings.Replace": (rt, [s, old, by, most]) => replace(rt, s as string, old as string, by as string, Number(most)),
  "strings.ToUpper": (_, [s]) => encode(upper(decode(s as string))),
  "strings.ToLower": (_, [s]) => encode(lower(decode(s as string))),
  "strings.TrimSpace": (_, [s]) => encodeKept(decode(s as string, true).replace(outerSpaces, "")),
  "strings.Count": (_, [s, part]) => BigInt(part ? (s as string).split(part as string).length - 1 : runeCount(s as string) + 1),

  "strconv.parse": (_, [s, base, bits, unsigned]) => new Many(parse(s as string, Number(base), Number(bits), unsigned as boolean)),
  "strconv.parseFloat": (_, [s, bits]) => new Many(parseFloat(s as string, Number(bits))),
  "strconv.FormatInt": (rt, [i, base]) => {
    if ((base as bigint) < 2n || (base as bigint) > 36n) return refuse(rt, "strconv: illegal AppendInt/FormatInt base");
    return (i as bigint).toString(Number(base));
  },
  "strconv.FormatFloat": (rt, [f, format, precision, bits]) => {
    const verb = String.fromCharCode(Number(format));
    if (!"eEfgG".includes(verb)) return unsupported(`strconv.FormatFloat with '${verb}'`, rt.position);
    rt.checkText(Number(precision));
    return formatFloat(f as number, verb, Number(precision), Number(bits));
  },
  "strconv.Quote": (_, [s]) => encode(quote(decode(s as string, true))),

  "sort.Sort": sortInterface(sort),
  "sort.Stable": sortInterface(stableSort),
  "sort.Slice": sortSlice(sort),
  "sort.SliceStable": sortSlice(stableSort),
  "slices.Sort": sortOrdered,
  "slices.SortFunc": sortBy(sort),
  "slices.SortStableFunc": sortBy(stableSort),

  "math.Atan2": (_, [y, x]) => Math.atan2(y as number, x as number),
  "math.Hypot": (_, [p, q]) => hypot(p as number, q as number),
  "math.Inf": (_, [sign]) => ((sign as bigint) >= 0n ? Infinity : -Infinity),
  "math.IsInf": (_, [f, sign]) => ((sign as bigint) >= 0n && f === Infinity) || ((sign as bigint) <= 0n && f === -Infinity),
  "math.Mod": (_, [x, y]) => (x as number) % (y as number),
  "math.Copysign": (_, [f, sign]) => (isNegative(f) === isNegative(sign) ? f : -(f as number)),
  "math.NaN": () => NaN,
  "math.Pow": (_, [x, y]) => pow(x as number, y as number),
  "math.Signbit": (_, [x]) => isNegative(x),
  ...Object.fromEntries(Object.entries(math).map(([name, run]): [string, Run] => [`math.${name}`, (_, [x]) => run(x as number)])),

  "unicode.is": (_, [name, r]) => isRune(Number(r)) && classes.get(name as string)!.test(String.fromCodePoint(Number(r))),
  "unicode.ToUpper": (_, [r]) => changeRune(r, upper),
  "unicode.ToLower": (_, [r]) => changeRune(r, lower),
  "unicode/utf8.RuneCountInString": (_, [s]) => BigInt(runeCount(s as string)),
};

import { unsupported } from "../errors";
import type { PythonInterpreter } from "./interpreter";
import { exponentText, fixed, floatRepr, scientific } from "./numbers";
import { quote } from "./quote";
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
  Module,
  Native,
  Obj,
  PySet,
  Range,
  Tuple,
  type Value,
  View,
} from "./values";

const inCollections = new Set(["deque", "defaultdict", "Counter", "OrderedDict"]);

export const typeLabel = (cls: Cls): string => {
  if (!cls.builtin) return `__main__.${cls.name}`;
  return inCollections.has(cls.name) ? `collections.${cls.name}` : cls.name;
};

/** A text with an address, which no two runs share. */
const located = (rt: PythonInterpreter, o: Obj, text: string): string => {
  rt.leaveOpen();
  return `<${text} at 0x${(0x7f0000000000 + rt.serial(o) * 16).toString(16).padStart(12, "0")}>`;
};

export function repr(rt: PythonInterpreter, value: Value, seen: Obj[] = []): string {
  rt.tick();
  if (value === null) return "None";
  if (typeof value === "string") {
    rt.tick(value.length >> 4);
    return quote(value);
  }
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value === "bigint") return rt.digits(value);
  if (typeof value === "number") return floatRepr(value);

  const inside = (o: Obj, open: string, close: string, parts: () => string[]) => {
    if (seen.includes(o)) return `${open}...${close}`;
    seen.push(o);
    const out = open + parts().join(", ") + close;
    seen.pop();
    rt.checkText(out.length);
    return out;
  };
  const all = (values: Iterable<Value>) => {
    let size = 0;
    return Array.from(values, (v) => {
      const text = repr(rt, v, seen);
      rt.checkText((size += text.length));
      return text;
    });
  };
  const pairs = (entries: Iterable<[Value, Value]>) => () => {
    let size = 0;
    return Array.from(entries, ([k, v]) => {
      const text = `${repr(rt, k, seen)}: ${repr(rt, v, seen)}`;
      rt.checkText((size += text.length));
      return text;
    });
  };

  if (value instanceof List) return inside(value, "[", "]", () => all(value.items));
  if (value instanceof Tuple)
    return inside(value, "(", value.items.length === 1 ? ",)" : ")", () => all(value.items));
  if (value instanceof Deque)
    return inside(value, "deque([", value.max === null ? "])" : `], maxlen=${value.max})`, () => all(value.items));
  if (value instanceof PySet) {
    const [open, close] = value.frozen ? ["frozenset({", "})"] : ["{", "}"];
    if (!value.values.size) return value.frozen ? "frozenset()" : "set()";
    return inside(value, open, close, () => all(rt.ordered(value)));
  }
  if (value instanceof Dict) {
    const { type, entries } = value;
    if (type === "dict") return inside(value, "{", "}", pairs(entries.values()));
    if (type === "defaultdict")
      return inside(value, `defaultdict(${repr(rt, value.factory, seen)}, {`, "})", pairs(entries.values()));
    if (!entries.size) return `${type}()`;
    const shown = type === "Counter" ? rt.mostCommon(value) : [...entries.values()];
    return inside(value, `${type}({`, "})", pairs(shown));
  }
  if (value instanceof Range) {
    const { start, stop, step } = value;
    return `range(${start}, ${stop}${step === 1n ? "" : `, ${step}`})`;
  }
  if (value instanceof View) return inside(value, `${value.type}([`, "])", () => all(rt.viewed(value)));
  if (value instanceof Cls) return `<class '${typeLabel(value)}'>`;
  if (value instanceof Native) return `<built-in function ${value.name}>`;
  if (value instanceof Func) return located(rt, value, `function ${value.name}`);
  if (value instanceof Iter) return located(rt, value, `${value.type} object`);
  if (value instanceof Bound) return located(rt, value, "bound method");
  if (value instanceof Module) return `<module '${value.name}'>`;
  if (value instanceof Hint) return value.name;
  if (value instanceof Inst) {
    const own = rt.special(value, "__repr__");
    if (own) return rt.expectText(rt.call(own, []), value, "__repr__");
    if (!(value instanceof Exc)) return located(rt, value, `${typeLabel(value.cls)} object`);
    return `${value.cls.name}(${all(value.args).join(", ")})`;
  }
  if (value instanceof Descriptor) return located(rt, value, `${value.type} object`);
  return unsupported("printing this value");
}

/** `str(value)`, which is also what `print` shows. */
export function str(rt: PythonInterpreter, value: Value): string {
  if (typeof value === "string") return value;
  if (value instanceof Inst) {
    const own = rt.special(value, "__str__");
    if (own) return rt.expectText(rt.call(own, []), value, "__str__");
    if (value instanceof Exc && !rt.special(value, "__repr__")) return errorText(rt, value);
  }
  return repr(rt, value);
}

/** The message of an exception. */
export function errorText(rt: PythonInterpreter, e: Exc): string {
  if (!e.args.length) return "";
  if (e.args.length > 1) return repr(rt, new Tuple(e.args));
  // A KeyError shows its key as a literal.
  for (let c: Cls | null = e.cls; c; c = c.parent) if (c.builtin && c.name === "KeyError") return repr(rt, e.args[0]);
  return str(rt, e.args[0]);
}

// -------------------------------------------------------------- format specs

const SPEC = /^(?:(.)?([<>=^]))?([-+ ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([a-zA-Z%])?$/su;

function group(digits: string, separator: string, size: number): string {
  if (!separator) return digits;
  const parts: string[] = [];
  for (let end = digits.length; end > 0; end -= size) parts.push(digits.slice(Math.max(0, end - size), end));
  return parts.reverse().join(separator);
}

/** `alternate` is the `#` flag, which keeps the point and the zeros after it. */
function formatFloat(x: number, type: string, precision: number, alternate: boolean): string {
  if (Number.isNaN(x)) return "nan";
  if (!Number.isFinite(x)) return "inf";
  const point = alternate ? "." : "";
  if (type === "f") return fixed(x, precision) + (precision ? "" : point);
  if (type === "%") return `${formatFloat(x * 100, "f", precision, alternate)}%`;
  if (type === "e") {
    const { digits, exponent } = scientific(x, precision);
    return `${digits[0]}${precision ? `.${digits.slice(1)}` : point}${exponentText(exponent)}`;
  }
  const size = precision || 1;
  const { digits, exponent } = scientific(x, size - 1);
  const plain = type === "" ? size - 1 : size;
  const trim = (s: string) => (alternate || !s.includes(".") ? s : s.replace(/\.?0+$/, ""));
  if (exponent < -4 || exponent >= plain)
    return trim(size > 1 ? `${digits[0]}.${digits.slice(1)}` : digits + point) + exponentText(exponent);
  if (exponent < 0) return trim(`0.${"0".repeat(-exponent - 1)}${digits}`);
  const rest = digits.slice(exponent + 1);
  return trim(rest ? `${digits.slice(0, exponent + 1)}.${rest}` : digits + point);
}

/** `format(value, spec)` for the types that have one. */
export function format(rt: PythonInterpreter, value: Value, spec: string): string {
  if (spec === "") return str(rt, value);
  const typeName = rt.typeOf(value).name;
  if (value instanceof Obj || value === null) {
    const own = value instanceof Inst && rt.special(value, "__format__");
    if (own) return rt.expectText(rt.call(own, [spec]), value, "__format__");
    return rt.fail("TypeError", `unsupported format string passed to ${typeName}.__format__`);
  }
  const match = SPEC.exec(spec);
  if (!match) return rt.fail("ValueError", `Invalid format specifier '${spec}' for object of type '${typeName}'`);
  const [, fill, align, sign = "-", alternate, zero, width = "0", separator = "", digits, type = ""] = match;
  const wide = Number(width);
  const precision = digits === undefined ? undefined : Number(digits);
  rt.checkText(Math.max(wide, precision ?? 0));
  rt.tick(wide + (precision ?? 0));
  if (separator && (type || typeof value === "string") && !(separator === "," ? "deEfFgG%" : "deEfFgG%boxX").includes(type || "s"))
    rt.fail("ValueError", `Cannot specify '${separator}' with '${type || "s"}'.`);
  const unknown = () => rt.fail("ValueError", `Unknown format code '${type}' for object of type '${typeName}'`);

  const f = fill ?? (zero ? "0" : " ");
  const pad = (prefix: string, body: string, fallback: string): string => {
    const missing = wide - rt.size(prefix) - rt.size(body);
    const side = align ?? (zero && fallback === ">" ? "=" : fallback);
    if (missing <= 0) return prefix + body;
    if (side === "=") return prefix + f.repeat(missing) + body;
    const left = side === "<" ? 0 : side === ">" ? missing : missing >> 1;
    return f.repeat(left) + prefix + body + f.repeat(missing - left);
  };

  if (typeof value === "string") {
    if (type && type !== "s") unknown();
    if (match[3]) rt.fail("ValueError", `${sign === " " ? "Space" : "Sign"} not allowed in string format specifier`);
    if (alternate) rt.fail("ValueError", "Alternate form (#) not allowed in string format specifier");
    if (align === "=") rt.fail("ValueError", "'=' alignment not allowed in string format specifier");
    return pad("", precision === undefined ? value : [...value].slice(0, precision).join(""), "<");
  }

  /** Zeros in front of the number are grouped like its digits. */
  const number = (negative: boolean, prefix: string, whole: string, rest: string, size = 3): string => {
    const signs = (negative ? "-" : sign === "-" ? "" : sign) + prefix;
    if (separator && f === "0" && (align ?? "=") === "=") {
      const room = wide - signs.length - rest.length;
      whole = whole.padStart(room - Math.floor((room - 1) / (size + 1)), "0");
    }
    return pad(signs, group(whole, separator, size) + rest, ">");
  };

  if (typeof value !== "number" && !/^[eEfFgG%]$/.test(type)) {
    const n = BigInt(value);
    if (type && !"bcdnoxX".includes(type)) unknown();
    if (precision !== undefined) rt.fail("ValueError", "Precision not allowed in integer format specifier");
    if (type === "c" && match[3]) rt.fail("ValueError", "Sign not allowed with integer format specifier 'c'");
    if (type === "c") return pad("", rt.character(n), "<");
    const bases: Record<string, [number, string]> = { b: [2, "0b"], o: [8, "0o"], x: [16, "0x"], X: [16, "0X"] };
    if (type in bases) {
      const [base, prefix] = bases[type];
      const text = (n < 0n ? -n : n).toString(base);
      return number(n < 0n, alternate ? prefix : "", type === "X" ? text.toUpperCase() : text, "", 4);
    }
    return number(n < 0n, "", rt.digits(n < 0n ? -n : n), "");
  }

  if (type && !/^[eEfFgGn%]$/.test(type)) unknown();
  const x = rt.toFloat(value);
  const lower = type.toLowerCase();
  let text: string;
  if (type || precision !== undefined) {
    text = formatFloat(x, lower === "n" ? "g" : lower, precision ?? 6, Boolean(alternate));
    // Without a type at least one decimal stays.
    if (!type && /^\d+$/.test(text)) text += ".0";
  } else text = floatRepr(Math.abs(x));
  if (type && type !== lower) text = text.toUpperCase();
  const [, whole, rest] = /^(\d*)(.*)$/s.exec(text)!;
  return number(x < 0 || Object.is(x, -0), "", whole, rest);
}

/** `"%d items" % value`. */
export function formatPercent(rt: PythonInterpreter, template: string, value: Value): string {
  const values = value instanceof Tuple ? value.items : [value];
  let used = 0;
  const text = template.replace(
    /%(?:(\([^)]*\))|([-+ 0#]*)(\*|\d+)?(?:\.(\*|\d+))?([a-zA-Z%])?)/g,
    (_, key: string, flags: string, width: string, precision: string, type: string) => {
      if (key || width === "*" || precision === "*") unsupported("this kind of % formatting", rt.position);
      if (type === "%") return "%";
      if (!type) return rt.fail("ValueError", "incomplete format");
      if (used >= values.length) return rt.fail("TypeError", `not enough arguments for format string (got ${values.length})`);
      const v = values[used++];
      const left = flags.includes("-");
      const point = precision === undefined ? "" : `.${precision}`;
      if ("sra".includes(type))
        return format(rt, type === "s" ? str(rt, v) : repr(rt, v), `${left ? "<" : ">"}${width ?? ""}${point}`);
      if (type === "c") return format(rt, typeof v === "string" ? v : rt.character(rt.toInt(v)), `>${width ?? ""}`);
      if (!"diuoxXeEfFgG".includes(type)) return rt.fail("ValueError", `unsupported format character '${type}'`);
      if (typeof v !== "bigint" && typeof v !== "number" && typeof v !== "boolean")
        return rt.fail("TypeError", `format argument${value instanceof Tuple ? ` ${used}` : ""}: %${type} requires ${"oxX".includes(type) ? "an integer" : "a real number"}, not ${rt.typeOf(v).name}`);
      if ("oxX".includes(type) && typeof v === "number")
        return rt.fail("TypeError", `format argument${value instanceof Tuple ? ` ${used}` : ""}: %${type} requires an integer, not float`);
      const whole = "diu".includes(type);
      const sign = flags.includes("+") ? "+" : flags.includes(" ") ? " " : "";
      const zero = !left && flags.includes("0") ? "0" : "";
      const spec = `${left ? "<" : ""}${sign}${flags.includes("#") ? "#" : ""}${zero}${width ?? ""}${whole ? "" : point}${whole ? "d" : type}`;
      return format(rt, whole ? rt.truncate(v) : v, spec);
    },
  );
  if (used < values.length && !(value instanceof Dict || value instanceof List))
    rt.fail(
      "TypeError",
      `not all arguments converted during string formatting (required ${used}, got ${values.length})`,
    );
  rt.checkText(text.length);
  return text;
}

/** `"{} {name:>5}".format(...)`. */
export function formatBraces(
  rt: PythonInterpreter,
  template: string,
  values: Value[],
  names: Map<string, Value>,
): string {
  let next = 0;
  const pick = (name: string): Value => {
    if (/[.[]/.test(name)) unsupported("attributes and indexes inside str.format", rt.position);
    if (name === "" || /^\d+$/.test(name)) {
      const i = name === "" ? next++ : Number(name);
      if (i >= values.length)
        return rt.fail("IndexError", `Replacement index ${i} out of range for positional args tuple`);
      return values[i];
    }
    const found = names.get(name);
    return found === undefined ? rt.failKey(name) : found;
  };
  let out = "";
  for (let i = 0; i < template.length; ) {
    const c = template[i];
    if (c !== "{" && c !== "}") {
      out += c;
      i++;
    } else if (template[i + 1] === c) {
      out += c;
      i += 2;
    } else {
      if (c === "}") rt.fail("ValueError", "Single '}' encountered in format string");
      let depth = 1;
      let end = i + 1;
      for (; end < template.length && depth; end++) depth += template[end] === "{" ? 1 : template[end] === "}" ? -1 : 0;
      if (depth) rt.fail("ValueError", "expected '}' before end of string");
      const [, name, conversion, spec = ""] = /^([^!:]*)(?:!(.))?(?::(.*))?$/s.exec(template.slice(i + 1, end - 1))!;
      const value = pick(name);
      const inner = spec.replace(/\{([^{}]*)\}/g, (_, n: string) => str(rt, pick(n)));
      out += format(rt, conversion === "r" ? repr(rt, value) : conversion ? str(rt, value) : value, inner);
      i = end;
    }
    rt.checkText(out.length);
  }
  return out;
}

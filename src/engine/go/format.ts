import { unsupported } from "../errors";
import { decode, encode, encodeRune, isRune, pieces, REPLACEMENT, runeCount, runes } from "./bytes";
import type { GoInterpreter } from "./interpreter";
import { formatFloat } from "./numbers";
import { isPrintable, quote } from "./quote";
import { type Basic, identical, isByte, isHidden, type Struct as StructType, type Type, typeText, under } from "./types";
import { type Arr, Box, type MapObj, Panic, Pointer, type Slice, type Struct, type Value } from "./values";

const quoted = (s: string, ascii = false) => encode(quote(decode(s, true), '"', ascii));

/** The package fmt: writes values the way Go does. Its text holds bytes, like every Go string. */
class Printer {
  out = "";
  /** Positions of the arguments of `%w`. */
  wrapped: number[] = [];
  private width: number | null = null;
  private precision: number | null = null;
  private minus = false;
  private plus = false;
  private sharp = false;
  private space = false;
  private zero = false;
  private plusV = false;
  private sharpV = false;
  private erroring = false;

  constructor(private readonly rt: GoInterpreter) {}

  private write(text: string): void {
    this.out += text;
    this.rt.checkText(this.out.length);
  }

  private reset(): void {
    this.width = this.precision = null;
    this.minus = this.plus = this.sharp = this.space = this.zero = this.plusV = this.sharpV = false;
  }

  private padding(count: number, zero = this.zero): string {
    if (count <= 0) return "";
    this.rt.checkText(count);
    return (zero && !this.minus ? "0" : " ").repeat(count);
  }

  private pad(text: string, zero = this.zero): void {
    const fill = this.width === null ? "" : this.padding(this.width - runeCount(text), zero);
    this.write(this.minus ? text + fill : fill + text);
  }

  // ------------------------------------------------------------- kinds

  private integer(value: bigint, { unsigned, bits }: Basic, verb: string, bad: () => void): void {
    switch (verb) {
      case "v":
        if (!this.sharpV || !unsigned) return this.digits(value, 10, verb);
        this.sharp = true;
        this.digits(value, 16, verb);
        this.sharp = false;
        return;
      case "d":
        return this.digits(value, 10, verb);
      case "b":
        return this.digits(value, 2, verb);
      case "o":
      case "O":
        return this.digits(value, 8, verb);
      case "x":
      case "X":
        return this.digits(value, 16, verb);
      case "c":
      case "q":
      case "U": {
        const code = Number(BigInt.asUintN(bits === 64 ? 64 : 32, value));
        if (verb === "U") return this.unicode(BigInt.asUintN(64, value));
        const rune = isRune(code) ? code : REPLACEMENT;
        return this.pad(verb === "c" ? encodeRune(rune) : encode(quote(String.fromCodePoint(rune), "'", this.plus)));
      }
      default:
        return bad();
    }
  }

  private digits(value: bigint, base: number, verb: string): void {
    const negative = value < 0n;
    let text = (negative ? -value : value).toString(base);
    if (verb === "X") text = text.toUpperCase();
    const sign = negative ? "-" : this.plus ? "+" : this.space ? " " : "";
    let least = 0;
    if (this.precision !== null) {
      least = this.precision;
      if (!least && !value) return this.write(this.padding(this.width ?? 0, false));
    } else if (this.zero && !this.minus && this.width !== null) least = this.width - (sign ? 1 : 0);
    this.rt.checkText(least);
    text = text.padStart(least, "0");
    if (this.sharp) {
      if (base === 2) text = `0b${text}`;
      else if (base === 8 && !text.startsWith("0")) text = `0${text}`;
      else if (base === 16) text = `0${verb === "X" ? "X" : "x"}${text}`;
    }
    if (verb === "O") text = `0o${text}`;
    this.pad(sign + text, false);
  }

  private unicode(value: bigint): void {
    let text = `U+${value.toString(16).toUpperCase().padStart(Math.max(4, this.precision ?? 0), "0")}`;
    if (this.sharp && value <= 0x10ffffn && isPrintable(String.fromCodePoint(Number(value)))) text += ` '${encodeRune(Number(value))}'`;
    this.pad(text, false);
  }

  private float(value: number, bits: number, verb: string, bad: () => void): void {
    if (!"vgGeEfF".includes(verb)) return "bxX".includes(verb) ? unsupported(`%${verb} with a float`, this.rt.position) : bad();
    const kind = verb === "v" ? "g" : verb === "F" ? "f" : verb;
    if (this.sharp && kind !== "f") unsupported("the flag # with a float", this.rt.position);
    const precision = this.precision ?? ("eEf".includes(kind) ? 6 : -1);
    this.rt.checkText(precision);
    let text = formatFloat(value, kind, precision, bits);
    if (this.sharpV && this.precision === null) text = formatFloat(value, "g", -1, bits);
    if (!/^[-+]/.test(text)) text = `+${text}`;
    if (this.space && text[0] === "+" && !this.plus) text = ` ${text.slice(1)}`;
    if (/^.[IN]/.test(text)) {
      if (text[1] === "N" && !this.space && !this.plus) text = text.slice(1);
      else if (text[0] === "+" && !this.plus && text[1] !== "I") text = text.slice(1);
      return this.pad(text, false);
    }
    if (!this.plus && text[0] === "+") return this.pad(text.slice(1));
    // The sign goes before the zeros.
    if (this.zero && !this.minus && this.width !== null && this.width > text.length)
      return this.write(text[0] + this.padding(this.width - text.length) + text.slice(1));
    this.pad(text);
  }

  private truncated(s: string): string {
    return this.precision === null ? s : pieces(s).slice(0, this.precision).join("");
  }

  private text(s: string, verb: string, bad: () => void): void {
    switch (verb) {
      case "v":
      case "s":
        return this.pad(this.sharpV ? quoted(this.truncated(s)) : this.truncated(s));
      case "x":
      case "X":
        return this.hex(s, verb);
      case "q": {
        const cut = this.truncated(s);
        if (this.sharp && !/[`\x00-\x08\x0a-\x1f\x7f]/.test(cut)) return this.pad(`\`${cut}\``);
        return this.pad(quoted(cut, this.plus));
      }
      default:
        return bad();
    }
  }

  private hex(s: string, verb: string): void {
    const bytes = [...s.slice(0, this.precision ?? undefined)].map((c) => c.charCodeAt(0).toString(16).padStart(2, "0"));
    const mark = this.sharp && bytes.length ? "0x" : "";
    const text = this.space ? bytes.map((b) => mark + b).join(" ") : mark + bytes.join("");
    this.pad(verb === "X" ? text.toUpperCase() : text);
  }

  // ------------------------------------------------------------ values

  /** `arg` is an interface value. */
  arg(arg: Value, verb: string): void {
    if (!(arg instanceof Box)) {
      if (verb === "T" || verb === "v") this.pad("<nil>");
      else this.write(`%!${verb}(<nil>)`);
      return;
    }
    if (verb === "T") return this.pad(this.truncated(encode(typeText(arg.type, true))));
    if (verb === "p") {
      if (["pointer", "map", "slice", "func"].includes(under(arg.type).kind)) return this.address(arg.value, verb, () => {});
      return this.bad(arg.type, arg.value, verb);
    }
    this.value(arg.type, arg.value, verb, 0, false);
  }

  /** Where something is in memory differs between runs. */
  private address(value: Value, verb: string, bad: () => void): void {
    if (!"vpbodxX".includes(verb)) return bad();
    if (value === null) {
      if (verb === "v") return this.pad("<nil>");
      return verb === "p" ? this.pad("0x0") : this.digits(0n, verb === "b" ? 2 : verb === "o" ? 8 : verb === "d" ? 10 : 16, verb);
    }
    this.rt.leaveOpen();
    this.pad("0xc000012345");
  }

  private bad(type: Type, value: Value, verb: string): void {
    this.erroring = true;
    this.write(`%!${verb}(${encode(typeText(type, true))}=`);
    this.value(type, value, "v", 0, true);
    this.write(")");
    this.erroring = false;
  }

  /** Uses the method Error or String of a value. */
  private method(type: Type, value: Value, verb: string): boolean {
    if (this.erroring) return false;
    if (this.sharpV || !"vsxXq".includes(verb)) return false;
    const name = ["Error", "String"].find((n) => this.rt.givesText(type, n));
    if (!name) return false;
    let text: string;
    try {
      text = this.rt.callMethod(new Box(type, value), name, []) as string;
    } catch (e) {
      if (!(e instanceof Panic)) throw e;
      if (value === null) this.write("<nil>");
      else {
        this.write(`%!${verb}(PANIC=${name} method: `);
        this.arg(e.value, "v");
        this.write(")");
      }
      return true;
    }
    this.text(text, verb, () => {});
    return true;
  }

  /** `hidden` is set inside a field that starts with a small letter, whose methods fmt cannot call. */
  private value(type: Type, value: Value, verb: string, depth: number, hidden: boolean): void {
    this.rt.tick();
    if (!hidden && this.method(type, value, verb)) return;
    const u = under(type);
    const bad = () => this.bad(type, value, verb);
    const name = () => encode(typeText(type, true));
    switch (u.kind) {
      case "basic":
        if (u.group === "bool") return verb === "t" || verb === "v" ? this.pad(String(value)) : bad();
        if (u.group === "int") return this.integer(value as bigint, u, verb, bad);
        if (u.group === "float") return this.float(value as number, u.bits, verb, bad);
        return this.text(value as string, verb, bad);
      case "interface":
        if (value instanceof Box) return this.value(value.type, value.value, verb, depth + 1, hidden);
        return this.write(this.sharpV ? `${name()}(nil)` : "<nil>");
      case "map": {
        if (this.sharpV && value === null) return this.write(`${name()}(nil)`);
        const entries = value ? this.rt.sortedEntries(value as MapObj, u.key) : [];
        return this.sequence(
          this.sharpV ? `${name()}{` : "map[",
          this.sharpV ? "}" : "]",
          entries.map(([k, v]) => () => {
            this.value(u.key, k, verb, depth + 1, hidden);
            this.write(":");
            this.value(u.value, v, verb, depth + 1, hidden);
          }),
        );
      }
      case "struct": {
        if (type.kind === "named" && type.pkg !== "main") unsupported(`printing a ${typeText(type)}`, this.rt.position);
        const { fields } = u as StructType;
        return this.sequence(
          `${this.sharpV ? name() : ""}{`,
          "}",
          fields.map((f, i) => () => {
            if (this.plusV || this.sharpV) this.write(`${encode(f.name)}:`);
            this.value(f.type, (value as Struct).items[i], verb, depth + 1, hidden || isHidden(f.name, "main", ""));
          }),
        );
      }
      case "slice":
      case "array": {
        const items = u.kind === "slice" ? this.rt.items(value as Slice | null) : (value as Arr).items;
        if (isByte(u.element) && "sqxX".includes(verb)) return this.text(items.map((b) => String.fromCharCode(Number(b))).join(""), verb, bad);
        // fmt knows this one type by its other name.
        const title = !depth && type.kind === "slice" && isByte(type.element) && u.element.kind === "basic" ? "[]byte" : name();
        if (this.sharpV && value === null) return this.write(`${title}(nil)`);
        return this.sequence(
          this.sharpV ? `${title}{` : "[",
          this.sharpV ? "}" : "]",
          items.map((v) => () => this.value(u.element, v, verb, depth + 1, hidden)),
        );
      }
      case "pointer":
        if (!depth && value instanceof Pointer && ["array", "slice", "struct", "map"].includes(under(u.to).kind)) {
          this.write("&");
          return this.value(u.to, value.to ?? value.place!.get(), verb, 1, hidden);
        }
        if (this.sharpV && value === null) return this.write(`(${name()})(nil)`);
        return this.address(value, verb, bad);
      default:
        if (this.sharpV && value === null) return this.write(`(${name()})(nil)`);
        return this.address(value, verb, bad);
    }
  }

  private sequence(open: string, close: string, parts: (() => void)[]): void {
    this.write(open);
    parts.forEach((part, i) => {
      if (i) this.write(this.sharpV ? ", " : " ");
      part();
    });
    this.write(close);
  }

  // ----------------------------------------------------------- formats

  print(args: Value[]): void {
    args.forEach((a, i) => {
      const isText = (v: Value) => v instanceof Box && typeof v.value === "string";
      if (i && !isText(a) && !isText(args[i - 1])) this.write(" ");
      this.arg(a, "v");
    });
  }

  println(args: Value[]): void {
    args.forEach((a, i) => {
      if (i) this.write(" ");
      this.arg(a, "v");
    });
    this.write("\n");
  }

  format(format: string, args: Value[]): void {
    let next = 0;
    let reordered = false;
    let good = true;
    let at = 0;
    const number = (): number | null => {
      const digits = /^\d+/.exec(format.slice(at, at + 9))?.[0];
      if (!digits) return null;
      at += digits.length;
      if (Number(digits) <= 1e6) return Number(digits);
      at = format.length;
      return null;
    };
    /** `[2]` picks an argument. */
    const pick = (): boolean => {
      if (format[at] !== "[") return false;
      reordered = true;
      const found = /^\[(\d+)\]/.exec(format.slice(at));
      if (!found) {
        const end = format.indexOf("]", at);
        at = end < 0 ? at + 1 : end + 1;
        good = false;
        return end >= 0;
      }
      at += found[0].length;
      const index = Number(found[1]) - 1;
      if (index >= 0 && index < args.length) next = index;
      else good = false;
      return true;
    };
    const star = (): number | null => {
      const arg = args[next];
      if (next < args.length) next++;
      const value = arg instanceof Box && typeof arg.value === "bigint" ? Number(arg.value) : null;
      return value !== null && Math.abs(value) <= 1e6 ? value : null;
    };
    while (at < format.length) {
      this.rt.tick();
      const start = format.indexOf("%", at);
      if (start < 0) {
        this.write(format.slice(at));
        break;
      }
      this.write(format.slice(at, start));
      at = start + 1;
      this.reset();
      good = true;
      for (; at < format.length; at++) {
        const c = format[at];
        if (c === "#") this.sharp = true;
        else if (c === "0") this.zero = true;
        else if (c === "+") this.plus = true;
        else if (c === "-") this.minus = true;
        else if (c === " ") this.space = true;
        else break;
      }
      let picked = pick();
      if (format[at] === "*") {
        at++;
        this.width = star();
        if (this.width === null) this.write("%!(BADWIDTH)");
        else if (this.width < 0) {
          this.width = -this.width;
          this.minus = true;
          this.zero = false;
        }
        picked = false;
      } else {
        this.width = number();
        if (picked && this.width !== null) good = false;
      }
      if (format[at] === "." && at + 1 < format.length) {
        at++;
        if (picked) good = false;
        picked = pick();
        if (format[at] === "*") {
          at++;
          this.precision = star();
          if (this.precision !== null && this.precision < 0) this.precision = null;
          if (this.precision === null) this.write("%!(BADPREC)");
          picked = false;
        } else this.precision = number() ?? 0;
      }
      if (!picked) pick();
      if (at >= format.length) {
        this.write("%!(NOVERB)");
        break;
      }
      const [code] = runes(format.slice(at, at + 4));
      const verb = encodeRune(code);
      at += verb.length;
      if (verb === "%") this.write("%");
      else if (!good) this.write(`%!${verb}(BADINDEX)`);
      else if (next >= args.length) this.write(`%!${verb}(MISSING)`);
      else {
        if (verb === "w") this.wrapped.push(next);
        if (verb === "v" || verb === "w") {
          this.sharpV = this.sharp;
          this.plusV = this.plus;
          this.sharp = this.plus = false;
        }
        const arg = args[next++];
        const isError = arg instanceof Box && this.rt.givesText(arg.type, "Error");
        if (verb === "w" && !isError) {
          if (arg instanceof Box) this.bad(arg.type, arg.value, verb);
          else this.write("%!w(<nil>)");
        } else this.arg(arg, verb === "w" ? "v" : verb);
      }
    }
    if (reordered || next >= args.length) return;
    this.reset();
    this.write("%!(EXTRA ");
    args.slice(next).forEach((a, i) => {
      if (i) this.write(", ");
      if (a instanceof Box) {
        this.write(`${encode(typeText(a.type, true))}=`);
        this.arg(a, "v");
      } else this.write("<nil>");
    });
    this.write(")");
  }
}

export function sprint(rt: GoInterpreter, args: Value[]): string {
  const p = new Printer(rt);
  p.print(args);
  return p.out;
}

export function sprintln(rt: GoInterpreter, args: Value[]): string {
  const p = new Printer(rt);
  p.println(args);
  return p.out;
}

export function sprintf(rt: GoInterpreter, format: string, args: Value[]): { text: string; wrapped: number[] } {
  const p = new Printer(rt);
  p.format(format, args);
  return { text: p.out, wrapped: p.wrapped };
}

/** How fmt orders the keys of a map. */
export function compareKeys(rt: GoInterpreter, type: Type, a: Value, b: Value): number {
  if (a instanceof Box || b instanceof Box) {
    if (!(a instanceof Box && b instanceof Box)) return a === b ? 0 : a === null ? -1 : 1;
    if (identical(a.type, b.type)) return compareKeys(rt, a.type, a.value, b.value);
    // Different types come in the order of their addresses.
    rt.leaveOpen();
    return typeText(a.type) < typeText(b.type) ? -1 : 1;
  }
  const u = under(type);
  if (u.kind === "struct" || u.kind === "array") {
    const [x, y] = [(a as Struct | Arr).items, (b as Struct | Arr).items];
    for (let i = 0; i < x.length; i++) {
      const order = compareKeys(rt, u.kind === "struct" ? u.fields[i].type : u.element, x[i], y[i]);
      if (order) return order;
    }
    return 0;
  }
  if (a === b) return 0;
  if (u.kind !== "basic") {
    rt.leaveOpen();
    return 0;
  }
  if (typeof a === "number" && Number.isNaN(a)) return -1;
  if (typeof b === "number" && Number.isNaN(b)) return 1;
  return a! < b! ? -1 : 1;
}

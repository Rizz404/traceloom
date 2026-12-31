import { EngineError, limit, type Located, unsupported } from "../errors";
import { encode, encodeRune, isRune } from "./bytes";
import { type Constant, rational } from "./numbers";
import { quote } from "./quote";

export interface Position extends Located {
  start: number;
  end: number;
  loc: { start: { line: number; column: number } };
}

export interface Token extends Position {
  kind: "name" | "keyword" | "int" | "float" | "rune" | "string" | "op" | "end";
  /** A semicolon that a line break stands for has the text ";" and `value` "newline". */
  text: string;
  value?: Constant;
}

const keywords = new Set(
  `break case chan const continue default defer else fallthrough for func go goto if import interface map package
  range return select struct switch type var`.split(/\s+/),
);

const SPACE = /[ \t\r]+/y;
const NAME = /[\p{L}_][\p{L}\p{Nd}_]*/uy;
const NUMBER =
  /0[xX](?:_?[\da-fA-F])*|0[bB](?:_?\d)*|0[oO](?:_?\d)*|(?:\d(?:_?\d)*)?\.\d(?:_?\d)*(?:[eE][-+]?\d*)?|\d(?:_?\d)*\.?(?:[eE][-+]?\d*)?/y;
const OPERATOR = /<<=|>>=|&\^=|\.\.\.|&&|\|\||<-|\+\+|--|==|!=|<=|>=|:=|<<|>>|&\^|[-+*/%&|^]=|[-+*/%&|^<>=!()[\]{},;.:~]/y;

/** After these a line break ends the statement. */
const enders = new Set(["break", "continue", "fallthrough", "return", "++", "--", ")", "]", "}"]);

const escapes: Record<string, number> = { a: 7, b: 8, f: 12, n: 10, r: 13, t: 9, v: 11, "\\": 92 };

/** `code` tells mistakes of the grammar ("syntax") from those of names and types ("compile"). */
export function refuse(message: string, at?: Located | null, code = "syntax"): never {
  const start = at?.loc?.start;
  throw new EngineError("syntax", code, message, message, start?.line, start?.column);
}

const MAX_EXPONENT = 5000;

export function tokenize(code: string, line = 1): Token[] {
  const tokens: Token[] = [];
  let pos = 0;
  let lineStart = 0;

  const mark = (start = pos): Position => ({ start, end: start, loc: { start: { line, column: start - lineStart } } });
  const match = (pattern: RegExp): string | undefined => {
    pattern.lastIndex = pos;
    const found = pattern.exec(code)?.[0];
    if (found) pos += found.length;
    return found;
  };
  const push = (at: Position, kind: Token["kind"], text: string, value?: Constant) =>
    tokens.push({ ...at, end: pos, kind, text, ...(value !== undefined && { value }) });

  function newline(at: Position, value: string): void {
    const last = tokens.at(-1);
    if (last && (last.kind === "op" || last.kind === "keyword" ? enders.has(last.text) : last.kind !== "end"))
      tokens.push({ ...at, kind: "op", text: ";", value });
  }

  /** Reads one character of a literal, as the bytes it stands for or as the number of a rune. */
  function character(mark: string): { bytes: string; rune: number } {
    const c = String.fromCodePoint(code.codePointAt(pos)!);
    pos += c.length;
    if (c !== "\\") return { bytes: encode(c), rune: c.codePointAt(0)! };
    const at = position(pos);
    const e = code[pos++];
    if (e === mark) return { bytes: mark, rune: mark.charCodeAt(0) };
    if (Object.hasOwn(escapes, e ?? "")) return { bytes: String.fromCharCode(escapes[e]), rune: escapes[e] };
    const size = e === "x" ? 2 : e === "u" ? 4 : e === "U" ? 8 : /[0-7]/.test(e ?? "") ? 3 : 0;
    if (!size) return refuse("unknown escape", at);
    const base = size === 3 ? 8 : 16;
    if (size === 3) pos--;
    const digits = code.slice(pos, pos + size);
    const bad = [...digits].findIndex((d) => !(parseInt(d, 36) < base));
    if (bad >= 0 || digits.length < size) {
      const wrong = digits[bad < 0 ? digits.length - 1 : bad] ?? "";
      return refuse(`invalid character ${quote(wrong, "'")} in ${base === 8 ? "octal" : "hexadecimal"} escape`, at);
    }
    pos += size;
    const rune = parseInt(digits, base);
    if (size < 4) {
      if (rune > 255) refuse(`octal escape value ${rune} > 255`, at);
      return { bytes: String.fromCharCode(rune), rune };
    }
    if (!isRune(rune)) refuse("escape is invalid Unicode code point", at);
    return { bytes: encodeRune(rune), rune };
  }

  const position = (start: number) => mark(start);

  function string(at: Position): void {
    pos++;
    let value = "";
    while (code[pos] !== '"') {
      if (pos >= code.length) refuse("string not terminated", at);
      if (code[pos] === "\n") refuse("newline in string", mark());
      value += character('"').bytes;
    }
    pos++;
    push(at, "string", code.slice(at.start, pos), value);
  }

  function raw(at: Position): void {
    const end = code.indexOf("`", pos + 1);
    if (end < 0) refuse("string not terminated", at);
    const value = code.slice(pos + 1, end);
    pos = end + 1;
    push(at, "string", code.slice(at.start, pos), encode(value.replaceAll("\r", "")));
    for (let i = value.indexOf("\n"); i >= 0; i = value.indexOf("\n", i + 1)) {
      line++;
      lineStart = at.start + i + 2;
    }
  }

  function rune(at: Position): void {
    pos++;
    if (code[pos] === "'") refuse("empty rune literal or unescaped '", at);
    if (code[pos] === "\n") refuse("newline in rune literal", mark());
    if (pos >= code.length) refuse("rune literal not terminated", at);
    const value = character("'").rune;
    if (code[pos] !== "'") {
      const rest = code.slice(pos).split("\n")[0];
      refuse(rest.includes("'") ? "more than one character in rune literal" : "rune literal not terminated", at);
    }
    pos++;
    push(at, "rune", code.slice(at.start, pos), BigInt(value));
  }

  function number(at: Position, text: string): void {
    if (code[pos] === "i") unsupported("complex numbers", at);
    if (/^0[xX]/.test(text) && /[.pP]/.test(code[pos] ?? "")) unsupported("hexadecimal floating-point numbers", at);
    if (text.endsWith("_") || code[pos] === "_") refuse("'_' must separate successive digits", at);
    const digits = text.replaceAll("_", "");
    const prefix = /^0[xXbBoO]/.exec(digits)?.[0].toLowerCase();
    if (prefix || /^0\d+$/.test(digits)) {
      const [name, base] = prefix === "0x" ? ["hexadecimal", 16] : prefix === "0b" ? ["binary", 2] : ["octal", 8];
      const body = digits.slice(prefix ? 2 : 1);
      if (!body) refuse(`${name} literal has no digits`, at);
      const bad = [...body].find((d) => parseInt(d, 36) >= base);
      if (bad) refuse(`invalid digit '${bad}' in ${name} literal`, at);
      const marker = base === 16 ? "0x" : base === 2 ? "0b" : "0o";
      return void push(at, "int", text, BigInt(marker + body));
    }
    if (/^\d+$/.test(digits)) return void push(at, "int", text, BigInt(digits));
    const [, whole, part = "", exponent] = /^(\d*)\.?(\d*)(?:[eE](.*))?$/.exec(digits)!;
    if (exponent !== undefined && !/\d/.test(exponent)) refuse("exponent has no digits", at);
    const power = Number(exponent ?? 0) - part.length;
    if (Math.abs(power) > MAX_EXPONENT) limit("code", "This number is too large or too small", at);
    const value = BigInt(whole + part);
    push(at, "float", text, power < 0 ? rational(value, 10n ** BigInt(-power)) : rational(value * 10n ** BigInt(power), 1n));
  }

  while (pos < code.length) {
    if (match(SPACE)) continue;
    const at = mark();
    const c = code[pos];
    if (c === "\n") {
      newline(at, "newline");
      pos++;
      line++;
      lineStart = pos;
    } else if (code.startsWith("//", pos)) {
      const end = code.indexOf("\n", pos);
      pos = end < 0 ? code.length : end;
    } else if (code.startsWith("/*", pos)) {
      const end = code.indexOf("*/", pos + 2);
      if (end < 0) refuse("comment not terminated", at);
      const breaks = code.slice(pos, end).split("\n");
      if (breaks.length > 1) {
        newline(at, "newline");
        line += breaks.length - 1;
        lineStart = end - breaks.at(-1)!.length;
      }
      pos = end + 2;
    } else if (c === '"') string(at);
    else if (c === "`") raw(at);
    else if (c === "'") rune(at);
    else {
      const digits = match(NUMBER);
      if (digits) {
        number(at, digits);
        continue;
      }
      const name = match(NAME);
      if (name) {
        push(at, keywords.has(name) ? "keyword" : "name", name);
        continue;
      }
      const operator = match(OPERATOR);
      if (operator) push(at, "op", operator, operator === ";" ? "semicolon" : undefined);
      else {
        const wrong = String.fromCodePoint(code.codePointAt(pos)!);
        refuse(`invalid character U+${wrong.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")} ${quote(wrong, "'")}`, at);
      }
    }
  }
  newline(mark(), "EOF");
  tokens.push({ ...mark(), kind: "end", text: "EOF" });
  return tokens;
}

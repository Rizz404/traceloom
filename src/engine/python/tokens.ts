import { EngineError, type Located, unsupported } from "../errors";

export interface Position extends Located {
  start: number;
  end: number;
  loc: { start: { line: number; column: number } };
}

/** Literal text of an f-string, or a replacement field inside it. */
export type FormatPart =
  | string
  | { tokens: Token[]; conversion: string; spec: FormatPart[] };

export interface Token extends Position {
  kind: "name" | "keyword" | "number" | "string" | "op" | "newline" | "indent" | "dedent" | "end";
  text: string;
  value?: bigint | number | string;
  /** Set for f-strings. */
  parts?: FormatPart[];
}

const keywords = new Set(
  `False None True and as assert async await break class continue def del elif else except finally for
  from global if import in is lambda nonlocal not or pass raise return try while with yield`.split(/\s+/),
);

const NAME = /[\p{ID_Start}_][\p{ID_Continue}]*/uy;
const NUMBER =
  /0[xX](?:_?[\da-fA-F])+|0[bB](?:_?[01])+|0[oO](?:_?[0-7])+|(?:\d(?:_?\d)*)?\.\d(?:_?\d)*(?:[eE][-+]?\d(?:_?\d)*)?|\d(?:_?\d)*\.?(?:[eE][-+]?\d(?:_?\d)*)?/y;
const OPERATOR =
  /\*\*=|\/\/=|>>=|<<=|\.\.\.|[!<>=]=|->|[-+*/%&|^@:]=|\*\*|\/\/|<<|>>|[-+*/%&|^~<>()[\]{},:.;@=]/y;
const STRING = /([a-zA-Z]{0,2})('''|"""|'|")/y;

const closing: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
const escapes: Record<string, string> = {
  "\n": "",
  "\\": "\\",
  "'": "'",
  '"': '"',
  a: "\x07",
  b: "\b",
  f: "\f",
  n: "\n",
  r: "\r",
  t: "\t",
  v: "\v",
};

export function syntaxError(message: string, at?: Located): never {
  const start = at?.loc?.start;
  throw new EngineError("syntax", "syntax", message, message, start?.line, start?.column);
}

class Lexer {
  private pos = 0;
  private lineStart = 0;
  private brackets: Token[] = [];
  private readonly tokens: Token[] = [];

  constructor(
    private readonly code: string,
    private line: number,
  ) {}

  run(): Token[] {
    const { code, tokens } = this;
    const indents = [{ width: 0, tabs: 0 }];
    while (this.pos < code.length) {
      const indent = this.indentation();
      if (!indent) continue;
      const at = this.mark();
      const current = indents.at(-1)!;
      if (indent.width > current.width !== indent.tabs > current.tabs || indent.width < current.width !== indent.tabs < current.tabs)
        syntaxError("inconsistent use of tabs and spaces in indentation", at);
      if (indent.width > current.width) {
        indents.push(indent);
        tokens.push({ ...at, kind: "indent", text: "" });
      }
      while (indent.width < indents.at(-1)!.width) {
        indents.pop();
        tokens.push({ ...at, kind: "dedent", text: "" });
      }
      if (indent.width !== indents.at(-1)!.width)
        syntaxError("unindent does not match any outer indentation level", at);
      this.logicalLine();
    }
    const end = this.mark();
    while (indents.pop()!.width > 0) tokens.push({ ...end, kind: "dedent", text: "" });
    tokens.push({ ...end, kind: "end", text: "" });
    return tokens;
  }

  /** Reads the start of a line. Returns null when the line has no code. */
  private indentation(): { width: number; tabs: number } | null {
    let width = 0;
    let tabs = 0;
    for (; ; this.pos++) {
      const c = this.code[this.pos];
      if (c === " ") [width, tabs] = [width + 1, tabs + 1];
      // A tab reaches the next multiple of 8, or counts as 1. Both views must agree.
      else if (c === "\t") [width, tabs] = [(width >> 3) * 8 + 8, tabs + 1];
      else if (c === "\f") [width, tabs] = [0, 0];
      else break;
    }
    if (this.code[this.pos] === "#") this.comment();
    if (this.pos >= this.code.length) return null;
    return this.newline() ? null : { width, tabs };
  }

  private logicalLine(): void {
    for (;;) {
      this.space();
      const at = this.mark();
      if (this.pos >= this.code.length || this.newline()) {
        if (this.brackets.length) syntaxError(`'${this.brackets.at(-1)!.text}' was never closed`, this.brackets.at(-1));
        this.tokens.push({ ...at, kind: "newline", text: "" });
        return;
      }
      this.tokens.push(this.token());
    }
  }

  private mark(): Position {
    const { pos: start, line, lineStart } = this;
    return { start, end: start, loc: { start: { line, column: start - lineStart } } };
  }

  private comment(): void {
    while (this.pos < this.code.length && !/[\r\n]/.test(this.code[this.pos])) this.pos++;
  }

  private newline(): boolean {
    const match = /^\r?\n|^\r/.exec(this.code.slice(this.pos, this.pos + 2));
    if (!match) return false;
    this.pos += match[0].length;
    this.line++;
    this.lineStart = this.pos;
    return true;
  }

  /** Skips blanks, comments and, inside brackets, line ends. */
  private space(): void {
    for (;;) {
      const c = this.code[this.pos];
      if (c === " " || c === "\t" || c === "\f") this.pos++;
      else if (c === "#") this.comment();
      else if (c === "\\") {
        const at = this.mark();
        this.pos++;
        if (!this.newline()) syntaxError("unexpected character after line continuation character", at);
      } else if (!this.brackets.length || !this.newline()) return;
    }
  }

  private match(pattern: RegExp): RegExpExecArray | null {
    pattern.lastIndex = this.pos;
    return pattern.exec(this.code);
  }

  private token(): Token {
    const at = this.mark();
    const make = (kind: Token["kind"], text: string, more?: Partial<Token>): Token => ({
      ...at,
      ...more,
      kind,
      text,
      end: this.pos,
    });

    const string = this.match(STRING);
    if (string) return this.string(at, string[1].toLowerCase(), string[2]);

    const name = this.match(NAME)?.[0];
    if (name) {
      this.pos += name.length;
      return make(keywords.has(name) ? "keyword" : "name", name.normalize("NFKC"));
    }

    const number = this.match(NUMBER)?.[0];
    if (number) {
      this.pos += number.length;
      if (/[jJ]/.test(this.code[this.pos] ?? "")) unsupported("complex numbers", at);
      // Python still reads `1if x else 2`.
      if (this.match(/(?!(?:and|else|for|if|in|is|not|or)\b)\p{ID_Continue}/uy)) syntaxError("invalid decimal literal", at);
      return make("number", number, { value: this.number(number.replaceAll("_", ""), at) });
    }

    const op = this.match(OPERATOR)?.[0];
    if (!op) return syntaxError("invalid syntax", at);
    this.pos += op.length;
    const token = make("op", op);
    if (op in closing) {
      this.brackets.push(token);
      if (this.brackets.length > 200) syntaxError("too many nested parentheses", at);
    } else if (op === ")" || op === "]" || op === "}") {
      const open = this.brackets.pop();
      if (!open) syntaxError(`unmatched '${op}'`, at);
      if (closing[open!.text] !== op)
        syntaxError(`closing parenthesis '${op}' does not match opening parenthesis '${open!.text}'`, at);
    }
    return token;
  }

  private number(text: string, at: Position): bigint | number {
    if (/^0[xXbBoO]/.test(text)) return BigInt(text);
    if (/[.eE]/.test(text)) return Number(text);
    if (/^0\d*[1-9]/.test(text))
      syntaxError("leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers", at);
    if (text.length > 4300) syntaxError("Exceeds the limit (4300 digits) for integer string conversion", at);
    return BigInt(text);
  }

  private string(at: Position, prefix: string, quote: string): Token {
    if (prefix.includes("b")) unsupported("bytes", at);
    if (prefix.includes("t")) unsupported("template strings", at);
    if (!["", "r", "u", "f", "rf", "fr"].includes(prefix)) syntaxError("invalid syntax", at);
    this.pos += prefix.length + quote.length;
    const parts = this.stringBody(at, quote, prefix.includes("r"), prefix.includes("f"), false);
    this.pos += quote.length;
    const text = this.code.slice(at.start, this.pos);
    if (prefix.includes("f")) return { ...at, kind: "string", text, end: this.pos, parts };
    return { ...at, kind: "string", text, end: this.pos, value: (parts[0] as string) ?? "" };
  }

  /** Reads up to the closing quote, or up to the brace that ends a format spec. */
  private stringBody(at: Position, quote: string, raw: boolean, format: boolean, spec: boolean): FormatPart[] {
    const parts: FormatPart[] = [];
    let text = "";
    const { code } = this;
    for (;;) {
      const c = code[this.pos];
      if (code.startsWith(quote, this.pos) || (spec && c === "}")) break;
      if (c === undefined || (quote.length === 1 && (c === "\n" || c === "\r")))
        syntaxError(
          spec
            ? "f-string: expecting '}'"
            : `unterminated ${format ? "f-" : ""}${quote.length === 3 ? "triple-quoted " : ""}string literal (detected at line ${this.line})`,
          at,
        );
      if (c === "\n" || c === "\r") {
        this.newline();
        text += "\n";
      } else if (c === "\\") text += this.escape(raw, at);
      else if (format && (c === "{" || c === "}")) {
        if (!spec && code[this.pos + 1] === c) {
          text += c;
          this.pos += 2;
        } else if (c === "}") syntaxError("f-string: single '}' is not allowed", this.mark());
        else {
          const field = this.field(quote, raw);
          parts.push(text + field.shown, field.part);
          text = "";
        }
      } else {
        text += c;
        this.pos++;
      }
    }
    if (text) parts.push(text);
    return parts;
  }

  private escape(raw: boolean, at: Position): string {
    const { code } = this;
    const c = code[++this.pos];
    if (raw) {
      // The backslash stays, but it still protects a quote.
      if (c === undefined || c === "\n" || c === "\r") return "\\";
      this.pos++;
      return `\\${c}`;
    }
    if (c === "\r" || c === "\n") {
      this.newline();
      return "";
    }
    if (c in escapes) {
      this.pos++;
      return escapes[c];
    }
    const octal = this.match(/[0-7]{1,3}/y)?.[0];
    if (octal) {
      this.pos += octal.length;
      return String.fromCharCode(parseInt(octal, 8));
    }
    const size = { x: 2, u: 4, U: 8 }[c];
    if (size) {
      const digits = code.slice(this.pos + 1, this.pos + 1 + size);
      if (!new RegExp(`^[\\da-fA-F]{${size}}$`).test(digits) || parseInt(digits, 16) > 0x10ffff)
        syntaxError(`(unicode error) truncated \\${c} escape`, at);
      this.pos += 1 + size;
      return String.fromCodePoint(parseInt(digits, 16));
    }
    if (c === "N") unsupported("\\N escapes", at);
    return "\\";
  }

  private field(quote: string, raw: boolean): { shown: string; part: FormatPart } {
    const at = this.mark();
    const { code } = this;
    const outer = this.brackets;
    this.pos++;
    const from = this.pos;
    this.brackets = [{ ...at, kind: "op", text: "{" }];
    const tokens: Token[] = [];
    let shown = "";
    for (;;) {
      this.space();
      const c = code[this.pos];
      const next = code[this.pos + 1];
      if (c === undefined) syntaxError("f-string: expecting '}'", at);
      if (this.brackets.length === 1) {
        if (c === "}" || c === ":" || (c === "!" && next !== "=")) break;
        if (c === "=" && next !== "=") {
          this.pos++;
          this.space();
          shown = code.slice(from, this.pos);
          break;
        }
      }
      tokens.push(this.token());
    }
    if (!tokens.length) syntaxError(`f-string: valid expression required before '${code[this.pos]}'`, at);
    let conversion = "";
    if (code[this.pos] === "!") {
      conversion = code[this.pos + 1] ?? "";
      if (!["r", "s", "a"].includes(conversion))
        syntaxError(`f-string: invalid conversion character '${conversion}': expected 's', 'r', or 'a'`, at);
      this.pos += 2;
    }
    let spec: FormatPart[] = [];
    if (code[this.pos] === ":") {
      this.pos++;
      spec = this.stringBody(at, quote, raw, true, true);
    } else if (shown && !conversion) conversion = "r";
    if (code[this.pos] !== "}") syntaxError("f-string: expecting '}'", at);
    this.pos++;
    this.brackets = outer;
    tokens.push({ ...this.mark(), kind: "end", text: "" });
    return { shown, part: { tokens, conversion, spec } };
  }
}

export const tokenize = (code: string, line = 1): Token[] => new Lexer(code, line).run();

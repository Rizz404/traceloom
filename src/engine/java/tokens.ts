import { EngineError, type Located, unsupported } from "../errors";

export interface Position extends Located {
  start: number;
  end: number;
  loc: { start: { line: number; column: number } };
}

export interface Token extends Position {
  kind: "name" | "keyword" | "int" | "long" | "float" | "double" | "char" | "string" | "op" | "end";
  text: string;
  value?: bigint | number | string;
  /** For an opening bracket: the index of the token that closes it. */
  close?: number;
  /** Where the token ends, for errors about what is missing after it. */
  after: Position["loc"];
}

const keywords = new Set(
  `abstract assert boolean break byte case catch char class const continue default do double else enum extends
  final finally float for goto if implements import instanceof int interface long native new package private
  protected public return short static strictfp super switch synchronized this throw throws transient try void
  volatile while true false null`.split(/\s+/),
);

const NAME = /[\p{ID_Start}_$][\p{ID_Continue}$]*/uy;
const NUMBER =
  /0[xX][\da-fA-F_]+[lL]?|0[bB][01_]+[lL]?|(?:\d[\d_]*)?\.\d[\d_]*(?:[eE][-+]?\d+)?[fFdD]?|\d[\d_]*(?:\.(?![\w.]))?(?:[eE][-+]?\d+)?[fFdDlL]?/y;
// `>` always stands alone, because it may close a type: the parser joins `>>` and `>>>`.
const OPERATOR = /\.\.\.|->|::|\+\+|--|&&|\|\||<<=|<<|[-+*/%&|^!=<>]=|[-+*/%&|^!=<>~?:;,.@()[\]{}]/y;

const closing: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
const escapes: Record<string, string> = {
  b: "\b",
  t: "\t",
  n: "\n",
  f: "\f",
  r: "\r",
  s: " ",
  '"': '"',
  "'": "'",
  "\\": "\\",
};

export function syntaxError(message: string, at?: Located | null): never {
  const start = at?.loc?.start;
  throw new EngineError("syntax", "syntax", message, message, start?.line, start?.column);
}

export function tokenize(code: string, line = 1): Token[] {
  const tokens: Token[] = [];
  const open: number[] = [];
  let pos = 0;
  let lineStart = 0;

  const here = () => ({ start: { line, column: pos - lineStart } });
  const mark = (): Position => ({ start: pos, end: pos, loc: here() });
  const match = (pattern: RegExp) => {
    pattern.lastIndex = pos;
    return pattern.exec(code)?.[0];
  };
  const newline = () => {
    if (code[pos] === "\r" && code[pos + 1] === "\n") pos++;
    pos++;
    line++;
    lineStart = pos;
  };
  const isLineEnd = (c: string | undefined) => c === "\n" || c === "\r";

  function escape(at: Position): string {
    const c = code[++pos];
    const octal = match(/[0-3]?[0-7]{1,2}/y);
    if (octal) {
      pos += octal.length;
      return String.fromCharCode(parseInt(octal, 8));
    }
    if (c === "u") {
      const hex = match(/u+[\da-fA-F]{4}/y);
      if (!hex) syntaxError("illegal unicode escape", at);
      pos += hex!.length;
      return String.fromCharCode(parseInt(hex!.slice(-4), 16));
    }
    if (!(c in escapes)) syntaxError("illegal escape character", at);
    pos++;
    return escapes[c];
  }

  function textBlock(at: Position): string {
    pos += 3;
    const blank = match(/[ \t\f]*/y)!;
    pos += blank.length;
    if (!isLineEnd(code[pos])) syntaxError("illegal text block open delimiter sequence, missing line terminator", at);
    newline();
    let raw = "";
    while (!code.startsWith('"""', pos)) {
      if (pos >= code.length) syntaxError("unclosed text block", at);
      if (code[pos] === "\\") raw += code[pos++] + (isLineEnd(code[pos]) ? "" : code[pos++]);
      else if (isLineEnd(code[pos])) {
        newline();
        raw += "\n";
      } else raw += code[pos++];
    }
    const lines = raw.split("\n");
    const counted = lines.filter((l, i) => l.trim() || i === lines.length - 1);
    const indent = Math.min(...counted.map((l) => /^[ \t\f]*/.exec(l)![0].length));
    pos += 3;
    return lines
      .map((l) => l.slice(indent).replace(/[ \t\f]+$/, ""))
      .join("\n")
      .replace(/\\(\n|[0-3]?[0-7]{1,2}|.)/gs, (_, c: string) =>
        c === "\n" ? "" : /\d/.test(c) ? String.fromCharCode(parseInt(c, 8)) : (escapes[c] ?? syntaxError("illegal escape character", at)),
      );
  }

  function number(text: string, at: Position): Pick<Token, "kind" | "value"> {
    const digits = text.replaceAll("_", "").toLowerCase();
    if (/_$|_\.|\._/.test(text)) syntaxError("illegal underscore", at);
    const based = /^0[xb]/.test(digits);
    if (!based && /[.efd]/.test(digits)) {
      const isFloat = digits.endsWith("f");
      const value = Number(digits.replace(/[fd]$/, ""));
      return { kind: isFloat ? "float" : "double", value: isFloat ? Math.fround(value) : value };
    }
    const isLong = digits.endsWith("l");
    let body = isLong ? digits.slice(0, -1) : digits;
    const octal = /^0\d/.test(body);
    if (octal && /[89]/.test(body)) syntaxError("illegal digit in an octal literal", at);
    if (octal) body = `0o${body.slice(1)}`;
    const value = BigInt(body);
    const bits = isLong ? 64 : 32;
    // The smallest number is only a literal behind a minus, which the parser checks.
    if (value > (based || octal ? (1n << BigInt(bits)) - 1n : 1n << BigInt(bits - 1))) syntaxError("integer number too large", at);
    return { kind: isLong ? "long" : "int", value: based || octal ? BigInt.asIntN(bits, value) : value };
  }

  while (pos < code.length) {
    const c = code[pos];
    if (isLineEnd(c)) {
      newline();
      continue;
    }
    if (/\s/.test(c)) {
      pos++;
      continue;
    }
    const at = mark();
    if (code.startsWith("//", pos)) {
      while (pos < code.length && !isLineEnd(code[pos])) pos++;
      continue;
    }
    if (code.startsWith("/*", pos)) {
      const end = code.indexOf("*/", pos + 2);
      if (end < 0) syntaxError("unclosed comment", at);
      while (pos < end) isLineEnd(code[pos]) ? newline() : pos++;
      pos = end + 2;
      continue;
    }
    const push = (kind: Token["kind"], more?: Partial<Token>) =>
      tokens.push({ ...at, kind, text: code.slice(at.start, pos), ...more, end: pos, after: here() });

    if (code.startsWith('"""', pos)) push("string", { value: textBlock(at) });
    else if (c === '"' || c === "'") {
      pos++;
      let value = "";
      while (code[pos] !== c) {
        if (pos >= code.length || isLineEnd(code[pos]))
          syntaxError(c === '"' ? "unclosed string literal" : value ? "unclosed character literal" : "illegal line end in character literal", at);
        value += code[pos] === "\\" ? escape(at) : code[pos++];
        if (c === "'" && value.length > 1) syntaxError("unclosed character literal", at);
      }
      pos++;
      if (c === "'" && !value) syntaxError("empty character literal", at);
      push(c === '"' ? "string" : "char", { value: c === '"' ? value : value.charCodeAt(0) });
    } else {
      const name = match(NAME);
      const digits = name ? undefined : match(NUMBER);
      const op = name || digits ? undefined : match(OPERATOR);
      const text = name ?? digits ?? op;
      if (!text) syntaxError(`illegal character: '${c}'`, at);
      pos += text!.length;
      if (name) push(keywords.has(name) ? "keyword" : "name");
      else if (digits) {
        const token = number(digits, at);
        if (match(NAME)) syntaxError("';' expected", at);
        push(token.kind, token);
      } else {
        push("op");
        const index = tokens.length - 1;
        if (op! in closing) open.push(index);
        else if (op === ")" || op === "]" || op === "}") {
          // A mismatch is left to the parser, which knows what was expected.
          if (open.length && closing[tokens[open.at(-1)!].text] === op) tokens[open.pop()!].close = index;
        }
      }
    }
  }
  const at = mark();
  tokens.push({ ...at, kind: "end", text: "", after: at.loc });
  const annotation = tokens.find((t, i) => t.text === "@" && tokens[i + 1].text === "interface");
  if (annotation) unsupported("@interface", annotation);
  return tokens;
}

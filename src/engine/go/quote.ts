const named: Record<string, string> = {
  "\x07": "\\a",
  "\b": "\\b",
  "\f": "\\f",
  "\n": "\\n",
  "\r": "\\r",
  "\t": "\\t",
  "\v": "\\v",
  "\\": "\\\\",
};

export const isPrintable = (c: string): boolean => /^[\p{L}\p{M}\p{N}\p{P}\p{S} ]$/u.test(c);

/** How Go writes a string or, with a single quote, a rune. */
export function quote(s: string, mark: '"' | "'" = '"', ascii = false): string {
  let out = mark as string;
  for (const c of s) {
    const code = c.codePointAt(0)!;
    if (c === mark) out += `\\${c}`;
    else if (named[c]) out += named[c];
    else if (code >= 0xdc00 && code <= 0xdcff) out += `\\x${(code & 0xff).toString(16)}`;
    else if (isPrintable(c) && (!ascii || code < 0x7f)) out += c;
    else if (code < 0x20 || code === 0x7f) out += `\\x${code.toString(16).padStart(2, "0")}`;
    else out += code < 0x10000 ? `\\u${code.toString(16).padStart(4, "0")}` : `\\U${code.toString(16).padStart(8, "0")}`;
  }
  return out + mark;
}

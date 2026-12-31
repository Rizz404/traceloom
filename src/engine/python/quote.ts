const named: Record<string, string> = { "\n": "\\n", "\r": "\\r", "\t": "\\t", "\\": "\\\\" };

/** How Python writes a string literal. */
export function quote(s: string): string {
  const q = s.includes("'") && !s.includes('"') ? '"' : "'";
  const body = s.replace(/[\p{C}\p{Z}\\'"]/gu, (c) => {
    if (c === " ") return c;
    if (c === "'" || c === '"') return c === q ? `\\${c}` : c;
    if (named[c]) return named[c];
    const code = c.codePointAt(0)!;
    const hex = code.toString(16);
    return code < 0x100 ? `\\x${hex.padStart(2, "0")}` : code < 0x10000 ? `\\u${hex.padStart(4, "0")}` : `\\U${hex.padStart(8, "0")}`;
  });
  return q + body + q;
}

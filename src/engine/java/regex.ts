import { unsupported } from "../errors";
import type { Runtime } from "./runtime";

const classes: Record<string, string> = {
  d: "0-9",
  s: " \\t\\n\\x0b\\f\\r",
  w: "a-zA-Z_0-9",
};
const controls: Record<string, string> = { t: "\\t", n: "\\n", r: "\\r", f: "\\f" };

const literal = (c: string) => `\\u{${c.codePointAt(0)!.toString(16)}}`;

/**
 * Translates a small part of Java's patterns: characters, classes and `+ * ?`, joined by `|`. Groups
 * are left out, because the host could then need endless time for a short text.
 */
export function compileRegex(rt: Runtime, pattern: string, length: number): { regex: RegExp } {
  const units = [...pattern];
  const refuse = (what: string): never => unsupported(`the regular expression ${what}`, rt.position);
  let i = 0;
  let source = "";
  let atoms = 0;
  let repeats = 0;
  let worst = 0;

  const escape = (isInside: boolean): string => {
    const c = units[++i];
    i++;
    if (c === undefined) return rt.fail("IllegalArgumentException", `Unexpected internal error near index ${pattern.length}`);
    const lower = c.toLowerCase();
    if (lower in classes) {
      if (isInside && c !== lower) return refuse(`\\${c} inside [...]`);
      return isInside ? classes[lower] : `[${c === lower ? "" : "^"}${classes[lower]}]`;
    }
    if (c in controls) return controls[c];
    if (/[a-zA-Z0-9]/.test(c)) return refuse(`\\${c}`);
    return literal(c);
  };

  const charClass = (): string => {
    let out = "[";
    i++;
    if (units[i] === "^") {
      out += "^";
      i++;
    }
    let isFirst = true;
    while (units[i] !== "]" || isFirst) {
      const c = units[i];
      if (c === undefined) return rt.fail("IllegalArgumentException", `Unclosed character class near index ${pattern.length - 1}`);
      if (c === "[" || (c === "&" && units[i + 1] === "&")) return refuse("with nested classes");
      if (c === "\\") out += escape(true);
      else {
        const isRange = c === "-" && !isFirst && units[i + 1] !== "]";
        out += isRange ? "-" : literal(c);
        i++;
      }
      isFirst = false;
    }
    i++;
    return `${out}]`;
  };

  while (i < units.length) {
    const c = units[i];
    if (c === "|") {
      source += "|";
      worst = Math.max(worst, atoms > 1 ? repeats : 0);
      atoms = repeats = 0;
      i++;
      continue;
    }
    if ("(){}".includes(c)) refuse(`with ${c === "(" || c === ")" ? "groups" : "{...}"}`);
    if (c === "^" || c === "$") {
      source += c;
      i++;
      continue;
    }
    if ("*+?".includes(c)) rt.fail("IllegalArgumentException", `Dangling meta character '${c}' near index ${i}`);
    if (c === "\\") source += escape(false);
    else if (c === "[") source += charClass();
    else {
      source += c === "." ? "[^\\n\\r\\u0085\\u2028\\u2029]" : literal(c);
      i++;
    }
    atoms++;
    if ("*+?".includes(units[i] ?? " ")) {
      if (units[i] !== "?") repeats++;
      source += units[i++];
      if ("*+?".includes(units[i] ?? " ")) refuse("with two quantifiers in a row");
    }
  }
  worst = Math.max(worst, atoms > 1 ? repeats : 0);
  // Every repeated part can make the host walk through the text once more.
  rt.tick(length ** (1 + worst) / 256);
  return { regex: new RegExp(source, "gu") };
}

/** The text a match is replaced by, where `$0` is the match itself. */
export function replacement(rt: Runtime, text: string): (match: string) => string {
  const parts: (string | null)[] = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "\\") parts.push(text[++i] ?? rt.fail("IllegalArgumentException", "character to be escaped is missing"));
    else if (text[i] !== "$") parts.push(text[i]);
    else if (text[++i] === "0") parts.push(null);
    else if (/\d/.test(text[i] ?? "")) rt.fail("IndexOutOfBoundsException", `No group ${text[i]}`);
    else rt.fail("IllegalArgumentException", "Illegal group reference");
  }
  return (match) => parts.map((p) => p ?? match).join("");
}

export function splitText(rt: Runtime, s: string, pattern: string, limit: number): string[] {
  const { regex } = compileRegex(rt, pattern, s.length);
  const parts: string[] = [];
  let from = 0;
  for (const m of s.matchAll(regex)) {
    if (limit > 0 && parts.length === limit - 1) break;
    const end = m.index + m[0].length;
    // An empty match at the start gives no empty first part.
    if (!end) continue;
    parts.push(s.slice(from, m.index));
    from = end;
  }
  if (!from) return [s];
  parts.push(s.slice(from));
  if (!limit) while (parts.at(-1) === "") parts.pop();
  return parts;
}

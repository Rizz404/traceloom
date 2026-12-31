/**
 * Go strings hold bytes. The engine keeps them as text in which every character is one byte, so
 * lengths, indexes and comparisons are those of Go. Text is decoded only where it is shown.
 */

const isPlain = (s: string) => !/[^\x00-\x7f]/.test(s);

export const REPLACEMENT = 0xfffd;

export const isRune = (r: number): boolean => r >= 0 && r <= 0x10ffff && !(r >= 0xd800 && r <= 0xdfff);

export function encodeRune(r: number): string {
  if (!isRune(r)) r = REPLACEMENT;
  const rest = (shift: number) => 0x80 | ((r >> shift) & 0x3f);
  if (r < 0x80) return String.fromCharCode(r);
  if (r < 0x800) return String.fromCharCode(0xc0 | (r >> 6), rest(0));
  if (r < 0x10000) return String.fromCharCode(0xe0 | (r >> 12), rest(6), rest(0));
  return String.fromCharCode(0xf0 | (r >> 18), rest(12), rest(6), rest(0));
}

export function encode(text: string): string {
  if (isPlain(text)) return text;
  let out = "";
  for (const c of text) out += encodeRune(c.codePointAt(0)!);
  return out;
}

/** The rune that starts at a byte, and how many bytes it takes. A broken one counts as one byte. */
export function decodeRune(s: string, at: number): [rune: number, size: number] {
  const first = s.charCodeAt(at);
  if (first < 0x80) return [first, 1];
  const size = first >= 0xf0 ? 4 : first >= 0xe0 ? 3 : 2;
  if (first < 0xc2 || first > 0xf4 || at + size > s.length) return [REPLACEMENT, 1];
  let r = first & (0x7f >> size);
  for (let i = 1; i < size; i++) {
    const c = s.charCodeAt(at + i);
    if (c >> 6 !== 2) return [REPLACEMENT, 1];
    r = (r << 6) | (c & 0x3f);
  }
  const smallest = size === 2 ? 0x80 : size === 3 ? 0x800 : 0x10000;
  return r < smallest || !isRune(r) ? [REPLACEMENT, 1] : [r, size];
}

export function runes(s: string): number[] {
  const out: number[] = [];
  for (let i = 0; i < s.length; ) {
    const [r, size] = decodeRune(s, i);
    out.push(r);
    i += size;
  }
  return out;
}

/** The bytes of every rune, also of broken ones. */
export function pieces(s: string): string[] {
  const out: string[] = [];
  for (let i = 0; i < s.length; i += out.at(-1)!.length) out.push(s.slice(i, i + decodeRune(s, i)[1]));
  return out;
}

export function runeCount(s: string): number {
  if (isPlain(s)) return s.length;
  let count = 0;
  for (let i = 0; i < s.length; i += decodeRune(s, i)[1]) count++;
  return count;
}

/** `keep` stores each byte that is not part of a rune as a lone surrogate, which `quote` can show. */
export function decode(s: string, keep = false): string {
  if (isPlain(s)) return s;
  let out = "";
  for (let i = 0; i < s.length; ) {
    const [r, size] = decodeRune(s, i);
    out += keep && r === REPLACEMENT && size === 1 ? String.fromCharCode(0xdc00 | s.charCodeAt(i)) : String.fromCodePoint(r);
    i += size;
  }
  return out;
}

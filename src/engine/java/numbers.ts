/** The shortest digits that still mean this number, but at least two, and the exponent. */
function digitsOf(x: number, isFloat: boolean): { digits: string; exponent: number } {
  const split = (text: string) => {
    const [mantissa, e] = text.split("e");
    return { digits: mantissa.replace(".", ""), exponent: Number(e) };
  };
  const fits = (text: string) => (isFloat ? Math.fround(Number(text)) : Number(text)) === x;
  if (!isFloat) {
    const shortest = split(x.toExponential());
    if (shortest.digits.length > 1) return shortest;
    const two = x.toExponential(1);
    return fits(two) ? split(two) : shortest;
  }
  for (let n = 1; ; n++) {
    const text = x.toExponential(n);
    if (n >= 9 || fits(text)) {
      const { digits: up, exponent } = split(text);
      // Exactly between two texts, Java takes the one with the even digit.
      const isTie = /^50*$/.test(x.toExponential(n + 30).split("e")[0].slice(n + 2));
      const down = String(Number(up) - 1);
      const digits = isTie && Number(up) % 2 && down.length === up.length && fits(`${down[0]}.${down.slice(1)}e${exponent}`) ? down : up;
      return { digits: digits.replace(/(?<=..)0+$/, ""), exponent };
    }
  }
}

/** `Double.toString` and `Float.toString`. */
export function floatText(x: number, isFloat = false): string {
  if (Number.isNaN(x)) return "NaN";
  const sign = x < 0 || Object.is(x, -0) ? "-" : "";
  if (!Number.isFinite(x)) return `${sign}Infinity`;
  if (!x) return `${sign}0.0`;
  const { digits, exponent } = digitsOf(Math.abs(x), isFloat);
  if (exponent < -3 || exponent >= 7) return `${sign}${digits[0]}.${digits.slice(1) || "0"}E${exponent}`;
  if (exponent < 0) return `${sign}0.${"0".repeat(-exponent - 1)}${digits.replace(/(?<=.)0$/, "")}`;
  const whole = digits.slice(0, exponent + 1).padEnd(exponent + 1, "0");
  return `${sign}${whole}.${digits.slice(exponent + 1) || "0"}`;
}

/** The digits of `|x|` with a fixed number of decimals, half up, as `String.format` rounds them. */
export function fixed(x: number, decimals: number, isFloat = false): string {
  if (!x) return decimals ? `0.${"0".repeat(decimals)}` : "0";
  const { digits, exponent } = digitsOf(Math.abs(x), isFloat);
  // The number is `digits * 10 ** scale`.
  const scale = exponent - digits.length + 1 + decimals;
  let whole = BigInt(digits);
  if (scale >= 0) whole *= 10n ** BigInt(scale);
  else if (-scale > digits.length + 1) whole = 0n;
  else {
    const unit = 10n ** BigInt(-scale);
    whole = (whole + unit / 2n) / unit;
  }
  const text = whole.toString().padStart(decimals + 1, "0");
  return decimals ? `${text.slice(0, -decimals)}.${text.slice(-decimals)}` : text;
}

export function scientific(x: number, decimals: number): string {
  if (!x) return `${fixed(0, decimals)}e+00`;
  const { digits, exponent } = digitsOf(Math.abs(x), false);
  let text = fixed(Number(`${digits[0]}.${digits.slice(1) || "0"}`), decimals);
  let e = exponent;
  if (text.startsWith("10")) {
    text = fixed(1, decimals);
    e++;
  }
  return `${text}e${e < 0 ? "-" : "+"}${String(Math.abs(e)).padStart(2, "0")}`;
}

const view = new DataView(new ArrayBuffer(8));

export function doubleBits(x: number): bigint {
  if (Number.isNaN(x)) return 0x7ff8000000000000n;
  view.setFloat64(0, x);
  return view.getBigInt64(0);
}

export function floatBits(x: number): number {
  if (Number.isNaN(x)) return 0x7fc00000;
  view.setFloat32(0, x);
  return view.getInt32(0);
}

const MIN_LONG = -(1n << 63n);
const MAX_LONG = (1n << 63n) - 1n;

export const toInt = (x: number): number => (Number.isNaN(x) ? 0 : x >= 2147483647 ? 2147483647 : x <= -2147483648 ? -2147483648 : Math.trunc(x) | 0);

export function toLong(x: number): bigint {
  if (Number.isNaN(x)) return 0n;
  return x >= 2 ** 63 ? MAX_LONG : x <= -(2 ** 63) ? MIN_LONG : BigInt(Math.trunc(x));
}

export const long = (n: bigint): bigint => BigInt.asIntN(64, n);
export const hashLong = (n: bigint): number => Number(BigInt.asIntN(32, n ^ (BigInt.asUintN(64, n) >> 32n)));

export function hashText(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) | 0;
  return h;
}

/** `Double.compare`: NaN is the largest, and -0.0 is less than 0.0. */
export function compareFloats(a: number, b: number): number {
  if (a < b) return -1;
  if (a > b) return 1;
  const [x, y] = [doubleBits(a), doubleBits(b)];
  return x === y ? 0 : x < y ? -1 : 1;
}

/** Reads an integer like `Integer.parseInt`. Null when it is not one, or too large. */
export function parseInteger(text: string, radix: number, bits: number): bigint | null {
  const match = /^([-+]?)([\da-zA-Z]+)$/.exec(text);
  if (!match) return null;
  let n = 0n;
  for (const c of match[2]) {
    const d = parseInt(c, 36);
    if (d >= radix) return null;
    n = n * BigInt(radix) + BigInt(d);
    if (n > 1n << 64n) return null;
  }
  if (match[1] === "-") n = -n;
  return BigInt.asIntN(bits, n) === n ? n : null;
}

export function parseFloating(text: string): number | null {
  const t = text.trim();
  if (/^[-+]?(NaN|Infinity)$/.test(t)) return t.endsWith("NaN") ? NaN : t.startsWith("-") ? -Infinity : Infinity;
  return /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?[fFdD]?$/.test(t) ? Number(t.replace(/[fFdD]$/, "")) : null;
}

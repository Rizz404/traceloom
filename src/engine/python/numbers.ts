const abs = (n: bigint) => (n < 0n ? -n : n);

/** Cheap for the numbers most programs use. */
export const bitLength = (n: bigint): number =>
  n > -0x20000000000000n && n < 0x20000000000000n ? 53 : abs(n).toString(16).length * 4;

/** The square costs of this one only pay off where the size must be exact. */
export const exactBits = (n: bigint): number => (n === 0n ? 0 : abs(n).toString(2).length);

export function floorDivide(a: bigint, b: bigint): bigint {
  const q = a / b;
  return a % b !== 0n && a < 0n !== b < 0n ? q - 1n : q;
}

export function floorModulo(a: bigint, b: bigint): bigint {
  const r = a % b;
  return r !== 0n && r < 0n !== b < 0n ? r + b : r;
}

export function floatDivmod(a: number, b: number): [number, number] {
  let mod = a % b;
  let div = (a - mod) / b;
  if (mod) {
    if (b < 0 !== mod < 0) {
      mod += b;
      div -= 1;
    }
  } else mod = b < 0 ? -0 : 0;
  if (!div) return [a / b < 0 || Object.is(a / b, -0) ? -0 : 0, mod];
  const floor = Math.floor(div);
  return [div - floor > 0.5 ? floor + 1 : floor, mod];
}

/** `a / b` rounded once, also when the operands do not fit in a float. */
export function trueDivide(a: bigint, b: bigint): number {
  if (bitLength(a) <= 53 && bitLength(b) <= 53) return Number(a) / Number(b);
  const shift = Math.max(0, exactBits(b) - exactBits(a) + 66);
  const top = abs(a) << BigInt(shift);
  const q = top / abs(b);
  // The last bit records that something was cut off, which keeps the rounding right.
  const value = Number(top % abs(b) ? q | 1n : q);
  const scaled = shift > 1000 ? (value * 2 ** -1000) * 2 ** (1000 - shift) : value * 2 ** -shift;
  return a < 0n !== b < 0n ? -scaled : scaled;
}

/** A finite float as an exact fraction. */
export function fraction(x: number): [bigint, bigint] {
  let den = 1n;
  while (!Number.isInteger(x)) {
    x *= 2;
    den *= 2n;
  }
  return [BigInt(x), den];
}

// The host may be one bit off in logarithms and powers, which a printed float shows. These
// functions work with whole numbers of 2 ** -160 instead and round once at the end.
const BITS = 160n;
const ONE = 1n << BITS;

/** The logarithm of a value from 1 to 2. */
function smallLog(m: bigint): bigint {
  const z = ((m - ONE) << BITS) / (m + ONE);
  const square = (z * z) >> BITS;
  let sum = 0n;
  for (let term = z, k = 1n; term; term = (term * square) >> BITS, k += 2n) sum += term / k;
  return 2n * sum;
}

const LN2 = smallLog(2n * ONE);

function log(num: bigint, den: bigint): bigint {
  let e = exactBits(num) - exactBits(den);
  let m = e < 0 ? (num << (BITS - BigInt(e))) / den : (num << BITS) / (den << BigInt(e));
  if (m < ONE) {
    m *= 2n;
    e--;
  }
  return smallLog(m) + BigInt(e) * LN2;
}

function exponential(y: bigint): number {
  const k = floorDivide(y, LN2);
  const r = y - k * LN2;
  let sum = 0n;
  for (let term = ONE, n = 1n; term; term = ((term * r) >> BITS) / n, n++) sum += term;
  return k < 0n ? trueDivide(sum, ONE << -k) : trueDivide(sum << k, ONE);
}

/** The logarithm of a positive int or finite float. */
export function logarithm(x: bigint | number, base: "e" | 2 | 10): number {
  const value = typeof x === "bigint" ? log(x, 1n) : log(...fraction(x));
  return trueDivide(value, base === "e" ? ONE : base === 2 ? LN2 : log(10n, 1n));
}

export function exp(x: number): number {
  if (!(Math.abs(x) < 700)) return Math.exp(x);
  const [num, den] = fraction(x);
  return exponential((num << BITS) / den);
}

/** `x ** y` for floats. */
export function power(x: number, y: number): number {
  if (!x || !y || !Number.isFinite(x) || !Number.isFinite(y)) return x ** y;
  if (y === 0.5) return Math.sqrt(x);
  const [num, den] = fraction(Math.abs(x));
  const sign = x < 0 && y % 2 ? -1 : 1;
  if (Number.isInteger(y) && Math.abs(y) <= 64) {
    const e = BigInt(Math.abs(y));
    const [a, b] = [num ** e, den ** e];
    return sign * (y < 0 ? trueDivide(b, a) : trueDivide(a, b));
  }
  if (!(Math.abs(Math.log(Math.abs(x)) * y) < 700)) return x ** y;
  const [top, bottom] = fraction(y);
  return sign * exponential((log(num, den) * top) / bottom);
}

export function divideHalfEven(num: bigint, den: bigint): bigint {
  const q = floorDivide(num, den);
  const twice = (num - q * den) * 2n;
  return twice > den || (twice === den && q % 2n !== 0n) ? q + 1n : q;
}

/** Rounds to an integer; ties go to the even one. */
export const roundToInt = (x: number): bigint => divideHalfEven(...fraction(x));

/** The whole part of the square root. `tick` is called for every round. */
export function squareRoot(n: bigint, tick: () => void = () => {}): bigint {
  if (n < 2n) return n;
  let x = 1n << BigInt((exactBits(n) + 1) >> 1);
  for (;;) {
    tick();
    const next = (x + n / x) >> 1n;
    if (next >= x) return x;
    x = next;
  }
}

/** The length of a vector, rounded once. The host may be one bit off. */
export function hypotenuse(xs: number[]): number {
  if (!xs.every(Number.isFinite)) return Math.hypot(...xs);
  const parts = xs.map(fraction);
  const den = parts.reduce((max, [, d]) => (d > max ? d : max), 1n);
  const square = parts.reduce((sum, [n, d]) => sum + ((n * den) / d) ** 2n, 0n);
  if (!square) return 0;
  return trueDivide(squareRoot(square << 256n) | 1n, den << 128n);
}

/** Rounds to a multiple of a power of ten. */
export function roundToTens(x: number, places: number): bigint {
  const [num, den] = fraction(x);
  const size = 10n ** BigInt(places);
  return divideHalfEven(num, den * size) * size;
}

/** The digits of `|x|` with a fixed number of decimals. */
export function fixed(x: number, decimals: number): string {
  const [num, den] = fraction(Math.abs(x));
  const digits = divideHalfEven(num * 10n ** BigInt(decimals), den).toString().padStart(decimals + 1, "0");
  return decimals ? `${digits.slice(0, -decimals)}.${digits.slice(-decimals)}` : digits;
}

/** The digits and the exponent of `|x|` in scientific notation. */
export function scientific(x: number, decimals: number): { digits: string; exponent: number } {
  if (!x) return { digits: "0".repeat(decimals + 1), exponent: 0 };
  let exponent = Number(Math.abs(x).toExponential().split("e")[1]);
  const [num, den] = fraction(Math.abs(x));
  const scale = decimals - exponent;
  const up = scale > 0 ? 10n ** BigInt(scale) : 1n;
  const down = scale < 0 ? 10n ** BigInt(-scale) : 1n;
  let digits = divideHalfEven(num * up, den * down).toString();
  if (digits.length > decimals + 1) {
    digits = digits.slice(0, -1);
    exponent++;
  }
  return { digits, exponent };
}

export const exponentText = (e: number): string => `e${e < 0 ? "-" : "+"}${String(Math.abs(e)).padStart(2, "0")}`;

export function floatRepr(x: number): string {
  if (Number.isNaN(x)) return "nan";
  if (!Number.isFinite(x)) return x > 0 ? "inf" : "-inf";
  const sign = x < 0 || Object.is(x, -0) ? "-" : "";
  const [mantissa, e] = Math.abs(x).toExponential().split("e");
  const digits = mantissa.replace(".", "");
  const exponent = Number(e);
  if (exponent < -4 || exponent >= 16) return `${sign}${mantissa}${exponentText(exponent)}`;
  if (exponent < 0) return `${sign}0.${"0".repeat(-exponent - 1)}${digits}`;
  const whole = digits.slice(0, exponent + 1).padEnd(exponent + 1, "0");
  return `${sign}${whole}.${digits.slice(exponent + 1) || "0"}`;
}

/** The size of the numbers that CPython hashes to themselves. */
const MODULUS = (1n << 61n) - 1n;

export function hashInt(n: bigint): bigint {
  const h = abs(n) % MODULUS;
  const signed = n < 0n ? -h : h;
  return signed === -1n ? -2n : signed;
}

export function hashFloat(x: number): bigint {
  if (Number.isNaN(x)) return 0n;
  if (!Number.isFinite(x)) return x > 0 ? 314159n : -314159n;
  if (Number.isInteger(x)) return hashInt(BigInt(x));
  const [num, den] = fraction(x);
  const shift = BigInt(den.toString(2).length - 1);
  const h = (abs(num) << (61n - (shift % 61n))) % MODULUS;
  const signed = num < 0n ? -h : h;
  return signed === -1n ? -2n : signed;
}

const word = (n: bigint) => BigInt.asUintN(64, n);

export function hashTuple(hashes: bigint[]): bigint {
  const [P1, P2, P5] = [11400714785074694791n, 14029467366897019727n, 2870177450012600261n];
  let acc = P5;
  for (const h of hashes) {
    acc = word(acc + word(h) * P2);
    acc = word((acc << 31n) | (acc >> 33n));
    acc = word(acc * P1);
  }
  acc = word(acc + (BigInt(hashes.length) ^ (P5 ^ 3527539n)));
  return acc === word(-1n) ? 1546275796n : BigInt.asIntN(64, acc);
}

/** Reads an int the way `int()` does. Null when the text is not one. */
export function parseInteger(text: string, base: number): bigint | null {
  const match = /^([-+]?)(0[xX]|0[oO]|0[bB])?_?([\da-zA-Z]+(?:_[\da-zA-Z]+)*)$/.exec(text.trim());
  if (!match) return null;
  const [, sign, prefix = "", body] = match;
  const bases: Record<string, number> = { "0x": 16, "0o": 8, "0b": 2 };
  const own = bases[prefix.toLowerCase()];
  let digits = body.replaceAll("_", "");
  if (base === 0) {
    if (!own && /^0+[1-9]/.test(digits)) return null;
    base = own ?? 10;
  } else if (own && own !== base) digits = prefix + digits;
  let value = 0n;
  if (base === 10) {
    if (!/^\d+$/.test(digits)) return null;
    value = BigInt(digits);
  } else
    for (const c of digits) {
      const d = parseInt(c, 36);
      if (d >= base) return null;
      value = value * BigInt(base) + BigInt(d);
    }
  return sign === "-" ? -value : value;
}

export function parseFloatText(text: string): number | null {
  const t = text.trim().toLowerCase();
  const special = /^([-+]?)(inf|infinity|nan)$/.exec(t);
  if (special) return special[2] === "nan" ? NaN : special[1] === "-" ? -Infinity : Infinity;
  if (!/^[-+]?(\d+(_\d+)*(\.(\d+(_\d+)*)?)?|\.\d+(_\d+)*)(e[-+]?\d+(_\d+)*)?$/.test(t)) return null;
  return Number(t.replaceAll("_", ""));
}

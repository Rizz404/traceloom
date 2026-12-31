import { exponentText, fixed, fraction, scientific, trueDivide } from "../python/numbers";

/** An exact fraction, which is how constants with a decimal point are computed. */
export interface Rational {
  num: bigint;
  den: bigint;
}

export type Constant = boolean | string | bigint | Rational;

export const isRational = (c: Constant): c is Rational => typeof c === "object";

export function rational(num: bigint, den: bigint): Rational {
  let [a, b] = [num < 0n ? -num : num, den < 0n ? -den : den];
  while (b) [a, b] = [b, a % b];
  if (den < 0n) a = -a;
  return a ? { num: num / a, den: den / a } : { num: 0n, den: 1n };
}

export const toRational = (c: bigint | Rational): Rational => (typeof c === "bigint" ? { num: c, den: 1n } : c);

export const fromNumber = (x: number): Rational => {
  const [num, den] = fraction(x);
  return rational(num, den);
};

export function toNumber(c: bigint | Rational): number {
  if (typeof c === "bigint") return Number(c);
  return c.den === 1n ? Number(c.num) : trueDivide(c.num, c.den);
}

/** The whole number a constant is equal to, or null. */
export const toWhole = (c: bigint | Rational): bigint | null => (typeof c === "bigint" ? c : c.den === 1n ? c.num : null);

// Whole numbers of ordinary size need no cutting, and `asIntN` is slow.
const SMALL = 1n << 31n;

export function wrap(value: bigint, bits: number, unsigned: boolean): bigint {
  if (value >= 0n ? value < SMALL && bits > 32 : !unsigned && value > -SMALL && bits > 32) return value;
  return unsigned ? BigInt.asUintN(bits, value) : BigInt.asIntN(bits, value);
}

/** The fewest digits that read back as the same number, with the exponent of the first one. */
function shortest(x: number, bits: number): { digits: string; exponent: number } {
  let text = x.toExponential();
  if (bits === 32)
    for (let n = 0; n < 9; n++) {
      text = x.toExponential(n);
      if (Math.fround(Number(text)) === x) break;
    }
  const [mantissa, exponent] = text.split("e");
  const digits = mantissa.replace(".", "").replace(/(?!^)0+$/, "");
  return { digits, exponent: Number(exponent) };
}

const pointed = (digits: string) => (digits.length > 1 ? `${digits[0]}.${digits.slice(1)}` : digits);

function plain(digits: string, exponent: number): string {
  if (exponent < 0) return `0.${"0".repeat(-exponent - 1)}${digits}`;
  const whole = digits.slice(0, exponent + 1).padEnd(exponent + 1, "0");
  const rest = digits.slice(exponent + 1);
  return rest ? `${whole}.${rest}` : whole;
}

/** `strconv.FormatFloat`. A negative precision asks for the fewest digits that are exact. */
export function formatFloat(x: number, verb: string, precision = -1, bits = 64): string {
  if (Number.isNaN(x)) return "NaN";
  if (!Number.isFinite(x)) return x > 0 ? "+Inf" : "-Inf";
  const sign = x < 0 || Object.is(x, -0) ? "-" : "";
  x = Math.abs(x);
  const lower = verb.toLowerCase();
  const cased = (text: string) => sign + (verb === lower ? text : text.toUpperCase());
  if (lower === "f") {
    if (precision >= 0) return sign + fixed(x, precision);
    const { digits, exponent } = shortest(x, bits);
    return sign + plain(digits, exponent);
  }
  if (lower === "e") {
    const { digits, exponent } = precision < 0 ? shortest(x, bits) : scientific(x, precision);
    return cased(pointed(digits) + exponentText(exponent));
  }
  const exact = precision < 0 ? shortest(x, bits) : scientific(x, Math.max(precision, 1) - 1);
  const digits = exact.digits.replace(/(?!^)0+$/, "");
  const { exponent } = exact;
  // Go looks at 6 digits when it may choose, and never at fewer than the number has.
  let limit = precision < 0 ? 6 : Math.max(precision, 1);
  if (precision >= 0 && limit > digits.length && digits.length > exponent) limit = digits.length;
  if (exponent < -4 || exponent >= limit) return cased(pointed(digits) + exponentText(exponent));
  return sign + plain(digits, exponent);
}

// ------------------------------------------------------------------- math

function frexp(x: number): [number, number] {
  if (!x || !Number.isFinite(x)) return [x, 0];
  let e = Math.max(-1023, Math.floor(Math.log2(Math.abs(x))) + 1);
  let f = x * 2 ** -e;
  while (Math.abs(f) < 0.5) {
    f *= 2;
    e--;
  }
  while (Math.abs(f) >= 1) {
    f /= 2;
    e++;
  }
  return [f, e];
}

/** `x * 2 ** e`, in steps that do not overflow on the way. */
function ldexp(x: number, e: number): number {
  while (e > 1000) {
    x *= 2 ** 1000;
    e -= 1000;
    if (!Number.isFinite(x)) return x;
  }
  if (e >= -1000) return x * 2 ** e;
  if (e < -2200) return x * 0;
  const [f, own] = frexp(x);
  const total = own + e;
  if (total > -1021) return f * 2 ** total;
  return total < -1080 ? f * 0 : f * 2 ** (total + 60) * 2 ** -60;
}

// The steps below are those of the Go library, because the host rounds some results differently.

export function log(x: number): number {
  if (Number.isNaN(x) || x === Infinity) return x;
  if (x < 0) return NaN;
  if (x === 0) return -Infinity;
  let [f1, k] = frexp(x);
  if (f1 < Math.SQRT1_2) {
    f1 *= 2;
    k--;
  }
  const f = f1 - 1;
  const s = f / (2 + f);
  const s2 = s * s;
  const s4 = s2 * s2;
  const t1 =
    s2 * (6.66666666666673513e-1 + s4 * (2.857142874366239149e-1 + s4 * (1.818357216161805012e-1 + s4 * 1.479819860511658591e-1)));
  const t2 = s4 * (3.999999999940941908e-1 + s4 * (2.222219843214978396e-1 + s4 * 1.531383769920937332e-1));
  const r = t1 + t2;
  const half = 0.5 * f * f;
  return k * 6.9314718036912381649e-1 - (half - (s * (half + r) + k * 1.90821492927058770002e-10) - f);
}

export const log10 = (x: number): number => log(x) * Math.LOG10E;

export function log2(x: number): number {
  const [f, e] = frexp(x);
  return f === 0.5 ? e - 1 : log(f) * Math.LOG2E + e;
}

export function hypot(p: number, q: number): number {
  [p, q] = [Math.abs(p), Math.abs(q)];
  if (p === Infinity || q === Infinity) return Infinity;
  if (Number.isNaN(p) || Number.isNaN(q)) return NaN;
  if (p < q) [p, q] = [q, p];
  if (!p) return 0;
  q /= p;
  return p * Math.sqrt(1 + q * q);
}

const isOdd = (y: number) => Number.isInteger(y) && Math.abs(y % 2) === 1;

export function pow(x: number, y: number): number {
  if (y === 0 || x === 1) return 1;
  if (y === 1) return x;
  if (Number.isNaN(x) || Number.isNaN(y)) return NaN;
  if (x === 0) {
    const negative = Object.is(x, -0) && isOdd(y);
    if (y < 0) return negative ? -Infinity : Infinity;
    return negative ? x : 0;
  }
  if (!Number.isFinite(y)) return x === -1 ? 1 : Math.abs(x) < 1 === y > 0 ? 0 : Infinity;
  if (!Number.isFinite(x)) return x < 0 ? pow(1 / x, -y) : y < 0 ? 0 : Infinity;
  if (y === 0.5) return Math.sqrt(x);
  if (y === -0.5) return 1 / Math.sqrt(x);
  let whole = Math.trunc(Math.abs(y));
  let rest = Math.abs(y) - whole;
  if (rest && x < 0) return NaN;
  if (whole >= 2 ** 63) return x === -1 ? 1 : Math.abs(x) < 1 === y > 0 ? 0 : Infinity;
  let a = 1;
  let e = 0;
  if (rest) {
    if (rest > 0.5) {
      rest--;
      whole++;
    }
    a = Math.exp(rest * log(x));
  }
  let [x1, xe] = frexp(x);
  for (let i = BigInt(whole); i; i >>= 1n) {
    if (xe < -4096 || xe > 4096) {
      e += xe;
      break;
    }
    if (i & 1n) {
      a *= x1;
      e += xe;
    }
    x1 *= x1;
    xe *= 2;
    if (x1 < 0.5) {
      x1 += x1;
      xe--;
    }
  }
  return y < 0 ? ldexp(1 / a, -e) : ldexp(a, e);
}

/** Halves are rounded away from zero. */
export const round = (x: number): number => {
  const whole = Math.trunc(x);
  return Math.abs(x - whole) >= 0.5 ? whole + Math.sign(x) : whole;
};

export function roundToEven(x: number): number {
  const whole = Math.trunc(x);
  const rest = Math.abs(x - whole);
  return rest > 0.5 || (rest === 0.5 && whole % 2) ? whole + Math.sign(x) : whole;
}

import { limit, type Located } from "../errors";
import { decode, encodeRune } from "./bytes";
import { type Constant, formatFloat, fromNumber, isRational, rational, type Rational, toNumber, toRational, toWhole } from "./numbers";
import { quote } from "./quote";
import type { Value } from "./values";
import { type Basic, type Type, under } from "./types";

/** Go allows no longer ones either. */
const LARGEST = 1n << 512n;
const HUGE = 1n << 20_000n;

export type Failure = "truncated" | "overflows" | "invalid";

/** The value a constant has in a type, or why it has none there. */
export function represent(value: Constant, to: Basic): { value: Constant } | Failure {
  if (typeof value === "boolean") return to.group === "bool" ? { value } : "invalid";
  if (typeof value === "string") return to.group === "string" ? { value } : "invalid";
  if (to.group === "float") {
    if (to.untyped) return { value: toRational(value) };
    const x = toNumber(value);
    const rounded = to.bits === 32 ? Math.fround(x) : x;
    return Number.isFinite(rounded) ? { value: fromNumber(rounded) } : "overflows";
  }
  if (to.group !== "int") return "invalid";
  const whole = toWhole(value);
  if (whole === null) return "truncated";
  if (to.untyped) return { value: whole };
  const low = to.unsigned ? 0n : -(1n << BigInt(to.bits - 1));
  const high = 1n << BigInt(to.unsigned ? to.bits : to.bits - 1);
  return whole >= low && whole < high ? { value: whole } : "overflows";
}

const names: Record<string, string> = { "+": "addition", "-": "subtraction", "*": "multiplication", "^": "bitwise XOR", "<<": "shift" };

/** Whether an untyped result is too large, as the text that names the operation. */
export const tooLarge = (value: Constant, operator: string): string | null =>
  typeof value === "bigint" && (value >= LARGEST || value <= -LARGEST) ? `${names[operator] ? `${names[operator]} ` : ""}overflow` : null;

export function compute(operator: string, a: Constant, b: Constant, type: Type, at: Located): Constant {
  if (typeof a === "boolean" || typeof b === "boolean") return operator === "&&" ? Boolean(a && b) : Boolean(a || b);
  if (typeof a === "string" || typeof b === "string") {
    const text = String(a) + String(b);
    if (text.length > 100_000) limit("text", "Text is limited to 100000 characters", at);
    return text;
  }
  const u = under(type);
  if (u.kind === "basic" && u.group === "float") {
    const result = fractions(operator, toRational(a), toRational(b));
    if (result.den > HUGE || result.num > HUGE || result.num < -HUGE) limit("code", "This number is too large or too small", at);
    return result;
  }
  const [x, y] = [a as bigint, b as bigint];
  switch (operator) {
    case "+":
      return x + y;
    case "-":
      return x - y;
    case "*":
      return x * y;
    case "/":
      return x / y;
    case "%":
      return x % y;
    case "&":
      return x & y;
    case "|":
      return x | y;
    case "^":
      return x ^ y;
    default:
      return x & ~y;
  }
}

function fractions(operator: string, a: Rational, b: Rational): Rational {
  switch (operator) {
    case "+":
      return rational(a.num * b.den + b.num * a.den, a.den * b.den);
    case "-":
      return rational(a.num * b.den - b.num * a.den, a.den * b.den);
    case "*":
      return rational(a.num * b.num, a.den * b.den);
    default:
      return rational(a.num * b.den, a.den * b.num);
  }
}

export function compare(operator: string, a: Constant, b: Constant): boolean {
  let order: number;
  if (typeof a === "object" || typeof b === "object" || typeof a === "bigint") {
    const [x, y] = [toRational(a as bigint), toRational(b as bigint)];
    const [p, q] = [x.num * y.den, y.num * x.den];
    order = p < q ? -1 : p > q ? 1 : 0;
  } else order = a < b ? -1 : a > b ? 1 : 0;
  switch (operator) {
    case "==":
      return order === 0;
    case "!=":
      return order !== 0;
    case "<":
      return order < 0;
    case "<=":
      return order <= 0;
    case ">":
      return order > 0;
    default:
      return order >= 0;
  }
}

export function constantText(value: Constant): string {
  if (typeof value === "string") {
    const text = quote(decode(value, true));
    return text.length > 72 ? `${text.slice(0, 69)}...` : text;
  }
  if (!isRational(value)) return String(value);
  if (value.den === 1n && value.num < 10n ** 21n && value.num > -(10n ** 21n)) return String(value.num);
  const short = formatFloat(toNumber(value), "g", 6);
  return short.includes(".") || value.den === 1n ? short : formatFloat(toNumber(value), "g");
}

/** A constant as the value the running program works with. */
export function valueOf(constant: Constant, type: Type): Value {
  if (typeof constant === "boolean" || typeof constant === "string") return constant;
  const u = under(type);
  if (u.kind === "basic" && u.group === "float") return u.bits === 32 ? Math.fround(toNumber(constant)) : toNumber(constant);
  if (u.kind === "basic" && u.group === "string") return encodeRune(Number(toWhole(constant)));
  return isRational(constant) ? toNumber(constant) : constant;
}

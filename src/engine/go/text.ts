import { decode } from "./bytes";
import type { GoInterpreter } from "./interpreter";
import { formatFloat } from "./numbers";
import { quote } from "./quote";
import { type Type, under } from "./types";
import { type Arr, Box, Fn, type MapObj, Pointer, type Slice, type Struct, type Value } from "./values";

/**
 * Writes a value for the learner, with quotes around text and with the names of fields. Two results
 * are the same when this is: `2` equals the float 2, because an expected value has no type of its
 * own, and a nil slice or map equals an empty one.
 */
export function display(rt: GoInterpreter, type: Type, value: Value, seen: Pointer[] = []): string {
  rt.tick();
  const checked = (text: string) => {
    rt.checkText(text.length);
    return text;
  };
  if (value instanceof Box) {
    if (rt.givesText(value.type, "Error")) return quote(decode(rt.callMethod(value, "Error", []) as string, true));
    return display(rt, value.type, value.value, seen);
  }
  if (typeof value === "string") return quote(decode(value, true));
  if (typeof value === "number") return formatFloat(value, "g");
  if (typeof value === "bigint" || typeof value === "boolean") return String(value);
  if (value instanceof Fn) return `func ${value.name}`;
  const u = under(type);
  if (value instanceof Pointer) {
    const { to } = u as Extract<Type, { kind: "pointer" }>;
    return seen.includes(value) ? "..." : checked(`&${display(rt, to, rt.deref(value), [...seen, value])}`);
  }
  if (u.kind === "map") {
    const entries = value ? rt.sortedEntries(value as MapObj, u.key) : [];
    return checked(`map[${entries.map(([k, v]) => `${display(rt, u.key, k, seen)}:${display(rt, u.value, v, seen)}`).join(" ")}]`);
  }
  if (u.kind === "slice" || u.kind === "array") {
    const items = u.kind === "slice" ? rt.items(value as Slice | null) : (value as Arr).items;
    return checked(`[${items.map((v) => display(rt, u.element, v, seen)).join(" ")}]`);
  }
  if (u.kind !== "struct" || value === null) return "nil";
  return checked(`{${u.fields.map((f, i) => `${f.name}:${display(rt, f.type, (value as Struct).items[i], seen)}`).join(" ")}}`);
}

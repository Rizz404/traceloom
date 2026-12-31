import { quote as goQuote } from "./go/quote";
import { linePath } from "./path";
import { quote } from "./python/quote";
import { type Structure, structuresOf } from "./structures";
import { type BindingKind, type HeapObject, type Snap, type State, stateAt, type Trace } from "./trace";

/** Writes a recorded value the way a learner types it, for example `[1, "a"]`. */
export function writeValue(value: Snap, state: State, seen: number[] = []): string {
  if (state.language === "python") return writePython(value, state, seen);
  if (state.language === "java") return writeJava(value, state, seen);
  if (state.language === "go") return writeGo(value, state, seen);
  if (typeof value === "string") return JSON.stringify(value);
  if (Object.is(value, -0)) return "-0";
  if (typeof value !== "object" || value === null) return String(value);
  if ("native" in value) return value.native;
  if ("text" in value) return value.text;
  const object = state.heap.find((o) => o.id === value.ref);
  if (!object || seen.includes(value.ref)) return "...";
  if (object.kind === "function" || object.kind === "class") return `${object.kind} ${object.name ?? ""}`.trim();
  const inner = (v: Snap) => writeValue(v, state, [...seen, value.ref]);
  if (object.items) return `[${object.items.map(inner).join(", ")}]`;
  const entries = object.entries ?? [];
  return `{${entries.map(([k, v]) => `${typeof k === "string" ? k : inner(k)}: ${inner(v)}`).join(", ")}}`;
}

const pythonBrackets = ({ kind, name, items }: HeapObject): [string, string] => {
  if (name === "tuple") return ["(", items!.length === 1 ? ",)" : ")"];
  if (name === "deque") return ["deque([", "])"];
  if (kind !== "set") return ["[", "]"];
  if (!items!.length) return [name ?? "set", "()"];
  return name ? [`${name}({`, "})"] : ["{", "}"];
};

/** Special dicts such as a Counter are written as plain ones, which is what they hold. */
function writePython(value: Snap, state: State, seen: number[]): string {
  if (typeof value === "string") return quote(value);
  if (value === null || value === undefined) return "None";
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value !== "object") return String(value);
  if ("native" in value) return value.native;
  if ("text" in value) return value.text;
  const object = state.heap.find((o) => o.id === value.ref);
  if (!object || seen.includes(value.ref)) return "...";
  const { kind, name = "" } = object;
  if (kind === "function" || kind === "class" || kind === "iterator") return `${kind === "iterator" ? "" : `${kind} `}${name}`;
  const inner = (v: Snap) => writePython(v, state, [...seen, value.ref]);
  if (object.items) {
    const [open, close] = pythonBrackets(object);
    return open + object.items.map(inner).join(", ") + close;
  }
  const entries = object.entries ?? [];
  if (kind === "map") return `{${entries.map(([k, v]) => `${inner(k)}: ${inner(v)}`).join(", ")}}`;
  return `${name}(${entries.map(([k, v]) => `${k}=${inner(v)}`).join(", ")})`;
}

function writeJava(value: Snap, state: State, seen: number[]): string {
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value !== "object" || value === null) return String(value ?? null);
  if ("native" in value) return value.native;
  if ("text" in value) return value.text;
  const object = state.heap.find((o) => o.id === value.ref);
  if (!object || seen.includes(value.ref)) return "...";
  const { kind, name = "", items, entries = [] } = object;
  const inner = (v: Snap) => writeJava(v, state, [...seen, value.ref]);
  if (kind === "function") return `function ${name}`;
  if (kind === "iterator") return name;
  if (name === "StringBuilder") return inner(entries[0][1]);
  if (items) return name.startsWith("Optional") ? `${name}${items.length ? `[${inner(items[0])}]` : ".empty"}` : `[${items.map(inner).join(", ")}]`;
  const pairs = entries.map(([k, v]) => `${kind === "map" ? inner(k) : k}=${inner(v)}`).join(", ");
  return name === "Entry" && kind === "map" ? pairs : `${kind === "map" ? "" : name}{${pairs}}`;
}

/** Like fmt.Println, but with quotes around text and with the names of fields. */
function writeGo(value: Snap, state: State, seen: number[]): string {
  if (typeof value === "string") return goQuote(value);
  if (value === null || value === undefined) return "nil";
  if (typeof value !== "object") return String(value);
  if ("native" in value) return value.native;
  if ("text" in value) return value.text;
  const object = state.heap.find((o) => o.id === value.ref);
  if (!object || seen.includes(value.ref)) return "...";
  const { kind, name = "", items, entries = [] } = object;
  if (kind === "function") return `func ${name}`;
  const inner = (v: Snap) => writeGo(v, state, [...seen, value.ref]);
  if (items) return `[${items.map(inner).join(" ")}]`;
  if (kind === "map") return `map[${entries.map(([k, v]) => `${inner(k)}:${inner(v)}`).join(" ")}]`;
  // A pointer to something that is not a struct or array.
  if (name === "*") return `&${inner(entries[0][1])}`;
  return `{${entries.map(([k, v]) => `${k}:${inner(v)}`).join(" ")}}`;
}

export interface VisitView {
  line: number;
  /** One entry per binding, so a shadowed name appears once for each of its boxes. */
  variables: { id: number; name: string; value: string; scope: string }[];
  /** Names of the running calls, outermost first. */
  calls: string[];
  output: string[];
  /** Arrays, lists, trees and graphs among the variables, ready to draw. */
  structures: Structure[];
}

/** Names that hold code, not data. */
const declared = new Set<BindingKind>(["function", "class", "import"]);

export function viewTrace(trace: Trace, limit?: number): VisitView[] {
  return linePath(trace).slice(0, limit).map(({ line, step }) => {
    const state = stateAt(trace, step);
    const bindings = state.scopes
      .filter((s) => s.active)
      .flatMap((s) => s.bindings.filter((b) => !declared.has(b.kind)).map((b) => ({ ...b, scope: s })));
    return {
      line,
      variables: bindings.map(({ id, name, value, scope }) => ({
        id,
        name,
        value: writeValue(value, state),
        scope: scope.kind === "function" ? scope.name : scope.kind,
      })),
      structures: structuresOf(bindings, state),
      calls: state.frames.map((f) => f.name),
      output: state.output,
    };
  });
}

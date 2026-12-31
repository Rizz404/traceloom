import type { RunError } from "./errors";
import type { Language } from "./language";
import type { Primitive } from "./values";

/**
 * A value as the trace stores it: a primitive, a heap reference or a built-in. Values that no
 * primitive can tell apart, such as Python's 1 and 1.0, are stored the way their language writes them.
 */
export type Snap = Primitive | { ref: number } | { native: string } | { text: string };

export type StepKind =
  | "declare"
  | "assign"
  | "mutate"
  | "condition"
  | "iterate"
  | "call"
  | "return"
  | "output"
  | "break"
  | "continue"
  | "throw"
  | "catch"
  | "end";

export type ScopeKind = "global" | "function" | "block" | "loop" | "class";
export type BindingKind = "let" | "const" | "var" | "param" | "function" | "class" | "this" | "import";

export interface HeapObject {
  id: number;
  /** Python stores a tuple and a deque as an array, with their type as the name. */
  kind: "object" | "array" | "map" | "set" | "function" | "class" | "error" | "iterator";
  name?: string;
  /** Array items or set members. */
  items?: Snap[];
  /** Object properties or map entries. */
  entries?: [Snap, Snap][];
  /** The scope a function closes over. */
  scope?: number;
}

export interface Frame {
  id: number;
  name: string;
  /** Line of the call. */
  line: number;
  scope: number;
}

export type Change =
  | { op: "enter"; scope: number; parent: number | null; kind: ScopeKind; name: string; frame: number }
  | { op: "exit"; scope: number; keep: boolean }
  | { op: "bind"; scope: number; id: number; name: string; kind: BindingKind; value: Snap }
  | { op: "set"; id: number; value: Snap }
  | { op: "unbind"; scope: number; id: number }
  | { op: "call"; frame: Frame }
  | { op: "return"; frame: number }
  | { op: "heap"; object: HeapObject }
  | { op: "item"; id: number; index: number; value: Snap }
  | { op: "entry"; id: number; key: Snap; value: Snap }
  | { op: "length"; id: number; length: number }
  /** `join` continues the last line. */
  | { op: "output"; text: string; join?: boolean };

export interface Step {
  kind: StepKind;
  line: number;
  /** Source offsets of the code this step is about. */
  start: number;
  end: number;
  frame: number;
  scope: number;
  name?: string;
  value?: Snap;
  changes: Change[];
}

export interface Trace {
  language: Language;
  steps: Step[];
  /** The program ran on after recording stopped; output and counts are still complete. */
  truncated: boolean;
  output: string[];
  /** How often each kind of step happened, recorded or not. */
  counts: Record<StepKind, number>;
  /** The value of `RunOptions.result`. Two values are the same when their `key` is. */
  result?: { text: string; key: string };
  /** The output depends on something the language leaves open, so another run could differ. */
  unstable?: boolean;
  /** The steps, but not always the output, depend on an order that `RunOptions.order` changes. */
  varies?: boolean;
  error?: RunError;
}

export interface BindingState {
  id: number;
  name: string;
  kind: BindingKind;
  value: Snap;
}

export interface ScopeState {
  id: number;
  parent: number | null;
  kind: ScopeKind;
  name: string;
  frame: number;
  /** False once the block has finished and only a closure keeps it alive. */
  active: boolean;
  bindings: BindingState[];
}

export interface State {
  language: Language;
  frames: Frame[];
  scopes: ScopeState[];
  heap: HeapObject[];
  output: string[];
}

const isRef = (v: Snap): v is { ref: number } => typeof v === "object" && v !== null && "ref" in v;
const isText = (v: Snap): v is { text: string } => typeof v === "object" && v !== null && "text" in v;
const sameSnap = (a: Snap, b: Snap) =>
  isRef(a) && isRef(b) ? a.ref === b.ref : isText(a) && isText(b) ? a.text === b.text : Object.is(a, b);

/** The state right after `steps[index]`, rebuilt by replaying every change so far. */
export function stateAt(trace: Trace, index: number): State {
  const frames: Frame[] = [];
  const scopes = new Map<number, ScopeState>();
  const bindings = new Map<number, BindingState>();
  const heap = new Map<number, HeapObject>();
  const output: string[] = [];

  for (const step of trace.steps.slice(0, index + 1))
    for (const c of step.changes)
      switch (c.op) {
        case "enter": {
          const { op: _, scope, ...rest } = c;
          scopes.set(scope, { id: scope, ...rest, active: true, bindings: [] });
          break;
        }
        case "exit":
          if (c.keep) scopes.get(c.scope)!.active = false;
          else scopes.delete(c.scope);
          break;
        case "bind": {
          const binding = { id: c.id, name: c.name, kind: c.kind, value: c.value };
          bindings.set(c.id, binding);
          scopes.get(c.scope)!.bindings.push(binding);
          break;
        }
        case "set":
          bindings.get(c.id)!.value = c.value;
          break;
        case "unbind": {
          const scope = scopes.get(c.scope)!;
          scope.bindings = scope.bindings.filter((b) => b.id !== c.id);
          break;
        }
        case "call":
          frames.push(c.frame);
          break;
        case "return":
          frames.pop();
          break;
        case "heap":
          heap.set(c.object.id, {
            ...c.object,
            ...(c.object.items && { items: [...c.object.items] }),
            ...(c.object.entries && { entries: c.object.entries.map(([k, v]) => [k, v]) }),
          });
          break;
        case "item":
          heap.get(c.id)!.items![c.index] = c.value;
          break;
        case "length":
          heap.get(c.id)!.items!.length = c.length;
          break;
        case "entry": {
          const entries = heap.get(c.id)!.entries!;
          const found = entries.find(([key]) => sameSnap(key, c.key));
          if (found) found[1] = c.value;
          else entries.push([c.key, c.value]);
          break;
        }
        case "output":
          if (c.join) output[output.length - 1] += c.text;
          else output.push(c.text);
          break;
      }

  return { language: trace.language, frames, ...reachable(scopes, heap, trace.steps[index]?.value), output };
}

/** Drops objects and finished scopes that nothing on screen can still reach. */
function reachable(
  scopes: Map<number, ScopeState>,
  heap: Map<number, HeapObject>,
  current: Snap,
): Pick<State, "scopes" | "heap"> {
  const liveScopes = new Set<number>();
  const liveObjects = new Set<number>();
  const values: Snap[] = [current];
  const visitScope = (id: number | null | undefined) => {
    for (let s = id == null ? undefined : scopes.get(id); s && !liveScopes.has(s.id); ) {
      liveScopes.add(s.id);
      values.push(...s.bindings.map((b) => b.value));
      s = s.parent === null ? undefined : scopes.get(s.parent);
    }
  };
  for (const s of scopes.values()) if (s.active) visitScope(s.id);
  while (values.length) {
    const v = values.pop();
    if (!isRef(v) || liveObjects.has(v.ref)) continue;
    liveObjects.add(v.ref);
    const o = heap.get(v.ref);
    visitScope(o?.scope);
    for (const item of o?.items ?? []) values.push(item);
    for (const [key, value] of o?.entries ?? []) values.push(key, value);
  }
  return {
    scopes: [...scopes.values()].filter((s) => liveScopes.has(s.id)),
    heap: [...heap.values()].filter((o) => liveObjects.has(o.id)),
  };
}

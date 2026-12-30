import { run } from ".";
import type { Trace } from "./trace";
import { linePath } from "./path";
import { type Structure, structuresOf } from "./structures";
import { type Snap, type State, stateAt } from "./trace";

/** Writes a recorded value the way a learner types it, for example `[1, "a"]`. */
export function writeValue(value: Snap, state: State, seen: number[] = []): string {
  if (typeof value === "string") return JSON.stringify(value);
  if (Object.is(value, -0)) return "-0";
  if (typeof value !== "object" || value === null) return String(value);
  if ("native" in value) return value.native;
  const object = state.heap.find((o) => o.id === value.ref);
  if (!object || seen.includes(value.ref)) return "...";
  if (object.kind === "function" || object.kind === "class") return `${object.kind} ${object.name ?? ""}`.trim();
  const inner = (v: Snap) => writeValue(v, state, [...seen, value.ref]);
  if (object.items) return `[${object.items.map(inner).join(", ")}]`;
  const entries = object.entries ?? [];
  return `{${entries.map(([k, v]) => `${typeof k === "string" ? k : inner(k)}: ${inner(v)}`).join(", ")}}`;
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

/** Everything a page needs to step through a short program, line by line. */
export const visitsOf = (code: string): VisitView[] => viewTrace(run(code));

export function viewTrace(trace: Trace, limit?: number): VisitView[] {
  return linePath(trace).slice(0, limit).map(({ line, step }) => {
    const state = stateAt(trace, step);
    const bindings = state.scopes
      .filter((s) => s.active)
      .flatMap((s) => s.bindings.filter((b) => b.kind !== "function" && b.kind !== "class").map((b) => ({ ...b, scope: s })));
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

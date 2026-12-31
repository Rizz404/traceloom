import type { RunOptions } from "../machine";
import type { Trace } from "../trace";
import { GoInterpreter } from "./interpreter";

const shown = ({ output, result, error }: Trace, options: RunOptions) =>
  JSON.stringify([options.result === undefined ? output : result?.key, error?.message, error?.line]);

/** The Go engine. Pages that may not need it can load this file on demand. */
export function runGo(code: string, options: RunOptions = {}): Trace {
  const first = new GoInterpreter(code, options);
  const trace = first.run();
  if (!first.usedMapOrder || options.order !== undefined || trace.error?.kind === "limit") return trace;
  // Go goes through maps in a random order. Two other orders show whether that matters.
  const others = [1, 2].map((order) => new GoInterpreter(code, { ...options, trace: false, order }).run());
  const unstable = trace.unstable || others.some((t) => t.unstable || shown(t, options) !== shown(trace, options));
  return { ...trace, varies: true, ...(unstable && { unstable }) };
}

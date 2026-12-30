import { Interpreter, type RunOptions } from "./interpreter";
import type { Trace } from "./trace";

export type { ErrorKind, RunError } from "./errors";
export { defaultLimits, type Limits, type RunOptions } from "./interpreter";
export * from "./trace";

/**
 * Runs a TypeScript program inside the interpreter. Types are ignored, not
 * checked. Never throws for a faulty program: see `trace.error`.
 */
export const run = (code: string, options?: RunOptions): Trace =>
  new Interpreter(code, options).run();

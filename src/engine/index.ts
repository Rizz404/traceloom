import { runJava } from "./java";
import { runGo } from "./go";
import type { Language } from "./language";
import type { RunOptions } from "./machine";
import { runPython } from "./python";
import type { Trace } from "./trace";
import { runTypeScript } from "./typescript";

export type { ErrorKind, RunError } from "./errors";
export { type Language, languages } from "./language";
export { defaultLimits, type Limits, type RunOptions } from "./machine";
export * from "./trace";

const engines: Record<Language, (code: string, options?: RunOptions) => Trace> = {
  typescript: runTypeScript,
  python: runPython,
  java: runJava,
  go: runGo,
};

/**
 * Runs a program inside the interpreter of its language. Types are ignored, not
 * checked, except for Go. Never throws for a faulty program: see `trace.error`.
 */
export const run = (code: string, options?: RunOptions): Trace =>
  engines[options?.language ?? "typescript"](code, options);

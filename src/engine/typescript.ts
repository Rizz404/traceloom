import { Interpreter } from "./interpreter";
import type { RunOptions } from "./machine";
import type { Trace } from "./trace";

/** The TypeScript engine alone, for pages that should not load the other languages. */
export const runTypeScript = (code: string, options?: RunOptions): Trace =>
  new Interpreter(code, options).run();

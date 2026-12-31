import type { RunOptions } from "../machine";
import type { Trace } from "../trace";
import { Runtime } from "./runtime";

/** The Java engine. Pages that may not need it can load this file on demand. */
export const runJava = (code: string, options?: RunOptions): Trace => new Runtime(code, options).run();

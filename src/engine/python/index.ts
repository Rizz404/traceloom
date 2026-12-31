import type { RunOptions } from "../machine";
import type { Trace } from "../trace";
import { PythonInterpreter } from "./interpreter";

/** The Python engine. Pages that may not need it can load this file on demand. */
export const runPython = (code: string, options?: RunOptions): Trace =>
  new PythonInterpreter(code, options).run();

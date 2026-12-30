import { readFileSync } from "node:fs";
import { format } from "node:util";
import { transformSync } from "esbuild";

/** Runs trusted test programs with the real JavaScript engine. */
export function runInNode(code: string): { output: string[]; error?: string } {
  const { code: js } = transformSync(code, { loader: "ts", target: "esnext" });
  const output: string[] = [];
  const log = (...args: unknown[]) => void output.push(format(...args));
  try {
    new Function("console", `"use strict";${js}`)({ log, info: log, warn: log, error: log });
    return { output };
  } catch (e) {
    return { output, error: String(e) };
  }
}

/** Programs separated by `--- name` lines. */
export const corpus = (file: string): { name: string; code: string }[] =>
  readFileSync(new URL(`../corpus/${file}`, import.meta.url), "utf8")
    .replaceAll("\r\n", "\n")
    .split(/^--- /m)
    .filter(Boolean)
    .map((part) => {
      const end = part.indexOf("\n");
      return { name: part.slice(0, end), code: part.slice(end + 1) };
    });

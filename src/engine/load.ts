import type { Language } from "./language";
import type { RunOptions } from "./machine";
import type { Trace } from "./trace";

/** Loads one engine on demand, so a browser never downloads the languages it does not run. */
export const loadEngine: Record<Language, () => Promise<(code: string, options?: RunOptions) => Trace>> = {
  typescript: async () => (await import("./typescript")).runTypeScript,
  python: async () => (await import("./python")).runPython,
  java: async () => (await import("./java")).runJava,
  go: async () => (await import("./go")).runGo,
};

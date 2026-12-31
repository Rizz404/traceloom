import type { Language } from "@/engine/language";
import { loadEngine } from "@/engine/load";
import { type VisitView, viewTrace } from "@/engine/view";

const MAX_VISITS = 1000;

export interface Program {
  code: string;
  /** TypeScript when absent. */
  language?: Language;
}

export interface Ran {
  visits: VisitView[];
  /** The program went on after the last step shown. */
  cut: boolean;
  output: string[];
  error?: { message: string; line?: number };
}

self.onmessage = async ({ data: { code, language = "typescript" } }: MessageEvent<Program>) => {
  const run = await loadEngine[language]();
  const trace = run(code);
  const visits = viewTrace(trace, MAX_VISITS + 1);
  const { output, error } = trace;
  self.postMessage({
    visits: visits.slice(0, MAX_VISITS),
    cut: trace.truncated || visits.length > MAX_VISITS,
    output,
    ...(error && { error: { message: error.message, line: error.line } }),
  } satisfies Ran);
};

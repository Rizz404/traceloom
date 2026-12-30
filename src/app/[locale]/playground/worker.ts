import { run } from "@/engine";
import { type VisitView, viewTrace } from "@/engine/visits";

const MAX_VISITS = 1000;

export interface Ran {
  visits: VisitView[];
  /** The program went on after the last step shown. */
  cut: boolean;
  output: string[];
  error?: { message: string; line?: number };
}

self.onmessage = ({ data }: MessageEvent<string>) => {
  const trace = run(data);
  const visits = viewTrace(trace, MAX_VISITS + 1);
  const { output, error } = trace;
  self.postMessage({
    visits: visits.slice(0, MAX_VISITS),
    cut: trace.truncated || visits.length > MAX_VISITS,
    output,
    ...(error && { error: { message: error.message, line: error.line } }),
  } satisfies Ran);
};

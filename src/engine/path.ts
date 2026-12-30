import type { Trace } from "./trace";

export interface Visit {
  line: number;
  /** Index of the last step of this visit, for `stateAt`. */
  step: number;
}

/** The lines a program passes through; steps in a row on one line of one call count once. */
export function linePath(trace: Trace): Visit[] {
  const path: Visit[] = [];
  let frame = -1;
  trace.steps.forEach((s, step) => {
    if (s.kind === "end") return;
    const last = path.at(-1);
    if (last?.line === s.line && frame === s.frame) last.step = step;
    else path.push({ line: s.line, step });
    frame = s.frame;
  });
  return path;
}

/** Index of the first visit where two paths differ, or -1 when they are the same. */
export function divergence(a: Pick<Visit, "line">[], b: Pick<Visit, "line">[]): number {
  const length = Math.max(a.length, b.length);
  for (let i = 0; i < length; i++) if (a[i]?.line !== b[i]?.line) return i;
  return -1;
}

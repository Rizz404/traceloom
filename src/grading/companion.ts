import { type Language, run, stateAt } from "@/engine";
import { linePath } from "@/engine/path";
import { writeValue } from "@/engine/visits";
import type { Question } from "@/content/types";
import { type Checkpoint, lookup } from ".";

const MAX_ROWS = 5;
const MAX_VARIABLES = 3;
const MAX_LENGTH = 40;

/** Moments worth tracing in a program: evenly spread lines that changed a variable. */
export function traceCheckpoints(code: string, language?: Language): Checkpoint[] {
  const trace = run(code, { language });
  if (trace.error || trace.truncated || trace.varies) return [];

  // A line that calls a function is passed twice, before and after the call, so "time 2" would confuse.
  const calling = new Set(trace.steps.filter((s) => s.kind === "call").map((s) => s.line));

  const collect = (kinds: string[]): Checkpoint[] => {
    const visits = new Map<number, number>();
    const found: Checkpoint[] = [];
    let from = 0;
    for (const { line, step } of linePath(trace)) {
      const visit = (visits.get(line) ?? 0) + 1;
      visits.set(line, visit);
      const names = trace.steps
        .slice(from, step + 1)
        .flatMap((s) => (kinds.includes(s.kind) && s.name ? [s.name] : []));
      from = step + 1;
      if (!names.length || calling.has(line)) continue;
      const state = stateAt(trace, step);
      const variables = [...new Set(names)]
        .filter((name) => {
          const value = lookup(state, trace.steps[step].scope, name);
          if (value === undefined) return false;
          const text = writeValue(value.value, state);
          return text.length <= MAX_LENGTH && !/^(function|class|func)\b/.test(text);
        })
        .slice(0, MAX_VARIABLES);
      if (variables.length) found.push({ line, visit, variables });
    }
    return found;
  };

  const changes = collect(["assign"]);
  const all = changes.length >= 2 ? changes : collect(["assign", "declare"]);
  if (all.length < 2) return [];
  const rows = Math.min(MAX_ROWS, all.length);
  return Array.from({ length: rows }, (_, i) => all[Math.round((i * (all.length - 1)) / (rows - 1))]);
}

/** Adds an unscored trace table to an output question. It must be filled in when `required`. */
export function withTrace(question: Question, required: boolean): Question {
  if (question.task.type !== "output") return question;
  const checkpoints = traceCheckpoints(question.task.code, question.task.language);
  if (!checkpoints.length) return question;
  return { ...question, task: { ...question.task, checkpoints, ...(required && { traceRequired: true }) } };
}

import type { PublicQuestion } from "@/content/public";
import type { Answer, Growth, Task } from ".";

export const growths: Growth[] = [
  "constant",
  "logarithmic",
  "linear",
  "linearithmic",
  "quadratic",
  "cubic",
  "exponential",
];

const isText = (v: unknown): v is string => typeof v === "string" && v.length <= 20_000;
const isList = (v: unknown): v is unknown[] => Array.isArray(v) && v.length <= 50;

const isRows = (v: unknown): v is string[][] => isList(v) && v.every((row) => isList(row) && row.every(isText));

/** Checks an answer that came from a browser. Returns null when its shape is wrong. */
export function parseAnswer(value: unknown): Answer | null {
  if (typeof value !== "object" || value === null) return null;
  const v = value as Record<string, unknown>;
  switch (v.type) {
    case "choice":
      if (!isList(v.picked) || !v.picked.every((p) => p === null || Number.isInteger(p))) return null;
      return { type: "choice", picked: v.picked as (number | null)[] };
    case "output":
      if (!isText(v.text) || (v.trace !== undefined && !isRows(v.trace))) return null;
      return { type: "output", text: v.text, ...(v.trace && { trace: v.trace }) };
    case "trace":
      return isRows(v.values) ? { type: "trace", values: v.values } : null;
    case "complexity": {
      const growth = growths.find((g) => g === v.growth) ?? null;
      if (!isText(v.count) || !isText(v.formula) || (v.growth !== null && !growth)) return null;
      return { type: "complexity", count: v.count, formula: v.formula, growth };
    }
    case "code":
      return isText(v.code) ? { type: "code", code: v.code } : null;
    default:
      return null;
  }
}

/** Picks an option, counted from 1, for the first part without an answer, or for the last part when all have one. */
export function pickOption(picked: (number | null)[], options: number[], number: number): (number | null)[] {
  const blank = picked.indexOf(null);
  const part = blank < 0 ? picked.length - 1 : blank;
  return number >= 1 && number <= options[part] ? picked.with(part, number - 1) : picked;
}

export const blankRows = (checkpoints: { variables: string[] }[]) => checkpoints.map((c) => c.variables.map(() => ""));

export function blankAnswer({ task, choices, starter }: PublicQuestion): Answer {
  switch (task.type) {
    case "choice":
      return { type: "choice", picked: (choices ?? []).map(() => null) };
    case "output":
      return { type: "output", text: "", ...(task.checkpoints && { trace: blankRows(task.checkpoints) }) };
    case "trace":
      return { type: "trace", values: blankRows(task.checkpoints) };
    case "complexity":
      return { type: "complexity", count: "", formula: "", growth: null };
    case "code":
      return { type: "code", code: starter ?? "" };
  }
}

/** Whether a trace table that must be filled in still has empty cells. */
export function missingTrace(task: Task | PublicQuestion["task"], answer: Answer | null): boolean {
  if (task.type !== "output" || !task.traceRequired) return false;
  const rows = answer?.type === "output" ? answer.trace : undefined;
  return (task.checkpoints ?? []).some((c, row) => c.variables.some((_, column) => !rows?.[row]?.[column]?.trim()));
}

/** Whether any field is still empty, or the code is still the starting code. */
export function hasBlank(answer: Answer, question: PublicQuestion): boolean {
  switch (answer.type) {
    case "choice":
      return answer.picked.some((p) => p === null);
    case "output":
      return !answer.text.trim();
    case "trace":
      return answer.values.some((row) => row.some((v) => !v.trim()));
    case "complexity":
      return !answer.count.trim() || !answer.formula.trim() || !answer.growth;
    case "code":
      return !answer.code.trim() || answer.code === question.starter;
  }
}

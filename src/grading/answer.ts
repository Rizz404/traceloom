import type { PublicQuestion } from "@/content/public";
import type { Answer, Growth } from ".";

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

/** Checks an answer that came from a browser. Returns null when its shape is wrong. */
export function parseAnswer(value: unknown): Answer | null {
  if (typeof value !== "object" || value === null) return null;
  const v = value as Record<string, unknown>;
  switch (v.type) {
    case "choice":
      if (!isList(v.picked) || !v.picked.every((p) => p === null || Number.isInteger(p))) return null;
      return { type: "choice", picked: v.picked as (number | null)[] };
    case "output":
      return isText(v.text) ? { type: "output", text: v.text } : null;
    case "trace":
      if (!isList(v.values) || !v.values.every((row) => isList(row) && row.every(isText))) return null;
      return { type: "trace", values: v.values as string[][] };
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

export function blankAnswer({ task, choices, starter }: PublicQuestion): Answer {
  switch (task.type) {
    case "choice":
      return { type: "choice", picked: (choices ?? []).map(() => null) };
    case "output":
      return { type: "output", text: "" };
    case "trace":
      return { type: "trace", values: task.checkpoints.map((c) => c.variables.map(() => "")) };
    case "complexity":
      return { type: "complexity", count: "", formula: "", growth: null };
    case "code":
      return { type: "code", code: starter ?? "" };
  }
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

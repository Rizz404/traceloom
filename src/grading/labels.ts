import { run, stateAt } from "@/engine";
import { writeValue } from "@/engine/visits";
import type { Answer, Part, Task } from ".";
import { parseFormula, sameNumber } from "./formula";

export const mistakeLabels = [
  "missed-output",
  "output-order",
  "last-log-vs-final-value",
  "wrong-binding",
  "loop-boundary",
  "break-continue",
  "nested-accumulator",
  "return-vs-output",
  "formula-constant",
  "formula-inconsistent",
  "growth-pattern",
  "off-by-one",
  "edge-case",
] as const;

export type MistakeLabel = (typeof mistakeLabels)[number];

/** Names a mistake only when its pattern is clear. The other labels are for the learner to pick. */
export function labelMistakes(task: Task, answer: Answer, parts: Part[]): MistakeLabel[] {
  if (parts.every((p) => p.correct)) return [];
  if (task.type === "output") return outputLabels(parts);
  if (task.type === "trace") return usesOtherBinding(task, parts) ? ["wrong-binding"] : [];
  if (task.type === "complexity" && answer.type === "complexity") return complexityLabels(task, answer, parts);
  if (task.type === "code" && parts.every((p) => p.correct || (p.hidden && !p.error))) return ["edge-case"];
  return [];
}

function outputLabels(parts: Part[]): MistakeLabel[] {
  const given = parts.map((p) => p.given);
  while (given.at(-1) === "") given.pop();
  const expected = parts.map((p) => p.expected);
  while (expected.at(-1) === "") expected.pop();
  if (!given.length) return [];

  if (given.length < expected.length) {
    let found = 0;
    for (const line of expected) if (line === given[found]) found++;
    return found === given.length ? ["missed-output"] : [];
  }
  if (given.length > expected.length) return [];
  if (given.toSorted().join("\n") === expected.toSorted().join("\n")) return ["output-order"];
  const value = (line: string | undefined) => line?.split(" ").at(-1);
  const onlyLastIsWrong = parts.findIndex((p) => !p.correct) === expected.length - 1;
  return onlyLastIsWrong && expected.length > 1 && value(given.at(-1)) === value(expected.at(-2))
    ? ["last-log-vs-final-value"]
    : [];
}

/** The learner gave the value of another variable with the same name. */
function usesOtherBinding(task: Extract<Task, { type: "trace" }>, parts: Part[]): boolean {
  const names = task.checkpoints.flatMap((c) => c.variables);
  const trace = run(task.code, { language: task.language });
  return parts.some((part, i) => {
    if (part.correct || part.step === undefined || !part.given.trim()) return false;
    const state = stateAt(trace, part.step);
    const values = state.scopes
      .flatMap((s) => s.bindings)
      .filter((b) => b.name === names[i])
      .map((b) => writeValue(b.value, state));
    return values.length > 1 && values.includes(part.given.trim());
  });
}

function complexityLabels(
  task: Extract<Task, { type: "complexity" }>,
  answer: Extract<Answer, { type: "complexity" }>,
  [, formulaPart, growthPart]: Part[],
): MistakeLabel[] {
  const labels: MistakeLabel[] = [];
  const given = parseFormula(answer.formula);
  const key = parseFormula(task.formula);
  if (given && key && !formulaPart.correct) {
    const gap = given(1) - key(1);
    if ([2, 5, 10].every((n) => sameNumber(given(n) - key(n), gap))) labels.push("formula-constant");
    if (answer.count.trim() && !sameNumber(given(task.n), Number(answer.count))) labels.push("formula-inconsistent");
  }
  if (answer.growth && !growthPart.correct) labels.push("growth-pattern");
  return labels;
}

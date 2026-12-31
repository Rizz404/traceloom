import { expect, it } from "vitest";
import { questionsIn } from "@/content";
import { contentLanguages } from "@/content/languages";
import { variantOf } from "@/content/vary";
import { type Answer, grade, type Task } from "@/grading";

function blankOf(task: Task): Answer {
  switch (task.type) {
    case "output":
      return { type: "output", text: "" };
    case "trace":
      return { type: "trace", values: [] };
    case "complexity":
      return { type: "complexity", count: "", formula: "", growth: null };
    default:
      throw new Error(`No check for a ${task.type} question`);
  }
}

const varied = contentLanguages.flatMap((language) => questionsIn(language).filter((q) => q.vary));

it("has questions with new values in every language", () => {
  expect(new Set(varied.map((q) => q.task.language ?? "typescript")).size).toBe(contentLanguages.length);
});

it.each(varied.map((q) => [q.id, q] as const))("%s stays sound with other values", (_, question) => {
  const codes = new Set<string>();
  for (let i = 0; i < 50; i++) {
    const variant = variantOf(question);
    expect(variant).toMatchObject({ id: question.id, version: question.version, prompt: question.prompt });
    expect(variant.task.type).toBe(question.task.type);
    expect(variant.task.language).toBe(question.task.language);
    expect(variant.vary).toBeUndefined();
    const { task } = variant;
    // Grading runs the code, reaches every checkpoint and checks the formula, or throws.
    const { parts } = grade(task, blankOf(task));
    expect(parts.length).toBeGreaterThan(0);
    codes.add(JSON.stringify(task));
  }
  expect(codes.size).toBeGreaterThan(10);
});

it("leaves a question without values alone", () => {
  const question = questionsIn("typescript").find((q) => !q.vary)!;
  expect(variantOf(question)).toEqual(question);
});

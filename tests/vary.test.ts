import { expect, it } from "vitest";
import { questionsIn } from "@/content";
import { contentLanguages } from "@/content/languages";
import { variantOf } from "@/content/vary";
import { grade } from "@/grading";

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
    if (task.type !== "output" && task.type !== "trace") throw new Error(`No check for a ${task.type} question`);
    // Grading runs the code and reaches every checkpoint, or throws.
    const { parts } = grade(task, task.type === "output" ? { type: "output", text: "" } : { type: "trace", values: [] });
    expect(parts.length).toBeGreaterThan(0);
    codes.add(task.code);
  }
  expect(codes.size).toBeGreaterThan(10);
});

it("leaves a question without values alone", () => {
  const question = questionsIn("typescript").find((q) => !q.vary)!;
  expect(variantOf(question)).toEqual(question);
});

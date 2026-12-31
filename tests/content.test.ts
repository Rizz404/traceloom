import { describe, expect, it } from "vitest";
import { questions, questionsOf } from "@/content";
import { lessons } from "@/content/lessons";
import { levels, phases } from "@/content/roadmap";
import { run } from "@/engine";
import { type Answer, grade } from "@/grading";
import { runInNode } from "./engine/node";
import { questionCount, withVariants } from "./variants";

describe("roadmap", () => {
  it("has the agreed phases, topics and phase 1 levels", () => {
    expect(phases.map((p) => p.topics.length)).toEqual([6, 4, 7, 7, 5, 4, 6, 3, 4, 4]);
    expect(phases[0].topics.flatMap((t) => t.levels)).toHaveLength(17);
  });
  it("has unique ids", () => {
    const ids = [...phases.flatMap((p) => p.topics.map((t) => t.id)), ...levels.map((l) => l.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });
});

it("has unique question ids that belong to a known level", () => {
  expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
  const known = new Set(levels.map((l) => l.id));
  for (const q of questions) expect(known).toContain(q.level);
});

describe.each(lessons)("lesson $level", ({ level, sections }) => {
  it("belongs to a known level with all its questions", () => {
    expect(levels.map((l) => l.id)).toContain(level);
    expect(questionsOf(level)).toHaveLength(questionCount(level));
  });
  it("is written in both languages with the same paragraphs", () => {
    expect(sections.length).toBeGreaterThanOrEqual(4);
    for (const { title, body } of sections) {
      for (const text of [title.id, title.en, body.id, body.en]) expect(text.trim()).not.toBe("");
      expect(body.id.split("\n\n")).toHaveLength(body.en.split("\n\n").length);
      for (const text of [body.id, body.en]) expect(text.split("`").length % 2).toBe(1);
    }
  });
  it("has code that runs the same in the engine and in Node", () => {
    const programs = sections.flatMap((s) => s.code ?? []);
    expect(programs.length).toBeGreaterThan(0);
    for (const code of programs) {
      const node = runInNode(code);
      expect(node.error).toBeUndefined();
      expect(run(code)).toMatchObject({ output: node.output, truncated: false });
      expect(run(code).error).toBeUndefined();
    }
  });
});

describe.each(questions.flatMap(withVariants))("$id", (question) => {
  const { task, prompt, explanation, choices, solution, starter, code } = question;

  it("is written in both languages", () => {
    const texts = [prompt, explanation, ...(choices ?? []).flatMap((c) => [c.prompt, ...c.options])];
    for (const text of texts) {
      expect(text.id.trim()).not.toBe("");
      expect(text.en.trim()).not.toBe("");
    }
  });

  it("accepts its own key", () => {
    // Grading an empty trace also proves that every checkpoint is reached.
    const key = (): Answer => {
      switch (task.type) {
        case "choice":
          return { type: "choice", picked: task.answers };
        case "output":
          return { type: "output", text: runInNode(task.code).output.join("\n") };
        case "trace": {
          const { parts } = grade(task, { type: "trace", values: [] });
          let at = 0;
          return {
            type: "trace",
            values: task.checkpoints.map((c) => c.variables.map(() => parts[at++].expected)),
          };
        }
        case "complexity":
          return { type: "complexity", count: String(count(task)), formula: task.formula, growth: task.growth };
        case "code":
          return { type: "code", code: solution ?? "" };
      }
    };
    expect(grade(task, key())).toMatchObject({ correct: true });
  });

  // Code shown with a choice question may fail on purpose, but it must be code the engine can read.
  if (code)
    it("shows code the engine can read", () => {
      expect(["syntax", "unsupported"]).not.toContain(run(code).error?.kind);
    });

  if (task.type === "choice")
    it("has an option for every answer", () => {
      expect(choices).toHaveLength(task.answers.length);
      task.answers.forEach((a, i) => expect(choices![i].options[a]).toBeDefined());
    });

  if (task.type === "code")
    it("does not pass with the starting code", () => {
      expect(grade(task, { type: "code", code: starter ?? "" }).correct).toBe(false);
    });

  if (task.type === "output" || task.type === "trace")
    it("runs the same in the engine and in Node", () => {
      expect(run(task.code).output).toEqual(runInNode(task.code).output);
    });
});

function count({ code, call, n }: { code: string; call: string; n: number }): number {
  return runInNode(`${code}\n{ const n = ${n}; ${call}; }`).output.length;
}

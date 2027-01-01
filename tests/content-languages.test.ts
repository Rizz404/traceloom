import { describe, expect, it } from "vitest";
import { questions as typescript, questionsIn, questionsOf } from "@/content";
import { contentLanguages } from "@/content/languages";
import { go } from "@/content/go";
import { java } from "@/content/java";
import { python } from "@/content/python";
import { levels } from "@/content/roadmap";
import type { LevelContent, Question } from "@/content/types";
import { type Language, run } from "@/engine";
import { packagePaths } from "@/engine/go/library";
import { type Answer, grade } from "@/grading";
import { mistakesInGo, runInGo } from "./engine/go/go";
import { runInJava } from "./engine/java/java";
import { printed, runInPython } from "./engine/python/python";
import { questionCount, withVariants } from "./variants";

type Real = { output: string; error: string | null };

interface Setup {
  /** Every level file, also when the index does not list it yet. */
  files: Record<string, Record<string, LevelContent>>;
  index: LevelContent[];
  /** Runs programs in the real language, all at once. */
  real: (programs: string[]) => Real[];
  /** A program that also makes the call of a complexity question. */
  called: (code: string, call: string, n: number) => string;
  /** A program with only the functions of a code question. */
  alone: (code: string) => string;
}

const languages: Partial<Record<Language, Setup>> = {
  python: {
    files: import.meta.glob<Record<string, LevelContent>>(["../src/content/python/*.ts", "!**/index.ts"], { eager: true }),
    index: python,
    real: runInPython,
    called: (code, call, n) => `${code}\n(lambda n: ${call})(${n})`,
    alone: (code) => code,
  },
  java: {
    files: import.meta.glob<Record<string, LevelContent>>(["../src/content/java/*.ts", "!**/index.ts"], { eager: true }),
    index: java,
    real: (programs) =>
      runInJava(programs).map(({ refused, output, thrown }) => ({ output: output.replaceAll("\r\n", "\n"), error: refused || thrown || null })),
    // The class body may use everything the program declares; only its main is replaced.
    called: (code, call, n) => `${code}\nvoid main() { int n = ${n}; ${call}; }`,
    alone: (code) => `${code}\nvoid main() {}`,
  },
  go: {
    files: import.meta.glob<Record<string, LevelContent>>(["../src/content/go/*.ts", "!**/index.ts"], { eager: true }),
    index: go,
    real: realGo,
    called: (code, call, n) => `package main\n\nimport "fmt"\n\n${code}\n\nfunc main() {\n\tn := ${n}\n\t${call}\n}`,
    alone: (code) => `package main\n\n${missingImports(code)}${code}\n\nfunc main() {}`,
  },
};

/** Code questions may use a package without importing it, which real Go does not allow. */
const missingImports = (code: string): string =>
  [...packagePaths]
    .filter(([name, path]) => new RegExp(`\\b${name}\\.[A-Z]`).test(code) && !code.includes(`"${path}"`))
    .map(([, path]) => `import "${path}"\n`)
    .join("");

/** One program that does not compile stops the whole build, so those are taken out first when that happens. */
function realGo(programs: string[]): Real[] {
  try {
    return runInGo(programs);
  } catch {
    const mistakes = mistakesInGo(programs);
    const results = runInGo(programs.filter((_, i) => !mistakes[i]));
    return mistakes.map((m) => (m ? { output: "", error: `${m.line}: ${m.message}` } : results.shift()!));
  }
}

it("offers only languages that have every level", () => {
  for (const language of contentLanguages)
    for (const { id } of levels)
      if (typescript.some((q) => q.level === id)) expect(questionsOf(id, language), `${language} ${id}`).toHaveLength(questionCount(id));
});

it.each(contentLanguages)("never asks for values on a line that calls a function of the program in %s, because it is passed twice", (language) => {
  const asked = questionsIn(language).flatMap(withVariants).flatMap(({ id, task }) => {
    if (task.type !== "trace") return [];
    const calls = run(task.code, { language }).steps.flatMap((s) => s.changes.flatMap((c) => (c.op === "call" ? [c.frame.line] : [])));
    return task.checkpoints.filter((c) => calls.includes(c.line)).map((c) => `${id} line ${c.line}`);
  });
  expect(asked).toEqual([]);
});

describe.each(Object.entries(languages))("%s", (name, { files, index, real, called, alone }) => {
  const language = name as Language;
  const found = Object.entries(files).map(([path, exports]) => [path, Object.values(exports)[0]] as const);
  const all = found.map(([, level]) => level);

  it("lists every level file, in roadmap order", () => {
    const order = levels.map((l) => l.id).filter((id) => all.some((l) => l.lesson.level === id));
    expect(index.map((l) => l.lesson.level)).toEqual(order);
  });
  if (!all.length) return;

  const programOf = ({ task }: Question) =>
    task.type === "complexity" ? called(task.code, task.call, task.n) : "code" in task ? task.code : undefined;
  const codeOf = ({ task, starter, solution }: Question) => (task.type === "code" ? [starter ?? "", solution ?? ""].map(alone) : []);
  const programs = [
    ...new Set(all.flatMap(({ lesson, questions }) => [...lesson.sections.map((s) => s.code), ...questions.flatMap(withVariants).map(programOf), ...questions.flatMap(codeOf)]).filter((p) => p !== undefined)),
  ];
  const results = real(programs);
  const really = (program: string) => results[programs.indexOf(program)];

  it("has unique question ids", () => {
    const ids = [...typescript, ...all.flatMap((l) => l.questions)].map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  describe.each(found)("%s", (path, { lesson, questions }) => {
    it("is one level with all its questions and a mix of question types", () => {
      expect(path.endsWith(`/${lesson.level}.ts`)).toBe(true);
      expect(levels.map((l) => l.id)).toContain(lesson.level);
      expect(questions).toHaveLength(questionCount(lesson.level));
      for (const q of questions) {
        expect(q.level).toBe(lesson.level);
        expect(q.id.startsWith(`${language}-${lesson.level}-`)).toBe(true);
      }
      expect(new Set(questions.map((q) => q.task.type)).size).toBeGreaterThanOrEqual(2);
    });

    it("has no characters lost to a wrong encoding", () => {
      expect(JSON.stringify([lesson, questions])).not.toContain("\uFFFD");
    });

    it("has a lesson in both languages with the same paragraphs", () => {
      expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
      for (const { title, body } of lesson.sections) {
        for (const text of [title.id, title.en, body.id, body.en]) expect(text.trim()).not.toBe("");
        expect(body.id.split("\n\n")).toHaveLength(body.en.split("\n\n").length);
        for (const text of [body.id, body.en]) expect(text.split("`").length % 2).toBe(1);
      }
    });

    it("has lesson code that runs the same in the engine and in the real language", () => {
      const codes = lesson.sections.flatMap((s) => s.code ?? []);
      expect(codes.length).toBeGreaterThan(0);
      for (const code of codes) {
        const trace = run(code, { language });
        expect(trace.error).toBeUndefined();
        expect(trace.unstable).toBeUndefined();
        expect(trace.truncated).toBe(false);
        expect(really(code)).toEqual({ output: printed(trace.output), error: null });
      }
    });

    it.each(questions.flatMap(withVariants).map((q) => [q.id, q] as const))("%s", (_, q) => {
      const { prompt, explanation, choices, solution, starter, code } = q;
      const task = { ...q.task, language };
      for (const text of [prompt, explanation, ...(choices ?? []).flatMap((c) => [c.prompt, ...c.options])])
        for (const words of [text.id, text.en]) expect(words.trim()).not.toBe("");
      // Code shown with a choice question may fail on purpose, but it must be code the engine can read.
      if (code) expect(["syntax", "unsupported"]).not.toContain(run(code, { language }).error?.kind);

      const program = programOf(q);
      if (program !== undefined) expect(really(program).error).toBeNull();
      for (const own of codeOf(q)) expect(really(own).error).toBeNull();
      if (task.type === "output" || task.type === "trace")
        expect(printed(run(task.code, { language }).output)).toBe(really(task.code).output);

      const key = (): Answer => {
        switch (task.type) {
          case "choice":
            expect(choices).toHaveLength(task.answers.length);
            task.answers.forEach((a, i) => expect(choices![i].options[a]).toBeDefined());
            return { type: "choice", picked: task.answers };
          case "output":
            return { type: "output", text: really(task.code).output };
          case "trace": {
            const { parts } = grade(task, { type: "trace", values: [] });
            let at = 0;
            return { type: "trace", values: task.checkpoints.map((c) => c.variables.map(() => parts[at++].expected)) };
          }
          case "complexity":
            return { type: "complexity", count: String(really(program!).output.split("\n").length - 1), formula: task.formula, growth: task.growth };
          case "code":
            expect(grade(task, { type: "code", code: starter ?? "" }).correct).toBe(false);
            return { type: "code", code: solution ?? "" };
        }
      };
      expect(grade(task, key())).toMatchObject({ correct: true });
    });
  });
});

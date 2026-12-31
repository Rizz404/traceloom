import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeAll, beforeEach, expect, it } from "vitest";
import { questions as curated } from "@/content";
import { levels } from "@/content/roadmap";
import type { Question } from "@/content/types";
import * as schema from "@/db/schema";
import { type Answer, grade } from "@/grading";
import { withTrace } from "@/grading/companion";
import { loadRound, saveDraft, startRound, submitRound } from "@/rounds";
import { exportBackup, importBackup, parseBackup } from "@/rounds/backup";
import { filterHistory, parseHistoryFilter } from "@/rounds/filter";
import { toMarkdown } from "@/rounds/markdown";
import { placementQuestions, suggestStart } from "@/rounds/placement";
import { historyOf, progressOf } from "@/rounds/progress";
import { relabel, retriesOf, retryQuestion } from "@/rounds/retry";

const db = drizzle({ schema });
const text = { id: "", en: "" };
const code = "let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}\nconsole.log(total);";
const questions = [1, 2, 3].map(
  (n): Question => ({ id: `q${n}`, version: 1, level: "looping-2", prompt: text, explanation: text, task: { type: "output", code } }),
);
const output = (value: string, trace?: string[][]): Answer => ({ type: "output", text: value, ...(trace && { trace }) });
const gradeAll = (items: Parameters<typeof retryQuestion>[3] extends (i: infer I) => unknown ? I : never) =>
  items.map(({ task, answer }) => grade(task, answer));

beforeAll(() => migrate(db, { migrationsFolder: "drizzle" }));
beforeEach(async () => {
  await db.delete(schema.user);
  await db.insert(schema.user).values(["a", "b"].map((id) => ({ id, name: id, email: `${id}@example.com` })));
});

async function submitted() {
  const id = await startRound(db, "a", { mode: "continue", level: "looping-2", questions });
  await saveDraft(db, "a", { roundId: id, position: 0, revision: 0, answer: output("6") });
  await submitRound(db, "a", id);
  return id;
}

it("builds a trace table the program itself can fill in, for every curated output question", () => {
  const outputs = curated.filter((q) => q.task.type === "output");
  const tables = outputs.map((q) => withTrace(q, true).task).filter((t) => t.type === "output" && t.checkpoints);
  expect(tables.length).toBeGreaterThan(outputs.length / 2);
  for (const task of tables) {
    if (task.type !== "output") continue;
    const guess = task.checkpoints!.map((c) => c.variables.map(() => "?"));
    const expected = grade(task, output("", guess)).trace!.map((p) => p.expected);
    const filled = task.checkpoints!.map((c) => c.variables.map(() => expected.shift()!));
    expect(grade(task, output("", filled)).trace!.every((p) => p.correct)).toBe(true);
  }
});

it("keeps the trace table out of the score", () => {
  const { task } = withTrace(questions[0], true);
  const rows = task.type === "output" ? task.checkpoints! : [];
  expect(rows).toContainEqual({ line: 3, visit: 3, variables: ["total"] });
  const wrong = grade(task, output("6", rows.map(() => ["99"])));
  expect(wrong.correct).toBe(true);
  expect(wrong.trace!.some((p) => !p.correct)).toBe(true);
});

it("refuses to submit a required trace table with empty cells", async () => {
  const required = questions.map((q, i) => withTrace(q, i === 0));
  const id = await startRound(db, "a", { mode: "continue", level: "looping-2", questions: required });
  await expect(submitRound(db, "a", id)).rejects.toThrow("trace-missing");
  const { task } = required[0];
  const rows = task.type === "output" ? task.checkpoints!.map((c) => c.variables.map(() => "1")) : [];
  await saveDraft(db, "a", { roundId: id, position: 0, revision: 0, answer: output("6", rows) });
  expect((await submitRound(db, "a", id)).score).toBe(1);
});

it("stores a retry once and leaves the round and the level alone", async () => {
  const roundId = await submitted();
  const before = [await loadRound(db, "a", roundId), await progressOf(db, "a")];
  const retry = { id: "r1", roundId, position: 1, answer: output("6") };
  await retryQuestion(db, "a", retry, gradeAll);
  await retryQuestion(db, "a", retry, gradeAll);
  const retries = await retriesOf(db, "a", roundId, 1);
  expect(retries.map((r) => r.result.correct)).toEqual([true]);
  expect([await loadRound(db, "a", roundId), await progressOf(db, "a")]).toEqual(before);
  expect(await retriesOf(db, "b", roundId, 1)).toEqual([]);
  await expect(retryQuestion(db, "b", { ...retry, id: "r2" }, gradeAll)).rejects.toThrow("not-found");
});

it("refuses a retry of a round that is still open", async () => {
  const roundId = await startRound(db, "a", { mode: "continue", level: "looping-2", questions });
  await expect(retryQuestion(db, "a", { id: "r", roundId, position: 0, answer: output("6") }, gradeAll)).rejects.toThrow("not-found");
});

it("lets only the owner change labels", async () => {
  const roundId = await submitted();
  await relabel(db, "a", roundId, 1, ["off-by-one"]);
  const labels = async () => (await loadRound(db, "a", roundId))?.questions[1].result?.labels;
  expect(await labels()).toEqual(["off-by-one"]);
  await expect(relabel(db, "b", roundId, 1, [])).rejects.toThrow("not-found");
  await relabel(db, "a", roundId, 1, []);
  expect(await labels()).toBeUndefined();
});

it("keeps retries in a backup, and leaves answers out of the Markdown summary", async () => {
  const roundId = await submitted();
  await retryQuestion(db, "a", { id: "r1", roundId, position: 1, answer: output("6") }, gradeAll);
  await startRound(db, "a", { mode: "continue", level: "looping-1", questions });
  const backup = parseBackup(JSON.stringify(await exportBackup(db, "a")));
  expect(await importBackup(db, "b", backup)).toBe(true);
  expect(await exportBackup(db, "b")).toEqual(await exportBackup(db, "a"));

  const markdown = toMarkdown(backup, "en", (key, values) => [key, ...Object.values(values ?? {})].join(" "));
  expect(markdown).toContain("markdown.total 1 1 3");
  expect(markdown).toContain("(1/3)");
  expect(markdown).not.toContain("console.log");
});

it("filters the history", async () => {
  await submitted();
  const all = await historyOf(db, "a");
  const count = (query: Record<string, string>) => filterHistory(all, parseHistoryFilter((name) => query[name])).length;
  expect(count({})).toBe(3);
  expect(count({ mode: "nonsense" })).toBe(3);
  expect(count({ mode: "random" })).toBe(0);
  expect(count({ phase: "1", topic: "looping", type: "output", result: "wrong" })).toBe(2);
  expect(count({ phase: "2" })).toBe(0);
  expect(count({ text: "TOTAL +=" })).toBe(3);
  expect(count({ to: "2020-01-01" })).toBe(0);
  expect(count({ from: "2020-01-01" })).toBe(3);
});

it("suggests a real level from the placement test", () => {
  const known = new Set(levels.map((l) => l.id));
  for (let i = 0; i <= placementQuestions().length; i++)
    expect(known).toContain(suggestStart(placementQuestions().map((_, k) => k !== i)));
  expect(suggestStart([])).toBe("variables-1");
  expect(suggestStart(placementQuestions().map(({ topic }) => topic !== "looping"))).toBe("looping-1");
  expect(suggestStart(placementQuestions().map(() => true))).toBe("queue-1");
});

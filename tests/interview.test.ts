import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeAll, expect, it } from "vitest";
import { questions } from "@/content";
import { leetcode } from "@/content/leetcode";
import { phases } from "@/content/roadmap";
import * as schema from "@/db/schema";
import { loadRound, saveDraft, saveNotes, startRound, submitRound } from "@/rounds";
import { exportBackup, importBackup, parseBackup, summarize } from "@/rounds/backup";
import { reviewOf } from "@/rounds/backlog";
import { historyOf, progressOf } from "@/rounds/progress";

const db = drizzle({ schema });
const question = questions.find((q) => q.task.type === "code")!;
const start = { mode: "interview" as const, level: null, questions: [question], minutes: 25 };
const notes = { clarify: "empty input?", approach: "scan", edgeCases: "", complexity: "O(n)" };

beforeAll(async () => {
  await migrate(db, { migrationsFolder: "drizzle" });
  await db.insert(schema.user).values(["a", "b", "c"].map((id) => ({ id, name: id, email: `${id}@example.com` })));
});

it("runs an interview with one question and leaves levels alone", async () => {
  await expect(startRound(db, "a", { ...start, questions: questions.slice(0, 3) })).rejects.toThrow("1 different");
  const id = await startRound(db, "a", start);
  await saveNotes(db, "a", id, notes);
  await expect(saveNotes(db, "b", id, notes)).rejects.toThrow("not-found");
  await saveDraft(db, "a", { roundId: id, position: 0, revision: 0, answer: { type: "code", code: question.solution! } });
  expect((await submitRound(db, "a", id)).score).toBe(1);
  await expect(saveNotes(db, "a", id, notes)).rejects.toThrow("already-submitted");
  expect((await loadRound(db, "a", id))?.round).toMatchObject({ notes, minutes: 25 });
  expect((await progressOf(db, "a")).size).toBe(0);
  expect((await historyOf(db, "a")).map((h) => h.mode)).toEqual(["interview"]);
});

it("keeps interviews and solved LeetCode problems in a backup", async () => {
  await db.insert(schema.leetcodeDone).values({ userId: "a", slug: leetcode[0].slug });
  await startRound(db, "a", start);
  const backup = await exportBackup(db, "a");
  const read = parseBackup(JSON.stringify(backup));
  expect(summarize(read)).toMatchObject({ rounds: 1, questions: 1, open: 1 });
  expect(await importBackup(db, "c", read)).toBe(true);
  expect(await exportBackup(db, "c")).toEqual(backup);
  const tooHigh = { ...backup, rounds: backup.rounds.map((r) => (r.submittedAt ? { ...r, score: 3 } : r)) };
  expect(() => parseBackup(JSON.stringify(tooHigh))).toThrow("score");
});

it("does not count an interview as a perfect round", () => {
  const createdAt = new Date("2026-03-01T03:00:00Z");
  const played = [1, 2, 3].map((day) => ({
    roundId: `r${day}`,
    submittedAt: new Date(createdAt.getTime() + day * 86_400_000),
    question: { level: "array-1" },
    result: { correct: true, parts: [] },
  }));
  expect(reviewOf({ topic: "array", createdAt }, played).ready).toBe(false);
});

it("links each LeetCode problem once, to a real topic", () => {
  const topics = new Set(phases.flatMap((p) => p.topics.map((t) => t.id)));
  for (const { topic } of leetcode) expect(topics).toContain(topic);
  expect(new Set(leetcode.map((p) => p.slug)).size).toBe(leetcode.length);
});

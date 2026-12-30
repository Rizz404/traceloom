import { and, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeAll, beforeEach, expect, it } from "vitest";
import type { Question } from "@/content/types";
import * as schema from "@/db/schema";
import type { Answer } from "@/grading";
import { decideLevel, loadRound, openRoundId, saveDraft, startRound, submitRound } from "@/rounds";
import { historyOf, nextLevel } from "@/rounds/progress";

const db = drizzle({ schema });
const text = { id: "", en: "" };
const questions = [1, 2, 3].map(
  (n): Question => ({
    id: `q${n}`,
    version: 1,
    level: "looping-2",
    prompt: text,
    explanation: text,
    task: { type: "output", code: `console.log(${n});` },
  }),
);
const start = { mode: "continue" as const, level: "looping-2", questions };
const output = (value: string | number): Answer => ({ type: "output", text: String(value) });
const status = async (user = "a") =>
  (
    await db
      .select()
      .from(schema.levelProgress)
      .where(and(eq(schema.levelProgress.userId, user), eq(schema.levelProgress.level, "looping-2")))
  )[0]?.status;

async function answer(roundId: string, values: (string | number)[]) {
  for (const [position, value] of values.entries())
    await saveDraft(db, "a", { roundId, position, revision: 0, answer: output(value) });
}

beforeAll(() => migrate(db, { migrationsFolder: "drizzle" }));
beforeEach(async () => {
  await db.delete(schema.user);
  await db.insert(schema.user).values(["a", "b"].map((id) => ({ id, name: id, email: `${id}@example.com` })));
});

it("passes the level with 3/3 and grades only once", async () => {
  const id = await startRound(db, "a", start);
  expect(await status()).toBe("AKTIF");
  await answer(id, [1, 2, 3]);
  const [first, second] = await Promise.all([submitRound(db, "a", id), submitRound(db, "a", id)]);
  expect(first.score).toBe(3);
  expect(second).toEqual(first);
  expect(await status()).toBe("LULUS");
  await expect(
    saveDraft(db, "a", { roundId: id, position: 0, revision: 1, answer: output(9) }),
  ).rejects.toThrow("already-submitted");
});

it("keeps a 2/3 score when the learner moves on", async () => {
  const id = await startRound(db, "a", start);
  await answer(id, [1, 2]);
  expect((await submitRound(db, "a", id)).score).toBe(2);
  expect(await status()).toBe("AKTIF");
  await decideLevel(db, "a", "looping-2", "DILANJUTKAN");
  expect(await status()).toBe("DILANJUTKAN");
  expect((await submitRound(db, "a", id)).score).toBe(2);
});

it("keeps a passed level passed", async () => {
  const id = await startRound(db, "a", start);
  await answer(id, [1, 2, 3]);
  await submitRound(db, "a", id);
  await submitRound(db, "a", await startRound(db, "a", start));
  await decideLevel(db, "a", "looping-2", "DITUNDA");
  expect(await status()).toBe("LULUS");
});

it("never changes a level from a random round, and keeps both drafts", async () => {
  const main = await startRound(db, "a", start);
  await answer(main, [7]);
  const random = await startRound(db, "a", { ...start, mode: "random", level: null });
  await answer(random, [1, 2, 3]);
  expect((await submitRound(db, "a", random)).score).toBe(3);
  expect(await status()).toBe("AKTIF");
  expect(await startRound(db, "a", start)).toBe(main);
  const [draft] = await db.select().from(schema.roundQuestion).where(eq(schema.roundQuestion.roundId, main));
  expect(draft.answer).toEqual(output(7));
});

it("refuses an outdated draft and returns the newer one", async () => {
  const roundId = await startRound(db, "a", start);
  const draft = { roundId, position: 0, revision: 0 };
  expect(await saveDraft(db, "a", { ...draft, answer: output("laptop") })).toEqual({ saved: true, revision: 1 });
  expect(await saveDraft(db, "a", { ...draft, answer: output("phone") })).toEqual({
    saved: false,
    revision: 1,
    answer: output("laptop"),
  });
});

it("lists submitted questions in the history of their owner only", async () => {
  const id = await startRound(db, "a", { ...start, mode: "random", level: null });
  expect(await openRoundId(db, "a", "random")).toBe(id);
  expect(await historyOf(db, "a")).toEqual([]);
  await submitRound(db, "a", id);
  expect(await openRoundId(db, "a", "random")).toBeUndefined();
  expect((await historyOf(db, "a")).map((h) => [h.mode, h.position])).toEqual([["random", 0], ["random", 1], ["random", 2]]);
  expect(await historyOf(db, "b")).toEqual([]);
});

it("keeps one open round for each level", async () => {
  const first = await startRound(db, "a", start);
  const other = await startRound(db, "a", { ...start, level: "looping-1" });
  expect(other).not.toBe(first);
  expect(await startRound(db, "a", start)).toBe(first);
  expect(await startRound(db, "a", { ...start, level: "looping-1" })).toBe(other);
});

it("continues with the active level, then the first new one that has questions", () => {
  const all = () => true;
  expect(nextLevel(new Map(), all)).toBe("variables-1");
  expect(nextLevel(new Map([["looping-2", { status: "AKTIF" }]]), all)).toBe("looping-2");
  expect(nextLevel(new Map([["variables-1", { status: "SKIP" }]]), all)).toBe("variables-2");
  expect(nextLevel(new Map(), (id) => id === "looping-3")).toBe("looping-3");
  expect(nextLevel(new Map(), () => false)).toBeUndefined();
});

it("hides rounds from other users", async () => {
  const roundId = await startRound(db, "a", start);
  await expect(submitRound(db, "b", roundId)).rejects.toThrow("not-found");
  await expect(
    saveDraft(db, "b", { roundId, position: 0, revision: 0, answer: output(1) }),
  ).rejects.toThrow("not-found");
  expect(await status("b")).toBeUndefined();
  expect(await loadRound(db, "b", roundId)).toBeNull();
  expect((await loadRound(db, "a", roundId))?.questions.map((q) => q.position)).toEqual([0, 1, 2]);
});

it("refuses an answer of another type", async () => {
  const roundId = await startRound(db, "a", start);
  await expect(
    saveDraft(db, "a", { roundId, position: 0, revision: 0, answer: { type: "code", code: "" } }),
  ).rejects.toThrow("wrong-answer-type");
});

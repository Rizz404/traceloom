import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { expect, it } from "vitest";
import { questions, questionsOf } from "@/content";
import { toPublic } from "@/content/public";
import * as schema from "@/db/schema";
import { startRound, submitRound } from "@/rounds";
import { pickQuestions, playedRounds } from "@/rounds/pick";
import { randomPool } from "@/rounds/random";

it("gives two fresh rounds, then marks repeats", async () => {
  const db = drizzle({ schema });
  await migrate(db, { migrationsFolder: "drizzle" });
  await db.insert(schema.user).values(["a", "b"].map((id) => ({ id, name: id, email: `${id}@example.com` })));
  const pool = () => randomPool(questionsOf("looping-2").slice(0, 6), { scope: "free" }, () => undefined);
  const play = async () => {
    const picked = pickQuestions(pool(), await playedRounds(db, "a"))!;
    const start = { mode: "continue" as const, level: "looping-2", ...picked };
    await submitRound(db, "a", await startRound(db, "a", start));
    return { ids: picked.questions.map((q) => q.id), repeated: picked.repeated };
  };
  const rounds = [await play(), await play(), await play()];
  expect(rounds.map((r) => r.repeated)).toEqual([false, false, true]);
  expect(new Set([...rounds[0].ids, ...rounds[1].ids]).size).toBe(6);
  const keys = rounds.map((r) => r.ids.toSorted().join());
  expect(new Set(keys).size).toBe(3);
  expect((await playedRounds(db, "a")).map((ids) => ids.toSorted().join()).sort()).toEqual(keys.sort());
  expect(await playedRounds(db, "b")).toEqual([]);
});

const fifteen = Array.from({ length: 15 }, (_, i) => ({ ...questions[0], id: `q${i}` }));

it("plays all 455 combinations of 15 questions before one comes back", () => {
  const played: string[][] = [];
  for (let i = 0; i < 455; i++)
    played.push(pickQuestions(randomPool(fifteen, { scope: "free" }, () => undefined), played)!.questions.map((q) => q.id));
  expect(new Set(played.slice(0, 5).flat()).size).toBe(15);
  expect(new Set(played.map((ids) => ids.toSorted().join())).size).toBe(455);
  expect(pickQuestions(fifteen, played)).toMatchObject({ repeated: true });
});

it("follows the order of the pool, so preferred topics stay ahead", () => {
  expect(pickQuestions(fifteen, [])!.questions.map((q) => q.id)).toEqual(["q0", "q1", "q2"]);
  expect(pickQuestions(fifteen, [["q0", "x", "y"]])!.questions.map((q) => q.id)).toEqual(["q1", "q2", "q3"]);
});

it("has no round for a pool that is too small", () => {
  expect(pickQuestions(questions.slice(0, 2), [])).toBeNull();
});

it.each(questions)("$id hides its key before submission", (question) => {
  const sent = toPublic(question);
  const text = JSON.stringify(sent);
  for (const secret of ["explanation", "solution", "answers", "formula", "growth"])
    expect(text).not.toContain(`"${secret}":`);
  expect(text).not.toContain(question.id);
  if (question.task.type !== "code" || sent.task.type !== "code") return;
  const hidden = question.task.tests.filter((t) => t.hidden);
  expect(sent.task.hiddenTests).toBe(hidden.length);
  for (const { call } of hidden) expect(text).not.toContain(call);
});

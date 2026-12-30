import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { expect, it } from "vitest";
import { questions, questionsOf } from "@/content";
import { toPublic } from "@/content/public";
import * as schema from "@/db/schema";
import { startRound, submitRound } from "@/rounds";
import { pickQuestions, timesSeen } from "@/rounds/pick";

it("gives two fresh rounds, then marks repeats", async () => {
  const db = drizzle({ schema });
  await migrate(db, { migrationsFolder: "drizzle" });
  await db.insert(schema.user).values(["a", "b"].map((id) => ({ id, name: id, email: `${id}@example.com` })));
  const pool = questionsOf("looping-2");
  const play = async () => {
    const picked = pickQuestions(pool, await timesSeen(db, "a"))!;
    const start = { mode: "continue" as const, level: "looping-2", ...picked };
    await submitRound(db, "a", await startRound(db, "a", start));
    return { ids: picked.questions.map((q) => q.id), repeated: picked.repeated };
  };
  const rounds = [await play(), await play(), await play()];
  expect(rounds.map((r) => r.repeated)).toEqual([false, false, true]);
  expect(new Set([...rounds[0].ids, ...rounds[1].ids]).size).toBe(6);
  expect(rounds[2].ids).toEqual(rounds[0].ids);
  expect((await timesSeen(db, "b")).size).toBe(0);
});

it("has no round for a pool that is too small", () => {
  expect(pickQuestions(questions.slice(0, 2), new Map())).toBeNull();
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

import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeAll, expect, it } from "vitest";
import { questionsOf } from "@/content";
import * as schema from "@/db/schema";
import { saveDraft, startRound, submitRound } from "@/rounds";
import { type Backup, exportBackup, importBackup, parseBackup, resetProgress, summarize } from "@/rounds/backup";
import { putInBacklog } from "@/rounds/backlog";
import { progressOf } from "@/rounds/progress";

const db = drizzle({ schema });
const questions = questionsOf("looping-2").slice(0, 3);
const old: Backup = {
  format: "traceloom",
  version: 1,
  levels: [{ level: "looping-2", status: "DITUNDA" }],
  backlog: [],
  rounds: [
    { mode: "continue", level: "looping-2", repeated: false, imported: true, score: 0, submittedAt: "2026-01-01T00:00:00.000Z", questions: [] },
    { mode: "continue", level: "looping-2", repeated: false, imported: true, score: 2, submittedAt: "2026-01-01T00:01:00.000Z", questions: [] },
  ],
};

beforeAll(async () => {
  await migrate(db, { migrationsFolder: "drizzle" });
  await db
    .insert(schema.user)
    .values(["a", "b", "c", "d", "e", "f", "g"].map((id) => ({ id, name: id, email: `${id}@example.com` })));
});

it("restores a complete copy into an empty account", async () => {
  await submitRound(db, "a", await startRound(db, "a", { mode: "continue", level: "looping-2", questions }));
  const open = await startRound(db, "a", { mode: "random", level: null, questions });
  await saveDraft(db, "a", { roundId: open, position: 0, revision: 0, answer: { type: "output", text: "3" } });
  await putInBacklog(db, "a", "looping", "high");
  const backup = await exportBackup(db, "a");
  const read = parseBackup(JSON.stringify(backup));
  expect(summarize(read)).toEqual({ levels: 1, rounds: 1, questions: 3, open: 1, backlog: 1 });
  expect(await importBackup(db, "b", read)).toBe(true);
  expect(await exportBackup(db, "b")).toEqual(backup);
});

it("keeps the language of a question", async () => {
  await startRound(db, "g", {
    mode: "random",
    level: null,
    questions: questions.map((q) => ({ ...q, task: { type: "output", language: "python", code: "print(1)" } })),
  });
  const read = parseBackup(JSON.stringify(await exportBackup(db, "g")));
  expect(read.rounds[0].questions[0].question.task).toEqual({ type: "output", language: "python", code: "print(1)" });
});

it("keeps old scores in order, without questions", async () => {
  expect(await importBackup(db, "c", parseBackup(JSON.stringify(old)))).toBe(true);
  const history = (await progressOf(db, "c")).get("looping-2");
  expect(history).toMatchObject({ status: "DITUNDA", rounds: [{ score: 0, imported: true }, { score: 2 }] });
});

it("never touches an account that has progress", async () => {
  await startRound(db, "d", { mode: "random", level: null, questions });
  const before = await exportBackup(db, "d");
  expect(await importBackup(db, "d", old)).toBe(false);
  expect(await exportBackup(db, "d")).toEqual(before);
});

it("resets one account's progress, so a backup can be imported again", async () => {
  for (const id of ["e", "f"]) {
    await submitRound(db, id, await startRound(db, id, { mode: "continue", level: "looping-2", questions }));
    await putInBacklog(db, id, "looping", "high");
    await db.insert(schema.leetcodeDone).values({ userId: id, slug: "two-sum" });
  }
  const before = await exportBackup(db, "f");
  await resetProgress(db, "e");
  expect(await exportBackup(db, "e")).toMatchObject({ levels: [], rounds: [], backlog: [] });
  expect(await db.select().from(schema.leetcodeDone)).toMatchObject([{ userId: "f" }]);
  expect(await exportBackup(db, "f")).toEqual(before);
  expect(await db.$count(schema.user)).toBe(7);
  expect(await importBackup(db, "e", before)).toBe(true);
  expect(await exportBackup(db, "e")).toEqual(before);
});

it.each([
  ["text that is not JSON", "{"],
  ["another format", JSON.stringify({ ...old, format: "other" })],
  ["an unknown level", JSON.stringify({ ...old, levels: [{ level: "nope-1", status: "LULUS" }] })],
  ["a level that appears twice", JSON.stringify({ ...old, levels: [...old.levels, ...old.levels] })],
  ["an impossible score", JSON.stringify({ ...old, rounds: [{ ...old.rounds[0], score: 4 }] })],
  ["a round without questions", JSON.stringify({ ...old, rounds: [{ ...old.rounds[0], imported: false }] })],
])("refuses %s", (_, json) => expect(() => parseBackup(json)).toThrow());

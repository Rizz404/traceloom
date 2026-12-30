import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeAll, expect, it } from "vitest";
import { questionsOf } from "@/content";
import * as schema from "@/db/schema";
import { startRound } from "@/rounds";
import { closeReport, isAdmin, reportQuestion, reportsOf } from "@/rounds/report";

const db = drizzle({ schema });
const questions = questionsOf("looping-2").slice(0, 3);

beforeAll(async () => {
  await migrate(db, { migrationsFolder: "drizzle" });
  await db.insert(schema.user).values(["a", "b"].map((id) => ({ id, name: id, email: `${id}@example.com` })));
  await db.insert(schema.account).values([
    { id: "1", accountId: "100", providerId: "github", userId: "a" },
    { id: "2", accountId: "200", providerId: "github", userId: "b" },
  ]);
});

it("keeps one report per learner and question, and opens it again when it is sent again", async () => {
  const roundId = await startRound(db, "a", { mode: "continue", level: "looping-2", questions });
  const report = { roundId, position: 1, reason: "key" as const, message: "wrong" };
  await reportQuestion(db, "a", report);
  const [first] = await reportsOf(db);
  expect(first).toMatchObject({ questionId: questions[1].id, reason: "key", closed: false });
  expect(first).not.toHaveProperty("userId");
  await closeReport(db, first.id, true);
  await reportQuestion(db, "a", { ...report, message: "still wrong" });
  expect(await reportsOf(db)).toMatchObject([{ message: "still wrong", closed: false }]);
  await expect(reportQuestion(db, "b", report)).rejects.toThrow("not-found");
});

it("knows the owner only by the configured GitHub id", async () => {
  expect(await isAdmin(db, "a", "100")).toBe(true);
  expect(await isAdmin(db, "b", "100")).toBe(false);
  expect(await isAdmin(db, "a", "")).toBe(false);
});

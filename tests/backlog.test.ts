import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { expect, it } from "vitest";
import * as schema from "@/db/schema";
import type { MistakeLabel } from "@/grading/labels";
import { backlogOf, type Played, putInBacklog, removeFromBacklog, reviewOf, suggestTopics } from "@/rounds/backlog";

const start = new Date("2026-03-01T03:00:00Z");
const after = (days: number) => new Date(start.getTime() + days * 86_400_000);
let serial = 0;

/** One round of three questions from the same level. */
function round(days: number, correct: boolean, labels?: MistakeLabel[], level = "looping-2"): Played[] {
  const roundId = `r${serial++}`;
  return [0, 1, 2].map((i) => ({
    roundId,
    submittedAt: after(days),
    question: { level },
    result: { correct: correct || i > 0, parts: [], ...(i === 0 && labels && { labels }) },
  }));
}
const item = { topic: "looping", createdAt: start };
const dueIn = (history: Played[]) => (reviewOf(item, history).due.getTime() - start.getTime()) / 86_400_000;

it("suggests a topic when a label comes back within five rounds", () => {
  const twice = [...round(1, false, ["missed-output"]), ...round(2, false, ["missed-output"])];
  expect(suggestTopics(twice, [])).toEqual([{ topic: "looping", label: "missed-output" }]);
  expect(suggestTopics(twice, [{ topic: "looping" }])).toEqual([]);
  const later = [3, 4, 5, 6].flatMap((d) => round(d, true));
  expect(suggestTopics([...twice, ...later], [])).toEqual([]);
  expect(suggestTopics([...round(1, false, ["missed-output"]), ...round(2, false, ["output-order"])], [])).toEqual([]);
});

it("spaces reviews by 1, 3, 7 and 14 days, and starts over after a mistake", () => {
  expect(dueIn([])).toBe(1);
  expect(dueIn(round(1, true))).toBe(4);
  expect(dueIn([...round(1, true), ...round(4, true)])).toBe(11);
  expect(dueIn([...round(1, true), ...round(4, true), ...round(11, true), ...round(25, true)])).toBe(39);
  expect(dueIn([...round(1, true), ...round(4, false)])).toBe(5);
  expect(dueIn(round(0.5, true))).toBe(1);
  expect(dueIn(round(1, true, undefined, "function-1"))).toBe(1);
});

it("suggests removal only after perfect rounds on two days", () => {
  const ready = (history: Played[]) => reviewOf(item, history).ready;
  expect(ready([...round(1, true), ...round(1.1, true)])).toBe(false);
  expect(ready([...round(1, true), ...round(2, true)])).toBe(true);
  expect(ready([...round(-2, true), ...round(-1, true)])).toBe(false);
});

it("changes only the backlog of the learner, and keeps the start date", async () => {
  const db = drizzle({ schema });
  await migrate(db, { migrationsFolder: "drizzle" });
  await db.insert(schema.user).values(["a", "b"].map((id) => ({ id, name: id, email: `${id}@example.com` })));
  await putInBacklog(db, "a", "looping", "medium");
  await putInBacklog(db, "b", "looping", "low");
  const [before] = await backlogOf(db, "a");
  await putInBacklog(db, "a", "looping", "high");
  expect(await backlogOf(db, "a")).toEqual([{ ...before, priority: "high" }]);
  await removeFromBacklog(db, "a", "looping");
  expect(await backlogOf(db, "a")).toEqual([]);
  expect(await backlogOf(db, "b")).toHaveLength(1);
});

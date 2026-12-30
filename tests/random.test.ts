import { expect, it } from "vitest";
import { questions } from "@/content";
import { phases } from "@/content/roadmap";
import type { LevelStatus } from "@/rounds/progress";
import { parseFilter, randomPool } from "@/rounds/random";

const levelsOf = (pool: { level: string }[]) => [...new Set(pool.map((q) => q.level))].sort();
const only = (status: LevelStatus) => (level: string) => (level === "looping-2" ? status : undefined);

it.each(["LULUS", "DILANJUTKAN", "DITUNDA", "AKTIF"] as const)("uses a level that is %s", (status) => {
  expect(levelsOf(randomPool(questions, { scope: "progress" }, only(status)))).toEqual(["looping-2"]);
});

it.each(["BELUM", "SKIP"] as const)("never uses a level that is %s", (status) => {
  expect(randomPool(questions, { scope: "progress" }, only(status))).toEqual([]);
});

it("uses every level in free mode, but respects the filter", () => {
  const none = () => undefined;
  expect(randomPool(questions, { scope: "free" }, none)).toHaveLength(questions.length);
  const phase2 = phases[1].topics.flatMap((topic) => topic.levels.map((l) => l.id));
  expect(levelsOf(randomPool(questions, { scope: "free", phase: 2 }, none))).toEqual(phase2.sort());
  const code = randomPool(questions, { scope: "free", type: "code" }, none);
  expect(code.length).toBeGreaterThan(0);
  expect(code.every((q) => q.task.type === "code")).toBe(true);
});

it("ignores filter values it does not know", () => {
  const form = new Map([["scope", "all"], ["phase", "99"], ["type", "constructor"]]);
  expect(parseFilter((name) => form.get(name))).toEqual({ scope: "progress", phase: undefined, type: undefined });
});

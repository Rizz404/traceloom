import { expect, it } from "vitest";
import { demoCode, demoGuesses } from "@/app/[locale]/demo-program";
import { run } from "@/engine";
import { divergence, linePath } from "@/engine/path";

const lines = (code: string) => linePath(run(code)).map((v) => v.line);

it("follows the lines of the demo program", () => {
  expect(lines(demoCode)).toEqual([1, 2, 3, 4, 5, 2, 3, 4, 5, 2, 3, 2, 3, 4, 5, 2, 7]);
});

it("finds where each demo guess leaves the program", () => {
  const program = linePath(run(demoCode));
  const parts = Object.values(demoGuesses).map((code) => divergence(linePath(run(code)), program));
  expect(parts).toEqual([11, -1, 11]);
});

it("counts a path that stops early as different", () => {
  expect(divergence([{ line: 1 }], [{ line: 1 }, { line: 2 }])).toBe(1);
});

it("keeps calls on the same line apart", () => {
  expect(lines("const f = (n) => (n ? f(n - 1) : 0); f(2);").length).toBeGreaterThan(1);
});

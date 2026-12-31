import { expect, it } from "vitest";
import { type Language, run } from "@/engine";
import { linePath } from "@/engine/path";
import { traceCheckpoints } from "@/grading/companion";

const pathOf = (language: Language, code: string) => linePath(run(code, { language })).map((v) => v.line);

it.each<[Language, string, number[]]>([
  ["typescript", "const s = new Set();\nfor (let i = 0; i < 3; i++) {\n  s.add(7);\n}", [1, 2, 3, 2, 3, 2, 3, 2]],
  ["python", "s = set()\nfor i in range(3):\n    s.add(7)", [1, 2, 3, 2, 3, 2, 3]],
  ["java", "void main() {\n  Set<Integer> s = new HashSet<>();\n  for (int i = 0; i < 3; i++) {\n    s.add(7);\n  }\n}", [2, 3, 4, 3, 4, 3, 4, 3]],
  ["go", "package main\n\nfunc f(n int) {}\n\nfunc main() {\n\tfor i := 0; i < 2; i++ {\n\t\tdelete(map[int]int{}, i)\n\t}\n}", [6, 7, 6, 7, 6]],
])("visits a line whose call changes nothing in %s", (language, code, path) => {
  expect(pathOf(language, code)).toEqual(path);
});

it("never asks for values on a line that calls a function, because it is passed twice", () => {
  const code = "function twice(n) {\n  return n * 2;\n}\nlet a = 1;\na = twice(a);\na += 1;\na += 2;";
  expect(pathOf("typescript", code)).toEqual([4, 5, 2, 5, 6, 7]);
  expect(traceCheckpoints(code).map((c) => c.line)).toEqual([6, 7]);
});

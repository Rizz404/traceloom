import { describe, expect, it } from "vitest";
import { type Answer, grade, roundScore, type Task } from "@/grading";
import { parseFormula } from "@/grading/formula";

const marks = (task: Task, answer: Answer) => grade(task, answer).parts.map((p) => p.correct);

describe("formula", () => {
  it.each([
    ["2n+1", 9], ["2*n + 1", 9], ["n+n+1", 9], ["n²", 16], ["n^2", 16], ["n**2", 16], ["3 × n", 12],
    ["n(n+1)/2", 10], ["(n+1)(n-1)", 15], ["-n^2", -16], ["log n", 2], ["n log2(n)", 8], ["2^n", 16],
    ["floor(n/3)", 1], ["7", 7],
  ])("%s", (text, value) => expect(parseFormula(text)?.(4)).toBe(value));

  it.each(["", "x", "2n+", "(n", "n)", "O(n)", "n;alert(1)", "constructor", "(".repeat(9999)])(
    "refuses %.20s",
    (text) => expect(parseFormula(text)).toBeNull(),
  );
});

describe("output", () => {
  const task: Task = { type: "output", code: 'console.log("a");\nconsole.log(1, 2);\nconsole.log("Done");' };
  it("ignores trailing space and blank lines at the end", () => {
    expect(grade(task, { type: "output", text: "a \r\n1 2\nDone\n\n" }).correct).toBe(true);
  });
  it("points at the step of the first missing line", () => {
    const { correct, parts } = grade(task, { type: "output", text: "a\n1 2" });
    expect(correct).toBe(false);
    expect(parts[2]).toMatchObject({ correct: false, given: "", expected: "Done", step: 2 });
  });
  it("marks an extra line as wrong", () => {
    expect(marks(task, { type: "output", text: "a\n1 2\nDone\nx" })).toEqual([true, true, true, false]);
  });
});

describe("trace", () => {
  const code = "let x = 1;\n{\n  let x = 10;\n  x += 5;\n}\nx++;\nconst a = [x, 'b'];";
  const task: Task = {
    type: "trace",
    code,
    checkpoints: [
      { line: 4, visit: 1, variables: ["x"] },
      { line: 6, visit: 1, variables: ["x"] },
      { line: 7, visit: 1, variables: ["a"] },
    ],
  };
  it("reads the inner and the outer binding separately", () => {
    expect(marks(task, { type: "trace", values: [["15"], ["2"], ["[2,'b']"]] })).toEqual([true, true, true]);
    expect(marks(task, { type: "trace", values: [["15"], ["16"]] })).toEqual([true, false, false]);
  });
  it("rejects a checkpoint the program never reaches", () => {
    const broken: Task = { ...task, checkpoints: [{ line: 4, visit: 2, variables: ["x"] }] };
    expect(() => grade(broken, { type: "trace", values: [] })).toThrow("does not run 2 times");
  });
});

describe("complexity", () => {
  const task: Task = {
    type: "complexity",
    code: "function f(n) {\n  for (let i = 0; i < 3; i++) for (let j = 0; j < n; j++) console.log(i);\n}",
    call: "f(n)",
    n: 5,
    formula: "3n",
    growth: "linear",
  };
  it("accepts an equivalent formula", () => {
    expect(marks(task, { type: "complexity", count: "15", formula: "n+n+n", growth: "linear" })).toEqual([true, true, true]);
  });
  it("shows a value of n that disproves n² for a 3 by n loop", () => {
    const { parts } = grade(task, { type: "complexity", count: "15", formula: "n²", growth: "quadratic" });
    expect(parts.map((p) => p.correct)).toEqual([true, false, false]);
    expect(parts[1].counterexample).toEqual({ n: 1, given: 1, expected: 3 });
  });
  it("does not accept empty answers", () => {
    const empty: Task = { ...task, code: "function f(n) {}", formula: "0", growth: "constant" };
    expect(marks(empty, { type: "complexity", count: " ", formula: "", growth: null })).toEqual([false, false, false]);
  });
  it("refuses a wrong key", () => {
    const wrong: Task = { ...task, formula: "2n" };
    expect(() => grade(wrong, { type: "complexity", count: "", formula: "", growth: null })).toThrow("formula key");
  });
});

describe("code", () => {
  const task: Task = {
    type: "code",
    tests: [
      { call: "find([1, 2], 2)", expected: "1" },
      { call: "find([], 2)", expected: "undefined", hidden: true },
    ],
  };
  const answer = (code: string): Answer => ({ type: "code", code });
  it("runs every test and ignores what the code prints itself", () => {
    const code = "function find(xs, v) { console.log('debug'); const i = xs.indexOf(v); return i < 0 ? undefined : i; } // end";
    expect(marks(task, answer(code))).toEqual([true, true]);
  });
  it("tells undefined and null apart", () => {
    expect(marks(task, answer("const find = (xs, v) => (xs.includes(v) ? xs.indexOf(v) : null);"))).toEqual([true, false]);
  });
  it("compares deeper than console.log prints", () => {
    const deep: Task = { type: "code", tests: [{ call: "f()", expected: "[[[[1]]]]" }] };
    expect(marks(deep, answer("const f = () => [[[[2]]]];"))).toEqual([false]);
  });
  it("reports an infinite loop as a failed test", () => {
    const { parts } = grade(task, answer("function find() { while (true) {} }"));
    expect(parts[0]).toMatchObject({ correct: false, error: { kind: "limit" } });
  });
});

it("counts only fully correct questions", () => {
  const task: Task = { type: "choice", answers: [0, 1] };
  const full = grade(task, { type: "choice", picked: [0, 1] });
  const half = grade(task, { type: "choice", picked: [0, null] });
  expect(roundScore([full, half, full])).toBe(2);
});

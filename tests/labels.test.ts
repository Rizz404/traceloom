import { expect, it } from "vitest";
import { type Answer, grade, type Task } from "@/grading";

const labels = (task: Task, answer: Answer) => grade(task, answer).labels;

const loop: Task = {
  type: "output",
  code: 'let n = 0;\nwhile (n < 6) {\n  console.log(n);\n  n += 3;\n}\nconsole.log("End", n);',
};
it.each([
  ["0\n3\nEnd 6", undefined],
  ["0\n3", ["missed-output"]],
  ["3\n0\nEnd 6", ["output-order"]],
  ["0\n3\nEnd 3", ["last-log-vs-final-value"]],
  ["0\n4\nEnd 7", undefined],
  ["", undefined],
])("labels the output %j", (text, expected) => {
  expect(labels(loop, { type: "output", text })).toEqual(expected);
});

const shadow: Task = {
  type: "trace",
  code: "let x = 1;\n{\n  let x = 10;\n  x += 5;\n}",
  checkpoints: [{ line: 4, visit: 1, variables: ["x"] }],
};
it.each([
  ["1", ["wrong-binding"]],
  ["14", undefined],
  ["", undefined],
])("labels the traced value %j", (value, expected) => {
  expect(labels(shadow, { type: "trace", values: [[value]] })).toEqual(expected);
});

const count: Task = {
  type: "complexity",
  code: 'function f(n) {\n  console.log("a");\n  for (let i = 0; i < n; i++) console.log(i);\n  console.log("b");\n}',
  call: "f(n)",
  n: 5,
  formula: "n+2",
  growth: "linear",
};
it.each([
  ["7", "n", "linear", ["formula-constant", "formula-inconsistent"]],
  ["5", "n", "linear", ["formula-constant"]],
  ["7", "n+2", "quadratic", ["growth-pattern"]],
  ["7", "", "linear", undefined],
] as const)("labels the count %s, formula %j and growth %s", (given, formula, growth, expected) => {
  expect(labels(count, { type: "complexity", count: given, formula, growth })).toEqual(expected);
});

const first: Task = {
  type: "code",
  tests: [
    { call: "first([1, 2])", expected: "1" },
    { call: "first([])", expected: "null", hidden: true },
  ],
};
it.each([
  ["const first = (xs) => xs[0];", ["edge-case"]],
  ["const first = (xs) => xs[1];", undefined],
])("labels the code %s", (code, expected) => {
  expect(labels(first, { type: "code", code })).toEqual(expected);
});

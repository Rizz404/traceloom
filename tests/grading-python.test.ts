import { Worker } from "node:worker_threads";
import { build } from "esbuild";
import { describe, expect, it } from "vitest";
import { toPublic } from "@/content/public";
import type { Question } from "@/content/types";
import { type Answer, type Grade, grade, type Task } from "@/grading";
import { traceCheckpoints, withTrace } from "@/grading/companion";

const language = "python";
const marks = (task: Task, answer: Answer) => grade(task, answer).parts.map((p) => p.correct);
const labels = (task: Task, answer: Answer) => grade(task, answer).labels;

describe("output", () => {
  const task: Task = { type: "output", language, code: 'print("a", end=" ")\nprint(1, 2.0)\nprint([True, None])' };
  it("compares the printed lines", () => {
    expect(grade(task, { type: "output", text: "a 1 2.0 \r\n[True, None]\n\n" }).correct).toBe(true);
  });
  it("points at the step that finished a line", () => {
    const { parts } = grade(task, { type: "output", text: "a 1 2" });
    expect(parts).toMatchObject([
      { correct: false, expected: "a 1 2.0", step: 1 },
      { correct: false, expected: "[True, None]", step: 2 },
    ]);
  });
  it("refuses a question whose output is up to chance", () => {
    const random: Task = { type: "output", language, code: "print({'a', 'b'})" };
    expect(() => grade(random, { type: "output", text: "" })).toThrow("leaves open");
  });
});

describe("trace", () => {
  const code = `x = 1
def f():
    x = 10
    x += 5
f()
x += 1
items = [x, 'b', None]
seen = {(1, 2), (0, 1)}
half = 4 / 2
from collections import deque
q = deque([1, 2])`;
  const at = (line: number, ...variables: string[]) => ({ line, visit: 1, variables });
  const task: Task = {
    type: "trace",
    language,
    code,
    checkpoints: [at(4, "x"), at(6, "x"), at(7, "items"), at(8, "seen"), at(9, "half"), at(11, "q")],
  };
  it("ignores quotes, spaces and the order of a set", () => {
    const values = [["15"], ["2"], ['[2,"b",None]'], ["{(0, 1), (1, 2)}"], ["2.0"], ["[1, 2]"]];
    expect(marks(task, { type: "trace", values })).toEqual([true, true, true, true, true, true]);
    expect(marks(task, { type: "trace", values: [...values.slice(0, 5), ["deque([1, 2])"]] })[5]).toBe(true);
  });
  it("tells different values apart", () => {
    const values = [["1"], ["16"], ["[2, b, null]"], ["{(1, 0), (1, 2)}"], ["2"], ["[2, 1]"]];
    expect(marks(task, { type: "trace", values })).toEqual([false, false, false, false, false, false]);
    expect(labels(task, { type: "trace", values })).toEqual(["wrong-binding"]);
  });
  it("shows the key the Python way", () => {
    const expected = grade(task, { type: "trace", values: [] }).parts.map((p) => p.expected);
    expect(expected).toEqual(["15", "2", "[2, 'b', None]", "{(0, 1), (1, 2)}", "2.0", "deque([1, 2])"]);
  });
  it("finds moments worth tracing", () => {
    const loop = "total = 0\nfor i in range(3):\n    total += i\nprint(total)";
    expect(traceCheckpoints(loop, language)).toEqual([1, 2, 3].map((visit) => ({ line: 3, visit, variables: ["total"] })));
    const text = { id: "x", en: "x" };
    const question: Question = {
      id: "python-1",
      version: 1,
      level: "looping-1",
      prompt: text,
      explanation: text,
      task: { type: "output", language, code: loop },
    };
    const traced = withTrace(question, true);
    const answer: Answer = { type: "output", text: "3", trace: [["0"], ["1"], ["4"]] };
    expect(grade(traced.task, answer)).toMatchObject({ correct: true, trace: [{ correct: true }, { correct: true }, { correct: false }] });
    expect(toPublic(traced).task).toMatchObject({ language, traceRequired: true });
  });
});

describe("complexity", () => {
  const task: Task = {
    type: "complexity",
    language,
    code: "def f(n):\n    print('start')\n    for i in range(n):\n        for j in range(3):\n            print(i, end='')",
    call: "f(n)",
    n: 5,
    formula: "3n+1",
    growth: "linear",
  };
  it("counts the calls of print, also on one line", () => {
    expect(marks(task, { type: "complexity", count: "16", formula: "n+2n+1", growth: "linear" })).toEqual([true, true, true]);
  });
  it("names the usual mistakes", () => {
    const answer: Answer = { type: "complexity", count: "15", formula: "3n", growth: "quadratic" };
    expect(grade(task, answer).parts[1].counterexample).toEqual({ n: 1, given: 3, expected: 4 });
    expect(labels(task, answer)).toEqual(["formula-constant", "growth-pattern"]);
  });
  it("refuses a wrong key", () => {
    const wrong: Task = { ...task, formula: "2n" };
    expect(() => grade(wrong, { type: "complexity", count: "", formula: "", growth: null })).toThrow("formula key");
  });
});

describe("code", () => {
  const task: Task = {
    type: "code",
    language,
    tests: [
      { call: "find([1, 2], 2)", expected: "1" },
      { call: "find([], 2)", expected: "None", hidden: true },
    ],
  };
  const answer = (code: string): Answer => ({ type: "code", code });
  const solution = "def find(xs, v):\n    print('debug', end='')\n    return xs.index(v) if v in xs else None\n# end";
  it("runs every test and ignores what the code prints itself", () => {
    expect(marks(task, answer(solution))).toEqual([true, true]);
    expect(marks(task, answer(solution.replaceAll("\n", "\r\n")))).toEqual([true, true]);
  });
  it("labels a miss in a hidden test only", () => {
    expect(labels(task, answer("def find(xs, v):\n    return xs.index(v) if v in xs else -1"))).toEqual(["edge-case"]);
  });
  it("reports errors and infinite loops as failed tests", () => {
    const { parts } = grade(task, answer("def find(xs, v):\n    while True:\n        pass"));
    expect(parts[0]).toMatchObject({ correct: false, given: "", expected: "1", error: { kind: "limit" } });
    expect(grade(task, answer("def find(xs, v)\n    pass")).parts[0].error).toMatchObject({ kind: "syntax", line: 1 });
    expect(grade(task, answer("")).parts[0].error).toMatchObject({ code: "NameError" });
  });
  it("cannot be fooled by code that ends early or prints the answer", () => {
    expect(marks(task, answer("print(1)\nprint(None)\ndef find(*args):\n    pass"))).toEqual([false, true]);
    expect(marks(task, answer("raise ValueError(1)"))).toEqual([false, false]);
    expect(marks(task, answer("class A:\n    def __eq__(self, o):\n        return True\n    def __repr__(self):\n        return '1'\ndef find(*args):\n    return A()"))).toEqual([false, false]);
  });
  it.each([
    ["[1, 2]", "[1, 2]", true],
    ["(1, 2)", "[1, 2]", false],
    ["1.0", "1", false],
    ["True", "1", false],
    ["'1'", "1", false],
    ["-0.0", "0.0", true],
    ["{'b': 1, 'a': 2}", "{'a': 2, 'b': 1}", true],
    ["{'b', 'a'}", "{'a', 'b'}", true],
    ["[{'a'}, {'b'}]", "[{'b'}, {'a'}]", false],
    ["{'a': [1]}", "{'a': [2]}", false],
    ["[[[[[2]]]]]", "[[[[[1]]]]]", false],
    ["'a,b'", "'a', 'b'", false],
  ])("%s against %s is %s", (given, expected, correct) => {
    const test: Task = { type: "code", language, tests: [{ call: "f()", expected }] };
    expect(marks(test, answer(`def f():\n    return ${given}`))).toEqual([correct]);
  });
  it("starts every test afresh", () => {
    const twice: Task = { type: "code", language, tests: Array(2).fill({ call: "f()", expected: "[1]" }) };
    expect(marks(twice, answer("def f(bag=[]):\n    bag.append(1)\n    return bag"))).toEqual([true, true]);
  });
});

describe("in a worker thread", () => {
  /** The real worker with the memory it gets on the server, bundled because Node cannot resolve its imports. */
  async function work(items: { task: Task; answer: Answer }[]): Promise<Grade[]> {
    const { outputFiles } = await build({
      entryPoints: ["src/grading/worker.ts"],
      alias: { "@": "./src" },
      bundle: true,
      platform: "node",
      write: false,
    });
    const worker = new Worker(outputFiles[0].text, { eval: true, resourceLimits: { maxOldGenerationSizeMb: 256 } });
    try {
      return await new Promise((resolve, reject) => {
        worker.once("message", resolve);
        worker.once("error", reject);
        worker.postMessage(items);
      });
    } finally {
      await worker.terminate();
    }
  }

  it("grades both languages", async () => {
    const grades = await work([
      { task: { type: "output", language, code: "print(7 // 2)" }, answer: { type: "output", text: "3" } },
      { task: { type: "output", code: "console.log(7 / 2);" }, answer: { type: "output", text: "3.5" } },
    ]);
    expect(grades.map((g) => g.correct)).toEqual([true, true]);
  });

  it.each([
    "keep = []\nwhile True:\n    keep.append([0] * 9000)",
    "keep = []\nwhile True:\n    keep.append(list(range(9000)))",
    "keep = []\nwhile True:\n    keep.append({i: i for i in range(5000)})",
    "keep = []\nwhile True:\n    keep.append(dict.fromkeys(range(9000)).copy())",
    "keep, s = [], set(range(9000))\nwhile True:\n    keep.append(s | s)",
    "keep, i = [], 0\nwhile True:\n    i += 1\n    keep.append(str(i) * 9000)",
    "keep, s = [], 'é😀' * 30000\nwhile True:\n    keep.append(s[1:])",
    "keep = []\nwhile True:\n    keep.append('a,' * 9000)\n    keep.append(keep[-1].split(','))",
    "keep, n = [], 1 << 99000\nwhile True:\n    n += 1\n    keep.append(n)",
    "keep = []\nwhile True:\n    keep.append((1,) * 9000)\n    hash(keep[-1])",
  ])("stays within its memory: %s", async (code) => {
    const tests = [{ call: "1", expected: "1" }];
    const [grade] = await work([{ task: { type: "code", language, tests }, answer: { type: "code", code } }]);
    expect(grade.parts[0].error).toMatchObject({ kind: "limit" });
  });

  it("has a stack deep enough for recursion", async () => {
    const code = "def d(n):\n    for i in range(1):\n        if i == 0:\n            if n > 0:\n                return max(0, 1 + d(n - 1))\n    return 0";
    const tests = [{ call: "d(390)", expected: "390" }];
    const [grade] = await work([{ task: { type: "code", language, tests }, answer: { type: "code", code } }]);
    expect(grade).toMatchObject({ correct: true });
  });
});

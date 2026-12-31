import { Worker } from "node:worker_threads";
import { build } from "esbuild";
import { describe, expect, it } from "vitest";
import type { Question } from "@/content/types";
import { type Answer, type Grade, grade, type Task } from "@/grading";
import { traceCheckpoints, withTrace } from "@/grading/companion";

const language = "java";
const marks = (task: Task, answer: Answer) => grade(task, answer).parts.map((p) => p.correct);
const labels = (task: Task, answer: Answer) => grade(task, answer).labels;

describe("output", () => {
  const task: Task = { type: "output", language, code: 'void main() {\n  IO.print("a ");\n  IO.println(2.0);\n  IO.println(7 / 2);\n}' };
  it("compares the printed lines", () => {
    expect(grade(task, { type: "output", text: "a 2.0 \r\n3\n\n" }).correct).toBe(true);
  });
  it("points at the step that finished a line", () => {
    const { parts } = grade(task, { type: "output", text: "a 2" });
    expect(parts).toMatchObject([{ correct: false, expected: "a 2.0" }, { correct: false, expected: "3" }]);
  });
  it("refuses a question whose output is up to chance", () => {
    const random: Task = { type: "output", language, code: "void main() { IO.println(new Object()); }" };
    expect(() => grade(random, { type: "output", text: "" })).toThrow("leaves open");
  });
});

describe("trace", () => {
  const code = `import java.util.*;

int x = 1;

void f() {
  int x = 10;
  x += 5;
}

void main() {
  f();
  x += 1;
  int[] a = {x, 3};
  Map<String, Integer> ages = new HashMap<>(Map.of("b", 2, "a", 1));
  double half = 4 / 2;
  char c = 'q';
  String none = null;
  for (int i = 0; i < 2; i++) {
    int twice = i * 2;
  }
}`;
  const at = (line: number, ...variables: string[]) => ({ line, visit: 1, variables });
  const task: Task = {
    type: "trace",
    language,
    code,
    checkpoints: [at(7, "x"), at(12, "x"), at(13, "a"), at(14, "ages"), at(15, "half"), at(16, "c"), at(17, "none"), { line: 19, visit: 2, variables: ["twice"] }],
  };
  it("ignores quotes, spaces and the order of a map, and takes an array in braces", () => {
    const values = [["15"], ["2"], ["{2,3}"], ["{b=2, a=1}"], ["2.0"], ["q"], ["null"], ["2"]];
    expect(marks(task, { type: "trace", values })).toEqual(Array(8).fill(true));
  });
  it("tells different values apart", () => {
    const values = [["1"], ["16"], ["[3, 2]"], ["{b=1, a=2}"], ["2"], ["c"], ["None"], ["1"]];
    expect(marks(task, { type: "trace", values })).toEqual(Array(8).fill(false));
    expect(labels(task, { type: "trace", values })).toContain("wrong-binding");
  });
  it("shows the key the Java way", () => {
    const expected = grade(task, { type: "trace", values: [] }).parts.map((p) => p.expected);
    expect(expected).toEqual(["15", "2", "[2, 3]", '{"a"=1, "b"=2}', "2.0", "'q'", "null", "2"]);
  });
  it("finds moments worth tracing", () => {
    const loop = "void main() {\n  int total = 0;\n  for (int i = 0; i < 3; i++) {\n    total += i;\n  }\n  IO.println(total);\n}";
    const checkpoints = traceCheckpoints(loop, language);
    expect(checkpoints).toContainEqual({ line: 4, visit: 3, variables: ["total"] });
    const text = { id: "x", en: "x" };
    const question: Question = { id: "java-1", version: 1, level: "looping-1", prompt: text, explanation: text, task: { type: "output", language, code: loop } };
    const trace = checkpoints.map((c) => [c.variables[0] === "i" ? String(c.visit - 1) : c.visit === 1 ? "0" : "3"]);
    expect(grade(withTrace(question, true).task, { type: "output", text: "3", trace })).toMatchObject({ correct: true, trace: trace.map(() => ({ correct: true })) });
  });
});

describe("complexity", () => {
  const task: Task = {
    type: "complexity",
    language,
    code: 'void f(int n) {\n  IO.println("start");\n  for (int i = 0; i < n; i++) for (int j = 0; j < 3; j++) System.out.print(i);\n}\n\nvoid main() {}',
    call: "f(n)",
    n: 5,
    formula: "3n+1",
    growth: "linear",
  };
  it("counts the calls that print, also on one line", () => {
    expect(marks(task, { type: "complexity", count: "16", formula: "n+2n+1", growth: "linear" })).toEqual([true, true, true]);
    expect(marks({ ...task, code: task.code.replace("\n\nvoid main() {}", "") }, { type: "complexity", count: "16", formula: "3n+1", growth: "linear" })).toEqual([true, true, true]);
  });
  it("names the usual mistakes", () => {
    const answer: Answer = { type: "complexity", count: "15", formula: "3n", growth: "quadratic" };
    expect(grade(task, answer).parts[1].counterexample).toEqual({ n: 1, given: 3, expected: 4 });
    expect(labels(task, answer)).toEqual(["formula-constant", "growth-pattern"]);
  });
  it("refuses a wrong key", () => {
    expect(() => grade({ ...task, formula: "2n" }, { type: "complexity", count: "", formula: "", growth: null })).toThrow("formula key");
  });
});

describe("code", () => {
  const task: Task = {
    type: "code",
    language,
    tests: [
      { call: "find(new int[] {1, 2}, 2)", expected: "1" },
      { call: "find(new int[0], 2)", expected: "-1", hidden: true },
    ],
  };
  const answer = (code: string): Answer => ({ type: "code", code });
  const solution = "int find(int[] xs, int v) {\n  for (int i = 0; i < xs.length; i++) {\n    IO.println(i);\n    if (xs[i] == v) return i;\n  }\n  return -1;\n}\n// end";
  it("runs every test and ignores what the code prints itself", () => {
    expect(marks(task, answer(solution))).toEqual([true, true]);
    expect(marks(task, answer(solution.replaceAll("\n", "\r\n")))).toEqual([true, true]);
    expect(marks(task, answer(`${solution}\nvoid main() { throw new RuntimeException(); }`))).toEqual([true, true]);
  });
  it("takes static methods of a class", () => {
    expect(marks(task, answer(`public class Main {\n  static ${solution.replace("// end", "")}\n}`))).toEqual([true, true]);
  });
  it("labels a miss in a hidden test only", () => {
    expect(labels(task, answer("int find(int[] xs, int v) { return xs.length > 0 ? 1 : 0; }"))).toEqual(["edge-case"]);
  });
  it("reports errors and infinite loops as failed tests", () => {
    const { parts } = grade(task, answer("int find(int[] xs, int v) { while (true) {} }"));
    expect(parts[0]).toMatchObject({ correct: false, given: "", expected: "1", error: { kind: "limit" } });
    expect(grade(task, answer("int find(int[] xs, int v) {\n  return true;\n}")).parts[0].error).toMatchObject({ kind: "syntax", line: 2 });
    expect(grade(task, answer("int find(int[] xs, int v) {\n  return xs[9];\n}")).parts[0].error).toMatchObject({ code: "ArrayIndexOutOfBoundsException", line: 2 });
    expect(grade(task, answer("")).parts[0].error).toMatchObject({ kind: "syntax" });
  });
  it("cannot be fooled by code that ends early, prints the answer or claims to be equal", () => {
    expect(marks(task, answer("void find(int[] xs, int v) { IO.println(1); }"))).toEqual([false, false]);
    expect(marks(task, answer('class A { public boolean equals(Object o) { return true; } public int hashCode() { return 1; } public String toString() { return "1"; } }\nA find(int[] xs, int v) { return new A(); }'))).toEqual([false, false]);
    expect(marks(task, answer("class Integer {}\nint find(int[] xs, int v) { return 0; }"))).toEqual([false, false]);
  });
  it.each([
    ["int[]", "new int[] {1, 2}", "new int[] {1, 2}", true],
    ["int[]", "new int[] {1, 2}", "new int[] {2, 1}", false],
    ["int[][]", "new int[][] {{1}, {2}}", "new int[][] {{1}, {2}}", true],
    ["List<Integer>", "new ArrayList<>(Arrays.asList(1, 2))", "List.of(1, 2)", true],
    ["List<Integer>", "new LinkedList<>()", "List.of()", true],
    ["List<Integer>", "Arrays.asList(1, null)", "Arrays.asList(1, null)", true],
    ["List<int[]>", "List.of(new int[] {1})", "List.of(new int[] {1})", true],
    ["Set<Integer>", "new HashSet<>(List.of(2, 1))", "Set.of(1, 2)", true],
    ["List<Integer>", "List.of(1, 2)", "Set.of(1, 2)", false],
    ["Map<String, Integer>", 'new TreeMap<>(Map.of("b", 1, "a", 2))', 'Map.of("a", 2, "b", 1)', true],
    ["Map<String, List<Integer>>", 'Map.of("a", List.of(1))', 'Map.of("a", List.of(2))', false],
    ["String", '"a" + 1', '"a1"', true],
    ["String", '"1"', "1", false],
    ["String", "null", "null", true],
    ["char", "'a'", "'a'", true],
    ["char", "'a'", "97", false],
    ["long", "3000000000L", "3000000000L", true],
    ["long", "5", "5", true],
    ["Integer", "5", "5", true],
    ["double", "1", "1.0", true],
    ["double", "1", "1", false],
    ["boolean", "1 < 2", "true", true],
    ["int", "-1", "-1", true],
    ["Optional<Integer>", "Optional.of(1)", "Optional.of(1)", true],
    ["StringBuilder", 'new StringBuilder("a")', '"a"', false],
    ["List<List<List<List<Integer>>>>", "List.of(List.of(List.of(List.of(1))))", "List.of(List.of(List.of(List.of(2))))", false],
    ["List<String>", 'List.of("a, b")', 'List.of("a", "b")', false],
  ])("%s %s against %s is %s", (type, given, expected, correct) => {
    const test: Task = { type: "code", language, tests: [{ call: "f()", expected }] };
    const code = `import java.util.*;\n\n${type} f() {\n  return ${given};\n}`;
    expect(grade(test, answer(code)).parts).toMatchObject([{ correct }]);
    expect(grade(test, answer(code)).parts[0].error).toBeUndefined();
  });
  it("lets a call use the classes of the solution, but not an expected value", () => {
    const node = "class Node {\n  int val;\n  Node next;\n  Node(int val, Node next) { this.val = val; this.next = next; }\n}\nNode f(Node n) { return new Node(0, n); }";
    const test = (call: string, expected: string): Task => ({ type: "code", language, tests: [{ call, expected }] });
    expect(marks(test("f(new Node(1, null)).next.val", "1"), answer(node))).toEqual([true]);
    expect(() => grade(test("f(null)", "new Node(0, null)"), answer(node))).toThrow("cannot find symbol: class Node");
  });
  it("starts every test afresh", () => {
    const twice: Task = { type: "code", language, tests: Array(2).fill({ call: "f()", expected: "1" }) };
    expect(marks(twice, answer("static int n = 0;\nint f() { return ++n; }"))).toEqual([true, true]);
  });
});

describe("in a worker thread", () => {
  /** The real worker with the memory it gets on the server, bundled because Node cannot resolve its imports. */
  async function work(items: { task: Task; answer: Answer }[]): Promise<Grade[]> {
    const { outputFiles } = await build({ entryPoints: ["src/grading/worker.ts"], alias: { "@": "./src" }, bundle: true, platform: "node", write: false });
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

  it("grades every language", async () => {
    const grades = await work([
      { task: { type: "output", language, code: "void main() { IO.println(7 / 2); }" }, answer: { type: "output", text: "3" } },
      { task: { type: "output", language: "python", code: "print(7 // 2)" }, answer: { type: "output", text: "3" } },
      { task: { type: "output", code: "console.log(7 / 2);" }, answer: { type: "output", text: "3.5" } },
    ]);
    expect(grades.map((g) => g.correct)).toEqual([true, true, true]);
  });

  it.each([
    "while (true) keep.add(new int[9000]);",
    "while (true) keep.add(new long[9000]);",
    "while (true) keep.add(new int[90][90]);",
    "while (true) keep.add(new ArrayList<>(Collections.nCopies(9000, 1)));",
    "while (true) keep.add(IntStream.range(0, 9000).boxed().collect(Collectors.toSet()));",
    "Map<Integer, Integer> m = new HashMap<>(); for (int i = 0; i < 9000; i++) m.put(i, i); while (true) keep.add(new HashMap<>(m));",
    "Map<Integer, Integer> m = new HashMap<>(); for (int i = 0; i < 9000; i++) m.put(i, i); while (true) keep.add(new TreeMap<>(m));",
    'for (int i = 0; ; i++) keep.add((i + "").repeat(9000));',
    'String s = "é😀".repeat(30000); while (true) keep.add(s.substring(1) + "a");',
    'String s = "a,".repeat(9000); while (true) keep.add(s.split(","));',
    'String s = "a,".repeat(9000); while (true) keep.add(s.toCharArray());',
    "for (long i = 0; ; i++) { long[] a = new long[900]; Arrays.fill(a, i << 40); keep.add(a); }",
  ])("stays within its memory: %s", async (body) => {
    const code = `import java.util.*;\nimport java.util.stream.*;\nint f() {\n  List<Object> keep = new ArrayList<>();\n  ${body}\n}`;
    const [grade] = await work([{ task: { type: "code", language, tests: [{ call: "f()", expected: "1" }] }, answer: { type: "code", code } }]);
    expect(grade.parts[0].error).toMatchObject({ kind: "limit" });
  });

  it.each([
    "int d(int n) { for (int i = 0; i < 1; i++) { if (i == 0) { if (n > 0) { return Math.max(0, 1 + d(n - 1)); } } } return 0; }",
    "Map<Integer, Integer> memo = new HashMap<>();\nint d(int n) { if (n == 0) return 0; if (!memo.containsKey(n)) { memo.put(n, 1 + d(n - 1)); } return memo.get(n); }",
    "int d(int n) { return switch (n) { case 0 -> 0; default -> { int x = d(n - 1); yield x + 1; } }; }",
  ])("has a stack deep enough for recursion: %s", async (code) => {
    const tests = [{ call: "d(390)", expected: "390" }];
    const [grade] = await work([{ task: { type: "code", language, tests }, answer: { type: "code", code: `import java.util.*;\n${code}` } }]);
    expect(grade).toMatchObject({ correct: true });
  });
});

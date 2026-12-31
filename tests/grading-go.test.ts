import { Worker } from "node:worker_threads";
import { build } from "esbuild";
import { describe, expect, it } from "vitest";
import type { Question } from "@/content/types";
import { type Answer, type Grade, grade, type Task } from "@/grading";
import { traceCheckpoints, withTrace } from "@/grading/companion";

const language = "go";
const marks = (task: Task, answer: Answer) => grade(task, answer).parts.map((p) => p.correct);
const labels = (task: Task, answer: Answer) => grade(task, answer).labels;
const program = (body: string) => `package main\n\nimport "fmt"\n\nfunc main() {\n${body}\n}\n`;

describe("output", () => {
  const task: Task = { type: "output", language, code: program('fmt.Print("a ")\nfmt.Println(1, 2.0)\nfmt.Println([]string{"x", "y"}, true)') };
  it("compares the printed lines", () => {
    expect(grade(task, { type: "output", text: "a 1 2 \r\n[x y] true\n\n" }).correct).toBe(true);
  });
  it("points at the step that finished a line", () => {
    const { parts } = grade(task, { type: "output", text: "a 1 2.0" });
    expect(parts).toMatchObject([
      { correct: false, expected: "a 1 2", step: 1 },
      { correct: false, expected: "[x y] true", step: 2 },
    ]);
  });
  it("splits a text with several lines", () => {
    const several: Task = { type: "output", language, code: program('fmt.Printf("%d\\n%d\\n", 1, 2)\nfmt.Println(3)') };
    expect(marks(several, { type: "output", text: "1\n2\n3" })).toEqual([true, true, true]);
  });
  it("refuses a question whose output is up to chance", () => {
    const random: Task = { type: "output", language, code: program('for k := range map[string]int{"a": 1, "b": 2} {\nfmt.Println(k)\n}') };
    expect(() => grade(random, { type: "output", text: "" })).toThrow("leaves open");
  });
});

describe("trace", () => {
  const code = `package main

func main() {
	x := 1
	{
		x := 10
		x += 5
	}
	x++
	items := []string{"a", "b c"}
	seen := map[string]int{"k": 2, "j": 1}
	half := 4 / 2.0
	p := &struct{ Val int; Next *int }{Val: 1}
	var none []int
	grid := [][]int{{1, 23}, {4}}
	_, _, _, _, _, _ = items, seen, half, p, none, grid
}`;
  const at = (line: number, ...variables: string[]) => ({ line, visit: 1, variables });
  const task: Task = {
    type: "trace",
    language,
    code,
    checkpoints: [at(7, "x"), at(9, "x"), at(10, "items"), at(11, "seen"), at(12, "half"), at(13, "p"), at(14, "none"), at(15, "grid")],
  };
  it("ignores quotes and extra spaces", () => {
    const values = [["15"], [" 2 "], ["[a  b c]"], ["map[k:2 j:1]"], ["2"], ["&{Val: 1, Next: <nil>}"], ["[ ]"], ["[[1, 23], [4]]"]];
    expect(marks(task, { type: "trace", values })).toEqual(Array(8).fill(true));
  });
  it("tells different values apart", () => {
    const values = [["1"], ["16"], ["[ab c]"], ["map[k:1 j:2]"], ["2.0"], ["{1 nil}"], ["nil"], ["[[12 3] [4]]"]];
    expect(marks(task, { type: "trace", values })).toEqual(Array(8).fill(false));
    expect(labels(task, { type: "trace", values })).toEqual(["wrong-binding"]);
  });
  it("shows the key the Go way", () => {
    const expected = grade(task, { type: "trace", values: [] }).parts.map((p) => p.expected);
    expect(expected).toEqual(["15", "2", '["a" "b c"]', 'map["k":2 "j":1]', "2", "{Val:1 Next:nil}", "[]", "[[1 23] [4]]"]);
  });
  it.each([
    ["[1 23]", "[12 3]", false],
    ["[1 23]", "[1, 23]", true],
    ["[1 23]", "[123]", false],
    ["[1 23]", " [ 1  23 ] ", true],
    ['["" "a"]', '["a"]', false],
    ['["a" "b"]', "[a b]", true],
    ['"a b"', "a b", true],
    ['"a b"', "ab", false],
    ["[[1] [2 3]]", "[[1][2 3]]", true],
    ["[[1 2] [3]]", "[[1] [2 3]]", false],
    ["[-1 2]", "[- 1 2]", false],
  ])("the key %s against %s is %s", (key, given, correct) => {
    const literal = key.replaceAll("[", "{").replaceAll("]", "}").replaceAll(" ", ", ");
    const type = key.startsWith("[[") ? "[][]int" : key.startsWith('["') ? "[]string" : "[]int";
    const body = `x := ${key.startsWith("[") ? type + literal : key}\n_ = x`;
    const one: Task = { type: "trace", language, code: program(body).replace('import "fmt"\n', "\n"), checkpoints: [at(6, "x")] };
    expect(marks(one, { type: "trace", values: [[given]] })).toEqual([correct]);
  });
  it("refuses checkpoints that depend on the order of a map", () => {
    const loop = program('last, sum := "", 0\nfor k, v := range map[string]int{"a": 1, "b": 2, "c": 3} {\nlast = k\nsum += v\n}\nfmt.Println(len(last), sum)');
    const trace = (line: number, visit: number, name: string): Task => ({ type: "trace", language, code: loop, checkpoints: [{ line, visit, variables: [name] }] });
    expect(() => grade(trace(8, 1, "last"), { type: "trace", values: [["a"]] })).toThrow("leaves open");
    expect(() => grade(trace(9, 2, "sum"), { type: "trace", values: [["3"]] })).toThrow("leaves open");
    expect(marks(trace(9, 3, "sum"), { type: "trace", values: [["6"]] })).toEqual([true]);
    expect(traceCheckpoints(loop, language)).toEqual([]);
  });
  it("finds moments worth tracing", () => {
    const loop = program("total := 0\nfor i := range 3 {\ntotal += i\n}\nfmt.Println(total)");
    expect(traceCheckpoints(loop, language)).toEqual([1, 2, 3].map((visit) => ({ line: 8, visit, variables: ["total"] })));
    const text = { id: "x", en: "x" };
    const question: Question = {
      id: "go-1",
      version: 1,
      level: "looping-1",
      prompt: text,
      explanation: text,
      task: { type: "output", language, code: loop },
    };
    const answer: Answer = { type: "output", text: "3", trace: [["0"], ["1"], ["4"]] };
    expect(grade(withTrace(question, true).task, answer)).toMatchObject({ correct: true, trace: [{ correct: true }, { correct: true }, { correct: false }] });
  });
});

describe("complexity", () => {
  const code = 'func work(n int) {\n\tfmt.Println("start")\n\tfor i := 0; i < n; i++ {\n\t\tfor range 3 {\n\t\t\tfmt.Print(i)\n\t\t}\n\t}\n}';
  const task: Task = { type: "complexity", language, code, call: "work(n)", n: 5, formula: "3n+1", growth: "linear" };
  it("counts the calls that print, also on one line", () => {
    expect(marks(task, { type: "complexity", count: "16", formula: "n+2n+1", growth: "linear" })).toEqual([true, true, true]);
  });
  it("works for a whole program too", () => {
    const whole = { ...task, code: `package main\n\nimport "fmt"\n\n${code}\n\nfunc main() {}\n` };
    expect(marks(whole, { type: "complexity", count: "16", formula: "3n+1", growth: "linear" })).toEqual([true, true, true]);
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
      { call: "find([]int{1, 2}, 2)", expected: "1" },
      { call: "find(nil, 2)", expected: "-1", hidden: true },
    ],
  };
  const answer = (code: string): Answer => ({ type: "code", code });
  const solution = 'func find(xs []int, v int) int {\n\tfmt.Print("debug")\n\tfor i, x := range xs {\n\t\tif x == v {\n\t\t\treturn i\n\t\t}\n\t}\n\treturn -1\n}\n// end';
  it("runs every test and ignores what the code prints itself", () => {
    expect(marks(task, answer(solution))).toEqual([true, true]);
    expect(marks(task, answer(solution.replaceAll("\n", "\r\n")))).toEqual([true, true]);
    expect(marks(task, answer(`package main\n\nimport "fmt"\n\n${solution}\n\nfunc main() {}\n`))).toEqual([true, true]);
  });
  it("labels a miss in a hidden test only", () => {
    expect(labels(task, answer(solution.replace("return -1", "return 0")))).toEqual(["edge-case"]);
  });
  it("reports mistakes, panics and infinite loops as failed tests", () => {
    const errorOf = (code: string) => grade(task, answer(code)).parts[0].error;
    expect(errorOf("func find(xs []int, v int) int { for {} }")).toMatchObject({ kind: "limit" });
    expect(errorOf("func find(xs []int, v int) int {\n\treturn xs[9]\n}")).toMatchObject({ kind: "runtime", code: "panic", line: 2 });
    expect(errorOf("func find(xs []int, v int) int {\n\ty := 1\n\treturn 1\n}")).toMatchObject({ kind: "syntax", message: "declared and not used: y", line: 2 });
    expect(errorOf("func find(xs []int, v int) string { return `` }")).toBeUndefined();
    expect(errorOf("")).toMatchObject({ message: "undefined: find" });
    expect(grade(task, answer(solution.replace("xs []int", "xs []string"))).parts[0].error).toMatchObject({ kind: "syntax" });
  });
  it("cannot be fooled by code that ends early or prints the answer", () => {
    expect(marks(task, answer("func find(xs []int, v int) any { fmt.Println(1); return nil }"))).toEqual([false, false]);
    expect(marks(task, answer("type T struct{}\nfunc (T) String() string { return `1` }\nfunc find(xs []int, v int) T { return T{} }"))).toEqual([false, false]);
    expect(marks(task, answer("func find(xs []int, v int) string { return `1` }"))).toEqual([false, false]);
    expect(marks(task, answer("func find(xs []int, v int) int { panic(1) }"))).toEqual([false, false]);
  });
  it("refuses a result that depends on the order of a map", () => {
    const keys: Task = { type: "code", language, tests: [{ call: 'keys(map[string]int{"a": 1, "b": 2})', expected: '[]string{"a", "b"}' }] };
    const unsorted = "func keys(m map[string]int) (out []string) {\n\tfor k := range m {\n\t\tout = append(out, k)\n\t}\n\treturn\n}";
    expect(grade(keys, answer(unsorted)).parts[0]).toMatchObject({ correct: false, error: { code: "unstable" } });
    expect(marks(keys, answer(unsorted.replace("\treturn\n", "\tsort.Strings(out)\n\treturn\n")))).toEqual([true]);
  });
  it.each([
    ["[]int{1, 2}", "[]int{1, 2}", true],
    ["[]int{1, 23}", "[]int{12, 3}", false],
    ["[]int{}", "[]int(nil)", true],
    ["[2]int{1, 2}", "[]int{1, 2}", true],
    ["2.0", "2", true],
    ["2.5", "2", false],
    ["int64(2)", "2", true],
    ["true", "false", false],
    ['"1"', "1", false],
    ['[]string{"a b"}', '[]string{"a", "b"}', false],
    ["map[string]int{`b`: 1, `a`: 2}", "map[string]int{`a`: 2, `b`: 1}", true],
    ["[][]int{{1}, {2}}", "[][]int{{1, 2}}", false],
    ["&ListNode{1, &ListNode{2, nil}}", "&ListNode{Val: 1, Next: &ListNode{Val: 2}}", true],
    ["&ListNode{1, &ListNode{2, nil}}", "&ListNode{Val: 1}", false],
    ["'a'", "97", true],
    ["0.1 + 0.2", "0.3", true],
  ])("%s against %s is %s", (given, expected, correct) => {
    // The expected value is checked without the code of the learner, so it needs types of its own.
    if (expected.includes("ListNode")) {
      const list = "type ListNode struct { Val int; Next *ListNode }\nfunc values(l *ListNode) (out []int) { for ; l != nil; l = l.Next { out = append(out, l.Val) }; return }\n";
      const test: Task = { type: "code", language, tests: [{ call: `values(${given})`, expected: expected.includes("2") ? "[]int{1, 2}" : "[]int{1}" }] };
      return expect(marks(test, answer(list))).toEqual([correct]);
    }
    const test: Task = { type: "code", language, tests: [{ call: "f()", expected }] };
    expect(marks(test, answer(`var x = ${given}\nfunc f() any { return x }`))).toEqual([correct]);
  });
  it("compares several results and the state after a call", () => {
    const code = "func divide(a, b int) (int, error) {\n\tif b == 0 {\n\t\treturn 0, errors.New(`division by zero`)\n\t}\n\treturn a / b, nil\n}\nfunc sortAll(xs []int) { slices.Sort(xs) }";
    const tests = [
      { call: "divide(7, 2)", expected: "3, nil" },
      { call: "divide(1, 0)", expected: '0, errors.New("division by zero")' },
      { call: "func() []int { xs := []int{2, 1}; sortAll(xs); return xs }()", expected: "[]int{1, 2}" },
    ];
    expect(marks({ type: "code", language, tests }, answer(code))).toEqual([true, true, true]);
  });
  it("starts every test afresh", () => {
    const twice: Task = { type: "code", language, tests: Array(2).fill({ call: "f()", expected: "1" }) };
    expect(marks(twice, answer("var n int\nfunc f() int { n++; return n }"))).toEqual([true, true]);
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

  it.each([
    "var keep [][]int\nfor { keep = append(keep, make([]int, 9000)) }",
    "var keep []map[int]int\nfor { m := map[int]int{}; for i := range 5000 { m[i] = i }; keep = append(keep, m) }",
    "var keep [][]int\nxs := make([]int, 9000)\nfor { keep = append(keep, append([]int(nil), xs...)) }",
    'var keep []string\nfor i := 0; ; i++ { keep = append(keep, strings.Repeat(strconv.Itoa(i), 9000)) }',
    'var keep [][]byte\ns := strings.Repeat("ab", 4500)\nfor { keep = append(keep, []byte(s)) }',
    'var keep [][]string\ns := strings.Repeat("a,", 9000)\nfor { keep = append(keep, strings.Split(s, ",")) }',
    "var keep [][1000]int\nfor { keep = append(keep, [1000]int{}) }",
    "type T struct{ next *T; a [100]int }\nvar head *T\nfor { head = &T{next: head} }",
  ])("stays within its memory: %s", async (body) => {
    const tests = [{ call: "f()", expected: "1" }];
    const [grade] = await work([{ task: { type: "code", language, tests }, answer: { type: "code", code: `func f() int {\n${body}\n}` } }]);
    expect(grade.parts[0].error).toMatchObject({ kind: "limit" });
  });

  it("has a stack deep enough for recursion", async () => {
    const code = "func d(n int) int {\n\tfor i := 0; i < 1; i++ {\n\t\tif i == 0 {\n\t\t\tif n > 0 {\n\t\t\t\treturn max(0, 1+d(n-1))\n\t\t\t}\n\t\t}\n\t}\n\treturn 0\n}";
    const tests = [{ call: "d(390)", expected: "390" }];
    const [grade] = await work([{ task: { type: "code", language, tests }, answer: { type: "code", code } }]);
    expect(grade).toMatchObject({ correct: true });
  });
});

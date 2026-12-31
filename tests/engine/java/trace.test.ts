import { describe, expect, it } from "vitest";
import { run, type State, stateAt, type Trace } from "@/engine";
import { loadEngine } from "@/engine/load";
import { linePath } from "@/engine/path";
import type { Structure } from "@/engine/structures";
import { viewTrace, visitsOf } from "@/engine/visits";
import { corpus } from "../node";

const java = (code: string) => run(code, { language: "java" });
const main = (body: string, before = "") => `import java.util.*;\nimport java.util.function.*;\n${before}\nvoid main() {\n${body}\nIO.println();\n}`;
const last = (trace: Trace) => stateAt(trace, trace.steps.length - 1);
const variables = (state: State) => state.scopes.flatMap((s) => s.bindings.map((b) => [b.name, b.value]));
const shown = (code: string) => {
  expect(java(code).error).toBeUndefined();
  return Object.fromEntries(visitsOf(code, "java").at(-1)!.variables.map((v) => [v.name, v.value]));
};
/** Every line that ran, with the variables a learner sees after it. */
const seen = (code: string) => visitsOf(code, "java").map((v) => `${v.line} ${v.variables.map((x) => `${x.scope}:${x.name}=${x.value}`).join(" ")}`.trim());
const drawn = (code: string) => {
  expect(java(code).error).toBeUndefined();
  return viewTrace(java(code)).at(-1)!.structures;
};
const nodesOf = (s: Structure) => (s.kind === "nodes" ? s : expect.unreachable("not drawn as nodes"));

it("runs through the shared entry points", async () => {
  const code = "void main() { IO.println(7 / 2); }";
  expect(java(code)).toMatchObject({ language: "java", output: ["3"] });
  const load = await loadEngine.java();
  expect(load(code)).toEqual(java(code));
});

describe("variables", () => {
  it("shows a local variable next to the field it shadows, and ends blocks", () => {
    const code = `int x = 1;

void f() {
  int x = 10;
  x += 5;
  for (int i = 0; i < 1; i++) {
    int y = i;
  }
}

void main() {
  f();
  x += 1;
  {
    int z = 2;
  }
  int z = 7;
}`;
    expect(seen(code)).toEqual([
      "1 global:x=1",
      "12 global:x=1",
      "4 global:x=1 f:x=10",
      "5 global:x=1 f:x=15",
      "6 global:x=1 f:x=15 loop:i=0",
      "7 global:x=1 f:x=15 loop:i=0 block:y=0",
      "6 global:x=1 f:x=15 loop:i=1",
      "13 global:x=2",
      "15 global:x=2 block:z=2",
      "17 global:x=2 main:z=7",
    ]);
  });

  it("shows this and static fields of a classic program", () => {
    const code = `class Main {
  static int count = 0;
  int own = 4;

  void go() {
    own++;
    count++;
  }

  public static void main(String[] args) {
    Main m = new Main();
    m.go();
    int y = 2;
  }
}`;
    expect(seen(code)).toEqual([
      "2 global:count=0",
      "11 global:count=0 main:m=Main{own=4}",
      "12 global:count=0 main:m=Main{own=4} go:this=Main{own=4}",
      "6 global:count=0 main:m=Main{own=5} go:this=Main{own=5}",
      "7 global:count=1 main:m=Main{own=5} go:this=Main{own=5}",
      "13 global:count=1 main:m=Main{own=5} main:y=2",
    ]);
  });

  it("follows the call stack of a recursion", () => {
    const trace = java("int f(int n) {\n  if (n == 0) return 0;\n  return 1 + f(n - 1);\n}\n\nvoid main() {\n  f(2);\n}");
    const base = trace.steps.findIndex((s) => s.kind === "return");
    expect(stateAt(trace, base).frames.map((f) => f.name)).toEqual(["main", "f", "f", "f"]);
    expect(trace.steps.filter((s) => s.kind === "return").map((s) => s.value)).toEqual([0, 1, 2]);
    expect(last(trace).frames).toEqual([]);
  });

  it("shares one array between two names", () => {
    const code = main("int[] a = {1, 2};\nint[] b = a;\nb[0] = 9;");
    expect(shown(code)).toEqual({ a: "[9, 2]", b: "[9, 2]" });
    const [a, b] = variables(stateAt(java(code), java(code).steps.length - 2)).slice(-2);
    expect(a[1]).toEqual(b[1]);
  });

  it("keeps a finished scope while a lambda needs it", () => {
    const code = "import java.util.function.*;\n\nSupplier<Integer> next;\n\nvoid make() {\n  int[] n = {0};\n  next = () -> ++n[0];\n}\n\nvoid main() {\n  make();\n  next.get();\n}";
    const kept = last(java(code)).scopes.filter((s) => !s.active);
    expect(kept.flatMap((s) => s.bindings.map((b) => b.name))).toContain("n");
  });
});

it("writes values the Java way", () => {
  const code = main(
    `boolean flag = true; Integer nothing = null; String text = "it's"; char letter = 'c'; double whole = 1; float half = 0.5f; long big = 1L << 60; Character boxed = '\\n';
int[] a = {1, 2}; int[][] grid = {{1}, {2, 3}}; char[] chars = {'a', 'b'}; double[] doubles = {1, 2.5}; String[] texts = {"a", null};
List<Object> list = new ArrayList<>(List.of(1, "a", 'c', 2.0)); Map<String, List<Integer>> map = new HashMap<>(Map.of("k", List.of(1))); Set<Character> set = new TreeSet<>(Set.of('b', 'a'));
Deque<Integer> queue = new ArrayDeque<>(List.of(1, 2)); PriorityQueue<Integer> heap = new PriorityQueue<>(List.of(3, 1)); StringBuilder builder = new StringBuilder("ab"); Optional<Integer> some = Optional.of(1), none = Optional.empty();
P point = new P(1, "z"); E constant = E.A; N node = new N(4); node.next = new N(5); Runnable run = () -> {}; Function<Integer, Integer> abs = Math::abs; Map.Entry<Integer, Integer> entry = Map.entry(1, 2); Random random = new Random(1);`,
    "record P(int x, String y) {}\nenum E { A, B }\nclass N { int val; N next; N(int val) { this.val = val; } }",
  );
  expect(shown(code)).toEqual({
    flag: "true", nothing: "null", text: `"it's"`, letter: "'c'", whole: "1.0", half: "0.5", big: "1152921504606846976", boxed: "'\\n'",
    a: "[1, 2]", grid: "[[1], [2, 3]]", chars: "['a', 'b']", doubles: "[1.0, 2.5]", texts: '["a", null]',
    list: `[1, "a", 'c', 2.0]`, map: '{"k"=[1]}', set: "['a', 'b']",
    queue: "[1, 2]", heap: "[1, 3]", builder: '"ab"', some: "Optional[1]", none: "Optional.empty",
    point: 'P{x=1, y="z"}', constant: "A", node: "N{val=4, next=N{val=5, next=null}}", run: "function lambda", abs: "function Math::abs", entry: "1=2", random: "Random",
  });
});

it("follows every kind of change to a collection", () => {
  const code = main(`List<Integer> a = new ArrayList<>(List.of(3, 1, 2));
Collections.sort(a);
a.add(0, 9);
a.remove(Integer.valueOf(2));
a.set(0, 7);
a.addAll(List.of(5));
Map<String, Integer> m = new HashMap<>();
m.put("x", 1);
m.merge("x", 2, Integer::sum);
m.put("y", 0);
m.remove("y");
m.computeIfAbsent("z", k -> 4);
for (var e : m.entrySet()) e.setValue(e.getValue() * 2);
Set<Integer> s = new HashSet<>(List.of(1, 2));
s.add(5);
s.removeIf(v -> v == 1);
Deque<Integer> q = new ArrayDeque<>();
q.push(1);
q.addLast(2);
q.pollFirst();
PriorityQueue<Integer> h = new PriorityQueue<>(List.of(4, 8));
h.add(1);
int[][] g = new int[2][2];
g[1][0] += 5;
int[] f = new int[3];
Arrays.fill(f, 2);
f[0]++;
StringBuilder b = new StringBuilder();
b.append(1).append('c').reverse();
a.subList(0, 1).clear();
Iterator<Integer> it = a.iterator();
it.next();
it.remove();`);
  expect(shown(code)).toMatchObject({ a: "[3, 5]", m: '{"x"=6, "z"=8}', s: "[2, 5]", q: "[2]", h: "[1, 8, 4]", g: "[[0, 0], [5, 0]]", f: "[3, 2, 2]", b: '"c1"' });
});

describe("steps", () => {
  const lines = (body: string) => linePath(java(`void main() {\n${body}\n}`)).map((v) => v.line);
  it("follows the lines of a loop", () => {
    expect(lines("  int total = 0;\n  for (int i = 0; i < 4; i++) {\n    if (i == 1)\n      continue;\n    if (i == 2)\n      break;\n    total += i;\n  }\n  IO.println(total);")).toEqual([2, 3, 4, 6, 8, 3, 4, 5, 3, 4, 6, 7, 10]);
    expect(lines("  int i = 0;\n  while (i < 2) {\n    i++;\n  }\n  do {\n    i--;\n  } while (i > 0);")).toEqual([2, 3, 4, 3, 4, 3, 7, 8, 7, 8]);
  });

  it("counts steps like the other engines", () => {
    const { counts } = java("void main() {\n  for (int i : new int[] {0, 1, 2, 3, 4}) {\n    if (i == 1) continue;\n    if (i == 3) break;\n    IO.println(i);\n  }\n}");
    expect(counts).toMatchObject({ iterate: 4, break: 1, continue: 1, output: 2 });
  });

  it("continues an open line of output", () => {
    const trace = java('void main() {\n  IO.print("a ");\n  IO.println("b");\n  System.out.printf("%d\\n", 3);\n}');
    expect(trace.output).toEqual(["a b", "3"]);
    expect(last(trace).output).toEqual(["a b", "3"]);
  });

  it("keeps the output complete when the trace is cut short", () => {
    const trace = java("void main() {\n  int c = 0;\n  for (int i = 0; i < 9000; i++) c++;\n  IO.println(c);\n}");
    expect(trace).toMatchObject({ truncated: true, output: ["9000"] });
    expect(trace.steps).toHaveLength(10_000);
  });
});

describe("structures", () => {
  it("draws one list for all variables that point into it, with its cycle", () => {
    const [list, ...rest] = drawn(main("N c = new N(3), b = new N(2), a = new N(1);\na.next = b;\nb.next = c;\nc.next = b;\nN slow = b;", "class N { int data; N next; N(int data) { this.data = data; } }"));
    expect(rest).toEqual([]);
    const { nodes, edges } = nodesOf(list);
    expect(nodes.map((n) => [n.label, n.x])).toEqual([["1", 0], ["2", 1], ["3", 2]]);
    expect(nodes[1].names).toEqual(["b", "slow"]);
    expect(edges.map((e) => [e.from, e.to])).toEqual([[0, 1], [1, 2], [2, 1]]);
  });

  it("keeps left and right apart in a binary tree", () => {
    const tree = main("T root = new T(5);\nroot.right = new T(8);\nroot.right.left = new T(6);", "class T { int key; T left, right; T(int key) { this.key = key; } }");
    expect(Object.fromEntries(nodesOf(drawn(tree)[0]).nodes.map((n) => [n.label, [n.x, n.y]]))).toEqual({ 5: [0, 0], 6: [1, 2], 8: [2, 1] });
  });

  it("draws a trie by letters, from a map or an array", () => {
    const insert = (step: string) => `T root = new T();\nfor (String w : List.of("an", "at")) {\n  T cur = root;\n  for (char ch : w.toCharArray()) {\n    ${step}\n  }\n  cur.isEnd = true;\n}`;
    const map = main(insert("cur = cur.children.computeIfAbsent(ch, k -> new T());"), "class T { Map<Character, T> children = new HashMap<>(); boolean isEnd; }");
    const array = main(insert("if (cur.children[ch - 'a'] == null) cur.children[ch - 'a'] = new T();\n    cur = cur.children[ch - 'a'];"), "class T { T[] children = new T[26]; boolean isEnd; }");
    for (const code of [map, array]) expect(nodesOf(drawn(code)[0]).nodes.map((n) => n.label).sort()).toEqual(["", "a", "n\u2713", "t\u2713"]);
  });

  it("draws graphs, heaps, tables and collections", () => {
    expect(nodesOf(drawn(main("List<List<Integer>> graph = List.of(List.of(1, 2), List.of(2), List.of());"))[0]).edges).toHaveLength(3);
    expect(nodesOf(drawn(main("List<List<int[]>> graph = List.of(List.of(new int[] {1, 4}), List.of());"))[0]).edges[0]).toMatchObject({ label: "4" });
    expect(nodesOf(drawn(main("PriorityQueue<Integer> heap = new PriorityQueue<>(List.of(1, 3, 2, 7));"))[0]).edges.map((e) => [e.from, e.to])).toEqual([[1, 0], [2, 0], [3, 1]]);
    expect(nodesOf(drawn(main("int[] parent = {1, 1, 1, 3};"))[0]).edges.map((e) => [e.from, e.to])).toEqual([[0, 1], [2, 1]]);
    expect(drawn(main("int[][] dp = {{1, 1}, {1, 2}};"))[0]).toMatchObject({ kind: "table", rows: [["1", "1"], ["1", "2"]] });
    expect(drawn(main("char[][] board = {{'a', '.'}};"))[0]).toMatchObject({ kind: "table", rows: [["'a'", "'.'"]] });
    expect(drawn(main('Map<String, Integer> d = new TreeMap<>(Map.of("a", 2));'))[0]).toMatchObject({ kind: "pairs", pairs: [['"a"', "2"]] });
    expect(drawn(main("Set<Integer> s = new HashSet<>(List.of(4, 5));"))[0]).toMatchObject({ kind: "cells", cells: ["4", "5"] });
    expect(drawn(main("Deque<Integer> q = new ArrayDeque<>(List.of(1, 2));"))[0]).toMatchObject({ kind: "cells", cells: ["1", "2"] });
    expect(drawn(main("boolean[] seen = {true, false};"))[0]).toMatchObject({ kind: "cells", cells: ["true", "false"] });
  });
});

it("survives a trip through a worker message", () => {
  const trace = java(main("Map<Double, Long> d = new HashMap<>();\nd.put(Double.NaN, 1L << 60);\nRunnable f = () -> IO.println(-0.0);\nf.run();"));
  expect(last(structuredClone(trace))).toEqual(last(trace));
});

describe("replaying a whole program ends in the state the program ended in", () => {
  const programs = ["phase-01-05", "phase-06-10", "semantics", "library"].flatMap((f) => corpus(`java/${f}.txt`));
  it.each(programs)("$name", ({ code }) => {
    const trace = java(code);
    const state = last(trace);
    expect(trace.truncated).toBe(false);
    expect(state.output).toEqual(trace.output);
    if (!trace.error) expect(state.frames).toEqual([]);
    const ids = new Set(state.heap.map((o) => o.id));
    for (const o of state.heap)
      for (const v of [...(o.items ?? []), ...(o.entries ?? []).flat()])
        if (typeof v === "object" && v !== null && "ref" in v) expect(ids).toContain(v.ref);
    for (const { structures } of viewTrace(trace, 300))
      for (const s of structures)
        if (s.kind === "nodes") {
          expect(s.nodes.every((n) => Number.isFinite(n.x) && Number.isFinite(n.y))).toBe(true);
          expect(s.edges.every((e) => s.nodes[e.from] && s.nodes[e.to])).toBe(true);
        }
  });
});

import { describe, expect, it } from "vitest";
import { run, type State, stateAt, type Trace } from "@/engine";
import { loadEngine } from "@/engine/load";
import { linePath } from "@/engine/path";
import type { Structure } from "@/engine/structures";
import { viewTrace, visitsOf } from "@/engine/visits";
import { corpus } from "../node";

const go = (code: string) => run(code, { language: "go" });
/** The body of main begins on line 2, after one line of declarations. */
const main = (body: string, before = "") => `${before}; func main() {\n${body}\n}`.replace(/^; /, "");
const last = (trace: Trace) => stateAt(trace, trace.steps.length - 1);
/** Before `end`, which leaves the scope of main. */
const atEnd = (trace: Trace) => stateAt(trace, linePath(trace).at(-1)!.step);
const variables = (state: State) => state.scopes.flatMap((s) => s.bindings.map((b) => [b.name, b.value]));
const shown = (body: string, before?: string) => {
  const names = body.split("\n").flatMap((l) => /^var (\w+)|^(\w+(?:, \w+)*) :=/.exec(l)?.slice(1).filter(Boolean)[0].split(", ") ?? []);
  const code = main(`${body}\n${names.length ? `${names.map(() => "_").join(", ")} = ${names.join(", ")}` : ""}`, before);
  expect(go(code).error).toBeUndefined();
  return Object.fromEntries(visitsOf(code, "go").at(-1)!.variables.map((v) => [v.name, v.value]));
};
const drawn = (body: string, before = "", keep = "") => {
  const trace = go(main(`${body}\n${keep}`, before));
  expect(trace.error).toBeUndefined();
  return viewTrace(trace).at(-1)!.structures;
};
const nodesOf = (s: Structure) => (s.kind === "nodes" ? s : expect.unreachable("not drawn as nodes"));

it("can be loaded on demand", async () => {
  const code = main("fmt.Println(7 / 2)");
  expect(go(code)).toMatchObject({ language: "go", output: ["3"] });
  const load = await loadEngine.go();
  expect(load(code)).toEqual(go(code));
});

it("runs a piece of a program or a whole one", () => {
  const whole = 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("hi")\n}\n';
  expect(go(whole)).toMatchObject({ output: ["hi"] });
  expect(go(whole.replaceAll("\n", "\r\n"))).toMatchObject({ output: ["hi"] });
  expect(run("func two() int { return 2 }", { language: "go", result: "two() + 1" })).toMatchObject({ result: { text: "3", key: "3" } });
  expect(run("var n = 4", { language: "go", result: "n, []string{`a b`}, nil" }).result?.text).toBe('4, ["a b"], nil');
});

describe("stateAt", () => {
  it("keeps shadowed variables in boxes of their own", () => {
    const trace = go(main("x := 1\n{\nx := 10\nx += 5\n}\nx++\nfmt.Println(x)", "var x = 0"));
    const inside = trace.steps.findIndex((s) => s.line === 5);
    const boxes = stateAt(trace, inside).scopes.flatMap((s) => s.bindings.filter((b) => b.name === "x").map((b) => [s.kind, b.value]));
    expect(boxes).toEqual([["global", 0], ["function", 1], ["block", 15]]);
    expect(variables(atEnd(trace))).toEqual([["x", 0], ["x", 2]]);
  });

  it("removes the variables of if, for and switch", () => {
    const trace = go(main("if a := 1; a > 0 {\nb := a\n_ = b\n}\nfor i := range 2 {\n_ = i\n}\nswitch c := 1; c {\ncase 1:\nd := c\n_ = d\n}\nend := 1\n_ = end"));
    expect(variables(atEnd(trace))).toEqual([["end", 1]]);
  });

  it("follows the call stack of a recursion", () => {
    const trace = go("func f(n int) int {\n\tif n == 0 {\n\t\treturn 0\n\t}\n\treturn 1 + f(n-1)\n}\nfunc main() {\n\tf(2)\n}");
    const base = trace.steps.findIndex((s) => s.kind === "return");
    expect(stateAt(trace, base).frames.map((f) => f.name)).toEqual(["main", "f", "f", "f"]);
    expect(trace.steps.filter((s) => s.kind === "return").map((s) => s.value)).toEqual([0, 1, 2]);
    expect(last(trace).frames).toEqual([]);
  });

  it("shares memory between slices and copies arrays", () => {
    const state = shown("a := []int{1, 2, 3}\nb := a[:2]\nb[0] = 9\nc := [2]int{1, 2}\nd := c\nd[0] = 7\nb = append(b, 5)");
    expect(state).toEqual({ a: "[9 2 5]", b: "[9 2 5]", c: "[1 2]", d: "[7 2]" });
  });

  it.each([
    ["sort.Ints(s)", "[7 5 9]"],
    ["sort.Slice(s, func(i, j int) bool { return s[i] < s[j] })", "[7 5 9]"],
    ["slices.Reverse(s)", "[7 2 5]"],
    ["fmt.Println(slices.Contains(s, 2), slices.Max(s))", "[7 2 9]"],
  ])("still follows a slice after %s", (call, s) => {
    expect(shown(`s := []int{5, 2, 9}\n${call}\ns[0] = 7`)).toEqual({ s });
  });

  it("copies structs and follows pointers", () => {
    const type = "type P struct { X int; N *P }";
    expect(shown("a := P{X: 1}\nb := a\nb.X = 2\np := &a\np.X = 5\nq := P{3, p}\nn := &q.X\n*n = 4", type)).toEqual({
      a: "{X:5 N:nil}",
      b: "{X:2 N:nil}",
      p: "{X:5 N:nil}",
      q: "{X:4 N:{X:5 N:nil}}",
      n: "&4",
    });
  });

  it("follows every kind of change", () => {
    const body = `s := []int{3, 1, 2}
sort.Ints(s)
s = append(s, 9, 8)
s = s[1:4]
copy(s, []int{7})
m := map[string][]int{"a": nil}
m["a"] = append(m["a"], 1)
m["b"] = []int{2}
m["b"][0]++
delete(m, "zz")
g := [][]int{{1}, nil}
g[0][0], g[1] = 5, []int{6}
r := map[rune]int{}
r['x']++
clear(r)
t := [2][2]int{}
t[1][0] = 4
x := 1
px := &x
*px += 2
l := list.New()
l.PushBack(1)
l.PushFront("z")
var sb strings.Builder
sb.WriteString("hi")
h := &H{5, 2}
heap.Init(h)
heap.Push(h, 1)`;
    const type =
      "type H []int; func (h H) Len() int { return len(h) }; func (h H) Less(i, j int) bool { return h[i] < h[j] }; func (h H) Swap(i, j int) { h[i], h[j] = h[j], h[i] }; func (h *H) Push(x any) { *h = append(*h, x.(int)) }; func (h *H) Pop() any { return nil }";
    expect(shown(body, type)).toEqual({
      s: "[7 3 9]",
      m: "map[\"a\":[1] \"b\":[3]]",
      g: "[[5] [6]]",
      r: "map[]",
      t: "[[0 0] [4 0]]",
      x: "3",
      px: "&3",
      l: '[{Value:"z"} {Value:1}]',
      sb: '{text:"hi"}',
      h: "&[1 5 2]",
    });
  });

  it("keeps a finished scope only while a closure needs it", () => {
    const code = "func make2() func() int {\n\tn := 0\n\treturn func() int {\n\t\tn++\n\t\treturn n\n\t}\n}\nfunc main() {\n\tnext := make2()\n\tnext()\n\tnext = nil\n\tfmt.Println()\n}";
    const trace = go(code);
    const at = (line: number) => stateAt(trace, linePath(trace).findLast((v) => v.line === line)!.step).scopes.filter((s) => !s.active);
    expect(at(5).flatMap((s) => s.bindings.map((b) => [b.name, b.value]))).toContainEqual(["n", 1]);
    expect(at(12)).toEqual([]);
  });

  it("continues an open line of output", () => {
    const trace = go(main('fmt.Print("a ")\nfmt.Println("b")\nfmt.Print("c\\nd")\nfmt.Println()\nfmt.Println()'));
    expect(trace.output).toEqual(["a b", "c\nd", ""]);
    expect(stateAt(trace, 0).output).toEqual(["a "]);
  });
});

describe("a trace as the learner sees it", () => {
  it("writes values the Go way", () => {
    const body = `flag, nothing, text := true, error(nil), "it's \\"é\\""
whole, half, tiny := 1.0, 0.5, 1e-7
var big uint64 = 1<<64 - 1
letter, b := 'a', byte(7)
var none []int
var empty map[string]int
nested := map[string][]any{"k": {1, "a b", nil}}
err := errors.New("bad")
wrapped := fmt.Errorf("w: %w", err)
f := strings.ToUpper
g := func() {}
var p *T
v := T{D: time(3)}
box := any(v)`;
    expect(shown(body, "type time int; type T struct { D time; s []string; m map[int]int; p *T }")).toEqual({
      flag: "true",
      nothing: "nil",
      text: '"it\'s \\"é\\""',
      whole: "1",
      half: "0.5",
      tiny: "1e-07",
      big: "18446744073709551615",
      letter: "97",
      b: "7",
      none: "[]",
      empty: "map[]",
      nested: 'map["k":[1 "a b" nil]]',
      err: '"bad"',
      wrapped: '"w: bad"',
      f: "func ToUpper",
      g: "func g",
      p: "nil",
      v: "{D:3 s:[] m:map[] p:nil}",
      box: "{D:3 s:[] m:map[] p:nil}",
    });
  });

  it("follows the lines of a loop", () => {
    const path = (body: string) => linePath(go(main(body))).map((v) => v.line);
    expect(path("total := 0\nfor i := 0; i < 4; i++ {\nif i == 1 {\ncontinue\n}\nif i == 3 {\nbreak\n}\ntotal += i\n}\nfmt.Println(total)")).toEqual([
      2, 3, 4, 7, 10, 3, 4, 5, 3, 4, 7, 10, 3, 4, 7, 8, 12,
    ]);
    expect(path("for i := range 2 {\nfmt.Println(i)\n}")).toEqual([2, 3, 2, 3]);
    expect(path("for range 2 {\nfmt.Println()\n}")).toEqual([2, 3, 2, 3]);
  });

  it("visits a call that changes nothing", () => {
    const code = main("s := map[int]bool{1: true}\nfor i := range 3 {\ndelete(s, 5)\nnothing(i)\nfmt.Print()\nclear(s)\n}", "func nothing(int) {}");
    const path = linePath(go(code)).map((v) => v.line);
    for (const line of [4, 5, 6, 7]) expect(path.filter((l) => l === line)).toHaveLength(3);
  });

  it("names the running calls and leaves out functions", () => {
    const code = "type S struct{ n int }\nfunc (s *S) Add(k int) {\n\ts.n += k\n}\nfunc main() {\n\ts := S{}\n\ts.Add(4)\n\tdouble := func(x int) int {\n\t\treturn x * 2\n\t}\n\tfmt.Println(double(s.n))\n}";
    const visits = visitsOf(code, "go");
    const method = visits.find((v) => v.line === 3)!;
    expect(method.calls).toEqual(["main", "S.Add"]);
    expect(method.variables).toMatchObject([
      { name: "s", value: "{n:4}", scope: "main" },
      { name: "s", value: "{n:4}", scope: "S.Add" },
      { name: "k", value: "4", scope: "S.Add" },
    ]);
    expect(visits.find((v) => v.line === 9)!.calls).toEqual(["main", "double"]);
  });

  it("does not show the inside of the library", () => {
    const code = main("xs := []int{2, 1}\nslices.SortFunc(xs, func(a, b int) int { return a - b })\nfmt.Println(slices.Index(xs, 2), strings.TrimLeft(\"xa\", \"x\"))");
    const trace = go(code);
    expect(trace.output).toEqual(["1 a"]);
    expect(new Set(trace.steps.map((s) => s.line))).toEqual(new Set([2, 3, 4, 5]));
    const frames = trace.steps.flatMap((_, i) => stateAt(trace, i).frames.map((f) => f.name));
    expect(new Set(frames)).toEqual(new Set(["main", "func"]));
  });

  it("counts steps like the other engines", () => {
    const { counts } = go(main("for i := range 5 {\nif i == 1 {\ncontinue\n}\nif i == 3 {\nbreak\n}\nfmt.Print(i)\n}"));
    expect(counts).toMatchObject({ iterate: 4, break: 1, continue: 1, output: 2 });
  });

  it("keeps the output complete when the trace is cut short", () => {
    const trace = go(main("c := 0\nfor range 9000 {\nc++\n}\nfmt.Println(c)"));
    expect(trace).toMatchObject({ truncated: true, output: ["9000"] });
    expect(trace.steps).toHaveLength(10_000);
  });

  it("records an append without the whole slice", () => {
    const changes = go(main("xs := []int{}\nfor i := range 2000 {\nxs = append(xs, i)\n}")).steps.flatMap((s) => s.changes);
    expect(changes.filter((c) => c.op === "heap").length).toBeLessThan(20);
  });
});

describe("structures", () => {
  const node = "type Node struct { Val int; Next *Node }";
  it("draws one list for all variables that point into it, with its cycle", () => {
    const [list, ...rest] = drawn("c := &Node{Val: 3}\nb := &Node{2, c}\na := &Node{1, b}\nc.Next = b\nslow := b\n_, _ = a, slow", node);
    expect(rest).toEqual([]);
    const { nodes, edges } = nodesOf(list);
    expect(nodes.map((n) => [n.label, n.x])).toEqual([["1", 0], ["2", 1], ["3", 2]]);
    expect(nodes[1].names).toEqual(["b", "slow"]);
    expect(edges.map((e) => [e.from, e.to])).toEqual([[0, 1], [1, 2], [2, 1]]);
  });

  it("keeps left and right apart in a binary tree", () => {
    for (const [fields, val] of [["Val int; Left, Right *T", "Val"], ["value int; left, right *T", "value"]]) {
      const right = fields.includes("Right") ? ["Left", "Right"] : ["left", "right"];
      const root = `root := &T{${val}: 5, ${right[1]}: &T{${val}: 8, ${right[0]}: &T{${val}: 6}}}\n_ = root`;
      const at = Object.fromEntries(nodesOf(drawn(root, `type T struct { ${fields} }`)[0]).nodes.map((n) => [n.label, [n.x, n.y]]));
      expect(at).toEqual({ 5: [0, 0], 6: [1, 2], 8: [2, 1] });
    }
  });

  it("draws a trie by letters", () => {
    const maps = 'root := &T{next: map[rune]*T{}}\nfor _, w := range []string{"at", "an"} {\ncur := root\nfor _, r := range w {\nif cur.next[r] == nil {\ncur.next[r] = &T{next: map[rune]*T{}}\n}\ncur = cur.next[r]\n}\ncur.end = true\n}\nfmt.Println()';
    expect(nodesOf(drawn(maps, "type T struct { next map[rune]*T; end bool }")[0]).nodes.map((n) => n.label)).toEqual(["", "a", "t✓", "n✓"]);
    const arrays = "root := &T{}\nroot.children[0] = &T{}\nroot.children[0].children[19] = &T{isEnd: true}\nfmt.Println()";
    expect(nodesOf(drawn(arrays, "type T struct { children [26]*T; isEnd bool }")[0]).nodes.map((n) => n.label)).toEqual(["", "a", "t✓"]);
  });

  it("draws graphs, heaps, tables and collections", () => {
    const one = (type: string, value: string, name = "x") => drawn(`${name} := ${type}${value}\n_ = ${name}`);
    expect(nodesOf(one("[][]int", "{{1, 2}, {2}, {}}", "graph")[0]).edges).toHaveLength(3);
    expect(nodesOf(one("[][]int", "{{1, 2}, {2}, nil}", "adj")[0]).edges).toHaveLength(3);
    expect(nodesOf(one("[][][2]int", "{{{1, 4}}, {}}", "graph")[0]).edges[0]).toMatchObject({ label: "4" });
    expect(nodesOf(one("[]int", "{1, 3, 2, 7}", "heap")[0]).edges.map((e) => [e.from, e.to])).toEqual([[1, 0], [2, 0], [3, 1]]);
    expect(nodesOf(one("[]int", "{1, 1, 1, 3}", "parent")[0]).edges.map((e) => [e.from, e.to])).toEqual([[0, 1], [2, 1]]);
    expect(one("[][]int", "{{1, 1}, {1, 2}}", "dp")[0]).toMatchObject({ kind: "table", rows: [["1", "1"], ["1", "2"]] });
    expect(one("[2][2]int", "{{1, 1}, {1, 2}}", "dp")[0]).toMatchObject({ kind: "table", rows: [["1", "1"], ["1", "2"]] });
    expect(one("map[string]int", '{"a": 2}')[0]).toMatchObject({ kind: "pairs", pairs: [['"a"', "2"]] });
    expect(one("[]bool", "{true, false}")[0]).toMatchObject({ kind: "cells", cells: ["true", "false"] });
  });
});

it("survives a trip through a worker message", () => {
  const trace = go(main("m := map[string]any{\"a\": nil, \"b\": uint64(1<<63)}\nf := func() any { return m }\nfmt.Println(f(), &struct{ x []int }{})"));
  expect(last(structuredClone(trace))).toEqual(last(trace));
});

describe("replaying a whole program ends in the state the program ended in", () => {
  it.each(["phase-01-05", "phase-06-10", "semantics"].flatMap((f) => corpus(`go/${f}.txt`)))("$name", ({ code }) => {
    const trace = go(code);
    const state = last(trace);
    expect(state.output).toEqual(trace.truncated ? expect.anything() : trace.output);
    if (!trace.truncated) {
      expect(state.frames).toEqual([]);
      expect(state.scopes.filter((s) => s.active)).toHaveLength(1);
    }
    for (const step of [Math.floor(trace.steps.length / 2), linePath(trace).at(-1)!.step]) {
      const { heap } = stateAt(trace, step);
      const ids = new Set(heap.map((o) => o.id));
      for (const o of heap)
        for (const v of [...(o.items ?? []), ...(o.entries ?? []).flat()])
          if (typeof v === "object" && v !== null && "ref" in v) expect(ids).toContain(v.ref);
    }
    for (const { structures } of viewTrace(trace, 200))
      for (const s of structures)
        if (s.kind === "nodes") {
          expect(s.nodes.every((n) => Number.isFinite(n.x) && Number.isFinite(n.y))).toBe(true);
          expect(s.edges.every((e) => s.nodes[e.from] && s.nodes[e.to])).toBe(true);
        }
  });
});

import { describe, expect, it } from "vitest";
import { run, type State, stateAt, type Trace } from "@/engine";
import { loadEngine } from "@/engine/load";
import { linePath } from "@/engine/path";
import type { Structure } from "@/engine/structures";
import { viewTrace, visitsOf } from "@/engine/visits";
import { corpus } from "../node";

const python = (code: string) => run(code, { language: "python" });
const last = (trace: Trace) => stateAt(trace, trace.steps.length - 1);
const variables = (state: State) => state.scopes.flatMap((s) => s.bindings.map((b) => [b.name, b.value]));
const shown = (code: string) => Object.fromEntries(visitsOf(code, "python").at(-1)!.variables.map((v) => [v.name, v.value]));
const drawn = (code: string) => viewTrace(python(code)).at(-1)!.structures;
const nodesOf = (s: Structure) => (s.kind === "nodes" ? s : expect.unreachable("not drawn as nodes"));

it("runs TypeScript unless told otherwise", async () => {
  expect(run("console.log(7 / 2);")).toMatchObject({ language: "typescript", output: ["3.5"] });
  expect(python("print(7 // 2)")).toMatchObject({ language: "python", output: ["3"] });
  const load = await loadEngine.python();
  expect(load("print(7 // 2)")).toEqual(python("print(7 // 2)"));
});

describe("stateAt", () => {
  it("has no block scope", () => {
    const trace = python("for i in range(2):\n    inner = i\nprint(inner)");
    expect(last(trace).scopes).toHaveLength(1);
    expect(variables(last(trace))).toEqual([["i", 1], ["inner", 1]]);
  });

  it("shows a local variable next to the global one it shadows", () => {
    const trace = python("x = 1\ndef f():\n    x = 10\n    x += 5\nf()\nx += 1");
    const inside = trace.steps.findIndex((s) => s.line === 4);
    const boxes = stateAt(trace, inside).scopes.map((s) => [s.kind, s.bindings.find((b) => b.name === "x")?.value]);
    expect(boxes).toEqual([["global", 1], ["function", 15]]);
    expect(variables(last(trace)).filter(([name]) => name === "x")).toEqual([["x", 2]]);
  });

  it("follows the call stack of a recursion", () => {
    const trace = python("def f(n):\n    if n == 0:\n        return 0\n    return 1 + f(n - 1)\nf(2)");
    const base = trace.steps.findIndex((s) => s.kind === "return");
    expect(stateAt(trace, base).frames.map((f) => f.name)).toEqual(["f", "f", "f"]);
    expect(trace.steps.filter((s) => s.kind === "return").map((s) => s.value)).toEqual([0, 1, 2]);
    expect(last(trace).frames).toEqual([]);
  });

  it("shares one list between two names", () => {
    const state = last(python("a = [1]\nb = a\nb.append(2)\na[0] = 9"));
    expect(variables(state)).toEqual([["a", { ref: 1 }], ["b", { ref: 1 }]]);
    expect(state.heap).toEqual([{ id: 1, kind: "array", items: [9, 2] }]);
  });

  it("keeps a finished scope only while a closure needs it", () => {
    const code = "def make():\n    n = 0\n    def tick():\n        nonlocal n\n        n += 1\n        return n\n    return tick\nnext_one = make()\nnext_one()";
    const kept = last(python(code)).scopes.filter((s) => !s.active);
    expect(kept.flatMap((s) => s.bindings.map((b) => [b.name, b.value]))).toContainEqual(["n", 1]);
    expect(last(python(`${code}\nnext_one = None`)).scopes.filter((s) => !s.active)).toEqual([]);
  });

  it("removes deleted variables", () => {
    expect(variables(last(python("a = 1\nb = 2\ndel a")))).toEqual([["b", 2]]);
    expect(variables(last(python("try:\n    1 / 0\nexcept ZeroDivisionError as e:\n    x = 1")))).toEqual([["x", 1]]);
  });

  it("continues an open line of output", () => {
    const trace = python("print('a', end=' ')\nprint('b')\nprint('c')");
    expect(last(trace).output).toEqual(["a b", "c"]);
    expect(stateAt(trace, 0).output).toEqual(["a "]);
  });

  it("follows every kind of change to a collection", () => {
    const code = `from collections import deque, Counter
import heapq
a = [3, 1, 2]
a.sort()
a.insert(0, 9)
a[1:3] = [7]
a.pop(0)
a += [5]
d = {"x": 1}
d["y"] = 2
del d["x"]
d.update(z=3)
s = {1, 2}
s.add(5)
s.discard(1)
s |= {9}
q = deque([1, 2], maxlen=2)
q.append(3)
q.appendleft(0)
h = [4, 8]
heapq.heappush(h, 1)
heapq.heappop(h)
c = Counter("aab")
c["a"] += 1
t = (1, "a")`;
    const trace = python(code);
    expect(trace.error).toBeUndefined();
    expect(shown(code)).toEqual({
      a: "[7, 3, 5]",
      d: "{'y': 2, 'z': 3}",
      s: "{9, 2, 5}",
      q: "deque([0, 2])",
      h: "[4, 8]",
      c: "{'a': 3, 'b': 1}",
      t: "(1, 'a')",
    });
  });
});

describe("a trace as the learner sees it", () => {
  it("writes values the Python way", () => {
    const code = `flag, nothing, text = True, None, "it's"
whole, half, big = 1.0, 0.5, 2 ** 70
one, empty, many = (1,), set(), range(3)
nested = {"k": [1, {"a"}], (1, 2): False}
class P:
    def __init__(self):
        self.x = 1
p = P()
f = len`;
    expect(shown(code)).toEqual({
      flag: "True",
      nothing: "None",
      text: `"it's"`,
      whole: "1.0",
      half: "0.5",
      big: "1180591620717411303424",
      one: "(1,)",
      empty: "set()",
      many: "range(0, 3)",
      nested: "{'k': [1, {'a'}], (1, 2): False}",
      p: "P(x=1)",
      f: "len",
    });
  });

  it("follows the lines of a loop", () => {
    const lines = (code: string) => linePath(python(code)).map((v) => v.line);
    expect(lines("total = 0\nfor i in range(4):\n    if i == 1:\n        continue\n    if i == 3:\n        break\n    total += i\nprint(total)")).toEqual([
      1, 2, 3, 5, 7, 2, 3, 4, 2, 3, 5, 7, 2, 3, 5, 6, 8,
    ]);
    expect(lines("i = 0\nwhile i < 2:\n    i += 1\nelse:\n    print(i)")).toEqual([1, 2, 3, 2, 3, 2, 5]);
    expect(lines("def f(n):\n    return n\n\n\nx = f(1)")).toEqual([5, 2, 5]);
  });

  it("names the running calls and leaves out functions, classes and imports", () => {
    const visits = visitsOf("import math\ndef twice(n):\n    return n * 2\nclass A:\n    pass\nr = twice(4)", "python");
    const inside = visits.find((v) => v.line === 3)!;
    expect(inside.calls).toEqual(["twice"]);
    expect(inside.variables).toMatchObject([{ name: "n", value: "4", scope: "twice" }]);
    expect(visits.at(-1)!.variables.map((v) => [v.name, v.value])).toEqual([["r", "8"]]);
  });

  it("counts steps like the other engine", () => {
    const { counts } = python("for i in range(5):\n    if i == 1:\n        continue\n    if i == 3:\n        break\n    print(i)");
    expect(counts).toMatchObject({ iterate: 4, break: 1, continue: 1, output: 2 });
  });

  it("keeps the output complete when the trace is cut short", () => {
    const trace = python("c = 0\nfor i in range(9000):\n    c += 1\nprint(c)");
    expect(trace).toMatchObject({ truncated: true, output: ["9000"] });
    expect(trace.steps).toHaveLength(10_000);
  });
});

describe("structures", () => {
  const node = "class Node:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n";
  it("draws one list for all variables that point into it, with its cycle", () => {
    const [list, ...rest] = drawn(`${node}c = Node(3)\nb = Node(2, c)\na = Node(1, b)\nc.next = b\nslow = b`);
    expect(rest).toEqual([]);
    const { nodes, edges } = nodesOf(list);
    expect(nodes.map((n) => [n.label, n.x])).toEqual([["1", 0], ["2", 1], ["3", 2]]);
    expect(nodes[1].names).toEqual(["b", "slow"]);
    expect(edges.map((e) => [e.from, e.to])).toEqual([[0, 1], [1, 2], [2, 1]]);
  });

  it("keeps left and right apart in a binary tree of objects or dicts", () => {
    const tree = "class T:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\nroot = T(5, None, T(8, T(6)))";
    const dicts = "leaf = lambda v, l=None, r=None: {'val': v, 'left': l, 'right': r}\nroot = leaf(5, None, leaf(8, leaf(6)))";
    for (const code of [tree, dicts]) {
      const structure = drawn(code).find((s) => s.name === "root")!;
      const at = Object.fromEntries(nodesOf(structure).nodes.map((n) => [n.label, [n.x, n.y]]));
      expect(at).toEqual({ 5: [0, 0], 6: [1, 2], 8: [2, 1] });
    }
  });

  it("draws a trie by letters", () => {
    const code = "class T:\n    def __init__(self):\n        self.children = {}\n        self.end = False\nroot = T()\nfor w in ('at', 'an'):\n    cur = root\n    for ch in w:\n        cur = cur.children.setdefault(ch, T())\n    cur.end = True\ncur = None";
    expect(nodesOf(drawn(code)[0]).nodes.map((n) => n.label)).toEqual(["", "a", "t✓", "n✓"]);
  });

  it("draws graphs, heaps, tables and collections", () => {
    expect(nodesOf(drawn("graph = [[1, 2], [2], []]")[0]).edges).toHaveLength(3);
    expect(nodesOf(drawn("graph = [[(1, 4)], []]")[0]).edges[0]).toMatchObject({ label: "4" });
    expect(nodesOf(drawn("heap = [1, 3, 2, 7]")[0]).edges.map((e) => [e.from, e.to])).toEqual([[1, 0], [2, 0], [3, 1]]);
    expect(nodesOf(drawn("parent = [1, 1, 1, 3]")[0]).edges.map((e) => [e.from, e.to])).toEqual([[0, 1], [2, 1]]);
    expect(drawn("dp = [[1, 1], [1, 2]]")[0]).toMatchObject({ kind: "table", rows: [["1", "1"], ["1", "2"]] });
    expect(drawn("d = {'a': 2}")[0]).toMatchObject({ kind: "pairs", pairs: [["'a'", "2"]] });
    expect(drawn("s = {4, 5}")[0]).toMatchObject({ kind: "cells", cells: ["4", "5"] });
    expect(drawn("from collections import deque\nq = deque([1, 2])")[0]).toMatchObject({ kind: "cells", cells: ["1", "2"] });
    expect(drawn("t = (True, None)")[0]).toMatchObject({ kind: "cells", cells: ["True", "None"] });
  });
});

it("survives a trip through a worker message", () => {
  const trace = python("d = {float('nan'): None, 2 ** 80: 1.0}\nf = lambda: d\nprint(-0.0, f())");
  expect(last(structuredClone(trace))).toEqual(last(trace));
});

describe("replaying a whole program ends in the state the program ended in", () => {
  const programs = ["phase-01-05", "phase-06-10", "semantics"].flatMap((f) => corpus(`python/${f}.txt`));
  it.each(programs)("$name", ({ code }) => {
    const trace = python(code);
    const state = last(trace);
    expect(trace.truncated).toBe(false);
    expect(state.output).toEqual(trace.output);
    expect(state.frames).toEqual([]);
    expect(state.scopes.filter((s) => s.active)).toHaveLength(1);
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

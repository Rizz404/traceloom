import { expect, it } from "vitest";
import { questions } from "@/content";
import { lessons } from "@/content/lessons";
import { run } from "@/engine";
import type { Structure } from "@/engine/structures";
import { viewTrace } from "@/engine/visits";

const last = (code: string) => viewTrace(run(code)).at(-1)!.structures;
const nodesOf = (s: Structure) => (s.kind === "nodes" ? s : expect.unreachable("not drawn as nodes"));

it("draws one list for all variables that point into it, with its cycle", () => {
  const [list, ...rest] = last(`const c = { value: 3, next: null };
const b = { value: 2, next: c };
const a = { value: 1, next: b };
c.next = b;
let slow = b;`);
  expect(rest).toEqual([]);
  const { nodes, edges } = nodesOf(list);
  expect(nodes.map((n) => [n.label, n.x])).toEqual([["1", 0], ["2", 1], ["3", 2]]);
  expect(nodes[1].names).toEqual(["b", "slow"]);
  expect(edges.map((e) => [e.from, e.to])).toEqual([[0, 1], [1, 2], [2, 1]]);
});

it("keeps left and right apart in a binary tree", () => {
  const { nodes } = nodesOf(last(`const root = { value: 5, left: null, right: { value: 8, left: { value: 6, left: null, right: null }, right: null } };`)[0]);
  const at = Object.fromEntries(nodes.map((n) => [n.label, [n.x, n.y]]));
  expect(at).toEqual({ 5: [0, 0], 6: [1, 2], 8: [2, 1] });
});

it("draws a trie by letters", () => {
  const { nodes } = nodesOf(last(`const root = { next: {}, end: false };
root.next["a"] = { next: {}, end: false };
root.next["a"].next["t"] = { next: {}, end: true };
root.next["a"].next["n"] = { next: {}, end: true };`)[0]);
  expect(nodes.map((n) => n.label)).toEqual(["", "a", "t✓", "n✓"]);
});

it("draws graphs, with weights and direction", () => {
  const directed = nodesOf(last("const graph = [[1, 2], [2], []];")[0]);
  expect(directed.edges).toEqual([[0, 1], [0, 2], [1, 2]].map(([from, to]) => ({ from, to, directed: true })));
  expect(nodesOf(last("const graph = [[1], [0]];")[0]).edges).toEqual([{ from: 0, to: 1, directed: false }]);
  expect(nodesOf(last("const graph = [[[1, 4]], []];")[0]).edges[0]).toMatchObject({ label: "4" });
  expect(last("const graph = [[5], []];")[0].kind).toBe("table");
});

it("draws a heap and a union find as trees next to their array", () => {
  const [heap, cells] = last("const heap = [1, 3, 2, 7];");
  expect(nodesOf(heap).edges.map((e) => [e.from, e.to])).toEqual([[1, 0], [2, 0], [3, 1]]);
  expect(cells).toMatchObject({ kind: "cells", cells: ["1", "3", "2", "7"] });
  expect(nodesOf(last("const parent = [1, 1, 1, 3];")[0]).edges.map((e) => [e.from, e.to])).toEqual([[0, 1], [2, 1]]);
});

it("draws tables, maps and sets, and cuts long arrays", () => {
  expect(last("const dp = [[1, 1], [1, 2]];")[0]).toMatchObject({ kind: "table", rows: [["1", "1"], ["1", "2"]] });
  expect(last('const m = new Map([["a", 2]]);')[0]).toMatchObject({ kind: "pairs", pairs: [['"a"', "2"]] });
  expect(last("const s = new Set([4, 5]);")[0]).toMatchObject({ kind: "cells", cells: ["4", "5"] });
  const [long] = last("const a = Array(500).fill(0);");
  expect(long).toMatchObject({ kind: "cells", cut: true });
  expect(long.kind === "cells" && long.cells.length).toBe(40);
});

it("gives every curated program finite positions and valid edges", () => {
  const programs = [
    ...lessons.flatMap((l) => l.sections.flatMap((s) => (s.code ? [s.code] : []))),
    ...questions.flatMap((q) => (q.task.type === "output" || q.task.type === "trace" ? [q.task.code] : [])),
  ];
  for (const code of programs)
    for (const { structures } of viewTrace(run(code), 1000))
      for (const s of structures)
        if (s.kind === "nodes") {
          if (!s.nodes.every((n) => Number.isFinite(n.x) && Number.isFinite(n.y))) expect.unreachable(code);
          if (!s.edges.every((e) => s.nodes[e.from] && s.nodes[e.to])) expect.unreachable(code);
        }
});

import { describe, expect, it } from "vitest";
import { run, type State, stateAt, type Trace } from "../../src/engine";
import { corpus } from "./node";

const last = (trace: Trace) => stateAt(trace, trace.steps.length - 1);
const variables = (state: State) =>
  state.scopes.flatMap((s) => s.bindings.map((b) => [b.name, b.value]));

describe("stateAt", () => {
  it("shows a shadowing variable as a separate binding", () => {
    const trace = run("let x = 1;\n{\n  let x = 10;\n  x += 5;\n}\nx++;");
    const inside = trace.steps.findIndex((s) => s.line === 4);
    const [outer, inner] = stateAt(trace, inside).scopes.flatMap((s) => s.bindings);
    expect([outer.value, inner.value]).toEqual([1, 15]);
    expect(outer.id).not.toBe(inner.id);
    expect(variables(last(trace))).toEqual([["x", 2]]);
  });

  it("goes back to any earlier step", () => {
    const trace = run("let n = 0;\nwhile (n < 3) {\n  n++;\n  console.log(n);\n}");
    const outputs = trace.steps.map((_, i) => stateAt(trace, i).output.length);
    expect(outputs).toEqual([...outputs].sort());
    expect(variables(stateAt(trace, 0))).toEqual([["n", 0]]);
    expect(last(trace).output).toEqual(["1", "2", "3"]);
  });

  it("follows the call stack of a recursion", () => {
    const trace = run("function f(n) {\n  if (n === 0) return 0;\n  return 1 + f(n - 1);\n}\nf(2);");
    const base = trace.steps.findIndex((s) => s.kind === "return");
    expect(stateAt(trace, base).frames.map((f) => f.name)).toEqual(["f", "f", "f"]);
    expect(trace.steps.filter((s) => s.kind === "return").map((s) => s.value)).toEqual([0, 1, 2]);
    expect(last(trace).frames).toEqual([]);
  });

  it("shares one array between two names", () => {
    const trace = run("const a = [1];\nconst b = a;\nb.push(2);\na[0] = 9;");
    const state = last(trace);
    expect(variables(state)).toEqual([["a", { ref: 1 }], ["b", { ref: 1 }]]);
    expect(state.heap).toEqual([{ id: 1, kind: "array", items: [9, 2] }]);
  });

  it("keeps a finished scope only while a closure needs it", () => {
    const code = "function make() {\n  let n = 0;\n  return () => ++n;\n}\nlet next = make();\nnext();";
    const kept = last(run(code)).scopes.filter((s) => !s.active);
    expect(kept.flatMap((s) => s.bindings.map((b) => [b.name, b.value]))).toEqual([["n", 1]]);
    expect(last(run(`${code}\nnext = null;`)).scopes.filter((s) => !s.active)).toEqual([]);
  });

  it("drops objects nothing refers to any more", () => {
    expect(last(run("let a = [1];\na = null;")).heap).toEqual([]);
  });

  it("shows this inside a constructor and a method", () => {
    const trace = run("class P {\n  constructor(public x: number) {}\n  up() { this.x++; }\n}\nconst p = new P(1);\np.up();");
    const step = trace.steps.findIndex((s) => s.name === "this.x" && s.line === 3);
    const state = stateAt(trace, step);
    const self = state.scopes.flatMap((s) => s.bindings).find((b) => b.name === "this");
    expect(state.heap.find((o) => o.id === (self?.value as { ref: number }).ref)).toMatchObject({
      name: "P",
      entries: [["x", 2]],
    });
  });
});

it("records break and continue as steps of their own", () => {
  const trace = run("for (let i = 0; i < 5; i++) {\n  if (i === 1) continue;\n  if (i === 3) break;\n  console.log(i);\n}");
  expect(trace.counts).toMatchObject({ break: 1, continue: 1, output: 2 });
  expect(trace.steps.filter((s) => s.kind === "break" || s.kind === "continue").map((s) => s.line)).toEqual([2, 3]);
});

it("survives a trip through a worker message", () => {
  const trace = run("const m = new Map([[NaN, undefined]]);\nconst f = () => m;\nconsole.log(-0, f());");
  expect(last(structuredClone(trace))).toEqual(last(trace));
});

describe("replaying a whole program ends in the state the program ended in", () => {
  it.each(["phase-01-05.txt", "phase-06-10.txt", "semantics.txt"].flatMap(corpus))(
    "$name",
    ({ code }) => {
      const trace = run(code);
      const state = last(trace);
      if (!trace.truncated) {
        expect(state.output).toEqual(trace.output);
        expect(state.frames).toEqual([]);
        expect(state.scopes.filter((s) => s.active)).toHaveLength(1);
      }
      const ids = new Set(state.heap.map((o) => o.id));
      for (const o of state.heap)
        for (const v of [...(o.items ?? []), ...(o.entries ?? []).flat()])
          if (typeof v === "object" && v !== null && "ref" in v) expect(ids).toContain(v.ref);
    },
  );
});

import { beforeAll, describe, expect, it } from "vitest";
import { run } from "@/engine";
import { corpus } from "../node";
import { mistakesInGo, printed, runInGo } from "./go";
import { randomProgram } from "./random";

const go = (code: string, trace = true) => run(code, { language: "go", trace });
const lines = (output: string[]) => output.join("\n").split("\n");

const files = ["go/phase-01-05.txt", "go/phase-06-10.txt", "go/semantics.txt"];
const programs = files.flatMap(corpus);
const mistakes = corpus("go/mistakes.txt").map(({ name, code }) => ({ name, code: `package main\n\nimport "fmt"\n\n${code}` }));
const random = Array.from({ length: 90 }, (_, seed) => ({ seed, code: randomProgram(seed) }));

// The compiler refuses some of the random programs, for example for a constant that does not fit.
let refused: ReturnType<typeof mistakesInGo>;
let real: Map<string, ReturnType<typeof runInGo>[number]>;
beforeAll(() => {
  refused = mistakesInGo([...mistakes, ...random].map((p) => p.code));
  const accepted = [...programs, ...random.filter((_, i) => !refused[mistakes.length + i])].map((p) => p.code);
  const results = runInGo(accepted);
  real = new Map(accepted.map((code, i) => [code, results[i]]));
}, 180_000);

describe("programs", () => {
  it.each(programs)("$name", ({ code }) => {
    const { output, error } = real.get(code)!;
    expect(error).toBeNull();
    const trace = go(code);
    expect(trace.error).toBeUndefined();
    expect(lines(trace.output)).toEqual(printed(output));
    // An order that Go leaves open would make this test pass or fail by chance.
    expect(trace.unstable).toBeUndefined();
    expect(go(code, false)).toMatchObject({ output: trace.output, counts: trace.counts, steps: [] });
  });
});

/** Go adds where the other declaration is, which the engine leaves out. Go 1.27 counts the results of a call, and names a multiple assignment. */
const main = (message: string) =>
  message
    .replace(/\n\t\S+\.go:\d+:\d+: .*$/, "")
    .replace(/ \((declared|first) at .*\)$/, "")
    .replace(/^cannot use (\d\w\w function result|f\(\)) /, "cannot use result ")
    .replace(/ in multiple assignment$/, " in assignment");

describe("mistakes", () => {
  it.each(mistakes.map((p, i) => ({ ...p, i })))("$name", ({ code, i }) => {
    const { line, message } = refused[i]!;
    const { error } = go(code);
    expect(error).toMatchObject({ kind: "syntax", line });
    expect(main(error!.message)).toBe(main(message));
  });
});

describe("random programs", () => {
  it.each(random.map((p, i) => ({ ...p, i })))("seed $seed", ({ code, i }) => {
    const mistake = refused[mistakes.length + i];
    const trace = go(code);
    if (mistake) return expect(trace.error).toMatchObject({ line: mistake.line, message: main(mistake.message) });
    if (trace.error?.kind === "unsupported") return expect(trace.error.message).toContain("with a float");
    expect(trace.error).toBeUndefined();
    if (!trace.unstable) expect(lines(trace.output)).toEqual(printed(real.get(code)!.output));
  });
});

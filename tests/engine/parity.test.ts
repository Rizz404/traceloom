import { describe, expect, it } from "vitest";
import { run } from "../../src/engine";
import { corpus, runInNode } from "./node";

describe.each(["phase-01-05.txt", "phase-06-10.txt", "semantics.txt"])("%s", (file) => {
  it.each(corpus(file))("$name", ({ code }) => {
    const node = runInNode(code);
    expect(node.error).toBeUndefined();
    const trace = run(code);
    expect(trace.error).toBeUndefined();
    expect(trace.output).toEqual(node.output);
    expect(run(code, { trace: false })).toMatchObject({
      output: node.output,
      counts: trace.counts,
      steps: [],
    });
  });
});

// Deterministic, so a failure can be reproduced from the test name.
function generator(seed: number) {
  const next = (n: number) => {
    seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
    return (seed >> 8) % n;
  };
  const value = (depth: number): string => {
    switch (next(depth > 3 ? 5 : 9)) {
      case 0:
        return String(next(2000) - 500);
      case 1:
        return JSON.stringify("lorem ipsum dolor".slice(0, next(17)));
      case 2:
        return ["null", "undefined", "true", "-0", "1.25"][next(5)];
      case 3:
      case 4:
        return String(next(10));
      case 5:
        return `{${Array.from({ length: next(6) }, (_, i) => `k${i}: ${value(depth + 1)}`).join(", ")}}`;
      case 6:
        return `new Set([${Array.from({ length: next(5) }, () => value(depth + 1)).join(", ")}])`;
      case 7:
        return `new Map([${Array.from({ length: next(4) }, (_, i) => `["${i}", ${value(depth + 1)}]`).join(", ")}])`;
      default:
        return `[${Array.from({ length: next(30) }, () => value(depth + 1)).join(", ")}]`;
    }
  };
  const numbers = () =>
    `[${Array.from({ length: next(130) }, () => next(10 ** (1 + next(6)))).join(", ")}]`;
  return { value, numbers };
}

describe("console.log prints like Node", () => {
  it.each(Array.from({ length: 40 }, (_, i) => i + 1))("seed %i", (seed) => {
    const { value, numbers } = generator(seed * 7919);
    const code = Array.from({ length: 10 }, () => `console.log([${value(0)}], ${value(0)});\nconsole.log(${numbers()});`).join("\n");
    const trace = run(code, { limits: { code: 1_000_000, text: 1_000_000 } });
    expect(trace.error).toBeUndefined();
    expect(trace.output).toEqual(runInNode(code).output);
  });
});

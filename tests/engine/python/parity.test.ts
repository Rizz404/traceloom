import { beforeAll, describe, expect, it } from "vitest";
import { run } from "@/engine";
import { corpus } from "../node";
import { printed, runInPython } from "./python";

const python = (code: string, trace = true) => run(code, { language: "python", trace });

describe.each(["python/phase-01-05.txt", "python/phase-06-10.txt", "python/semantics.txt"])("%s", (file) => {
  const programs = corpus(file);
  let real: ReturnType<typeof runInPython>;
  beforeAll(() => {
    real = runInPython(programs.map((p) => p.code));
  });

  it.each(programs.map((p, i) => ({ ...p, i })))("$name", ({ code, i }) => {
    expect(real[i].error).toBeNull();
    const trace = python(code);
    expect(trace.error).toBeUndefined();
    expect(printed(trace.output)).toBe(real[i].output);
    // An order that Python leaves open would make this test pass or fail by chance.
    expect(trace.unstable).toBeUndefined();
    expect(python(code, false)).toMatchObject({ output: trace.output, counts: trace.counts, steps: [] });
  });
});

// Deterministic, so a failure can be reproduced from the test name.
function generator(seed: number) {
  const next = (n: number) => {
    seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
    return (seed >> 8) % n;
  };
  const pick = (...options: (string | (() => string))[]) => {
    const option = options[next(options.length)];
    return typeof option === "string" ? option : option();
  };
  const list = (item: () => string, max: number) => Array.from({ length: next(max + 1) }, item).join(", ");
  const int = () => pick(() => String(next(20) - 8), () => String(next(2_000_000) - 1_000_000), "2**64", "-3**41", "True");
  const float = () => pick("0.0", "-0.0", "2.5", "-7.25", "0.1", "1e16", "1e-5", "1e300", () => String((next(1e6) + 0.5) / (1 + next(999))));
  const number = () => pick(int, int, float);
  const text = () => pick("''", "'a'", "'Hello World'", "' pad '", "'a,b,,c'", "\"it's\"", "'é😀x'", "'tab\\tnew\\n'", "'banana'");
  const part = () => pick("", () => String(next(12) - 6));
  const slice = () => `[${part()}:${part()}${pick("", ":", ":2", ":-1", ":-3")}]`;
  const value = (depth = 0): string =>
    pick(
      number,
      text,
      "None",
      ...(depth > 2
        ? []
        : [
            () => `[${list(() => value(depth + 1), 5)}]`,
            () => `(${list(() => value(depth + 1), 3)}${pick(",)", ")")}`.replace(/^\(,/, "("),
            () => `{${list(() => `${pick(int, text)}: ${value(depth + 1)}`, 3)}}`,
          ]),
    );
  const spec = () =>
    pick("", "<", ">", "^", "*^", "=") + pick("", "+") + pick("", "0") + pick("", "7", "15") + pick("", ",") + pick("", ".0", ".3") + pick("", "d", "f", "e", "g", "%", "s");
  const operator = () => pick("+", "-", "*", "/", "//", "%");
  const expression = () =>
    pick(
      () => `(${number()}) ${operator()} (${number()})`,
      () => `divmod(${number()}, ${number()})`,
      () => `round(${number()}, ${next(5) - 1})`,
      () => `(${number()}) ** ${next(4)}`,
      () => `(${number()}) ${pick("<", "<=", "==", "!=")} (${number()})`,
      () => `format(${pick(number, text)}, '${spec()}')`,
      () => `${text()}${slice()}`,
      () => `list(range(${next(20)}))${slice()}`,
      () => `range(${next(20)}, ${next(40) - 20}, ${pick("1", "-1", "3", "-2")})${slice()}`,
      () => `${text()}.split(${pick("", "','", "'a'", "None, 1", "'a', 1")})`,
      () => `sorted([${list(int, 8)}], reverse=${pick("True", "False")})`,
      () => `[*{${int()}, *[${list(() => String(next(120) - 20), 12)}]}]`,
      () => `set([${list(() => String(next(90)), 14)}]) ${pick("|", "&", "-", "^")} set([${list(() => String(next(90)), 14)}])`,
      () => `str(${value()}) + repr(${value()})`,
      () => `${value()} == ${value()}`,
    );
  return expression;
}

describe("random expressions", () => {
  const programs = Array.from({ length: 40 }, (_, seed) => {
    const expression = generator((seed + 1) * 7919);
    const tries = Array.from({ length: 30 }, () => `attempt(lambda: ${expression()})`);
    // Messages differ between versions of Python, kinds of errors do not.
    return `def attempt(fn):\n    try:\n        print(fn())\n    except Exception as e:\n        print(type(e).__name__)\n\n\n${tries.join("\n")}\n`;
  });
  let real: ReturnType<typeof runInPython>;
  beforeAll(() => {
    real = runInPython(programs);
  });
  it.each(programs.map((code, i) => ({ seed: i + 1, code, i })))("seed $seed", ({ code, i }) => {
    const { error, output } = python(code);
    expect(error).toBeUndefined();
    const calls = code.split("\n").filter((l) => l.startsWith("attempt"));
    const pairs = (text: string) => text.split("\n").map((line, at) => `${calls[at]} ${line}`);
    expect(pairs(output.join("\n"))).toEqual(pairs(real[i].output.slice(0, -1)));
  });
});

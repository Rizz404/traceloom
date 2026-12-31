import { beforeAll, describe, expect, it } from "vitest";
import { run } from "@/engine";
import { corpus } from "../node";
import { type Ran, runInJava } from "./java";

const java = (code: string, trace = true) => run(code, { language: "java", trace });
const programs = ["phase-01-05", "phase-06-10", "semantics", "library"].flatMap((f) => corpus(`java/${f}.txt`));
const refused = corpus("java/errors.txt");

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
  const int = (d = 0): string =>
    d > 3
      ? pick("i", "j", () => String(next(50)))
      : pick(
          "i",
          "j",
          "c",
          "b",
          () => String(next(2_000_000_000)),
          () => `(${int(d + 1)} ${pick("+", "-", "*", "/", "%", "&", "|", "^", "<<", ">>", ">>>")} ${int(d + 1)})`,
          () => `(int) (${number(d + 1)})`,
          () => `(${number(d + 1)} ${pick("<", ">=", "==", "!=")} ${number(d + 1)} ? ${int(d + 1)} : ${int(d + 1)})`,
          () => `(${text(d + 1)}).hashCode()`,
          () => `(${text(d + 1)}).compareTo(${text(d + 1)})`,
          () => `Math.${pick("max", "floorMod", "floorDiv")}(${int(d + 1)}, ${int(d + 1)})`,
        );
  const number = (d = 0): string =>
    d > 3
      ? int(d)
      : pick(
          () => int(d),
          "l",
          "x",
          "f",
          () => `(l ${pick("+", "*", "/", ">>>")} ${int(d + 1)})`,
          () => `(${number(d + 1)} ${pick("+", "-", "*", "/", "%")} x)`,
          () => `(f ${pick("+", "*", "/")} ${int(d + 1)})`,
          () => `(float) (${number(d + 1)})`,
          () => `(long) (${number(d + 1)})`,
          () => `Math.${pick("sqrt", "floor", "abs", "rint")}(${number(d + 1)})`,
        );
  const text = (d = 0): string =>
    d > 3
      ? "s"
      : pick(
          "s",
          '"a,b,,c"',
          () => `(${text(d + 1)} + ${number(d + 1)})`,
          () => `(${number(d + 1)} + ${text(d + 1)} + c)`,
          () => `(${text(d + 1)}).${pick("toUpperCase()", "replace('a', 'x')", "repeat(2)", "trim()")}`,
          () => `String.format("%${pick("d", "6d|", "-6d|", "08d", ",d", "x")}", ${int(d + 1)})`,
          () => `String.format("%${pick(".2f", "10.3f", ".0f", ".1e")}", (double) (${number(d + 1)}))`,
        );
  const keys = (n: number) => Array.from({ length: n }, () => String(next(400) * (next(2) ? 1 : -37))).join(", ");
  return () =>
    pick(
      number,
      number,
      text,
      () => `new HashSet<>(Arrays.asList(${keys(1 + next(20))}))`,
      () => `new PriorityQueue<>(Arrays.asList(${keys(1 + next(12))}))`,
      () => `Arrays.asList(${keys(4)}).stream().collect(java.util.stream.Collectors.groupingBy(v -> ("k" + v % ${2 + next(9)}).repeat(${1 + next(2)})))`,
    );
}

const random = Array.from({ length: 30 }, (_, i) => {
  const expression = generator((i + 1) * 7919);
  const tries = Array.from({ length: 25 }, () => `  attempt(() -> IO.println(${expression()}));`);
  return `import java.util.*;

int i = ${i}, j = ${i * 977 - 9000};
long l = ${i + 1}234567891L;
double x = ${i}.${i};
float f = ${i}.7f;
char c = 'q';
byte b = ${100 - i * 7};
String s = " Hello a";

void attempt(Runnable r) {
  try {
    r.run();
  } catch (RuntimeException e) {
    IO.println(e);
  }
}

void main() {
${tries.join("\n")}
}
`;
});

const real: Record<"programs" | "refused" | "random", Ran[]> = { programs: [], refused: [], random: [] };
// Starting Java is slow, so one process does everything.
beforeAll(() => {
  const all = runInJava([...programs.map((p) => p.code), ...refused.map((p) => p.code), ...random]);
  real.programs = all.splice(0, programs.length);
  real.refused = all.splice(0, refused.length);
  real.random = all;
}, 120_000);

const printed = (output: string[]) => output.map((line) => `${line}\n`).join("");

describe("programs", () => {
  it.each(programs.map((p, i) => ({ ...p, i })))("$name", ({ code, i }) => {
    const { refused, output, thrown } = real.programs[i];
    expect(refused).toBe("");
    const trace = java(code);
    expect(printed(trace.output)).toBe(output);
    expect(trace.error?.message ?? "").toBe(thrown);
    // An order that Java leaves open would make this test pass or fail by chance.
    expect(trace.unstable).toBeUndefined();
    expect(java(code, false)).toMatchObject({ output: trace.output, counts: trace.counts, steps: [] });
  });
});

describe("programs that javac refuses", () => {
  it.each(refused.map((p, i) => ({ ...p, i })))("$code", ({ code, i }) => {
    const [first] = real.refused[i].refused.split(":");
    expect(java(code).error).toMatchObject({ kind: "syntax", line: Number(first) });
  });
});

describe("random expressions", () => {
  it.each(random.map((code, i) => ({ code, i, seed: i + 1 })))("seed $seed", ({ code, i }) => {
    const { refused, output } = real.random[i];
    expect(refused).toBe("");
    const trace = java(code);
    expect(trace.error).toBeUndefined();
    expect(trace.output).toEqual(output.trimEnd().split("\n"));
  });
});

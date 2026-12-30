import { type RunError, run, type Snap, type State, stateAt, type Trace } from "@/engine";
import { linePath } from "@/engine/path";
import { parseFormula, sameNumber } from "./formula";

export type Growth = "constant" | "logarithmic" | "linear" | "linearithmic" | "quadratic" | "cubic" | "exponential";

/** The state right after `line` has run for the `visit`-th time, counted from 1. */
export interface Checkpoint {
  line: number;
  visit: number;
  variables: string[];
}

export interface TestCase {
  /** Source of the call, for example `twoSum([2, 7], 9)`. */
  call: string;
  /** Source of the expected value. */
  expected: string;
  hidden?: boolean;
}

/** What grading needs to know about a question. Wording and theory live elsewhere. */
export type Task =
  | { type: "choice"; answers: number[] }
  | { type: "output"; code: string }
  | { type: "trace"; code: string; checkpoints: Checkpoint[] }
  /** Counts the console.log calls of `code` followed by `call`, where `call` contains `n`. */
  | { type: "complexity"; code: string; call: string; n: number; formula: string; growth: Growth }
  | { type: "code"; tests: TestCase[] };

export type Answer =
  | { type: "choice"; picked: (number | null)[] }
  | { type: "output"; text: string }
  | { type: "trace"; values: string[][] }
  | { type: "complexity"; count: string; formula: string; growth: Growth | null }
  | { type: "code"; code: string };

export interface Part {
  correct: boolean;
  given: string;
  expected: string;
  /** Trace step that shows the expected value. */
  step?: number;
  hidden?: boolean;
  error?: RunError;
  /** A value of `n` where the given formula and the program disagree. */
  counterexample?: { n: number; given: number; expected: number };
}

export interface Grade {
  /** All parts are correct. Only this counts towards the round score. */
  correct: boolean;
  parts: Part[];
}

export const roundScore = (grades: Grade[]): number => grades.filter((g) => g.correct).length;

const finish = (parts: Part[]): Grade => ({ correct: parts.every((p) => p.correct), parts });

export function grade(task: Task, answer: Answer): Grade {
  if (task.type === "choice" && answer.type === "choice")
    return finish(
      task.answers.map((expected, i) => ({
        correct: answer.picked[i] === expected,
        given: String(answer.picked[i] ?? ""),
        expected: String(expected),
      })),
    );
  if (task.type === "output" && answer.type === "output") return gradeOutput(task.code, answer.text);
  if (task.type === "trace" && answer.type === "trace")
    return gradeTrace(task.code, task.checkpoints, answer.values);
  if (task.type === "complexity" && answer.type === "complexity") return gradeComplexity(task, answer);
  if (task.type === "code" && answer.type === "code")
    return finish(task.tests.map((test) => runTest(answer.code, test)));
  throw new Error(`A ${answer.type} answer does not fit a ${task.type} question`);
}

/** Runs code that belongs to a question. A failure there is a content bug, not a wrong answer. */
function runKey(code: string): Trace {
  const trace = run(code);
  if (trace.error) throw new Error(`Question code failed: ${trace.error.message}`);
  return trace;
}

function outputLines(text: string): string[] {
  const lines = text.replaceAll("\r\n", "\n").split("\n").map((l) => l.trimEnd());
  while (lines.length && lines.at(-1) === "") lines.pop();
  return lines;
}

function gradeOutput(code: string, text: string): Grade {
  const trace = runKey(code);
  const given = outputLines(text);
  const expected = outputLines(trace.output.join("\n"));
  const printed = trace.steps.flatMap((s, step) =>
    s.kind === "output" ? String(s.value).split("\n").map(() => step) : [],
  );
  return finish(
    Array.from({ length: Math.max(given.length, expected.length) }, (_, i) => ({
      correct: given[i] === expected[i],
      given: given[i] ?? "",
      expected: expected[i] ?? "",
      step: printed[i],
    })),
  );
}

/** Writes a recorded value the way a learner types it, for example `[1, "a"]`. */
function write(value: Snap, state: State, seen: number[] = []): string {
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value !== "object" || value === null) return String(value);
  if ("native" in value) return value.native;
  const object = state.heap.find((o) => o.id === value.ref);
  if (!object || seen.includes(value.ref)) return "...";
  const inner = (v: Snap) => write(v, state, [...seen, value.ref]);
  if (object.items) return `[${object.items.map(inner).join(", ")}]`;
  const entries = object.entries ?? [];
  return `{${entries.map(([k, v]) => `${typeof k === "string" ? k : inner(k)}: ${inner(v)}`).join(", ")}}`;
}

/** Quotes and spacing are not what a trace table tests. */
const loose = (text: string) => text.replace(/["'`\s]/g, "");

function gradeTrace(code: string, checkpoints: Checkpoint[], values: string[][]): Grade {
  const trace = runKey(code);
  const path = linePath(trace);
  return finish(
    checkpoints.flatMap(({ line, visit, variables }, row) => {
      const step = path.filter((v) => v.line === line)[visit - 1]?.step;
      if (step === undefined) throw new Error(`Line ${line} does not run ${visit} times`);
      const state = stateAt(trace, step);
      return variables.map((name, column) => {
        const expected = write(lookup(state, trace.steps[step].scope, name), state);
        const given = values[row]?.[column] ?? "";
        return { correct: given.trim() !== "" && loose(given) === loose(expected), given, expected, step };
      });
    }),
  );
}

/** Finds the binding the program itself would use, so shadowed names stay apart. */
function lookup(state: State, from: number, name: string): Snap {
  let scope = state.scopes.find((s) => s.id === from);
  while (scope) {
    const binding = scope.bindings.find((b) => b.name === name);
    if (binding) return binding.value;
    const { parent } = scope;
    scope = state.scopes.find((s) => s.id === parent);
  }
  throw new Error(`${name} does not exist at this checkpoint`);
}

const SAMPLES = [1, 2, 3, 4, 5, 6, 7, 8];

function gradeComplexity(
  task: Extract<Task, { type: "complexity" }>,
  answer: Extract<Answer, { type: "complexity" }>,
): Grade {
  const count = (n: number) => runKey(`${task.code}\n{ const n = ${n}; ${task.call}; }`).output.length;
  const key = parseFormula(task.formula);
  if (!key) throw new Error(`Bad formula key: ${task.formula}`);
  const counted = [...new Set([...SAMPLES, task.n])].map((n) => ({ n, expected: count(n) }));
  for (const { n, expected } of counted)
    if (!sameNumber(key(n), expected)) throw new Error(`The formula key is wrong for n = ${n}`);

  const expected = count(task.n);
  const formula = parseFormula(answer.formula);
  // Larger values catch formulas that only happen to match the small ones.
  const miss =
    formula &&
    [...counted, ...[50, 101].map((n) => ({ n, expected: key(n) }))].find(
      (s) => !sameNumber(formula(s.n), s.expected),
    );
  return finish([
    {
      correct: answer.count.trim() !== "" && Number(answer.count) === expected,
      given: answer.count,
      expected: String(expected),
    },
    {
      correct: Boolean(formula) && !miss,
      given: answer.formula,
      expected: task.formula,
      ...(formula && miss && { counterexample: { ...miss, given: formula(miss.n) } }),
    },
    { correct: answer.growth === task.growth, given: answer.growth ?? "", expected: task.growth },
  ]);
}

/**
 * Two views of a value: JSON shows full depth, console.log keeps apart what JSON
 * merges, such as undefined and null or a Map and an object.
 */
const show = (source: string) => `{ const $value = (${source}); console.log($value); console.log(JSON.stringify([$value])); }`;

function runTest(code: string, { call, expected, hidden }: TestCase): Part {
  const key = runKey(show(expected)).output;
  const { output, error } = run(`${code}\n${show(call)}`, { trace: false });
  const result = error ? [] : output.slice(-2);
  return {
    correct: !error && result.join("\n") === key.join("\n"),
    given: result[0] ?? "",
    expected: key[0],
    ...(hidden && { hidden }),
    ...(error && { error }),
  };
}

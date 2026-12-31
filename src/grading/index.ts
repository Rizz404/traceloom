import { type Language, type RunError, run, type State, stateAt, type Trace } from "@/engine";
import type { BindingState } from "@/engine/trace";
import { linePath } from "@/engine/path";
import { writeValue } from "@/engine/visits";
import { parseFormula, sameNumber } from "./formula";
import { labelMistakes, type MistakeLabel } from "./labels";
import { gradingOf } from "./languages";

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

/**
 * What grading needs to know about a question. Wording and theory live elsewhere.
 * `language` is the language of all code in the question, TypeScript when absent.
 */
export type Task = { language?: Language } & (
  | { type: "choice"; answers: number[] }
  /** `checkpoints` make an unscored trace table next to the question. */
  | { type: "output"; code: string; checkpoints?: Checkpoint[]; traceRequired?: boolean }
  | { type: "trace"; code: string; checkpoints: Checkpoint[] }
  /** Counts the console.log or print calls of `code` followed by `call`, where `call` contains `n`. */
  | { type: "complexity"; code: string; call: string; n: number; formula: string; growth: Growth }
  | { type: "code"; tests: TestCase[] }
);

export type Answer =
  | { type: "choice"; picked: (number | null)[] }
  | { type: "output"; text: string; trace?: string[][] }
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
  /** Recognized mistakes. Absent when nothing clear was found. */
  labels?: MistakeLabel[];
  /** The trace table next to an output question. It never changes the score. */
  trace?: Part[];
}

export const roundScore = (grades: Grade[]): number => grades.filter((g) => g.correct).length;

const finish = (parts: Part[]): Grade => ({ correct: parts.every((p) => p.correct), parts });

export function grade(task: Task, answer: Answer): Grade {
  const result = check(task, answer);
  const labels = labelMistakes(task, answer, result.parts);
  let trace: Part[] | undefined;
  if (task.type === "output" && task.checkpoints && answer.type === "output" && answer.trace?.flat().some((v) => v.trim())) {
    const { language, code, checkpoints } = task;
    const table = { type: "trace" as const, language, code, checkpoints };
    trace = gradeTrace(table, answer.trace).parts;
    labels.push(...labelMistakes(table, { type: "trace", values: answer.trace }, trace));
  }
  return { ...result, ...(labels.length && { labels: [...new Set(labels)] }), ...(trace && { trace }) };
}

function check(task: Task, answer: Answer): Grade {
  if (task.type === "choice" && answer.type === "choice")
    return finish(
      task.answers.map((expected, i) => ({
        correct: answer.picked[i] === expected,
        given: String(answer.picked[i] ?? ""),
        expected: String(expected),
      })),
    );
  if (task.type === "output" && answer.type === "output") return gradeOutput(runKey(task.code, task.language), answer.text);
  if (task.type === "trace" && answer.type === "trace")
    return gradeTrace(task, answer.values);
  if (task.type === "complexity" && answer.type === "complexity") return gradeComplexity(task, answer);
  if (task.type === "code" && answer.type === "code")
    return finish(task.tests.map((test) => runTest(answer.code, test, task.language)));
  throw new Error(`A ${answer.type} answer does not fit a ${task.type} question`);
}

/** Runs code that belongs to a question. A failure there is a content bug, not a wrong answer. */
function sound<T extends { error?: RunError }>(result: T): T {
  if (result.error) throw new Error(`Question code failed: ${result.error.message}`);
  return result;
}

function runKey(code: string, language?: Language): Trace {
  const trace = sound(run(code, { language }));
  if (trace.unstable) throw new Error("Question code prints something the language leaves open, such as the order of a set of strings");
  return trace;
}

function outputLines(text: string): string[] {
  const lines = text.replaceAll("\r\n", "\n").split("\n").map((l) => l.trimEnd());
  while (lines.length && lines.at(-1) === "") lines.pop();
  return lines;
}

/** For every printed line the step that finished it. */
function printedAt(trace: Trace): number[] {
  const steps: number[] = [];
  trace.steps.forEach(({ changes }, step) => {
    for (const c of changes) {
      if (c.op !== "output") continue;
      if (c.join) steps.pop();
      steps.push(...c.text.split("\n").map(() => step));
    }
  });
  return steps;
}

function gradeOutput(trace: Trace, text: string): Grade {
  const given = outputLines(text);
  const expected = outputLines(trace.output.join("\n"));
  const printed = printedAt(trace);
  return finish(
    Array.from({ length: Math.max(given.length, expected.length) }, (_, i) => ({
      correct: given[i] === expected[i],
      given: given[i] ?? "",
      expected: expected[i] ?? "",
      step: printed[i],
    })),
  );
}

function gradeTrace({ code, language, checkpoints }: Extract<Task, { type: "trace" }>, values: string[][]): Grade {
  const trace = runKey(code, language);
  const { loose } = gradingOf[trace.language];
  if (trace.varies)
    for (const order of [1, 2])
      if (JSON.stringify(expectedAt(run(code, { language, order }), checkpoints)) !== JSON.stringify(expectedAt(trace, checkpoints)))
        throw new Error("The checkpoints depend on something the language leaves open, such as the order of a map");
  const path = linePath(trace);
  return finish(
    checkpoints.flatMap(({ line, visit, variables }, row) => {
      const step = path.filter((v) => v.line === line)[visit - 1]?.step;
      if (step === undefined) throw new Error(`Line ${line} does not run ${visit} times`);
      const state = stateAt(trace, step);
      return variables.map((name, column) => {
        const binding = lookup(state, trace.steps[step].scope, name);
        if (!binding) throw new Error(`${name} does not exist at this checkpoint`);
        const expected = writeValue(binding.value, state);
        const given = values[row]?.[column] ?? "";
        return { correct: given.trim() !== "" && loose(given) === loose(expected), given, expected, step };
      });
    }),
  );
}

/** The values at the checkpoints, with null for what does not exist. */
function expectedAt(trace: Trace, checkpoints: Checkpoint[]): (string | null)[] {
  const path = linePath(trace);
  return checkpoints.flatMap(({ line, visit, variables }) => {
    const step = path.filter((v) => v.line === line)[visit - 1]?.step;
    const state = step === undefined ? null : stateAt(trace, step);
    return variables.map((name) => {
      const binding = state && lookup(state, trace.steps[step!].scope, name);
      return binding ? writeValue(binding.value, state) : null;
    });
  });
}

/** Finds the binding the program itself would use, so shadowed names stay apart. */
export function lookup(state: State, from: number, name: string): BindingState | undefined {
  let scope = state.scopes.find((s) => s.id === from);
  while (scope) {
    const binding = scope.bindings.find((b) => b.name === name);
    if (binding) return binding;
    const { parent } = scope;
    scope = state.scopes.find((s) => s.id === parent);
  }
  return undefined;
}

const SAMPLES = [1, 2, 3, 4, 5, 6, 7, 8];

function gradeComplexity(
  task: Extract<Task, { type: "complexity" }>,
  answer: Extract<Answer, { type: "complexity" }>,
): Grade {
  const { call } = gradingOf[task.language ?? "typescript"];
  const count = (n: number) => sound(call(task.code, task.call, n)).counts.output;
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

function runTest(code: string, { call, expected, hidden }: TestCase, language: Language = "typescript"): Part {
  const { evaluate } = gradingOf[language];
  const key = sound(evaluate("", expected)).value!;
  const { value, error } = evaluate(code, call);
  return {
    correct: value?.key === key.key,
    given: value?.text ?? "",
    expected: key.text,
    ...(hidden && { hidden }),
    ...(error && { error }),
  };
}

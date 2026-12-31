import type { Checkpoint, Task, TestCase } from "@/grading";
import type { Question } from "./types";

/** `once`: the line runs a single time, so the visit does not have to be named. */
export type PublicCheckpoint = Checkpoint & { once?: boolean };

export type PublicTask = Pick<Task, "language"> & (
  | { type: "choice" }
  | { type: "output"; code: string; checkpoints?: PublicCheckpoint[]; traceRequired?: boolean }
  | { type: "trace"; code: string; checkpoints: PublicCheckpoint[] }
  | { type: "complexity"; code: string; n: number }
  | { type: "code"; tests: Pick<TestCase, "call" | "expected">[]; hiddenTests: number }
);

export type PublicQuestion = Pick<Question, "prompt" | "code" | "choices" | "starter"> & {
  task: PublicTask;
};

/**
 * The parts of a question a learner may see before submitting. New fields stay out by default.
 * The id stays out too, because it names the topic of a random round or an interview.
 */
export function toPublic({ prompt, code, choices, starter, task }: Question): PublicQuestion {
  return { prompt, code, choices, starter, task: publicTask(task) };
}

function publicTask(task: Task): PublicTask {
  const { language } = task;
  switch (task.type) {
    case "choice":
      return { type: "choice", language };
    case "output":
      return { type: "output", language, code: task.code, checkpoints: task.checkpoints, traceRequired: task.traceRequired };
    case "trace":
      return { type: "trace", language, code: task.code, checkpoints: task.checkpoints };
    case "complexity":
      return { type: "complexity", language, code: task.code, n: task.n };
    case "code": {
      const visible = task.tests.filter((t) => !t.hidden);
      return {
        type: "code",
        language,
        tests: visible.map(({ call, expected }) => ({ call, expected })),
        hiddenTests: task.tests.length - visible.length,
      };
    }
  }
}

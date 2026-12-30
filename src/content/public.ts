import type { Checkpoint, Task, TestCase } from "@/grading";
import type { Question } from "./types";

export type PublicTask =
  | { type: "choice" }
  | { type: "output"; code: string; checkpoints?: Checkpoint[]; traceRequired?: boolean }
  | { type: "trace"; code: string; checkpoints: Checkpoint[] }
  | { type: "complexity"; code: string; n: number }
  | { type: "code"; tests: Pick<TestCase, "call" | "expected">[]; hiddenTests: number };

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
  switch (task.type) {
    case "choice":
      return { type: "choice" };
    case "output":
      return { type: "output", code: task.code, checkpoints: task.checkpoints, traceRequired: task.traceRequired };
    case "trace":
      return { type: "trace", code: task.code, checkpoints: task.checkpoints };
    case "complexity":
      return { type: "complexity", code: task.code, n: task.n };
    case "code": {
      const visible = task.tests.filter((t) => !t.hidden);
      return {
        type: "code",
        tests: visible.map(({ call, expected }) => ({ call, expected })),
        hiddenTests: task.tests.length - visible.length,
      };
    }
  }
}

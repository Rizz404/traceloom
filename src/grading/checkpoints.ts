import { run } from "@/engine";
import { linePath } from "@/engine/path";
import type { PublicCheckpoint, PublicQuestion } from "@/content/public";
import type { Checkpoint, Task } from ".";

/** Marks lines that run only once, so nobody has to wonder what "the first time" means there. */
export function markOnce(code: string, language: Task["language"], checkpoints: Checkpoint[]): PublicCheckpoint[] {
  const path = linePath(run(code, { language }));
  return checkpoints.map((c) => ({ ...c, once: path.filter((v) => v.line === c.line).length === 1 }));
}

/** The question as it is shown for answering. It runs the program, so only call it for a question on screen. */
export function forAnswering(question: PublicQuestion): PublicQuestion {
  const { task } = question;
  if ((task.type !== "trace" && task.type !== "output") || !task.checkpoints) return question;
  return { ...question, task: { ...task, checkpoints: markOnce(task.code, task.language, task.checkpoints) } };
}

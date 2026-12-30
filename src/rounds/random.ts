import { phases } from "@/content/roadmap";
import type { Question } from "@/content/types";
import type { Task } from "@/grading";
import type { LevelStatus } from "./progress";

export const taskTypes: Task["type"][] = ["choice", "output", "trace", "complexity", "code"];

export interface RandomFilter {
  /** `progress` only uses levels the learner has worked on; `free` uses everything. */
  scope: "progress" | "free";
  phase?: number;
  topic?: string;
  /** Position of the level in its topic; 3 includes every later one. */
  step?: 1 | 2 | 3;
  type?: Task["type"];
}

/** Reads the filter from a form or an address. Unknown values are ignored. */
export function parseFilter(get: (name: string) => unknown): RandomFilter {
  return {
    scope: get("scope") === "free" ? "free" : "progress",
    phase: phases.find((p) => String(p.number) === get("phase"))?.number,
    topic: phases.flatMap((p) => p.topics).find((t) => t.levels.length && t.id === get("topic"))?.id,
    step: ([1, 2, 3] as const).find((s) => String(s) === get("step")),
    type: taskTypes.find((type) => type === get("type")),
  };
}

/** The questions a random round may use, in random order. */
export function randomPool(
  questions: Question[],
  { scope, phase, topic, step, type }: RandomFilter,
  statusOf: (level: string) => LevelStatus | undefined,
  /** Questions that should come up more often. */
  prefer: (question: Question) => boolean = () => false,
  random: () => number = Math.random,
): Question[] {
  const allowed = new Set(
    phases
      .filter((p) => phase === undefined || p.number === phase)
      .flatMap((p) => p.topics)
      .filter((t) => topic === undefined || t.id === topic)
      .flatMap((t) => t.levels.filter((_, i) => step === undefined || Math.min(i + 1, 3) === step))
      .map((l) => l.id),
  );
  const worked = (level: string) => !["BELUM", "SKIP"].includes(statusOf(level) ?? "BELUM");
  return questions
    .filter((q) => allowed.has(q.level) && (!type || q.task.type === type))
    .filter((q) => scope === "free" || worked(q.level))
    .map((question) => ({ question, order: random() / (prefer(question) ? 3 : 1) }))
    .sort((a, b) => a.order - b.order)
    .map(({ question }) => question);
}

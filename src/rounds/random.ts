import { levels, phases } from "@/content/roadmap";
import type { Question } from "@/content/types";
import type { Task } from "@/grading";
import type { LevelStatus } from "./progress";

export const taskTypes: Task["type"][] = ["choice", "output", "trace", "complexity", "code"];

export interface RandomFilter {
  /** `progress` only uses levels the learner has worked on; `free` uses everything. */
  scope: "progress" | "free";
  phase?: number;
  type?: Task["type"];
}

/** Reads the filter from a form or an address. Unknown values are ignored. */
export function parseFilter(get: (name: string) => unknown): RandomFilter {
  return {
    scope: get("scope") === "free" ? "free" : "progress",
    phase: phases.find((p) => String(p.number) === get("phase"))?.number,
    type: taskTypes.find((type) => type === get("type")),
  };
}

/** The questions a random round may use, in random order. */
export function randomPool(
  questions: Question[],
  { scope, phase, type }: RandomFilter,
  statusOf: (level: string) => LevelStatus | undefined,
  /** Questions that should come up more often. */
  prefer: (question: Question) => boolean = () => false,
  random: () => number = Math.random,
): Question[] {
  const inPhase = new Set(
    phase === undefined
      ? levels.map((l) => l.id)
      : phases.filter((p) => p.number === phase).flatMap((p) => p.topics.flatMap((t) => t.levels.map((l) => l.id))),
  );
  const worked = (level: string) => !["BELUM", "SKIP"].includes(statusOf(level) ?? "BELUM");
  return questions
    .filter((q) => inPhase.has(q.level) && (!type || q.task.type === type))
    .filter((q) => scope === "free" || worked(q.level))
    .map((question) => ({ question, order: random() / (prefer(question) ? 3 : 1) }))
    .sort((a, b) => a.order - b.order)
    .map(({ question }) => question);
}

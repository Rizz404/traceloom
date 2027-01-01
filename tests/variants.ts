import { phases } from "@/content/roadmap";
import type { Question } from "@/content/types";
import { variantOf } from "@/content/vary";

/** Phases whose levels have all 15 questions. The others still have their first 6. */
const COMPLETE_PHASES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const complete = new Set(
  phases.filter((p) => COMPLETE_PHASES.includes(p.number)).flatMap((p) => p.topics.flatMap((t) => t.levels.map((l) => l.id))),
);
export const questionCount = (level: string): number => (complete.has(level) ? 15 : 6);

/** The question itself, and with its lowest, middle and highest values when it has any. */
export const withVariants = (question: Question): Question[] =>
  question.vary ? [question, ...[0, 0.5, 0.999].map((r) => variantOf(question, () => r))] : [question];

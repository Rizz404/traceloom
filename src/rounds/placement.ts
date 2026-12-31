import { questionsIn } from "@/content";
import { phases } from "@/content/roadmap";
import type { Question } from "@/content/types";
import type { Language } from "@/engine/language";

const topics = phases.flatMap((p) => p.topics);
const TESTED = [
  "variables",
  "conditional",
  "looping",
  "function",
  "tracing",
  "time-complexity",
  "array",
  "hash-map",
  "linked-list",
  "stack",
];

/** One short question from the last level of each tested topic, in roadmap order. */
export const placementQuestions = (language: Language = "typescript"): { topic: string; question: Question }[] =>
  TESTED.map((topic) => {
    const last = topics.find((t) => t.id === topic)?.levels.at(-1)?.id;
    const question = questionsIn(language).find((q) => q.level === last && q.task.type !== "code" && q.task.type !== "trace");
    if (!question) throw new Error(`No placement question for ${topic}`);
    return { topic, question };
  });

/** The first level of the first topic that went wrong, or of the topic after the last one tested. */
export function suggestStart(correct: boolean[]): string {
  const wrong = TESTED.find((_, i) => !correct[i]);
  const start = wrong ? topics.findIndex((t) => t.id === wrong) : topics.findIndex((t) => t.id === TESTED.at(-1)) + 1;
  return topics.slice(start).find((t) => t.levels.length)!.levels[0].id;
}

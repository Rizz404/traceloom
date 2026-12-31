import type { Question } from "./types";

/** A whole number from `min` up to and including `max`. */
export type Int = (min: number, max: number) => number;

type Variation = Pick<Question, "explanation" | "task">;

/** Question parts that depend on values: written with `first`, and with new values from `pick` in every round. */
export const varying = <T>(first: T, pick: (int: Int) => T, make: (values: T) => Variation): Variation & Pick<Question, "vary"> => ({
  ...make(first),
  vary: (int) => make(pick(int)),
});

/** The question with new values, or unchanged when it has none. The id stays, so it counts as the same question. */
export function variantOf({ vary, ...question }: Question, random: () => number = Math.random): Question {
  if (!vary) return question;
  const { explanation, task } = vary((min, max) => min + Math.floor(random() * (max - min + 1)));
  return { ...question, explanation, task: { ...task, language: question.task.language } };
}

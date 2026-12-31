import type { Question } from "@/content/types";
import { variantOf } from "@/content/vary";

/** The question itself, and with its lowest, middle and highest values when it has any. */
export const withVariants = (question: Question): Question[] =>
  question.vary ? [question, ...[0, 0.5, 0.999].map((r) => variantOf(question, () => r))] : [question];

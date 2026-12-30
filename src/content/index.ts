import { looping2 } from "./questions/looping-2";
import { timeComplexity1 } from "./questions/time-complexity-1";
import type { Question } from "./types";

export const questions: Question[] = [...looping2, ...timeComplexity1];

export const questionsOf = (level: string): Question[] => questions.filter((q) => q.level === level);

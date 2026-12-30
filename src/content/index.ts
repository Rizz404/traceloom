import { conditional1 } from "./questions/conditional-1";
import { conditional2 } from "./questions/conditional-2";
import { conditional3 } from "./questions/conditional-3";
import { function1 } from "./questions/function-1";
import { function2 } from "./questions/function-2";
import { function3 } from "./questions/function-3";
import { looping1 } from "./questions/looping-1";
import { looping2 } from "./questions/looping-2";
import { looping3 } from "./questions/looping-3";
import { looping4 } from "./questions/looping-4";
import { operators1 } from "./questions/operators-1";
import { operators2 } from "./questions/operators-2";
import { operators3 } from "./questions/operators-3";
import { timeComplexity1 } from "./questions/time-complexity-1";
import { tracing1 } from "./questions/tracing-1";
import { variables1 } from "./questions/variables-1";
import { variables2 } from "./questions/variables-2";
import { variables3 } from "./questions/variables-3";
import type { Question } from "./types";

export const questions: Question[] = [
  ...variables1,
  ...variables2,
  ...variables3,
  ...operators1,
  ...operators2,
  ...operators3,
  ...conditional1,
  ...conditional2,
  ...conditional3,
  ...looping1,
  ...looping2,
  ...looping3,
  ...looping4,
  ...function1,
  ...function2,
  ...function3,
  ...tracing1,
  ...timeComplexity1,
];

export const questionsOf = (level: string): Question[] => questions.filter((q) => q.level === level);

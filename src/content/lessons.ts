import { conditional1 } from "./lessons/conditional-1";
import { conditional2 } from "./lessons/conditional-2";
import { conditional3 } from "./lessons/conditional-3";
import { function1 } from "./lessons/function-1";
import { function2 } from "./lessons/function-2";
import { function3 } from "./lessons/function-3";
import { looping1 } from "./lessons/looping-1";
import { looping2 } from "./lessons/looping-2";
import { looping3 } from "./lessons/looping-3";
import { looping4 } from "./lessons/looping-4";
import { operators1 } from "./lessons/operators-1";
import { operators2 } from "./lessons/operators-2";
import { operators3 } from "./lessons/operators-3";
import { timeComplexity1 } from "./lessons/time-complexity-1";
import { tracing1 } from "./lessons/tracing-1";
import { variables1 } from "./lessons/variables-1";
import { variables2 } from "./lessons/variables-2";
import { variables3 } from "./lessons/variables-3";
import type { Lesson } from "./types";

export const lessons: Lesson[] = [
  variables1,
  variables2,
  variables3,
  operators1,
  operators2,
  operators3,
  conditional1,
  conditional2,
  conditional3,
  looping1,
  looping2,
  looping3,
  looping4,
  function1,
  function2,
  function3,
  tracing1,
  timeComplexity1,
];

export const lessonOf = (level: string): Lesson | undefined => lessons.find((l) => l.level === level);

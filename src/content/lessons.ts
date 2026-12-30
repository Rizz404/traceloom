import { array1 } from "./lessons/array-1";
import { array2 } from "./lessons/array-2";
import { bigO1 } from "./lessons/big-o-1";
import { bigO2 } from "./lessons/big-o-2";
import { cases1 } from "./lessons/cases-1";
import { conditional1 } from "./lessons/conditional-1";
import { conditional2 } from "./lessons/conditional-2";
import { conditional3 } from "./lessons/conditional-3";
import { function1 } from "./lessons/function-1";
import { function2 } from "./lessons/function-2";
import { function3 } from "./lessons/function-3";
import { hashMap1 } from "./lessons/hash-map-1";
import { hashMap2 } from "./lessons/hash-map-2";
import { linkedList1 } from "./lessons/linked-list-1";
import { linkedList2 } from "./lessons/linked-list-2";
import { looping1 } from "./lessons/looping-1";
import { looping2 } from "./lessons/looping-2";
import { looping3 } from "./lessons/looping-3";
import { looping4 } from "./lessons/looping-4";
import { operators1 } from "./lessons/operators-1";
import { operators2 } from "./lessons/operators-2";
import { operators3 } from "./lessons/operators-3";
import { queue1 } from "./lessons/queue-1";
import { set1 } from "./lessons/set-1";
import { spaceComplexity1 } from "./lessons/space-complexity-1";
import { spaceComplexity2 } from "./lessons/space-complexity-2";
import { stack1 } from "./lessons/stack-1";
import { string1 } from "./lessons/string-1";
import { string2 } from "./lessons/string-2";
import { timeComplexity1 } from "./lessons/time-complexity-1";
import { timeComplexity2 } from "./lessons/time-complexity-2";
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
  timeComplexity2,
  spaceComplexity1,
  spaceComplexity2,
  bigO1,
  bigO2,
  cases1,
  array1,
  array2,
  string1,
  string2,
  set1,
  hashMap1,
  hashMap2,
  linkedList1,
  linkedList2,
  stack1,
  queue1,
];

export const lessonOf = (level: string): Lesson | undefined => lessons.find((l) => l.level === level);

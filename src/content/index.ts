import { array1 } from "./questions/array-1";
import { array2 } from "./questions/array-2";
import { backtracking1 } from "./questions/backtracking-1";
import { backtracking2 } from "./questions/backtracking-2";
import { bigO1 } from "./questions/big-o-1";
import { bigO2 } from "./questions/big-o-2";
import { binarySearch1 } from "./questions/binary-search-1";
import { binarySearch2 } from "./questions/binary-search-2";
import { bubbleSort1 } from "./questions/bubble-sort-1";
import { callStack1 } from "./questions/call-stack-1";
import { cases1 } from "./questions/cases-1";
import { combinationPermutation1 } from "./questions/combination-permutation-1";
import { combinationPermutation2 } from "./questions/combination-permutation-2";
import { conditional1 } from "./questions/conditional-1";
import { conditional2 } from "./questions/conditional-2";
import { conditional3 } from "./questions/conditional-3";
import { fastSlowPointers1 } from "./questions/fast-slow-pointers-1";
import { frequencyCounter1 } from "./questions/frequency-counter-1";
import { function1 } from "./questions/function-1";
import { function2 } from "./questions/function-2";
import { function3 } from "./questions/function-3";
import { hashMap1 } from "./questions/hash-map-1";
import { hashMap2 } from "./questions/hash-map-2";
import { insertionSort1 } from "./questions/insertion-sort-1";
import { linearSearch1 } from "./questions/linear-search-1";
import { linkedList1 } from "./questions/linked-list-1";
import { linkedList2 } from "./questions/linked-list-2";
import { looping1 } from "./questions/looping-1";
import { looping2 } from "./questions/looping-2";
import { looping3 } from "./questions/looping-3";
import { looping4 } from "./questions/looping-4";
import { mergeSort1 } from "./questions/merge-sort-1";
import { mergeSort2 } from "./questions/merge-sort-2";
import { operators1 } from "./questions/operators-1";
import { operators2 } from "./questions/operators-2";
import { operators3 } from "./questions/operators-3";
import { prefixSum1 } from "./questions/prefix-sum-1";
import { prefixSum2 } from "./questions/prefix-sum-2";
import { queue1 } from "./questions/queue-1";
import { quickSort1 } from "./questions/quick-sort-1";
import { quickSort2 } from "./questions/quick-sort-2";
import { recursion1 } from "./questions/recursion-1";
import { recursion2 } from "./questions/recursion-2";
import { selectionSort1 } from "./questions/selection-sort-1";
import { set1 } from "./questions/set-1";
import { slidingWindow1 } from "./questions/sliding-window-1";
import { slidingWindow2 } from "./questions/sliding-window-2";
import { spaceComplexity1 } from "./questions/space-complexity-1";
import { spaceComplexity2 } from "./questions/space-complexity-2";
import { stack1 } from "./questions/stack-1";
import { string1 } from "./questions/string-1";
import { string2 } from "./questions/string-2";
import { timeComplexity1 } from "./questions/time-complexity-1";
import { timeComplexity2 } from "./questions/time-complexity-2";
import { tracing1 } from "./questions/tracing-1";
import { twoPointers1 } from "./questions/two-pointers-1";
import { twoPointers2 } from "./questions/two-pointers-2";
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
  ...timeComplexity2,
  ...spaceComplexity1,
  ...spaceComplexity2,
  ...bigO1,
  ...bigO2,
  ...cases1,
  ...array1,
  ...array2,
  ...string1,
  ...string2,
  ...set1,
  ...hashMap1,
  ...hashMap2,
  ...linkedList1,
  ...linkedList2,
  ...stack1,
  ...queue1,
  ...linearSearch1,
  ...binarySearch1,
  ...binarySearch2,
  ...bubbleSort1,
  ...selectionSort1,
  ...insertionSort1,
  ...mergeSort1,
  ...mergeSort2,
  ...quickSort1,
  ...quickSort2,
  ...twoPointers1,
  ...twoPointers2,
  ...slidingWindow1,
  ...slidingWindow2,
  ...prefixSum1,
  ...prefixSum2,
  ...frequencyCounter1,
  ...fastSlowPointers1,
  ...recursion1,
  ...recursion2,
  ...callStack1,
  ...backtracking1,
  ...backtracking2,
  ...combinationPermutation1,
  ...combinationPermutation2,
];

export const questionsOf = (level: string): Question[] => questions.filter((q) => q.level === level);

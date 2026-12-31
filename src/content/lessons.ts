import type { Language } from "@/engine/language";
import { go } from "./go";
import { java } from "./java";
import { python } from "./python";
import { array1 } from "./lessons/array-1";
import { array2 } from "./lessons/array-2";
import { backtracking1 } from "./lessons/backtracking-1";
import { backtracking2 } from "./lessons/backtracking-2";
import { bfs1 } from "./lessons/bfs-1";
import { bfs2 } from "./lessons/bfs-2";
import { bigO1 } from "./lessons/big-o-1";
import { bigO2 } from "./lessons/big-o-2";
import { binarySearch1 } from "./lessons/binary-search-1";
import { binarySearch2 } from "./lessons/binary-search-2";
import { binaryTree1 } from "./lessons/binary-tree-1";
import { binaryTree2 } from "./lessons/binary-tree-2";
import { bst1 } from "./lessons/bst-1";
import { bst2 } from "./lessons/bst-2";
import { bubbleSort1 } from "./lessons/bubble-sort-1";
import { callStack1 } from "./lessons/call-stack-1";
import { cases1 } from "./lessons/cases-1";
import { combinationPermutation1 } from "./lessons/combination-permutation-1";
import { combinationPermutation2 } from "./lessons/combination-permutation-2";
import { conditional1 } from "./lessons/conditional-1";
import { conditional2 } from "./lessons/conditional-2";
import { conditional3 } from "./lessons/conditional-3";
import { dfs1 } from "./lessons/dfs-1";
import { dfs2 } from "./lessons/dfs-2";
import { dynamicProgramming1 } from "./lessons/dynamic-programming-1";
import { dynamicProgramming2 } from "./lessons/dynamic-programming-2";
import { dynamicProgramming3 } from "./lessons/dynamic-programming-3";
import { fastSlowPointers1 } from "./lessons/fast-slow-pointers-1";
import { frequencyCounter1 } from "./lessons/frequency-counter-1";
import { function1 } from "./lessons/function-1";
import { function2 } from "./lessons/function-2";
import { function3 } from "./lessons/function-3";
import { graph1 } from "./lessons/graph-1";
import { greedy1 } from "./lessons/greedy-1";
import { greedy2 } from "./lessons/greedy-2";
import { hashMap1 } from "./lessons/hash-map-1";
import { hashMap2 } from "./lessons/hash-map-2";
import { heap1 } from "./lessons/heap-1";
import { heap2 } from "./lessons/heap-2";
import { insertionSort1 } from "./lessons/insertion-sort-1";
import { linearSearch1 } from "./lessons/linear-search-1";
import { linkedList1 } from "./lessons/linked-list-1";
import { linkedList2 } from "./lessons/linked-list-2";
import { looping1 } from "./lessons/looping-1";
import { looping2 } from "./lessons/looping-2";
import { looping3 } from "./lessons/looping-3";
import { looping4 } from "./lessons/looping-4";
import { memoization1 } from "./lessons/memoization-1";
import { mergeSort1 } from "./lessons/merge-sort-1";
import { mergeSort2 } from "./lessons/merge-sort-2";
import { mixedProblems1 } from "./lessons/mixed-problems-1";
import { mixedProblems2 } from "./lessons/mixed-problems-2";
import { operators1 } from "./lessons/operators-1";
import { operators2 } from "./lessons/operators-2";
import { operators3 } from "./lessons/operators-3";
import { patternRecognition1 } from "./lessons/pattern-recognition-1";
import { patternRecognition2 } from "./lessons/pattern-recognition-2";
import { prefixSum1 } from "./lessons/prefix-sum-1";
import { prefixSum2 } from "./lessons/prefix-sum-2";
import { queue1 } from "./lessons/queue-1";
import { quickSort1 } from "./lessons/quick-sort-1";
import { quickSort2 } from "./lessons/quick-sort-2";
import { recursion1 } from "./lessons/recursion-1";
import { recursion2 } from "./lessons/recursion-2";
import { selectionSort1 } from "./lessons/selection-sort-1";
import { set1 } from "./lessons/set-1";
import { shortestPath1 } from "./lessons/shortest-path-1";
import { slidingWindow1 } from "./lessons/sliding-window-1";
import { slidingWindow2 } from "./lessons/sliding-window-2";
import { spaceComplexity1 } from "./lessons/space-complexity-1";
import { spaceComplexity2 } from "./lessons/space-complexity-2";
import { stack1 } from "./lessons/stack-1";
import { string1 } from "./lessons/string-1";
import { string2 } from "./lessons/string-2";
import { timeComplexity1 } from "./lessons/time-complexity-1";
import { timeComplexity2 } from "./lessons/time-complexity-2";
import { topologicalSort1 } from "./lessons/topological-sort-1";
import { tracing1 } from "./lessons/tracing-1";
import { trie1 } from "./lessons/trie-1";
import { twoPointers1 } from "./lessons/two-pointers-1";
import { twoPointers2 } from "./lessons/two-pointers-2";
import { unionFind1 } from "./lessons/union-find-1";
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
  linearSearch1,
  binarySearch1,
  binarySearch2,
  bubbleSort1,
  selectionSort1,
  insertionSort1,
  mergeSort1,
  mergeSort2,
  quickSort1,
  quickSort2,
  twoPointers1,
  twoPointers2,
  slidingWindow1,
  slidingWindow2,
  prefixSum1,
  prefixSum2,
  frequencyCounter1,
  fastSlowPointers1,
  recursion1,
  recursion2,
  callStack1,
  backtracking1,
  backtracking2,
  combinationPermutation1,
  combinationPermutation2,
  binaryTree1,
  binaryTree2,
  bst1,
  bst2,
  graph1,
  bfs1,
  bfs2,
  dfs1,
  dfs2,
  topologicalSort1,
  heap1,
  heap2,
  trie1,
  unionFind1,
  greedy1,
  greedy2,
  memoization1,
  dynamicProgramming1,
  dynamicProgramming2,
  dynamicProgramming3,
  shortestPath1,
  patternRecognition1,
  patternRecognition2,
  mixedProblems1,
  mixedProblems2,
];

const byLanguage: Record<Language, Lesson[]> = {
  typescript: lessons,
  python: python.map((l) => l.lesson),
  java: java.map((l) => l.lesson),
  go: go.map((l) => l.lesson),
};

export const lessonOf = (level: string, language: Language = "typescript"): Lesson | undefined =>
  byLanguage[language].find((l) => l.level === level);

import type { Localized } from "./types";

export interface Level {
  /** `<topic>-<number>`, stored in progress and history. Never rename one. */
  id: string;
  title: Localized;
}

export interface Topic {
  id: string;
  title: Localized;
  levels: Level[];
}

export interface Phase {
  number: number;
  title: Localized;
  topics: Topic[];
}

const both = (text: string): Localized => ({ id: text, en: text });

function topic(id: string, title: string | Localized, levels: (string | Localized)[] = []): Topic {
  const localized = (t: string | Localized) => (typeof t === "string" ? both(t) : t);
  return {
    id,
    title: localized(title),
    levels: levels.map((l, i) => ({ id: `${id}-${i + 1}`, title: localized(l) })),
  };
}

const phase = (number: number, id: string, en: string, topics: Topic[]): Phase => ({
  number,
  title: { id, en },
  topics,
});

/** Topics without levels are planned; their levels are added together with their content. */
export const phases: Phase[] = [
  phase(1, "Dasar pemrograman", "Programming fundamentals", [
    topic("variables", "Variables & Data Types", [
      "Declaration & Assignment",
      "Type Conversion & Inference",
      "Scope, Shadowing & Constants",
    ]),
    topic("operators", "Operators & Expressions", [
      "Arithmetic Operators",
      "Comparison & Logical Operators",
      "Bitwise Operators & Bit Manipulation",
    ]),
    topic("conditional", "Conditional", [
      "If, Else If & Else",
      "Nested Conditional & Complex Conditions",
      "Switch Statement",
    ]),
    topic("looping", "Looping", [
      "For Loop & Iteration",
      "While, Do-While, Break & Continue",
      "Filtering, Counting, Min & Max",
      "Nested Loop",
    ]),
    topic("function", "Function", [
      "Declaration, Parameters & Return",
      "Function Scope & Parameter Passing",
      "Function Composition & Call Stack",
    ]),
    topic("tracing", "Tracing & Dry Run", ["Execution Tracing & State Tracking"]),
  ]),
  phase(2, "Analisis kompleksitas", "Complexity analysis", [
    topic("time-complexity", "Time Complexity", ["Operation Counting & Input Size", "Dependent Loops & Halving"]),
    topic("space-complexity", "Space Complexity", ["Extra Memory & Input Size", "Call Stack & Trade-offs"]),
    topic("big-o", "Big O Notation", ["From Counts to Big O", "Comparing & Combining"]),
    topic("cases", "Best, Average & Worst Case", ["Best, Average & Worst Case"]),
  ]),
  phase(3, "Struktur data dasar", "Basic data structures", [
    topic("array", "Array", ["Access, Update & Traversal", "Insert, Remove & References"]),
    topic("string", "String", ["Characters & Traversal", "Building & Comparing Strings"]),
    topic("set", "Set", ["Unique Values & Membership"]),
    topic("hash-map", "Hash Map", ["Keys, Values & Lookup", "Counting & Grouping"]),
    topic("linked-list", "Linked List", ["Nodes & Traversal", "Insert, Delete & Reverse"]),
    topic("stack", "Stack", ["Last In, First Out"]),
    topic("queue", "Queue", ["First In, First Out"]),
  ]),
  phase(4, "Pencarian dan pengurutan", "Searching and sorting", [
    topic("linear-search", "Linear Search"),
    topic("binary-search", "Binary Search"),
    topic("bubble-sort", "Bubble Sort"),
    topic("selection-sort", "Selection Sort"),
    topic("insertion-sort", "Insertion Sort"),
    topic("merge-sort", "Merge Sort"),
    topic("quick-sort", "Quick Sort"),
  ]),
  phase(5, "Pola algoritma", "Algorithmic patterns", [
    topic("two-pointers", "Two Pointers"),
    topic("sliding-window", "Sliding Window"),
    topic("prefix-sum", "Prefix Sum"),
    topic("frequency-counter", "Frequency Counter"),
    topic("fast-slow-pointers", "Fast & Slow Pointers"),
  ]),
  phase(6, "Rekursi dan backtracking", "Recursion and backtracking", [
    topic("recursion", "Recursion"),
    topic("call-stack", "Call Stack"),
    topic("backtracking", "Backtracking"),
    topic("combination-permutation", "Combination & Permutation"),
  ]),
  phase(7, "Tree dan graph", "Trees and graphs", [
    topic("binary-tree", "Binary Tree"),
    topic("bst", "Binary Search Tree"),
    topic("graph", "Graph"),
    topic("bfs", "Breadth-First Search"),
    topic("dfs", "Depth-First Search"),
    topic("topological-sort", "Topological Sort"),
  ]),
  phase(8, "Struktur data lanjutan", "Advanced data structures", [
    topic("heap", "Heap & Priority Queue"),
    topic("trie", "Trie"),
    topic("union-find", "Union Find"),
  ]),
  phase(9, "Pola algoritma lanjutan", "Advanced algorithmic patterns", [
    topic("greedy", "Greedy Algorithm"),
    topic("memoization", "Memoization"),
    topic("dynamic-programming", "Dynamic Programming"),
    topic("shortest-path", "Shortest Path"),
  ]),
  phase(10, "Pemecahan masalah dan interview", "Problem solving and interviews", [
    topic("pattern-recognition", "Pattern Recognition"),
    topic("mixed-problems", { id: "Soal campuran", en: "Mixed Problems" }),
    topic("leetcode", { id: "Latihan LeetCode", en: "LeetCode Exercises" }),
    topic("interview", { id: "Simulasi interview", en: "Interview Simulation" }),
  ]),
];

export const levels: Level[] = phases.flatMap((p) => p.topics.flatMap((t) => t.levels));

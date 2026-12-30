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
    topic("linear-search", "Linear Search", ["Scan, First & Last Match"]),
    topic("binary-search", "Binary Search", ["Halving a Sorted Array", "Boundaries & Insert Position"]),
    topic("bubble-sort", "Bubble Sort", ["Adjacent Swaps & Early Exit"]),
    topic("selection-sort", "Selection Sort", ["Select the Minimum"]),
    topic("insertion-sort", "Insertion Sort", ["Shift & Insert"]),
    topic("merge-sort", "Merge Sort", ["Merging Sorted Arrays", "Divide, Sort & Merge"]),
    topic("quick-sort", "Quick Sort", ["Partitioning", "Recursion & Pivot Choice"]),
  ]),
  phase(5, "Pola algoritma", "Algorithmic patterns", [
    topic("two-pointers", "Two Pointers", ["Opposite Ends", "Same Direction & In-Place Updates"]),
    topic("sliding-window", "Sliding Window", ["Fixed Window", "Variable Window"]),
    topic("prefix-sum", "Prefix Sum", ["Running Totals & Range Sums", "Prefix Sum with Hash Map"]),
    topic("frequency-counter", "Frequency Counter", ["Comparing Frequencies"]),
    topic("fast-slow-pointers", "Fast & Slow Pointers", ["Middle & Cycle Detection"]),
  ]),
  phase(6, "Rekursi dan backtracking", "Recursion and backtracking", [
    topic("recursion", "Recursion", ["Base Case & Recursive Case", "Branching Recursion"]),
    topic("call-stack", "Call Stack", ["Frames, Order & Depth"]),
    topic("backtracking", "Backtracking", ["Choose, Explore, Undo", "Constraints & Pruning"]),
    topic("combination-permutation", "Combination & Permutation", ["Subsets & Combinations", "Permutations & Duplicates"]),
  ]),
  phase(7, "Tree dan graph", "Trees and graphs", [
    topic("binary-tree", "Binary Tree", ["Nodes, Depth & Traversal", "Recursive Tree Problems"]),
    topic("bst", "Binary Search Tree", ["Search, Insert & Order", "Validation & Deletion"]),
    topic("graph", "Graph", ["Vertices, Edges & Representation"]),
    topic("bfs", "Breadth-First Search", ["Queue & Level Order", "Shortest Path in Steps"]),
    topic("dfs", "Depth-First Search", ["Visited & Exploration", "Components & Cycles"]),
    topic("topological-sort", "Topological Sort", ["Order of Dependencies"]),
  ]),
  phase(8, "Struktur data lanjutan", "Advanced data structures", [
    topic("heap", "Heap & Priority Queue", ["Heap Structure & Operations", "Priority Queue & Top K"]),
    topic("trie", "Trie", ["Prefix Tree"]),
    topic("union-find", "Union Find", ["Connect & Find"]),
  ]),
  phase(9, "Pola algoritma lanjutan", "Advanced algorithmic patterns", [
    topic("greedy", "Greedy Algorithm", ["Local Choices", "Intervals & Proof Ideas"]),
    topic("memoization", "Memoization", ["Remembering Results"]),
    topic("dynamic-programming", "Dynamic Programming", ["State & Transition", "Two-Dimensional Tables", "Choices & Subsequences"]),
    topic("shortest-path", "Shortest Path", ["Dijkstra & Edge Weights"]),
  ]),
  phase(10, "Pemecahan masalah dan interview", "Problem solving and interviews", [
    topic("pattern-recognition", "Pattern Recognition", ["Clues in the Problem", "Choosing Between Patterns"]),
    topic("mixed-problems", { id: "Soal campuran", en: "Mixed Problems" }, ["Arrays, Strings & Maps", "Trees, Graphs & Optimization"]),
    topic("leetcode", { id: "Latihan LeetCode", en: "LeetCode Exercises" }),
    topic("interview", { id: "Simulasi interview", en: "Interview Simulation" }),
  ]),
];

export const levels: Level[] = phases.flatMap((p) => p.topics.flatMap((t) => t.levels));

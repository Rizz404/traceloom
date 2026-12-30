export interface LeetcodeProblem {
  topic: string;
  /** Part of the address on leetcode.com, stored in progress. Never rename one. */
  slug: string;
  title: string;
  difficulty: "Easy" | "Medium";
}

/** Free problems that fit a topic, in roadmap order. Only links; their text stays on LeetCode. */
export const leetcode: LeetcodeProblem[] = [
  { topic: "array", slug: "two-sum", title: "Two Sum", difficulty: "Easy" },
  { topic: "string", slug: "valid-anagram", title: "Valid Anagram", difficulty: "Easy" },
  { topic: "hash-map", slug: "group-anagrams", title: "Group Anagrams", difficulty: "Medium" },
  { topic: "set", slug: "longest-consecutive-sequence", title: "Longest Consecutive Sequence", difficulty: "Medium" },
  { topic: "linked-list", slug: "reverse-linked-list", title: "Reverse Linked List", difficulty: "Easy" },
  { topic: "stack", slug: "valid-parentheses", title: "Valid Parentheses", difficulty: "Easy" },
  { topic: "queue", slug: "number-of-recent-calls", title: "Number of Recent Calls", difficulty: "Easy" },
  { topic: "binary-search", slug: "binary-search", title: "Binary Search", difficulty: "Easy" },
  { topic: "binary-search", slug: "koko-eating-bananas", title: "Koko Eating Bananas", difficulty: "Medium" },
  { topic: "merge-sort", slug: "merge-sorted-array", title: "Merge Sorted Array", difficulty: "Easy" },
  { topic: "merge-sort", slug: "sort-an-array", title: "Sort an Array", difficulty: "Medium" },
  { topic: "two-pointers", slug: "valid-palindrome", title: "Valid Palindrome", difficulty: "Easy" },
  { topic: "two-pointers", slug: "two-sum-ii-input-array-is-sorted", title: "Two Sum II - Input Array Is Sorted", difficulty: "Medium" },
  { topic: "sliding-window", slug: "maximum-average-subarray-i", title: "Maximum Average Subarray I", difficulty: "Easy" },
  { topic: "sliding-window", slug: "longest-substring-without-repeating-characters", title: "Longest Substring Without Repeating Characters", difficulty: "Medium" },
  { topic: "prefix-sum", slug: "range-sum-query-immutable", title: "Range Sum Query - Immutable", difficulty: "Easy" },
  { topic: "prefix-sum", slug: "subarray-sum-equals-k", title: "Subarray Sum Equals K", difficulty: "Medium" },
  { topic: "fast-slow-pointers", slug: "linked-list-cycle", title: "Linked List Cycle", difficulty: "Easy" },
  { topic: "combination-permutation", slug: "subsets", title: "Subsets", difficulty: "Medium" },
  { topic: "combination-permutation", slug: "permutations", title: "Permutations", difficulty: "Medium" },
  { topic: "binary-tree", slug: "maximum-depth-of-binary-tree", title: "Maximum Depth of Binary Tree", difficulty: "Easy" },
  { topic: "binary-tree", slug: "binary-tree-level-order-traversal", title: "Binary Tree Level Order Traversal", difficulty: "Medium" },
  { topic: "bst", slug: "validate-binary-search-tree", title: "Validate Binary Search Tree", difficulty: "Medium" },
  { topic: "bfs", slug: "rotting-oranges", title: "Rotting Oranges", difficulty: "Medium" },
  { topic: "dfs", slug: "number-of-islands", title: "Number of Islands", difficulty: "Medium" },
  { topic: "topological-sort", slug: "course-schedule", title: "Course Schedule", difficulty: "Medium" },
  { topic: "heap", slug: "kth-largest-element-in-an-array", title: "Kth Largest Element in an Array", difficulty: "Medium" },
  { topic: "trie", slug: "implement-trie-prefix-tree", title: "Implement Trie (Prefix Tree)", difficulty: "Medium" },
  { topic: "union-find", slug: "number-of-provinces", title: "Number of Provinces", difficulty: "Medium" },
  { topic: "greedy", slug: "non-overlapping-intervals", title: "Non-overlapping Intervals", difficulty: "Medium" },
  { topic: "memoization", slug: "climbing-stairs", title: "Climbing Stairs", difficulty: "Easy" },
  { topic: "dynamic-programming", slug: "coin-change", title: "Coin Change", difficulty: "Medium" },
  { topic: "dynamic-programming", slug: "longest-common-subsequence", title: "Longest Common Subsequence", difficulty: "Medium" },
  { topic: "shortest-path", slug: "network-delay-time", title: "Network Delay Time", difficulty: "Medium" },
];

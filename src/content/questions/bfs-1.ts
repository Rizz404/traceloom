import type { Question } from "../types";

const base = { version: 1, level: "bfs-1" };
const rules = {
  id: "graph[u] adalah daftar neighbor u. Neighbor diperiksa sesuai urutan di daftar.",
  en: "graph[u] is the neighbor list of u. Neighbors are checked in the order of the list.",
};

export const bfs1: Question[] = [
  {
    ...base,
    id: "bfs-1-queue-trace",
    prompt: {
      id: `${rules.id} Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].`,
      en: `${rules.en} Fill in the variables right after the given line has run. Write an array like [1, 2].`,
    },
    explanation: {
      id: "queue tidak pernah dihapus, head hanya maju. Vertex 1 dan 2 masuk saat 0 diproses, lalu 3 masuk saat 1 diproses. Saat 2 diproses, 3 sudah ditandai sehingga tidak masuk dua kali.",
      en: "Nothing is removed from queue, only head moves. Vertices 1 and 2 enter while 0 is processed, then 3 enters while 1 is processed. When 2 is processed, 3 is already marked, so it does not enter twice.",
    },
    task: {
      type: "trace",
      code: `const graph = [[1, 2], [3], [3], []];
const seen = [true, false, false, false];
const queue = [0];
let head = 0;
while (head < queue.length) {
  const u = queue[head++];
  for (const v of graph[u]) {
    if (!seen[v]) {
      seen[v] = true;
      queue.push(v);
    }
  }
}
console.log(queue);`,
      checkpoints: [
        { line: 10, visit: 2, variables: ["u", "head", "queue"] },
        { line: 10, visit: 3, variables: ["u", "head", "queue"] },
        { line: 14, visit: 1, variables: ["head", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "bfs-1-order",
    prompt: {
      id: "BFS mulai dari vertex 0 pada graph ini. Neighbor diperiksa sesuai urutan di daftar.",
      en: "BFS starts at vertex 0 on this graph. Neighbors are checked in the order of the list.",
    },
    code: `const graph = [
  [2, 1],    // 0
  [0, 3],    // 1
  [0, 4],    // 2
  [1],       // 3
  [2],       // 4
];`,
    choices: [
      {
        prompt: { id: "Urutan vertex diproses", en: "Order in which vertices are processed" },
        options: [
          { id: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" },
          { id: "0, 2, 4, 1, 3", en: "0, 2, 4, 1, 3" },
          { id: "0, 2, 1, 4, 3", en: "0, 2, 1, 4, 3" },
        ],
      },
    ],
    explanation: {
      id: "Daftar 0 adalah [2, 1], jadi 2 masuk queue sebelum 1. Karena 2 diproses lebih dulu, neighbornya 4 masuk sebelum 3. Urutan 0, 2, 4, 1, 3 adalah urutan DFS, yang masuk terus ke dalam.",
      en: "The list of 0 is [2, 1], so 2 enters the queue before 1. Because 2 is processed first, its neighbor 4 enters before 3. The order 0, 2, 4, 1, 3 is a depth first order, which keeps going deeper.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "bfs-1-bfs-order",
    prompt: {
      id: `${rules.id} Tulis bfsOrder(graph, start) yang mengembalikan vertex yang bisa dicapai dari start, dalam urutan BFS. Setiap vertex muncul sekali. Graph boleh punya cycle, dan start selalu ada.`,
      en: `${rules.en} Write bfsOrder(graph, start), which returns the vertices reachable from start in BFS order. Every vertex appears once. The graph may have cycles, and start always exists.`,
    },
    starter: `function bfsOrder(graph: number[][], start: number): number[] {

}`,
    solution: `function bfsOrder(graph: number[][], start: number): number[] {
  const seen = new Set([start]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    for (const v of graph[queue[head]]) {
      if (seen.has(v)) continue;
      seen.add(v);
      queue.push(v);
    }
  }
  return queue;
}`,
    explanation: {
      id: "Tandai vertex saat ia masuk queue, bukan saat diproses. Kalau tidak, vertex dengan dua pendahulu bisa masuk dua kali. Queue itu sendiri sudah menjadi urutan hasilnya.",
      en: "Mark a vertex when it enters the queue, not when it is processed. Otherwise a vertex with two predecessors can enter twice. The queue itself is already the resulting order.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bfsOrder([[1, 2], [0, 3], [0, 3], [1, 2]], 0)", expected: "[0, 1, 2, 3]" },
        { call: "bfsOrder([[1], [2], [0]], 1)", expected: "[1, 2, 0]" },
        { call: "bfsOrder([[]], 0)", expected: "[0]", hidden: true },
        { call: "bfsOrder([[1], [0], [3], [2]], 2)", expected: "[2, 3]", hidden: true },
        { call: "bfsOrder([[3, 1], [2], [], [2]], 0)", expected: "[0, 3, 1, 2]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bfs-1-levels-output",
    prompt: {
      id: "Program ini memproses graph level demi level. Tulis semua output program, satu baris per console.log().",
      en: "This program processes a graph level by level. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Setiap putaran while mengolah tepat satu level. Level 0 berisi 0, level 1 berisi 1 dan 2, level 2 berisi 3 dan 4, lalu level 3 berisi 5. Vertex 3 hanya dicatat sekali walaupun dicapai dari 1 dan 2.",
      en: "Each turn of the while loop handles exactly one level. Level 0 holds 0, level 1 holds 1 and 2, level 2 holds 3 and 4, and level 3 holds 5. Vertex 3 is recorded once even though both 1 and 2 reach it.",
    },
    task: {
      type: "output",
      code: `const graph = [[1, 2], [3], [3, 4], [5], [5], []];
const seen = new Set([0]);
let level = [0];
while (level.length > 0) {
  console.log(level.join(" "));
  const next: number[] = [];
  for (const u of level) {
    for (const v of graph[u]) {
      if (!seen.has(v)) {
        seen.add(v);
        next.push(v);
      }
    }
  }
  level = next;
}`,
    },
  },
  {
    ...base,
    id: "bfs-1-path-cost",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once, for n ≥ 1. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Graph ini berupa satu rantai dengan n - 1 edge tidak berarah. Setiap daftar neighbor dibaca sekali, sehingga setiap edge diperiksa dari kedua ujungnya: 2n - 2, atau 12 untuk n = 7. BFS membaca tiap daftar sekali saja.",
      en: "The graph is one chain with n - 1 undirected edges. Every neighbor list is read once, so each edge is checked from both ends: 2n - 2, or 12 for n = 7. BFS reads each list only once.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const graph: number[][] = [];
  for (let i = 0; i < n; i++) graph.push([]);
  for (let i = 1; i < n; i++) {
    graph[i - 1].push(i);
    graph[i].push(i - 1);
  }
  const seen = new Set([0]);
  const queue = [0];
  for (let head = 0; head < queue.length; head++) {
    for (const v of graph[queue[head]]) {
      console.log(v);
      if (!seen.has(v)) {
        seen.add(v);
        queue.push(v);
      }
    }
  }
}`,
      call: "work(n)",
      n: 7,
      formula: "2n-2",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "bfs-1-level-groups",
    prompt: {
      id: `${rules.id} Tulis levelGroups(graph, start) yang mengembalikan array level: elemen pertama [start], berikutnya vertex berjarak satu edge, lalu dua edge, dan seterusnya. Di dalam satu level, vertex diurutkan sesuai saat ditemukan BFS. Vertex yang tidak bisa dicapai tidak ikut. start selalu ada.`,
      en: `${rules.en} Write levelGroups(graph, start), which returns an array of levels: first [start], then the vertices one edge away, then two edges away, and so on. Inside a level, vertices are in the order BFS finds them. Unreachable vertices are left out. start always exists.`,
    },
    starter: `function levelGroups(graph: number[][], start: number): number[][] {

}`,
    solution: `function levelGroups(graph: number[][], start: number): number[][] {
  const seen = new Set([start]);
  const levels: number[][] = [];
  let level = [start];
  while (level.length > 0) {
    levels.push(level);
    const next: number[] = [];
    for (const u of level) {
      for (const v of graph[u]) {
        if (seen.has(v)) continue;
        seen.add(v);
        next.push(v);
      }
    }
    level = next;
  }
  return levels;
}`,
    explanation: {
      id: "Kumpulkan neighbor baru ke array next, lalu jadikan next sebagai level berikutnya. Cara lain adalah mencatat panjang queue di awal setiap level. Tanpa batas seperti itu, level akan tercampur.",
      en: "Collect new neighbors into an array next, then make next the following level. Another way is to note the queue length at the start of each level. Without such a border the levels get mixed.",
    },
    task: {
      type: "code",
      tests: [
        { call: "levelGroups([[1, 2], [3], [3], []], 0)", expected: "[[0], [1, 2], [3]]" },
        { call: "levelGroups([[1], [0]], 1)", expected: "[[1], [0]]" },
        { call: "levelGroups([[]], 0)", expected: "[[0]]", hidden: true },
        { call: "levelGroups([[2, 1], [], [3], [], []], 0)", expected: "[[0], [2, 1], [3]]", hidden: true },
        { call: "levelGroups([[1], [2], [0]], 2)", expected: "[[2], [0], [1]]", hidden: true },
      ],
    },
  },
];

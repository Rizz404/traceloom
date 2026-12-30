import type { Question } from "../types";

const base = { version: 1, level: "graph-1" };

export const graph1: Question[] = [
  {
    ...base,
    id: "graph-1-build-trace",
    prompt: {
      id: "Edge pada graph ini tidak berarah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "The edges of this graph are undirected. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    explanation: {
      id: "Setiap edge tidak berarah dicatat dua kali: v masuk ke daftar u, dan u masuk ke daftar v. Urutan neighbor mengikuti urutan edge diproses, jadi daftar vertex 2 adalah [0, 1].",
      en: "Every undirected edge is recorded twice: v goes into the list of u, and u goes into the list of v. Neighbor order follows the order in which edges are processed, so the list of vertex 2 is [0, 1].",
    },
    task: {
      type: "trace",
      code: `const edges = [[0, 1], [0, 2], [2, 1]];
const graph: number[][] = [[], [], []];
for (const [u, v] of edges) {
  graph[u].push(v);
  graph[v].push(u);
}
console.log(graph);`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["graph"] },
        { line: 5, visit: 2, variables: ["graph"] },
        { line: 5, visit: 3, variables: ["graph"] },
      ],
    },
  },
  {
    ...base,
    id: "graph-1-degrees",
    prompt: {
      id: "Graph berarah dengan vertex 0 sampai 3 punya edge 0→1, 0→2, 2→1, dan 3→2. Out-degree adalah jumlah edge yang keluar, in-degree jumlah edge yang masuk.",
      en: "A directed graph with vertices 0 to 3 has the edges 0→1, 0→2, 2→1 and 3→2. Out-degree is the number of edges leaving, in-degree the number of edges arriving.",
    },
    choices: [
      {
        prompt: { id: "Out-degree vertex 0", en: "Out-degree of vertex 0" },
        options: [
          { id: "0", en: "0" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Vertex dengan in-degree 0", en: "Vertices with in-degree 0" },
        options: [
          { id: "Hanya 1", en: "Only 1" },
          { id: "Hanya 0", en: "Only 0" },
          { id: "0 dan 3", en: "0 and 3" },
        ],
      },
    ],
    explanation: {
      id: "Dari 0 keluar dua edge, ke 1 dan ke 2. Tidak ada edge yang menuju 0 atau 3, jadi keduanya punya in-degree 0. Arah edge penting: 0→1 tidak berarti ada jalan dari 1 ke 0.",
      en: "Two edges leave 0, to 1 and to 2. No edge points at 0 or 3, so both have in-degree 0. Direction matters: 0→1 does not mean there is a way from 1 to 0.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "graph-1-build",
    prompt: {
      id: "Tulis buildGraph(n, edges) yang mengembalikan adjacency list untuk graph tidak berarah dengan vertex 0 sampai n - 1. Setiap edge [u, v] menambahkan v ke daftar u, lalu u ke daftar v, sesuai urutan edges. Tidak ada edge ganda atau edge dari vertex ke dirinya sendiri. Vertex tanpa edge tetap punya daftar kosong.",
      en: "Write buildGraph(n, edges), which returns the adjacency list of an undirected graph with vertices 0 to n - 1. Each edge [u, v] adds v to the list of u, then u to the list of v, in the order of edges. There are no repeated edges and no edge from a vertex to itself. A vertex without edges still has an empty list.",
    },
    starter: `function buildGraph(n: number, edges: number[][]): number[][] {

}`,
    solution: `function buildGraph(n: number, edges: number[][]): number[][] {
  const graph: number[][] = [];
  for (let i = 0; i < n; i++) graph.push([]);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }
  return graph;
}`,
    explanation: {
      id: "Buat n daftar kosong lebih dulu, baru isi dari edges. Kalau daftar hanya dibuat saat vertex muncul di edge, vertex yang terpisah akan hilang.",
      en: "Create n empty lists first, then fill them from edges. If a list is made only when a vertex shows up in an edge, an isolated vertex goes missing.",
    },
    task: {
      type: "code",
      tests: [
        { call: "buildGraph(3, [[0, 1], [1, 2]])", expected: "[[1], [0, 2], [1]]" },
        { call: "buildGraph(2, [])", expected: "[[], []]" },
        { call: "buildGraph(0, [])", expected: "[]", hidden: true },
        { call: "buildGraph(4, [[3, 1], [3, 0]])", expected: "[[3], [3], [], [1, 0]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "graph-1-matrix",
    prompt: {
      id: "Graph ini berarah, dan matrix[u][v] bernilai 1 jika ada edge u→v. Tulis semua output program, satu baris per console.log().",
      en: "This graph is directed, and matrix[u][v] is 1 when there is an edge u→v. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Edge berarah hanya mengisi satu sel, jadi matrix[0][1] adalah 1 tetapi matrix[1][0] tetap 0. Baris 1 hanya mencatat edge 1→2, sedangkan baris 2 mencatat edge ke 0 dan ke 1.",
      en: "A directed edge fills only one cell, so matrix[0][1] is 1 while matrix[1][0] stays 0. Row 1 records only the edge 1→2, and row 2 records the edges to 0 and to 1.",
    },
    task: {
      type: "output",
      code: `const matrix = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
const edges = [[0, 1], [1, 2], [2, 0], [2, 1]];
for (const [u, v] of edges) {
  matrix[u][v] = 1;
}
console.log(matrix[0][1], matrix[1][0]);
console.log(matrix[1]);
console.log(matrix[2]);`,
    },
  },
  {
    ...base,
    id: "graph-1-complete",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap vertex terhubung ke n - 1 vertex lain, jadi daftar neighbor berisi n(n - 1) entri, dan 30 untuk n = 6. Jumlah edge tidak berarahnya hanya setengahnya, karena tiap edge tercatat dua kali.",
      en: "Every vertex is linked to the other n - 1, so the neighbor lists hold n(n - 1) entries, 30 for n = 6. The number of undirected edges is only half of that, because each edge is recorded twice.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const graph: number[][] = [];
  for (let u = 0; u < n; u++) {
    graph.push([]);
    for (let v = 0; v < n; v++) {
      if (u !== v) graph[u].push(v);
    }
  }
  for (const list of graph) {
    for (const v of list) console.log(v);
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "n(n-1)",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "graph-1-in-degrees",
    prompt: {
      id: "Edge [u, v] berarah dari u ke v, dengan vertex 0 sampai n - 1. Tulis inDegrees(n, edges) yang mengembalikan array sepanjang n, berisi jumlah edge yang masuk ke setiap vertex.",
      en: "An edge [u, v] points from u to v, with vertices 0 to n - 1. Write inDegrees(n, edges), which returns an array of length n holding the number of edges arriving at each vertex.",
    },
    starter: `function inDegrees(n: number, edges: number[][]): number[] {

}`,
    solution: `function inDegrees(n: number, edges: number[][]): number[] {
  const degrees: number[] = [];
  for (let i = 0; i < n; i++) degrees.push(0);
  for (const [, v] of edges) degrees[v]++;
  return degrees;
}`,
    explanation: {
      id: "Hanya ujung tujuan v yang bertambah. Kalau u ikut ditambah, yang dihitung adalah degree graph tidak berarah. Semua vertex harus mulai dari 0, termasuk yang tidak punya edge.",
      en: "Only the target v goes up. Adding to u as well would count the degree of an undirected graph. Every vertex must start at 0, including those without edges.",
    },
    task: {
      type: "code",
      tests: [
        { call: "inDegrees(3, [[0, 1], [2, 1]])", expected: "[0, 2, 0]" },
        { call: "inDegrees(2, [[0, 1], [1, 0]])", expected: "[1, 1]" },
        { call: "inDegrees(0, [])", expected: "[]", hidden: true },
        { call: "inDegrees(3, [])", expected: "[0, 0, 0]", hidden: true },
        { call: "inDegrees(4, [[3, 0], [2, 0], [1, 0]])", expected: "[3, 0, 0, 0]", hidden: true },
      ],
    },
  },
];

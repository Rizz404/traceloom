import type { Question } from "../types";

const base = { version: 1, level: "dfs-1" };

export const dfs1: Question[] = [
  {
    ...base,
    id: "dfs-1-enter-leave",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "visit masuk ke neighbor pertama sampai habis sebelum mencoba neighbor berikutnya. Jadi 0, 1, 3 dimasuki, lalu 3 dan 1 selesai, baru 2. Saat di 2, vertex 3 sudah ada di seen.",
      en: "visit goes all the way into the first neighbor before trying the next one. So 0, 1 and 3 are entered, then 3 and 1 finish, and only then comes 2. At 2, vertex 3 is already in seen.",
    },
    task: {
      type: "output",
      code: `const graph = [[1, 2], [3], [3], []];
const seen = new Set<number>();
function visit(u: number): void {
  seen.add(u);
  console.log("in", u);
  for (const v of graph[u]) {
    if (!seen.has(v)) visit(v);
  }
  console.log("out", u);
}
visit(0);`,
    },
  },
  {
    ...base,
    id: "dfs-1-vs-bfs",
    prompt: {
      id: "Kedua pencarian mulai dari 0 dan memeriksa neighbor sesuai urutan daftar. DFS di sini versi rekursif, yang mencatat vertex saat pertama dimasuki.",
      en: "Both searches start at 0 and check neighbors in list order. DFS here is the recursive one, which records a vertex when it is first entered.",
    },
    code: `const graph = [
  [1, 4],    // 0
  [0, 2, 3], // 1
  [1],       // 2
  [1],       // 3
  [0],       // 4
];`,
    choices: [
      {
        prompt: { id: "Urutan DFS", en: "DFS order" },
        options: [
          { id: "0, 1, 4, 2, 3", en: "0, 1, 4, 2, 3" },
          { id: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" },
          { id: "0, 4, 1, 3, 2", en: "0, 4, 1, 3, 2" },
        ],
      },
      {
        prompt: { id: "Vertex ketiga pada BFS", en: "Third vertex in BFS" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "DFS menyelesaikan seluruh cabang 1, termasuk 2 dan 3, sebelum kembali ke 4. BFS memproses semua neighbor 0 dulu, yaitu 1 lalu 4, jadi vertex ketiganya 4.",
      en: "DFS finishes the whole branch of 1, including 2 and 3, before going back to 4. BFS handles all neighbors of 0 first, 1 and then 4, so its third vertex is 4.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "dfs-1-reachable",
    prompt: {
      id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex, boleh punya cycle. Tulis reachable(graph, start, goal) yang mengembalikan true jika ada jalur dari start ke goal. Vertex selalu bisa mencapai dirinya sendiri. Kedua vertex selalu ada.",
      en: "graph is a directed adjacency list with at most 100 vertices and may have cycles. Write reachable(graph, start, goal), which returns true when there is a path from start to goal. A vertex can always reach itself. Both vertices always exist.",
    },
    starter: `function reachable(graph: number[][], start: number, goal: number): boolean {

}`,
    solution: `function reachable(graph: number[][], start: number, goal: number): boolean {
  const seen = new Set<number>();
  function visit(u: number): boolean {
    if (u === goal) return true;
    seen.add(u);
    for (const v of graph[u]) {
      if (!seen.has(v) && visit(v)) return true;
    }
    return false;
  }
  return visit(start);
}`,
    explanation: {
      id: "seen mencegah pencarian berputar pada cycle. Hasil true harus diteruskan ke pemanggil. Kesalahan yang sering terjadi adalah memanggil visit(v) lalu membuang hasilnya.",
      en: "seen stops the search from going round a cycle. A true result has to be passed back to the caller. A common mistake is to call visit(v) and throw its result away.",
    },
    task: {
      type: "code",
      tests: [
        { call: "reachable([[1], [2], [0], []], 0, 2)", expected: "true" },
        { call: "reachable([[1], [2], [0], []], 0, 3)", expected: "false" },
        { call: "reachable([[]], 0, 0)", expected: "true", hidden: true },
        { call: "reachable([[1], []], 1, 0)", expected: "false", hidden: true },
        { call: "reachable([[1, 2], [0], [3], []], 0, 3)", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dfs-1-stack-trace",
    prompt: {
      id: "DFS ini memakai stack sendiri. pop mengambil elemen terakhir. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "This DFS keeps its own stack. pop takes the last element. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    explanation: {
      id: "Neighbor 1 didorong sebelum 2, jadi 2 keluar lebih dulu. Karena itu urutannya 0, 2, 3, 1, berbeda dari versi rekursif. Vertex baru ditandai saat keluar dari stack.",
      en: "Neighbor 1 is pushed before 2, so 2 comes out first. That is why the order is 0, 2, 3, 1, unlike the recursive version. A vertex is marked only when it leaves the stack.",
    },
    task: {
      type: "trace",
      code: `const graph = [[1, 2], [], [3], []];
const seen = new Set<number>();
const order: number[] = [];
const stack = [0];
while (stack.length > 0) {
  const u = stack.pop()!;
  if (seen.has(u)) continue;
  seen.add(u);
  order.push(u);
  for (const v of graph[u]) stack.push(v);
}
console.log(order);`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["u", "stack", "order"] },
        { line: 9, visit: 2, variables: ["u", "stack", "order"] },
        { line: 9, visit: 3, variables: ["u", "stack", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "dfs-1-chain-cost",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once, for n ≥ 1. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Log visit berjalan sekali untuk tiap dari n vertex. Log edge berjalan sekali untuk tiap dari n - 1 edge berarah. Totalnya 2n - 1, atau 15 untuk n = 8.",
      en: "The visit log runs once for each of the n vertices. The edge log runs once for each of the n - 1 directed edges. The total is 2n - 1, or 15 for n = 8.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const graph: number[][] = [];
  for (let i = 0; i < n; i++) graph.push(i + 1 < n ? [i + 1] : []);
  const seen = new Set<number>();
  function visit(u: number): void {
    seen.add(u);
    console.log("visit", u);
    for (const v of graph[u]) {
      console.log("edge", u, v);
      if (!seen.has(v)) visit(v);
    }
  }
  visit(0);
}`,
      call: "work(n)",
      n: 8,
      formula: "2n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "dfs-1-order",
    prompt: {
      id: "graph adalah adjacency list dengan paling banyak 100 vertex, boleh punya cycle. Tulis dfsOrder(graph, start) dengan DFS rekursif: catat vertex saat pertama dimasuki, lalu periksa neighbornya sesuai urutan daftar. Kembalikan hanya vertex yang bisa dicapai. start selalu ada.",
      en: "graph is an adjacency list with at most 100 vertices and may have cycles. Write dfsOrder(graph, start) with recursive DFS: record a vertex when it is first entered, then check its neighbors in list order. Return only reachable vertices. start always exists.",
    },
    starter: `function dfsOrder(graph: number[][], start: number): number[] {

}`,
    solution: `function dfsOrder(graph: number[][], start: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  function visit(u: number): void {
    seen.add(u);
    order.push(u);
    for (const v of graph[u]) {
      if (!seen.has(v)) visit(v);
    }
  }
  visit(start);
  return order;
}`,
    explanation: {
      id: "seen dan order dibagi oleh semua panggilan. Kalau seen dibuat baru di tiap panggilan, cycle membuat rekursi tidak pernah berhenti. Pemeriksaan seen dilakukan tepat sebelum masuk, karena cabang sebelumnya mungkin sudah mengunjungi vertex itu.",
      en: "seen and order are shared by all calls. If each call made a new seen, a cycle would keep the recursion going forever. The check happens right before entering, because an earlier branch may have visited that vertex already.",
    },
    task: {
      type: "code",
      tests: [
        { call: "dfsOrder([[1, 3], [2], [], []], 0)", expected: "[0, 1, 2, 3]" },
        { call: "dfsOrder([[1], [2], [0]], 2)", expected: "[2, 0, 1]" },
        { call: "dfsOrder([[]], 0)", expected: "[0]", hidden: true },
        { call: "dfsOrder([[1, 2], [2], [], [0]], 0)", expected: "[0, 1, 2]", hidden: true },
        { call: "dfsOrder([[2, 1], [0, 3], [0, 1], [1]], 0)", expected: "[0, 2, 1, 3]", hidden: true },
      ],
    },
  },
];

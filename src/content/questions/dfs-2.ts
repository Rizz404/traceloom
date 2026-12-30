import type { Question } from "../types";

const base = { version: 1, level: "dfs-2" };

export const dfs2: Question[] = [
  {
    ...base,
    id: "dfs-2-components-output",
    prompt: {
      id: "Graph ini tidak berarah. Tulis semua output program, satu baris per console.log().",
      en: "This graph is undirected. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Loop luar hanya memulai DFS dari vertex yang belum dikunjungi, dan setiap awal baru adalah satu component. Component-nya adalah {0, 2}, {1, 4}, dan {3}. Vertex tanpa edge tetap dihitung.",
      en: "The outer loop starts a DFS only from a vertex not visited yet, and every new start is one component. The components are {0, 2}, {1, 4} and {3}. A vertex without edges still counts.",
    },
    task: {
      type: "output",
      code: `const graph = [[2], [4], [0], [], [1]];
const seen = new Set<number>();
function size(u: number): number {
  seen.add(u);
  let total = 1;
  for (const v of graph[u]) {
    if (!seen.has(v)) total += size(v);
  }
  return total;
}
let count = 0;
for (let u = 0; u < graph.length; u++) {
  if (seen.has(u)) continue;
  count++;
  console.log(u, size(u));
}
console.log(count);`,
    },
  },
  {
    ...base,
    id: "dfs-2-parent",
    prompt: {
      id: "Graph tidak berarah ini punya dua edge: 0-1 dan 1-2. hasCycle dipanggil dengan u = 0 dan seen kosong.",
      en: "This undirected graph has two edges: 0-1 and 1-2. hasCycle is called with u = 0 and an empty seen.",
    },
    code: `const graph = [[1], [0, 2], [1]];
function hasCycle(u: number, seen: Set<number>): boolean {
  seen.add(u);
  for (const v of graph[u]) {
    if (seen.has(v)) return true;
    if (hasCycle(v, seen)) return true;
  }
  return false;
}`,
    choices: [
      {
        prompt: { id: "Hasil hasCycle(0, new Set())", en: "Result of hasCycle(0, new Set())" },
        options: [
          { id: "true, walaupun tidak ada cycle", en: "true, although there is no cycle" },
          { id: "false", en: "false" },
          { id: "Rekursi tidak pernah berhenti", en: "The recursion never stops" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang benar", en: "The correct fix" },
        options: [
          { id: "Hapus seen.add(u)", en: "Remove seen.add(u)" },
          { id: "Lewati neighbor yang merupakan parent", en: "Skip the neighbor that is the parent" },
          { id: "Selalu kembalikan false", en: "Always return false" },
        ],
      },
    ],
    explanation: {
      id: "Dari 1, neighbor 0 sudah ada di seen karena itu vertex asal kita. Edge yang sama terbaca dari dua sisi, bukan cycle. Kirim parent sebagai parameter dan lewati ia.",
      en: "From 1, neighbor 0 is already in seen because it is where we came from. That is the same edge read from its other side, not a cycle. Pass the parent as a parameter and skip it.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "dfs-2-count-components",
    prompt: {
      id: "Graph tidak berarah punya vertex 0 sampai n - 1, dengan n paling banyak 100. Tulis countComponents(n, edges) yang mengembalikan jumlah connected component. Vertex tanpa edge adalah satu component. edges boleh mengandung cycle.",
      en: "An undirected graph has vertices 0 to n - 1, with n at most 100. Write countComponents(n, edges), which returns the number of connected components. A vertex without edges is one component. edges may form cycles.",
    },
    starter: `function countComponents(n: number, edges: number[][]): number {

}`,
    solution: `function countComponents(n: number, edges: number[][]): number {
  const graph: number[][] = [];
  for (let i = 0; i < n; i++) graph.push([]);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }
  const seen = new Set<number>();
  function visit(u: number): void {
    seen.add(u);
    for (const v of graph[u]) {
      if (!seen.has(v)) visit(v);
    }
  }
  let count = 0;
  for (let u = 0; u < n; u++) {
    if (seen.has(u)) continue;
    count++;
    visit(u);
  }
  return count;
}`,
    explanation: {
      id: "Setiap DFS baru menandai satu component penuh, jadi hitung berapa kali DFS dimulai. Rumus n dikurangi jumlah edge salah jika ada cycle.",
      en: "Every new DFS marks one whole component, so count how many times a DFS starts. The formula n minus the number of edges is wrong when there is a cycle.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countComponents(5, [[0, 1], [3, 4]])", expected: "3" },
        { call: "countComponents(3, [[0, 1], [1, 2]])", expected: "1" },
        { call: "countComponents(0, [])", expected: "0", hidden: true },
        { call: "countComponents(4, [])", expected: "4", hidden: true },
        { call: "countComponents(4, [[0, 1], [1, 2], [2, 0]])", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dfs-2-state-trace",
    prompt: {
      id: "Graph ini berarah. state berisi 0 (belum dikunjungi), 1 (masih di jalur aktif), atau 2 (selesai). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1].",
      en: "This graph is directed. state holds 0 (not visited), 1 (on the active path) or 2 (finished). Fill in the variables right after the given line has run. Write an array like [0, 1].",
    },
    explanation: {
      id: "Vertex menjadi 1 saat dimasuki dan 2 saat semua neighbornya selesai. Vertex 2 selesai lebih dulu, lalu 1. Saat 3 memeriksa 2, statusnya sudah 2, jadi itu bukan cycle.",
      en: "A vertex becomes 1 when entered and 2 when all its neighbors are done. Vertex 2 finishes first, then 1. When 3 checks 2, its state is already 2, so that is not a cycle.",
    },
    task: {
      type: "trace",
      code: `const graph = [[1, 3], [2], [], [2]];
const state = [0, 0, 0, 0];
function visit(u: number): void {
  state[u] = 1;
  for (const v of graph[u]) {
    if (state[v] === 0) visit(v);
  }
  state[u] = 2;
}
visit(0);
console.log(state);`,
      checkpoints: [
        { line: 4, visit: 3, variables: ["u", "state"] },
        { line: 8, visit: 2, variables: ["u", "state"] },
        { line: 4, visit: 4, variables: ["u", "state"] },
      ],
    },
  },
  {
    ...base,
    id: "dfs-2-which-cycle",
    prompt: {
      id: "Keduanya graph berarah. A punya edge 0→1, 0→2, 1→2. B punya edge 0→1, 1→2, 2→0. DFS memakai tiga status: belum, aktif, selesai.",
      en: "Both graphs are directed. A has the edges 0→1, 0→2, 1→2. B has the edges 0→1, 1→2, 2→0. DFS uses three states: new, active, finished.",
    },
    choices: [
      {
        prompt: { id: "Graph yang punya cycle", en: "Which graph has a cycle" },
        options: [
          { id: "A saja", en: "Only A" },
          { id: "A dan B", en: "A and B" },
          { id: "B saja", en: "Only B" },
        ],
      },
      {
        prompt: { id: "Cycle terdeteksi saat DFS menemukan edge ke vertex yang...", en: "A cycle is detected when DFS finds an edge to a vertex that is..." },
        options: [
          { id: "aktif", en: "active" },
          { id: "selesai", en: "finished" },
          { id: "belum dikunjungi", en: "new" },
        ],
      },
    ],
    explanation: {
      id: "Di A, vertex 2 dicapai dua kali, tetapi tidak ada arah yang kembali. Di B, edge 2→0 menuju vertex yang masih aktif di jalur saat ini. Sekadar pernah dikunjungi belum berarti cycle.",
      en: "In A, vertex 2 is reached twice, but no direction leads back. In B, the edge 2→0 points to a vertex still active on the current path. Being visited before does not yet mean a cycle.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "dfs-2-has-cycle",
    prompt: {
      id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex, dan tidak harus terhubung. Tulis hasCycle(graph) yang mengembalikan true jika ada cycle di mana saja. Edge dari vertex ke dirinya sendiri adalah cycle.",
      en: "graph is a directed adjacency list with at most 100 vertices, not necessarily connected. Write hasCycle(graph), which returns true when there is a cycle anywhere. An edge from a vertex to itself is a cycle.",
    },
    starter: `function hasCycle(graph: number[][]): boolean {

}`,
    solution: `function hasCycle(graph: number[][]): boolean {
  const state: number[] = [];
  for (let i = 0; i < graph.length; i++) state.push(0);
  function visit(u: number): boolean {
    state[u] = 1;
    for (const v of graph[u]) {
      if (state[v] === 1) return true;
      if (state[v] === 0 && visit(v)) return true;
    }
    state[u] = 2;
    return false;
  }
  for (let u = 0; u < graph.length; u++) {
    if (state[u] === 0 && visit(u)) return true;
  }
  return false;
}`,
    explanation: {
      id: "Edge ke vertex aktif berarti kita kembali ke jalur sendiri. Vertex yang selesai aman untuk dilewati. Mulai DFS dari setiap vertex yang belum dikunjungi, karena cycle bisa ada di bagian yang tidak terhubung dengan vertex 0.",
      en: "An edge to an active vertex means we came back to our own path. Finished vertices are safe to skip. Start a DFS from every new vertex, because a cycle can sit in a part that vertex 0 does not reach.",
    },
    task: {
      type: "code",
      tests: [
        { call: "hasCycle([[1], [2], [0]])", expected: "true" },
        { call: "hasCycle([[1, 2], [2], []])", expected: "false" },
        { call: "hasCycle([])", expected: "false", hidden: true },
        { call: "hasCycle([[0]])", expected: "true", hidden: true },
        { call: "hasCycle([[], [2], [3], [1]])", expected: "true", hidden: true },
        { call: "hasCycle([[1, 2], [3], [3], []])", expected: "false", hidden: true },
      ],
    },
  },
];

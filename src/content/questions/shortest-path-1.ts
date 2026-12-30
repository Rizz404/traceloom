import type { Question } from "../types";

const base = { version: 1, level: "shortest-path-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const shortestPath1: Question[] = [
  {
    ...base,
    id: "shortest-path-1-fewest-or-cheapest",
    prompt: {
      id: "Edge berarah dengan bobot: A -> B (10), A -> C (2), C -> D (3), D -> B (1). Jawab untuk perjalanan dari A ke B.",
      en: "Directed weighted edges: A -> B (10), A -> C (2), C -> D (3), D -> B (1). Answer for the trip from A to B.",
    },
    choices: [
      { prompt: { id: "Total bobot termurah", en: "Cheapest total weight" }, options: options("10", "6", "5", "4") },
      {
        prompt: { id: "Jumlah edge pada jalur yang ditemukan BFS biasa", en: "Edges on the path plain BFS finds" },
        options: options("1", "2", "3"),
      },
    ],
    explanation: {
      id: "Jalur A, C, D, B berbobot 2 + 3 + 1 = 6. BFS mengabaikan bobot dan memilih edge langsung karena hanya 1 edge, padahal bobotnya 10. Edge paling sedikit belum tentu paling murah.",
      en: "The path A, C, D, B weighs 2 + 3 + 1 = 6. BFS ignores weights and takes the direct edge because it is only 1 edge, although it weighs 10. Fewest edges is not the same as cheapest.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "shortest-path-1-relax",
    prompt: {
      id: "Edge [from, to, weight] berarah. Relaxation memperbarui jarak jika lewat from lebih murah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Edge [from, to, weight] is directed. Relaxation updates a distance when going through from is cheaper. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "dist[2] awalnya 7 lewat edge langsung, lalu turun menjadi 5 lewat node 1. Setelah itu dist[3] dihitung dari 5, bukan dari 7. Kesalahan umum adalah memakai jarak lama.",
      en: "dist[2] is first 7 through the direct edge, then drops to 5 through node 1. After that dist[3] is computed from 5, not from 7. A common mistake is to use the old distance.",
    },
    task: {
      type: "trace",
      code: `const edges = [[0, 2, 7], [0, 1, 2], [1, 2, 3], [2, 3, 4]];
const dist = [0, 100, 100, 100];
for (const [from, to, weight] of edges) {
  const cost = dist[from] + weight;
  if (cost < dist[to]) dist[to] = cost;
  console.log(to, dist[to]);
}`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["cost", "dist"] },
        { line: 6, visit: 3, variables: ["cost", "dist"] },
        { line: 6, visit: 4, variables: ["cost", "dist"] },
      ],
    },
  },
  {
    ...base,
    id: "shortest-path-1-distances",
    prompt: {
      id: "Ada n node bernomor 0 sampai n - 1. Edge [from, to, weight] berarah dan weight tidak negatif. Lengkapi distances(n, edges, start) yang mengembalikan array berisi total bobot termurah dari start ke setiap node, dengan -1 untuk node yang tidak bisa dicapai.",
      en: "There are n nodes numbered 0 to n - 1. Edge [from, to, weight] is directed and weight is not negative. Complete distances(n, edges, start), which returns an array with the cheapest total weight from start to every node, using -1 for nodes that cannot be reached.",
    },
    starter: `function distances(n: number, edges: number[][], start: number): number[] {
  return [];
}`,
    solution: `function distances(n: number, edges: number[][], start: number): number[] {
  const dist: number[] = [];
  const done: boolean[] = [];
  for (let i = 0; i < n; i++) {
    dist.push(Infinity);
    done.push(false);
  }
  dist[start] = 0;
  for (let round = 0; round < n; round++) {
    let node = -1;
    for (let v = 0; v < n; v++) {
      if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
    }
    done[node] = true;
    for (const [from, to, weight] of edges) {
      if (from === node && dist[node] + weight < dist[to]) dist[to] = dist[node] + weight;
    }
  }
  return dist.map((d) => (d === Infinity ? -1 : d));
}`,
    explanation: {
      id: "Dijkstra berulang kali mengambil node belum selesai dengan jarak terkecil, lalu me-relax edge keluarnya. Karena bobot tidak negatif, jarak node yang diambil sudah final. Ubah Infinity menjadi -1 hanya di akhir.",
      en: "Dijkstra repeatedly takes the unfinished node with the smallest distance and relaxes its outgoing edges. Since no weight is negative, the distance of the taken node is final. Turn Infinity into -1 only at the end.",
    },
    task: {
      type: "code",
      tests: [
        { call: "distances(3, [[0, 1, 4], [0, 2, 1], [2, 1, 2]], 0)", expected: "[0, 3, 1]" },
        { call: "distances(3, [[0, 1, 5]], 0)", expected: "[0, 5, -1]" },
        { call: "distances(1, [], 0)", expected: "[0]", hidden: true },
        { call: "distances(3, [[0, 1, 2], [2, 1, 3]], 2)", expected: "[-1, 3, 0]", hidden: true },
        { call: "distances(3, [[0, 1, 0], [1, 2, 0], [0, 2, 8], [0, 1, 6]], 0)", expected: "[0, 0, 0]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "shortest-path-1-order",
    prompt: {
      id: "Program ini menjalankan Dijkstra pada graph berarah. graph[v] berisi pasangan [tetangga, bobot]. Tulis semua output program, satu baris per console.log().",
      en: "This program runs Dijkstra on a directed graph. graph[v] holds pairs of [neighbor, weight]. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Node diambil menurut jarak sementara terkecil: 0, lalu 2 (jarak 1), lalu 1 (jarak 3), lalu 3 (jarak 4). Jarak node 1 sempat 5 sebelum diperbaiki lewat node 2.",
      en: "Nodes are taken by the smallest tentative distance: 0, then 2 (distance 1), then 1 (distance 3), then 3 (distance 4). Node 1 had distance 5 before node 2 improved it.",
    },
    task: {
      type: "output",
      code: `const graph = [[[1, 5], [2, 1]], [[3, 1]], [[1, 2], [3, 7]], []];
const dist = [0, 100, 100, 100];
const done = [false, false, false, false];
for (let round = 0; round < 4; round++) {
  let node = -1;
  for (let v = 0; v < 4; v++) {
    if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
  }
  done[node] = true;
  console.log(node, dist[node]);
  for (const [to, weight] of graph[node]) {
    dist[to] = Math.min(dist[to], dist[node] + weight);
  }
}`,
    },
  },
  {
    ...base,
    id: "shortest-path-1-negative",
    prompt: {
      id: "Edge berarah: A -> B (2), A -> C (5), C -> B (-4). Versi Dijkstra ini tidak pernah mengubah jarak node yang sudah selesai. Berapa jarak B yang ia laporkan, dan berapa yang benar?",
      en: "Directed edges: A -> B (2), A -> C (5), C -> B (-4). This version of Dijkstra never changes the distance of a finished node. What distance does it report for B, and what is the correct one?",
    },
    choices: [
      { prompt: { id: "Dilaporkan", en: "Reported" }, options: options("1", "2", "5") },
      { prompt: { id: "Benar", en: "Correct" }, options: options("1", "2", "-4") },
    ],
    explanation: {
      id: "B selesai lebih dulu dengan jarak 2 karena lebih kecil daripada 5. Padahal A, C, B berbobot 5 - 4 = 1. Bobot negatif mematahkan anggapan bahwa jalur hanya bisa makin mahal.",
      en: "B is finished first with distance 2 because it is smaller than 5. But A, C, B weighs 5 - 4 = 1. A negative weight breaks the assumption that a path can only get more expensive.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "shortest-path-1-path",
    prompt: {
      id: "Edge [from, to, weight] berarah, weight positif, node bernomor 0 sampai n - 1, dan setiap input punya paling banyak satu jalur termurah dari start ke goal. Lengkapi cheapestPath(n, edges, start, goal) yang mengembalikan node-node jalur itu berurutan dari start sampai goal. Jika goal tidak bisa dicapai, kembalikan array kosong. Jika start sama dengan goal, kembalikan [start].",
      en: "Edge [from, to, weight] is directed, weights are positive, nodes are numbered 0 to n - 1, and every input has at most one cheapest path from start to goal. Complete cheapestPath(n, edges, start, goal), which returns the nodes of that path in order from start to goal. If goal cannot be reached, return an empty array. If start equals goal, return [start].",
    },
    starter: `function cheapestPath(n: number, edges: number[][], start: number, goal: number): number[] {
  return [];
}`,
    solution: `function cheapestPath(n: number, edges: number[][], start: number, goal: number): number[] {
  const dist: number[] = [];
  const prev: number[] = [];
  const done: boolean[] = [];
  for (let i = 0; i < n; i++) {
    dist.push(Infinity);
    prev.push(-1);
    done.push(false);
  }
  dist[start] = 0;
  for (let round = 0; round < n; round++) {
    let node = -1;
    for (let v = 0; v < n; v++) {
      if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
    }
    done[node] = true;
    for (const [from, to, weight] of edges) {
      if (from === node && dist[node] + weight < dist[to]) {
        dist[to] = dist[node] + weight;
        prev[to] = node;
      }
    }
  }
  if (dist[goal] === Infinity) return [];
  const path: number[] = [];
  for (let v = goal; v !== -1; v = prev[v]) path.push(v);
  return path.reverse();
}`,
    explanation: {
      id: "Setiap kali jarak sebuah node membaik, catat node sebelumnya. Di akhir, telusuri catatan itu mundur dari goal lalu balik hasilnya. Catatan harus ikut diganti saat ada jalur yang lebih murah.",
      en: "Every time the distance of a node improves, record the node before it. At the end, follow those records back from goal and reverse the result. The record must be replaced too when a cheaper path appears.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestPath(4, [[0, 3, 9], [0, 1, 2], [1, 3, 3]], 0, 3)", expected: "[0, 1, 3]" },
        { call: "cheapestPath(3, [[0, 1, 1]], 0, 2)", expected: "[]" },
        { call: "cheapestPath(1, [], 0, 0)", expected: "[0]", hidden: true },
        { call: "cheapestPath(3, [[0, 1, 1], [1, 2, 1]], 2, 0)", expected: "[]", hidden: true },
        { call: "cheapestPath(5, [[4, 0, 10], [4, 2, 1], [2, 3, 1], [3, 0, 1], [0, 1, 1]], 4, 1)", expected: "[4, 2, 3, 0, 1]", hidden: true },
      ],
    },
  },
];

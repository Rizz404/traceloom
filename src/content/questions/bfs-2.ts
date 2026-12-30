import type { Question } from "../types";

const base = { version: 1, level: "bfs-2" };

export const bfs2: Question[] = [
  {
    ...base,
    id: "bfs-2-dist-trace",
    prompt: {
      id: "Edge tidak berarah dan tanpa bobot. dist[v] bernilai -1 selama v belum ditemukan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1].",
      en: "The edges are undirected and unweighted. dist[v] is -1 while v has not been found. Fill in the variables right after the given line has run. Write an array like [0, 1].",
    },
    explanation: {
      id: "Jarak neighbor baru adalah jarak u ditambah 1, dan diisi sekali saja. Vertex 3 mendapat jarak 2 lewat vertex 1. Saat vertex 2 diproses, dist[3] bukan -1 lagi, jadi tidak berubah.",
      en: "The distance of a new neighbor is the distance of u plus 1, and it is set only once. Vertex 3 gets distance 2 through vertex 1. When vertex 2 is processed, dist[3] is no longer -1, so it does not change.",
    },
    task: {
      type: "trace",
      code: `const graph = [[1, 2], [0, 3], [0, 3], [1, 2, 4], [3]];
const dist = [0, -1, -1, -1, -1];
const queue = [0];
for (let head = 0; head < queue.length; head++) {
  const u = queue[head];
  for (const v of graph[u]) {
    if (dist[v] === -1) {
      dist[v] = dist[u] + 1;
      queue.push(v);
    }
  }
}
console.log(dist);`,
      checkpoints: [
        { line: 9, visit: 2, variables: ["u", "dist", "queue"] },
        { line: 9, visit: 3, variables: ["u", "dist", "queue"] },
        { line: 9, visit: 4, variables: ["u", "dist", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "bfs-2-which-path",
    prompt: {
      id: "BFS mulai dari 0. parent[v] diisi saat v pertama kali ditemukan, dan neighbor diperiksa sesuai urutan daftar. Jalur ke 4 dibaca dengan mengikuti parent.",
      en: "BFS starts at 0. parent[v] is set when v is first found, and neighbors are checked in list order. The path to 4 is read by following parent.",
    },
    code: `const graph = [
  [2, 1],    // 0
  [0, 3],    // 1
  [0, 3],    // 2
  [2, 1, 4], // 3
  [3],       // 4
];`,
    choices: [
      {
        prompt: { id: "parent[3]", en: "parent[3]" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Jalur terpendek yang dihasilkan", en: "The shortest path produced" },
        options: [
          { id: "0, 2, 3, 4", en: "0, 2, 3, 4" },
          { id: "0, 1, 3, 4", en: "0, 1, 3, 4" },
          { id: "0, 4", en: "0, 4" },
        ],
      },
    ],
    explanation: {
      id: "Dari 0, vertex 2 masuk queue sebelum 1, sehingga 2 yang pertama menemukan 3. Ada dua jalur terpendek berpanjang 3 edge, dan urutan neighbor menentukan mana yang dipilih.",
      en: "From 0, vertex 2 enters the queue before 1, so 2 is the one that first finds 3. There are two shortest paths with 3 edges, and neighbor order decides which one is picked.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "bfs-2-steps",
    prompt: {
      id: "graph adalah adjacency list tanpa bobot, boleh berarah. Tulis steps(graph, start, goal) yang mengembalikan jumlah edge paling sedikit dari start ke goal. Jika start sama dengan goal, hasilnya 0. Jika goal tidak bisa dicapai, hasilnya -1. Kedua vertex selalu ada.",
      en: "graph is an unweighted adjacency list and may be directed. Write steps(graph, start, goal), which returns the fewest edges from start to goal. If start equals goal, the result is 0. If goal cannot be reached, the result is -1. Both vertices always exist.",
    },
    starter: `function steps(graph: number[][], start: number, goal: number): number {

}`,
    solution: `function steps(graph: number[][], start: number, goal: number): number {
  const dist = new Map([[start, 0]]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    if (u === goal) return dist.get(u)!;
    for (const v of graph[u]) {
      if (dist.has(v)) continue;
      dist.set(v, dist.get(u)! + 1);
      queue.push(v);
    }
  }
  return -1;
}`,
    explanation: {
      id: "BFS menemukan vertex berurutan menurut jarak, jadi saat goal keluar dari queue jaraknya sudah minimum. Menghitung banyaknya vertex yang sudah diproses bukan jarak.",
      en: "BFS finds vertices in order of distance, so when goal leaves the queue its distance is already the smallest. The number of vertices processed so far is not the distance.",
    },
    task: {
      type: "code",
      tests: [
        { call: "steps([[1, 2], [3], [3], []], 0, 3)", expected: "2" },
        { call: "steps([[1], []], 1, 0)", expected: "-1" },
        { call: "steps([[]], 0, 0)", expected: "0", hidden: true },
        { call: "steps([[1, 3], [2], [4], [4], []], 0, 4)", expected: "2", hidden: true },
        { call: "steps([[1], [2], [0], []], 0, 3)", expected: "-1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bfs-2-grid-output",
    prompt: {
      id: "Pada grid, 0 adalah jalan dan 1 adalah tembok. Gerak hanya ke bawah, atas, kanan, dan kiri. Tulis semua output program, satu baris per console.log().",
      en: "In the grid, 0 is open and 1 is a wall. Moves go only down, up, right and left. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Sel dicetak saat keluar dari queue, beserta jaraknya. Arah diperiksa dengan urutan bawah, atas, kanan, kiri. Tembok di (0, 1) dan (1, 1) memaksa jalur turun dulu, sehingga sel (0, 2) baru dicapai pada jarak 6.",
      en: "A cell is printed when it leaves the queue, with its distance. Directions are checked in the order down, up, right, left. The walls at (0, 1) and (1, 1) force the route down first, so cell (0, 2) is reached only at distance 6.",
    },
    task: {
      type: "output",
      code: `const grid = [[0, 1, 0], [0, 1, 0], [0, 0, 0]];
const moves = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const seen = new Set(["0,0"]);
const queue = [[0, 0, 0]];
for (let head = 0; head < queue.length; head++) {
  const [r, c, d] = queue[head];
  console.log(r, c, d);
  for (const [dr, dc] of moves) {
    const nr = r + dr;
    const nc = c + dc;
    const key = nr + "," + nc;
    if (grid[nr]?.[nc] === 0 && !seen.has(key)) {
      seen.add(key);
      queue.push([nr, nc, d + 1]);
    }
  }
}`,
    },
  },
  {
    ...base,
    id: "bfs-2-weights",
    prompt: {
      id: "Graph berarah dengan bobot: 0→1 berbobot 10, 0→2 berbobot 1, dan 2→1 berbobot 2. Jarak adalah jumlah bobot. BFS biasa mengabaikan bobot.",
      en: "A directed weighted graph: 0→1 has weight 10, 0→2 has weight 1 and 2→1 has weight 2. Distance is the sum of weights. Plain BFS ignores weights.",
    },
    choices: [
      {
        prompt: { id: "Jalur ke 1 yang ditemukan BFS", en: "The path to 1 that BFS finds" },
        options: [
          { id: "0, 2, 1", en: "0, 2, 1" },
          { id: "0, 1", en: "0, 1" },
          { id: "Tidak ada jalur", en: "No path" },
        ],
      },
      {
        prompt: { id: "Jarak terkecil yang sebenarnya ke 1", en: "The true smallest distance to 1" },
        options: [
          { id: "10", en: "10" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "BFS meminimalkan jumlah edge, jadi ia memilih edge langsung yang hanya satu langkah. Total bobot jalur itu 10, padahal lewat 2 hanya 1 + 2 = 3. BFS benar untuk jarak hanya jika semua edge sama beratnya.",
      en: "BFS minimizes the number of edges, so it picks the direct edge, which is one step. That path weighs 10, while going through 2 costs only 1 + 2 = 3. BFS gives correct distances only when all edges weigh the same.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "bfs-2-grid-steps",
    prompt: {
      id: "grid berisi 0 (jalan) dan 1 (tembok), dengan semua baris sama panjang dan minimal satu sel. Tulis gridSteps(grid) yang mengembalikan jumlah langkah paling sedikit dari sel kiri atas ke sel kanan bawah, bergerak hanya ke atas, bawah, kiri, atau kanan lewat sel 0. Jika tidak bisa, termasuk saat sel awal atau tujuan adalah tembok, kembalikan -1.",
      en: "grid holds 0 (open) and 1 (wall), all rows have the same length and there is at least one cell. Write gridSteps(grid), which returns the fewest moves from the top left cell to the bottom right cell, moving only up, down, left or right through 0 cells. If that is impossible, including when the start or goal is a wall, return -1.",
    },
    starter: `function gridSteps(grid: number[][]): number {

}`,
    solution: `function gridSteps(grid: number[][]): number {
  if (grid[0][0] === 1) return -1;
  const rows = grid.length;
  const cols = grid[0].length;
  const seen = new Set([0]);
  const queue = [[0, 0, 0]];
  for (let head = 0; head < queue.length; head++) {
    const [r, c, d] = queue[head];
    if (r === rows - 1 && c === cols - 1) return d;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr;
      const nc = c + dc;
      const key = nr * cols + nc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (grid[nr][nc] === 1 || seen.has(key)) continue;
      seen.add(key);
      queue.push([nr, nc, d + 1]);
    }
  }
  return -1;
}`,
    explanation: {
      id: "Sel adalah vertex, dan sel bebas yang bersebelahan terhubung oleh edge. BFS memberi jumlah langkah minimum. Hanya bergerak ke kanan dan bawah tidak cukup, karena jalur bisa harus naik atau mundur.",
      en: "Cells are vertices, and neighboring open cells are linked by edges. BFS gives the fewest moves. Moving only right and down is not enough, because a route may have to go up or back.",
    },
    task: {
      type: "code",
      tests: [
        { call: "gridSteps([[0, 0], [1, 0]])", expected: "2" },
        { call: "gridSteps([[0, 1], [1, 0]])", expected: "-1" },
        { call: "gridSteps([[0]])", expected: "0", hidden: true },
        { call: "gridSteps([[1, 0]])", expected: "-1", hidden: true },
        { call: "gridSteps([[0, 0], [0, 1]])", expected: "-1", hidden: true },
        { call: "gridSteps([[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]])", expected: "10", hidden: true },
      ],
    },
  },
];

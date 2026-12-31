import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "bfs-2-shortcut-path",
    prompt: {
      id: "Graph ini rantai tidak berarah 0, 1, 2, dan seterusnya, ditambah satu edge pintas dari 0 ke k. Program mencari jalur terpendek ke vertex terakhir. Tulis semua output program, satu baris per console.log().",
      en: "This graph is an undirected chain 0, 1, 2 and so on, plus one shortcut edge from 0 to k. The program looks for the shortest path to the last vertex. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [8, 5],
      (int) => {
        const n = int(7, 11);
        return [n, int(3, n - 2)];
      },
      ([n, k]) => ({
        explanation: {
          id: `Lewat edge pintas, BFS menemukan ${k} hanya satu langkah dari 0, lalu maju sampai ${n - 1}. Jalurnya punya ${n - k} edge, padahal lewat rantai saja ${n - 1} edge. Vertex 1 ada di rantai tetapi tidak ada di jalur terpendek.`,
          en: `Through the shortcut, BFS finds ${k} just one step from 0, then moves on to ${n - 1}. That path has ${n - k} edges, while the chain alone needs ${n - 1}. Vertex 1 is on the chain but not on the shortest path.`,
        },
        task: {
          type: "output",
          code: `const n = ${n};
const k = ${k};
const graph: number[][] = [];
for (let i = 0; i < n; i++) graph.push([]);
for (let i = 1; i < n; i++) {
  graph[i - 1].push(i);
  graph[i].push(i - 1);
}
graph[0].push(k);
graph[k].push(0);
const parent: number[] = [];
for (let i = 0; i < n; i++) parent.push(-1);
const queue = [0];
for (let head = 0; head < queue.length; head++) {
  for (const v of graph[queue[head]]) {
    if (v === 0 || parent[v] !== -1) continue;
    parent[v] = queue[head];
    queue.push(v);
  }
}
const path: number[] = [];
for (let v = n - 1; v !== -1; v = parent[v]) path.push(v);
console.log(path.reverse().join(" "));
console.log(path.length - 1);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bfs-2-one-way",
    prompt: {
      id: "Edge graph ini berarah dan hanya menunjuk dari i ke i + 1. BFS mulai dari s. Tulis semua output program, satu baris per console.log().",
      en: "The edges of this graph are directed and only point from i to i + 1. BFS starts at s. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [6, 3],
      (int) => {
        const n = int(5, 10);
        return [n, int(2, n - 2)];
      },
      ([n, s]) => ({
        explanation: {
          id: `Vertex di bawah ${s} tidak bisa dicapai karena edge hanya menunjuk ke angka yang lebih besar, jadi jaraknya tetap -1. Jarak ${s} ke dirinya sendiri adalah 0, dan vertex ${n - 1} berjarak ${n - 1 - s}.`,
          en: `Vertices below ${s} cannot be reached because edges only point to larger numbers, so their distance stays -1. The distance from ${s} to itself is 0, and vertex ${n - 1} is ${n - 1 - s} away.`,
        },
        task: {
          type: "output",
          code: `const n = ${n};
const s = ${s};
const graph: number[][] = [];
for (let i = 0; i < n; i++) graph.push(i + 1 < n ? [i + 1] : []);
const dist: number[] = [];
for (let i = 0; i < n; i++) dist.push(-1);
dist[s] = 0;
const queue = [s];
for (let head = 0; head < queue.length; head++) {
  for (const v of graph[queue[head]]) {
    if (dist[v] !== -1) continue;
    dist[v] = dist[queue[head]] + 1;
    queue.push(v);
  }
}
console.log(dist.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bfs-2-two-sources",
    prompt: {
      id: "BFS ini mulai dengan dua vertex sekaligus di queue: 0 dan b, keduanya berjarak 0. Graph-nya rantai 0 sampai n - 1. Tulis semua output program, satu baris per console.log().",
      en: "This BFS starts with two vertices in the queue at once: 0 and b, both at distance 0. The graph is a chain from 0 to n - 1. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [9, 6],
      (int) => {
        const n = int(7, 11);
        return [n, int(3, n - 2)];
      },
      ([n, b]) => ({
        explanation: {
          id: `Karena kedua sumber masuk queue dengan jarak 0, tiap vertex mendapat jarak ke sumber yang paling dekat. Vertex 1 berjarak 1 dari 0, sedangkan vertex ${n - 1} berjarak ${n - 1 - b} dari ${b}. Cukup satu BFS, tidak perlu dua.`,
          en: `Because both sources enter the queue at distance 0, every vertex gets the distance to the nearest source. Vertex 1 is 1 away from 0, while vertex ${n - 1} is ${n - 1 - b} away from ${b}. One BFS is enough, two are not needed.`,
        },
        task: {
          type: "output",
          code: `const n = ${n};
const b = ${b};
const dist: number[] = [];
for (let i = 0; i < n; i++) dist.push(-1);
dist[0] = 0;
dist[b] = 0;
const queue = [0, b];
for (let head = 0; head < queue.length; head++) {
  const u = queue[head];
  for (const v of [u - 1, u + 1]) {
    if (v < 0 || v >= n || dist[v] !== -1) continue;
    dist[v] = dist[u] + 1;
    queue.push(v);
  }
}
console.log(dist.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bfs-2-parent-trace",
    prompt: {
      id: "Graph ini berarah. parent[v] bernilai -1 selama v belum ditemukan, dan neighbor diperiksa sesuai urutan daftar. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "This graph is directed. parent[v] is -1 while v has not been found, and neighbors are checked in list order. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    explanation: {
      id: "parent diisi sekali, oleh vertex yang pertama menemukan. Vertex 4 ditemukan dari vertex 1. Vertex lain yang juga punya edge ke sana datang belakangan dan tidak mengubahnya.",
      en: "parent is set once, by the vertex that finds it first. Vertex 4 is found from vertex 1. Another vertex with an edge to it comes later and does not change it.",
    },
    task: {
      type: "trace",
      code: `const graph = [[2, 1], [3, 4], [3], [4], []];
const parent = [-1, -1, -1, -1, -1];
const seen = [true, false, false, false, false];
const queue = [0];
for (let head = 0; head < queue.length; head++) {
  const u = queue[head];
  for (const v of graph[u]) {
    if (seen[v]) continue;
    seen[v] = true;
    parent[v] = u;
    queue.push(v);
  }
}
console.log(parent);`,
      checkpoints: [
        { line: 11, visit: 2, variables: ["parent", "queue"] },
        { line: 11, visit: 3, variables: ["parent", "queue"] },
        { line: 11, visit: 4, variables: ["parent", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "bfs-2-walk-back",
    prompt: {
      id: "parent sudah diisi oleh BFS dari vertex 0. Program membaca jalur ke sebuah tujuan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "parent has been filled by a BFS from vertex 0. The program reads the path to a goal. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    explanation: {
      id: "Jalur dibaca mundur: dari tujuan 3, ikuti parent sampai -1. Karena itu path terisi dari tujuan ke awal, dan baru setelah dibalik menjadi 0, 2, 4, 1, 5, 3. Index array adalah vertex, isinya vertex sebelumnya.",
      en: "The path is read backwards: from the goal 3, follow parent until -1. So path fills from goal to start, and only after reversing it becomes 0, 2, 4, 1, 5, 3. The array index is a vertex, the value is the one before it.",
    },
    task: {
      type: "trace",
      code: `const parent = [-1, 4, 0, 5, 2, 1];
const path: number[] = [];
let v = 3;
while (v !== -1) {
  path.push(v);
  v = parent[v];
}
console.log(path.reverse());`,
      checkpoints: [
        { line: 6, visit: 2, variables: ["v", "path"] },
        { line: 6, visit: 3, variables: ["v", "path"] },
        { line: 6, visit: 4, variables: ["v", "path"] },
      ],
    },
  },
  {
    ...base,
    id: "bfs-2-direction",
    prompt: {
      id: "Graph ini berarah dan tanpa bobot. Jarak dihitung dalam jumlah edge.",
      en: "This graph is directed and unweighted. Distance is counted in edges.",
    },
    code: `const graph = [
  [1],    // 0
  [2],    // 1
  [3],    // 2
  [0, 2], // 3
];`,
    choices: [
      {
        prompt: { id: "Jarak dari 3 ke 0", en: "Distance from 3 to 0" },
        options: [
          { id: "1", en: "1" },
          { id: "3", en: "3" },
          { id: "Tidak bisa dicapai", en: "Cannot be reached" },
        ],
      },
      {
        prompt: { id: "Jarak dari 0 ke 3", en: "Distance from 0 to 3" },
        options: [
          { id: "1", en: "1" },
          { id: "Tidak bisa dicapai", en: "Cannot be reached" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "Ada edge langsung 3 -> 0, jadi jaraknya 1. Arah sebaliknya tidak boleh memakai edge itu dan harus lewat 0, 1, 2, 3, yaitu 3 edge. Pada graph berarah jarak bolak-balik bisa berbeda.",
      en: "There is a direct edge 3 -> 0, so that distance is 1. The other way cannot use that edge and has to go 0, 1, 2, 3, which is 3 edges. In a directed graph the two distances can differ.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "bfs-2-number-puzzle",
    prompt: {
      id: "Mulai dari angka 1. Satu langkah adalah tambah 1 atau kali 2. Berapa langkah paling sedikit untuk sampai ke 10? Anggap tiap angka sebagai vertex dan tiap langkah sebagai edge.",
      en: "Start at the number 1. One step is either add 1 or multiply by 2. What is the fewest number of steps to reach 10? Treat every number as a vertex and every step as an edge.",
    },
    choices: [
      {
        prompt: { id: "Jumlah langkah paling sedikit", en: "Fewest number of steps" },
        options: [
          { id: "5", en: "5" },
          { id: "4", en: "4" },
          { id: "9", en: "9" },
        ],
      },
      {
        prompt: { id: "Jalur yang terpendek", en: "The shortest path" },
        options: [
          { id: "1, 2, 4, 8, 9, 10", en: "1, 2, 4, 8, 9, 10" },
          { id: "1, 2, 3, 5, 10", en: "1, 2, 3, 5, 10" },
          { id: "1, 2, 4, 5, 10", en: "1, 2, 4, 5, 10" },
        ],
      },
    ],
    explanation: {
      id: "BFS memeriksa semua angka yang berjarak 1 langkah, lalu 2, dan seterusnya, sehingga menemukan 1, 2, 4, 5, 10 dengan 4 langkah. Mengalikan sedini mungkin (1, 2, 4, 8, 9, 10) butuh 5 langkah. Pilihan kedua memakai lompatan 3 ke 5, yang bukan satu langkah.",
      en: "BFS checks every number 1 step away, then 2, and so on, so it finds 1, 2, 4, 5, 10 with 4 steps. Multiplying as early as possible (1, 2, 4, 8, 9, 10) takes 5 steps. The second option jumps from 3 to 5, which is not one step.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "bfs-2-fix-path",
    prompt: {
      id: "shortestPath(graph, start, goal) harus mengembalikan jalur terpendek dari start ke goal, termasuk keduanya, dengan neighbor diperiksa sesuai urutan daftar. Jika goal tidak bisa dicapai, hasilnya kosong. Graph punya paling banyak 100 vertex. Kode ini salah, perbaiki.",
      en: "shortestPath(graph, start, goal) should return the shortest path from start to goal, including both, with neighbors checked in list order. If goal cannot be reached, the result is empty. The graph has at most 100 vertices. This code is wrong, fix it.",
    },
    starter: `function shortestPath(graph: number[][], start: number, goal: number): number[] {
  const parent: number[] = [];
  const seen: boolean[] = [];
  for (let i = 0; i < graph.length; i++) {
    parent.push(-1);
    seen.push(i === start);
  }
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    for (const v of graph[queue[head]]) {
      if (seen[v]) continue;
      seen[v] = true;
      parent[v] = queue[head];
      queue.push(v);
    }
  }
  const path: number[] = [];
  for (let v = goal; v !== start; v = parent[v]) path.push(v);
  return path.reverse();
}`,
    solution: `function shortestPath(graph: number[][], start: number, goal: number): number[] {
  const parent: number[] = [];
  const seen: boolean[] = [];
  for (let i = 0; i < graph.length; i++) {
    parent.push(-1);
    seen.push(i === start);
  }
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    for (const v of graph[queue[head]]) {
      if (seen[v]) continue;
      seen[v] = true;
      parent[v] = queue[head];
      queue.push(v);
    }
  }
  const path: number[] = [];
  if (!seen[goal]) return path;
  for (let v = goal; v !== -1; v = parent[v]) path.push(v);
  return path.reverse();
}`,
    explanation: {
      id: "Loop yang berhenti di start tidak pernah memasukkan start ke jalur. Ikuti parent sampai -1. Tetapi parent milik tujuan yang tidak ditemukan juga -1, jadi periksa dulu apakah goal pernah ditemukan.",
      en: "A loop that stops at start never adds start to the path. Follow parent until -1. But a goal that was never found also has parent -1, so first check whether goal was found.",
    },
    task: {
      type: "code",
      tests: [
        { call: "shortestPath([[1], [2], []], 0, 2)", expected: "[0, 1, 2]" },
        { call: "shortestPath([[2, 1], [3], [3], []], 0, 3)", expected: "[0, 2, 3]" },
        { call: "shortestPath([[]], 0, 0)", expected: "[0]", hidden: true },
        { call: "shortestPath([[1], [], []], 0, 2)", expected: "[]", hidden: true },
        { call: "shortestPath([[1], [0], [1]], 2, 0)", expected: "[2, 1, 0]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bfs-2-count-at-distance",
    prompt: {
      id: "graph adalah adjacency list tanpa bobot dengan paling banyak 100 vertex, boleh berarah. Tulis countAtDistance(graph, start, k) yang mengembalikan banyaknya vertex yang jarak terpendeknya dari start tepat k edge. Jarak start ke dirinya sendiri adalah 0, dan k tidak negatif.",
      en: "graph is an unweighted adjacency list with at most 100 vertices and may be directed. Write countAtDistance(graph, start, k), which returns how many vertices have a shortest distance of exactly k edges from start. The distance from start to itself is 0, and k is not negative.",
    },
    starter: `function countAtDistance(graph: number[][], start: number, k: number): number {

}`,
    solution: `function countAtDistance(graph: number[][], start: number, k: number): number {
  const dist: number[] = [];
  for (let i = 0; i < graph.length; i++) dist.push(-1);
  dist[start] = 0;
  const queue = [start];
  let count = 0;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    if (dist[u] === k) count++;
    for (const v of graph[u]) {
      if (dist[v] !== -1) continue;
      dist[v] = dist[u] + 1;
      queue.push(v);
    }
  }
  return count;
}`,
    explanation: {
      id: "Hitung vertex yang dist-nya sama dengan k. Jarak diisi sekali, yaitu saat pertama ditemukan, sehingga vertex yang juga bisa dicapai lewat jalur lebih panjang tidak dihitung pada jarak yang panjang itu.",
      en: "Count the vertices whose dist equals k. A distance is set once, when the vertex is first found, so a vertex that can also be reached by a longer route is not counted at that longer distance.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countAtDistance([[1, 2], [3], [3], []], 0, 1)", expected: "2" },
        { call: "countAtDistance([[1, 2], [2], []], 0, 2)", expected: "0" },
        { call: "countAtDistance([[1, 2], [3], [4], [], []], 0, 2)", expected: "2", hidden: true },
        { call: "countAtDistance([[]], 0, 0)", expected: "1", hidden: true },
        { call: "countAtDistance([[1], [2], [0]], 1, 2)", expected: "1", hidden: true },
        { call: "countAtDistance([[1], []], 0, 5)", expected: "0", hidden: true },
      ],
    },
  },
];

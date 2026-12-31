import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "bfs-1-late-mark",
    prompt: {
      id: "BFS ini baru menandai vertex saat ia keluar dari queue. Tulis semua output program, satu baris per console.log().",
      en: "This BFS marks a vertex only when it leaves the queue. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [3, 2],
      (int) => [int(3, 8), int(2, 5)],
      ([k, s]) => ({
        explanation: {
          id: `Vertex 0 punya ${k} neighbor, dan masing-masing menunjuk ke ${s} vertex yang sama di level 2. Vertex level 2 belum ditandai selama level 1 diproses, jadi tiap vertex itu masuk ${k} kali. Panjang queue 1 + ${k} + ${k * s} = ${1 + k + k * s}, padahal vertex berbeda hanya ${1 + k + s}. Tandai saat masuk queue agar tidak terjadi.`,
          en: `Vertex 0 has ${k} neighbors, and each of them points at the same vertices on level 2 (${s} of them). A level 2 vertex is still unmarked while level 1 is processed, so each one enters ${k} times. The queue length is 1 + ${k} + ${k * s} = ${1 + k + k * s}, while there are only ${1 + k + s} different vertices. Mark on entry to avoid this.`,
        },
        task: {
          type: "output",
          code: `const k = ${k};
const s = ${s};
const graph: number[][] = [[]];
for (let i = 1; i <= k; i++) {
  graph[0].push(i);
  graph.push([]);
  for (let j = 1; j <= s; j++) graph[i].push(k + j);
}
for (let j = 1; j <= s; j++) graph.push([]);
const seen = new Set<number>();
const queue = [0];
for (let head = 0; head < queue.length; head++) {
  seen.add(queue[head]);
  for (const v of graph[queue[head]]) {
    if (!seen.has(v)) queue.push(v);
  }
}
console.log(queue.length);
console.log(seen.size);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bfs-1-chain-middle",
    prompt: {
      id: "Graph ini berupa rantai tidak berarah 0, 1, 2, dan seterusnya, dan BFS mulai dari tengahnya. Tulis output program.",
      en: "This graph is an undirected chain 0, 1, 2 and so on, and BFS starts in its middle. Write the output of the program.",
    },
    ...varying(
      [7, 3],
      (int) => {
        const n = int(5, 10);
        return [n, int(2, n - 2)];
      },
      ([n, s]) => ({
        explanation: {
          id: `Daftar neighbor vertex di tengah rantai adalah vertex kiri lalu vertex kanan, jadi level 1 berisi ${s - 1} lalu ${s + 1}. BFS terus bergantian ke dua sisi selama keduanya masih punya vertex. Ia tidak menghabiskan satu sisi dulu.`,
          en: `The neighbor list of a vertex inside the chain holds the left vertex and then the right one, so level 1 is ${s - 1} then ${s + 1}. BFS keeps taking turns between the two sides while both still have vertices. It does not finish one side first.`,
        },
        task: {
          type: "output",
          code: `const n = ${n};
const graph: number[][] = [];
for (let i = 0; i < n; i++) graph.push([]);
for (let i = 1; i < n; i++) {
  graph[i - 1].push(i);
  graph[i].push(i - 1);
}
const seen = new Set([${s}]);
const queue = [${s}];
for (let head = 0; head < queue.length; head++) {
  for (const v of graph[queue[head]]) {
    if (!seen.has(v)) {
      seen.add(v);
      queue.push(v);
    }
  }
}
console.log(queue.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bfs-1-waiting",
    prompt: {
      id: "Setelah memproses sebuah vertex, program mencetak vertex itu dan banyaknya vertex yang masih menunggu di queue. Tulis semua output program, satu baris per console.log().",
      en: "After processing a vertex, the program prints it and the number of vertices still waiting in the queue. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Yang menunggu adalah isi queue setelah posisi head, yaitu queue.length - head - 1. Saat 1 diproses, 2 dan 3 masih antre, lalu 4 dan 5 bergabung di belakang mereka. Vertex yang sudah diproses tetap ada di array tetapi tidak dihitung.",
      en: "The waiting ones are the part of the queue after head, queue.length - head - 1. When 1 is processed, 2 and 3 are still in line, and 4 and 5 join behind them. Processed vertices stay in the array but are not counted.",
    },
    task: {
      type: "output",
      code: `const graph = [[1, 2, 3], [4, 5], [], [6], [], [], []];
const seen = new Set([0]);
const queue = [0];
for (let head = 0; head < queue.length; head++) {
  const u = queue[head];
  for (const v of graph[u]) {
    if (!seen.has(v)) {
      seen.add(v);
      queue.push(v);
    }
  }
  console.log(u, queue.length - head - 1);
}`,
    },
  },
  {
    ...base,
    id: "bfs-1-number-graph",
    prompt: {
      id: "Graph ini tidak disimpan: neighbor dari angka u adalah u + s lalu u * 2. Loop hanya memproses 4 vertex pertama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "This graph is not stored: the neighbors of a number u are u + s and then u * 2. The loop processes only the first 4 vertices. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    ...varying(
      [5],
      (int) => [int(2, 30)],
      ([s]) => ({
        explanation: {
          id: `Vertex bisa berupa angka apa saja, dan neighbornya dihitung saat diperlukan. Dari ${s}, kedua langkah sama-sama menghasilkan ${2 * s}, jadi ia masuk sekali. Dari ${3 * s}, angka ${4 * s} sudah ada di seen dan hanya ${6 * s} yang masuk.`,
          en: `A vertex can be any number, and its neighbors are worked out when needed. From ${s}, both moves give ${2 * s}, so it enters once. From ${3 * s}, the number ${4 * s} is already in seen and only ${6 * s} enters.`,
        },
        task: {
          type: "trace",
          code: `const s = ${s};
const seen = new Set([s]);
const queue = [s];
for (let head = 0; head < 4; head++) {
  const u = queue[head];
  for (const v of [u + s, u * 2]) {
    if (!seen.has(v)) {
      seen.add(v);
      queue.push(v);
    }
  }
  console.log(u);
}`,
          checkpoints: [
            { line: 12, visit: 2, variables: ["u", "queue"] },
            { line: 12, visit: 3, variables: ["u", "queue"] },
            { line: 12, visit: 4, variables: ["u", "queue"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "bfs-1-level-size",
    prompt: {
      id: "Program ini mencatat ukuran level sebelum memprosesnya. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "This program notes the size of a level before processing it. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    explanation: {
      id: "size dihitung sekali di awal level, sehingga vertex yang ditambahkan selama level itu tidak ikut diproses sekarang. Setiap putaran while menghabiskan tepat satu level, dan head melompat sebanyak size.",
      en: "size is computed once at the start of a level, so vertices added during that level are not processed yet. Every turn of the while loop uses up exactly one level, and head jumps ahead by size.",
    },
    task: {
      type: "trace",
      code: `const graph = [[1, 2, 3], [4], [4, 5], [], [6], [], []];
const seen = new Set([0]);
const queue = [0];
let head = 0;
while (head < queue.length) {
  const size = queue.length - head;
  for (let i = 0; i < size; i++) {
    for (const v of graph[queue[head++]]) {
      if (!seen.has(v)) {
        seen.add(v);
        queue.push(v);
      }
    }
  }
  console.log(size);
}`,
      checkpoints: [
        { line: 15, visit: 1, variables: ["size", "head", "queue"] },
        { line: 15, visit: 2, variables: ["size", "head", "queue"] },
        { line: 15, visit: 3, variables: ["size", "head", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "bfs-1-stack-swap",
    prompt: {
      id: "Program ini mirip BFS, tetapi mengambil vertex dengan pop(), yaitu dari belakang array.",
      en: "This program looks like BFS, but takes vertices with pop(), from the back of the array.",
    },
    code: `const graph = [[1, 2], [3], [4], [], []];
const seen = new Set([0]);
const todo = [0];
while (todo.length > 0) {
  const u = todo.pop()!;
  console.log(u);
  for (const v of graph[u]) {
    if (!seen.has(v)) {
      seen.add(v);
      todo.push(v);
    }
  }
}`,
    choices: [
      {
        prompt: { id: "Urutan yang dicetak", en: "The order printed" },
        options: [
          { id: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" },
          { id: "0, 2, 4, 1, 3", en: "0, 2, 4, 1, 3" },
          { id: "0, 1, 3, 2, 4", en: "0, 1, 3, 2, 4" },
        ],
      },
    ],
    explanation: {
      id: "pop() membuat array menjadi stack: yang terakhir ditemukan diproses lebih dulu. Setelah 0, vertex 2 diambil sebelum 1, lalu langsung turun ke 4. Urutannya tidak lagi level demi level, karena itu BFS harus memakai queue.",
      en: "pop() turns the array into a stack: what was found last is processed first. After 0, vertex 2 is taken before 1, and then it goes straight down to 4. The order is no longer level by level, which is why BFS needs a queue.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "bfs-1-level-of",
    prompt: {
      id: "Graph ini berarah. BFS mulai dari vertex 0.",
      en: "This graph is directed. BFS starts at vertex 0.",
    },
    code: `const graph = [
  [1, 3], // 0
  [2],    // 1
  [3],    // 2
  [4],    // 3
  [0],    // 4
];`,
    choices: [
      {
        prompt: { id: "Level vertex 4", en: "The level of vertex 4" },
        options: [
          { id: "4", en: "4" },
          { id: "2", en: "2" },
          { id: "1", en: "1" },
        ],
      },
      {
        prompt: { id: "Vertex di level 2", en: "The vertices on level 2" },
        options: [
          { id: "2 dan 4", en: "2 and 4" },
          { id: "Hanya 2", en: "Only 2" },
          { id: "2 dan 3", en: "2 and 3" },
        ],
      },
    ],
    explanation: {
      id: "Level adalah jumlah edge paling sedikit. Ada edge langsung 0→3, jadi 3 di level 1 dan 4 di level 2, walaupun jalur 0, 1, 2, 3, 4 lebih panjang. Vertex 2 juga di level 2, lewat 1.",
      en: "A level is the fewest number of edges. There is a direct edge 0→3, so 3 is on level 1 and 4 on level 2, although the route 0, 1, 2, 3, 4 is longer. Vertex 2 is on level 2 too, through 1.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "bfs-1-fix-start-mark",
    prompt: {
      id: "countReachable(graph, start) harus mengembalikan banyaknya vertex yang bisa dicapai dari start, termasuk start. Graph boleh punya cycle. Kode ini salah, perbaiki.",
      en: "countReachable(graph, start) should return the number of vertices reachable from start, including start. The graph may have cycles. This code is wrong, fix it.",
    },
    starter: `function countReachable(graph: number[][], start: number): number {
  const seen = new Set<number>();
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    for (const v of graph[queue[head]]) {
      if (!seen.has(v)) {
        seen.add(v);
        queue.push(v);
      }
    }
  }
  return queue.length;
}`,
    solution: `function countReachable(graph: number[][], start: number): number {
  const seen = new Set([start]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    for (const v of graph[queue[head]]) {
      if (!seen.has(v)) {
        seen.add(v);
        queue.push(v);
      }
    }
  }
  return queue.length;
}`,
    explanation: {
      id: "start sudah ada di queue tetapi belum ditandai. Kalau ada jalan kembali ke start, ia masuk queue untuk kedua kalinya dan terhitung dua kali. Masukkan start ke seen sejak awal.",
      en: "start is already in the queue but not marked. When some path leads back to it, it enters the queue a second time and is counted twice. Put start in seen from the beginning.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countReachable([[1], [0]], 0)", expected: "2" },
        { call: "countReachable([[1], [2], []], 0)", expected: "3" },
        { call: "countReachable([[]], 0)", expected: "1", hidden: true },
        { call: "countReachable([[0]], 0)", expected: "1", hidden: true },
        { call: "countReachable([[1, 2], [0, 2], [0, 1], []], 1)", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bfs-1-nearest-target",
    prompt: {
      id: `${rules.id} Tulis nearestTarget(graph, start, targets) yang mengembalikan vertex pertama dalam urutan BFS dari start yang ada di targets. start sendiri juga dihitung. Jika tidak ada target yang bisa dicapai, kembalikan -1.`,
      en: `${rules.en} Write nearestTarget(graph, start, targets), which returns the first vertex in BFS order from start that is in targets. start itself counts too. If no target can be reached, return -1.`,
    },
    starter: `function nearestTarget(graph: number[][], start: number, targets: number[]): number {

}`,
    solution: `function nearestTarget(graph: number[][], start: number, targets: number[]): number {
  const seen = new Set([start]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    if (targets.includes(u)) return u;
    for (const v of graph[u]) {
      if (!seen.has(v)) {
        seen.add(v);
        queue.push(v);
      }
    }
  }
  return -1;
}`,
    explanation: {
      id: "BFS memproses vertex dari yang terdekat, jadi target pertama yang keluar dari queue adalah yang paling dekat. Urutan isi targets tidak menentukan apa-apa. Pencarian ke dalam bisa lebih dulu menemukan target yang jauh.",
      en: "BFS processes vertices from the nearest one, so the first target to leave the queue is a closest one. The order inside targets decides nothing. A depth first search could find a far target first.",
    },
    task: {
      type: "code",
      tests: [
        { call: "nearestTarget([[1, 2], [3], [], []], 0, [3, 2])", expected: "2" },
        { call: "nearestTarget([[1], [], [0]], 0, [2])", expected: "-1" },
        { call: "nearestTarget([[1], [0]], 0, [0])", expected: "0", hidden: true },
        { call: "nearestTarget([[2, 1], [], []], 0, [1, 2])", expected: "2", hidden: true },
        { call: "nearestTarget([[1], [2], [3], []], 0, [])", expected: "-1", hidden: true },
      ],
    },
  },
];

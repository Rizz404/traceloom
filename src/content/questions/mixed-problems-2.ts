import type { Question } from "../types";

const base = { version: 1, level: "mixed-problems-2" };
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const mixedProblems2: Question[] = [
  {
    ...base,
    id: "mixed-problems-2-visit-order",
    prompt: fill,
    explanation: {
      id: "Ini breadth-first search. head menunjuk node yang sedang diproses, dan tetangga baru ditambahkan di belakang queue sesuai urutan daftarnya. Node 3 ditemukan dari node 1, jadi tidak dimasukkan lagi dari node 2.",
      en: "This is a breadth-first search. head points at the node being processed, and new neighbors join the back of the queue in list order. Node 3 is found from node 1, so node 2 does not add it again.",
    },
    task: {
      type: "trace",
      code: `const graph = [[1, 2], [3], [3, 4], [], []];
const queue = [0];
const seen = new Set([0]);
for (let head = 0; head < queue.length; head++) {
  for (const next of graph[queue[head]]) {
    if (seen.has(next)) continue;
    seen.add(next);
    queue.push(next);
  }
}`,
      checkpoints: [
        { line: 8, visit: 2, variables: ["head", "queue"] },
        { line: 8, visit: 3, variables: ["head", "queue"] },
        { line: 8, visit: 4, variables: ["head", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-2-remembered",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Ini rekursi dengan memoization. Baris log hanya berjalan saat sebuah nilai dihitung pertama kali, dan selesainya dari yang terkecil: 2, 3, 4, lalu 5. Panggilan berikutnya memakai nilai tersimpan tanpa log.",
      en: "This is recursion with memoization. The log line runs only when a value is computed for the first time, and they finish from the smallest up: 2, 3, 4, then 5. Later calls use the stored value without logging.",
    },
    task: {
      type: "output",
      code: `const memo = new Map<number, number>();
function ways(n: number): number {
  if (n <= 1) return 1;
  if (memo.has(n)) return memo.get(n)!;
  const result = ways(n - 1) + ways(n - 2);
  memo.set(n, result);
  console.log(n, result);
  return result;
}
console.log(ways(5));
console.log(ways(4));`,
    },
  },
  {
    ...base,
    id: "mixed-problems-2-cheapest-walk",
    prompt: {
      id: "grid punya minimal satu baris dan satu kolom, dan semua baris sama panjang. Kamu mulai di kiri atas dan hanya boleh bergerak ke kanan atau ke bawah sampai kanan bawah. Tulis cheapestWalk(grid) yang mengembalikan jumlah terkecil dari semua sel yang dilewati, termasuk sel awal dan akhir. Angka boleh negatif. Mencoba semua jalur akan melewati batas operasi pada grid besar.",
      en: "grid has at least one row and one column, and all rows have the same length. You start at the top left and may only move right or down until the bottom right. Write cheapestWalk(grid), which returns the smallest sum of all cells passed, including the first and last one. Numbers may be negative. Trying every path will exceed the operation limit on a large grid.",
    },
    starter: `function cheapestWalk(grid: number[][]): number {
  return grid[0][0];
}`,
    solution: `function cheapestWalk(grid: number[][]): number {
  const best: number[] = [];
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (r === 0) best[c] = c === 0 ? grid[r][c] : best[c - 1] + grid[r][c];
      else if (c === 0) best[c] += grid[r][c];
      else best[c] = Math.min(best[c], best[c - 1]) + grid[r][c];
    }
  }
  return best[grid[0].length - 1];
}`,
    explanation: {
      id: "Ini dynamic programming pada tabel. Biaya terbaik sebuah sel adalah nilainya ditambah yang lebih kecil antara biaya dari atas dan dari kiri. Selalu memilih tetangga termurah berikutnya tidak menjamin jalur termurah.",
      en: "This is dynamic programming on a table. The best cost of a cell is its value plus the smaller of the cost from above and from the left. Always stepping to the cheapest next neighbor does not guarantee the cheapest path.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestWalk([[1, 3], [2, 1]])", expected: "4" },
        { call: "cheapestWalk([[5]])", expected: "5" },
        { call: "cheapestWalk([[1, 2, 100], [3, 100, 100], [1, 1, 1]])", expected: "7", hidden: true },
        { call: "[cheapestWalk([[1, 2, 3]]), cheapestWalk([[1], [2], [3]])]", expected: "[6, 6]", hidden: true },
        { call: "cheapestWalk([[0, -4], [2, 1]])", expected: "-3", hidden: true },
        {
          call: "cheapestWalk(Array.from({ length: 30 }, () => Array.from({ length: 30 }, () => 1)))",
          expected: "59",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-2-deepest",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `function measure(node: any): number {
  if (node === null) return 0;
  return 1 + Math.max(measure(node.left), measure(node.right));
}
const leaf = { left: null, right: null };
const a = { left: leaf, right: null };
const b = { left: null, right: a };
const root = { left: b, right: leaf };
console.log(measure(root));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "3", en: "3" },
          { id: "5", en: "5" },
          { id: "4", en: "4" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Fungsi ini menghitung tinggi tree dalam jumlah node dengan DFS rekursif. Jalur terpanjang adalah root, b, a, leaf, yaitu 4 node. Jawaban 3 menghitung edge, bukan node.",
      en: "The function computes the height of the tree in nodes with a recursive DFS. The longest path is root, b, a, leaf, which is 4 nodes. The answer 3 counts edges, not nodes.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "mixed-problems-2-talks",
    prompt: fill,
    explanation: {
      id: "Ini greedy untuk interval: urutkan menurut waktu selesai, lalu ambil yang mulainya tidak lebih awal dari end. Interval [4, 6] mulai tepat saat [1, 4] selesai, jadi diterima karena syaratnya >=.",
      en: "This is greedy interval scheduling: sort by finishing time, then take each one that does not start before end. The interval [4, 6] starts exactly when [1, 4] ends, so it is accepted because the test is >=.",
    },
    task: {
      type: "trace",
      code: `const talks = [[4, 6], [1, 4], [3, 5], [6, 9], [5, 7]];
talks.sort((x, y) => x[1] - y[1]);
let end = 0;
let count = 0;
for (const [start, finish] of talks) {
  if (start >= end) {
    count++;
    end = finish;
  }
}`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["count", "end"] },
        { line: 8, visit: 2, variables: ["count", "end"] },
        { line: 8, visit: 3, variables: ["count", "end"] },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-2-islands",
    prompt: {
      id: "Ada n kota bernomor 0 sampai n - 1 (0 <= n <= 200). Setiap pasangan [a, b] di roads adalah jalan dua arah. Jalan bisa berulang. Tulis countRegions(n, roads) yang mengembalikan banyaknya wilayah, yaitu kelompok kota yang saling terhubung langsung atau lewat kota lain.",
      en: "There are n cities numbered 0 to n - 1 (0 <= n <= 200). Each pair [a, b] in roads is a two-way road. A road may be listed more than once. Write countRegions(n, roads), which returns the number of regions, meaning groups of cities connected directly or through other cities.",
    },
    starter: `function countRegions(n: number, roads: number[][]): number {
  return n - roads.length;
}`,
    solution: `function countRegions(n: number, roads: number[][]): number {
  const parent: number[] = [];
  for (let i = 0; i < n; i++) parent.push(i);
  function find(x: number): number {
    while (parent[x] !== x) x = parent[x];
    return x;
  }
  let regions = n;
  for (const [a, b] of roads) {
    const rootA = find(a);
    const rootB = find(b);
    if (rootA !== rootB) {
      parent[rootA] = rootB;
      regions--;
    }
  }
  return regions;
}`,
    explanation: {
      id: "Ini menghitung connected component, bisa dengan union find atau DFS. Jumlah wilayah berkurang hanya saat sebuah jalan menyatukan dua kelompok berbeda. Karena itu n - roads.length salah saat ada siklus atau jalan berulang.",
      en: "This counts connected components, with union find or DFS. The number of regions drops only when a road joins two different groups. That is why n - roads.length is wrong with cycles or repeated roads.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countRegions(4, [[0, 1], [2, 3]])", expected: "2" },
        { call: "countRegions(3, [])", expected: "3" },
        { call: "countRegions(3, [[0, 1], [1, 2], [2, 0]])", expected: "1", hidden: true },
        { call: "[countRegions(0, []), countRegions(1, [])]", expected: "[0, 1]", hidden: true },
        { call: "countRegions(4, [[1, 2], [2, 1], [1, 2]])", expected: "3", hidden: true },
        { call: "countRegions(5, [[0, 1], [2, 3], [1, 3]])", expected: "2", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "mixed-problems-2-right-view",
    prompt: { id: "Tulis semua output program, satu baris per console.log().", en: "Write everything the program prints, one line per console.log()." },
    ...varying(
      [3, 12, 25, 31, 47],
      (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39), int(40, 49)],
      ([a, b, c, d, e]) => {
        return {
          explanation: { id: `visit mencetak node pertama yang dicapainya di setiap kedalaman, dan anak kanan dikunjungi lebih dulu. Hasilnya nilai paling kanan di tiap tingkat. Di bawah ${c} tidak ada node, jadi ${d} dan ${e} dari sisi kiri ikut terlihat. Hanya mengikuti anak kanan akan berhenti di ${c}.`, en: `visit prints the first node it reaches at every depth, and the right child is visited first. That gives the rightmost value of each level. There is no node below ${c}, so ${d} and ${e} from the left side are seen too. Following only right children would stop at ${c}.` },
          task: { type: "output", code: `type Node = { value: number; left?: Node; right?: Node };
const tree: Node = {
  value: ${a},
  left: { value: ${b}, right: { value: ${d}, left: { value: ${e} } } },
  right: { value: ${c} },
};
let seen = 0;
function visit(node: Node | undefined, depth: number) {
  if (!node) return;
  if (depth === seen) {
    console.log(depth, node.value);
    seen++;
  }
  visit(node.right, depth + 1);
  visit(node.left, depth + 1);
}
visit(tree, 0);` },
        };
      },
    ),
  },
  {
    ...base,
    id: "mixed-problems-2-finish-times",
    prompt: { id: "Tugas i butuh time[i] hari dan baru boleh mulai setelah semua tugas di needs[i] selesai. Tugas yang tidak saling menunggu dikerjakan bersamaan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].", en: "Task i takes time[i] days and may only start after every task in needs[i] is done. Tasks that do not wait for each other run at the same time. Fill in the variables right after the given line has run. Write an array like [1, 2, 3]." },
    ...varying(
      [3, 5, 2, 8, 1],
      (int) => [int(2, 4), int(5, 7), int(1, 2), int(8, 9), int(1, 4)],
      ([a, b, c, d, e]) => {
        return {
          explanation: { id: `Sebuah tugas menunggu prasyaratnya yang paling lambat, bukan jumlah semuanya. Tugas 2 mulai di hari ${b}, bukan ${a + b}. Proyek selesai di hari ${a + d + e}, yaitu jalur terpanjang: tugas 0, 3, lalu 4. Itu lebih kecil dari jumlah semua waktu, ${a + b + c + d + e}.`, en: `A task waits for its slowest prerequisite, not for the sum of them. Task 2 starts on day ${b}, not ${a + b}. The project ends on day ${a + d + e}, the longest path: task 0, 3, then 4. That is less than the sum of all times, ${a + b + c + d + e}.` },
          task: {
            type: "trace",
            code: `const time = [${a}, ${b}, ${c}, ${d}, ${e}];
const needs: number[][] = [[], [], [0, 1], [0], [2, 3]];
const finish = [0, 0, 0, 0, 0];
for (let task = 0; task < 5; task++) {
  let start = 0;
  for (const before of needs[task]) start = Math.max(start, finish[before]);
  finish[task] = start + time[task];
}
console.log(Math.max(...finish));`,
            checkpoints: [
              { line: 7, visit: 3, variables: ["start", "finish"] },
              { line: 7, visit: 4, variables: ["start", "finish"] },
              { line: 7, visit: 5, variables: ["start", "finish"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "mixed-problems-2-cables",
    prompt: { id: "Setiap data cables berisi dua desa dan harga kabelnya. Program memeriksa kabel dari yang termurah, dan memakainya hanya jika kedua desa belum terhubung lewat kabel yang sudah dipakai. Tulis semua output program, satu baris per console.log().", en: "Every entry of cables holds two villages and the price of the cable. The program checks the cables from the cheapest one, and uses a cable only when its two villages are not yet connected by the cables already used. Write everything the program prints, one line per console.log()." },
    ...varying(
      [1, 3, 5, 7, 9, 11],
      (int) => [int(1, 2), int(3, 4), int(5, 6), int(7, 8), int(9, 10), int(11, 12)],
      ([p, q, r, s, t, u]) => {
        return {
          explanation: { id: `Kabel 0-2 (${s}) lebih murah dari 3-4 (${t}), tetapi dilewati karena desa 0 dan 2 sudah terhubung lewat desa 1. Kalau asal mengambil empat kabel termurah, desa 4 tidak tersambung. Union find menjawab apakah dua desa sudah satu kelompok. Totalnya ${p + q + r + t}.`, en: `Cable 0-2 (${s}) is cheaper than 3-4 (${t}), but it is skipped because villages 0 and 2 are already connected through village 1. Just taking the four cheapest cables would leave village 4 out. Union find answers whether two villages are already in one group. The total is ${p + q + r + t}.` },
          task: { type: "output", code: `const cables = [[0, 1, ${q}], [3, 4, ${t}], [0, 2, ${s}], [2, 3, ${p}], [1, 3, ${u}], [1, 2, ${r}]];
cables.sort((x, y) => x[2] - y[2]);
const parent = [0, 1, 2, 3, 4];
function find(x: number): number {
  while (parent[x] !== x) x = parent[x];
  return x;
}
let total = 0;
for (const [a, b, price] of cables) {
  const rootA = find(a);
  const rootB = find(b);
  if (rootA === rootB) continue;
  parent[rootA] = rootB;
  total += price;
  console.log(a, b, price);
}
console.log(total);` },
        };
      },
    ),
  },
  {
    ...base,
    id: "mixed-problems-2-maze-state",
    prompt: { id: "Di sebuah labirin berbentuk grid kamu bergerak atas, bawah, kiri, atau kanan, satu langkah per sel. Kamu mencari jalan paling murah dari pintu masuk ke pintu keluar.", en: "In a maze shaped like a grid you move up, down, left or right, one step per cell. You look for the cheapest way from the entrance to the exit." },
    choices: [
      {
        prompt: { id: "Aturan 1: boleh memecah paling banyak satu tembok, dan dicari langkah paling sedikit dengan BFS. Set visited harus mengingat apa?", en: "Rule 1: you may break at most one wall, and want the fewest steps with BFS. What must the visited set remember?" },
        options: [
          { id: "Sel saja", en: "The cell only" },
          { id: "Sel dan apakah jatah memecah tembok sudah dipakai", en: "The cell and whether the wall break has been used" },
          { id: "Sel dan banyak langkah sampai ke sana", en: "The cell and the number of steps to get there" },
          { id: "Hanya apakah jatah sudah dipakai", en: "Only whether the break has been used" },
        ],
      },
      {
        prompt: { id: "Aturan 2: boleh memecah tembok sebanyak apa pun, tetapi tiap tembok menambah 5 langkah. Cara mana yang selalu benar?", en: "Rule 2: you may break any number of walls, but each one adds 5 steps. Which method is always correct?" },
        options: [
          { id: "BFS biasa", en: "Plain BFS" },
          { id: "Dijkstra", en: "Dijkstra" },
          { id: "Topological sort", en: "Topological sort" },
          { id: "Union find", en: "Union find" },
        ],
      },
    ],
    explanation: { id: `Sampai di sel yang sama dengan jatah masih utuh berbeda dengan sampai setelah memakainya: yang pertama masih bisa menembus tembok. Kalau hanya sel yang diingat, jalan itu bisa terbuang. Pada aturan 2 langkah berbiaya 1 atau 6, jadi BFS biasa tidak lagi benar, sedangkan Dijkstra benar untuk biaya yang tidak negatif.`, en: `Reaching a cell with the break still unused differs from reaching it after using it: the first can still pass a wall. When only the cell is remembered, that way can be lost. Under rule 2 a move costs 1 or 6, so plain BFS is no longer correct, while Dijkstra is correct for costs that are not negative.` },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "mixed-problems-2-teams",
    prompt: { id: "Setiap daftar berisi lawan dari tiap orang. split mencoba membagi semua orang ke tim 1 dan tim 2 sehingga dua lawan tidak pernah satu tim. Tulis semua output program, satu baris per console.log().", en: "Each list holds the rivals of every person. split tries to put everyone into team 1 or team 2 so that two rivals are never in the same team. Write everything the program prints, one line per console.log()." },
    explanation: { id: `Tim diberikan bergantian: lawan seseorang selalu masuk tim yang lain. Pada lingkaran berisi 4 orang, pergantian itu pas. Pada lingkaran berisi 5 orang ada dua lawan yang terpaksa satu tim, di sini 2 dan 3. Graph bisa dibagi dua seperti ini hanya jika tidak punya cycle dengan panjang ganjil.`, en: `Teams are handed out in turn: a rival always goes to the other team. In a ring of 4 people the turns fit. In a ring of 5 people two rivals are forced into one team, here 2 and 3. A graph can be split in two like this only when it has no cycle of odd length.` },
    task: { type: "output", code: `function split(graph: number[][]): string {
  const team = graph.map(() => 0);
  team[0] = 1;
  const queue = [0];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    for (const v of graph[u]) {
      if (team[v] === 0) {
        team[v] = 3 - team[u];
        queue.push(v);
      } else if (team[v] === team[u]) {
        return "clash " + u + " " + v;
      }
    }
  }
  return team.join(" ");
}
console.log(split([[1, 3], [2, 0], [3, 1], [0, 2]]));
console.log(split([[1, 4], [2, 0], [3, 1], [4, 2], [0, 3]]));` },
  },
  {
    ...base,
    id: "mixed-problems-2-tree-houses",
    prompt: { id: "Setiap node adalah rumah berisi uang. Dua rumah yang terhubung langsung (induk dan anak) tidak boleh diambil bersama. take adalah hasil terbaik jika node itu diambil, skip jika dilewati. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.", en: "Every node is a house holding money. Two directly connected houses (parent and child) cannot both be taken. take is the best result when the node is taken, skip when it is left. Fill in the variables right after the given line has run, for the call that runs it." },
    ...varying(
      [3, 2, 2, 4, 7],
      (int) => [int(2, 4), int(2, 3), int(2, 4), int(2, 4), int(6, 9)],
      ([a, b, c, d, e]) => {
        return {
          explanation: { id: `Anak selesai dihitung sebelum induknya. Pada node berisi ${b}, melewatinya (${c + d}) lebih baik daripada mengambilnya (${b}). Di akar, take = ${a} + ${c + d} + 0 = ${a + c + d}, tetapi skip = ${c + d} + ${e} = ${c + d + e} lebih besar. Jawaban itu memakai satu rumah di tingkat 1 dan dua di tingkat 2, jadi memilih tingkat ganjil atau genap saja akan melewatkannya.`, en: `Children are finished before their parent. At the node holding ${b}, leaving it (${c + d}) beats taking it (${b}). At the root, take = ${a} + ${c + d} + 0 = ${a + c + d}, but skip = ${c + d} + ${e} = ${c + d + e} is larger. That answer uses one house on level 1 and two on level 2, so choosing only the odd or only the even levels would miss it.` },
          task: {
            type: "trace",
            code: `type Node = { value: number; left?: Node; right?: Node };
function rob(node?: Node): number[] {
  if (!node) return [0, 0];
  const l = rob(node.left);
  const r = rob(node.right);
  const take = node.value + l[1] + r[1];
  const skip = Math.max(l[0], l[1]) + Math.max(r[0], r[1]);
  return [take, skip];
}
const tree: Node = {
  value: ${a},
  left: { value: ${b}, left: { value: ${c} }, right: { value: ${d} } },
  right: { value: ${e} },
};
console.log(Math.max(...rob(tree)));`,
            checkpoints: [
              { line: 7, visit: 3, variables: ["take", "skip"] },
              { line: 7, visit: 4, variables: ["take", "skip"] },
              { line: 7, visit: 5, variables: ["take", "skip"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "mixed-problems-2-count-ways",
    prompt: { id: "Apa hasil mystery(graph, 7) dengan graph berarah di baris terakhir?", en: "What does mystery(graph, 7) return for the directed graph on the last line?" },
    code: `function mystery(graph: number[][], goal: number): number {
  const dist = graph.map(() => -1);
  const ways = graph.map(() => 0);
  dist[0] = 0;
  ways[0] = 1;
  const queue = [0];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    for (const v of graph[u]) {
      if (dist[v] === -1) {
        dist[v] = dist[u] + 1;
        queue.push(v);
      }
      if (dist[v] === dist[u] + 1) ways[v] += ways[u];
    }
  }
  return ways[goal];
}
const graph = [[1, 2, 3, 4], [5], [5], [6], [6], [6, 7], [7], []];`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "6", en: "6" },
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: { id: `ways[v] hanya bertambah dari node yang tepat satu langkah lebih dekat ke 0, jadi yang dihitung adalah banyaknya jalur terpendek: 4. Semua jalur ada 6, tetapi jalur lewat edge 5 -> 6 lebih panjang. Panjang jalur terpendeknya 3, dan itu disimpan di dist, bukan di ways.`, en: `ways[v] only grows from nodes exactly one step closer to 0, so it counts the shortest paths: 4. There are 6 paths in all, but those using the edge 5 -> 6 are longer. The shortest length is 3, and that is kept in dist, not in ways.` },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "mixed-problems-2-flight-limit",
    prompt: { id: "Kota bernomor 0 sampai n - 1 (1 <= n <= 50). Setiap data flights berisi asal, tujuan, dan harga (0 sampai 1000) sebuah penerbangan satu arah. cheapestWithin(n, flights, from, to, k) harus mengembalikan total harga termurah untuk pergi dari kota from ke kota to dengan paling banyak k penerbangan (0 <= k <= 50), atau -1 jika tidak bisa. Kode ini salah untuk sebagian input. Perbaiki.", en: "Cities are numbered 0 to n - 1 (1 <= n <= 50). Every entry of flights holds the start, the end and the price (0 to 1000) of a one-way flight. cheapestWithin(n, flights, from, to, k) must return the cheapest total price of a trip from city from to city to using at most k flights (0 <= k <= 50), or -1 when that is impossible. This code is wrong for some inputs. Fix it." },
    starter: `function cheapestWithin(n: number, flights: number[][], from: number, to: number, k: number): number {
  const cost: number[] = new Array(n).fill(Infinity);
  cost[from] = 0;
  for (let round = 0; round < k; round++) {
    for (const [a, b, price] of flights) {
      cost[b] = Math.min(cost[b], cost[a] + price);
    }
  }
  return cost[to] === Infinity ? -1 : cost[to];
}`,
    solution: `function cheapestWithin(n: number, flights: number[][], from: number, to: number, k: number): number {
  let cost: number[] = new Array(n).fill(Infinity);
  cost[from] = 0;
  for (let round = 0; round < k; round++) {
    const next = [...cost];
    for (const [a, b, price] of flights) {
      next[b] = Math.min(next[b], cost[a] + price);
    }
    cost = next;
  }
  return cost[to] === Infinity ? -1 : cost[to];
}`,
    explanation: { id: `Putaran ke-r harus menghitung jalan dengan paling banyak r penerbangan. Kalau harga baru langsung dipakai di putaran yang sama, beberapa penerbangan bisa tersambung dalam satu putaran dan batas k terlanggar. Baca harga dari hasil putaran sebelumnya dan tulis ke salinannya.`, en: `Round r must work out the trips with at most r flights. When a new price is used again in the same round, several flights can be chained in one round and the limit k is broken. Read the prices from the previous round and write into a copy.` },
    task: {
      type: "code",
      tests: [
        { call: "cheapestWithin(3, [[0, 1, 5], [1, 2, 5], [0, 2, 20]], 0, 2, 1)", expected: "20" },
        { call: "cheapestWithin(3, [[0, 1, 5], [1, 2, 5], [0, 2, 20]], 0, 2, 2)", expected: "10" },
        { call: "cheapestWithin(4, [[0, 1, 1], [1, 2, 1], [2, 3, 1]], 0, 3, 2)", expected: "-1", hidden: true },
        { call: "cheapestWithin(2, [], 1, 1, 0)", expected: "0", hidden: true },
        { call: "cheapestWithin(3, [[0, 1, 4]], 0, 2, 5)", expected: "-1", hidden: true },
        { call: "cheapestWithin(3, [[0, 1, 1], [1, 2, 1]], 0, 1, 2)", expected: "1", hidden: true },
        { call: "cheapestWithin(5, [[0, 1, 2], [1, 2, 2], [2, 4, 2], [0, 3, 9], [3, 4, 9]], 0, 4, 2)", expected: "18", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-2-climb",
    prompt: { id: "grid berisi ketinggian bulat dari 0 sampai 10000, dengan 1 sampai 19 baris dan 1 sampai 19 kolom, semua baris sama panjang. Sebuah jalur mulai di sel mana pun, bergerak atas, bawah, kiri, atau kanan, dan setiap langkah harus ke sel yang LEBIH tinggi. Tulis longestClimb(grid) yang mengembalikan banyak sel pada jalur terpanjang. Mencoba semua jalur satu per satu akan melewati batas operasi pada input besar.", en: "grid holds whole number heights from 0 to 10000, with 1 to 19 rows and 1 to 19 columns, all rows equally long. A trail starts at any cell, moves up, down, left or right, and every step must go to a HIGHER cell. Write longestClimb(grid), which returns the number of cells on the longest trail. Trying every trail one by one will exceed the operation limit on large input." },
    starter: `function longestClimb(grid: number[][]): number {
  return 1;
}`,
    solution: `function longestClimb(grid: number[][]): number {
  const memo = grid.map((row) => row.map(() => 0));
  function from(r: number, c: number): number {
    if (memo[r][c] > 0) return memo[r][c];
    let best = 1;
    for (const [nr, nc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
      if (nr >= 0 && nr < grid.length && nc >= 0 && nc < grid[0].length && grid[nr][nc] > grid[r][c]) {
        best = Math.max(best, 1 + from(nr, nc));
      }
    }
    memo[r][c] = best;
    return best;
  }
  let longest = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) longest = Math.max(longest, from(r, c));
  }
  return longest;
}`,
    explanation: { id: `Panjang jalur terpanjang yang mulai di sebuah sel hanya bergantung pada sel itu, bukan pada cara sampai ke sana. Simpan hasilnya (memoization), maka setiap sel dihitung sekali: O(baris x kolom). Tidak perlu tanda visited, karena jalur yang selalu naik tidak bisa kembali.`, en: `The longest trail starting at a cell depends only on that cell, not on how you got there. Store the result (memoization), and each cell is computed once: O(rows x columns). No visited mark is needed, because a trail that always climbs cannot come back.` },
    task: {
      type: "code",
      tests: [
        { call: "longestClimb([[1, 2], [4, 3]])", expected: "4" },
        { call: "longestClimb([[7]])", expected: "1" },
        { call: "longestClimb([[5, 5], [5, 5]])", expected: "1", hidden: true },
        { call: "longestClimb([[9, 9, 4], [6, 6, 8], [2, 1, 1]])", expected: "4", hidden: true },
        { call: "longestClimb([[3, 2, 1]])", expected: "3", hidden: true },
        { call: "longestClimb(Array.from({ length: 18 }, (_, r) => Array.from({ length: 18 }, (_, c) => r + c)))", expected: "35", hidden: true },
      ],
    },
  },
];

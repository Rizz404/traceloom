import type { Question } from "../types";

const base = { version: 1, level: "topological-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const topologicalSort1: Question[] = [
  {
    ...base,
    id: "topological-sort-1-valid-order",
    prompt: {
      id: "Edge berarah x -> y berarti x harus selesai sebelum y. Edge-nya: A -> C, B -> C, C -> D, B -> E. Urutan mana yang valid?",
      en: "A directed edge x -> y means x must be finished before y. The edges are: A -> C, B -> C, C -> D, B -> E. Which order is valid?",
    },
    choices: [
      {
        prompt: { id: "Urutan", en: "Order" },
        options: options("A, C, B, D, E", "B, E, A, C, D", "A, B, D, C, E", "E, A, B, C, D"),
      },
    ],
    explanation: {
      id: "Pada B, E, A, C, D setiap edge mengarah dari node yang lebih awal ke node yang lebih akhir. Pilihan lain melanggar B -> C, C -> D, atau B -> E. Urutan valid tidak harus dimulai dari A.",
      en: "In B, E, A, C, D every edge points from an earlier node to a later one. The other options break B -> C, C -> D or B -> E. A valid order does not have to start with A.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "topological-sort-1-indegree",
    prompt: {
      id: "Edge [x, y] berarah dari x ke y. Indegree sebuah node adalah jumlah edge yang masuk ke node itu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Edge [x, y] points from x to y. The indegree of a node is the number of edges coming into it. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Hanya node tujuan yang indegree-nya naik. Setelah tiga edge, indegree menjadi [0, 0, 2, 1], lalu edge [1, 3] menaikkan node 3 menjadi 2. Kesalahan umum adalah menaikkan node asal.",
      en: "Only the target node gains indegree. After three edges indegree is [0, 0, 2, 1], then edge [1, 3] raises node 3 to 2. A common mistake is to raise the source node.",
    },
    task: {
      type: "trace",
      code: `const edges = [[0, 2], [1, 2], [2, 3], [1, 3]];
const indegree = [0, 0, 0, 0];
for (const edge of edges) {
  const to = edge[1];
  indegree[to]++;
}`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["to", "indegree"] },
        { line: 5, visit: 3, variables: ["to", "indegree"] },
        { line: 5, visit: 4, variables: ["to", "indegree"] },
      ],
    },
  },
  {
    ...base,
    id: "topological-sort-1-check",
    prompt: {
      id: "Ada n node bernomor 0 sampai n - 1. Edge [x, y] berarti x harus muncul sebelum y. order berisi setiap node tepat satu kali. Lengkapi isValid(n, edges, order) agar mengembalikan true jika order memenuhi semua edge, selain itu false. Tanpa edge, urutan apa pun valid.",
      en: "There are n nodes numbered 0 to n - 1. Edge [x, y] means x must appear before y. order holds every node exactly once. Complete isValid(n, edges, order) so it returns true when order satisfies every edge, and false otherwise. With no edges, any order is valid.",
    },
    starter: `function isValid(n: number, edges: number[][], order: number[]): boolean {
  return true;
}`,
    solution: `function isValid(n: number, edges: number[][], order: number[]): boolean {
  const position: number[] = [];
  for (let i = 0; i < n; i++) position[order[i]] = i;
  for (const [from, to] of edges) {
    if (position[from] > position[to]) return false;
  }
  return true;
}`,
    explanation: {
      id: "Simpan posisi setiap node di order, lalu periksa setiap edge: posisi asal harus lebih kecil daripada posisi tujuan. Membandingkan nomor node saja salah, karena yang penting posisinya di order.",
      en: "Store the position of every node in order, then check each edge: the source position must be smaller than the target position. Comparing the node numbers is wrong, because what matters is their position in order.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isValid(3, [[0, 1], [1, 2]], [0, 1, 2])", expected: "true" },
        { call: "isValid(3, [[0, 1], [1, 2]], [1, 0, 2])", expected: "false" },
        { call: "isValid(0, [], [])", expected: "true", hidden: true },
        { call: "isValid(3, [[2, 0]], [2, 1, 0])", expected: "true", hidden: true },
        { call: "isValid(4, [[0, 1], [3, 2]], [0, 1, 2, 3])", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "topological-sort-1-kahn",
    prompt: {
      id: "Program ini menjalankan algoritma Kahn. Queue diproses dari depan. Tulis semua output program, satu baris per console.log().",
      en: "This program runs Kahn's algorithm. The queue is processed from the front. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Awalnya hanya node 3 dan 4 yang indegree-nya 0, dan 3 masuk lebih dulu. Node 3 membuka node 1, yang masuk di belakang 4. Jadi urutannya 3, 4, 1, 0, 2, bukan 3, 1 langsung.",
      en: "At first only nodes 3 and 4 have indegree 0, and 3 goes in first. Node 3 frees node 1, which joins the queue behind 4. So the order is 3, 4, 1, 0, 2, and 1 does not come right after 3.",
    },
    task: {
      type: "output",
      code: `const next = [[2], [0], [], [1], [0, 2]];
const indegree = [2, 1, 2, 0, 0];
const queue = [3, 4];
for (let head = 0; head < queue.length; head++) {
  const node = queue[head];
  console.log(node);
  for (const to of next[node]) {
    indegree[to]--;
    if (indegree[to] === 0) queue.push(to);
  }
}`,
    },
  },
  {
    ...base,
    id: "topological-sort-1-cycle",
    prompt: {
      id: "Algoritma Kahn dijalankan pada edge berarah 0 -> 1, 1 -> 2, 2 -> 1, 0 -> 3. Node mana saja yang masuk ke hasil, dan apa artinya?",
      en: "Kahn's algorithm runs on the directed edges 0 -> 1, 1 -> 2, 2 -> 1, 0 -> 3. Which nodes end up in the result, and what does that mean?",
    },
    choices: [
      { prompt: { id: "Hasil", en: "Result" }, options: options("0, 3", "0, 3, 1, 2", "0, 1, 2, 3") },
      {
        prompt: { id: "Artinya", en: "Meaning" },
        options: [
          { id: "Graph punya cycle, jadi tidak ada urutan valid", en: "The graph has a cycle, so no valid order exists" },
          { id: "Node yang hilang tidak punya edge", en: "The missing nodes have no edges" },
          { id: "Urutan valid, sisanya boleh di mana saja", en: "The order is valid and the rest can go anywhere" },
        ],
      },
    ],
    explanation: {
      id: "Node 1 dan 2 saling menunggu, jadi indegree keduanya tidak pernah menjadi 0. Hasil yang lebih pendek daripada jumlah node menandakan ada cycle.",
      en: "Nodes 1 and 2 wait for each other, so their indegree never drops to 0. A result shorter than the number of nodes signals a cycle.",
    },
    task: { type: "choice", answers: [0, 0] },
  },
  {
    ...base,
    id: "topological-sort-1-smallest",
    prompt: {
      id: "Ada n node bernomor 0 sampai n - 1. Edge [x, y] berarti x sebelum y, dan edge yang sama boleh muncul lebih dari sekali. Lengkapi topoOrder(n, edges): di setiap langkah, ambil node bernomor terkecil yang semua syaratnya sudah diambil. Kembalikan urutannya, atau array kosong jika ada cycle. Untuk n = 0, kembalikan array kosong.",
      en: "There are n nodes numbered 0 to n - 1. Edge [x, y] means x before y, and the same edge may appear more than once. Complete topoOrder(n, edges): at each step, take the smallest numbered node whose prerequisites have all been taken. Return the order, or an empty array if there is a cycle. For n = 0, return an empty array.",
    },
    starter: `function topoOrder(n: number, edges: number[][]): number[] {
  return [];
}`,
    solution: `function topoOrder(n: number, edges: number[][]): number[] {
  const indegree: number[] = [];
  for (let i = 0; i < n; i++) indegree.push(0);
  for (const [, to] of edges) indegree[to]++;
  const order: number[] = [];
  while (order.length < n) {
    let pick = 0;
    while (pick < n && indegree[pick] !== 0) pick++;
    if (pick === n) return [];
    indegree[pick] = -1;
    order.push(pick);
    for (const [from, to] of edges) {
      if (from === pick) indegree[to]--;
    }
  }
  return order;
}`,
    explanation: {
      id: "Ini algoritma Kahn, tetapi node yang dipilih selalu yang terkecil di antara node dengan indegree 0. Tandai node yang sudah diambil agar tidak terpilih lagi. Jika belum semua node diambil dan tidak ada yang bebas, ada cycle.",
      en: "This is Kahn's algorithm, but the chosen node is always the smallest one with indegree 0. Mark taken nodes so they are not chosen again. If nodes remain and none is free, there is a cycle.",
    },
    task: {
      type: "code",
      tests: [
        { call: "topoOrder(4, [[3, 1], [1, 0]])", expected: "[2, 3, 1, 0]" },
        { call: "topoOrder(3, [[2, 0]])", expected: "[1, 2, 0]" },
        { call: "topoOrder(3, [])", expected: "[0, 1, 2]", hidden: true },
        { call: "topoOrder(0, [])", expected: "[]", hidden: true },
        { call: "topoOrder(3, [[0, 1], [1, 2], [2, 1]])", expected: "[]", hidden: true },
        { call: "topoOrder(3, [[1, 0], [1, 0], [0, 2]])", expected: "[1, 0, 2]", hidden: true },
      ],
    },
  },
];

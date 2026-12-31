import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "graph-1-tree",
    prompt: {
      id: "Tiga graph tidak berarah, masing-masing punya vertex 0 sampai 3. Tiap baris adalah daftar edge satu graph.",
      en: "Three undirected graphs, each with vertices 0 to 3. Each line is the edge list of one graph.",
    },
    code: `const a = [[0, 1], [1, 2], [2, 0]];
const b = [[0, 1], [0, 2], [2, 3]];
const c = [[0, 1], [2, 3]];`,
    choices: [
      {
        prompt: { id: "Graph yang merupakan tree", en: "The graph that is a tree" },
        options: [
          { id: "a", en: "a" },
          { id: "b", en: "b" },
          { id: "c", en: "c" },
        ],
      },
      {
        prompt: { id: "Graph yang vertex 3-nya tidak punya edge", en: "The graph where vertex 3 has no edge" },
        options: [
          { id: "b", en: "b" },
          { id: "c", en: "c" },
          { id: "a", en: "a" },
        ],
      },
    ],
    explanation: {
      id: "Tree harus terhubung semua dan tanpa cycle, dan hanya b yang memenuhi keduanya. a punya cycle 0, 1, 2 dan vertex 3 terpisah. c tidak punya cycle, tetapi terdiri dari dua bagian, jadi bukan tree.",
      en: "A tree must be fully connected and have no cycle, and only b does both. a has the cycle 0, 1, 2 and vertex 3 stands apart. c has no cycle, but it has two parts, so it is not a tree.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "graph-1-star-degrees",
    prompt: {
      id: "Graph ini tidak berarah. Tulis semua output program, satu baris per console.log().",
      en: "This graph is undirected. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [6, 1],
      (int) => [int(4, 9), int(0, 3)],
      ([n, hub]) => ({
        explanation: {
          id: `hub terhubung ke semua vertex lain, jadi degree-nya ${n - 1}. Vertex setelahnya hanya punya satu edge, yaitu ke hub. Jumlah panjang semua daftar adalah ${2 * n - 2}, dua kali banyaknya edge (${n - 1}), karena tiap edge tercatat di dua daftar.`,
          en: `hub is linked to every other vertex, so its degree is ${n - 1}. The vertex after it has a single edge, to hub. The lengths of all lists add up to ${2 * n - 2}, twice the number of edges (${n - 1}), because every edge is recorded in two lists.`,
        },
        task: {
          type: "output",
          code: `const n = ${n};
const hub = ${hub};
const graph: number[][] = [];
for (let v = 0; v < n; v++) graph.push([]);
for (let v = 0; v < n; v++) {
  if (v === hub) continue;
  graph[hub].push(v);
  graph[v].push(hub);
}
let total = 0;
for (const list of graph) total += list.length;
console.log(graph[hub].length);
console.log(graph[(hub + 1) % n].length);
console.log(total);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "graph-1-matrix-neighbors",
    prompt: {
      id: "Graph tidak berarah ini disimpan sebagai adjacency matrix. Tulis semua output program, satu baris per console.log().",
      en: "This undirected graph is stored as an adjacency matrix. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [7, 4, 2],
      (int) => {
        const n = int(6, 8);
        const first = int(2, n - 1);
        return [n, first, int(1, first - 1)];
      },
      ([n, first, second]) => ({
        explanation: {
          id: `Loop membaca kolom dari 0 ke atas, jadi ${second} dicetak sebelum ${first}, walaupun edge ke ${first} ditambahkan lebih dulu. Matrix tidak mengingat urutan edge. checks menjadi ${n}, karena semua kolom harus diperiksa walaupun vertex 0 hanya punya 2 neighbor.`,
          en: `The loop reads the columns from 0 upward, so ${second} is printed before ${first}, although the edge to ${first} was added first. A matrix does not remember the order of edges. checks ends at ${n}, because every column has to be read even though vertex 0 has only 2 neighbors.`,
        },
        task: {
          type: "output",
          code: `const n = ${n};
const matrix: number[][] = [];
for (let u = 0; u < n; u++) {
  matrix.push([]);
  for (let v = 0; v < n; v++) matrix[u].push(0);
}
for (const v of [${first}, ${second}]) {
  matrix[0][v] = 1;
  matrix[v][0] = 1;
}
let checks = 0;
for (let v = 0; v < n; v++) {
  checks++;
  if (matrix[0][v] === 1) console.log(v);
}
console.log("checks", checks);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "graph-1-names",
    prompt: {
      id: "Vertex graph tidak berarah ini adalah nama orang, disimpan dalam Map. Tulis semua output program, satu baris per console.log().",
      en: "The vertices of this undirected graph are names of people, kept in a Map. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Daftar ana berisi cici lalu budi, mengikuti urutan edge. dodi didaftarkan tanpa edge, jadi daftarnya ada tetapi panjangnya 0. eka tidak pernah didaftarkan, jadi has bernilai false. Vertex tanpa teman berbeda dengan vertex yang tidak ada.",
      en: "The list of ana holds cici and then budi, following the order of the edges. dodi was added without an edge, so the list exists but has length 0. eka was never added, so has gives false. A vertex without friends is not the same as a missing vertex.",
    },
    task: {
      type: "output",
      code: `const graph = new Map<string, string[]>();
for (const name of ["ana", "budi", "cici", "dodi"]) graph.set(name, []);
const edges = [["cici", "ana"], ["ana", "budi"]];
for (const [a, b] of edges) {
  graph.get(a)!.push(b);
  graph.get(b)!.push(a);
}
console.log(graph.get("ana")!.join(" "));
console.log(graph.get("dodi")!.length);
console.log(graph.has("dodi"), graph.has("eka"));`,
    },
  },
  {
    ...base,
    id: "graph-1-weighted",
    prompt: {
      id: "Graph berarah berbobot: tiap neighbor disimpan sebagai [neighbor, bobot]. Program mencari neighbor termurah dari vertex 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "A directed weighted graph: each neighbor is stored as [neighbor, weight]. The program looks for the cheapest neighbor of vertex 0. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [7, 2, 5],
      (int) => [int(5, 9), int(1, 4), int(5, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Angka pertama di pasangan adalah vertex, angka kedua bobot edge. Neighbor 1 menjadi yang termurah dengan bobot ${a}, lalu neighbor 2 menggantinya dengan ${b}. Bobot ke neighbor 3 (${c}) tidak lebih kecil, jadi tidak ada yang berubah.`,
          en: `The first number of a pair is the vertex, the second the weight of the edge. Neighbor 1 becomes the cheapest with weight ${a}, then neighbor 2 replaces it with ${b}. The weight to neighbor 3 (${c}) is not smaller, so nothing changes.`,
        },
        task: {
          type: "trace",
          code: `const graph: number[][][] = [[[1, ${a}], [2, ${b}], [3, ${c}]], [], [], []];
let best = -1;
let lowest = 100;
let checked = 0;
for (const [v, weight] of graph[0]) {
  if (weight < lowest) {
    best = v;
    lowest = weight;
  }
  checked++;
}
console.log(best, lowest);`,
          checkpoints: [
            { line: 10, visit: 1, variables: ["best", "lowest"] },
            { line: 10, visit: 2, variables: ["best", "lowest"] },
            { line: 10, visit: 3, variables: ["best", "lowest"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "graph-1-reverse-trace",
    prompt: {
      id: "Program ini membalik arah semua edge dari sebuah graph berarah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array bersarang seperti [[1], []].",
      en: "This program reverses every edge of a directed graph. Fill in the variables right after the given line has run. Write a nested array like [[1], []].",
    },
    explanation: {
      id: "Edge u→v menjadi v→u, jadi yang ditambah adalah daftar v dengan isi u. Daftar reversed[2] akhirnya berisi 0, 1, dan 3, yaitu semua vertex yang menunjuk 2. Tidak ada yang menunjuk 3, jadi daftarnya tetap kosong.",
      en: "The edge u→v becomes v→u, so u is added to the list of v. reversed[2] ends up with 0, 1 and 3, all the vertices that point at 2. Nothing points at 3, so its list stays empty.",
    },
    task: {
      type: "trace",
      code: `const graph = [[2, 1], [2], [], [2]];
const reversed: number[][] = [[], [], [], []];
for (let u = 0; u < graph.length; u++) {
  for (const v of graph[u]) {
    reversed[v].push(u);
  }
}
console.log(reversed);`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["reversed"] },
        { line: 5, visit: 3, variables: ["reversed"] },
        { line: 5, visit: 4, variables: ["reversed"] },
      ],
    },
  },
  {
    ...base,
    id: "graph-1-memory",
    prompt: {
      id: "Sebuah graph tidak berarah punya 1000 vertex dan 1500 edge.",
      en: "An undirected graph has 1000 vertices and 1500 edges.",
    },
    choices: [
      {
        prompt: { id: "Banyak sel pada adjacency matrix", en: "Number of cells in the adjacency matrix" },
        options: [
          { id: "3000", en: "3000" },
          { id: "1000000", en: "1000000" },
          { id: "1500", en: "1500" },
        ],
      },
      {
        prompt: { id: "Total entri neighbor di semua adjacency list", en: "Total neighbor entries in all adjacency lists" },
        options: [
          { id: "3000", en: "3000" },
          { id: "1500", en: "1500" },
          { id: "1000000", en: "1000000" },
        ],
      },
    ],
    explanation: {
      id: "Matrix selalu berukuran V kali V, yaitu 1000 kali 1000, berapa pun edge-nya. Adjacency list mencatat setiap edge tidak berarah dua kali, jadi ada 3000 entri. Untuk graph yang jarang edge-nya, list jauh lebih hemat.",
      en: "A matrix is always V by V, 1000 times 1000, however many edges there are. Adjacency lists record every undirected edge twice, so there are 3000 entries. For a graph with few edges, lists are far smaller.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "graph-1-fix-max-degree",
    prompt: {
      id: "maxDegreeVertex(graph) harus mengembalikan vertex dengan neighbor terbanyak pada graph tidak berarah. Jika seri, ambil nomor terkecil. Jika graph tidak punya vertex, kembalikan -1. Kode ini salah, perbaiki.",
      en: "maxDegreeVertex(graph) should return the vertex with the most neighbors in an undirected graph. On a tie, take the smallest number. If the graph has no vertex, return -1. This code is wrong, fix it.",
    },
    starter: `function maxDegreeVertex(graph: number[][]): number {
  let best = -1;
  let most = -1;
  for (let u = 0; u < graph.length; u++) {
    for (const v of graph[u]) {
      if (v > most) {
        most = v;
        best = u;
      }
    }
  }
  return best;
}`,
    solution: `function maxDegreeVertex(graph: number[][]): number {
  let best = -1;
  let most = -1;
  for (let u = 0; u < graph.length; u++) {
    if (graph[u].length > most) {
      most = graph[u].length;
      best = u;
    }
  }
  return best;
}`,
    explanation: {
      id: "Degree adalah panjang daftar neighbor, bukan nomor neighbor yang terbesar. Kode lama membandingkan nomor vertex. Pakai > agar saat seri vertex yang lebih awal tetap dipilih, dan mulai dari -1 agar vertex tanpa edge pun bisa terpilih.",
      en: "The degree is the length of the neighbor list, not the largest neighbor number. The old code compared vertex numbers. Use > so the earlier vertex stays on a tie, and start from -1 so that even a vertex without edges can be chosen.",
    },
    task: {
      type: "code",
      tests: [
        { call: "maxDegreeVertex([[1], [0, 2], [1]])", expected: "1" },
        { call: "maxDegreeVertex([[2, 1], [0, 3], [0], [1]])", expected: "0" },
        { call: "maxDegreeVertex([])", expected: "-1", hidden: true },
        { call: "maxDegreeVertex([[], []])", expected: "0", hidden: true },
        { call: "maxDegreeVertex([[3], [3], [3], [0, 1, 2]])", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "graph-1-matrix-to-list",
    prompt: {
      id: "matrix adalah adjacency matrix berarah berukuran n kali n, dengan n paling banyak 50. Tulis matrixToList(matrix) yang mengembalikan adjacency list-nya, dengan neighbor urut dari nomor terkecil. Nilai 1 di matrix[u][u] berarti u ada di daftarnya sendiri.",
      en: "matrix is a directed adjacency matrix of size n by n, with n at most 50. Write matrixToList(matrix), which returns its adjacency list, with neighbors ordered from the smallest number. A 1 at matrix[u][u] means u is in its own list.",
    },
    starter: `function matrixToList(matrix: number[][]): number[][] {

}`,
    solution: `function matrixToList(matrix: number[][]): number[][] {
  const graph: number[][] = [];
  for (let u = 0; u < matrix.length; u++) {
    graph.push([]);
    for (let v = 0; v < matrix.length; v++) {
      if (matrix[u][v] === 1) graph[u].push(v);
    }
  }
  return graph;
}`,
    explanation: {
      id: "Baris u berisi edge yang keluar dari u, dan yang disimpan adalah nomor kolom v, bukan isi selnya. Seluruh baris harus dibaca, karena graph berarah: hanya memeriksa setengah matrix akan kehilangan edge.",
      en: "Row u holds the edges leaving u, and what you store is the column number v, not the value of the cell. The whole row must be read, because the graph is directed: checking only half the matrix loses edges.",
    },
    task: {
      type: "code",
      tests: [
        { call: "matrixToList([[0, 1, 1], [0, 0, 0], [0, 1, 0]])", expected: "[[1, 2], [], [1]]" },
        { call: "matrixToList([[0, 0], [1, 0]])", expected: "[[], [0]]" },
        { call: "matrixToList([])", expected: "[]", hidden: true },
        { call: "matrixToList([[1]])", expected: "[[0]]", hidden: true },
        { call: "matrixToList([[0, 0, 0], [0, 0, 0], [0, 0, 0]])", expected: "[[], [], []]", hidden: true },
      ],
    },
  },
];

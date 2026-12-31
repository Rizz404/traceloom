import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "dfs-2-largest",
    prompt: { id: "Graph ini berisi beberapa rantai tidak berarah. Loop tidak menambah edge antara i - 1 dan i pada dua posisi tertentu. Tulis semua output program, satu baris per console.log().", en: "This graph is made of several undirected chains. The loop leaves out the edge between i - 1 and i at two positions. Write everything the program prints, one line per console.log()." },
    ...varying(
      [3, 9],
      (int) => {
        const p = int(3, 8);
        return [p, p + int(1, Math.min(p - 1, 11 - p))];
      },
      ([p, q]) => ({
        explanation: {
          id: `Ada tiga component yang mulai dari 0, ${p}, dan ${q}, berukuran ${p}, ${q - p}, dan ${12 - q}. Angka kedua bukan ukuran component itu, tetapi yang terbesar sejauh ini, jadi tidak pernah turun. Hasil akhirnya ${Math.max(p, q - p, 12 - q)}.`,
          en: `There are three components starting at 0, ${p} and ${q}, of sizes ${p}, ${q - p} and ${12 - q}. The second number is not the size of that component but the largest so far, so it never goes down. It ends at ${Math.max(p, q - p, 12 - q)}.`,
        },
        task: {
          type: "output",
          code: `const n = 12;
const graph: number[][] = [];
for (let i = 0; i < n; i++) graph.push([]);
for (let i = 1; i < n; i++) {
  if (i === ${p} || i === ${q}) continue;
  graph[i - 1].push(i);
  graph[i].push(i - 1);
}
const seen = new Set<number>();
function size(u: number): number {
  seen.add(u);
  let total = 1;
  for (const v of graph[u]) {
    if (!seen.has(v)) total += size(v);
  }
  return total;
}
let largest = 0;
for (let u = 0; u < n; u++) {
  if (seen.has(u)) continue;
  largest = Math.max(largest, size(u));
  console.log(u, largest);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "dfs-2-labels",
    prompt: { id: "Graph tidak berarah ini punya vertex 0 sampai 5. Setiap component diberi nomor. Tulis semua output program, satu baris per console.log().", en: "This undirected graph has vertices 0 to 5. Every component gets a number. Write everything the program prints, one line per console.log()." },
    ...varying(
      [3, 1, 4],
      (int) => {
        const a = int(1, 5);
        const rest = [1, 2, 3, 4, 5].filter((v) => v !== a);
        const i = int(0, 3);
        return [a, rest[i], rest[(i + int(1, 3)) % 4]];
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Edge pertama menyatukan 0 dan ${a}, edge kedua menyatukan ${b} dan ${c}. Nomor diberikan menurut urutan loop luar menemukan component baru, jadi 0 dan ${a} mendapat 0. Vertex tanpa edge mendapat nomornya sendiri. Sama nomornya berarti terhubung: ${b} dengan ${c} ya, ${b} dengan 0 tidak.`,
          en: `The first edge joins 0 and ${a}, the second joins ${b} and ${c}. Numbers are handed out in the order the outer loop finds new components, so 0 and ${a} get 0. A vertex without edges gets its own number. Equal numbers mean connected: ${b} with ${c} yes, ${b} with 0 no.`,
        },
        task: {
          type: "output",
          code: `const edges = [[0, ${a}], [${b}, ${c}]];
const graph: number[][] = [];
for (let i = 0; i < 6; i++) graph.push([]);
for (const [u, v] of edges) {
  graph[u].push(v);
  graph[v].push(u);
}
const label = [-1, -1, -1, -1, -1, -1];
function mark(u: number, id: number): void {
  label[u] = id;
  for (const v of graph[u]) {
    if (label[v] === -1) mark(v, id);
  }
}
let id = 0;
for (let u = 0; u < 6; u++) {
  if (label[u] === -1) mark(u, id++);
}
console.log(label.join(" "));
console.log(label[${b}] === label[${c}], label[0] === label[${b}]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "dfs-2-edge-states",
    prompt: { id: "Graph ini berarah. state berisi 0 (belum), 1 (aktif), atau 2 (selesai). Tulis semua output program, satu baris per console.log().", en: "This graph is directed. state holds 0 (new), 1 (active) or 2 (finished). Write everything the program prints, one line per console.log()." },
    explanation: { id: "Baris dicetak hanya untuk edge ke vertex yang sudah ditemukan. Edge 3 -> 1 menuju status 1, artinya 1 masih ada di jalur 0, 1, 3, jadi ada cycle. Vertex 2 baru dikunjungi satu kali dan tidak pernah dicetak sebagai tujuan.", en: "A line is printed only for an edge to an already found vertex. The edge 3 -> 1 points at state 1, meaning 1 is still on the path 0, 1, 3, so there is a cycle. Vertex 2 is reached only once and is never printed as a target." },
    task: {
      type: "output",
      code: `const graph = [[1], [2, 3], [], [1]];
const state = [0, 0, 0, 0];
function visit(u: number): void {
  state[u] = 1;
  for (const v of graph[u]) {
    if (state[v] === 0) visit(v);
    else console.log(u, v, state[v]);
  }
  state[u] = 2;
}
visit(0);`,
    },
  },
  {
    ...base,
    id: "dfs-2-from-trace",
    prompt: { id: "Graph ini tidak berarah. from[v] berisi vertex asal v, -1 untuk vertex awal, dan -2 selama v belum dikunjungi. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].", en: "This graph is undirected. from[v] holds the vertex v was entered from, -1 for the start, and -2 while v has not been visited. Fill in the variables right after the given line has run. Write an array like [1, 2]." },
    ...varying(
      [1, 2, 3],
      (int) => {
        const nodes = [1, 2, 3, 4];
        return Array.from({ length: 3 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Vertex dimasuki dengan urutan 0, ${a}, ${b}, ${c}, masing-masing dari vertex sebelumnya. Vertex ${c} punya edge ke ${a}, yang sudah dikunjungi tetapi bukan asalnya, jadi ada cycle. Melihat kembali vertex asal tidak dihitung, dan vertex tanpa edge tetap bernilai -2.`,
          en: `The vertices are entered in the order 0, ${a}, ${b}, ${c}, each from the one before. Vertex ${c} has an edge to ${a}, which is visited but is not where it came from, so there is a cycle. Seeing its own origin again does not count, and the vertex without edges stays at -2.`,
        },
        task: {
          type: "trace",
          code: `const graph: number[][] = [[], [], [], [], []];
graph[0] = [${a}];
graph[${a}] = [0, ${b}, ${c}];
graph[${b}] = [${a}, ${c}];
graph[${c}] = [${b}, ${a}];
const from = [-2, -2, -2, -2, -2];
let found = -1;
function visit(u: number, parent: number): void {
  from[u] = parent;
  for (const v of graph[u]) {
    if (from[v] === -2) visit(v, u);
    else if (v !== parent && found === -1) {
      found = u;
    }
  }
}
visit(0, -1);
console.log(found);`,
          checkpoints: [
            { line: 9, visit: 2, variables: ["u", "from"] },
            { line: 9, visit: 3, variables: ["u", "from"] },
            { line: 9, visit: 4, variables: ["u", "from"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "dfs-2-forest-count",
    prompt: { id: "Sebuah graph tidak berarah punya 9 vertex dan 5 edge, tanpa edge ganda, dan tidak punya cycle.", en: "An undirected graph has 9 vertices and 5 edges, with no repeated edges and no cycle." },
    choices: [
      {
        prompt: { id: "Banyak connected component", en: "Number of connected components" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
      {
        prompt: { id: "Jika ditambah satu edge baru di antara dua vertex yang sudah satu component", en: "If one new edge is added between two vertices already in the same component" },
        options: [
          { id: "Jumlah component berkurang satu", en: "There is one component fewer" },
          { id: "Jumlah component tetap dan muncul cycle", en: "The count stays the same and a cycle appears" },
          { id: "Jumlah component bertambah satu", en: "There is one component more" },
        ],
      },
    ],
    explanation: { id: "Tanpa cycle, setiap edge menyatukan dua component yang tadinya terpisah. Mulai dari 9 component, 5 edge menyisakan 9 - 5 = 4. Edge di dalam satu component tidak menyatukan apa pun, tetapi membuat jalur kedua antara dua vertex, yaitu cycle.", en: "Without a cycle, every edge joins two components that were apart. Starting from 9 components, 5 edges leave 9 - 5 = 4. An edge inside one component joins nothing, but makes a second route between two vertices, which is a cycle." },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "dfs-2-forgot-finish",
    prompt: { id: "Kode ini lupa mengubah status menjadi 2. hasCycle(0) dipanggil pada graph tersebut.", en: "This code forgets to set a state to 2. hasCycle(0) is called on the graph." },
    code: `const graph = [[1, 2], [3], [3], []];
const state = [0, 0, 0, 0];
function hasCycle(u: number): boolean {
  state[u] = 1;
  for (const v of graph[u]) {
    if (state[v] === 1) return true;
    if (state[v] === 0 && hasCycle(v)) return true;
  }
  return false;
}`,
    choices: [
      {
        prompt: { id: "Hasil hasCycle(0)", en: "Result of hasCycle(0)" },
        options: [
          { id: "true, walaupun tidak ada cycle", en: "true, although there is no cycle" },
          { id: "false", en: "false" },
          { id: "Rekursi tidak berhenti", en: "The recursion never stops" },
        ],
      },
      {
        prompt: { id: "Status vertex yang semua neighbornya sudah selesai pada kode ini", en: "State of a vertex whose neighbors are all done, in this code" },
        options: [
          { id: "0", en: "0" },
          { id: "1", en: "1" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: { id: "Vertex 3 dicapai lewat 1, lalu lagi lewat 2. Panggilan pertamanya sudah selesai, tetapi statusnya masih 1, sehingga terlihat seperti vertex di jalur aktif. Tambahkan state[u] = 2 sebelum return false.", en: "Vertex 3 is reached through 1 and again through 2. Its first call has ended, but its state is still 1, so it looks like a vertex on the active path. Add state[u] = 2 before return false." },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "dfs-2-fix-is-tree",
    prompt: { id: "isTree(graph) harus mengembalikan true jika graph tidak berarah ini adalah tree. graph punya minimal 1 dan paling banyak 100 vertex, tanpa edge ganda dan tanpa edge ke diri sendiri. Kode ini salah, perbaiki.", en: "isTree(graph) should return true when this undirected graph is a tree. graph has at least 1 and at most 100 vertices, with no repeated edges and no edge to itself. This code is wrong, fix it." },
    starter: `function isTree(graph: number[][]): boolean {
  const seen = new Set<number>();
  function hasCycle(u: number, parent: number): boolean {
    seen.add(u);
    for (const v of graph[u]) {
      if (v === parent) continue;
      if (seen.has(v) || hasCycle(v, u)) return true;
    }
    return false;
  }
  return !hasCycle(0, -1);
}`,
    solution: `function isTree(graph: number[][]): boolean {
  const seen = new Set<number>();
  function hasCycle(u: number, parent: number): boolean {
    seen.add(u);
    for (const v of graph[u]) {
      if (v === parent) continue;
      if (seen.has(v) || hasCycle(v, u)) return true;
    }
    return false;
  }
  return !hasCycle(0, -1) && seen.size === graph.length;
}`,
    explanation: { id: "Tree harus tanpa cycle dan juga terhubung. Kode lama hanya memeriksa bagian yang tersambung ke vertex 0. Setelah DFS, pastikan semua vertex sudah dikunjungi.", en: "A tree must have no cycle and must also be connected. The old code only checks the part linked to vertex 0. After the DFS, make sure every vertex was visited." },
    task: {
      type: "code",
      tests: [
        { call: "isTree([[1, 2], [0], [0]])", expected: "true" },
        { call: "isTree([[1], [0], []])", expected: "false" },
        { call: "isTree([[]])", expected: "true", hidden: true },
        { call: "isTree([[1, 2], [0, 2], [0, 1]])", expected: "false", hidden: true },
        { call: "isTree([[], [2], [1]])", expected: "false", hidden: true },
        { call: "isTree([[1], [0, 2], [1, 3], [2]])", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dfs-2-sizes",
    prompt: { id: "graph adalah adjacency list tidak berarah dengan paling banyak 100 vertex. Tulis componentSizes(graph) yang mengembalikan ukuran setiap connected component, diurutkan menurut vertex bernomor terkecil di tiap component. Graph kosong memberi hasil kosong.", en: "graph is an undirected adjacency list with at most 100 vertices. Write componentSizes(graph), which returns the size of every connected component, ordered by the smallest numbered vertex of each component. An empty graph gives an empty result." },
    starter: `function componentSizes(graph: number[][]): number[] {

}`,
    solution: `function componentSizes(graph: number[][]): number[] {
  const seen = new Set<number>();
  function size(u: number): number {
    seen.add(u);
    let total = 1;
    for (const v of graph[u]) {
      if (!seen.has(v)) total += size(v);
    }
    return total;
  }
  const sizes: number[] = [];
  for (let u = 0; u < graph.length; u++) {
    if (!seen.has(u)) sizes.push(size(u));
  }
  return sizes;
}`,
    explanation: { id: "Loop vertex dari 0 ke atas dan mulai DFS hanya dari yang belum dikunjungi, sehingga urutan hasil sudah benar tanpa diurutkan. Ukuran component adalah 1 ditambah hasil semua panggilan anaknya.", en: "Loop over the vertices from 0 upward and start a DFS only at unvisited ones, so the order is right without sorting. The size of a component is 1 plus what all the child calls return." },
    task: {
      type: "code",
      tests: [
        { call: "componentSizes([[2], [], [0]])", expected: "[2, 1]" },
        { call: "componentSizes([[], [2, 3], [1], [1]])", expected: "[1, 3]" },
        { call: "componentSizes([])", expected: "[]", hidden: true },
        { call: "componentSizes([[1, 2], [0, 2], [0, 1]])", expected: "[3]", hidden: true },
        { call: "componentSizes([[3], [2], [1], [0], []])", expected: "[2, 2, 1]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dfs-2-safe",
    prompt: { id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex. Sebuah vertex disebut aman jika tidak ada jalur dari vertex itu yang bisa masuk ke cycle. Tulis safeVertices(graph) yang mengembalikan semua vertex aman, urut dari nomor terkecil.", en: "graph is a directed adjacency list with at most 100 vertices. A vertex is safe when no path from it can enter a cycle. Write safeVertices(graph), which returns all safe vertices, from the smallest number." },
    starter: `function safeVertices(graph: number[][]): number[] {

}`,
    solution: `function safeVertices(graph: number[][]): number[] {
  const state: number[] = [];
  for (let i = 0; i < graph.length; i++) state.push(0);
  function safe(u: number): boolean {
    if (state[u] !== 0) return state[u] === 2;
    state[u] = 1;
    for (const v of graph[u]) {
      if (!safe(v)) return false;
    }
    state[u] = 2;
    return true;
  }
  const result: number[] = [];
  for (let u = 0; u < graph.length; u++) {
    if (safe(u)) result.push(u);
  }
  return result;
}`,
    explanation: { id: "Pakai tiga status. Vertex aman hanya jika semua neighbornya aman, lalu statusnya menjadi 2. Vertex yang gagal dibiarkan berstatus 1, sehingga siapa pun yang menuju ke sana juga gagal. Vertex yang hanya menuju cycle, tanpa berada di dalamnya, juga tidak aman.", en: "Use three states. A vertex is safe only when all its neighbors are safe, and then its state becomes 2. A failed vertex stays in state 1, so anything leading there fails too. A vertex that only leads into a cycle, without being on it, is not safe either." },
    task: {
      type: "code",
      tests: [
        { call: "safeVertices([[1], [2], []])", expected: "[0, 1, 2]" },
        { call: "safeVertices([[1], [0], []])", expected: "[2]" },
        { call: "safeVertices([])", expected: "[]", hidden: true },
        { call: "safeVertices([[1, 3], [2], [1], []])", expected: "[3]", hidden: true },
        { call: "safeVertices([[0], [], [0, 1]])", expected: "[1]", hidden: true },
        { call: "safeVertices([[1, 2], [3], [3], []])", expected: "[0, 1, 2, 3]", hidden: true },
      ],
    },
  },
];

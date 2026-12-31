import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "topological-sort-1-start-nodes",
    prompt: { id: "Edge [x, y] berarah dari x ke y, dan node-nya 0 sampai 4. Tulis semua output program, satu baris per console.log().", en: "Edge [x, y] points from x to y, and the nodes are 0 to 4. Write everything the program prints, one line per console.log()." },
    ...varying(
      [3, 1, 4, 0],
      (int) => {
        const nodes = Array.from({ length: 5 }, (_, i) => i);
        return Array.from({ length: 4 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c, d]) => ({
        explanation: {
          id: `Hanya node tujuan yang indegree-nya naik: ${b} menjadi 1 dan ${c} menjadi 2. Tiga node lain bernilai 0, termasuk node yang tidak muncul di edge mana pun. Semuanya harus masuk queue awal, dicetak dari nomor terkecil.`,
          en: `Only targets gain indegree: ${b} gets 1 and ${c} gets 2. The other three nodes stay at 0, including the one that appears in no edge. All of them belong in the starting queue, printed from the smallest number.`,
        },
        task: {
          type: "output",
          code: `const edges = [[${a}, ${b}], [${b}, ${c}], [${d}, ${c}]];
const indegree = [0, 0, 0, 0, 0];
for (const [, to] of edges) indegree[to]++;
console.log(indegree.join(" "));
for (let node = 0; node < 5; node++) {
  if (indegree[node] === 0) console.log("start", node);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "topological-sort-1-freed-after",
    prompt: { id: "Program ini menjalankan algoritma Kahn dan mencetak node yang menjadi bebas beserta node yang sedang diproses. Tulis semua output program, satu baris per console.log().", en: "This program runs Kahn's algorithm and prints each node that becomes free, together with the node being processed. Write everything the program prints, one line per console.log()." },
    ...varying(
      [2, 0, 4, 1, 3],
      (int) => {
        const nodes = Array.from({ length: 5 }, (_, i) => i);
        return Array.from({ length: 5 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c, d, e]) => ({
        explanation: {
          id: `Node baru bebas setelah syarat terakhirnya diproses. ${c} hanya menunggu ${a}. ${d} menunggu ${a} dan ${b}, jadi bebas saat ${b}. ${e} menunggu ${c} dan ${d}: saat ${c} diproses ia masih kurang satu, dan baru bebas saat ${d}.`,
          en: `A node becomes free only after its last prerequisite is processed. ${c} waits only for ${a}. ${d} waits for ${a} and ${b}, so it is freed at ${b}. ${e} waits for ${c} and ${d}: after ${c} it still misses one, and it is freed only at ${d}.`,
        },
        task: {
          type: "output",
          code: `const edges = [[${a}, ${c}], [${a}, ${d}], [${b}, ${d}], [${c}, ${e}], [${d}, ${e}]];
const next: number[][] = [[], [], [], [], []];
const indegree = [0, 0, 0, 0, 0];
for (const [from, to] of edges) {
  next[from].push(to);
  indegree[to]++;
}
const queue = [${a}, ${b}];
for (let head = 0; head < queue.length; head++) {
  for (const to of next[queue[head]]) {
    indegree[to]--;
    if (indegree[to] === 0) {
      console.log(to, "after", queue[head]);
      queue.push(to);
    }
  }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "topological-sort-1-dfs-order",
    prompt: { id: "Selain Kahn, topological sort bisa dibuat dengan DFS: catat node setelah semua tetangganya selesai, lalu balik catatan itu. Tulis semua output program, satu baris per console.log().", en: "Besides Kahn, a topological sort can be built with DFS: record a node after all its neighbors are done, then reverse that record. Write everything the program prints, one line per console.log()." },
    explanation: { id: "Sebuah node baru dicatat setelah semua yang harus datang sesudahnya sudah dicatat. Karena itu catatan pertama adalah urutan terbalik, dan baris kedua output adalah urutan yang valid. DFS yang dimulai belakangan berakhir di ujung catatan, sehingga pindah ke depan setelah dibalik.", en: "A node is recorded only after everything that must follow it has been recorded. So the first record is backwards, and the second output line is a valid order. A DFS started later ends at the tail of the record, so it moves to the front after reversing." },
    task: {
      type: "output",
      code: `const next = [[2, 1], [3], [3], [], [1]];
const seen: boolean[] = [];
const finished: number[] = [];
function visit(u: number): void {
  seen[u] = true;
  for (const v of next[u]) {
    if (!seen[v]) visit(v);
  }
  finished.push(u);
}
for (let u = 0; u < next.length; u++) {
  if (!seen[u]) visit(u);
}
console.log(finished.join(" "));
console.log(finished.reverse().join(" "));`,
    },
  },
  {
    ...base,
    id: "topological-sort-1-queue-trace",
    prompt: { id: "Program ini menjalankan algoritma Kahn. indegree awal sudah sesuai dengan graph. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].", en: "This program runs Kahn's algorithm. The starting indegree already matches the graph. Fill in the variables right after the given line has run. Write an array like [1, 2]." },
    explanation: { id: "Memproses sebuah node hanya mengurangi indegree tetangganya. Tetangga masuk ke belakang queue tepat saat nilainya menjadi 0, sesuai urutan daftar tetangga. Node yang sudah diproses tetap ada di queue, sehingga queue pada akhirnya menjadi hasil urutan.", en: "Processing a node only lowers the indegree of its neighbors. A neighbor joins the back of the queue exactly when its value reaches 0, in neighbor list order. Processed nodes stay in the queue, so in the end the queue is the resulting order." },
    task: {
      type: "trace",
      code: `const next = [[2, 3], [3, 2], [4], [4], []];
const indegree = [0, 0, 2, 2, 2];
const queue = [0, 1];
for (let head = 0; head < queue.length; head++) {
  const node = queue[head];
  for (const to of next[node]) {
    indegree[to]--;
    if (indegree[to] === 0) queue.push(to);
  }
  console.log(node);
}`,
      checkpoints: [
        { line: 10, visit: 1, variables: ["node", "indegree", "queue"] },
        { line: 10, visit: 2, variables: ["node", "indegree", "queue"] },
        { line: 10, visit: 3, variables: ["node", "indegree", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "topological-sort-1-prerequisite-pairs",
    prompt: { id: "Di sini setiap pasangan ditulis [course, needed]: needed harus selesai sebelum course. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].", en: "Here every pair is written [course, needed]: needed must be finished before course. Fill in the variables right after the given line has run. Write an array like [1, 2]." },
    ...varying(
      [2, 0, 3],
      (int) => {
        const nodes = Array.from({ length: 4 }, (_, i) => i);
        return Array.from({ length: 3 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Edge berjalan dari needed ke course, kebalikan dari urutan penulisan pasangan. Jadi ${a} menunjuk ${b} lalu ${c}, dan ${b} menunjuk ${c}. Indegree naik pada course: ${b} menjadi 1 dan ${c} menjadi 2, sedangkan ${a} tetap 0 dan bisa diambil pertama.`,
          en: `The edge goes from needed to course, the reverse of how the pair is written. So ${a} points to ${b} and then ${c}, and ${b} points to ${c}. Indegree grows on course: ${b} gets 1 and ${c} gets 2, while ${a} stays at 0 and can be taken first.`,
        },
        task: {
          type: "trace",
          code: `const pairs = [[${b}, ${a}], [${c}, ${a}], [${c}, ${b}]];
const next: number[][] = [[], [], [], []];
const indegree = [0, 0, 0, 0];
for (const [course, needed] of pairs) {
  next[needed].push(course);
  indegree[course]++;
}
console.log(next, indegree);`,
          checkpoints: [
        { line: 6, visit: 1, variables: ["next", "indegree"] },
        { line: 6, visit: 2, variables: ["next", "indegree"] },
        { line: 6, visit: 3, variables: ["next", "indegree"] },
      ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "topological-sort-1-count-orders",
    prompt: { id: "Edge x -> y berarti x sebelum y. Node-nya A, B, C, D dengan edge A -> B, A -> C, B -> D, C -> D.", en: "An edge x -> y means x before y. The nodes are A, B, C, D with the edges A -> B, A -> C, B -> D, C -> D." },
    choices: [
      {
        prompt: { id: "Banyak urutan yang valid", en: "Number of valid orders" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Banyak urutan valid setelah ditambah node E tanpa edge", en: "Number of valid orders after adding a node E with no edges" },
        options: [
          { id: "10", en: "10" },
          { id: "4", en: "4" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: { id: "A harus pertama dan D terakhir, hanya B dan C yang bisa bertukar. Node E tidak punya syarat, jadi di setiap urutan lama ia bisa disisipkan di 5 posisi: 2 kali 5 = 10.", en: "A must be first and D last, only B and C can swap. Node E has no rules, so it can be inserted at 5 positions in every old order: 2 times 5 = 10." },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "topological-sort-1-closing-edge",
    prompt: { id: "Edge x -> y berarti x sebelum y. Node 0 sampai 4 punya edge 0 -> 1, 1 -> 2, 0 -> 3, 3 -> 4.", en: "An edge x -> y means x before y. Nodes 0 to 4 have the edges 0 -> 1, 1 -> 2, 0 -> 3, 3 -> 4." },
    choices: [
      {
        prompt: { id: "Edge tambahan mana yang membuat tidak ada urutan valid?", en: "Which extra edge leaves no valid order?" },
        options: [
          { id: "4 -> 2", en: "4 -> 2" },
          { id: "2 -> 0", en: "2 -> 0" },
          { id: "1 -> 3", en: "1 -> 3" },
        ],
      },
      {
        prompt: { id: "Pada graph asli, pasangan mana yang urutannya bebas?", en: "In the original graph, which pair may appear in either order?" },
        options: [
          { id: "0 dan 4", en: "0 and 4" },
          { id: "1 dan 2", en: "1 and 2" },
          { id: "2 dan 3", en: "2 and 3" },
        ],
      },
    ],
    explanation: { id: "Cycle muncul jika edge baru x -> y ditambahkan padahal sudah ada jalur dari y ke x. Edge 2 -> 0 menutup jalur 0, 1, 2. Node 2 dan 3 tidak punya jalur dari yang satu ke yang lain, jadi keduanya boleh di urutan mana pun.", en: "A cycle appears when a new edge x -> y is added while there is already a path from y to x. The edge 2 -> 0 closes the path 0, 1, 2. Nodes 2 and 3 have no path from one to the other, so either may come first." },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "topological-sort-1-fix-can-order",
    prompt: { id: "canOrder(n, edges) harus mengembalikan true jika ada urutan valid untuk node 0 sampai n - 1, dengan n paling banyak 100. Edge [x, y] berarti x sebelum y. Untuk n = 0 hasilnya true. Kode ini salah, perbaiki.", en: "canOrder(n, edges) should return true when a valid order exists for the nodes 0 to n - 1, with n at most 100. Edge [x, y] means x before y. For n = 0 the result is true. This code is wrong, fix it." },
    starter: `function canOrder(n: number, edges: number[][]): boolean {
  const next: number[][] = [];
  const indegree: number[] = [];
  for (let i = 0; i < n; i++) {
    next.push([]);
    indegree.push(0);
  }
  for (const [from, to] of edges) {
    next[from].push(to);
    indegree[to]++;
  }
  const queue: number[] = [];
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) queue.push(i);
  }
  for (let head = 0; head < queue.length; head++) {
    for (const to of next[queue[head]]) {
      indegree[to]--;
      if (indegree[to] === 0) queue.push(to);
    }
  }
  return queue.length > 0;
}`,
    solution: `function canOrder(n: number, edges: number[][]): boolean {
  const next: number[][] = [];
  const indegree: number[] = [];
  for (let i = 0; i < n; i++) {
    next.push([]);
    indegree.push(0);
  }
  for (const [from, to] of edges) {
    next[from].push(to);
    indegree[to]++;
  }
  const queue: number[] = [];
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) queue.push(i);
  }
  for (let head = 0; head < queue.length; head++) {
    for (const to of next[queue[head]]) {
      indegree[to]--;
      if (indegree[to] === 0) queue.push(to);
    }
  }
  return queue.length === n;
}`,
    explanation: { id: "Queue yang tidak kosong hanya berarti ada node tanpa syarat. Urutan lengkap ada hanya jika semua n node pernah masuk queue. Node di dalam cycle, dan node yang menunggunya, tidak pernah masuk.", en: "A queue that is not empty only means some node had no prerequisite. A full order exists only when all n nodes entered the queue. Nodes in a cycle, and nodes waiting for them, never enter." },
    task: {
      type: "code",
      tests: [
        { call: "canOrder(3, [[0, 1], [1, 2]])", expected: "true" },
        { call: "canOrder(3, [[0, 1], [1, 2], [2, 1]])", expected: "false" },
        { call: "canOrder(0, [])", expected: "true", hidden: true },
        { call: "canOrder(2, [[0, 1], [1, 0]])", expected: "false", hidden: true },
        { call: "canOrder(4, [[1, 2], [2, 3], [3, 1]])", expected: "false", hidden: true },
        { call: "canOrder(4, [[3, 0], [2, 0]])", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "topological-sort-1-rounds",
    prompt: { id: "Ada n tugas bernomor 0 sampai n - 1, dengan n paling banyak 50. Edge [x, y] berarti x harus selesai di ronde yang lebih awal daripada y, dan edge yang sama boleh muncul lebih dari sekali. Dalam satu ronde kamu boleh mengerjakan sebanyak apa pun tugas yang syaratnya sudah selesai. Tulis minRounds(n, edges) yang mengembalikan jumlah ronde paling sedikit, atau -1 jika ada cycle. Untuk n = 0 hasilnya 0.", en: "There are n tasks numbered 0 to n - 1, with n at most 50. Edge [x, y] means x must be finished in an earlier round than y, and the same edge may appear more than once. In one round you may do any number of tasks whose prerequisites are done. Write minRounds(n, edges), which returns the fewest rounds, or -1 when there is a cycle. For n = 0 the result is 0." },
    starter: `function minRounds(n: number, edges: number[][]): number {

}`,
    solution: `function minRounds(n: number, edges: number[][]): number {
  const indegree: number[] = [];
  for (let i = 0; i < n; i++) indegree.push(0);
  for (const [, to] of edges) indegree[to]++;
  let level: number[] = [];
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) level.push(i);
  }
  let rounds = 0;
  let done = 0;
  while (level.length > 0) {
    rounds++;
    done += level.length;
    const next: number[] = [];
    for (const node of level) {
      for (const [from, to] of edges) {
        if (from !== node) continue;
        indegree[to]--;
        if (indegree[to] === 0) next.push(to);
      }
    }
    level = next;
  }
  return done === n ? rounds : -1;
}`,
    explanation: { id: "Jalankan Kahn per level: semua node yang bebas sekarang membentuk satu ronde, dan node yang baru bebas menunggu ronde berikutnya. Jumlah ronde sama dengan panjang rantai syarat terpanjang, bukan jumlah edge. Jika ada node yang tidak pernah selesai, ada cycle.", en: "Run Kahn level by level: every node free now forms one round, and newly freed nodes wait for the next one. The number of rounds equals the longest chain of prerequisites, not the number of edges. When some node is never done, there is a cycle." },
    task: {
      type: "code",
      tests: [
        { call: "minRounds(4, [[0, 2], [1, 2], [2, 3]])", expected: "3" },
        { call: "minRounds(3, [])", expected: "1" },
        { call: "minRounds(0, [])", expected: "0", hidden: true },
        { call: "minRounds(3, [[0, 1], [1, 2], [2, 0]])", expected: "-1", hidden: true },
        { call: "minRounds(4, [[0, 1], [0, 2], [1, 3], [2, 3], [0, 3]])", expected: "3", hidden: true },
        { call: "minRounds(5, [[4, 3], [3, 2], [2, 1], [1, 0]])", expected: "5", hidden: true },
        { call: "minRounds(3, [[0, 1], [0, 1], [1, 2]])", expected: "3", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dfs-1" };

export const dfs1: Question[] = [
  {
    ...base,
    id: "dfs-1-enter-leave",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "visit masuk ke neighbor pertama sampai habis sebelum mencoba neighbor berikutnya. Jadi 0, 1, 3 dimasuki, lalu 3 dan 1 selesai, baru 2. Saat di 2, vertex 3 sudah ada di seen.",
      en: "visit goes all the way into the first neighbor before trying the next one. So 0, 1 and 3 are entered, then 3 and 1 finish, and only then comes 2. At 2, vertex 3 is already in seen.",
    },
    task: {
      type: "output",
      code: `const graph = [[1, 2], [3], [3], []];
const seen = new Set<number>();
function visit(u: number): void {
  seen.add(u);
  console.log("in", u);
  for (const v of graph[u]) {
    if (!seen.has(v)) visit(v);
  }
  console.log("out", u);
}
visit(0);`,
    },
  },
  {
    ...base,
    id: "dfs-1-vs-bfs",
    prompt: {
      id: "Kedua pencarian mulai dari 0 dan memeriksa neighbor sesuai urutan daftar. DFS di sini versi rekursif, yang mencatat vertex saat pertama dimasuki.",
      en: "Both searches start at 0 and check neighbors in list order. DFS here is the recursive one, which records a vertex when it is first entered.",
    },
    code: `const graph = [
  [1, 4],    // 0
  [0, 2, 3], // 1
  [1],       // 2
  [1],       // 3
  [0],       // 4
];`,
    choices: [
      {
        prompt: { id: "Urutan DFS", en: "DFS order" },
        options: [
          { id: "0, 1, 4, 2, 3", en: "0, 1, 4, 2, 3" },
          { id: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" },
          { id: "0, 4, 1, 3, 2", en: "0, 4, 1, 3, 2" },
        ],
      },
      {
        prompt: { id: "Vertex ketiga pada BFS", en: "Third vertex in BFS" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "DFS menyelesaikan seluruh cabang 1, termasuk 2 dan 3, sebelum kembali ke 4. BFS memproses semua neighbor 0 dulu, yaitu 1 lalu 4, jadi vertex ketiganya 4.",
      en: "DFS finishes the whole branch of 1, including 2 and 3, before going back to 4. BFS handles all neighbors of 0 first, 1 and then 4, so its third vertex is 4.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "dfs-1-reachable",
    prompt: {
      id: "graph adalah adjacency list berarah dengan paling banyak 100 vertex, boleh punya cycle. Tulis reachable(graph, start, goal) yang mengembalikan true jika ada jalur dari start ke goal. Vertex selalu bisa mencapai dirinya sendiri. Kedua vertex selalu ada.",
      en: "graph is a directed adjacency list with at most 100 vertices and may have cycles. Write reachable(graph, start, goal), which returns true when there is a path from start to goal. A vertex can always reach itself. Both vertices always exist.",
    },
    starter: `function reachable(graph: number[][], start: number, goal: number): boolean {

}`,
    solution: `function reachable(graph: number[][], start: number, goal: number): boolean {
  const seen = new Set<number>();
  function visit(u: number): boolean {
    if (u === goal) return true;
    seen.add(u);
    for (const v of graph[u]) {
      if (!seen.has(v) && visit(v)) return true;
    }
    return false;
  }
  return visit(start);
}`,
    explanation: {
      id: "seen mencegah pencarian berputar pada cycle. Hasil true harus diteruskan ke pemanggil. Kesalahan yang sering terjadi adalah memanggil visit(v) lalu membuang hasilnya.",
      en: "seen stops the search from going round a cycle. A true result has to be passed back to the caller. A common mistake is to call visit(v) and throw its result away.",
    },
    task: {
      type: "code",
      tests: [
        { call: "reachable([[1], [2], [0], []], 0, 2)", expected: "true" },
        { call: "reachable([[1], [2], [0], []], 0, 3)", expected: "false" },
        { call: "reachable([[]], 0, 0)", expected: "true", hidden: true },
        { call: "reachable([[1], []], 1, 0)", expected: "false", hidden: true },
        { call: "reachable([[1, 2], [0], [3], []], 0, 3)", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dfs-1-stack-trace",
    prompt: {
      id: "DFS ini memakai stack sendiri. pop mengambil elemen terakhir. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "This DFS keeps its own stack. pop takes the last element. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    explanation: {
      id: "Neighbor 1 didorong sebelum 2, jadi 2 keluar lebih dulu. Karena itu urutannya 0, 2, 3, 1, berbeda dari versi rekursif. Vertex baru ditandai saat keluar dari stack.",
      en: "Neighbor 1 is pushed before 2, so 2 comes out first. That is why the order is 0, 2, 3, 1, unlike the recursive version. A vertex is marked only when it leaves the stack.",
    },
    task: {
      type: "trace",
      code: `const graph = [[1, 2], [], [3], []];
const seen = new Set<number>();
const order: number[] = [];
const stack = [0];
while (stack.length > 0) {
  const u = stack.pop()!;
  if (seen.has(u)) continue;
  seen.add(u);
  order.push(u);
  for (const v of graph[u]) stack.push(v);
}
console.log(order);`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["u", "stack", "order"] },
        { line: 9, visit: 2, variables: ["u", "stack", "order"] },
        { line: 9, visit: 3, variables: ["u", "stack", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "dfs-1-chain-cost",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali, untuk n ≥ 1. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once, for n ≥ 1. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Log visit berjalan sekali untuk tiap dari n vertex. Log edge berjalan sekali untuk tiap dari n - 1 edge berarah. Totalnya 2n - 1, atau 15 untuk n = 8.",
      en: "The visit log runs once for each of the n vertices. The edge log runs once for each of the n - 1 directed edges. The total is 2n - 1, or 15 for n = 8.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const graph: number[][] = [];
  for (let i = 0; i < n; i++) graph.push(i + 1 < n ? [i + 1] : []);
  const seen = new Set<number>();
  function visit(u: number): void {
    seen.add(u);
    console.log("visit", u);
    for (const v of graph[u]) {
      console.log("edge", u, v);
      if (!seen.has(v)) visit(v);
    }
  }
  visit(0);
}`,
      call: "work(n)",
      n: 8,
      formula: "2n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "dfs-1-order",
    prompt: {
      id: "graph adalah adjacency list dengan paling banyak 100 vertex, boleh punya cycle. Tulis dfsOrder(graph, start) dengan DFS rekursif: catat vertex saat pertama dimasuki, lalu periksa neighbornya sesuai urutan daftar. Kembalikan hanya vertex yang bisa dicapai. start selalu ada.",
      en: "graph is an adjacency list with at most 100 vertices and may have cycles. Write dfsOrder(graph, start) with recursive DFS: record a vertex when it is first entered, then check its neighbors in list order. Return only reachable vertices. start always exists.",
    },
    starter: `function dfsOrder(graph: number[][], start: number): number[] {

}`,
    solution: `function dfsOrder(graph: number[][], start: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  function visit(u: number): void {
    seen.add(u);
    order.push(u);
    for (const v of graph[u]) {
      if (!seen.has(v)) visit(v);
    }
  }
  visit(start);
  return order;
}`,
    explanation: {
      id: "seen dan order dibagi oleh semua panggilan. Kalau seen dibuat baru di tiap panggilan, cycle membuat rekursi tidak pernah berhenti. Pemeriksaan seen dilakukan tepat sebelum masuk, karena cabang sebelumnya mungkin sudah mengunjungi vertex itu.",
      en: "seen and order are shared by all calls. If each call made a new seen, a cycle would keep the recursion going forever. The check happens right before entering, because an earlier branch may have visited that vertex already.",
    },
    task: {
      type: "code",
      tests: [
        { call: "dfsOrder([[1, 3], [2], [], []], 0)", expected: "[0, 1, 2, 3]" },
        { call: "dfsOrder([[1], [2], [0]], 2)", expected: "[2, 0, 1]" },
        { call: "dfsOrder([[]], 0)", expected: "[0]", hidden: true },
        { call: "dfsOrder([[1, 2], [2], [], [0]], 0)", expected: "[0, 1, 2]", hidden: true },
        { call: "dfsOrder([[2, 1], [0, 3], [0, 1], [1]], 0)", expected: "[0, 2, 1, 3]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dfs-1-return-sum",
    prompt: { id: "total(u) menjumlahkan nilai u dan semua vertex yang dijelajahi dari u. Tulis semua output program, satu baris per console.log().", en: "total(u) adds up the value of u and of every vertex explored from u. Write everything the program prints, one line per console.log()." },
    ...varying(
      [5, 2, 7, 4],
      (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Baris dicetak saat sebuah panggilan selesai, jadi vertex terdalam muncul lebih dulu: 2, lalu 1, lalu 3, dan 0 paling akhir. Angka di vertex 1 adalah ${b} + ${c} = ${b + c}, dan di vertex 0 seluruh jumlah, ${a + b + c + d}.`,
          en: `A line is printed when a call finishes, so the deepest vertex comes first: 2, then 1, then 3, and 0 last. The number at vertex 1 is ${b} + ${c} = ${b + c}, and at vertex 0 the whole total, ${a + b + c + d}.`,
        },
        task: {
          type: "output",
          code: `const graph = [[1, 3], [2], [], []];
const value = [${a}, ${b}, ${c}, ${d}];
const seen = new Set<number>();
function total(u: number): number {
  seen.add(u);
  let sum = value[u];
  for (const v of graph[u]) {
    if (!seen.has(v)) sum += total(v);
  }
  console.log(u, sum);
  return sum;
}
total(0);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "dfs-1-path-stack",
    prompt: { id: "path menyimpan jalur dari vertex 0 ke vertex yang sedang dikunjungi. Tulis semua output program, satu baris per console.log().", en: "path holds the route from vertex 0 to the vertex being visited. Write everything the program prints, one line per console.log()." },
    ...varying(
      [3, 4, 6],
      (int) => {
        const x = int(3, 6);
        return [int(0, 3), x, 3 + ((x - 3 + int(1, 3)) % 4)];
      },
      ([pick, x, y]) => {
        const goal = [1, 2, x, y][pick];
        const route = ["0, 1", "0, 2", `0, 1, ${x}`, `0, 2, ${y}`][pick];
        return {
        explanation: {
          id: `Vertex masuk ke path saat panggilan mulai dan keluar lagi saat panggilan selesai, jadi path hanya berisi jalur aktif, bukan semua yang sudah dikunjungi. Tujuan ${goal} dicapai lewat jalur ${route}. Di akhir semua sudah keluar, jadi panjangnya 0.`,
          en: `A vertex enters path when its call starts and leaves when the call ends, so path holds only the active route, not everything visited. The goal ${goal} is reached along ${route}. At the end everything has left, so the length is 0.`,
        },
        task: {
          type: "output",
          code: `const graph = [[1, 2], [${x}], [${y}], [], [], [], []];
const goal = ${goal};
const seen = new Set<number>();
const path: number[] = [];
function visit(u: number): void {
  seen.add(u);
  path.push(u);
  if (u === goal) console.log(path.join(" "));
  for (const v of graph[u]) {
    if (!seen.has(v)) visit(v);
  }
  path.pop();
}
visit(0);
console.log(path.length);`,
        },
        };
      },
    ),
  },
  {
    ...base,
    id: "dfs-1-unreached",
    prompt: { id: "Tulis semua output program, satu baris per console.log().", en: "Write everything the program prints, one line per console.log()." },
    explanation: { id: "Dari 0 hanya 2 dan 4 yang bisa dicapai, jadi visit dipanggil 3 kali. Vertex 1 dan 3 saling terhubung tetapi tidak tersambung ke 0, sehingga tetap false. Satu DFS tidak menjangkau seluruh graph.", en: "From 0 only 2 and 4 can be reached, so visit is called 3 times. Vertices 1 and 3 are linked to each other but not to 0, so they stay false. One DFS does not reach the whole graph." },
    task: {
      type: "output",
      code: `const graph = [[2], [3], [0, 4], [1], [2]];
const seen: boolean[] = [false, false, false, false, false];
let calls = 0;
function visit(u: number): void {
  calls++;
  seen[u] = true;
  for (const v of graph[u]) {
    if (!seen[v]) visit(v);
  }
}
visit(0);
console.log(calls);
console.log(seen.join(" "));`,
    },
  },
  {
    ...base,
    id: "dfs-1-mark-on-push",
    prompt: { id: "Versi stack ini menandai vertex saat ia didorong, bukan saat diambil. Elemen terakhir diambil lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].", en: "This stack version marks a vertex when it is pushed, not when it is taken. The last element is taken first. Fill in the variables right after the given line has run. Write an array like [1, 2]." },
    explanation: { id: "Karena tanda diberikan saat didorong, setiap vertex hanya sekali ada di stack. Akibatnya, vertex yang sudah menunggu di stack tidak didorong lagi walaupun ditemukan lewat jalur yang lebih dalam, sehingga urutannya bukan urutan DFS rekursif.", en: "Because the mark is given on push, every vertex sits in the stack only once. As a result, a vertex already waiting is not pushed again even when a deeper route finds it, so the order is not the recursive DFS order." },
    task: {
      type: "trace",
      code: `const graph = [[1, 2], [3], [1, 4], [], []];
const seen = [true, false, false, false, false];
const stack = [0];
const order: number[] = [];
while (stack.length > 0) {
  const u = stack.pop()!;
  order.push(u);
  for (const v of graph[u]) {
    if (!seen[v]) {
      seen[v] = true;
      stack.push(v);
    }
  }
}
console.log(order);`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["u", "stack", "order"] },
        { line: 7, visit: 3, variables: ["u", "stack", "order"] },
        { line: 7, visit: 4, variables: ["u", "stack", "order"] },
      ],
    },
  },
  {
    ...base,
    id: "dfs-1-no-seen",
    prompt: { id: "visit di sini tidak punya seen.", en: "This visit has no seen." },
    code: `const a = [[1, 2], [3], [3], []];
const b = [[1], [2], [0]];
function visit(graph: number[][], u: number): number {
  let count = 1;
  for (const v of graph[u]) count += visit(graph, v);
  return count;
}`,
    choices: [
      {
        prompt: { id: "Hasil visit(a, 0)", en: "Result of visit(a, 0)" },
        options: [
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "RangeError", en: "RangeError" },
        ],
      },
      {
        prompt: { id: "Yang terjadi pada visit(b, 0)", en: "What happens in visit(b, 0)" },
        options: [
          { id: "Mengembalikan 3", en: "Returns 3" },
          { id: "Rekursi terlalu dalam sampai RangeError", en: "The recursion goes too deep until RangeError" },
          { id: "Mengembalikan 4", en: "Returns 4" },
        ],
      },
    ],
    explanation: { id: "Di a tidak ada cycle, jadi rekursi berhenti, tetapi vertex 3 dihitung dua kali: lewat 1 dan lewat 2. Hasilnya 5, bukan 4. Di b ada cycle 0, 1, 2, sehingga panggilan tidak pernah habis. seen mencegah kedua masalah.", en: "a has no cycle, so the recursion ends, but vertex 3 is counted twice: through 1 and through 2. The result is 5, not 4. b has the cycle 0, 1, 2, so the calls never run out. seen prevents both problems." },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "dfs-1-stack-order",
    prompt: { id: "Kamu ingin DFS dengan stack sendiri mencetak urutan yang sama dengan DFS rekursif. Versi stack mengambil elemen terakhir, menandai vertex saat diambil, lalu mendorong neighbornya.", en: "You want a DFS with its own stack to give the same order as the recursive DFS. The stack version takes the last element, marks a vertex when it is taken, then pushes its neighbors." },
    code: `const graph = [[1, 2, 3], [4], [], [], []];`,
    choices: [
      {
        prompt: { id: "Urutan versi stack jika neighbor didorong sesuai urutan daftar", en: "Order of the stack version when neighbors are pushed in list order" },
        options: [
          { id: "0, 1, 4, 2, 3", en: "0, 1, 4, 2, 3" },
          { id: "0, 3, 2, 1, 4", en: "0, 3, 2, 1, 4" },
          { id: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" },
        ],
      },
      {
        prompt: { id: "Supaya sama dengan versi rekursif, neighbor harus...", en: "To match the recursive version, neighbors must be..." },
        options: [
          { id: "diambil dari depan stack", en: "taken from the front of the stack" },
          { id: "didorong dalam urutan terbalik", en: "pushed in reverse order" },
          { id: "ditandai saat didorong", en: "marked when pushed" },
        ],
      },
    ],
    explanation: { id: "Versi stack mengambil neighbor terakhir lebih dulu, hasilnya 0, 3, 2, 1, 4. Versi rekursif menghasilkan 0, 1, 4, 2, 3. Dengan mendorong neighbor dari belakang daftar, neighbor pertama berada di atas stack. Mengambil dari depan mengubahnya menjadi queue, yaitu BFS.", en: "The stack version takes the last neighbor first, giving 0, 3, 2, 1, 4. The recursive version gives 0, 1, 4, 2, 3. Pushing the neighbors from the end of the list leaves the first neighbor on top. Taking from the front would turn it into a queue, which is BFS." },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "dfs-1-fix-dead-end",
    prompt: { id: "pathLength(graph, start, goal) harus mengembalikan banyaknya edge pada jalur yang ditemukan DFS rekursif dari start ke goal, dengan neighbor diperiksa sesuai urutan daftar. Jika goal tidak bisa dicapai, hasilnya -1. Graph punya paling banyak 100 vertex. Kode ini salah, perbaiki.", en: "pathLength(graph, start, goal) should return the number of edges on the path a recursive DFS finds from start to goal, with neighbors checked in list order. If goal cannot be reached, the result is -1. The graph has at most 100 vertices. This code is wrong, fix it." },
    starter: `function pathLength(graph: number[][], start: number, goal: number): number {
  const seen = new Set<number>();
  function depth(u: number, steps: number): number {
    if (u === goal) return steps;
    seen.add(u);
    for (const v of graph[u]) {
      if (!seen.has(v)) {
        return depth(v, steps + 1);
      }
    }
    return -1;
  }
  return depth(start, 0);
}`,
    solution: `function pathLength(graph: number[][], start: number, goal: number): number {
  const seen = new Set<number>();
  function depth(u: number, steps: number): number {
    if (u === goal) return steps;
    seen.add(u);
    for (const v of graph[u]) {
      if (!seen.has(v)) {
        const found = depth(v, steps + 1);
        if (found !== -1) return found;
      }
    }
    return -1;
  }
  return depth(start, 0);
}`,
    explanation: { id: "return langsung dari neighbor pertama membuat neighbor lain tidak pernah dicoba. Kalau cabang itu buntu dan memberi -1, lanjutkan loop. Kembalikan hasil hanya jika tujuan memang ditemukan.", en: "Returning straight from the first neighbor means the others are never tried. When that branch is a dead end and gives -1, keep looping. Return the result only when the goal was really found." },
    task: {
      type: "code",
      tests: [
        { call: "pathLength([[1, 2], [], [3], []], 0, 3)", expected: "2" },
        { call: "pathLength([[1], [2], []], 0, 2)", expected: "2" },
        { call: "pathLength([[]], 0, 0)", expected: "0", hidden: true },
        { call: "pathLength([[1], [], []], 0, 2)", expected: "-1", hidden: true },
        { call: "pathLength([[1, 2], [3], [4], [], []], 0, 4)", expected: "2", hidden: true },
        { call: "pathLength([[1, 2], [2], []], 0, 2)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dfs-1-finish-order",
    prompt: { id: "graph adalah adjacency list dengan paling banyak 100 vertex, boleh punya cycle. Tulis finishOrder(graph, start) yang menjalankan DFS rekursif dengan neighbor sesuai urutan daftar, dan mencatat vertex saat panggilannya selesai, yaitu setelah semua neighbornya dijelajahi. Kembalikan catatan itu, hanya berisi vertex yang bisa dicapai dari start.", en: "graph is an adjacency list with at most 100 vertices and may have cycles. Write finishOrder(graph, start), which runs a recursive DFS with neighbors in list order and records a vertex when its call finishes, after all its neighbors are explored. Return that record, with only the vertices reachable from start." },
    starter: `function finishOrder(graph: number[][], start: number): number[] {

}`,
    solution: `function finishOrder(graph: number[][], start: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  function visit(u: number): void {
    seen.add(u);
    for (const v of graph[u]) {
      if (!seen.has(v)) visit(v);
    }
    order.push(u);
  }
  visit(start);
  return order;
}`,
    explanation: { id: "Catat u setelah loop neighbor, bukan sebelumnya. Vertex terdalam selesai lebih dulu dan start selalu terakhir. Membalik urutan masuk tidak memberi hasil yang sama pada graph bercabang.", en: "Record u after the neighbor loop, not before it. The deepest vertex finishes first and start is always last. Reversing the entry order does not give the same result on a graph with branches." },
    task: {
      type: "code",
      tests: [
        { call: "finishOrder([[1, 2], [3], [], []], 0)", expected: "[3, 1, 2, 0]" },
        { call: "finishOrder([[1], [2], [0]], 0)", expected: "[2, 1, 0]" },
        { call: "finishOrder([[]], 0)", expected: "[0]", hidden: true },
        { call: "finishOrder([[1], [0], [0]], 1)", expected: "[0, 1]", hidden: true },
        { call: "finishOrder([[2, 1], [3], [3], []], 0)", expected: "[3, 2, 1, 0]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dfs-1-depth-trace",
    prompt: { id: "d adalah banyaknya edge dari vertex 0 pada jalur DFS. depth[v] bernilai -1 selama v belum dikunjungi. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].", en: "d is the number of edges from vertex 0 along the DFS path. depth[v] is -1 while v has not been visited. Fill in the variables right after the given line has run. Write an array like [1, 2]." },
    ...varying(
      [1, 2, 3, 4],
      (int) => {
        const nodes = [1, 2, 3, 4];
        return Array.from({ length: 4 }, () => nodes.splice(int(0, nodes.length - 1), 1)[0]);
      },
      ([a, b, c, d]) => ({
        explanation: {
          id: `Vertex dimasuki dengan urutan 0, ${a}, ${b}, ${c}, ${d}. Kedalaman naik 1 setiap turun satu panggilan, dan saat kembali ke cabang lain d memakai nilai milik pemanggil. Karena itu ${c} berada di kedalaman 2 seperti ${b}, dan ${d} mulai lagi dari 1.`,
          en: `The vertices are entered in the order 0, ${a}, ${b}, ${c}, ${d}. The depth grows by 1 with each call, and on returning to another branch d uses the value of the caller. So ${c} is at depth 2 like ${b}, and ${d} starts again at 1.`,
        },
        task: {
          type: "trace",
          code: `const graph: number[][] = [[], [], [], [], []];
graph[0] = [${a}, ${d}];
graph[${a}] = [${b}, ${c}];
const depth = [-1, -1, -1, -1, -1];
let deepest = 0;
function visit(u: number, d: number): void {
  depth[u] = d;
  if (d > deepest) deepest = d;
  for (const v of graph[u]) {
    if (depth[v] === -1) visit(v, d + 1);
  }
}
visit(0, 0);
console.log(depth, deepest);`,
          checkpoints: [
            { line: 7, visit: 3, variables: ["u", "d", "depth"] },
            { line: 7, visit: 4, variables: ["u", "d", "depth"] },
            { line: 7, visit: 5, variables: ["u", "d", "depth"] },
          ],
        },
      }),
    ),
  },
];

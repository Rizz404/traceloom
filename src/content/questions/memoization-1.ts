import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "memoization-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

/** The inputs that split stores, in the order it stores them. */
const stored = (n: number): number[] => {
  const order: number[] = [];
  const go = (k: number) => {
    if (k < 2 || order.includes(k)) return;
    go(Math.floor(k / 2));
    go(Math.floor(k / 3));
    order.push(k);
  };
  go(n);
  return order;
};
const chainSum = (n: number): number => (n === 1 ? 1 : n + chainSum(n % 2 === 0 ? n / 2 : n - 1));
const chainLength = (n: number): number => (n === 1 ? 0 : 1 + chainLength(n % 2 === 0 ? n / 2 : n - 1));

export const memoization1: Question[] = [
  {
    ...base,
    id: "memoization-1-compute-once",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "compute hanya dicetak saat hasil n belum ada di memo, yaitu untuk 4, 3, dan 2. Pencetakan terjadi sebelum panggilan rekursif, jadi urutannya 4, 3, 2. Panggilan fib(4) kedua langsung mengambil hasil tersimpan.",
      en: "compute is printed only when the result for n is not in memo yet, which is for 4, 3 and 2. The log runs before the recursive calls, so the order is 4, 3, 2. The second fib(4) takes the stored result right away.",
    },
    task: {
      type: "output",
      code: `const memo = new Map<number, number>();
function fib(n: number): number {
  if (n < 2) return n;
  const saved = memo.get(n);
  if (saved !== undefined) return saved;
  console.log("compute", n);
  const value = fib(n - 1) + fib(n - 2);
  memo.set(n, value);
  return value;
}
console.log(fib(4));
console.log(fib(4));`,
    },
  },
  {
    ...base,
    id: "memoization-1-zero-result",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `let work = 0;
const memo = new Map<number, number>();
function parity(n: number): number {
  const saved = memo.get(n);
  if (saved) return saved;
  work++;
  const value = n % 2;
  memo.set(n, value);
  return value;
}
parity(4);
parity(4);
parity(5);
parity(5);
console.log(work);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "Hasil parity(4) adalah 0, dan 0 dianggap false oleh if (saved). Jadi 4 dihitung dua kali, sedangkan 5 dihitung sekali. Periksa dengan saved !== undefined.",
      en: "The result of parity(4) is 0, and if (saved) treats 0 as false. So 4 is computed twice while 5 is computed once. Check with saved !== undefined.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "memoization-1-tiles",
    prompt: {
      id: "Sebuah baris sepanjang n diisi penuh dengan ubin sepanjang 1 atau 3. waysToFill(n) harus mengembalikan banyaknya susunan berbeda (urutan penting), dengan 0 ≤ n ≤ 60. Untuk n = 0 hasilnya 1. Waktunya harus O(n). Kode ini benar tetapi terlalu lambat untuk n besar.",
      en: "A row of length n is filled completely with tiles of length 1 or 3. waysToFill(n) must return the number of different arrangements (order matters), with 0 ≤ n ≤ 60. For n = 0 the result is 1. It must run in O(n). This code is correct but too slow for large n.",
    },
    starter: `function waysToFill(n: number): number {
  if (n < 0) return 0;
  if (n === 0) return 1;
  return waysToFill(n - 1) + waysToFill(n - 3);
}`,
    solution: `function waysToFill(n: number): number {
  const memo = new Map<number, number>();
  function go(left: number): number {
    if (left < 0) return 0;
    if (left === 0) return 1;
    const saved = memo.get(left);
    if (saved !== undefined) return saved;
    const value = go(left - 1) + go(left - 3);
    memo.set(left, value);
    return value;
  }
  return go(n);
}`,
    explanation: {
      id: "Ubin pertama panjangnya 1 atau 3, lalu sisanya adalah soal yang sama dengan panjang lebih kecil. Panjang sisa yang sama muncul berkali-kali, jadi simpan hasilnya. Setiap panjang dihitung sekali saja.",
      en: "The first tile has length 1 or 3, and the rest is the same problem with a shorter length. The same remaining length shows up many times, so store its result. Each length is then computed only once.",
    },
    task: {
      type: "code",
      tests: [
        { call: "waysToFill(3)", expected: "2" },
        { call: "waysToFill(5)", expected: "4" },
        { call: "waysToFill(0)", expected: "1", hidden: true },
        { call: "waysToFill(2)", expected: "1", hidden: true },
        { call: "waysToFill(60) > 1000000000", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "memoization-1-hits",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Hasil disimpan dari n terkecil ke terbesar: 2, 3, 4, 5. go(2) diminta lagi oleh go(4), dan go(3) oleh go(5), sehingga hits naik saat itu. Kasus dasar tidak dihitung sebagai hit.",
      en: "Results are stored from the smallest n upward: 2, 3, 4, 5. go(2) is asked again by go(4) and go(3) by go(5), and that is when hits goes up. Base cases do not count as hits.",
    },
    task: {
      type: "trace",
      code: `const memo = new Map<number, number>();
let hits = 0;
function go(n: number): number {
  if (n <= 1) return 1;
  const saved = memo.get(n);
  if (saved !== undefined) {
    hits++;
    return saved;
  }
  const value = go(n - 1) + go(n - 2);
  memo.set(n, value);
  return value;
}
const result = go(5);`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["n", "value", "hits"] },
        { line: 11, visit: 3, variables: ["n", "value", "hits"] },
        { line: 11, visit: 4, variables: ["n", "value", "hits"] },
      ],
    },
  },
  {
    ...base,
    id: "memoization-1-call-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "go(k - 1) lebih dulu menghitung semua nilai kecil, sehingga go(k - 2) langsung berhenti setelah satu log. Setiap tambahan 1 pada n menambah dua panggilan. Totalnya 2n - 1, linear, bukan eksponensial.",
      en: "go(k - 1) runs first and computes all the smaller values, so go(k - 2) stops after one log. Each extra 1 in n adds two calls. The total is 2n - 1, linear and not exponential.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const done = new Set<number>();
  function go(k: number): void {
    console.log(k);
    if (k <= 1 || done.has(k)) return;
    go(k - 1);
    go(k - 2);
    done.add(k);
  }
  go(n);
}`,
      call: "work(n)",
      n: 7,
      formula: "2n - 1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "memoization-1-reach",
    prompt: {
      id: "canReach(target, sizes) harus mengembalikan true jika target bisa dibentuk dengan menjumlahkan angka dari sizes, dan setiap angka boleh dipakai berkali-kali. 0 ≤ target ≤ 300, semua angka di sizes bulat positif, dan sizes boleh kosong. target 0 selalu bisa. Kode ini benar tetapi terlalu lambat: tiap nilai sisa harus dihitung paling banyak sekali.",
      en: "canReach(target, sizes) must return true when target can be made by adding numbers from sizes, and each number may be used many times. 0 ≤ target ≤ 300, all numbers in sizes are positive integers, and sizes may be empty. A target of 0 is always possible. This code is correct but too slow: each remaining value must be computed at most once.",
    },
    starter: `function canReach(target: number, sizes: number[]): boolean {
  if (target === 0) return true;
  for (const size of sizes) {
    if (size <= target && canReach(target - size, sizes)) return true;
  }
  return false;
}`,
    solution: `function canReach(target: number, sizes: number[]): boolean {
  const memo = new Map<number, boolean>();
  function go(left: number): boolean {
    if (left === 0) return true;
    const saved = memo.get(left);
    if (saved !== undefined) return saved;
    let found = false;
    for (const size of sizes) {
      if (size <= left && go(left - size)) {
        found = true;
        break;
      }
    }
    memo.set(left, found);
    return found;
  }
  return go(target);
}`,
    explanation: {
      id: "Jawaban hanya bergantung pada sisa nilai, jadi sisa itulah kunci memo. Hasil false juga harus disimpan, karena cabang yang gagal adalah yang paling sering diulang.",
      en: "The answer depends only on the remaining value, so that value is the memo key. A false result must be stored too, because failing branches are the ones repeated most.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canReach(7, [3, 4])", expected: "true" },
        { call: "canReach(5, [3, 4])", expected: "false" },
        { call: "canReach(0, [5])", expected: "true", hidden: true },
        { call: "canReach(4, [])", expected: "false", hidden: true },
        { call: "canReach(200, [6, 9, 3])", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "memoization-1-halving",
    prompt: predict,
    ...varying(
      20,
      (int) => int(12, 40),
      (n) => {
        const order = stored(n);
        return {
          explanation: {
            id: `Sebuah baris baru dicetak setelah hasilnya disimpan, jadi input dicetak setelah input yang dibutuhkannya: ${order.join(", ")}. ${Math.floor(n / 6)} dibutuhkan oleh ${Math.floor(n / 2)} dan oleh ${Math.floor(n / 3)}, tetapi dihitung sekali. Hanya ${order.length} input yang disimpan, bukan semua angka dari 2 sampai ${n}.`,
            en: `A line is printed only after its result is stored, so an input appears after the inputs it needs: ${order.join(", ")}. ${Math.floor(n / 6)} is needed by ${Math.floor(n / 2)} and by ${Math.floor(n / 3)}, but it is computed once. Only ${order.length} inputs are stored, not every number from 2 to ${n}.`,
          },
          task: {
            type: "output",
            code: `const memo = new Map<number, number>();
function split(n: number): number {
  if (n < 2) return 1;
  const saved = memo.get(n);
  if (saved !== undefined) return saved;
  const value = split(Math.floor(n / 2)) + split(Math.floor(n / 3));
  memo.set(n, value);
  console.log(n, value);
  return value;
}
split(${n});
console.log("stored", memo.size);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "memoization-1-local-memo",
    prompt: {
      id: "work menghitung berapa kali fib benar-benar melakukan penjumlahan. Jawab dua hal tentang program ini.",
      en: "work counts how many times fib really does the addition. Answer two things about this program.",
    },
    code: `let work = 0;
function fib(n: number): number {
  const memo = new Map<number, number>();
  if (n < 2) return n;
  const saved = memo.get(n);
  if (saved !== undefined) return saved;
  work++;
  const value = fib(n - 1) + fib(n - 2);
  memo.set(n, value);
  return value;
}
fib(5);
console.log(work);`,
    choices: [
      { prompt: { id: "Output program ini", en: "Output of this program" }, options: options("4", "5", "7") },
      {
        prompt: {
          id: "Output jika baris const memo dipindahkan ke luar fib",
          en: "Output if the const memo line moves outside fib",
        },
        options: options("4", "7", "2"),
      },
    ],
    explanation: {
      id: "Map yang dibuat di dalam fib selalu baru dan kosong, jadi tidak ada hasil yang dipakai ulang. Penjumlahan terjadi 7 kali, sama seperti tanpa memo. Dengan satu Map di luar, n = 5, 4, 3, dan 2 masing-masing dihitung sekali, yaitu 4 kali.",
      en: "A Map created inside fib is always new and empty, so no result is reused. The addition happens 7 times, the same as without a memo. With one Map outside, n = 5, 4, 3 and 2 are each computed once, so 4 times.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "memoization-1-shared-chain",
    prompt: {
      id: "Tiga panggilan di level atas memakai memo yang sama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Three top level calls use the same memo. Fill in the variables right after the given line has run.",
    },
    ...varying(
      11,
      (int) => int(5, 40),
      (k) => {
        const first = chainSum(2 * k);
        return {
          explanation: {
            id: `go(${2 * k}) belum punya catatan, jadi seluruh rantainya dihitung: hasilnya ${first} dengan ${chainLength(2 * k)} hitungan. go(${2 * k + 1}) hanya menghitung dirinya sendiri, karena ${2 * k} sudah tersimpan: ${2 * k + 1} + ${first}. go(${4 * k + 2}) juga hanya satu hitungan baru, karena ${2 * k + 1} sudah tersimpan.`,
            en: `go(${2 * k}) has no notes yet, so its whole chain is computed: the result is ${first} with ${chainLength(2 * k)} computations. go(${2 * k + 1}) computes only itself, because ${2 * k} is stored: ${2 * k + 1} + ${first}. go(${4 * k + 2}) is also just one new computation, because ${2 * k + 1} is stored.`,
          },
          task: {
            type: "trace",
            code: `const memo = new Map<number, number>();
let computed = 0;
function go(n: number): number {
  if (n === 1) return 1;
  const saved = memo.get(n);
  if (saved !== undefined) return saved;
  computed++;
  const value = n + go(n % 2 === 0 ? n / 2 : n - 1);
  memo.set(n, value);
  return value;
}
const first = go(${2 * k});
console.log(first);
const second = go(${2 * k + 1});
console.log(second);
const third = go(${4 * k + 2});
console.log(third);`,
            checkpoints: [
              { line: 13, visit: 1, variables: ["first", "computed"] },
              { line: 15, visit: 1, variables: ["second", "computed"] },
              { line: 17, visit: 1, variables: ["third", "computed"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "memoization-1-missing-key-part",
    prompt: {
      id: "best mengembalikan bayaran terbesar mulai hari day. Kamu hanya boleh bekerja jika rested true, yaitu kemarin libur. Program ini salah karena key memo-nya.",
      en: "best returns the largest pay from day on. You may work only when rested is true, which means you took yesterday off. This program is wrong because of its memo key.",
    },
    code: `const pay = [4, 9, 3, 8];
const memo = new Map<string, number>();
function best(day: number, rested: boolean): number {
  if (day === pay.length) return 0;
  const key = String(day);
  const saved = memo.get(key);
  if (saved !== undefined) return saved;
  let value = best(day + 1, true);
  if (rested) value = Math.max(value, pay[day] + best(day + 1, false));
  memo.set(key, value);
  return value;
}
console.log(best(0, true));`,
    choices: [
      {
        prompt: { id: "Key mana yang benar?", en: "Which key is right?" },
        options: options("String(pay[day])", 'day + "," + pay[day]', 'day + "," + rested', "String(rested)"),
      },
      {
        prompt: { id: "Kenapa array pay tidak perlu ada di key?", en: "Why does the array pay not have to be in the key?" },
        options: [
          { id: "pay tidak pernah berubah selama pemanggilan", en: "pay never changes during the calls" },
          { id: "Array tidak pernah memengaruhi hasil function", en: "An array never affects the result of a function" },
          { id: "Map sudah mengingat isi pay sendiri", en: "The Map already remembers what is in pay" },
        ],
      },
    ],
    explanation: {
      id: "Hasil bergantung pada day dan rested, jadi keduanya harus ada di key. Dengan key day saja, panggilan dengan rested false mengambil jawaban milik rested true, dan program mencetak 24, bukan 17. pay[day] tidak membantu, karena ditentukan oleh day. pay sama di semua panggilan.",
      en: "The result depends on day and rested, so both must be in the key. With only day, a call with rested false takes the answer that belongs to rested true, and the program prints 24 instead of 17. pay[day] does not help, because day already decides it. pay is the same in every call.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "memoization-1-stale-note",
    prompt: predict,
    ...varying(
      [3, 7, 3, 2],
      (int) => [int(2, 5), int(6, 9), int(2, 4), int(1, 2)],
      ([a, b, m, k]) => ({
        explanation: {
          id: `Baris output pertama adalah ${m} × ${a} = ${a * m}. step lalu menjadi ${b}, tetapi total(${m}) mengambil catatan lama, jadi tetap ${a * m}. total(${m + k}) menghitung hanya bagian di atas ${m} dengan step baru: ${a * m} + ${k} × ${b} = ${a * m + b * k}. Hasil function ini bergantung pada step, bukan hanya pada n.`,
          en: `The first output line is ${m} × ${a} = ${a * m}. step then becomes ${b}, but total(${m}) takes the old note, so it is still ${a * m}. total(${m + k}) computes only the part above ${m} with the new step: ${a * m} + ${k} × ${b} = ${a * m + b * k}. The result of this function depends on step, not only on n.`,
        },
        task: {
          type: "output",
          code: `let step = ${a};
const memo = new Map<number, number>();
function total(n: number): number {
  if (n === 0) return 0;
  const saved = memo.get(n);
  if (saved !== undefined) return saved;
  const value = total(n - 1) + step;
  memo.set(n, value);
  return value;
}
console.log(total(${m}));
step = ${b};
console.log(total(${m}));
console.log(total(${m + k}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "memoization-1-two-keys-cost",
    prompt: {
      id: "work(n) menjalankan go pada n baris dan beberapa kolom. Hitung hanya pemanggilan console.log(), yaitu satu per pemanggilan go. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya terhadap n?",
      en: "work(n) runs go on n rows and a few columns. Count only the console.log() calls, one per call of go. How many are there for the n in the call, what is the formula, and how does it grow with n?",
    },
    ...varying(
      [3, 7],
      (int) => [int(2, 5), int(5, 12)],
      ([m, n]) => ({
        explanation: {
          id: `Jumlah kolom selalu ${m}, jadi pasangan (r, c) yang dihitung hanya ${m} × n. Setiap pasangan memanggil go dua kali, ditambah satu panggilan pertama: ${2 * m}n + 1. Dua parameter tidak otomatis berarti kuadratik, karena hanya satu yang tumbuh bersama n.`,
          en: `The number of columns is always ${m}, so only ${m} × n pairs (r, c) are computed. Each pair calls go twice, plus one first call: ${2 * m}n + 1. Two parameters do not automatically mean quadratic, because only one of them grows with n.`,
        },
        task: {
          type: "complexity",
          code: `function work(n: number): void {
  const memo = new Map<string, number>();
  function go(r: number, c: number): number {
    console.log(r, c);
    if (r === 0 || c === 0) return 1;
    const key = r + "," + c;
    const saved = memo.get(key);
    if (saved !== undefined) return saved;
    const value = go(r - 1, c) + go(r, c - 1);
    memo.set(key, value);
    return value;
  }
  go(n, ${m});
}`,
          call: "work(n)",
          n,
          formula: `${2 * m}*n+1`,
          growth: "linear",
        },
      }),
    ),
  },
  {
    ...base,
    id: "memoization-1-loop-per-input",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for the n in the call, what is the formula, and how does it grow?",
    },
    ...varying(
      10,
      (int) => int(6, 26),
      (n) => ({
        explanation: {
          id: `Setiap k dari 1 sampai ${n} dihitung sekali, tetapi satu hitungan menjalankan loop sebanyak k putaran. Jumlahnya 1 + 2 + ... + n = n(n + 1) / 2, yaitu ${(n * (n + 1)) / 2}. Memo tidak membuat semuanya O(n): kalikan banyaknya input dengan pekerjaan per input.`,
          en: `Every k from 1 to ${n} is computed once, but one computation runs a loop of k rounds. The total is 1 + 2 + ... + n = n(n + 1) / 2, which is ${(n * (n + 1)) / 2}. A memo does not make everything O(n): multiply the number of inputs by the work per input.`,
        },
        task: {
          type: "complexity",
          code: `function work(n: number): void {
  const memo = new Map<number, number>();
  function go(k: number): number {
    const saved = memo.get(k);
    if (saved !== undefined) return saved;
    let total = 1;
    for (let j = 0; j < k; j++) {
      console.log(k, j);
      total += go(j);
    }
    memo.set(k, total);
    return total;
  }
  go(n);
}`,
          call: "work(n)",
          n,
          formula: "n*(n+1)/2",
          growth: "quadratic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "memoization-1-count-routes",
    prompt: {
      id: "graph[u] berisi node yang bisa dicapai langsung dari node u. Edge selalu dari nomor kecil ke nomor besar, jadi tidak ada cycle. Ada 1 sampai 41 node, dan goal adalah salah satunya. Tulis countPaths(graph, goal) yang mengembalikan banyaknya jalur berbeda dari node 0 ke goal. Jika goal adalah 0, hasilnya 1. Jika goal tidak bisa dicapai, hasilnya 0. Hasilnya selalu kurang dari 1000000000. Setiap node harus dihitung paling banyak sekali.",
      en: "graph[u] holds the nodes you can reach directly from node u. Edges always go from a smaller number to a larger one, so there is no cycle. There are 1 to 41 nodes, and goal is one of them. Write countPaths(graph, goal), which returns the number of different paths from node 0 to goal. If goal is 0, the result is 1. If goal cannot be reached, the result is 0. The result is always below 1000000000. Every node must be computed at most once.",
    },
    starter: `function countPaths(graph: number[][], goal: number): number {

}`,
    solution: `function countPaths(graph: number[][], goal: number): number {
  const memo = new Map<number, number>();
  function go(u: number): number {
    if (u === goal) return 1;
    const saved = memo.get(u);
    if (saved !== undefined) return saved;
    let total = 0;
    for (const v of graph[u]) total += go(v);
    memo.set(u, total);
    return total;
  }
  return go(0);
}`,
    explanation: {
      id: "Banyaknya jalur dari u ke goal adalah jumlah jalur dari setiap node tujuan u. Hasil itu hanya bergantung pada u, jadi u menjadi key. Jangan pakai seen seperti DFS biasa: node yang dicapai lagi tetap menyumbang semua jalurnya. Node buntu punya 0 jalur, dan 0 juga harus disimpan, jadi jangan pakai if (saved).",
      en: "The number of paths from u to goal is the sum over every node u leads to. That result depends only on u, so u is the key. Do not use seen as in a plain DFS: a node reached again still adds all its paths. A dead end has 0 paths, and 0 must be stored too, so do not use if (saved).",
    },
    task: {
      type: "code",
      tests: [
        { call: "countPaths([[1, 2], [3], [3], []], 3)", expected: "2" },
        { call: "countPaths([[1, 2, 3], [2, 3], [3], []], 3)", expected: "4" },
        { call: "countPaths([[]], 0)", expected: "1", hidden: true },
        { call: "countPaths([[1], [], [3], []], 3)", expected: "0", hidden: true },
        { call: "countPaths([[1, 2], [2, 3], [3], []], 2)", expected: "2", hidden: true },
        { call: "countPaths(Array.from({ length: 40 }, (_, i) => [i + 1, i + 2].filter((v) => v < 40)), 39)", expected: "102334155", hidden: true },
        {
          call: "countPaths(Array.from({ length: 41 }, (_, i) => (i === 0 ? [1, 2, 40] : i === 40 ? [] : [i + 1, i + 2].filter((v) => v < 40))), 40)",
          expected: "1",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "memoization-1-shared-memo-bug",
    prompt: {
      id: "fewestCoins(amount, coins) harus mengembalikan banyaknya koin paling sedikit untuk membentuk amount, atau -1 jika tidak bisa. Setiap koin boleh dipakai berkali-kali. 0 ≤ amount ≤ 300, coins berisi paling banyak 5 angka bulat positif, dan boleh kosong. amount 0 butuh 0 koin. Dalam satu pemanggilan, tiap sisa nilai dihitung paling banyak sekali. Kode ini salah jika dipanggil lebih dari sekali. Perbaiki.",
      en: "fewestCoins(amount, coins) must return the smallest number of coins that make amount, or -1 if that is impossible. Each coin may be used many times. 0 ≤ amount ≤ 300, coins holds at most 5 positive integers and may be empty. An amount of 0 needs 0 coins. Within one call, each remaining value is computed at most once. This code is wrong when it is called more than once. Fix it.",
    },
    starter: `const memo = new Map<number, number>();

function fewestCoins(amount: number, coins: number[]): number {
  if (amount === 0) return 0;
  const saved = memo.get(amount);
  if (saved !== undefined) return saved;
  let best = -1;
  for (const coin of coins) {
    if (coin > amount) continue;
    const rest = fewestCoins(amount - coin, coins);
    if (rest !== -1 && (best === -1 || rest + 1 < best)) best = rest + 1;
  }
  memo.set(amount, best);
  return best;
}`,
    solution: `function fewestCoins(amount: number, coins: number[]): number {
  const memo = new Map<number, number>();
  function go(left: number): number {
    if (left === 0) return 0;
    const saved = memo.get(left);
    if (saved !== undefined) return saved;
    let best = -1;
    for (const coin of coins) {
      if (coin > left) continue;
      const rest = go(left - coin);
      if (rest !== -1 && (best === -1 || rest + 1 < best)) best = rest + 1;
    }
    memo.set(left, best);
    return best;
  }
  return go(amount);
}`,
    explanation: {
      id: "Hasil bergantung pada sisa nilai dan pada coins. Memo di luar function hanya memakai sisa nilai sebagai key, sehingga pemanggilan dengan coins lain membaca catatan lama. Buat memo baru di setiap pemanggilan fewestCoins, lalu pakai function di dalamnya untuk rekursi.",
      en: "The result depends on the remaining value and on coins. The memo outside the function uses only the remaining value as the key, so a call with other coins reads old notes. Create a new memo on every call of fewestCoins and let an inner function do the recursion.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestCoins(6, [4, 3, 1])", expected: "2" },
        { call: "[fewestCoins(6, [1]), fewestCoins(6, [3])]", expected: "[6, 2]" },
        { call: "fewestCoins(7, [5, 3])", expected: "-1", hidden: true },
        { call: "[fewestCoins(0, []), fewestCoins(4, [])]", expected: "[0, -1]", hidden: true },
        { call: "[fewestCoins(10, [1, 5]), fewestCoins(10, [1, 2])]", expected: "[2, 5]", hidden: true },
        { call: "fewestCoins(300, [1, 2])", expected: "150", hidden: true },
      ],
    },
  },
];

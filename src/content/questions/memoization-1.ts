import type { Question } from "../types";

const base = { version: 1, level: "memoization-1" };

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
];

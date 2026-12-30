import type { Question } from "../types";

const base = { version: 1, level: "prefix-sum-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const prefixSum1: Question[] = [
  {
    ...base,
    id: "prefix-sum-1-build",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "prefix dimulai dengan 0, lalu setiap putaran menambahkan total elemen sampai index i. Jadi panjang prefix selalu satu lebih banyak dari elemen yang sudah diproses. Angka negatif membuat totalnya turun.",
      en: "prefix starts with 0, and each turn appends the total of the elements up to index i. So prefix is always one longer than the number of elements processed. A negative number makes the total go down.",
    },
    task: {
      type: "trace",
      code: `const nums = [5, -2, 4, 1];
const prefix = [0];
for (let i = 0; i < nums.length; i++) {
  prefix.push(prefix[i] + nums[i]);
}`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["prefix"] },
        { line: 4, visit: 2, variables: ["prefix"] },
        { line: 4, visit: 4, variables: ["prefix"] },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-1-formula",
    prompt: {
      id: "prefix[0] = 0 dan prefix[i + 1] = prefix[i] + nums[i]. Rumus mana yang memberi jumlah nums dari index l sampai r, keduanya termasuk (0 <= l <= r < nums.length)?",
      en: "prefix[0] = 0 and prefix[i + 1] = prefix[i] + nums[i]. Which formula gives the sum of nums from index l to r, both included (0 <= l <= r < nums.length)?",
    },
    choices: [
      {
        prompt: { id: "Rumus", en: "Formula" },
        options: [
          { id: "prefix[r] - prefix[l]", en: "prefix[r] - prefix[l]" },
          { id: "prefix[r + 1] - prefix[l]", en: "prefix[r + 1] - prefix[l]" },
          { id: "prefix[r] - prefix[l - 1]", en: "prefix[r] - prefix[l - 1]" },
          { id: "prefix[r + 1] - prefix[l + 1]", en: "prefix[r + 1] - prefix[l + 1]" },
        ],
      },
    ],
    explanation: {
      id: "prefix[r + 1] adalah jumlah index 0 sampai r, dan prefix[l] adalah jumlah semua elemen sebelum l. Selisihnya tepat index l sampai r. prefix[r] - prefix[l] melewatkan nums[r].",
      en: "prefix[r + 1] is the sum of indices 0 to r, and prefix[l] is the sum of everything before l. The difference is exactly indices l to r. prefix[r] - prefix[l] leaves out nums[r].",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "prefix-sum-1-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Loop pertama membangun prefix dengan n log, lalu loop kedua menjawab n pertanyaan dengan satu log masing-masing. Totalnya 2n, linear. Tanpa prefix, menjawab setiap pertanyaan dengan loop akan menambah kerja sampai kuadratik.",
      en: "The first loop builds prefix with n logs, and the second answers n queries with one log each. The total is 2n, linear. Without prefix, answering each query with a loop would push the work to quadratic.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const prefix = [0];
  for (let i = 0; i < n; i++) {
    prefix.push(prefix[i] + i);
    console.log("build", i);
  }
  for (let r = 0; r < n; r++) {
    console.log("query", prefix[r + 1] - prefix[0]);
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "2n",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "prefix-sum-1-balance",
    prompt: predict,
    explanation: {
      id: "left adalah jumlah sebelum index i, dan right adalah total dikurangi left dan nums[i]. Keduanya sama hanya di index 2, yaitu 4 dan 4. left baru ditambah setelah pemeriksaan.",
      en: "left is the sum before index i, and right is the total minus left and nums[i]. They are equal only at index 2, where both are 4. left is increased only after the check.",
    },
    task: {
      type: "output",
      code: `const nums = [1, 3, 5, 2, 2];
let total = 0;
for (const x of nums) total += x;
let left = 0;
for (let i = 0; i < nums.length; i++) {
  const right = total - left - nums[i];
  if (left === right) console.log("balance", i, left);
  left += nums[i];
}
console.log(left);`,
    },
  },
  {
    ...base,
    id: "prefix-sum-1-range-sums",
    prompt: {
      id: "Tulis rangeSums(nums, queries). Setiap query adalah [l, r] dengan 0 <= l <= r < nums.length, dan hasilnya adalah jumlah nums dari l sampai r, keduanya termasuk. Kembalikan array hasil sesuai urutan query. Solusimu harus O(n + q), dengan q banyaknya query. Menjumlahkan ulang setiap query akan melewati batas operasi pada input besar.",
      en: "Write rangeSums(nums, queries). Each query is [l, r] with 0 <= l <= r < nums.length, and its result is the sum of nums from l to r, both included. Return the results in query order. Your solution must be O(n + q), where q is the number of queries. Adding up every query again will exceed the operation limit on large input.",
    },
    starter: `function rangeSums(nums: number[], queries: number[][]): number[] {
  return [];
}`,
    solution: `function rangeSums(nums: number[], queries: number[][]): number[] {
  const prefix = [0];
  for (let i = 0; i < nums.length; i++) prefix.push(prefix[i] + nums[i]);
  const result: number[] = [];
  for (const query of queries) result.push(prefix[query[1] + 1] - prefix[query[0]]);
  return result;
}`,
    explanation: {
      id: "Bangun prefix sekali, lalu setiap query hanya satu pengurangan. Pakai prefix[r + 1] supaya nums[r] ikut terhitung.",
      en: "Build prefix once, then each query is a single subtraction. Use prefix[r + 1] so that nums[r] is included.",
    },
    task: {
      type: "code",
      tests: [
        { call: "rangeSums([2, 4, 6], [[0, 1], [1, 2]])", expected: "[6, 10]" },
        { call: "rangeSums([5, 1], [[0, 1]])", expected: "[6]" },
        { call: "[rangeSums([], []), rangeSums([7], [[0, 0]])]", expected: "[[], [7]]", hidden: true },
        { call: "rangeSums([-3, 3, -3], [[0, 2], [1, 1], [1, 1]])", expected: "[-3, 3, 3]", hidden: true },
        {
          call: "rangeSums(Array.from({ length: 5000 }, () => 1), Array.from({ length: 5000 }, () => [0, 4999])).at(-1)",
          expected: "5000",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-1-first-negative",
    prompt: {
      id: "Sebuah saldo mulai dari start, lalu setiap elemen changes ditambahkan berurutan. Tulis firstNegative(start, changes) yang mengembalikan index perubahan pertama yang membuat saldo di bawah 0. Saldo tepat 0 tidak dihitung. Kalau tidak pernah, kembalikan -1. start >= 0.",
      en: "A balance begins at start, then each element of changes is added in order. Write firstNegative(start, changes), which returns the index of the first change that makes the balance drop below 0. A balance of exactly 0 does not count. Return -1 when it never happens. start >= 0.",
    },
    starter: `function firstNegative(start: number, changes: number[]): number {
  return -1;
}`,
    solution: `function firstNegative(start: number, changes: number[]): number {
  let balance = start;
  for (let i = 0; i < changes.length; i++) {
    balance += changes[i];
    if (balance < 0) return i;
  }
  return -1;
}`,
    explanation: {
      id: "Saldo adalah running total yang dimulai dari start. Cukup satu variabel, karena kita tidak perlu membaca total lama. Periksa setelah menambahkan, dan pakai < 0, bukan <= 0.",
      en: "The balance is a running total that starts at start. One variable is enough because old totals are never read again. Check after adding, and use < 0, not <= 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "firstNegative(5, [-2, -4, 10])", expected: "1" },
        { call: "firstNegative(1, [2, 3])", expected: "-1" },
        { call: "[firstNegative(0, []), firstNegative(3, [-3])]", expected: "[-1, -1]", hidden: true },
        { call: "firstNegative(0, [-1])", expected: "0", hidden: true },
        { call: "firstNegative(2, [-2, 5, -5, -1])", expected: "3", hidden: true },
      ],
    },
  },
];

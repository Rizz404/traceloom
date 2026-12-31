import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "prefix-sum-1-stale",
    prompt: predict,
    ...varying(
      [4, 2, 7, 5],
      (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c, extra]) => ({
        explanation: {
          id: `prefix dibuat sebelum nums[1] diubah, jadi output pertama tetap total lama ${a + b + c}. Membaca nums langsung memberi ${a + b + c + extra}. prefix tidak ikut berubah sendiri.`,
          en: `prefix was built before nums[1] changed, so the first output line is still the old total ${a + b + c}. Reading nums directly gives ${a + b + c + extra}. prefix does not update by itself.`,
        },
        task: {
          type: "output",
          code: `const nums = [${a}, ${b}, ${c}];
const prefix = [0];
for (let i = 0; i < nums.length; i++) {
  prefix.push(prefix[i] + nums[i]);
}
nums[1] += ${extra};
console.log(prefix[3] - prefix[0]);
console.log(nums[0] + nums[1] + nums[2]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "prefix-sum-1-recover",
    prompt: {
      id: "Array aslinya tidak terlihat, hanya prefix-nya. Tulis semua output program, satu baris per console.log().",
      en: "The original array is hidden, only its prefix is shown. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [6, 4, 3, 8],
      (int) => {
        // a > down keeps prefix[2] above 0, so reading prefix[3] alone never gives index 2 by accident.
        const down = int(1, 6);
        return [down + int(1, 4), down, int(1, 9), int(1, 9)];
      },
      ([a, down, c, d]) => ({
        explanation: {
          id: `Elemen di index i adalah prefix[i + 1] - prefix[i]. Index 1 memberi ${-down}, karena total turun. Index 2 memberi ${c}. Baris output terakhir adalah jumlah index 2 sampai 3, yaitu ${c + d}.`,
          en: `The element at index i is prefix[i + 1] - prefix[i]. Index 1 gives ${-down}, because the total goes down. Index 2 gives ${c}. The last output line is the sum of indices 2 to 3, which is ${c + d}.`,
        },
        task: {
          type: "output",
          code: `const prefix = [0, ${a}, ${a - down}, ${a - down + c}, ${a - down + c + d}];
console.log(prefix[2] - prefix[1]);
console.log(prefix[3] - prefix[2]);
console.log(prefix[4] - prefix[2]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "prefix-sum-1-suffix",
    prompt: predict,
    ...varying(
      [2, 7, 4],
      (int) => [int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Ini kebalikan prefix: suffix[i] adalah jumlah dari index i sampai akhir, dan diisi dari kanan. Jadi suffix[0] = ${a + b + c} (semuanya), suffix[1] = ${b + c}, dan suffix[2] = ${c}. Kesalahan umum adalah membacanya seperti prefix, dari kiri.`,
          en: `This is the mirror of a prefix: suffix[i] is the sum from index i to the end, and it is filled from the right. So suffix[0] = ${a + b + c} (everything), suffix[1] = ${b + c} and suffix[2] = ${c}. The common mistake is to read it from the left like a prefix.`,
        },
        task: {
          type: "output",
          code: `const nums = [${a}, ${b}, ${c}];
const suffix = [0, 0, 0, 0];
for (let i = nums.length - 1; i >= 0; i--) {
  suffix[i] = suffix[i + 1] + nums[i];
}
console.log(suffix[0]);
console.log(suffix[1]);
console.log(suffix[2]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "prefix-sum-1-best-stretch",
    prompt: {
      id: "Program ini mencari jumlah terbesar dari elemen yang berurutan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program looks for the largest sum of consecutive elements. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 3, 4, 5, 6],
      (int) => [int(1, 4), int(1, 4), int(3, 9), int(3, 9), int(1, 9)],
      ([a, more, c, d, e]) => ({
        explanation: {
          id: `Jumlah sebuah potongan adalah total sekarang dikurangi total lama, jadi yang terbaik mengurangi total terkecil. Sampai elemen keempat, total terkecil adalah ${-more}. Di elemen keempat best = ${c + d}, yaitu total ${c + d - more} dikurangi ${-more}. Elemen terakhir menurunkan total, tetapi best tidak ikut turun.`,
          en: `The sum of a stretch is the current total minus an earlier total, so the best one subtracts the smallest total. Up to the fourth element, the smallest total is ${-more}. At the fourth element best = ${c + d}, the total ${c + d - more} minus ${-more}. The last element lowers the total, but best does not go down.`,
        },
        task: {
          type: "trace",
          code: `const nums = [${a}, ${-(a + more)}, ${c}, ${d}, ${-e}];
let total = 0;
let lowest = 0;
let best = 0;
for (const x of nums) {
  total += x;
  best = Math.max(best, total - lowest);
  lowest = Math.min(lowest, total);
}`,
          checkpoints: [
            { line: 8, visit: 2, variables: ["total", "lowest", "best"] },
            { line: 8, visit: 4, variables: ["total", "lowest", "best"] },
            { line: 8, visit: 5, variables: ["total", "lowest", "best"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "prefix-sum-1-even-count",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    ...varying(
      [7, 4, 9, 12, 3],
      (int) => [int(0, 9) * 2 + 1, int(1, 10) * 2, int(1, 20), int(1, 20), int(1, 20)],
      (nums) => {
        const prefix = [0];
        for (const x of nums) prefix.push(prefix[prefix.length - 1] + (x % 2 === 0 ? 1 : 0));
        return {
          explanation: {
            id: `Yang dijumlahkan bukan nilai elemennya, tetapi 1 untuk angka genap dan 0 untuk ganjil. Jadi prefix[i] adalah banyaknya angka genap di i elemen pertama, dan hasil akhirnya [${prefix.join(", ")}]. Banyaknya genap di suatu rentang tetap satu pengurangan.`,
            en: `What is added is not the element itself but 1 for an even number and 0 for an odd one. So prefix[i] is how many even numbers are in the first i elements, and it ends as [${prefix.join(", ")}]. The even count of any range is still one subtraction.`,
          },
          task: {
            type: "trace",
            code: `const nums = [${nums.join(", ")}];
const prefix = [0];
for (let i = 0; i < nums.length; i++) {
  let add = 0;
  if (nums[i] % 2 === 0) add = 1;
  prefix.push(prefix[i] + add);
}`,
            checkpoints: [
              { line: 6, visit: 2, variables: ["prefix"] },
              { line: 6, visit: 3, variables: ["prefix"] },
              { line: 6, visit: 5, variables: ["prefix"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "prefix-sum-1-entry-meaning",
    prompt: {
      id: "nums punya 6 elemen, dan prefix dibuat dengan 0 di depan.",
      en: "nums has 6 elements, and prefix is built with a leading 0.",
    },
    choices: [
      {
        prompt: { id: "Panjang prefix", en: "Length of prefix" },
        options: [
          { id: "5", en: "5" },
          { id: "6", en: "6" },
          { id: "7", en: "7" },
        ],
      },
      {
        prompt: { id: "Isi prefix[3]", en: "What prefix[3] holds" },
        options: [
          { id: "Jumlah index 0 sampai 3", en: "The sum of indices 0 to 3" },
          { id: "Jumlah index 0 sampai 2", en: "The sum of indices 0 to 2" },
          { id: "Jumlah index 1 sampai 3", en: "The sum of indices 1 to 3" },
          { id: "nums[3] saja", en: "Only nums[3]" },
        ],
      },
    ],
    explanation: {
      id: "Ada satu entry untuk setiap elemen, ditambah 0 di depan, jadi panjangnya 7. prefix[3] adalah jumlah 3 elemen pertama, yaitu index 0, 1, dan 2.",
      en: "There is one entry per element plus the leading 0, so the length is 7. prefix[3] is the sum of the first 3 elements, which are indices 0, 1 and 2.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "prefix-sum-1-when",
    prompt: {
      id: "Pilih jawaban yang paling tepat.",
      en: "Pick the best answer.",
    },
    choices: [
      {
        prompt: { id: "Kapan array prefix paling berguna?", en: "When does a prefix array help the most?" },
        options: [
          { id: "Menjumlahkan seluruh array satu kali", en: "Adding up the whole array once" },
          { id: "Ribuan pertanyaan jumlah rentang, array tidak berubah", en: "Thousands of range sum questions, the array never changes" },
          { id: "Array diubah sebelum setiap pertanyaan", en: "The array changes before every question" },
        ],
      },
      {
        prompt: { id: "Kamu hanya mencetak saldo terbaru setelah tiap transaksi. Memori tambahan yang cukup?", en: "You only print the latest balance after each transaction. How much extra memory is enough?" },
        options: [
          { id: "O(1), satu variabel", en: "O(1), one variable" },
          { id: "O(n), array prefix", en: "O(n), a prefix array" },
          { id: "O(n²), semua rentang", en: "O(n²), every range" },
        ],
      },
    ],
    explanation: {
      id: "Prefix dibayar sekali lalu dipakai berkali-kali. Untuk satu jumlah, loop biasa sudah cukup, dan kalau array sering berubah prefix harus dibangun ulang. Total lama tidak pernah dibaca lagi saat hanya mencetak saldo, jadi satu variabel cukup.",
      en: "A prefix is paid for once and used many times. For a single sum a plain loop is enough, and if the array keeps changing the prefix must be rebuilt. Old totals are never read again when you only print the balance, so one variable is enough.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "prefix-sum-1-ways-to-split",
    prompt: {
      id: "nums dipotong menjadi bagian kiri dan kanan yang keduanya tidak kosong. Tulis waysToSplit(nums) yang mengembalikan banyaknya titik potong di mana jumlah kiri lebih besar atau sama dengan jumlah kanan. Kalau elemennya kurang dari 2, hasilnya 0. Angka boleh negatif.",
      en: "nums is cut into a left and a right part, both non-empty. Write waysToSplit(nums), which returns how many cut points give a left sum greater than or equal to the right sum. With fewer than 2 elements the result is 0. Numbers may be negative.",
    },
    starter: `function waysToSplit(nums: number[]): number {
  return 0;
}`,
    solution: `function waysToSplit(nums: number[]): number {
  let total = 0;
  for (const x of nums) total += x;
  let left = 0;
  let ways = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    left += nums[i];
    if (left >= total - left) ways++;
  }
  return ways;
}`,
    explanation: {
      id: "Hitung total sekali. Saat berjalan, jumlah kanan adalah total - left, tanpa menjumlahkan ulang. Loop berhenti sebelum elemen terakhir supaya bagian kanan tidak kosong.",
      en: "Compute the total once. While walking, the right sum is total - left, with no adding up again. The loop stops before the last element so the right part is never empty.",
    },
    task: {
      type: "code",
      tests: [
        { call: "waysToSplit([3, 1, 2])", expected: "2" },
        { call: "waysToSplit([1, 2, 9])", expected: "0" },
        { call: "[waysToSplit([]), waysToSplit([5])]", expected: "[0, 0]", hidden: true },
        { call: "waysToSplit([0, 0, 0])", expected: "2", hidden: true },
        { call: "waysToSplit([-2, 1, -3])", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-1-fix-highest",
    prompt: {
      id: "Pendaki mulai di ketinggian 0, dan tiap elemen gains adalah perubahan ketinggian. highestPoint(gains) harus mengembalikan ketinggian tertinggi yang pernah dicapai, termasuk titik awal. Kalau gains kosong, hasilnya 0. Kode ini salah. Perbaiki.",
      en: "A hiker starts at height 0, and each element of gains is a change in height. highestPoint(gains) must return the highest height ever reached, including the start. With empty gains the result is 0. This code is wrong. Fix it.",
    },
    starter: `function highestPoint(gains: number[]): number {
  let height = 0;
  let best = gains[0];
  for (const gain of gains) {
    height += gain;
    best = Math.max(best, height);
  }
  return best;
}`,
    solution: `function highestPoint(gains: number[]): number {
  let height = 0;
  let best = 0;
  for (const gain of gains) {
    height += gain;
    best = Math.max(best, height);
  }
  return best;
}`,
    explanation: {
      id: "Ketinggian adalah running total, dan 0 di depan juga salah satu entry-nya. Karena best mulai dari gains[0], titik awal terlewat saat semua total negatif, dan gains kosong tidak punya gains[0].",
      en: "The height is a running total, and the leading 0 is one of its entries. Because best starts at gains[0], the start is missed when every total is negative, and empty gains has no gains[0].",
    },
    task: {
      type: "code",
      tests: [
        { call: "highestPoint([-5, 1, 5, 0, -7])", expected: "1" },
        { call: "highestPoint([-4, -3, -2])", expected: "0" },
        { call: "highestPoint([])", expected: "0", hidden: true },
        { call: "highestPoint([2, 3])", expected: "5", hidden: true },
        { call: "highestPoint([-1])", expected: "0", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";

const base = { version: 1, level: "looping-3" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const looping3: Question[] = [
  {
    ...base,
    id: "looping-3-count-and-sum",
    prompt: predict,
    explanation: {
      id: "Yang lolos kondisi score >= 60 adalah 70, 90, dan 60. passed menghitung banyaknya, yaitu 3, sedangkan total menjumlahkan nilainya, yaitu 220. Nilai 60 ikut karena operatornya >=.",
      en: "70, 90 and 60 pass the condition score >= 60. passed counts them, which gives 3, while total adds their values, which gives 220. 60 is included because the operator is >=.",
    },
    task: {
      type: "output",
      code: `const scores = [70, 45, 90, 60];
let passed = 0;
let total = 0;
for (const score of scores) {
  if (score >= 60) {
    passed++;
    total += score;
  }
}
console.log("Passed", passed);
console.log("Total", total);`,
    },
  },
  {
    ...base,
    id: "looping-3-trace-max",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "max mulai dari -Infinity, jadi elemen pertama, -8, langsung menggantikannya. -3 lebih besar dari -8, sedangkan -10 dan -1 dibandingkan dengan -3. Untuk bilangan negatif, yang lebih dekat ke nol adalah yang lebih besar.",
      en: "max starts at -Infinity, so the first element, -8, replaces it at once. -3 is greater than -8, and then -10 and -1 are compared with -3. Among negative numbers, the one closer to zero is greater.",
    },
    task: {
      type: "trace",
      code: `const temps = [-8, -3, -10, -1];
let max = -Infinity;
let seen = 0;
for (let i = 0; i < temps.length; i++) {
  if (temps[i] > max) max = temps[i];
  seen++;
}
console.log(max, seen);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["i", "max"] },
        { line: 6, visit: 3, variables: ["i", "max"] },
        { line: 6, visit: 4, variables: ["max", "seen"] },
      ],
    },
  },
  {
    ...base,
    id: "looping-3-zero-start",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const values = [-7, -2, -9];
let max = 0;
for (const v of values) {
  if (v > max) max = v;
}
console.log(max);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "0", en: "0" },
          { id: "-2", en: "-2" },
          { id: "-9", en: "-9" },
          { id: "-Infinity", en: "-Infinity" },
        ],
      },
    ],
    explanation: {
      id: "Tidak ada bilangan negatif yang lebih besar dari 0, jadi max tidak pernah berubah. Hasilnya 0, angka yang bahkan tidak ada di array. Mulai dengan -Infinity agar hasilnya -2.",
      en: "No negative number is greater than 0, so max never changes. The result is 0, a number that is not even in the array. Start with -Infinity to get -2.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "looping-3-range",
    prompt: {
      id: "Lengkapi range(xs) agar mengembalikan selisih antara nilai terbesar dan terkecil di xs. Angkanya bisa negatif. Untuk array kosong, kembalikan 0.",
      en: "Complete range(xs) so it returns the difference between the largest and the smallest value in xs. The numbers can be negative. Return 0 for an empty array.",
    },
    starter: `function range(xs: number[]): number {

}`,
    solution: `function range(xs: number[]): number {
  if (xs.length === 0) return 0;
  let min = Infinity;
  let max = -Infinity;
  for (const x of xs) {
    if (x < min) min = x;
    if (x > max) max = x;
  }
  return max - min;
}`,
    explanation: {
      id: "Cari min dan max dalam satu loop, mulai dari Infinity dan -Infinity. Array kosong harus ditangani sendiri, karena -Infinity dikurangi Infinity menghasilkan -Infinity. Mulai dari 0 salah untuk array yang semua angkanya positif atau semua negatif.",
      en: "Find min and max in one loop, starting at Infinity and -Infinity. Handle the empty array on its own, because -Infinity minus Infinity gives -Infinity. Starting at 0 is wrong when all numbers are positive or all are negative.",
    },
    task: {
      type: "code",
      tests: [
        { call: "range([3, 9, 4])", expected: "6" },
        { call: "range([5])", expected: "0" },
        { call: "range([])", expected: "0", hidden: true },
        { call: "range([-7, -2, -10])", expected: "8", hidden: true },
        { call: "range([-4, 6])", expected: "10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "looping-3-positive-only",
    prompt: predict,
    explanation: {
      id: "continue melewati -2, 0, dan -5 karena v <= 0. Yang tersisa adalah 4, 7, dan 3, jadi sum = 14 dan min = 3. Angka terkecil di seluruh array, -5, tidak pernah dibandingkan.",
      en: "continue skips -2, 0 and -5 because v <= 0. That leaves 4, 7 and 3, so sum = 14 and min = 3. The smallest number in the whole array, -5, is never compared.",
    },
    task: {
      type: "output",
      code: `const values = [4, -2, 7, 0, -5, 3];
let sum = 0;
let min = Infinity;
for (const v of values) {
  if (v <= 0) continue;
  sum += v;
  if (v < min) min = v;
}
console.log(sum);
console.log(min);`,
    },
  },
  {
    ...base,
    id: "looping-3-min-index",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const prices = [6, 2, 8, 2];
let best = 0;
for (let i = 1; i < prices.length; i++) {
  if (prices[i] < prices[best]) best = i;
}
console.log(best, prices[best]);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "3 2", en: "3 2" },
          { id: "1 2", en: "1 2" },
          { id: "2 1", en: "2 1" },
          { id: "2 8", en: "2 8" },
        ],
      },
    ],
    explanation: {
      id: "best menyimpan indeks, bukan nilai. Indeks 1 berisi 2 dan menjadi best. Di indeks 3, 2 < 2 salah, jadi best tetap 1. Dengan <=, hasilnya akan 3 2.",
      en: "best holds an index, not a value. Index 1 holds 2 and becomes best. At index 3, 2 < 2 is false, so best stays 1. With <=, the result would be 3 2.",
    },
    task: { type: "choice", answers: [1] },
  },
];

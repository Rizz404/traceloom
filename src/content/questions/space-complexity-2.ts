import type { Question } from "../types";

const base = { version: 1, level: "space-complexity-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const spaceComplexity2: Question[] = [
  {
    ...base,
    id: "space-complexity-2-open-calls",
    prompt: {
      id: "open menghitung function yang sedang berjalan atau menunggu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "open counts the functions that are running or waiting. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Saat inner berjalan, outer masih menunggu, jadi ada 2 frame. Panggilan inner kedua baru dimulai setelah yang pertama selesai. Karena itu peak tetap 2, bukan 3.",
      en: "While inner runs, outer is still waiting, so there are 2 frames. The second call of inner starts only after the first one has finished. So peak stays 2, not 3.",
    },
    task: {
      type: "trace",
      code: `let open = 0;
let peak = 0;
function inner(): void {
  open++;
  if (open > peak) peak = open;
  open--;
}
function outer(): void {
  open++;
  inner();
  inner();
  open--;
}
outer();
console.log(open, peak);`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["open", "peak"] },
        { line: 6, visit: 2, variables: ["open", "peak"] },
        { line: 12, visit: 1, variables: ["open", "peak"] },
      ],
    },
  },
  {
    ...base,
    id: "space-complexity-2-down-up",
    prompt: predict,
    explanation: {
      id: "Setiap panggilan mencetak down, lalu menunggu panggilan berikutnya selesai. Panggilan terdalam selesai lebih dulu, jadi urutan up terbalik: 3, 2, 1. Kesalahan yang sering terjadi adalah mengira up 1 langsung dicetak setelah down 1.",
      en: "Each call prints down and then waits for the next call to finish. The deepest call finishes first, so the up lines come in reverse: 3, 2, 1. A common mistake is to think up 1 is printed right after down 1.",
    },
    task: {
      type: "output",
      code: `function dive(level: number): void {
  console.log("down", level);
  if (level < 3) {
    dive(level + 1);
  }
  console.log("up", level);
}
dive(1);`,
    },
  },
  {
    ...base,
    id: "space-complexity-2-nested-or-sequence",
    prompt: {
      id: "Hitung frame function saja, tanpa frame program utama. Berapa frame terbanyak yang ada pada saat yang sama?",
      en: "Count only function frames, not the frame of the main program. What is the largest number of frames that exist at the same time?",
    },
    code: `function a(): void {}
function b(): void {
  a();
}
function c(): void {
  b();
}
function runNested(): void {
  c();
}
function runSequence(): void {
  a();
  a();
  a();
  a();
}`,
    choices: [
      {
        prompt: { id: "Saat runNested() dipanggil", en: "When runNested() is called" },
        options: [
          { id: "1", en: "1" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Saat runSequence() dipanggil", en: "When runSequence() is called" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "Pada runNested, frame runNested, c, b, dan a ada bersamaan, jadi 4. Pada runSequence, setiap a selesai sebelum a berikutnya dimulai, jadi paling banyak 2. Banyaknya panggilan tidak sama dengan kedalaman.",
      en: "In runNested, the frames of runNested, c, b and a exist together, so 4. In runSequence, each a finishes before the next one starts, so there are at most 2. The number of calls is not the same as the depth.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "space-complexity-2-reuse-totals",
    prompt: predict,
    explanation: {
      id: "Tanpa tabel, pekerjaannya 1 + 2 + 3 + 4 = 10 penjumlahan. Dengan tabel, setiap total dibuat dari total sebelumnya, jadi hanya 4 penjumlahan. Harganya adalah list berisi 5 angka, termasuk angka 0 di awal.",
      en: "Without a table the work is 1 + 2 + 3 + 4 = 10 additions. With a table each total is built from the one before, so only 4 additions. The price is a list of 5 numbers, including the 0 at the start.",
    },
    task: {
      type: "output",
      code: `let work = 0;
for (let k = 1; k <= 4; k++) {
  let sum = 0;
  for (let i = 1; i <= k; i++) {
    sum += i;
    work++;
  }
}
console.log(work);
const totals = [0];
for (let i = 1; i <= 4; i++) {
  totals.push(totals[i - 1] + i);
}
console.log(totals.length - 1, totals.length);`,
    },
  },
  {
    ...base,
    id: "space-complexity-2-depth",
    prompt: {
      id: "Memori tambahan di sini adalah frame function yang ada pada saat yang sama. n adalah bilangan bulat positif.",
      en: "Extra memory here means the function frames that exist at the same time. n is a positive whole number.",
    },
    code: `function countDown(n: number): void {
  if (n > 0) {
    countDown(n - 1);
  }
}

function countLoop(n: number): void {
  for (let i = n; i > 0; i--) {}
}`,
    choices: [
      {
        prompt: { id: "Memori tambahan countDown(n)", en: "Extra memory of countDown(n)" },
        options: [
          { id: "Konstan", en: "Constant" },
          { id: "Linear", en: "Linear" },
          { id: "Kuadratik", en: "Quadratic" },
        ],
      },
      {
        prompt: { id: "Memori tambahan countLoop(n)", en: "Extra memory of countLoop(n)" },
        options: [
          { id: "Konstan", en: "Constant" },
          { id: "Linear", en: "Linear" },
          { id: "Kuadratik", en: "Quadratic" },
        ],
      },
    ],
    explanation: {
      id: "countDown(n) memanggil dirinya sampai 0, sehingga n + 1 frame menunggu bersamaan. countLoop(n) hanya memakai satu frame dengan variabel yang sama. Keduanya berulang sekitar n kali, tetapi memorinya berbeda.",
      en: "countDown(n) calls itself down to 0, so n + 1 frames wait at the same time. countLoop(n) uses a single frame with the same variables. Both repeat about n times, but their memory differs.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "space-complexity-2-build-totals",
    prompt: {
      id: "Tulis buildTotals(n) untuk bilangan bulat n ≥ 0. Kembalikan list sepanjang n + 1, dengan elemen ke-i (mulai dari 0) berisi 0 + 1 + ... + i. Contoh: buildTotals(3) menghasilkan [0, 1, 3, 6]. Buat setiap elemen dari elemen sebelumnya, karena n bisa sebesar 1000.",
      en: "Write buildTotals(n) for a whole number n ≥ 0. Return a list of length n + 1 where element i (starting at 0) is 0 + 1 + ... + i. Example: buildTotals(3) gives [0, 1, 3, 6]. Build each element from the one before, because n can be as large as 1000.",
    },
    starter: `function buildTotals(n: number): number[] {

}`,
    solution: `function buildTotals(n: number): number[] {
  const totals = [0];
  for (let i = 1; i <= n; i++) {
    totals.push(totals[i - 1] + i);
  }
  return totals;
}`,
    explanation: {
      id: "Elemen sebelumnya sudah menyimpan jumlah sampai i - 1, jadi cukup tambahkan i. List itu memakai memori linear, tetapi setelah jadi, setiap total bisa dibaca tanpa menghitung ulang.",
      en: "The element before already holds the sum up to i - 1, so you only add i. The list uses linear memory, but once it exists every total can be read without computing it again.",
    },
    task: {
      type: "code",
      tests: [
        { call: "buildTotals(3)", expected: "[0, 1, 3, 6]" },
        { call: "buildTotals(5)", expected: "[0, 1, 3, 6, 10, 15]" },
        { call: "buildTotals(0)", expected: "[0]", hidden: true },
        { call: "buildTotals(1)", expected: "[0, 1]", hidden: true },
        { call: "buildTotals(1000)[1000]", expected: "500500", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "space-complexity-2-frame-lists",
    prompt: {
      id: "Setiap console.log() menandai satu slot list yang dibuat. Hitung pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana memorinya tumbuh?",
      en: "Every console.log() marks one list slot that is created. Count the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does the memory grow?",
    },
    explanation: {
      id: "Ada n frame yang membuat list, dan setiap list punya n slot. Setiap frame masih menunggu panggilan di bawahnya, jadi semua list hidup bersamaan: n x n = 36 untuk n = 6. Kedalaman linear tidak berarti memori linear.",
      en: "There are n frames that make a list, and every list has n slots. Every frame is still waiting for the call below it, so all the lists are alive together: n x n = 36 for n = 6. Linear depth does not mean linear memory.",
    },
    task: {
      type: "complexity",
      code: `function dive(level: number, size: number): void {
  if (level === 0) {
    return;
  }
  const list: number[] = [];
  for (let i = 0; i < size; i++) {
    list.push(i);
    console.log("slot");
  }
  dive(level - 1, size);
}
function work(n: number): void {
  dive(n, n);
}`,
      call: "work(n)",
      n: 6,
      formula: "n^2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "space-complexity-2-ask-table",
    prompt: {
      id: "Program ini membuat tabel sekali, lalu menjawab n pertanyaan. Setiap console.log() menandai satu penjumlahan. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pekerjaannya tumbuh saat work(n) dipanggil sekali?",
      en: "This program builds a table once and then answers n questions. Every console.log() marks one addition. How many are there for n = 8, what is the formula, and how does the work grow when work(n) is called once?",
    },
    explanation: {
      id: "Membuat tabel butuh n penjumlahan. Setelah itu setiap pertanyaan cukup satu penjumlahan dari dua nilai tabel, jadi n lagi. Totalnya 2n = 16 untuk n = 8, linear. Harganya adalah list berisi n + 1 angka.",
      en: "Building the table takes n additions. After that every question needs just one addition of two table values, so n more. The total is 2n = 16 for n = 8, linear. The price is a list of n + 1 numbers.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const totals = [0];
  for (let i = 1; i <= n; i++) {
    totals.push(totals[i - 1] + i);
    console.log("build");
  }
  for (let q = 1; q <= n; q++) {
    const answer = totals[n] + totals[q];
    console.log("answer", answer);
  }
}`,
      call: "work(n)",
      n: 8,
      formula: "2n",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "space-complexity-2-return-up",
    prompt: predict,
    ...varying(
      [3, 5],
      (int) => [int(3, 5), int(2, 9)],
      ([n, m]) => ({
        explanation: {
          id: `Panggilan tidak bisa mencetak sebelum panggilan di bawahnya mengembalikan nilai. Jadi baris pertama berasal dari total(1), bukan total(${n}). Setiap frame menambahkan miliknya ke hasil dari bawah, sampai ${(m * n * (n + 1)) / 2}.`,
          en: `A call cannot print before the call below it returns a value. So the first line comes from total(1), not total(${n}). Each frame adds its own part to the result from below, up to ${(m * n * (n + 1)) / 2}.`,
        },
        task: {
          type: "output",
          code: `function total(n: number): number {
  if (n === 0) {
    return 0;
  }
  const below = total(n - 1);
  const result = below + n * ${m};
  console.log(n, result);
  return result;
}
console.log(total(${n}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "space-complexity-2-halving-depth",
    prompt: predict,
    ...varying(
      [20],
      (int) => [int(10, 60)],
      ([a]) => {
        const depth = Math.floor(Math.log2(a)) + 1;
        return {
          explanation: {
            id: `Setiap panggilan membagi x menjadi setengah, jadi untuk ${a} ada ${depth} frame. Input dua kali lebih besar, ${2 * a}, hanya menambah satu frame: ${depth + 1}. Rekursi yang membagi dua memakai memori logaritmik.`,
            en: `Every call halves x, so for ${a} there are ${depth} frames. An input twice as large, ${2 * a}, adds only one frame: ${depth + 1}. Recursion that halves uses logarithmic memory.`,
          },
          task: {
            type: "output",
            code: `function dive(x: number, frames: number): void {
  if (x <= 1) {
    console.log("frames", frames);
    return;
  }
  dive(Math.floor(x / 2), frames + 1);
}
dive(${a}, 1);
dive(${2 * a}, 1);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "space-complexity-2-product-table",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    ...varying(
      [3, 2],
      (int) => [int(1, 9), int(2, 5)],
      ([start, m]) => ({
        explanation: {
          id: `Setiap nilai baru dibuat dari nilai sebelumnya dikali ${m}, cukup satu perkalian: ${start}, ${start * m}, ${start * m * m}, ${start * m ** 3}. Tabelnya memakai memori, tetapi tidak ada nilai yang dihitung ulang dari awal.`,
          en: `Every new value is the one before times ${m}, just one multiplication: ${start}, ${start * m}, ${start * m * m}, ${start * m ** 3}. The table uses memory, but no value is computed from the start again.`,
        },
        task: {
          type: "trace",
          code: `const values = [${start}];
for (let i = 1; i <= 4; i++) {
  values.push(values[i - 1] * ${m});
}
console.log(values[3]);`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["i", "values"] },
            { line: 3, visit: 2, variables: ["i", "values"] },
            { line: 3, visit: 3, variables: ["i", "values"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "space-complexity-2-many-dives",
    prompt: {
      id: "Hitung frame dive saja.",
      en: "Count only the frames of dive.",
    },
    code: `function dive(n: number): void {
  if (n > 0) {
    dive(n - 1);
  }
}

function work(n: number): void {
  for (let i = 1; i <= n; i++) {
    dive(i);
  }
}`,
    choices: [
      {
        prompt: { id: "Frame dive yang dibuat seluruhnya oleh work(4)", en: "Frames of dive created in total by work(4)" },
        options: [
          { id: "5", en: "5" },
          { id: "14", en: "14" },
          { id: "10", en: "10" },
        ],
      },
      {
        prompt: { id: "Pertumbuhan memori frame puncak work(n)", en: "Growth of the peak frame memory of work(n)" },
        options: [
          { id: "Kuadratik", en: "Quadratic" },
          { id: "Konstan", en: "Constant" },
          { id: "Linear", en: "Linear" },
        ],
      },
    ],
    explanation: {
      id: "dive(i) membuat i + 1 frame, jadi totalnya 2 + 3 + 4 + 5 = 14. Tetapi semua frame satu dive hilang sebelum dive berikutnya dimulai. Puncaknya hanya n + 1 frame dive, jadi linear.",
      en: "dive(i) creates i + 1 frames, so 2 + 3 + 4 + 5 = 14 in total. But all frames of one dive are gone before the next dive starts. The peak is only n + 1 frames of dive, so it is linear.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "space-complexity-2-table-worth",
    prompt: {
      id: "direct menghitung jumlah 1 sampai k setiap kali ditanya. makeTable membuat tabel sekali, lalu jawaban tinggal dibaca. Semua k antara 1 dan 1000.",
      en: "direct computes the sum of 1 to k every time it is asked. makeTable builds a table once, and after that answers are only read. Every k is between 1 and 1000.",
    },
    code: `function direct(k: number): number {
  let sum = 0;
  for (let i = 1; i <= k; i++) {
    sum += i;
  }
  return sum;
}

function makeTable(): number[] {
  const totals = [0];
  for (let i = 1; i <= 1000; i++) {
    totals.push(totals[i - 1] + i);
  }
  return totals;
}`,
    choices: [
      {
        prompt: { id: "Hanya satu pertanyaan, k = 10. Cara mana yang lebih hemat pekerjaan?", en: "Only one question, k = 10. Which way does less work?" },
        options: [
          { id: "direct", en: "direct" },
          { id: "makeTable", en: "makeTable" },
          { id: "Sama saja", en: "They are equal" },
        ],
      },
      {
        prompt: { id: "500 pertanyaan dengan k = 900. Cara mana yang lebih hemat pekerjaan?", en: "500 questions with k = 900. Which way does less work?" },
        options: [
          { id: "direct", en: "direct" },
          { id: "Sama saja", en: "They are equal" },
          { id: "makeTable", en: "makeTable" },
        ],
      },
    ],
    explanation: {
      id: "Untuk satu pertanyaan kecil, direct hanya menjumlahkan 10 kali, sedangkan tabel mengerjakan 1000 penjumlahan. Untuk 500 pertanyaan, direct mengerjakan 500 x 900 = 450000 penjumlahan, tabel tetap 1000. Tabel layak jika hasilnya dipakai berkali-kali.",
      en: "For one small question, direct adds only 10 times, while the table does 1000 additions. For 500 questions, direct does 500 x 900 = 450000 additions, the table still 1000. A table pays off when its results are used many times.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "space-complexity-2-count-frames",
    prompt: {
      id: "dive(n, step) memanggil dive(n - step, step) selama n lebih besar dari 0. Tulis frames(n, step) yang mengembalikan banyaknya frame dive saat paling dalam, untuk n ≥ 0 dan step ≥ 1. Panggilan pertama ikut dihitung.",
      en: "dive(n, step) calls dive(n - step, step) while n is greater than 0. Write frames(n, step), which returns the number of dive frames at the deepest point, for n ≥ 0 and step ≥ 1. The first call counts too.",
    },
    starter: `function frames(n: number, step: number): number {

}`,
    solution: `function frames(n: number, step: number): number {
  let count = 1;
  while (n > 0) {
    n -= step;
    count++;
  }
  return count;
}`,
    explanation: {
      id: "Panggilan pertama sudah satu frame, lalu setiap pengurangan step menambah satu. Loop ini menghitung kedalaman tanpa membuat frame sebanyak itu. Untuk n = 7 dan step = 3 nilainya 7, 4, 1, -2, jadi 4 frame.",
      en: "The first call is already one frame, and every subtraction of step adds one. This loop counts the depth without creating that many frames. For n = 7 and step = 3 the values are 7, 4, 1, -2, so 4 frames.",
    },
    task: {
      type: "code",
      tests: [
        { call: "frames(6, 3)", expected: "3" },
        { call: "frames(7, 3)", expected: "4" },
        { call: "frames(0, 3)", expected: "1", hidden: true },
        { call: "frames(1, 5)", expected: "2", hidden: true },
        { call: "frames(100, 10)", expected: "11", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "space-complexity-2-fix-factorials",
    prompt: {
      id: "factorials(n) harus mengembalikan list sepanjang n + 1. Elemen ke-0 adalah 1, dan elemen ke-i adalah 1 x 2 x ... x i. n antara 0 dan 12. Kode ini salah. Perbaiki.",
      en: "factorials(n) must return a list of length n + 1. Element 0 is 1, and element i is 1 x 2 x ... x i. n is between 0 and 12. This code is wrong. Fix it.",
    },
    starter: `function factorials(n: number): number[] {
  const table = [0];
  for (let i = 1; i <= n; i++) {
    table.push(table[i - 1] * i);
  }
  return table;
}`,
    solution: `function factorials(n: number): number[] {
  const table = [1];
  for (let i = 1; i <= n; i++) {
    table.push(table[i - 1] * i);
  }
  return table;
}`,
    explanation: {
      id: "Setiap elemen dibuat dari elemen sebelumnya, jadi nilai awal menentukan semuanya. Nol dikali apa pun tetap nol. Untuk perkalian, mulai dari 1.",
      en: "Every element is built from the one before, so the first value decides them all. Zero times anything stays zero. For products, start at 1.",
    },
    task: {
      type: "code",
      tests: [
        { call: "factorials(3)", expected: "[1, 1, 2, 6]" },
        { call: "factorials(5)", expected: "[1, 1, 2, 6, 24, 120]" },
        { call: "factorials(0)", expected: "[1]", hidden: true },
        { call: "factorials(1)", expected: "[1, 1]", hidden: true },
        { call: "factorials(12)[12]", expected: "479001600", hidden: true },
      ],
    },
  },
];

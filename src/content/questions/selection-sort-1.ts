import type { Question } from "../types";

const base = { version: 1, level: "selection-sort-1" };

export const selectionSort1: Question[] = [
  {
    ...base,
    id: "selection-sort-1-min-index",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Setiap putaran mencetak i dan index nilai terkecil di bagian yang belum terurut, lalu menukarnya. Pada putaran terakhir, nilai terkecil sudah ada di index 2. Ingat bahwa array berubah setelah setiap swap, jadi cari minimum di array yang baru.",
      en: "Each round prints i and the index of the smallest value in the unsorted part, then swaps it. In the last round, the smallest value is already at index 2. Remember that the array changes after every swap, so search the new array.",
    },
    task: {
      type: "output",
      code: `const a = [29, 10, 14, 37];
for (let i = 0; i < a.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < a.length; j++) {
    if (a[j] < a[min]) min = j;
  }
  console.log(i, min);
  const temp = a[i];
  a[i] = a[min];
  a[min] = temp;
}
console.log(a.join(","));`,
    },
  },
  {
    ...base,
    id: "selection-sort-1-two-rounds",
    prompt: {
      id: "Selection sort menaik menukar nilai terkecil yang belum terurut dengan elemen pertama bagian itu. Apa isi [5, 3, 4, 1, 2] setelah tepat dua putaran?",
      en: "An ascending selection sort swaps the smallest unsorted value with the first element of that part. What does [5, 3, 4, 1, 2] hold after exactly two rounds?",
    },
    choices: [
      {
        prompt: { id: "Isi array", en: "Array contents" },
        options: [
          { id: "1, 2, 3, 4, 5", en: "1, 2, 3, 4, 5" },
          { id: "3, 4, 1, 2, 5", en: "3, 4, 1, 2, 5" },
          { id: "1, 2, 4, 5, 3", en: "1, 2, 4, 5, 3" },
          { id: "1, 2, 5, 3, 4", en: "1, 2, 5, 3, 4" },
        ],
      },
    ],
    explanation: {
      id: "Putaran pertama menukar 5 dan 1: 1, 3, 4, 5, 2. Putaran kedua menukar 3 dan 2: 1, 2, 4, 5, 3. Selection sort menukar, bukan menggeser elemen lain.",
      en: "The first round swaps 5 and 1: 1, 3, 4, 5, 2. The second round swaps 3 and 2: 1, 2, 4, 5, 3. Selection sort swaps, it does not shift the other elements.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "selection-sort-1-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "min menyimpan index, bukan nilai. Ia pindah ke 1 saat menemukan 4, lalu ke 3 saat menemukan 2. Array baru berubah setelah pencarian selesai.",
      en: "min stores an index, not a value. It moves to 1 when 4 is found, then to 3 when 2 is found. The array changes only after the search is over.",
    },
    task: {
      type: "trace",
      code: `const a = [7, 4, 9, 2];
let min = 0;
for (let j = 1; j < a.length; j++) {
  if (a[j] < a[min]) {
    min = j;
  }
}
const temp = a[0];
a[0] = a[min];
a[min] = temp;`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["j", "min"] },
        { line: 5, visit: 2, variables: ["j", "min"] },
        { line: 10, visit: 1, variables: ["a"] },
      ],
    },
  },
  {
    ...base,
    id: "selection-sort-1-comparisons",
    prompt: {
      id: "Input work(n) sudah terurut menaik. Hitung hanya pemanggilan console.log(), yaitu satu per perbandingan. Berapa jumlahnya untuk n = 6, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
      en: "The input in work(n) is already sorted in ascending order. Count only the console.log() calls, one per comparison. How many are there for n = 6, what is the formula for n ≥ 1, and how does it grow?",
    },
    explanation: {
      id: "Putaran pertama membuat n - 1 perbandingan, berikutnya n - 2, sampai 1. Jumlahnya n(n - 1) / 2. Selection sort tidak bisa berhenti lebih awal, karena ia harus memeriksa semua sisa elemen untuk yakin mana yang terkecil.",
      en: "The first round makes n - 1 comparisons, the next n - 2, down to 1. The total is n(n - 1) / 2. Selection sort cannot stop early, because it has to check all remaining elements to be sure which is smallest.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let i = 0; i < n; i++) a.push(i);
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      console.log("compare", j);
      if (a[j] < a[min]) min = j;
    }
    const temp = a[i];
    a[i] = a[min];
    a[min] = temp;
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "selection-sort-1-stability",
    prompt: {
      id: "Tiga kartu diurutkan menaik berdasarkan angkanya saja: 2A, 2B, 1C. Selection sort memilih angka terkecil yang pertama ditemukan (memakai <), lalu menukarnya dengan posisi pertama yang belum terurut. Apa urutan akhirnya?",
      en: "Three cards are sorted in ascending order by their number only: 2A, 2B, 1C. Selection sort picks the first smallest number it finds (using <), then swaps it with the first unsorted position. What is the final order?",
    },
    choices: [
      {
        prompt: { id: "Urutan akhir", en: "Final order" },
        options: [
          { id: "1C, 2B, 2A", en: "1C, 2B, 2A" },
          { id: "1C, 2A, 2B", en: "1C, 2A, 2B" },
          { id: "2A, 2B, 1C", en: "2A, 2B, 1C" },
        ],
      },
    ],
    explanation: {
      id: "Putaran pertama menukar 2A dengan 1C, sehingga 2A melompat ke belakang 2B. Putaran kedua tidak menukar, karena 2A tidak lebih kecil dari 2B. Karena itu selection sort versi ini tidak stable.",
      en: "The first round swaps 2A with 1C, so 2A jumps behind 2B. The second round swaps nothing, because 2A is not smaller than 2B. That is why this selection sort is not stable.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "selection-sort-1-step",
    prompt: {
      id: "Tulis selectionStep(values, start), dengan start ≥ 0. Cari nilai terkecil dari index start sampai akhir, lalu tukar dengan values[start] langsung pada array itu. Kembalikan index tempat nilai itu ditemukan sebelum swap. Jika ada beberapa yang sama kecil, pakai yang pertama. Jika start ≥ values.length, kembalikan -1 dan jangan ubah array.",
      en: "Write selectionStep(values, start), with start ≥ 0. Find the smallest value from index start to the end, then swap it with values[start] on the array itself. Return the index where that value was found before the swap. If several are equally small, use the first one. If start ≥ values.length, return -1 and leave the array unchanged.",
    },
    starter: `function selectionStep(values: number[], start: number): number {

}`,
    solution: `function selectionStep(values: number[], start: number): number {
  if (start >= values.length) return -1;
  let min = start;
  for (let j = start + 1; j < values.length; j++) {
    if (values[j] < values[min]) min = j;
  }
  const temp = values[start];
  values[start] = values[min];
  values[min] = temp;
  return min;
}`,
    explanation: {
      id: "Mulai dengan min = start, bukan 0, supaya bagian yang sudah terurut tidak disentuh. Memakai < membuat yang pertama di antara nilai sama tetap terpilih.",
      en: "Start with min = start, not 0, so the sorted part is not touched. Using < keeps the first of equal values selected.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [selectionStep(a, 0), a])([3, 1, 2])", expected: "[1, [1, 3, 2]]" },
        { call: "((a) => [selectionStep(a, 2), a])([1, 2, 9, 8])", expected: "[3, [1, 2, 8, 9]]" },
        { call: "((a) => [selectionStep(a, 0), a])([])", expected: "[-1, []]", hidden: true },
        { call: "((a) => [selectionStep(a, 0), a])([9])", expected: "[0, [9]]", hidden: true },
        { call: "((a) => [selectionStep(a, 1), a])([1, 5, 3, 3])", expected: "[2, [1, 3, 5, 3]]", hidden: true },
        { call: "((a) => [selectionStep(a, 0), a])([0, -4, -4])", expected: "[1, [-4, 0, -4]]", hidden: true },
      ],
    },
  },
];

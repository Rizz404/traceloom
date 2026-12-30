import type { Question } from "../types";

const base = { version: 1, level: "bubble-sort-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const bubbleSort1: Question[] = [
  {
    ...base,
    id: "bubble-sort-1-one-pass",
    prompt: predict,
    explanation: {
      id: "Loop ini hanya satu pass. Angka 5 terus ditukar ke kanan sampai di ujung, tetapi elemen lain belum tentu terurut: 4 masih di kiri 2. Kesalahan umum adalah mengira satu pass sudah mengurutkan semuanya.",
      en: "This loop is only one pass. The 5 keeps swapping to the right until it reaches the end, but the other elements are not sorted yet: 4 is still left of 2. The common mistake is to think one pass sorts everything.",
    },
    task: {
      type: "output",
      code: `const a = [5, 1, 4, 2];
for (let i = 0; i < a.length - 1; i++) {
  if (a[i] > a[i + 1]) {
    const temp = a[i];
    a[i] = a[i + 1];
    a[i + 1] = temp;
  }
}
console.log(a.join(","));`,
    },
  },
  {
    ...base,
    id: "bubble-sort-1-two-passes",
    prompt: {
      id: "Bubble sort menaik membandingkan pasangan bersebelahan dari kiri ke kanan. Apa isi [4, 3, 2, 1] setelah tepat dua pass penuh?",
      en: "An ascending bubble sort compares neighbor pairs from left to right. What does [4, 3, 2, 1] hold after exactly two full passes?",
    },
    choices: [
      {
        prompt: { id: "Isi array", en: "Array contents" },
        options: [
          { id: "1, 2, 3, 4", en: "1, 2, 3, 4" },
          { id: "2, 1, 3, 4", en: "2, 1, 3, 4" },
          { id: "3, 2, 1, 4", en: "3, 2, 1, 4" },
          { id: "1, 2, 4, 3", en: "1, 2, 4, 3" },
        ],
      },
    ],
    explanation: {
      id: "Pass pertama membawa 4 ke ujung: 3, 2, 1, 4. Pass kedua membawa 3 ke posisi sebelum 4: 2, 1, 3, 4. Setiap pass menjamin satu nilai terbesar lagi berada di tempatnya.",
      en: "The first pass carries 4 to the end: 3, 2, 1, 4. The second pass carries 3 to the place before 4: 2, 1, 3, 4. Each pass guarantees that one more large value is in its final place.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "bubble-sort-1-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "Pass pertama melakukan dua swap, lalu end berkurang. Pass kedua tidak menukar apa pun, sehingga swapped tetap false dan loop berhenti. swapped diatur ulang menjadi false di awal setiap pass.",
      en: "The first pass makes two swaps, then end goes down. The second pass swaps nothing, so swapped stays false and the loop stops. swapped is reset to false at the start of every pass.",
    },
    task: {
      type: "trace",
      code: `const a = [3, 1, 2];
let end = a.length - 1;
let swapped = true;
while (swapped) {
  swapped = false;
  for (let i = 0; i < end; i++) {
    if (a[i] > a[i + 1]) {
      const temp = a[i];
      a[i] = a[i + 1];
      a[i + 1] = temp;
      swapped = true;
    }
  }
  end--;
}`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["i", "a"] },
        { line: 11, visit: 2, variables: ["i", "a"] },
        { line: 14, visit: 2, variables: ["end", "swapped"] },
      ],
    },
  },
  {
    ...base,
    id: "bubble-sort-1-sorted-cost",
    prompt: {
      id: "Input work(n) sudah terurut menaik. Hitung hanya pemanggilan console.log(), yaitu satu per perbandingan. Berapa jumlahnya untuk n = 8, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
      en: "The input in work(n) is already sorted in ascending order. Count only the console.log() calls, one per comparison. How many are there for n = 8, what is the formula for n ≥ 1, and how does it grow?",
    },
    explanation: {
      id: "Pass pertama membuat n - 1 perbandingan dan tidak menukar apa pun. swapped tetap false, jadi tidak ada pass kedua. Karena early exit, input terurut hanya butuh waktu linear, bukan kuadratik.",
      en: "The first pass makes n - 1 comparisons and swaps nothing. swapped stays false, so there is no second pass. Thanks to the early exit, sorted input takes linear time, not quadratic.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let i = 0; i < n; i++) a.push(i);
  let end = a.length - 1;
  let swapped = true;
  while (swapped) {
    swapped = false;
    for (let i = 0; i < end; i++) {
      console.log("compare", i);
      if (a[i] > a[i + 1]) {
        const temp = a[i];
        a[i] = a[i + 1];
        a[i + 1] = temp;
        swapped = true;
      }
    }
    end--;
  }
}`,
      call: "work(n)",
      n: 8,
      formula: "n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "bubble-sort-1-swap-count",
    prompt: predict,
    explanation: {
      id: "Pass 1 menukar (4, 1) dan (4, 3), pass 2 menukar (2, 1). Array sudah terurut setelah pass 2, tetapi loop baru tahu setelah pass 3 tidak menukar apa pun. Pass terakhir itu sering terlupa.",
      en: "Pass 1 swaps (4, 1) and (4, 3), pass 2 swaps (2, 1). The array is sorted after pass 2, but the loop only knows after pass 3 swaps nothing. That last pass is often forgotten.",
    },
    task: {
      type: "output",
      code: `const a = [2, 4, 1, 3];
let pass = 0;
let swaps = 1;
while (swaps > 0) {
  swaps = 0;
  pass++;
  for (let i = 0; i < a.length - 1; i++) {
    if (a[i] > a[i + 1]) {
      const temp = a[i];
      a[i] = a[i + 1];
      a[i + 1] = temp;
      swaps++;
    }
  }
  console.log(pass, swaps);
}`,
    },
  },
  {
    ...base,
    id: "bubble-sort-1-pass",
    prompt: {
      id: "Tulis bubblePass(values) yang menjalankan satu pass bubble sort menaik, dari kiri ke kanan, langsung pada array itu. Tukar pasangan bersebelahan hanya jika yang kiri lebih besar. Kembalikan banyaknya swap. Untuk array kosong atau satu elemen, kembalikan 0.",
      en: "Write bubblePass(values), which runs one pass of an ascending bubble sort, from left to right, on the array itself. Swap a neighbor pair only if the left one is larger. Return the number of swaps. For an empty array or a single element, return 0.",
    },
    starter: `function bubblePass(values: number[]): number {

}`,
    solution: `function bubblePass(values: number[]): number {
  let swaps = 0;
  for (let i = 0; i < values.length - 1; i++) {
    if (values[i] > values[i + 1]) {
      const temp = values[i];
      values[i] = values[i + 1];
      values[i + 1] = temp;
      swaps++;
    }
  }
  return swaps;
}`,
    explanation: {
      id: "Batasnya i < values.length - 1 karena setiap langkah membaca values[i + 1]. Simpan salah satu nilai di variabel sementara sebelum menimpa. Nilai yang sama tidak perlu ditukar.",
      en: "The limit is i < values.length - 1 because every step reads values[i + 1]. Keep one value in a temporary variable before you overwrite it. Equal values do not need a swap.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [bubblePass(a), a])([3, 1, 2])", expected: "[2, [1, 2, 3]]" },
        { call: "((a) => [bubblePass(a), a])([1, 2, 3])", expected: "[0, [1, 2, 3]]" },
        { call: "((a) => [bubblePass(a), a])([])", expected: "[0, []]", hidden: true },
        { call: "((a) => [bubblePass(a), a])([7])", expected: "[0, [7]]", hidden: true },
        { call: "((a) => [bubblePass(a), a])([2, 2, 1])", expected: "[1, [2, 1, 2]]", hidden: true },
        { call: "((a) => [bubblePass(a), a])([-1, -3, -2])", expected: "[2, [-3, -2, -1]]", hidden: true },
      ],
    },
  },
];

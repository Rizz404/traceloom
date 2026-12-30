import type { Question } from "../types";

const base = { version: 1, level: "insertion-sort-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const insertionSort1: Question[] = [
  {
    ...base,
    id: "insertion-sort-1-each-round",
    prompt: predict,
    explanation: {
      id: "Setiap putaran menyisipkan a[i] ke bagian kiri yang sudah terurut. Elemen di kanan i belum disentuh. Baru pada putaran terakhir angka 1 pindah ke depan.",
      en: "Each round inserts a[i] into the sorted part on the left. The elements right of i are not touched yet. Only the last round moves the 1 to the front.",
    },
    task: {
      type: "output",
      code: `const a = [4, 2, 3, 1];
for (let i = 1; i < a.length; i++) {
  const key = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] > key) {
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = key;
  console.log(a.join(","));
}`,
    },
  },
  {
    ...base,
    id: "insertion-sort-1-shift-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "Saat menggeser, sebuah nilai sementara muncul dua kali di array. Nilai 4 aman karena disimpan di key. Ia baru ditulis kembali di index j + 1 setelah loop.",
      en: "While shifting, a value appears twice in the array for a while. The 4 is safe because it is stored in key. It is written back at index j + 1 only after the loop.",
    },
    task: {
      type: "trace",
      code: `const a = [3, 5, 8, 4];
const key = a[3];
let j = 2;
while (j >= 0 && a[j] > key) {
  a[j + 1] = a[j];
  j--;
}
a[j + 1] = key;`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["j", "a"] },
        { line: 5, visit: 2, variables: ["j", "a"] },
        { line: 8, visit: 1, variables: ["j", "a"] },
      ],
    },
  },
  {
    ...base,
    id: "insertion-sort-1-partial",
    prompt: {
      id: "Insertion sort menaik sudah selesai memproses i = 1 dan i = 2 pada [6, 2, 5, 1, 4]. Apa isi array sekarang?",
      en: "An ascending insertion sort has finished i = 1 and i = 2 on [6, 2, 5, 1, 4]. What does the array hold now?",
    },
    choices: [
      {
        prompt: { id: "Isi array", en: "Array contents" },
        options: [
          { id: "1, 2, 5, 6, 4", en: "1, 2, 5, 6, 4" },
          { id: "2, 5, 1, 4, 6", en: "2, 5, 1, 4, 6" },
          { id: "2, 5, 6, 1, 4", en: "2, 5, 6, 1, 4" },
          { id: "1, 2, 4, 5, 6", en: "1, 2, 4, 5, 6" },
        ],
      },
    ],
    explanation: {
      id: "Hanya tiga elemen pertama yang diurutkan: 6, 2, 5 menjadi 2, 5, 6. Angka 1 dan 4 belum disentuh. Berbeda dengan selection sort, bagian kiri belum tentu berisi nilai terkecil dari seluruh array.",
      en: "Only the first three elements are sorted: 6, 2, 5 becomes 2, 5, 6. The 1 and 4 are not touched yet. Unlike selection sort, the left part does not have to hold the smallest values of the whole array.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "insertion-sort-1-reversed-cost",
    prompt: {
      id: "Input work(n) terurut menurun tanpa nilai kembar. Hitung hanya pemanggilan console.log(), yaitu satu per pergeseran. Berapa jumlahnya untuk n = 5, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
      en: "The input in work(n) is in descending order with no duplicates. Count only the console.log() calls, one per shift. How many are there for n = 5, what is the formula for n ≥ 1, and how does it grow?",
    },
    explanation: {
      id: "Setiap key lebih kecil dari semua elemen di kirinya, jadi ia menggeser i elemen. Jumlahnya 1 + 2 + ... + (n - 1) = n(n - 1) / 2. Ini kasus terburuk; input yang sudah terurut tidak menggeser apa pun.",
      en: "Every key is smaller than all elements on its left, so it shifts i elements. The total is 1 + 2 + ... + (n - 1) = n(n - 1) / 2. This is the worst case; sorted input shifts nothing.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let i = n; i > 0; i--) a.push(i);
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      console.log("shift", a[j]);
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
}`,
      call: "work(n)",
      n: 5,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "insertion-sort-1-count-moves",
    prompt: predict,
    explanation: {
      id: "Kondisinya memakai >, bukan >=, jadi 3 yang kedua tidak menggeser 3 yang pertama. Hanya key 2 yang menggeser, yaitu melewati dua angka 3. Angka 1 tidak lebih besar dari 2, sehingga loop berhenti.",
      en: "The condition uses >, not >=, so the second 3 does not shift the first 3. Only the key 2 shifts, past both 3s. The 1 is not larger than 2, so the loop stops.",
    },
    task: {
      type: "output",
      code: `const a = [1, 3, 3, 2];
for (let i = 1; i < a.length; i++) {
  const key = a[i];
  let j = i - 1;
  let moves = 0;
  while (j >= 0 && a[j] > key) {
    a[j + 1] = a[j];
    j--;
    moves++;
  }
  a[j + 1] = key;
  console.log(key, moves);
}
console.log(a.join(","));`,
    },
  },
  {
    ...base,
    id: "insertion-sort-1-insert-last",
    prompt: {
      id: "Semua elemen values kecuali yang terakhir sudah terurut menaik. Tulis insertLast(values) yang memindahkan elemen terakhir ke posisi yang benar, langsung pada array itu. Kembalikan banyaknya elemen yang digeser ke kanan. Elemen yang sama dengan elemen terakhir tidak digeser. Untuk array kosong, kembalikan 0.",
      en: "All elements of values except the last are sorted in ascending order. Write insertLast(values), which moves the last element to its correct position on the array itself. Return how many elements were shifted to the right. Elements equal to the last one are not shifted. For an empty array, return 0.",
    },
    starter: `function insertLast(values: number[]): number {

}`,
    solution: `function insertLast(values: number[]): number {
  if (values.length === 0) return 0;
  const key = values[values.length - 1];
  let j = values.length - 2;
  let moves = 0;
  while (j >= 0 && values[j] > key) {
    values[j + 1] = values[j];
    j--;
    moves++;
  }
  values[j + 1] = key;
  return moves;
}`,
    explanation: {
      id: "Simpan elemen terakhir dulu, karena pergeseran pertama menimpanya. Periksa j >= 0 sebelum membaca values[j]. Setelah loop, posisi yang kosong ada di j + 1.",
      en: "Save the last element first, because the first shift overwrites it. Check j >= 0 before reading values[j]. After the loop, the free position is j + 1.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [insertLast(a), a])([1, 4, 6, 3])", expected: "[2, [1, 3, 4, 6]]" },
        { call: "((a) => [insertLast(a), a])([1, 2, 9])", expected: "[0, [1, 2, 9]]" },
        { call: "((a) => [insertLast(a), a])([])", expected: "[0, []]", hidden: true },
        { call: "((a) => [insertLast(a), a])([5])", expected: "[0, [5]]", hidden: true },
        { call: "((a) => [insertLast(a), a])([1, 2, 2, 2])", expected: "[0, [1, 2, 2, 2]]", hidden: true },
        { call: "((a) => [insertLast(a), a])([2, 3, -1])", expected: "[2, [-1, 2, 3]]", hidden: true },
      ],
    },
  },
];

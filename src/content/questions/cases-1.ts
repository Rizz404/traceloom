import type { Question } from "../types";

const base = { version: 1, level: "cases-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const search = `function find(items: number[], target: number): number {
  for (let i = 0; i < items.length; i++) {
    if (items[i] === target) return i;
  }
  return -1;
}`;

export const cases1: Question[] = [
  {
    ...base,
    id: "cases-1-best-worst",
    prompt: {
      id: "items berisi n angka berbeda, dan n besar. Satu perbandingan adalah satu kali items[i] === target dijalankan. Berapa perbandingan pada best case dan worst case?",
      en: "items holds n different numbers, and n is large. One comparison is one run of items[i] === target. How many comparisons happen in the best case and in the worst case?",
    },
    code: search,
    choices: [
      { prompt: { id: "Best case", en: "Best case" }, options: options("0", "1", "n / 2", "n") },
      { prompt: { id: "Worst case", en: "Worst case" }, options: options("1", "n / 2", "n", "n²") },
    ],
    explanation: {
      id: "Best case terjadi saat target ada di index 0, jadi cukup 1 perbandingan. Worst case terjadi saat target ada di posisi terakhir atau tidak ada, jadi n perbandingan. Keduanya memakai ukuran input n yang sama, hanya isinya yang berbeda.",
      en: "The best case is when the target is at index 0, so 1 comparison is enough. The worst case is when the target is last or absent, so n comparisons. Both use the same input size n, only the contents differ.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "cases-1-steps",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "7 ada di depan sehingga hanya perlu 1 langkah. 4 ada di posisi terakhir dan 5 tidak ada, jadi keduanya 4 langkah. Target yang tidak ada tetap membuat seluruh array diperiksa.",
      en: "7 is at the front, so it takes 1 step. 4 is last and 5 is absent, so both take 4 steps. A missing target still makes the whole array get checked.",
    },
    task: {
      type: "output",
      code: `function steps(items: number[], target: number): number {
  let count = 0;
  for (const item of items) {
    count++;
    if (item === target) break;
  }
  return count;
}
const items = [7, 3, 9, 4];
console.log(steps(items, 7));
console.log(steps(items, 4));
console.log(steps(items, 5));`,
    },
  },
  {
    ...base,
    id: "cases-1-not-small-n",
    prompt: {
      id: "Linear search mencari target dari depan di array berisi n elemen. Mana deskripsi best case yang benar?",
      en: "A linear search looks for a target from the front of an array with n elements. Which describes the best case correctly?",
    },
    choices: [
      {
        prompt: { id: "Best case", en: "Best case" },
        options: [
          { id: "Array hanya berisi 1 elemen", en: "The array has only 1 element" },
          { id: "Array kosong", en: "The array is empty" },
          {
            id: "Untuk n berapa pun, target ada di elemen pertama",
            en: "For any n, the target is the first element",
          },
          { id: "Komputernya paling cepat", en: "The computer is the fastest one" },
        ],
      },
    ],
    explanation: {
      id: "Best, average, dan worst case membandingkan input yang ukurannya sama. Kita tidak boleh memilih n kecil. Pertanyaannya: untuk n tertentu, isi input mana yang membuat kerja paling sedikit.",
      en: "Best, average and worst case compare inputs of the same size. We may not pick a small n. The question is: for a given n, which contents cause the least work.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "cases-1-trace-search",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Perbandingan dihitung sebelum dicek, dan loop berhenti begitu 8 ditemukan di index 2. Jadi ada 3 perbandingan, bukan 5. 8 yang kedua tidak pernah diperiksa.",
      en: "Each comparison is counted before the check, and the loop stops as soon as 8 is found at index 2. So there are 3 comparisons, not 5. The second 8 is never checked.",
    },
    task: {
      type: "trace",
      code: `const items = [6, 1, 8, 2, 8];
let checks = 0;
let found = -1;
for (let i = 0; i < items.length; i++) {
  checks++;
  if (items[i] === 8) {
    found = i;
    break;
  }
}
console.log(found, checks);`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["i", "checks", "found"] },
        { line: 7, visit: 1, variables: ["i", "checks", "found"] },
        { line: 11, visit: 1, variables: ["checks", "found"] },
      ],
    },
  },
  {
    ...base,
    id: "cases-1-worst-pairs",
    prompt: {
      id: "Semua angka di items berbeda, jadi ini worst case untuk hasDuplicate. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "All numbers in items are different, so this is the worst case for hasDuplicate. Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Tanpa angka kembar, return true tidak pernah tercapai, jadi setiap pasangan diperiksa sekali. Jumlahnya (n - 1) + (n - 2) + ... + 0 = n(n - 1) / 2, yaitu 15 untuk n = 6, dan tumbuh kuadratik.",
      en: "Without equal numbers, return true is never reached, so every pair is checked once. The count is (n - 1) + (n - 2) + ... + 0 = n(n - 1) / 2, which is 15 for n = 6, and it grows quadratically.",
    },
    task: {
      type: "complexity",
      code: `function hasDuplicate(items: number[]): boolean {
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      console.log("compare", i, j);
      if (items[i] === items[j]) return true;
    }
  }
  return false;
}
function work(n: number): void {
  const items: number[] = [];
  for (let k = 0; k < n; k++) items.push(k);
  hasDuplicate(items);
}`,
      call: "work(n)",
      n: 6,
      formula: "n(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "cases-1-average",
    prompt: {
      id: "Linear search dijalankan pada 7 angka berbeda. Anggap target pasti ada, dan setiap posisi sama mungkinnya. Jawab kedua pertanyaan.",
      en: "A linear search runs on 7 different numbers. Assume the target is always present and every position is equally likely. Answer both questions.",
    },
    code: search,
    choices: [
      {
        prompt: { id: "Rata-rata banyaknya perbandingan", en: "Average number of comparisons" },
        options: options("3", "3.5", "4", "7"),
      },
      {
        prompt: { id: "Pernyataan yang benar", en: "The true statement" },
        options: [
          { id: "Big O selalu berarti worst case", en: "Big O always means the worst case" },
          {
            id: "Big O bisa dipakai untuk menggambarkan best, average, maupun worst case",
            en: "Big O can describe the best, the average or the worst case",
          },
          { id: "Best case selalu ditulis O(1)", en: "The best case is always written O(1)" },
        ],
      },
    ],
    explanation: {
      id: "Rata-ratanya (1 + 2 + 3 + 4 + 5 + 6 + 7) / 7 = 4, dan angka ini hanya berlaku dengan asumsi tadi. Case menentukan input mana yang dibahas, sedangkan Big O adalah batas pertumbuhan yang bisa dipasang pada case mana pun.",
      en: "The average is (1 + 2 + 3 + 4 + 5 + 6 + 7) / 7 = 4, and it only holds under that assumption. The case says which inputs we discuss, while Big O is a growth bound that can be put on any case.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
];

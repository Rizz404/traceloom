import type { Question } from "../types";

const base = { version: 1, level: "quick-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const partition = `function partition(a: number[]): number {
  const high = a.length - 1;
  const pivot = a[high];
  let i = 0;
  for (let j = 0; j < high; j++) {
    if (a[j] < pivot) {
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
      i++;
    }
  }
  a[high] = a[i];
  a[i] = pivot;
  return i;
}`;

export const quickSort1: Question[] = [
  {
    ...base,
    id: "quick-sort-1-meaning",
    prompt: {
      id: "Partition selesai pada array angka berbeda, dengan pivot di index p. Elemen lebih kecil dipindah ke kiri. Mana yang pasti benar?",
      en: "Partition has finished on an array of distinct numbers, with the pivot at index p. Smaller elements were moved to the left. Which is certainly true?",
    },
    choices: [
      {
        prompt: { id: "Pernyataan", en: "Statement" },
        options: [
          { id: "Seluruh array sudah terurut", en: "The whole array is now sorted" },
          {
            id: "Pivot sudah di posisi akhirnya, tetapi kedua sisi belum tentu terurut",
            en: "The pivot is in its final position, but the two sides may not be sorted",
          },
          { id: "Pivot selalu berada di tengah", en: "The pivot is always in the middle" },
          { id: "Sisi kiri sudah terurut", en: "The left side is sorted" },
        ],
      },
    ],
    explanation: {
      id: "Semua yang di kiri lebih kecil dan semua yang di kanan lebih besar, jadi pivot tidak perlu pindah lagi. Urutan di dalam tiap sisi belum diatur. Posisi pivot bergantung pada nilainya.",
      en: "Everything on the left is smaller and everything on the right is larger, so the pivot never has to move again. The order inside each side is not arranged yet. Where the pivot lands depends on its value.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "quick-sort-1-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Pivot adalah 5. Hanya 2 dan 4 yang lebih kecil, jadi i naik dua kali. i menunjuk tempat berikutnya untuk elemen kecil, dan di akhir pivot ditukar ke sana.",
      en: "The pivot is 5. Only 2 and 4 are smaller, so i moves twice. i marks the next slot for a small element, and at the end the pivot is swapped there.",
    },
    task: {
      type: "trace",
      code: `const a = [7, 2, 9, 4, 5];
const pivot = a[4];
let i = 0;
for (let j = 0; j < 4; j++) {
  if (a[j] < pivot) {
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
    i++;
  }
}
a[4] = a[i];
a[i] = pivot;`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["a", "i", "j"] },
        { line: 9, visit: 2, variables: ["a", "i", "j"] },
        { line: 13, visit: 1, variables: ["a", "i"] },
      ],
    },
  },
  {
    ...base,
    id: "quick-sort-1-write",
    prompt: {
      id: "Lengkapi partition(a) dengan skema Lomuto. Pivot adalah elemen terakhir. i mulai dari 0, dan j berjalan dari kiri sampai sebelum pivot. Jika a[j] < pivot, tukar a[i] dengan a[j] lalu naikkan i. Terakhir, tukar a[i] dengan pivot dan kembalikan i. Ubah a di tempat. Untuk array kosong, kembalikan -1.",
      en: "Complete partition(a) with the Lomuto scheme. The pivot is the last element. i starts at 0, and j goes from the left up to just before the pivot. If a[j] < pivot, swap a[i] with a[j] and raise i. Finally swap a[i] with the pivot and return i. Change a in place. For an empty array, return -1.",
    },
    starter: `function partition(a: number[]): number {
  return 0;
}`,
    solution: `function partition(a: number[]): number {
  if (a.length === 0) return -1;
  const high = a.length - 1;
  const pivot = a[high];
  let i = 0;
  for (let j = 0; j < high; j++) {
    if (a[j] < pivot) {
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
      i++;
    }
  }
  a[high] = a[i];
  a[i] = pivot;
  return i;
}`,
    explanation: {
      id: "i memisahkan elemen yang lebih kecil dari yang lain. Setiap elemen kecil ditukar ke posisi i. Array kosong perlu diperiksa dulu karena tidak punya pivot.",
      en: "i separates the smaller elements from the rest. Each small element is swapped into position i. The empty array has to be checked first because it has no pivot.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [partition(a), a])([7, 2, 9, 4, 5])", expected: "[2, [2, 4, 5, 7, 9]]" },
        { call: "((a) => [partition(a), a])([3, 1, 2])", expected: "[1, [1, 2, 3]]" },
        { call: "((a) => [partition(a), a])([])", expected: "[-1, []]", hidden: true },
        { call: "((a) => [partition(a), a])([8])", expected: "[0, [8]]", hidden: true },
        { call: "((a) => [partition(a), a])([4, 4, 4])", expected: "[0, [4, 4, 4]]", hidden: true },
        { call: "((a) => [partition(a), a])([0, -5, 6, -1])", expected: "[1, [-5, -1, 6, 0]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "quick-sort-1-output",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Pivot 4. Angka 3 dan 1 lebih kecil, jadi pivot berakhir di index 2. Penukaran juga menggeser 8 ke belakang, sehingga sisi kanan menjadi 6 8, bukan 8 6.",
      en: "The pivot is 4. 3 and 1 are smaller, so the pivot ends at index 2. The swaps also move 8 to the back, so the right side is 6 8, not 8 6.",
    },
    task: {
      type: "output",
      code: `${partition}
const items = [3, 8, 1, 6, 4];
console.log(partition(items));
console.log(items.join(" "));`,
    },
  },
  {
    ...base,
    id: "quick-sort-1-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 9, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "j berjalan dari index 0 sampai sebelum pivot, jadi setiap elemen selain pivot dibandingkan sekali. Jumlahnya n - 1, apa pun isi array. Satu partition bersifat linear.",
      en: "j goes from index 0 up to just before the pivot, so every element except the pivot is compared once. The count is n - 1, whatever the array holds. One partition is linear.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let k = 0; k < n; k++) a.push(n - k);
  const pivot = a[n - 1];
  let i = 0;
  for (let j = 0; j < n - 1; j++) {
    console.log("compare", a[j], pivot);
    if (a[j] < pivot) i++;
  }
}`,
      call: "work(n)",
      n: 9,
      formula: "n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "quick-sort-1-sorted-input",
    prompt: {
      id: "Partition Lomuto memakai elemen terakhir sebagai pivot dan memindahkan elemen yang lebih kecil (<) ke kiri. Inputnya [1, 2, 3, 4, 5]. Berapa elemen di tiap sisi pivot sesudahnya?",
      en: "Lomuto partition uses the last element as the pivot and moves smaller elements (<) to the left. The input is [1, 2, 3, 4, 5]. How many elements are on each side of the pivot afterwards?",
    },
    choices: [
      {
        prompt: { id: "Kiri dan kanan", en: "Left and right" },
        options: [
          { id: "2 di kiri, 2 di kanan", en: "2 on the left, 2 on the right" },
          { id: "0 di kiri, 4 di kanan", en: "0 on the left, 4 on the right" },
          { id: "4 di kiri, 0 di kanan", en: "4 on the left, 0 on the right" },
        ],
      },
    ],
    explanation: {
      id: "Pivot 5 adalah nilai terbesar, jadi empat elemen lain semuanya ke kiri dan sisi kanan kosong. Array yang sudah terurut justru memberi pembagian paling tidak seimbang untuk pivot terakhir.",
      en: "The pivot 5 is the largest value, so the other four go left and the right side is empty. An already sorted array gives the most unbalanced split for a last-element pivot.",
    },
    task: { type: "choice", answers: [2] },
  },
];

import type { Question } from "../types";

const base = { version: 1, level: "binary-search-1" };

export const binarySearch1: Question[] = [
  {
    ...base,
    id: "binary-search-1-bounds",
    prompt: {
      id: "xs urut naik. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "xs is sorted in ascending order. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Pertama mid = 3 bernilai 17, terlalu kecil, jadi lo menjadi 4. Lalu mid = 5 bernilai 30, terlalu besar, jadi hi menjadi 4. Terakhir mid = 4 cocok. Kesalahan yang sering terjadi adalah lupa bahwa mid dihitung ulang dari lo dan hi yang baru.",
      en: "First mid = 3 holds 17, which is too small, so lo becomes 4. Then mid = 5 holds 30, too large, so hi becomes 4. Last, mid = 4 matches. A common mistake is to forget that mid is computed again from the new lo and hi.",
    },
    task: {
      type: "trace",
      code: `const xs = [3, 8, 12, 17, 21, 30, 44];
const target = 21;
let lo = 0;
let hi = xs.length - 1;
let found = -1;
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (xs[mid] === target) {
    found = mid;
    break;
  } else if (xs[mid] < target) {
    lo = mid + 1;
  } else {
    hi = mid - 1;
  }
}
console.log(found);`,
      checkpoints: [
        { line: 12, visit: 1, variables: ["mid", "lo", "hi"] },
        { line: 14, visit: 1, variables: ["mid", "lo", "hi"] },
        { line: 9, visit: 1, variables: ["mid", "found"] },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-1-which-mids",
    prompt: {
      id: "Binary search mencari 16 di [2, 4, 6, 8, 10, 12, 14, 16, 18]. Mulai dengan lo = 0 dan hi = 8, mid dibulatkan ke bawah, dan pencarian berhenti saat cocok.",
      en: "Binary search looks for 16 in [2, 4, 6, 8, 10, 12, 14, 16, 18]. It starts with lo = 0 and hi = 8, mid is rounded down, and the search stops on a match.",
    },
    choices: [
      {
        prompt: { id: "Indeks mid yang diperiksa, berurutan", en: "The mid indexes checked, in order" },
        options: [
          { id: "0, 1, 2, 3, 4, 5, 6, 7", en: "0, 1, 2, 3, 4, 5, 6, 7" },
          { id: "4, 7", en: "4, 7" },
          { id: "4, 6, 7", en: "4, 6, 7" },
          { id: "4, 2, 3", en: "4, 2, 3" },
        ],
      },
    ],
    explanation: {
      id: "mid pertama 4 bernilai 10, jadi lo = 5. mid berikutnya floor(13 / 2) = 6 bernilai 14, jadi lo = 7. Lalu mid = floor(15 / 2) = 7 bernilai 16. Jawaban 4, 7 muncul kalau pembulatannya ke atas.",
      en: "The first mid is 4, which holds 10, so lo = 5. The next mid is floor(13 / 2) = 6, which holds 14, so lo = 7. Then mid = floor(15 / 2) = 7, which holds 16. The answer 4, 7 comes from rounding up.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "binary-search-1-index-of",
    prompt: {
      id: "xs urut naik tanpa nilai ganda. Tulis indexOfSorted(xs, target) yang mengembalikan indeks target, atau -1 jika tidak ada. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
      en: "xs is sorted in ascending order with no repeated values. Write indexOfSorted(xs, target), which returns the index of target, or -1 if it is missing. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
    },
    starter: `function indexOfSorted(xs: number[], target: number): number {

}`,
    solution: `function indexOfSorted(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] === target) return mid;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    explanation: {
      id: "Rentang lo sampai hi selalu berisi satu-satunya tempat target mungkin berada. Kondisi lo <= hi penting, karena rentang berisi satu elemen masih harus diperiksa. mid + 1 dan mid - 1 memastikan rentangnya selalu menyusut.",
      en: "The range from lo to hi always holds the only places where target can be. The condition lo <= hi matters, because a range with one element still has to be checked. mid + 1 and mid - 1 make sure the range always shrinks.",
    },
    task: {
      type: "code",
      tests: [
        { call: "indexOfSorted([1, 4, 9, 15], 9)", expected: "2" },
        { call: "indexOfSorted([1, 4, 9, 15], 5)", expected: "-1" },
        { call: "indexOfSorted([], 3)", expected: "-1", hidden: true },
        { call: "indexOfSorted([7], 7)", expected: "0", hidden: true },
        { call: "indexOfSorted([-9, -4, 0, 2], -9)", expected: "0", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(i * 2); let total = 0; for (let q = 0; q < 600; q++) total += indexOfSorted(xs, 19998 - q * 2); return total; })()",
          expected: "5819700",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-1-steps",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 20, apa rumusnya, dan bagaimana pertumbuhannya? log berarti log basis 2, dan floor() membulatkan ke bawah.",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 20, what is the formula, and how does it grow? log means base 2 log, and floor() rounds down.",
    },
    explanation: {
      id: "Target n lebih besar dari semua nilai, jadi setiap putaran membuang mid dan bagian kiri. Ukuran rentang menjadi n, lalu floor(n / 2), dan seterusnya sampai habis. Untuk n = 20: 20, 10, 5, 2, 1, yaitu 5 log atau floor(log n) + 1.",
      en: "The target n is larger than every value, so each turn drops mid and the left part. The range size goes n, then floor(n / 2), and so on until nothing is left. For n = 20: 20, 10, 5, 2, 1, so 5 logs or floor(log n) + 1.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const xs: number[] = [];
  for (let i = 0; i < n; i++) xs.push(i);
  let lo = 0;
  let hi = n - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    console.log(mid);
    if (xs[mid] < n) lo = mid + 1;
    else hi = mid - 1;
  }
}`,
      call: "work(n)",
      n: 20,
      formula: "floor(log n)+1",
      growth: "logarithmic",
    },
  },
  {
    ...base,
    id: "binary-search-1-unsorted",
    prompt: {
      id: "Perhatikan bahwa xs tidak urut. Tulis semua output program, satu baris per console.log().",
      en: "Note that xs is not sorted. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Untuk 9 dan 5, pencarian membuang separuh yang sebenarnya berisi target, jadi hasilnya false. Nilai 1 ditemukan hanya karena kebetulan berada di tengah. Binary search hanya benar pada data yang urut.",
      en: "For 9 and 5 the search throws away the half that really holds the target, so it returns false. The value 1 is found only because it happens to sit in the middle. Binary search is correct only on sorted data.",
    },
    task: {
      type: "output",
      code: `function has(xs: number[], target: number): boolean {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] === target) return true;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}
const xs = [5, 9, 1, 7, 3];
console.log(has(xs, 9));
console.log(has(xs, 5));
console.log(has(xs, 1));`,
    },
  },
  {
    ...base,
    id: "binary-search-1-descending",
    prompt: {
      id: "xs urut TURUN tanpa nilai ganda. Tulis indexInDescending(xs, target) yang mengembalikan indeks target, atau -1 jika tidak ada. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
      en: "xs is sorted in DESCENDING order with no repeated values. Write indexInDescending(xs, target), which returns the index of target, or -1 if it is missing. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
    },
    starter: `function indexInDescending(xs: number[], target: number): number {

}`,
    solution: `function indexInDescending(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] === target) return mid;
    if (xs[mid] > target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    explanation: {
      id: "Pada urutan turun, nilai yang lebih kecil ada di kanan. Jadi jika xs[mid] lebih besar dari target, geser lo ke kanan. Kesalahan yang sering terjadi adalah menyalin perbandingan dari versi urut naik.",
      en: "In descending order the smaller values are on the right. So when xs[mid] is larger than target, move lo to the right. A common mistake is to copy the comparison from the ascending version.",
    },
    task: {
      type: "code",
      tests: [
        { call: "indexInDescending([20, 11, 6, 2], 6)", expected: "2" },
        { call: "indexInDescending([20, 11, 6, 2], 7)", expected: "-1" },
        { call: "indexInDescending([], 1)", expected: "-1", hidden: true },
        { call: "indexInDescending([4], 4)", expected: "0", hidden: true },
        { call: "indexInDescending([3, 0, -5], -5)", expected: "2", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(20000 - i * 2); let total = 0; for (let q = 0; q < 600; q++) total += indexInDescending(xs, 2 + q * 2); return total; })()",
          expected: "5819700",
          hidden: true,
        },
      ],
    },
  },
];

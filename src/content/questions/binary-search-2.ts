import type { Question } from "../types";

const base = { version: 1, level: "binary-search-2" };

export const binarySearch2: Question[] = [
  {
    ...base,
    id: "binary-search-2-first-five",
    prompt: {
      id: "xs urut naik dan punya nilai ganda. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "xs is sorted in ascending order and has repeated values. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Saat xs[mid] sama dengan 5, pencarian tidak berhenti. hi digeser ke mid untuk mencari 5 yang lebih kiri. Loop selesai saat lo dan hi sama, yaitu di indeks 1.",
      en: "When xs[mid] equals 5 the search does not stop. hi moves to mid to look for a 5 further left. The loop ends when lo and hi meet, at index 1.",
    },
    task: {
      type: "trace",
      code: `const xs = [2, 5, 5, 5, 9, 11];
const target = 5;
let lo = 0;
let hi = xs.length;
while (lo < hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (xs[mid] < target) {
    lo = mid + 1;
  } else {
    hi = mid;
  }
}
console.log(lo);`,
      checkpoints: [
        { line: 10, visit: 1, variables: ["mid", "lo", "hi"] },
        { line: 10, visit: 2, variables: ["mid", "lo", "hi"] },
        { line: 8, visit: 1, variables: ["mid", "lo", "hi"] },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-2-insert-where",
    prompt: {
      id: "Posisi sisip adalah indeks pertama yang nilainya lebih besar atau sama dengan target, atau panjang array jika tidak ada. Array: [10, 20, 30, 40], urut naik.",
      en: "The insert position is the first index whose value is greater than or equal to target, or the array length if there is none. Array: [10, 20, 30, 40], ascending.",
    },
    choices: [
      {
        prompt: { id: "Posisi sisip untuk 25", en: "Insert position for 25" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "-1", en: "-1" },
        ],
      },
      {
        prompt: { id: "Posisi sisip untuk 50", en: "Insert position for 50" },
        options: [
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "-1", en: "-1" },
        ],
      },
    ],
    explanation: {
      id: "25 disisipkan sebelum 30, yang ada di indeks 2. 50 lebih besar dari semua nilai, jadi posisinya 4, satu setelah indeks terakhir. Karena itu hi dimulai dari panjang array, bukan panjang dikurangi 1.",
      en: "25 goes before 30, which is at index 2. 50 is larger than every value, so its position is 4, one past the last index. That is why hi starts at the length, not at the length minus 1.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "binary-search-2-insert-position",
    prompt: {
      id: "xs urut naik dan boleh punya nilai ganda. Tulis insertPosition(xs, target) yang mengembalikan indeks pertama i dengan xs[i] >= target, atau xs.length jika tidak ada. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
      en: "xs is sorted in ascending order and may have repeated values. Write insertPosition(xs, target), which returns the first index i with xs[i] >= target, or xs.length if there is none. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
    },
    starter: `function insertPosition(xs: number[], target: number): number {

}`,
    solution: `function insertPosition(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
    explanation: {
      id: "Semua indeks sebelum lo berisi nilai yang lebih kecil dari target, dan semua indeks mulai dari hi tidak lebih kecil. Saat keduanya bertemu, itulah batasnya. Jangan langsung return saat menemukan nilai yang sama, karena mungkin ada yang lebih kiri.",
      en: "Every index before lo holds a value smaller than target, and every index from hi on does not. Where they meet is the boundary. Do not return as soon as you see an equal value, because there may be one further left.",
    },
    task: {
      type: "code",
      tests: [
        { call: "insertPosition([1, 4, 4, 9], 4)", expected: "1" },
        { call: "insertPosition([1, 4, 4, 9], 5)", expected: "3" },
        { call: "insertPosition([], 2)", expected: "0", hidden: true },
        { call: "insertPosition([3], 8)", expected: "1", hidden: true },
        { call: "insertPosition([-5, -1], -9)", expected: "0", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(i * 2); let total = 0; for (let q = 0; q < 600; q++) total += insertPosition(xs, 19999 - q * 2); return total; })()",
          expected: "5820300",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-2-upper",
    prompt: {
      id: "xs urut naik. Perhatikan tanda <= pada perbandingan. Tulis semua output program, satu baris per console.log().",
      en: "xs is sorted in ascending order. Note the <= in the comparison. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Dengan <=, nilai yang sama dengan target juga dilewati. Hasilnya indeks pertama yang nilainya lebih besar dari target. Untuk 3 itu 4, untuk 0 itu 0, dan untuk 7 itu panjang array, yaitu 5.",
      en: "With <=, values equal to target are skipped too. The result is the first index whose value is greater than target. For 3 that is 4, for 0 it is 0, and for 7 it is the array length, 5.",
    },
    task: {
      type: "output",
      code: `function after(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] <= target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const xs = [1, 3, 3, 3, 7];
console.log(after(xs, 3));
console.log(after(xs, 0));
console.log(after(xs, 7));`,
    },
  },
  {
    ...base,
    id: "binary-search-2-stuck",
    prompt: {
      id: "xs adalah [1, 4, 6], target 6, dan mid dibulatkan ke bawah. Apa yang terjadi saat first(xs, 6) dipanggil?",
      en: "xs is [1, 4, 6], target is 6, and mid is rounded down. What happens when first(xs, 6) is called?",
    },
    code: `function first(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] < target) lo = mid;
    else hi = mid;
  }
  return lo;
}`,
    choices: [
      {
        prompt: { id: "Perilaku function", en: "Function behavior" },
        options: [
          { id: "Mengembalikan 2", en: "It returns 2" },
          { id: "Mengembalikan 3", en: "It returns 3" },
          { id: "Loop tidak pernah selesai", en: "The loop never ends" },
        ],
      },
    ],
    explanation: {
      id: "Setelah dua putaran, lo = 1 dan hi = 2, sehingga mid = 1. Karena 4 < 6, lo diisi 1 lagi dan tidak ada yang berubah. Gunakan lo = mid + 1, karena mid sudah pasti bukan jawabannya.",
      en: "After two turns lo = 1 and hi = 2, so mid = 1. Because 4 < 6, lo is set to 1 again and nothing changes. Use lo = mid + 1, since mid is surely not the answer.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "binary-search-2-count-equal",
    prompt: {
      id: "xs urut naik dan boleh punya banyak nilai ganda. Tulis countEqual(xs, target) yang mengembalikan berapa kali target muncul (0 jika tidak ada). Waktunya harus O(log n): test besar punya ribuan nilai sama, jadi menghitung satu per satu terlalu lambat.",
      en: "xs is sorted in ascending order and may have many repeated values. Write countEqual(xs, target), which returns how many times target appears (0 if never). It must run in O(log n) time: a large test has thousands of equal values, so counting one by one is too slow.",
    },
    starter: `function countEqual(xs: number[], target: number): number {

}`,
    solution: `function countEqual(xs: number[], target: number): number {
  function boundary(skipEqual: boolean): number {
    let lo = 0;
    let hi = xs.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (xs[mid] < target || (skipEqual && xs[mid] === target)) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
  return boundary(true) - boundary(false);
}`,
    explanation: {
      id: "Cari dua batas: indeks pertama yang >= target dan indeks pertama yang > target. Selisihnya adalah jumlah kemunculan, dan menjadi 0 kalau target tidak ada. Menemukan satu target lalu menyebar ke kiri dan kanan bisa memakan n langkah.",
      en: "Find two boundaries: the first index >= target and the first index > target. Their difference is the number of appearances, and it is 0 when target is missing. Finding one target and then spreading left and right can take n steps.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countEqual([1, 2, 2, 2, 5], 2)", expected: "3" },
        { call: "countEqual([1, 2, 5], 3)", expected: "0" },
        { call: "countEqual([], 1)", expected: "0", hidden: true },
        { call: "countEqual([4, 4, 4], 4)", expected: "3", hidden: true },
        { call: "countEqual([-3, -3, 0], -3)", expected: "2", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(i < 5000 ? 1 : 3); let total = 0; for (let q = 0; q < 600; q++) total += countEqual(xs, q % 2 === 0 ? 1 : 3); return total; })()",
          expected: "3000000",
          hidden: true,
        },
      ],
    },
  },
];

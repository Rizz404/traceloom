import type { Question } from "../types";

const base = { version: 1, level: "prefix-sum-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const prefixSum2: Question[] = [
  {
    ...base,
    id: "prefix-sum-2-count-trace",
    prompt: fill,
    explanation: {
      id: "Di setiap putaran, count bertambah sebanyak kemunculan sum - 3 yang sudah tersimpan, baru sum saat ini dicatat. Pada elemen kedua sum = 3 dan 0 sudah ada sekali. Pada elemen keempat sum = 6, dan 3 sudah tercatat dua kali, jadi count naik 2.",
      en: "In each turn, count grows by how many times sum - 3 is already stored, and only then is the current sum recorded. At the second element sum = 3 and 0 is stored once. At the fourth element sum = 6, and 3 has been recorded twice, so count rises by 2.",
    },
    task: {
      type: "trace",
      code: `const nums = [1, 2, 0, 3];
const seen = new Map([[0, 1]]);
let sum = 0;
let count = 0;
for (const x of nums) {
  sum += x;
  count += seen.get(sum - 3) ?? 0;
  seen.set(sum, (seen.get(sum) ?? 0) + 1);
}`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["sum", "count"] },
        { line: 7, visit: 3, variables: ["sum", "count"] },
        { line: 7, visit: 4, variables: ["sum", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-2-zero",
    prompt: {
      id: "Untuk menghitung subarray dengan jumlah k, kenapa Map diawali dengan entry 0 dengan jumlah 1?",
      en: "When counting subarrays with sum k, why does the Map start with the entry 0 with count 1?",
    },
    choices: [
      {
        prompt: { id: "Alasan", en: "Reason" },
        options: [
          { id: "Agar subarray yang mulai dari index 0 ikut terhitung", en: "So subarrays starting at index 0 are counted" },
          { id: "Agar subarray kosong dihitung sebagai jawaban", en: "So the empty subarray is counted as an answer" },
          { id: "Karena get tidak bisa dipakai pada Map kosong", en: "Because get cannot be used on an empty Map" },
          { id: "Agar angka negatif bisa ditangani", en: "So negative numbers can be handled" },
        ],
      },
    ],
    explanation: {
      id: "Sebelum elemen pertama, running total adalah 0. Saat sum sama dengan k, pencarian sum - k = 0 harus menemukan titik itu. Tanpa entry awal, subarray dari index 0 terlewat.",
      en: "Before the first element the running total is 0. When sum equals k, the lookup of sum - k = 0 has to find that point. Without the starting entry, subarrays from index 0 are missed.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "prefix-sum-2-zero-sum",
    prompt: predict,
    explanation: {
      id: "Kalau running total yang sama muncul lagi, elemen di antara keduanya berjumlah 0. Map hanya menyimpan index pertama. Total 2 muncul di index 0, 2, dan 5, sedangkan total 0 pada awalnya disimpan di index -1.",
      en: "When the same running total appears again, the elements in between add up to 0. The Map keeps only the first index. Total 2 appears at indices 0, 2 and 5, while total 0 is stored at index -1 from the start.",
    },
    task: {
      type: "output",
      code: `const nums = [2, 3, -3, -2, 1, 1];
const first = new Map([[0, -1]]);
let sum = 0;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
  if (first.has(sum)) {
    console.log(first.get(sum)! + 1, i);
  } else {
    first.set(sum, i);
  }
}`,
    },
  },
  {
    ...base,
    id: "prefix-sum-2-longest-trace",
    prompt: fill,
    explanation: {
      id: "Index hanya disimpan saat sum belum pernah ada, sehingga jaraknya sepanjang mungkin. Pada i = 2, sum = 1 dan sum - 3 = -2 ada di index 0, jadi panjangnya 2. Pada i = 4, sum = 3 dan sum - 3 = 0 ada di index -1, jadi panjangnya 5.",
      en: "An index is stored only when sum is new, so the distance is as long as possible. At i = 2, sum = 1 and sum - 3 = -2 sits at index 0, so the length is 2. At i = 4, sum = 3 and sum - 3 = 0 sits at index -1, so the length is 5.",
    },
    task: {
      type: "trace",
      code: `const nums = [-2, 1, 2, 3, -1];
const first = new Map([[0, -1]]);
let sum = 0;
let best = 0;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
  const start = first.get(sum - 3);
  if (start !== undefined) best = Math.max(best, i - start);
  if (!first.has(sum)) first.set(sum, i);
}`,
      checkpoints: [
        { line: 9, visit: 3, variables: ["sum", "best"] },
        { line: 9, visit: 4, variables: ["sum", "best"] },
        { line: 9, visit: 5, variables: ["sum", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-2-count",
    prompt: {
      id: "Tulis countSubarrays(nums, k) yang mengembalikan banyaknya subarray berurutan dan tidak kosong yang jumlahnya tepat k. Angka boleh negatif atau 0. Solusimu harus O(n) rata-rata. Mencoba semua pasangan awal dan akhir akan melewati batas operasi pada input besar.",
      en: "Write countSubarrays(nums, k), which returns how many non-empty consecutive subarrays add up to exactly k. Numbers may be negative or 0. Your solution must be O(n) on average. Trying every pair of start and end will exceed the operation limit on large input.",
    },
    starter: `function countSubarrays(nums: number[], k: number): number {
  return 0;
}`,
    solution: `function countSubarrays(nums: number[], k: number): number {
  const seen = new Map([[0, 1]]);
  let sum = 0;
  let count = 0;
  for (const x of nums) {
    sum += x;
    count += seen.get(sum - k) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}`,
    explanation: {
      id: "Subarray berjumlah k ada setiap kali running total lama sama dengan sum - k. Simpan berapa kali tiap total muncul, bukan hanya ada atau tidak. Cari dulu, baru catat, supaya subarray kosong tidak terhitung saat k = 0.",
      en: "A subarray with sum k exists for every earlier running total equal to sum - k. Store how often each total appeared, not just whether it did. Look up first and record afterwards, so the empty subarray is not counted when k = 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countSubarrays([1, 1, 1], 2)", expected: "2" },
        { call: "countSubarrays([3, 4], 9)", expected: "0" },
        { call: "[countSubarrays([], 0), countSubarrays([5], 5)]", expected: "[0, 1]", hidden: true },
        { call: "countSubarrays([0, 0, 0], 0)", expected: "6", hidden: true },
        { call: "countSubarrays([1, -1, 1, -1], -1)", expected: "3", hidden: true },
        { call: "countSubarrays(Array.from({ length: 8000 }, () => 1), 4000)", expected: "4001", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-2-balanced",
    prompt: {
      id: "bits hanya berisi 0 dan 1. Tulis longestBalanced(bits) yang mengembalikan panjang subarray berurutan terpanjang dengan jumlah 0 dan 1 yang sama. Kalau tidak ada, kembalikan 0.",
      en: "bits holds only 0 and 1. Write longestBalanced(bits), which returns the length of the longest consecutive subarray with as many 0s as 1s. Return 0 when there is none.",
    },
    starter: `function longestBalanced(bits: number[]): number {
  return 0;
}`,
    solution: `function longestBalanced(bits: number[]): number {
  const first = new Map([[0, -1]]);
  let sum = 0;
  let best = 0;
  for (let i = 0; i < bits.length; i++) {
    sum += bits[i] === 1 ? 1 : -1;
    const start = first.get(sum);
    if (start === undefined) first.set(sum, i);
    else best = Math.max(best, i - start);
  }
  return best;
}`,
    explanation: {
      id: "Anggap 0 sebagai -1. Subarray seimbang berarti jumlahnya 0, yaitu running total yang sama muncul dua kali. Simpan index pertama tiap total, dan mulai dengan total 0 di index -1.",
      en: "Treat 0 as -1. A balanced subarray then adds up to 0, meaning the same running total appears twice. Store the first index of each total, and start with total 0 at index -1.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestBalanced([0, 1, 1])", expected: "2" },
        { call: "longestBalanced([1, 0, 0, 1])", expected: "4" },
        { call: "[longestBalanced([]), longestBalanced([1]), longestBalanced([0, 0, 0])]", expected: "[0, 0, 0]", hidden: true },
        { call: "longestBalanced([1, 1, 0, 0, 1, 1, 1])", expected: "4", hidden: true },
        { call: "longestBalanced([0, 0, 1, 0, 1, 1])", expected: "6", hidden: true },
      ],
    },
  },
];

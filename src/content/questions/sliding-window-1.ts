import type { Question } from "../types";

const base = { version: 1, level: "sliding-window-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const slidingWindow1: Question[] = [
  {
    ...base,
    id: "sliding-window-1-slide-sum",
    prompt: fill,
    explanation: {
      id: "Window awal berisi 4, 2, 7 dengan jumlah 13. Setiap geseran menambah elemen baru di kanan dan mengurangi elemen yang keluar di kiri. best hanya berubah kalau sum lebih besar, jadi ia bisa tetap saat sum turun.",
      en: "The first window holds 4, 2, 7 with sum 13. Each slide adds the new element on the right and subtracts the one leaving on the left. best changes only when sum is larger, so it can stay while sum drops.",
    },
    task: {
      type: "trace",
      code: `const nums = [4, 2, 7, 1, 8, 3];
const k = 3;
let sum = 0;
for (let i = 0; i < k; i++) sum += nums[i];
let best = sum;
for (let right = k; right < nums.length; right++) {
  sum += nums[right] - nums[right - k];
  best = Math.max(best, sum);
}`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["sum", "best"] },
        { line: 8, visit: 2, variables: ["sum", "best"] },
        { line: 8, visit: 3, variables: ["sum", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-1-leaving",
    prompt: {
      id: "Sebuah window berukuran k digeser sehingga ujung kanan barunya ada di index right (right >= k). Index elemen mana yang keluar dari window?",
      en: "A window of size k slides so that its new right end is at index right (right >= k). Which index leaves the window?",
    },
    choices: [
      {
        prompt: { id: "Index yang keluar", en: "Leaving index" },
        options: [
          { id: "right - k + 1", en: "right - k + 1" },
          { id: "right - 1", en: "right - 1" },
          { id: "right - k", en: "right - k" },
          { id: "k - 1", en: "k - 1" },
        ],
      },
    ],
    explanation: {
      id: "Window baru berisi index right - k + 1 sampai right, yaitu tepat k elemen. Elemen tepat sebelum awal window itu, yaitu right - k, baru saja keluar. right - k + 1 adalah elemen pertama yang masih di dalam.",
      en: "The new window holds indices right - k + 1 through right, exactly k elements. The one just before that start, right - k, has just left. right - k + 1 is the first element still inside.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "sliding-window-1-vowels",
    prompt: predict,
    explanation: {
      id: "Window berukuran 3 pertama selesai saat i bernilai 2, jadi log pertama terjadi di sana. Setelah itu huruf yang keluar dikurangi sebelum log. Teks 6 huruf punya 6 - 3 + 1 = 4 window.",
      en: "The first window of size 3 is complete when i is 2, so the first log happens there. From then on the leaving letter is subtracted before the log. A text of 6 letters has 6 - 3 + 1 = 4 windows.",
    },
    task: {
      type: "output",
      code: `const text = "banana";
const vowels = "aiueo";
let count = 0;
for (let i = 0; i < text.length; i++) {
  if (vowels.includes(text[i])) count++;
  if (i >= 3 && vowels.includes(text[i - 3])) count--;
  if (i >= 2) console.log(i - 2, count);
}`,
    },
  },
  {
    ...base,
    id: "sliding-window-1-wrong-leaver",
    prompt: predict,
    explanation: {
      id: "Kode ini punya bug: yang dikurangi nums[right - k + 1], padahal seharusnya nums[right - k]. Pada right = 2, sum = 3 + 5 - 1 = 7, lalu pada right = 3 menjadi 7 + 2 - 5 = 4. Jumlah window yang benar adalah 6 dan 7.",
      en: "This code has a bug: it subtracts nums[right - k + 1] but should subtract nums[right - k]. At right = 2, sum = 3 + 5 - 1 = 7, and at right = 3 it becomes 7 + 2 - 5 = 4. The correct window sums are 6 and 7.",
    },
    task: {
      type: "output",
      code: `const nums = [3, 1, 5, 2];
const k = 2;
let sum = nums[0] + nums[1];
console.log(sum);
for (let right = k; right < nums.length; right++) {
  sum += nums[right] - nums[right - k + 1];
  console.log(sum);
}`,
    },
  },
  {
    ...base,
    id: "sliding-window-1-max-sum",
    prompt: {
      id: "Tulis maxSum(nums, k) yang mengembalikan jumlah terbesar dari k elemen yang berurutan. k >= 1. Angka boleh negatif. Kalau k lebih besar dari panjang nums, kembalikan undefined. Solusimu harus O(n). Menghitung ulang setiap window akan melewati batas operasi pada input besar.",
      en: "Write maxSum(nums, k), which returns the largest sum of k consecutive elements. k >= 1. Numbers may be negative. When k is larger than the length of nums, return undefined. Your solution must be O(n). Recomputing every window will exceed the operation limit on large input.",
    },
    starter: `function maxSum(nums: number[], k: number): number | undefined {

}`,
    solution: `function maxSum(nums: number[], k: number): number | undefined {
  if (k > nums.length) return undefined;
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let right = k; right < nums.length; right++) {
    sum += nums[right] - nums[right - k];
    if (sum > best) best = sum;
  }
  return best;
}`,
    explanation: {
      id: "Hitung window pertama sekali, lalu perbarui dengan satu penambahan dan satu pengurangan. Mulai best dari window pertama, bukan 0, supaya array yang semuanya negatif tetap benar.",
      en: "Compute the first window once, then update it with one addition and one subtraction. Start best from the first window, not 0, so an all-negative array is still right.",
    },
    task: {
      type: "code",
      tests: [
        { call: "maxSum([2, 1, 5, 1, 3], 2)", expected: "6" },
        { call: "maxSum([4, 4, 4], 3)", expected: "12" },
        { call: "[maxSum([-5, -2, -9], 2), maxSum([7], 1)]", expected: "[-7, 7]", hidden: true },
        { call: "[maxSum([], 1), maxSum([1, 2], 3)]", expected: "[undefined, undefined]", hidden: true },
        { call: "maxSum(Array.from({ length: 8000 }, () => 1), 4000)", expected: "4000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-1-count-windows",
    prompt: {
      id: "Tulis countAbove(nums, k, limit) yang mengembalikan banyaknya window berukuran k (k >= 1) dengan jumlah lebih besar dari limit. Jumlah yang sama dengan limit tidak dihitung. Kalau tidak ada window berukuran k, hasilnya 0.",
      en: "Write countAbove(nums, k, limit), which returns how many windows of size k (k >= 1) have a sum greater than limit. A sum equal to limit does not count. When there is no window of size k, the result is 0.",
    },
    starter: `function countAbove(nums: number[], k: number, limit: number): number {
  return 0;
}`,
    solution: `function countAbove(nums: number[], k: number, limit: number): number {
  let sum = 0;
  let count = 0;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    if (right >= k) sum -= nums[right - k];
    if (right >= k - 1 && sum > limit) count++;
  }
  return count;
}`,
    explanation: {
      id: "Satu loop cukup: tambah elemen kanan, buang elemen kiri setelah window penuh, lalu periksa hanya window yang sudah berukuran k. Memeriksa window yang belum penuh menghasilkan hitungan yang terlalu besar.",
      en: "One loop is enough: add the right element, drop the left one once the window is full, then check only windows of size k. Checking windows that are not full yet gives a count that is too high.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countAbove([1, 4, 2, 6], 2, 5)", expected: "2" },
        { call: "countAbove([5, 5, 5], 1, 4)", expected: "3" },
        { call: "[countAbove([], 2, 0), countAbove([9], 2, 0)]", expected: "[0, 0]", hidden: true },
        { call: "countAbove([9, 0, 0], 2, 5)", expected: "1", hidden: true },
        { call: "countAbove([-3, -1, -2], 2, -4)", expected: "1", hidden: true },
      ],
    },
  },
];

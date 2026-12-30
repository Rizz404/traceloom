import type { Question } from "../types";

const base = { version: 1, level: "pattern-recognition-2" };
const which = { id: "Pendekatan", en: "Approach" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const patternRecognition2: Question[] = [
  {
    ...base,
    id: "pattern-recognition-2-budget",
    prompt: {
      id: "Setiap hari kamu mengeluarkan sejumlah uang yang selalu positif. Cari deretan hari berurutan terpanjang dengan total paling banyak B. Pendekatan mana yang cocok dan O(n)?",
      en: "Every day you spend an amount that is always positive. Find the longest run of consecutive days with a total of at most B. Which approach fits and is O(n)?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Urutkan pengeluaran, lalu ambil yang termurah dulu", en: "Sort the amounts, then take the cheapest first" },
          { id: "Window berukuran tetap sebesar B", en: "A fixed window of size B" },
          { id: "Window yang membesar di kanan dan mengecil di kiri", en: "A window that grows on the right and shrinks on the left" },
          { id: "Coba semua hari awal dan hari akhir", en: "Try every start day and end day" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah hari berurutan, terpanjang, dan angka yang selalu positif. Karena positif, membuang hari kiri pasti menurunkan total, jadi variable window benar. Mengurutkan merusak urutan hari.",
      en: "The clues are consecutive days, longest and amounts that are always positive. Because they are positive, dropping the left day surely lowers the total, so a variable window is correct. Sorting destroys the order of days.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "pattern-recognition-2-temperature",
    prompt: {
      id: "Sebuah array berisi perubahan suhu harian, bisa positif, nol, atau negatif. Hitung banyaknya rentang hari berurutan yang total perubahannya tepat k. Pendekatan mana yang benar dan O(n) rata-rata?",
      en: "An array holds daily temperature changes, which can be positive, zero or negative. Count the ranges of consecutive days whose total change is exactly k. Which approach is correct and O(n) on average?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Sliding window yang mengecil saat total melewati k", en: "A sliding window that shrinks when the total passes k" },
          { id: "Running total dengan hash map berisi jumlah kemunculannya", en: "A running total with a hash map of how often each total appeared" },
          { id: "Urutkan array, lalu dua pointer", en: "Sort the array, then use two pointers" },
          { id: "Binary search pada array asli", en: "Binary search on the original array" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuk penentunya adalah angka negatif bersama syarat tepat k. Total tidak lagi selalu naik saat window membesar, jadi sliding window bisa melewatkan jawaban. Mengurutkan menghilangkan makna berurutan.",
      en: "The deciding clue is negative numbers together with exactly k. The total no longer always rises when the window grows, so a sliding window can miss answers. Sorting destroys what consecutive means.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "pattern-recognition-2-window-fails",
    prompt: predict,
    explanation: {
      id: "Program ini memakai window pada data dengan angka negatif. Saat total menjadi 6, angka 4 dan 2 dibuang, padahal -3 yang datang kemudian akan membuat rentang awal berjumlah 3. Karena itu program mencetak 0 walaupun jawabannya ada.",
      en: "This program uses a window on data with a negative number. When the total becomes 6, the 4 and the 2 are dropped, although the -3 that comes later would make the range from the start add up to 3. So the program prints 0 even though an answer exists.",
    },
    task: {
      type: "output",
      code: `const changes = [2, 4, -3];
let left = 0;
let sum = 0;
let found = 0;
for (let right = 0; right < changes.length; right++) {
  sum += changes[right];
  while (sum > 3 && left <= right) sum -= changes[left++];
  if (sum === 3) found++;
  console.log(left, sum);
}
console.log(found);`,
    },
  },
  {
    ...base,
    id: "pattern-recognition-2-tokens",
    prompt: {
      id: "Sebuah arena permainan memakai token bernilai 1, 6, dan 10, masing-masing tanpa batas. Untuk jumlah berapa pun, cari banyak token paling sedikit. Pendekatan mana yang selalu benar?",
      en: "An arcade uses tokens worth 1, 6 and 10, each in unlimited supply. For any amount, find the smallest number of tokens. Which approach is always correct?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Selalu ambil token terbesar yang masih muat", en: "Always take the largest token that still fits" },
          { id: "Sliding window atas nilai token", en: "A sliding window over the token values" },
          { id: "Dua pointer pada nilai token yang terurut", en: "Two pointers on the sorted token values" },
          { id: "Dynamic programming atas semua jumlah dari 0 sampai target", en: "Dynamic programming over every amount from 0 to the target" },
        ],
      },
    ],
    explanation: {
      id: "Pilihan terbesar tidak selalu optimal. Untuk 12, cara itu memberi 10 + 1 + 1, padahal 6 + 6 cukup dua token. Pilihan yang saling memengaruhi dengan submasalah berulang menunjuk ke dynamic programming.",
      en: "Taking the largest is not always optimal. For 12 it gives 10 + 1 + 1, while 6 + 6 needs only two tokens. Choices that affect each other, with repeated subproblems, point to dynamic programming.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "pattern-recognition-2-halving-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 16, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 16, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Loop luar berjalan n kali. Loop dalam membagi j dengan 2 sampai 1, jadi berjalan floor(log n) kali. Totalnya n x floor(log n). Pola ini muncul saat setiap dari n item dicari dengan binary search.",
      en: "The outer loop runs n times. The inner loop halves j down to 1, so it runs floor(log n) times. The total is n x floor(log n). This shape appears when each of n items is found with a binary search.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  for (let item = 0; item < n; item++) {
    for (let j = n; j > 1; j = Math.floor(j / 2)) {
      console.log(item, j);
    }
  }
}`,
      call: "work(n)",
      n: 16,
      formula: "n*floor(log n)",
      growth: "linearithmic",
    },
  },
  {
    ...base,
    id: "pattern-recognition-2-capacity",
    prompt: {
      id: "Peti dengan berat bilangan bulat positif harus dikirim sesuai urutan dalam paling banyak days hari (days >= 1). Setiap hari truk membawa peti berikutnya secara berurutan selama totalnya tidak melebihi kapasitas. Tulis smallestCapacity(weights, days) yang mengembalikan kapasitas terkecil yang cukup, atau 0 untuk array kosong. Mencoba kapasitas satu per satu akan melewati batas operasi pada input besar.",
      en: "Crates with positive whole number weights must be shipped in order within at most days days (days >= 1). Each day the truck takes the next crates in order as long as their total does not exceed its capacity. Write smallestCapacity(weights, days), which returns the smallest capacity that is enough, or 0 for an empty array. Trying capacities one by one will exceed the operation limit on large input.",
    },
    starter: `function smallestCapacity(weights: number[], days: number): number {
  return 0;
}`,
    solution: `function smallestCapacity(weights: number[], days: number): number {
  let low = 0;
  let high = 0;
  for (const w of weights) {
    low = Math.max(low, w);
    high += w;
  }
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let used = 1;
    let load = 0;
    for (const w of weights) {
      if (load + w > mid) {
        used++;
        load = 0;
      }
      load += w;
    }
    if (used <= days) high = mid;
    else low = mid + 1;
  }
  return low;
}`,
    explanation: {
      id: "Petunjuknya: cari nilai terkecil yang cukup, dan kapasitas yang lebih besar pasti juga cukup. Sifat itu memungkinkan binary search pada jawaban, dari peti terberat sampai total semua peti. Tiap tebakan diperiksa dengan satu loop.",
      en: "The clues: find the smallest value that is enough, and any larger capacity is enough too. That property allows a binary search on the answer, from the heaviest crate to the total of all crates. Each guess is checked with one loop.",
    },
    task: {
      type: "code",
      tests: [
        { call: "smallestCapacity([3, 2, 2, 4], 2)", expected: "6" },
        { call: "smallestCapacity([5, 1, 1], 3)", expected: "5" },
        { call: "[smallestCapacity([], 1), smallestCapacity([7], 4)]", expected: "[0, 7]", hidden: true },
        { call: "smallestCapacity([4, 4, 4], 1)", expected: "12", hidden: true },
        { call: "smallestCapacity([1, 9, 1, 9], 3)", expected: "10", hidden: true },
        { call: "smallestCapacity(Array.from({ length: 1000 }, () => 1000), 1)", expected: "1000000", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";

const base = { version: 1, level: "greedy-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const greedy1: Question[] = [
  {
    ...base,
    id: "greedy-1-coins",
    prompt: predict,
    explanation: {
      id: "Greedy mengambil koin terbesar sebanyak mungkin, lalu pindah ke koin berikutnya. 68 = 2×25 + 1×10 + 1×5 + 3×1. Ingat bahwa rest berkurang setiap kali sebuah jenis koin selesai dipakai.",
      en: "Greedy takes as many of the largest coin as it can, then moves to the next coin. 68 = 2×25 + 1×10 + 1×5 + 3×1. Remember that rest goes down after each coin type is used.",
    },
    task: {
      type: "output",
      code: `let rest = 68;
for (const coin of [25, 10, 5, 1]) {
  const count = Math.floor(rest / coin);
  console.log(coin, count);
  rest -= count * coin;
}`,
    },
  },
  {
    ...base,
    id: "greedy-1-counterexample",
    prompt: {
      id: "Koin yang tersedia bernilai 4, 3, dan 1, masing-masing tanpa batas. Untuk jumlah 6, greedy selalu mengambil koin terbesar yang masih muat. Berapa koin yang dipakai greedy, dan berapa koin paling sedikit yang mungkin?",
      en: "The coins are worth 4, 3 and 1, each without limit. For the amount 6, greedy always takes the largest coin that still fits. How many coins does greedy use, and what is the fewest possible?",
    },
    choices: [
      {
        prompt: { id: "Greedy dan paling sedikit", en: "Greedy and fewest" },
        options: [
          { id: "Greedy 2, paling sedikit 2", en: "Greedy 2, fewest 2" },
          { id: "Greedy 3, paling sedikit 2", en: "Greedy 3, fewest 2" },
          { id: "Greedy 3, paling sedikit 3", en: "Greedy 3, fewest 3" },
          { id: "Greedy 6, paling sedikit 2", en: "Greedy 6, fewest 2" },
        ],
      },
    ],
    explanation: {
      id: "Greedy mengambil 4, lalu 1 dan 1, jadi 3 koin. Padahal 3 + 3 hanya 2 koin. Pilihan yang terbaik saat ini tidak selalu menghasilkan jawaban terbaik secara keseluruhan.",
      en: "Greedy takes 4, then 1 and 1, so 3 coins. But 3 + 3 is only 2 coins. The best choice right now does not always lead to the best answer overall.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "greedy-1-cheapest",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setelah diurutkan, harga menjadi 2, 3, 5, 8. Tiga barang pertama menghabiskan 10, menyisakan 1. Barang berharga 8 tidak muat, dan break menghentikan loop.",
      en: "After sorting, the prices are 2, 3, 5, 8. The first three items cost 10 and leave 1. The item priced 8 does not fit, and break ends the loop.",
    },
    task: {
      type: "trace",
      code: `const prices = [5, 2, 8, 3];
prices.sort((a, b) => a - b);
let money = 11;
let bought = 0;
for (const price of prices) {
  if (price > money) break;
  money -= price;
  bought++;
}
console.log(bought);`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["price", "money", "bought"] },
        { line: 8, visit: 3, variables: ["price", "money", "bought"] },
      ],
    },
  },
  {
    ...base,
    id: "greedy-1-ratio-fails",
    prompt: predict,
    explanation: {
      id: "Barang A punya nilai per berat tertinggi, jadi diambil dulu. Sisa kapasitas 4 tidak cukup untuk B atau C. Total 30, padahal B + C bernilai 40, sehingga greedy gagal saat barang harus diambil utuh.",
      en: "Item A has the highest value per weight, so it is taken first. The remaining capacity 4 is too small for B or C. The total is 30, while B + C are worth 40, so greedy fails when items must be taken whole.",
    },
    task: {
      type: "output",
      code: `const items = [
  { name: "B", weight: 5, value: 20 },
  { name: "A", weight: 6, value: 30 },
  { name: "C", weight: 5, value: 20 },
];
items.sort((x, y) => y.value / y.weight - x.value / x.weight);
let room = 10;
let total = 0;
for (const item of items) {
  if (item.weight > room) continue;
  console.log(item.name);
  room -= item.weight;
  total += item.value;
}
console.log(total, room);`,
    },
  },
  {
    ...base,
    id: "greedy-1-coin-cost",
    prompt: {
      id: "work(n) membayar jumlah n dengan koin 5 dan 1, koin terbesar dulu. Hitung hanya pemanggilan console.log(), yaitu satu per koin. Berapa jumlahnya untuk n = 13, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) pays the amount n with coins 5 and 1, largest coin first. Count only the console.log() calls, one per coin. How many are there for n = 13, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada floor(n / 5) koin 5 dan n - 5 × floor(n / 5) koin 1. Jumlahnya n - 4 × floor(n / 5). Nilainya naik turun, tetapi secara keseluruhan tumbuh linear, kira-kira n / 5.",
      en: "There are floor(n / 5) coins of 5 and n - 5 × floor(n / 5) coins of 1. The total is n - 4 × floor(n / 5). The value goes up and down, but overall it grows linearly, about n / 5.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  let rest = n;
  for (const coin of [5, 1]) {
    while (rest >= coin) {
      console.log("coin", coin);
      rest -= coin;
    }
  }
}`,
      call: "work(n)",
      n: 13,
      formula: "n-4*floor(n/5)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "greedy-1-fill-bag",
    prompt: {
      id: "Sebuah tas memuat capacity kg. Setiap elemen goods adalah [hargaPerKg, kg], dengan angka bulat tidak negatif. Kamu boleh mengambil sebagian dari sebuah barang, dalam kg bulat. Tulis bestValue(goods, capacity) yang mengembalikan nilai total terbesar yang bisa dibawa. Tas boleh tidak penuh.",
      en: "A bag holds capacity kg. Every element of goods is [pricePerKg, kg], with whole numbers that are not negative. You may take part of an item, in whole kg. Write bestValue(goods, capacity), which returns the largest total value you can carry. The bag does not have to be full.",
    },
    starter: `function bestValue(goods: number[][], capacity: number): number {

}`,
    solution: `function bestValue(goods: number[][], capacity: number): number {
  const sorted = [...goods].sort((a, b) => b[0] - a[0]);
  let room = capacity;
  let total = 0;
  for (const [price, kg] of sorted) {
    const take = Math.min(kg, room);
    total += take * price;
    room -= take;
  }
  return total;
}`,
    explanation: {
      id: "Ambil harga per kg tertinggi lebih dulu. Karena barang boleh dipecah, menukar 1 kg murah dengan 1 kg mahal tidak pernah merugikan, jadi greedy di sini benar. Yang diurutkan adalah harga per kg, bukan berat.",
      en: "Take the highest price per kg first. Because items can be split, swapping 1 kg of a cheap one for 1 kg of an expensive one never hurts, so greedy is correct here. Sort by price per kg, not by weight.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestValue([[2, 5], [7, 3], [4, 4]], 6)", expected: "33" },
        { call: "bestValue([[3, 2]], 10)", expected: "6" },
        { call: "bestValue([], 5)", expected: "0", hidden: true },
        { call: "bestValue([[9, 4]], 0)", expected: "0", hidden: true },
        { call: "bestValue([[5, 2], [5, 2], [1, 9]], 5)", expected: "21", hidden: true },
        { call: "bestValue([[1, 1], [10, 0], [6, 8]], 3)", expected: "18", hidden: true },
      ],
    },
  },
];

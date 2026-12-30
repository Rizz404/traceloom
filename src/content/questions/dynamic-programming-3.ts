import type { Question } from "../types";

const base = { version: 1, level: "dynamic-programming-3" };

export const dynamicProgramming3: Question[] = [
  {
    ...base,
    id: "dynamic-programming-3-knapsack-trace",
    prompt: {
      id: "Setiap barang hanya boleh diambil sekali. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1, 2].",
      en: "Each item may be taken only once. Fill in the variables right after the given line has run. Write arrays like [0, 1, 2].",
    },
    explanation: {
      id: "cap berjalan turun, sehingga best[cap - weight] masih nilai sebelum barang ini dipakai. Barang pertama mengisi 3 mulai kapasitas 2. Barang kedua mengubah kapasitas 5 menjadi 3 + 4 = 7.",
      en: "cap goes downward, so best[cap - weight] still holds the value from before this item. The first item fills 3 from capacity 2 up. The second item turns capacity 5 into 3 + 4 = 7.",
    },
    task: {
      type: "trace",
      code: `const weights = [2, 3];
const values = [3, 4];
const best = [0, 0, 0, 0, 0, 0];
for (let i = 0; i < 2; i++) {
  for (let cap = 5; cap >= weights[i]; cap--) {
    best[cap] = Math.max(best[cap], best[cap - weights[i]] + values[i]);
  }
}`,
      checkpoints: [
        { line: 6, visit: 4, variables: ["cap", "best"] },
        { line: 6, visit: 5, variables: ["cap", "best"] },
        { line: 6, visit: 7, variables: ["cap", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-direction",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Saat cap naik, best[2] yang baru diisi dipakai lagi oleh best[4], jadi barang itu terambil dua kali. Saat cap turun, best[cap - 2] masih nilai lama, jadi barang hanya terambil sekali.",
      en: "When cap goes up, the freshly filled best[2] is used again by best[4], so the item is taken twice. When cap goes down, best[cap - 2] is still the old value, so the item is taken only once.",
    },
    task: {
      type: "output",
      code: `const up = [0, 0, 0, 0, 0];
for (let cap = 2; cap <= 4; cap++) {
  up[cap] = Math.max(up[cap], up[cap - 2] + 3);
}
const down = [0, 0, 0, 0, 0];
for (let cap = 4; cap >= 2; cap--) {
  down[cap] = Math.max(down[cap], down[cap - 2] + 3);
}
console.log(up.join(" "));
console.log(down.join(" "));`,
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-common",
    prompt: {
      id: "dp[i][j] adalah panjang common subsequence terpanjang dari i karakter pertama teks A dan j karakter pertama teks B. Subsequence boleh melompati karakter tetapi urutannya tetap.",
      en: "dp[i][j] is the length of the longest common subsequence of the first i characters of text A and the first j characters of text B. A subsequence may skip characters but keeps their order.",
    },
    choices: [
      {
        prompt: { id: "Panjangnya untuk \"garden\" dan \"grain\"", en: "The length for \"garden\" and \"grain\"" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
      {
        prompt: {
          id: "dp[i][j] saat karakter terakhir keduanya berbeda",
          en: "dp[i][j] when the two last characters differ",
        },
        options: [
          { id: "dp[i - 1][j - 1] + 1", en: "dp[i - 1][j - 1] + 1" },
          { id: "0", en: "0" },
          { id: "max(dp[i - 1][j], dp[i][j - 1])", en: "max(dp[i - 1][j], dp[i][j - 1])" },
        ],
      },
    ],
    explanation: {
      id: "Contoh subsequence terpanjang adalah \"grn\" atau \"gan\", panjangnya 3. Jika karakter terakhir berbeda, salah satunya tidak dipakai, jadi ambil yang terbaik dari dua pilihan itu. Nilai 0 hanya berlaku untuk substring yang harus bersambung.",
      en: "Longest examples are \"grn\" or \"gan\", of length 3. When the last characters differ, one of them is unused, so take the better of those two options. A value of 0 applies only to substrings, which must be contiguous.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "dynamic-programming-3-fewest-coins",
    prompt: {
      id: "fewestCoins(coins, amount) harus mengembalikan jumlah koin paling sedikit yang totalnya tepat amount, atau -1 jika tidak bisa. Setiap jenis koin boleh dipakai berkali-kali. Nilai koin bulat positif, coins boleh kosong, dan 0 ≤ amount ≤ 300. Waktunya harus O(amount × jumlah jenis koin).",
      en: "fewestCoins(coins, amount) must return the smallest number of coins that add up to exactly amount, or -1 when impossible. Each coin value may be used many times. Coin values are positive integers, coins may be empty, and 0 ≤ amount ≤ 300. It must run in O(amount × number of coin values).",
    },
    starter: `function fewestCoins(coins: number[], amount: number): number {
  let left = amount;
  let used = 0;
  for (const coin of [...coins].sort((a, b) => b - a)) {
    while (left >= coin) {
      left -= coin;
      used++;
    }
  }
  return left === 0 ? used : -1;
}`,
    solution: `function fewestCoins(coins: number[], amount: number): number {
  const dp = [0];
  for (let total = 1; total <= amount; total++) {
    let best = Infinity;
    for (const coin of coins) {
      if (coin <= total) best = Math.min(best, dp[total - coin] + 1);
    }
    dp.push(best);
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
    explanation: {
      id: "Serakah mengambil koin terbesar lebih dulu bisa salah, misalnya 6 dari 4, 3, 1. dp[total] mencoba setiap koin sebagai koin terakhir dan mengambil yang paling hemat.",
      en: "Greedily taking the largest coin first can be wrong, for example 6 from 4, 3, 1. dp[total] tries every coin as the last one and keeps the cheapest.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestCoins([1, 3, 4], 6)", expected: "2" },
        { call: "fewestCoins([5], 3)", expected: "-1" },
        { call: "fewestCoins([2], 0)", expected: "0", hidden: true },
        { call: "fewestCoins([], 4)", expected: "-1", hidden: true },
        { call: "fewestCoins([7, 10, 1], 14)", expected: "2", hidden: true },
        { call: "fewestCoins([2, 5, 9], 300)", expected: "35", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-knapsack-cost",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 5, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 5, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada n barang, dan tiap barang memeriksa 2n kapasitas. Totalnya 2n^2. Biaya knapsack bergantung pada jumlah barang kali kapasitas, dan di sini kapasitas ikut tumbuh bersama n.",
      en: "There are n items and each one checks 2n capacities. The total is 2n^2. Knapsack cost is items times capacity, and here the capacity grows with n.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const best: number[] = Array(2 * n + 1).fill(0);
  for (let item = 0; item < n; item++) {
    for (let cap = 2 * n; cap >= 1; cap--) {
      console.log(item, cap);
      best[cap] = Math.max(best[cap], best[cap - 1] + 1);
    }
  }
}`,
      call: "work(n)",
      n: 5,
      formula: "2n^2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "dynamic-programming-3-increasing",
    prompt: {
      id: "longestRise(xs) harus mengembalikan panjang subsequence terpanjang yang naik tegas (setiap nilai lebih besar dari sebelumnya). Elemennya tidak perlu bersebelahan. xs boleh kosong. Waktunya harus O(n²) atau lebih baik.",
      en: "longestRise(xs) must return the length of the longest strictly increasing subsequence (each value larger than the one before). The elements need not be adjacent. xs may be empty. It must run in O(n²) or better.",
    },
    starter: `function longestRise(xs: number[]): number {
  let best = 0;
  let run = 0;
  for (let i = 0; i < xs.length; i++) {
    run = i > 0 && xs[i] > xs[i - 1] ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
}`,
    solution: `function longestRise(xs: number[]): number {
  const dp: number[] = [];
  let best = 0;
  for (let i = 0; i < xs.length; i++) {
    dp.push(1);
    for (let j = 0; j < i; j++) {
      if (xs[j] < xs[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
    best = Math.max(best, dp[i]);
  }
  return best;
}`,
    explanation: {
      id: "dp[i] adalah panjang terbaik yang berakhir di xs[i]. Ia melanjutkan yang terbaik dari semua elemen sebelumnya yang lebih kecil. Kode awal hanya menghitung deretan yang bersebelahan.",
      en: "dp[i] is the best length ending at xs[i]. It extends the best one among all smaller earlier elements. The starting code only counts adjacent runs.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestRise([3, 1, 4, 2, 5])", expected: "3" },
        { call: "longestRise([5, 4, 3])", expected: "1" },
        { call: "longestRise([])", expected: "0", hidden: true },
        { call: "longestRise([2, 2, 2])", expected: "1", hidden: true },
        { call: "longestRise([-5, -1, -3, 0])", expected: "3", hidden: true },
        { call: "longestRise(Array.from({ length: 40 }, (_, i) => i))", expected: "40", hidden: true },
      ],
    },
  },
];

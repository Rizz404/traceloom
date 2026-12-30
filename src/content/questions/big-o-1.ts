import type { Growth } from "@/grading";
import type { Localized, Question } from "../types";

const base = { version: 1, level: "big-o-1" };

function count(
  id: string,
  n: number,
  formula: string,
  growth: Growth,
  body: string,
  explanation: Localized,
): Question {
  return {
    ...base,
    id: `big-o-1-${id}`,
    prompt: {
      id: `Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumus tepatnya, dan bagaimana pertumbuhannya?`,
      en: `Count only the console.log() calls when work(n) is called once. How many are there for n = ${n}, what is the exact formula, and how does it grow?`,
    },
    explanation,
    task: {
      type: "complexity",
      code: `function work(n: number): void {\n${body}\n}`,
      call: "work(n)",
      n,
      formula,
      growth,
    },
  };
}

export const bigO1: Question[] = [
  {
    ...base,
    id: "big-o-1-simplify",
    prompt: {
      id: "Sebuah program melakukan tepat 5n² + 300n + 20 langkah. Apa Big O yang paling ketat?",
      en: "A program does exactly 5n² + 300n + 20 steps. What is the tightest Big O?",
    },
    choices: [
      {
        prompt: { id: "Big O", en: "Big O" },
        options: [
          { id: "O(n)", en: "O(n)" },
          { id: "O(300n)", en: "O(300n)" },
          { id: "O(n²)", en: "O(n²)" },
          { id: "O(5n² + 300n)", en: "O(5n² + 300n)" },
        ],
      },
    ],
    explanation: {
      id: "Suku n² tumbuh paling cepat, jadi 300n dan 20 dibuang, lalu konstanta 5 juga dibuang. Angka 300 memang besar, tetapi begitu n cukup besar, 5n² jauh melampaui 300n.",
      en: "The n² term grows fastest, so 300n and 20 are dropped, and then the factor 5 is dropped too. 300 is a large number, but once n is big enough, 5n² is far beyond 300n.",
    },
    task: { type: "choice", answers: [2] },
  },
  count(
    "three-per-item",
    10,
    "3n+4",
    "linear",
    `  console.log("start");
  for (let i = 0; i < n; i++) {
    console.log("read", i);
    console.log("check", i);
    console.log("save", i);
  }
  console.log("sum");
  console.log("report");
  console.log("end");`,
    {
      id: "Tiga log di dalam loop berjalan n kali, lalu ada empat log di luar. Rumus tepatnya 3n + 4. Untuk Big O, konstanta 3 dan 4 dibuang, sehingga menjadi O(n).",
      en: "The three logs inside the loop run n times, and there are four logs outside it. The exact formula is 3n + 4. For Big O the constants 3 and 4 are dropped, which gives O(n).",
    },
  ),
  count(
    "halving",
    16,
    "floor(log n)+1",
    "logarithmic",
    `  for (let left = n; left > 0; left = Math.floor(left / 2)) {
    console.log(left);
  }`,
    {
      id: "Untuk n = 16, yang dicetak adalah 16, 8, 4, 2, 1, jadi 5 log. Setiap putaran membagi dua, sehingga jumlahnya floor(log n) + 1 dan tumbuh O(log n). Jangan lupa putaran saat left bernilai 1.",
      en: "For n = 16 it prints 16, 8, 4, 2, 1, so 5 logs. Each turn halves the value, so the count is floor(log n) + 1 and grows as O(log n). Do not forget the turn where left is 1.",
    },
  ),
  {
    ...base,
    id: "big-o-1-crossover",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Untuk n = 10, 100n lebih besar daripada n². Keduanya sama di n = 100, lalu n² jauh lebih besar di n = 1000. Itu sebabnya konstanta boleh dibuang untuk n besar, walaupun pada input kecil konstanta tetap berpengaruh.",
      en: "For n = 10, 100n is larger than n². They are equal at n = 100, and n² is far larger at n = 1000. That is why constants can be dropped for large n, although they still matter on small inputs.",
    },
    task: {
      type: "output",
      code: `for (let n = 10; n <= 1000; n *= 10) {
  console.log(100 * n, n * n);
}`,
    },
  },
  {
    ...base,
    id: "big-o-1-upper-bound",
    prompt: {
      id: "Sebuah program melakukan tepat 2n + 1 langkah. Pernyataan mana yang benar?",
      en: "A program does exactly 2n + 1 steps. Which statement is true?",
    },
    choices: [
      {
        prompt: { id: "Pernyataan", en: "Statement" },
        options: [
          {
            id: "O(n²) salah, karena program ini tidak punya loop bersarang",
            en: "O(n²) is false, because the program has no nested loop",
          },
          {
            id: "O(n²) benar sebagai batas atas, tetapi O(n) lebih ketat dan lebih berguna",
            en: "O(n²) is true as an upper bound, but O(n) is tighter and more useful",
          },
          { id: "O(1) benar, karena 1 adalah konstanta", en: "O(1) is true, because 1 is a constant" },
          {
            id: "Hanya O(2n + 1) yang boleh ditulis",
            en: "Only O(2n + 1) may be written",
          },
        ],
      },
    ],
    explanation: {
      id: "Big O adalah batas atas, jadi sesuatu yang tumbuh tidak lebih cepat dari n juga tidak lebih cepat dari n². Kita tetap menyebut batas yang paling ketat karena informasinya paling banyak. O(1) salah karena 2n + 1 terus naik.",
      en: "Big O is an upper bound, so something that grows no faster than n also grows no faster than n². We still name the tightest bound because it says the most. O(1) is false because 2n + 1 keeps rising.",
    },
    task: { type: "choice", answers: [1] },
  },
  count(
    "n-log-n",
    8,
    "n*floor(log n)",
    "linearithmic",
    `  for (let i = 0; i < n; i++) {
    for (let size = n; size > 1; size = Math.floor(size / 2)) {
      console.log(i, size);
    }
  }`,
    {
      id: "Loop luar berjalan n kali. Loop dalam membagi dua sampai 1, jadi berjalan floor(log n) kali. Hasil kalinya tumbuh O(n log n), bukan O(n²), walaupun loopnya bersarang.",
      en: "The outer loop runs n times. The inner loop halves until 1, so it runs floor(log n) times. The product grows as O(n log n), not O(n²), even though the loops are nested.",
    },
  ),
];

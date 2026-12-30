import type { Question } from "../types";

const base = { version: 1, level: "dynamic-programming-1" };

export const dynamicProgramming1: Question[] = [
  {
    ...base,
    id: "dynamic-programming-1-fill",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "Fill in the variables right after the given line has run. Write arrays like [1, 2].",
    },
    explanation: {
      id: "Setiap isi baru adalah isi sebelumnya ditambah dua kali isi dua langkah ke belakang. Hasilnya 3, 5, 11, lalu 21. Kesalahan umum adalah lupa mengalikan 2.",
      en: "Each new entry is the previous one plus twice the one two steps back. The results are 3, 5, 11 and then 21. A common mistake is forgetting the factor of 2.",
    },
    task: {
      type: "trace",
      code: `const dp = [1, 1];
for (let i = 2; i <= 5; i++) {
  dp[i] = dp[i - 1] + 2 * dp[i - 2];
}`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["i", "dp"] },
        { line: 3, visit: 2, variables: ["i", "dp"] },
        { line: 3, visit: 4, variables: ["i", "dp"] },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-1-transition",
    prompt: {
      id: "Kamu naik tangga dengan langkah 1, 2, atau 3 anak tangga. dp[i] adalah banyaknya cara mencapai anak tangga i (urutan langkah penting), dengan dp[0] = 1 dan indeks negatif bernilai 0.",
      en: "You climb stairs taking 1, 2 or 3 steps at a time. dp[i] is the number of ways to reach step i (the order of moves matters), with dp[0] = 1 and negative indexes counting as 0.",
    },
    choices: [
      {
        prompt: { id: "Transition untuk i ≥ 1", en: "Transition for i ≥ 1" },
        options: [
          { id: "dp[i - 1] + 3", en: "dp[i - 1] + 3" },
          { id: "dp[i - 1] + dp[i - 2] + dp[i - 3]", en: "dp[i - 1] + dp[i - 2] + dp[i - 3]" },
          { id: "3 * dp[i - 1]", en: "3 * dp[i - 1]" },
        ],
      },
      {
        prompt: { id: "Nilai dp[4]", en: "Value of dp[4]" },
        options: [
          { id: "7", en: "7" },
          { id: "5", en: "5" },
          { id: "8", en: "8" },
        ],
      },
    ],
    explanation: {
      id: "Langkah terakhir panjangnya 1, 2, atau 3, jadi jumlahkan cara mencapai i - 1, i - 2, dan i - 3. Nilainya 1, 1, 2, 4, 7, sehingga dp[4] = 7.",
      en: "The last move has length 1, 2 or 3, so add the ways to reach i - 1, i - 2 and i - 3. The values are 1, 1, 2, 4, 7, so dp[4] = 7.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "dynamic-programming-1-stones",
    prompt: {
      id: "Kamu berdiri di batu pertama dan harus sampai ke batu terakhir. Setiap lompatan maju 1 atau 2 batu. Kamu membayar cost setiap batu yang kamu injak, termasuk batu pertama dan terakhir. minCost(cost) harus mengembalikan total termurah, atau 0 untuk array kosong. cost boleh negatif. Waktunya harus O(n).",
      en: "You stand on the first stone and must reach the last one. Each jump moves 1 or 2 stones forward. You pay the cost of every stone you stand on, including the first and the last. minCost(cost) must return the cheapest total, or 0 for an empty array. Costs may be negative. It must run in O(n).",
    },
    starter: `function minCost(cost: number[]): number {
  return 0;
}`,
    solution: `function minCost(cost: number[]): number {
  if (cost.length === 0) return 0;
  const dp = [cost[0]];
  for (let i = 1; i < cost.length; i++) {
    const before = i >= 2 ? Math.min(dp[i - 1], dp[i - 2]) : dp[i - 1];
    dp.push(before + cost[i]);
  }
  return dp[dp.length - 1];
}`,
    explanation: {
      id: "State dp[i] adalah biaya termurah untuk berdiri di batu i. Kamu datang dari i - 1 atau i - 2, jadi ambil yang lebih murah lalu tambah cost[i]. Memilih batu termurah berikutnya secara serakah bisa salah.",
      en: "The state dp[i] is the cheapest cost to stand on stone i. You came from i - 1 or i - 2, so take the cheaper one and add cost[i]. Greedily picking the cheapest next stone can be wrong.",
    },
    task: {
      type: "code",
      tests: [
        { call: "minCost([1, 100, 1, 1])", expected: "3" },
        { call: "minCost([5, 1, 2])", expected: "7" },
        { call: "minCost([])", expected: "0", hidden: true },
        { call: "minCost([4])", expected: "4", hidden: true },
        { call: "minCost([3, -2, 5])", expected: "6", hidden: true },
        { call: "minCost(Array(60).fill(1))", expected: "31", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-1-skip-neighbor",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "take adalah nilai jika koin i diambil, sehingga tetangganya dilewati. dp[i] memilih yang lebih besar antara take dan dp[i - 1]. Pada i = 2 nilai lama 7 menang atas take 6.",
      en: "take is the value if coin i is taken, which skips its neighbor. dp[i] keeps the larger of take and dp[i - 1]. At i = 2 the old value 7 beats take, which is 6.",
    },
    task: {
      type: "output",
      code: `const coins = [4, 7, 2, 9];
const dp = [coins[0], Math.max(coins[0], coins[1])];
for (let i = 2; i < coins.length; i++) {
  const take = dp[i - 2] + coins[i];
  dp.push(Math.max(dp[i - 1], take));
  console.log(i, take, dp[i]);
}
console.log(dp.join(","));`,
    },
  },
  {
    ...base,
    id: "dynamic-programming-1-table-cost",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 10, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 10, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Loop luar mengisi state 2 sampai n, yaitu n - 1 state. Tiap state melihat dua pendahulu. Totalnya 2n - 2, linear, karena banyak transition per state tetap.",
      en: "The outer loop fills states 2 to n, which is n - 1 states. Each state looks at two predecessors. The total is 2n - 2, linear, because the number of transitions per state is fixed.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const dp = [1, 1];
  for (let i = 2; i <= n; i++) {
    dp[i] = 0;
    for (const back of [1, 2]) {
      console.log(i, back);
      dp[i] += dp[i - back];
    }
  }
}`,
      call: "work(n)",
      n: 10,
      formula: "2n - 2",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "dynamic-programming-1-broken-steps",
    prompt: {
      id: "Kamu mulai di anak tangga 0 dan naik ke anak tangga n dengan langkah 1 atau 2. Anak tangga yang ada di broken tidak boleh diinjak. ways(n, broken) harus mengembalikan banyaknya cara (urutan langkah penting). 0 ≤ n ≤ 60, broken berisi nomor dari 1 sampai n. Untuk n = 0 hasilnya 1. Waktunya harus polynomial, bukan mencoba setiap jalur.",
      en: "You start at step 0 and climb to step n taking 1 or 2 steps at a time. Steps listed in broken must not be stepped on. ways(n, broken) must return the number of ways (the order of moves matters). 0 ≤ n ≤ 60, and broken holds numbers from 1 to n. For n = 0 the result is 1. It must run in polynomial time, not try every path.",
    },
    starter: `function ways(n: number, broken: number[]): number {
  return 0;
}`,
    solution: `function ways(n: number, broken: number[]): number {
  const bad = new Set(broken);
  const dp = [1];
  for (let i = 1; i <= n; i++) {
    if (bad.has(i)) dp.push(0);
    else dp.push(dp[i - 1] + (i >= 2 ? dp[i - 2] : 0));
  }
  return dp[n];
}`,
    explanation: {
      id: "dp[i] adalah banyaknya cara berdiri di i. Anak tangga rusak bernilai 0, sehingga tidak meneruskan cara apa pun. Selain itu jumlahkan dp[i - 1] dan dp[i - 2].",
      en: "dp[i] is the number of ways to stand on step i. A broken step is 0, so it passes no ways on. Otherwise add dp[i - 1] and dp[i - 2].",
    },
    task: {
      type: "code",
      tests: [
        { call: "ways(4, [])", expected: "5" },
        { call: "ways(4, [2])", expected: "1" },
        { call: "ways(0, [])", expected: "1", hidden: true },
        { call: "ways(5, [5])", expected: "0", hidden: true },
        { call: "ways(5, [1, 2])", expected: "0", hidden: true },
        { call: "ways(60, [])", expected: "2504730781961", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dynamic-programming-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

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
  {
    ...base,
    id: "dynamic-programming-1-two-variables",
    prompt: predict,
    ...varying(
      [2, 3],
      (int) => [int(1, 5), int(1, 5)],
      ([a, b]) => ({
        explanation: {
          id: `Dua variabel cukup, karena nilai baru hanya butuh dua nilai terakhir. next dihitung dulu, baru prev dan curr digeser. Deretnya ${a}, ${b}, ${a + b}, ${a + 2 * b}, ${2 * a + 3 * b}, ${3 * a + 5 * b}, dan tiap baris output memuat dua nilai terakhir.`,
          en: `Two variables are enough, because a new value only needs the last two. next is computed first, then prev and curr move forward. The sequence is ${a}, ${b}, ${a + b}, ${a + 2 * b}, ${2 * a + 3 * b}, ${3 * a + 5 * b}, and each output line holds the last two values.`,
        },
        task: {
          type: "output",
          code: `let prev = ${a};
let curr = ${b};
for (let i = 2; i <= 5; i++) {
  const next = prev + curr;
  prev = curr;
  curr = next;
  console.log(prev, curr);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "dynamic-programming-1-fence",
    prompt: {
      id: "Tiang pagar berjajar dicat dengan k warna, dan tidak boleh ada tiga tiang berurutan yang warnanya sama. same adalah banyaknya cara yang dua tiang terakhirnya sewarna, diff yang lainnya. Satu tiang saja dihitung sebagai diff. Tulis semua output program, satu baris per console.log().",
      en: "Fence posts in a row are painted with k colors, and no three posts in a row may have the same color. same counts the ways whose last two posts match, diff counts the others. A single post counts as diff. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [3, 4],
      (int) => [int(3, 10), int(4, 6)],
      ([k, n]) => {
        let same = 0;
        let diff = k;
        for (let i = 2; i <= n; i++) [same, diff] = [diff, (same + diff) * (k - 1)];
        return {
          explanation: {
            id: `Tiang baru boleh sewarna dengan tiang sebelumnya hanya jika dua tiang terakhir tadi beda, jadi same baru adalah diff lama. Warna lain (k - 1 pilihan) boleh setelah keadaan apa pun. Totalnya ${same + diff}, bukan ${k ** n}, karena ${k ** n} ikut menghitung tiga tiang sewarna. Kesalahan umum adalah mengisi same dengan diff yang sudah baru.`,
            en: `A new post may match the one before it only if the last two were different, so the new same is the old diff. Another color (k - 1 choices) may follow either case. The total is ${same + diff}, not ${k ** n}, because ${k ** n} also counts three matching posts. A common mistake is to fill same with the already updated diff.`,
          },
          task: {
            type: "output",
            code: `const k = ${k};
let same = 0;
let diff = k;
for (let i = 2; i <= ${n}; i++) {
  const before = diff;
  diff = (same + diff) * (k - 1);
  same = before;
  console.log(i, same, diff);
}
console.log(same + diff);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "dynamic-programming-1-short-loop",
    prompt: predict,
    ...varying(
      [3, 6],
      (int) => [int(2, 5), int(4, 9)],
      ([c, n]) => {
        const dp = [1, c];
        for (let i = 2; i < n; i++) dp.push(dp[i - 1] + dp[i - 2]);
        return {
          explanation: {
            id: `Kondisi i < ${n} membuat loop berhenti di i = ${n - 1}. dp[${n - 1}] berisi ${dp[n - 1]}, tetapi dp[${n}] tidak pernah dihitung dan tetap 0. Untuk mengisi dp[${n}], kondisinya harus i <= ${n}.`,
            en: `The condition i < ${n} stops the loop at i = ${n - 1}. dp[${n - 1}] holds ${dp[n - 1]}, but dp[${n}] is never computed and stays 0. To fill dp[${n}] the condition must be i <= ${n}.`,
          },
          task: {
            type: "output",
            code: `const n = ${n};
const dp: number[] = Array(n + 1).fill(0);
dp[0] = 1;
dp[1] = ${c};
for (let i = 2; i < n; i++) {
  dp[i] = dp[i - 1] + dp[i - 2];
}
console.log(dp[n - 1]);
console.log(dp[n]);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "dynamic-programming-1-halve",
    prompt: {
      id: "dp[i] adalah langkah paling sedikit untuk mengubah i menjadi 1. Satu langkah adalah mengurangi 1, atau membagi 2 jika habis dibagi. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "dp[i] is the fewest moves that turn i into 1. A move subtracts 1, or divides by 2 when the number divides evenly. Fill in the variables right after the given line has run. Write arrays like [1, 2].",
    },
    explanation: {
      id: "Setiap i mulai dari pilihan kurangi 1. Jika i genap, pilihan bagi 2 dibandingkan. Di i = 4, 6, dan 8 membagi lebih hemat, sehingga nilainya 2, 3, dan 3.",
      en: "Every i starts with the subtract 1 option. When i is even, the divide by 2 option is compared with it. At i = 4, 6 and 8 dividing is cheaper, so the values are 2, 3 and 3.",
    },
    task: {
      type: "trace",
      code: `const dp: number[] = Array(9).fill(0);
for (let i = 2; i <= 8; i++) {
  dp[i] = dp[i - 1] + 1;
  if (i % 2 === 0) {
    dp[i] = Math.min(dp[i], dp[i / 2] + 1);
  }
}`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["i", "dp"] },
        { line: 5, visit: 3, variables: ["i", "dp"] },
        { line: 5, visit: 4, variables: ["i", "dp"] },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-1-ticket",
    prompt: {
      id: "Kamu naik bus setiap hari. single adalah harga tiket 1 hari, pass adalah harga tiket untuk 3 hari berturut-turut. dp[i] adalah biaya termurah untuk hari 1 sampai i. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1].",
      en: "You ride the bus every day. single is the price of a 1 day ticket, pass is the price of a ticket for 3 days in a row. dp[i] is the cheapest cost for days 1 to i. Fill in the variables right after the given line has run. Write arrays like [0, 1].",
    },
    ...varying(
      [5, 8],
      (int) => {
        const s = int(4, 9);
        return [s, s + int(1, s - 1)];
      },
      ([s, p]) => ({
        explanation: {
          id: `Hari terakhir ditutup tiket 1 hari (dp[i - 1] + ${s}) atau tiket 3 hari (dp[i - 3] + ${p}, dengan indeks paling kecil 0). Tabelnya 0, ${s}, ${p}, ${p}, ${p + s}, ${2 * p}. Kesalahan umum adalah selalu membeli tiket 1 hari.`,
          en: `The last day is covered by a 1 day ticket (dp[i - 1] + ${s}) or by a 3 day ticket (dp[i - 3] + ${p}, with the index no lower than 0). The table is 0, ${s}, ${p}, ${p}, ${p + s}, ${2 * p}. A common mistake is to always buy 1 day tickets.`,
        },
        task: {
          type: "trace",
          code: `const single = ${s};
const pass = ${p};
const dp = [0];
for (let i = 1; i <= 5; i++) {
  dp[i] = Math.min(dp[i - 1] + single, dp[Math.max(0, i - 3)] + pass);
}`,
          checkpoints: [
            { line: 5, visit: 2, variables: ["i", "dp"] },
            { line: 5, visit: 4, variables: ["i", "dp"] },
            { line: 5, visit: 5, variables: ["i", "dp"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "dynamic-programming-1-keep",
    prompt: {
      id: "Tabel dp diisi dari indeks kecil ke besar. Kamu ingin mengganti tabel dengan beberapa variabel saja, dan hanya jawaban terakhir yang dibutuhkan.",
      en: "A table dp is filled from low indexes to high. You want to replace the table with a few variables, and only the final answer is needed.",
    },
    choices: [
      {
        prompt: { id: "Untuk dp[i] = dp[i - 1] + dp[i - 3], berapa nilai sebelumnya yang harus disimpan?", en: "For dp[i] = dp[i - 1] + dp[i - 3], how many earlier values must be kept?" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "1", en: "1" },
        ],
      },
      {
        prompt: { id: "Transition mana yang tidak cukup dengan jumlah variabel yang tetap?", en: "Which transition cannot work with a fixed number of variables?" },
        options: [
          { id: "dp[i] = Math.max(dp[i - 1], dp[i - 2] + x[i])", en: "dp[i] = Math.max(dp[i - 1], dp[i - 2] + x[i])" },
          { id: "dp[i] = 2 * dp[i - 1] + 1", en: "dp[i] = 2 * dp[i - 1] + 1" },
          { id: "dp[i] = dp[i - 1] + dp[Math.floor(i / 2)]", en: "dp[i] = dp[i - 1] + dp[Math.floor(i / 2)]" },
        ],
      },
    ],
    explanation: {
      id: "Yang disimpan adalah 3 nilai terakhir. dp[i - 2] tidak dipakai untuk dp[i], tetapi menjadi dp[i - 3] saat menghitung dp[i + 1]. Pada transition dengan dp[Math.floor(i / 2)], jarak ke sel yang dibaca makin jauh saat i membesar, jadi banyak nilai lama harus tetap disimpan.",
      en: "The last 3 values must be kept. dp[i - 2] is not used for dp[i], but it becomes dp[i - 3] when computing dp[i + 1]. With dp[Math.floor(i / 2)], the cell that is read falls further behind as i grows, so many old values must stay.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "dynamic-programming-1-missing-base",
    prompt: {
      id: "Program ini seharusnya menghitung cara naik 4 anak tangga dengan langkah 1 atau 2.",
      en: "This program should count the ways to climb 4 steps taking 1 or 2 steps at a time.",
    },
    code: `const n = 4;
const dp: number[] = Array(n + 1).fill(0);
dp[1] = 1;
for (let i = 2; i <= n; i++) {
  dp[i] = dp[i - 1] + dp[i - 2];
}
console.log(dp[n]);`,
    choices: [
      {
        prompt: { id: "Apa yang dicetak?", en: "What does it print?" },
        options: [
          { id: "5", en: "5" },
          { id: "0", en: "0" },
          { id: "3", en: "3" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang benar", en: "The right fix" },
        options: [
          { id: "tambahkan dp[0] = 1", en: "add dp[0] = 1" },
          { id: "mulai loop dari i = 1", en: "start the loop at i = 1" },
          { id: "cetak dp[n - 1]", en: "print dp[n - 1]" },
        ],
      },
    ],
    explanation: {
      id: "Kasus dasar dp[0] terlewat sehingga tetap 0. Tabelnya 0, 1, 1, 2, 3, padahal jawaban yang benar 5. Dengan dp[0] = 1 tabelnya 1, 1, 2, 3, 5.",
      en: "The base case dp[0] is missing, so it stays 0. The table is 0, 1, 1, 2, 3, while the right answer is 5. With dp[0] = 1 the table is 1, 1, 2, 3, 5.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "dynamic-programming-1-decode",
    prompt: {
      id: "Huruf disandikan A = 1, B = 2, sampai Z = 26. countDecodes(digits) harus mengembalikan banyaknya cara membaca string angka itu sebagai huruf. Angka 0 tidak bisa berdiri sendiri, dan pasangan seperti 06 tidak sah. String kosong hasilnya 0. Panjangnya paling banyak 40. Waktunya harus O(n).",
      en: "Letters are encoded A = 1, B = 2, up to Z = 26. countDecodes(digits) must return the number of ways to read the digit string as letters. A 0 cannot stand alone, and a pair such as 06 is not valid. An empty string gives 0. The length is at most 40. It must run in O(n).",
    },
    starter: `function countDecodes(digits: string): number {
  return 0;
}`,
    solution: `function countDecodes(digits: string): number {
  if (digits.length === 0) return 0;
  const dp = [1];
  for (let i = 1; i <= digits.length; i++) {
    let ways = digits[i - 1] !== "0" ? dp[i - 1] : 0;
    if (i >= 2) {
      const pair = Number(digits.slice(i - 2, i));
      if (pair >= 10 && pair <= 26) ways += dp[i - 2];
    }
    dp.push(ways);
  }
  return dp[digits.length];
}`,
    explanation: {
      id: "dp[i] adalah banyaknya cara membaca i angka pertama. Langkah terakhirnya satu angka (bukan 0) atau dua angka (10 sampai 26), jadi jumlahkan yang sah. Rekursi tanpa catatan mengulang soal yang sama terlalu banyak.",
      en: "dp[i] is the number of ways to read the first i digits. The last move is one digit (not 0) or two digits (10 to 26), so add the valid ones. Recursion without notes repeats the same work far too often.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'countDecodes("12")', expected: "2" },
        { call: 'countDecodes("226")', expected: "3" },
        { call: 'countDecodes("")', expected: "0", hidden: true },
        { call: 'countDecodes("100")', expected: "0", hidden: true },
        { call: 'countDecodes("2706")', expected: "0", hidden: true },
        { call: 'countDecodes("101")', expected: "1", hidden: true },
        { call: 'countDecodes("1".repeat(40))', expected: "165580141", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "dynamic-programming-1-product",
    prompt: {
      id: "maxProduct(nums) harus mengembalikan hasil kali terbesar dari deretan bersambung yang tidak kosong, atau 0 untuk array kosong. Panjangnya paling banyak 15, nilainya dari -10 sampai 10. Kode awal salah untuk sebagian input. Perbaiki.",
      en: "maxProduct(nums) must return the largest product of a non-empty contiguous stretch, or 0 for an empty array. There are at most 15 values, from -10 to 10. The starting code is wrong for some inputs. Fix it.",
    },
    starter: `function maxProduct(nums: number[]): number {
  if (nums.length === 0) return 0;
  let high = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    high = Math.max(nums[i], high * nums[i]);
    best = Math.max(best, high);
  }
  return best;
}`,
    solution: `function maxProduct(nums: number[]): number {
  if (nums.length === 0) return 0;
  let high = nums[0];
  let low = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const a = high * nums[i];
    const b = low * nums[i];
    high = Math.max(nums[i], a, b);
    low = Math.min(nums[i], a, b);
    best = Math.max(best, high);
  }
  return best;
}`,
    explanation: {
      id: "State yang hanya menyimpan hasil kali terbesar tidak cukup. Angka negatif mengubah hasil terkecil menjadi terbesar, jadi simpan keduanya di setiap posisi.",
      en: "A state that keeps only the largest product is not enough. A negative number turns the smallest product into the largest, so keep both at every position.",
    },
    task: {
      type: "code",
      tests: [
        { call: "maxProduct([2, 3, -2, 4])", expected: "6" },
        { call: "maxProduct([2, -3, -4])", expected: "24" },
        { call: "maxProduct([])", expected: "0", hidden: true },
        { call: "maxProduct([-5])", expected: "-5", hidden: true },
        { call: "maxProduct([0, -2, 0])", expected: "0", hidden: true },
        { call: "maxProduct([-2, 3, -4])", expected: "24", hidden: true },
        { call: "maxProduct([-2, -3, -3])", expected: "9", hidden: true },
      ],
    },
  },
];

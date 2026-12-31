import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "looping-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const looping1: Question[] = [
  {
    ...base,
    id: "looping-1-step-three",
    prompt: predict,
    explanation: {
      id: "i bernilai 1, 4, lalu 7. Kondisi i <= 7 masih benar saat i sama dengan 7, jadi 7 ikut dicetak. Log Count berada di luar loop, jadi hanya muncul sekali dengan nilai 3.",
      en: "i is 1, 4 and then 7. The condition i <= 7 is still true when i equals 7, so 7 is printed too. The Count log is outside the loop, so it appears once with the value 3.",
    },
    task: {
      type: "output",
      code: `let count = 0;
for (let i = 1; i <= 7; i += 3) {
  console.log(i);
  count++;
}
console.log("Count", count);`,
    },
  },
  {
    ...base,
    id: "looping-1-add-or-count",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `let a = 0;
let b = 0;
for (let i = 1; i < 4; i++) {
  a += i;
  b++;
}
console.log(a, b);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "10 4", en: "10 4" },
          { id: "6 6", en: "6 6" },
          { id: "6 3", en: "6 3" },
          { id: "3 3", en: "3 3" },
        ],
      },
    ],
    explanation: {
      id: "Loop berjalan untuk i = 1, 2, 3 karena 4 < 4 salah. a += i menambahkan nilai i sehingga hasilnya 6, sedangkan b++ hanya menghitung putaran sehingga hasilnya 3. Jawaban 10 4 muncul kalau < dibaca sebagai <=.",
      en: "The loop runs for i = 1, 2, 3 because 4 < 4 is false. a += i adds the value of i and ends at 6, while b++ only counts the turns and ends at 3. You get 10 4 if you read < as <=.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "looping-1-subtract",
    prompt: fill,
    explanation: {
      id: "Putaran pertama memakai i = 0, jadi total tetap 10. Setelah itu total berkurang 1, 2, lalu 3 sampai menjadi 4. Kesalahan yang sering terjadi adalah memulai hitungan dari i = 1.",
      en: "The first turn uses i = 0, so total stays at 10. Then total drops by 1, 2 and 3 until it is 4. A common mistake is to start counting at i = 1.",
    },
    task: {
      type: "trace",
      code: `let total = 10;
for (let i = 0; i < 4; i++) {
  total -= i;
}
console.log(total);`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["i", "total"] },
        { line: 3, visit: 3, variables: ["i", "total"] },
        { line: 5, visit: 1, variables: ["total"] },
      ],
    },
  },
  {
    ...base,
    id: "looping-1-sum-threes",
    prompt: {
      id: "Lengkapi sumThrees(n) agar mengembalikan jumlah semua kelipatan 3 dari 3 sampai n, termasuk n jika n kelipatan 3. n adalah bilangan bulat ≥ 0. Jika tidak ada kelipatan seperti itu, kembalikan 0.",
      en: "Complete sumThrees(n) so it returns the sum of all multiples of 3 from 3 up to n, including n when n is a multiple of 3. n is a whole number ≥ 0. Return 0 when there is no such multiple.",
    },
    starter: `function sumThrees(n: number): number {

}`,
    solution: `function sumThrees(n: number): number {
  let sum = 0;
  for (let i = 3; i <= n; i += 3) {
    sum += i;
  }
  return sum;
}`,
    explanation: {
      id: "Mulai dari 3 dan naik 3 setiap putaran, lalu tambahkan i ke sum. Pakai <= supaya n ikut dihitung, dan taruh return di luar loop.",
      en: "Start at 3, step by 3 and add i to sum. Use <= so that n is included, and keep the return outside the loop.",
    },
    task: {
      type: "code",
      tests: [
        { call: "sumThrees(10)", expected: "18" },
        { call: "sumThrees(2)", expected: "0" },
        { call: "sumThrees(9)", expected: "18", hidden: true },
        { call: "sumThrees(3)", expected: "3", hidden: true },
        { call: "sumThrees(0)", expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "looping-1-after-loop",
    prompt: predict,
    explanation: {
      id: "Isi loop berjalan untuk i = 0, 4, dan 8. Update berikutnya membuat i menjadi 12, lalu 12 < 10 salah. Karena i dideklarasikan di luar loop, log terakhir mencetak 12, bukan 8 atau 10.",
      en: "The body runs for i = 0, 4 and 8. The next update makes i 12, and then 12 < 10 is false. i is declared outside the loop, so the last log prints 12, not 8 or 10.",
    },
    task: {
      type: "output",
      code: `let i;
for (i = 0; i < 10; i += 4) {
  console.log("Step", i);
}
console.log("Last", i);`,
    },
  },
  {
    ...base,
    id: "looping-1-two-accumulators",
    prompt: fill,
    explanation: {
      id: "i bergerak 10, 7, 4, lalu menjadi 1 dan loop berhenti karena 1 > 3 salah. a dikali 2 tiap putaran, sedangkan b menjumlahkan nilai i: 10, 17, 21. Jangan tertukar antara menambah i dan menambah 1.",
      en: "i goes 10, 7, 4, then becomes 1 and the loop stops because 1 > 3 is false. a doubles on each turn, while b adds up the values of i: 10, 17, 21. Do not mix up adding i with adding 1.",
    },
    task: {
      type: "trace",
      code: `let a = 1;
let b = 0;
for (let i = 10; i > 3; i -= 3) {
  a *= 2;
  b += i;
}
console.log(a, b);`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["i", "a", "b"] },
        { line: 5, visit: 3, variables: ["i", "a", "b"] },
        { line: 7, visit: 1, variables: ["a", "b"] },
      ],
    },
  },
  {
    ...base,
    id: "looping-1-equal-bounds",
    prompt: predict,
    ...varying(
      [5],
      (int) => [int(1, 30)],
      ([a]) => ({
        explanation: {
          id: `Loop pertama memeriksa ${a} < ${a}, yang langsung salah, jadi isinya tidak pernah berjalan. Loop kedua memeriksa ${a} <= ${a}, yang benar satu kali. Kondisi selalu diperiksa sebelum putaran pertama.`,
          en: `The first loop checks ${a} < ${a}, which is false at once, so its body never runs. The second loop checks ${a} <= ${a}, which is true one time. The condition is always checked before the first turn.`,
        },
        task: {
          type: "output",
          code: `console.log("Start");
for (let i = ${a}; i < ${a}; i++) {
  console.log("First", i);
}
for (let j = ${a}; j <= ${a}; j++) {
  console.log("Second", j);
}
console.log("Done");`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "looping-1-loops-in-a-row",
    prompt: predict,
    ...varying(
      [1, 4],
      (int) => [int(0, 5), int(2, 9)],
      ([start, add]) => ({
        explanation: {
          id: `Loop pertama selesai dulu: ${add} ditambahkan tiga kali sehingga total ${start + 3 * add}. Baru setelah itu loop kedua mengalikan total dengan 2 sebanyak dua kali menjadi ${4 * (start + 3 * add)}. Kedua loop berurutan, bukan satu di dalam yang lain.`,
          en: `The first loop finishes first: ${add} is added three times, so total is ${start + 3 * add}. Only then does the second loop double total twice, which gives ${4 * (start + 3 * add)}. The loops run one after the other, not one inside the other.`,
        },
        task: {
          type: "output",
          code: `let total = ${start};
for (let i = 0; i < 3; i++) {
  total += ${add};
}
console.log("Added", total);
for (let i = 0; i < 2; i++) {
  total *= 2;
}
console.log("Doubled", total);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "looping-1-moving-limit",
    prompt: predict,
    ...varying(
      [1, 8],
      (int) => [int(0, 3), int(7, 12)],
      ([start, limit]) => {
        const turns = Math.ceil((limit - start) / 2);
        return {
          explanation: {
            id: `Kondisi diperiksa ulang di setiap putaran dengan nilai limit yang terbaru. i naik 1 dan limit turun 1, jadi keduanya bertemu setelah ${turns} putaran, dengan limit ${limit - turns}. Kesalahan umum adalah mengira batasnya tetap ${limit}.`,
            en: `The condition is checked again on every turn with the newest value of limit. i goes up by 1 and limit goes down by 1, so they meet after ${turns} turns, with limit at ${limit - turns}. The common mistake is to think the limit stays ${limit}.`,
          },
          task: {
            type: "output",
            code: `let limit = ${limit};
for (let i = ${start}; i < limit; i++) {
  limit--;
  console.log(i, limit);
}
console.log("End", limit);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-1-multiply-step",
    prompt: fill,
    ...varying(
      [1, 2, 0],
      (int) => [int(1, 3), int(2, 3), int(0, 9)],
      ([first, factor, start]) => {
        const values = [0, 1, 2, 3].map((p) => first * factor ** p);
        const limit = values[3] + 1;
        return {
          explanation: {
            id: `Update tidak harus menambah 1. Di sini i dikali ${factor}, jadi nilainya ${values.join(", ")}. Nilai berikutnya sudah tidak memenuhi i < ${limit}. total menjumlahkan nilai i tersebut ke ${start}.`,
            en: `The update does not have to add 1. Here i is multiplied by ${factor}, so it takes ${values.join(", ")}. The next value no longer passes i < ${limit}. total adds those values of i to ${start}.`,
          },
          task: {
            type: "trace",
            code: `let total = ${start};
for (let i = ${first}; i < ${limit}; i *= ${factor}) {
  total += i;
}
console.log(total);`,
            checkpoints: [
              { line: 3, visit: 2, variables: ["i", "total"] },
              { line: 3, visit: 4, variables: ["i", "total"] },
              { line: 5, visit: 1, variables: ["total"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-1-below-zero",
    prompt: fill,
    ...varying(
      [3, 5],
      (int) => [int(2, 7), int(0, 9)],
      ([size, start]) => ({
        explanation: {
          id: `i bernilai ${size}, 0, lalu -${size}. Kondisi i >= -${size} masih benar untuk -${size}. Menambah bilangan negatif mengurangi total, sehingga total kembali ke ${start}.`,
          en: `i is ${size}, 0 and then -${size}. The condition i >= -${size} is still true for -${size}. Adding a negative number lowers total, so total returns to ${start}.`,
        },
        task: {
          type: "trace",
          code: `let total = ${start};
for (let i = ${size}; i >= -${size}; i -= ${size}) {
  total += i;
}
console.log(total);`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["i", "total"] },
            { line: 3, visit: 2, variables: ["i", "total"] },
            { line: 3, visit: 3, variables: ["i", "total"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "looping-1-count-turns",
    prompt: { id: "Berapa kali isi tiap loop berjalan?", en: "How many times does the body of each loop run?" },
    code: `for (let a = 2; a <= 11; a += 3) {
  console.log(a);
}
for (let b = 10; b > 1; b -= 3) {
  console.log(b);
}`,
    choices: [
      {
        prompt: { id: "Loop a", en: "Loop a" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "9", en: "9" },
          { id: "10", en: "10" },
        ],
      },
      {
        prompt: { id: "Loop b", en: "Loop b" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "9", en: "9" },
          { id: "10", en: "10" },
        ],
      },
    ],
    explanation: {
      id: "a bernilai 2, 5, 8, dan 11, jadi 4 kali karena 11 <= 11 benar. b bernilai 10, 7, dan 4. Nilai berikutnya 1, dan 1 > 1 salah, jadi 3 kali. Hitung nilainya satu per satu, jangan hanya mengurangkan batas dengan nilai awal.",
      en: "a is 2, 5, 8 and 11, so 4 times, because 11 <= 11 is true. b is 10, 7 and 4. The next value is 1, and 1 > 1 is false, so 3 times. List the values one by one instead of only subtracting the start from the limit.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "looping-1-check-and-update",
    prompt: { id: "Perhatikan urutan bagian for, lalu jawab.", en: "Think about the order of the for parts, then answer." },
    code: `for (let i = 2; i < 6; i++) {
  console.log(i);
}`,
    choices: [
      {
        prompt: { id: "Berapa kali kondisi i < 6 diperiksa?", en: "How many times is the condition i < 6 checked?" },
        options: [
          { id: "4", en: "4" },
          { id: "6", en: "6" },
          { id: "5", en: "5" },
        ],
      },
      {
        prompt: { id: "Berapa kali i++ dijalankan?", en: "How many times does i++ run?" },
        options: [
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "Isi berjalan untuk i = 2, 3, 4, 5, jadi ada 4 putaran dan setiap putaran diakhiri satu i++. Kondisi diperiksa sebelum setiap putaran, ditambah satu pemeriksaan terakhir saat i = 6 yang hasilnya salah, jadi 5 kali.",
      en: "The body runs for i = 2, 3, 4, 5, so there are 4 turns and each one ends with one i++. The condition is checked before every turn, plus one last check at i = 6 that is false, so 5 times.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "looping-1-sum-squares",
    prompt: {
      id: "Lengkapi sumSquares(n) agar mengembalikan 1*1 + 2*2 + ... + n*n. n adalah bilangan bulat dari 0 sampai 100. Untuk n = 0, kembalikan 0.",
      en: "Complete sumSquares(n) so it returns 1*1 + 2*2 + ... + n*n. n is a whole number from 0 to 100. Return 0 for n = 0.",
    },
    starter: `function sumSquares(n: number): number {

}`,
    solution: `function sumSquares(n: number): number {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i * i;
  }
  return total;
}`,
    explanation: {
      id: "Jalankan i dari 1 sampai n dan tambahkan i * i, bukan i. total dibuat sebelum loop dan dikembalikan sesudahnya. Untuk n = 0 loop tidak berjalan, sehingga hasilnya 0.",
      en: "Run i from 1 to n and add i * i, not i. total is created before the loop and returned after it. For n = 0 the loop does not run, so the result is 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "sumSquares(3)", expected: "14" },
        { call: "sumSquares(1)", expected: "1" },
        { call: "sumSquares(0)", expected: "0", hidden: true },
        { call: "sumSquares(5)", expected: "55", hidden: true },
        { call: "sumSquares(10)", expected: "385", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "looping-1-fix-power",
    prompt: {
      id: "power(base, exp) harus mengembalikan base dikalikan sebanyak exp kali, dengan exp ≥ 0. Jika exp 0, hasilnya 1. Cari dan perbaiki bugnya.",
      en: "power(base, exp) must return base multiplied exp times, with exp ≥ 0. When exp is 0, the result is 1. Find and fix the bugs.",
    },
    starter: `function power(base: number, exp: number): number {
  let result = 0;
  for (let i = 0; i <= exp; i++) {
    result *= base;
  }
  return result;
}`,
    solution: `function power(base: number, exp: number): number {
  let result = 1;
  for (let i = 0; i < exp; i++) {
    result *= base;
  }
  return result;
}`,
    explanation: {
      id: "Ada dua bug. Accumulator untuk perkalian harus mulai dari 1, karena 0 dikali apa pun tetap 0. Kondisi i <= exp memberi satu putaran lebih, jadi harus i < exp.",
      en: "There are two bugs. An accumulator for multiplication must start at 1, because 0 times anything stays 0. The condition i <= exp gives one turn too many, so it must be i < exp.",
    },
    task: {
      type: "code",
      tests: [
        { call: "power(2, 3)", expected: "8" },
        { call: "power(3, 4)", expected: "81" },
        { call: "power(5, 0)", expected: "1", hidden: true },
        { call: "power(7, 1)", expected: "7", hidden: true },
        { call: "power(-2, 3)", expected: "-8", hidden: true },
      ],
    },
  },
];

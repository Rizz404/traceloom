import type { Question } from "../types";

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
];

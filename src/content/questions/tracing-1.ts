import type { Question } from "../types";

const base = { version: 1, level: "tracing-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const tracing1: Question[] = [
  {
    ...base,
    id: "tracing-1-even-odd-total",
    prompt: fill,
    explanation: {
      id: "Angka ganjil ditambahkan apa adanya, angka genap dikali 10 dulu. Jadi total berubah menjadi 1, 21, 24, lalu 64. Kesalahan yang sering terjadi adalah menjalankan kedua cabang if dalam satu putaran.",
      en: "Odd numbers are added as they are, even numbers are multiplied by 10 first. So total becomes 1, 21, 24 and then 64. A common mistake is to run both branches of the if in one turn.",
    },
    task: {
      type: "trace",
      code: `let total = 0;
for (let i = 1; i <= 4; i++) {
  if (i % 2 === 0) {
    total += i * 10;
  } else {
    total += i;
  }
}
console.log(total);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["i", "total"] },
        { line: 4, visit: 1, variables: ["i", "total"] },
        { line: 6, visit: 2, variables: ["i", "total"] },
        { line: 4, visit: 2, variables: ["i", "total"] },
      ],
    },
  },
  {
    ...base,
    id: "tracing-1-step-until",
    prompt: predict,
    explanation: {
      id: "step mencetak argumennya, lalu mengembalikan nilai yang dua lebih besar. return tidak mencetak apa pun, jadi hasilnya hanya disimpan ke value. Loop berhenti saat value bernilai 7, dan log terakhir mencetaknya.",
      en: "step prints its argument and then returns a value that is two larger. return prints nothing, so the result is only stored in value. The loop stops when value is 7, and the last log prints it.",
    },
    task: {
      type: "output",
      code: `function step(x: number): number {
  console.log("in", x);
  return x + 2;
}
let value = 1;
while (value < 6) {
  value = step(value);
}
console.log("out", value);`,
    },
  },
  {
    ...base,
    id: "tracing-1-boost",
    prompt: fill,
    explanation: {
      id: "Parameter score adalah binding baru di dalam boost, jadi score di luar tetap 5. Panggilan pertama menghasilkan 11. Panggilan kedua memulai score dari 11, mengubahnya menjadi 22, lalu mengembalikan 23.",
      en: "The parameter score is a new binding inside boost, so the outer score stays 5. The first call returns 11. The second call starts score at 11, changes it to 22 and returns 23.",
    },
    task: {
      type: "trace",
      code: `let score = 5;
function boost(score: number): number {
  score = score * 2;
  return score + 1;
}
const first = boost(score);
const second = boost(first);
console.log(score, first, second);`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["score"] },
        { line: 3, visit: 2, variables: ["score", "first"] },
        { line: 8, visit: 1, variables: ["score", "first", "second"] },
      ],
    },
  },
  {
    ...base,
    id: "tracing-1-printed-or-stored",
    prompt: {
      id: "Telusuri program ini. Bedakan angka yang dicetak dengan nilai yang hanya disimpan.",
      en: "Trace this program. Keep the printed numbers apart from the values that are only stored.",
    },
    code: `let count = 0;
let last = 0;
for (let i = 1; i <= 6; i++) {
  if (i === 5) break;
  if (i % 2 === 1) continue;
  count++;
  console.log(i);
  last = i * count;
}`,
    choices: [
      {
        prompt: { id: "Angka terakhir yang dicetak", en: "The last number printed" },
        options: [
          { id: "8", en: "8" },
          { id: "4", en: "4" },
          { id: "6", en: "6" },
        ],
      },
      {
        prompt: { id: "Nilai last setelah loop", en: "The value of last after the loop" },
        options: [
          { id: "4", en: "4" },
          { id: "18", en: "18" },
          { id: "8", en: "8" },
        ],
      },
    ],
    explanation: {
      id: "Hanya i = 2 dan i = 4 yang sampai ke log, lalu i = 5 menjalankan break. Angka terakhir yang dicetak adalah 4. last bernilai 4 × 2 = 8 dan tidak pernah dicetak, sedangkan 6 tidak pernah diproses.",
      en: "Only i = 2 and i = 4 reach the log, then i = 5 runs break. The last number printed is 4. last is 4 × 2 = 8 and is never printed, and 6 is never processed.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "tracing-1-small-and-large",
    prompt: fill,
    explanation: {
      id: "isSmall bernilai false untuk 7 dan 5, jadi keduanya masuk ke right. Angka 3 dan 1 masuk ke left. Setelah putaran keempat n menjadi -1, sehingga kondisi n > 0 salah.",
      en: "isSmall is false for 7 and 5, so both go into right. The numbers 3 and 1 go into left. After the fourth turn n is -1, so the condition n > 0 is false.",
    },
    task: {
      type: "trace",
      code: `function isSmall(x: number): boolean {
  return x < 4;
}
let left = 0;
let right = 0;
let n = 7;
while (n > 0) {
  if (isSmall(n)) {
    left += n;
  } else {
    right += n;
  }
  n -= 2;
}
console.log(left, right);`,
      checkpoints: [
        { line: 13, visit: 1, variables: ["n", "left", "right"] },
        { line: 13, visit: 3, variables: ["n", "left", "right"] },
        { line: 13, visit: 4, variables: ["n", "left", "right"] },
      ],
    },
  },
  {
    ...base,
    id: "tracing-1-final-score",
    prompt: {
      id: "Tulis finalScore(start, rounds). score mulai dari start. Untuk putaran i = 1 sampai rounds: jika score genap, tambahkan i; jika ganjil, kalikan score dengan 2. Setelah perubahan pada sebuah putaran, jika score lebih dari 50, berhenti. Kembalikan score. Jika rounds 0, hasilnya start.",
      en: "Write finalScore(start, rounds). score begins at start. For each round i = 1 to rounds: if score is even, add i; if it is odd, multiply score by 2. After the change in a round, if score is more than 50, stop. Return score. If rounds is 0, the result is start.",
    },
    starter: `function finalScore(start: number, rounds: number): number {

}`,
    solution: `function finalScore(start: number, rounds: number): number {
  let score = start;
  for (let i = 1; i <= rounds; i++) {
    if (score % 2 === 0) {
      score += i;
    } else {
      score *= 2;
    }
    if (score > 50) break;
  }
  return score;
}`,
    explanation: {
      id: "Satu putaran hanya menjalankan satu cabang, jadi pakai if dan else. Dua if terpisah bisa mengubah score dua kali. Pemeriksaan lebih dari 50 dilakukan setelah score diubah, dan nilai tepat 50 belum menghentikan loop.",
      en: "One round runs only one branch, so use if and else. Two separate if statements can change score twice. The check for more than 50 comes after the change, and exactly 50 does not stop the loop yet.",
    },
    task: {
      type: "code",
      tests: [
        { call: "finalScore(2, 3)", expected: "9" },
        { call: "finalScore(1, 2)", expected: "4" },
        { call: "finalScore(5, 0)", expected: "5", hidden: true },
        { call: "finalScore(13, 5)", expected: "62", hidden: true },
        { call: "finalScore(25, 2)", expected: "52", hidden: true },
      ],
    },
  },
];

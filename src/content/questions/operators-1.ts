import type { Question } from "../types";

const base = { version: 1, level: "operators-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const operators1: Question[] = [
  {
    ...base,
    id: "operators-1-precedence",
    prompt: predict,
    explanation: {
      id: "* dan / dikerjakan sebelum + dan -, kecuali ada tanda kurung. Operator yang setingkat dikerjakan dari kiri ke kanan, jadi 10 - 4 - 3 adalah 6 - 3 dan 20 / 4 * 5 adalah 5 * 5. Kesalahan umum adalah menghitung 20 / (4 * 5).",
      en: "* and / run before + and -, unless parentheses say otherwise. Operators on the same level run from left to right, so 10 - 4 - 3 is 6 - 3 and 20 / 4 * 5 is 5 * 5. A common mistake is to compute 20 / (4 * 5).",
    },
    task: {
      type: "output",
      code: `console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
console.log(10 - 4 - 3);
console.log(20 / 4 * 5);`,
    },
  },
  {
    ...base,
    id: "operators-1-negative-remainder",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `console.log(-7 % 3, 7 % -3);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2 -2", en: "2 -2" },
          { id: "1 -1", en: "1 -1" },
          { id: "-1 1", en: "-1 1" },
          { id: "-2 2", en: "-2 2" },
        ],
      },
    ],
    explanation: {
      id: "Di TypeScript, tanda hasil % mengikuti angka di sebelah kiri. -7 % 3 adalah -1 karena -7 = 3 * (-2) - 1, sedangkan 7 % -3 adalah 1. Jangan mengira hasil % selalu positif.",
      en: "In TypeScript, the sign of % follows the number on the left. -7 % 3 is -1 because -7 = 3 * (-2) - 1, while 7 % -3 is 1. Do not assume that % is always positive.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "operators-1-prefix-postfix",
    prompt: fill,
    explanation: {
      id: "a++ memberikan nilai lama dulu, lalu menaikkan a, jadi b = 5 dan a = 6. ++a menaikkan a dulu, lalu memberikan nilai baru, jadi a = 7 dan c = 7.",
      en: "a++ hands over the old value and then raises a, so b = 5 and a = 6. ++a raises a first and hands over the new value, so a = 7 and c = 7.",
    },
    task: {
      type: "trace",
      code: `let a = 5;
let b = a++;
let c = ++a;`,
      checkpoints: [
        { line: 2, visit: 1, variables: ["a", "b"] },
        { line: 3, visit: 1, variables: ["a", "b", "c"] },
      ],
    },
  },
  {
    ...base,
    id: "operators-1-compound",
    prompt: predict,
    explanation: {
      id: "x *= 2 + 3 berarti x = x * (2 + 3), yaitu 20, lalu x %= 6 menghasilkan 2. x++ mencetak 2 walaupun x sudah menjadi 3. ++x menaikkan x menjadi 4 sebelum dikali 2, sehingga hasilnya 8.",
      en: "x *= 2 + 3 means x = x * (2 + 3), which is 20, and then x %= 6 gives 2. x++ prints 2 even though x is already 3. ++x raises x to 4 before the multiplication, so the result is 8.",
    },
    task: {
      type: "output",
      code: `let x = 4;
x *= 2 + 3;
x %= 6;
console.log(x++);
console.log(x);
console.log(++x * 2);`,
    },
  },
  {
    ...base,
    id: "operators-1-mixed-trace",
    prompt: fill,
    explanation: {
      id: "Di baris 2, i++ memberikan 2, jadi total = 6 dan i = 3. Di baris 3, ++i memberikan 4, lalu 4 % 3 = 1 ditambahkan ke total sehingga menjadi 7. Kesalahan umum adalah memakai nilai i yang sama untuk kedua bentuk.",
      en: "On line 2, i++ hands over 2, so total = 6 and i = 3. On line 3, ++i hands over 4, then 4 % 3 = 1 is added to total, which becomes 7. A common mistake is to treat both forms the same way.",
    },
    task: {
      type: "trace",
      code: `let i = 2;
let total = i++ * 3;
total += ++i % 3;`,
      checkpoints: [
        { line: 2, visit: 1, variables: ["i", "total"] },
        { line: 3, visit: 1, variables: ["i", "total"] },
      ],
    },
  },
  {
    ...base,
    id: "operators-1-wrap-hour",
    prompt: {
      id: "wrapHour(hour, shift) menggeser jam sebanyak shift jam dan mengembalikan jam dari 0 sampai 23. hour adalah bilangan bulat 0 sampai 23. shift adalah bilangan bulat apa saja, boleh negatif dan boleh lebih dari satu hari. Lengkapi isi fungsinya.",
      en: "wrapHour(hour, shift) moves a clock by shift hours and returns an hour from 0 to 23. hour is a whole number from 0 to 23. shift is any whole number, it may be negative and may be more than a day. Complete the function body.",
    },
    starter: `function wrapHour(hour: number, shift: number): number {
  return (hour + shift) % 24;
}`,
    solution: `function wrapHour(hour: number, shift: number): number {
  return ((hour + shift) % 24 + 24) % 24;
}`,
    explanation: {
      id: "% bisa menghasilkan angka negatif, misalnya -2 % 24 adalah -2. Tambahkan 24 lalu ambil % 24 sekali lagi agar hasilnya selalu 0 sampai 23. Menambah 24 saja tanpa % pertama gagal untuk shift yang sangat negatif.",
      en: "% can give a negative number, for example -2 % 24 is -2. Add 24 and take % 24 again so the result is always from 0 to 23. Adding 24 without the first % fails for a very negative shift.",
    },
    task: {
      type: "code",
      tests: [
        { call: "wrapHour(10, 2)", expected: "12" },
        { call: "wrapHour(22, 5)", expected: "3" },
        { call: "wrapHour(1, -3)", expected: "22", hidden: true },
        { call: "wrapHour(5, -53)", expected: "0", hidden: true },
        { call: "wrapHour(0, -73)", expected: "23", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";

const base = { version: 1, level: "variables-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const variables1: Question[] = [
  {
    ...base,
    id: "variables-1-latest-value",
    prompt: predict,
    explanation: {
      id: "Setiap log mencetak nilai score pada saat baris itu dijalankan. Log pertama mencetak 10. Setelah itu score menjadi 25, lalu 25 + 5 = 30, jadi log kedua mencetak 30.",
      en: "Each log prints the value score has at the moment the line runs. The first log prints 10. After that score becomes 25 and then 25 + 5 = 30, so the second log prints 30.",
    },
    task: {
      type: "output",
      code: `let score = 10;
console.log(score);
score = 25;
score = score + 5;
console.log(score);`,
    },
  },
  {
    ...base,
    id: "variables-1-copy",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `let price = 5;
let saved = price;
price = 9;
console.log(price, saved);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "9 9", en: "9 9" },
          { id: "5 5", en: "5 5" },
          { id: "9 5", en: "9 5" },
          { id: "5 9", en: "5 9" },
        ],
      },
    ],
    explanation: {
      id: "Baris 2 menyalin nilai 5 ke saved, bukan menghubungkan saved dengan price. Saat price berubah menjadi 9, saved tetap 5.",
      en: "Line 2 copies the value 5 into saved. It does not link saved to price. When price becomes 9, saved stays 5.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "variables-1-order",
    prompt: fill,
    explanation: {
      id: "Baris dijalankan dari atas ke bawah, dan ruas kanan dihitung dengan nilai saat itu. y menjadi 5, x menjadi 10, lalu y menjadi 9. Perubahan x di baris 3 tidak menghitung ulang baris 2 dengan sendirinya.",
      en: "Lines run from top to bottom, and the right side uses the values of that moment. y becomes 5, x becomes 10, then y becomes 9. Changing x on line 3 does not run line 2 again.",
    },
    task: {
      type: "trace",
      code: `let x = 2;
let y = x + 3;
x = y * 2;
y = x - 1;`,
      checkpoints: [
        { line: 2, visit: 1, variables: ["x", "y"] },
        { line: 3, visit: 1, variables: ["x", "y"] },
        { line: 4, visit: 1, variables: ["x", "y"] },
      ],
    },
  },
  {
    ...base,
    id: "variables-1-two-swaps",
    prompt: predict,
    explanation: {
      id: "left = right menimpa nilai 3 sebelum sempat disimpan, sehingga keduanya menjadi 8. Destructuring di baris 7 membaca kedua nilai di kanan lebih dulu, baru mengisi variabel, jadi top dan bottom benar-benar tertukar.",
      en: "left = right overwrites 3 before it is saved anywhere, so both become 8. The destructuring on line 7 reads both values on the right first and only then assigns, so top and bottom really swap.",
    },
    task: {
      type: "output",
      code: `let left = 3;
let right = 8;
left = right;
right = left;
let top = 1;
let bottom = 2;
[top, bottom] = [bottom, top];
console.log(left, right);
console.log(top, bottom);`,
    },
  },
  {
    ...base,
    id: "variables-1-temp",
    prompt: fill,
    explanation: {
      id: "temp menyimpan nilai lama a, yaitu 4. a mengambil nilai b, lalu b mengambil nilai lama a dari temp. temp adalah salinan, jadi tetap 4 walaupun a berubah lagi di baris 7.",
      en: "temp keeps the old value of a, which is 4. a takes the value of b, then b takes the old value of a from temp. temp is a copy, so it stays 4 even when a changes again on line 7.",
    },
    task: {
      type: "trace",
      code: `let a = 4;
let b = 7;
let temp = a;
a = b;
b = temp;
let c = a;
a = b + c;`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["a", "b", "temp"] },
        { line: 5, visit: 1, variables: ["a", "b"] },
        { line: 7, visit: 1, variables: ["a", "b", "c", "temp"] },
      ],
    },
  },
  {
    ...base,
    id: "variables-1-rotate",
    prompt: {
      id: "rotate harus menggeser nilai ke kiri: a mendapat nilai lama b, b mendapat nilai lama c, dan c mendapat nilai lama a. Baris return menggabungkan ketiganya menjadi satu angka, jadi jangan diubah. Perbaiki tiga baris penugasannya.",
      en: "rotate must shift the values left: a gets the old b, b gets the old c, and c gets the old a. The return line joins the three into one number, so leave it as it is. Fix the three assignment lines.",
    },
    starter: `function rotate(a: number, b: number, c: number): number {
  a = b;
  b = c;
  c = a;
  return a * 100 + b * 10 + c;
}`,
    solution: `function rotate(a: number, b: number, c: number): number {
  const first = a;
  a = b;
  b = c;
  c = first;
  return a * 100 + b * 10 + c;
}`,
    explanation: {
      id: "Saat c = a dijalankan, a sudah berisi nilai b, jadi nilai lama a hilang. Simpan dulu nilai a di variabel sementara, atau pakai [a, b, c] = [b, c, a].",
      en: "By the time c = a runs, a already holds the value of b, so the old a is lost. Save a in a temporary variable first, or use [a, b, c] = [b, c, a].",
    },
    task: {
      type: "code",
      tests: [
        { call: "rotate(1, 2, 3)", expected: "231" },
        { call: "rotate(4, 5, 6)", expected: "564" },
        { call: "rotate(7, 0, 2)", expected: "27", hidden: true },
        { call: "rotate(9, 9, 1)", expected: "919", hidden: true },
      ],
    },
  },
];

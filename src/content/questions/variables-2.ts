import type { Question } from "../types";

const base = { version: 1, level: "variables-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const variables2: Question[] = [
  {
    ...base,
    id: "variables-2-division",
    prompt: predict,
    explanation: {
      id: "Tipe number tidak punya pembagian bulat, jadi 7 / 2 adalah 3.5. Math.trunc membuang bagian desimal ke arah nol, sehingga -3.5 menjadi -3, bukan -4.",
      en: "The number type has no integer division, so 7 / 2 is 3.5. Math.trunc drops the decimal part toward zero, so -3.5 becomes -3, not -4.",
    },
    task: {
      type: "output",
      code: `console.log(7 / 2);
console.log(Math.trunc(7 / 2));
console.log(Math.trunc(-7 / 2));
console.log(8 / 2);`,
    },
  },
  {
    ...base,
    id: "variables-2-plus",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const input = "5";
console.log(input + 3, Number(input) + 3);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "53 8", en: "53 8" },
          { id: "8 8", en: "8 8" },
          { id: "53 53", en: "53 53" },
          { id: "8 53", en: "8 53" },
        ],
      },
    ],
    explanation: {
      id: "Jika salah satu sisi + adalah string, keduanya digabung sebagai teks, jadi \"5\" + 3 menghasilkan \"53\". Number(input) mengubah teks menjadi angka lebih dulu, sehingga hasilnya 8.",
      en: "When one side of + is a string, both are joined as text, so \"5\" + 3 gives \"53\". Number(input) turns the text into a number first, so the result is 8.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "variables-2-convert-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "count adalah angka 12, jadi count + 1 adalah 13. String mengubahnya menjadi teks \"13\". Setelah itu label + count menggabungkan teks menjadi \"1312\", bukan 25.",
      en: "count is the number 12, so count + 1 is 13. String turns it into the text \"13\". Then label + count joins text into \"1312\", not 25.",
    },
    task: {
      type: "trace",
      code: `const text = "12";
const count = Number(text);
let label = String(count + 1);
label = label + count;
const total = Number(label) - count;`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["count", "label"] },
        { line: 4, visit: 1, variables: ["label"] },
        { line: 5, visit: 1, variables: ["total"] },
      ],
    },
  },
  {
    ...base,
    id: "variables-2-left-to-right",
    prompt: predict,
    explanation: {
      id: "+ dihitung dari kiri ke kanan. 1 + 2 menjadi 3 dulu, baru digabung dengan \"3\" menjadi \"33\". Di baris kedua teks muncul lebih awal, sehingga semua berikutnya digabung. Operator - selalu mengubah string menjadi angka.",
      en: "+ is evaluated from left to right. 1 + 2 becomes 3 first and then joins with \"3\" into \"33\". On the second line the text comes first, so everything after it is joined. The - operator always turns strings into numbers.",
    },
    task: {
      type: "output",
      code: `console.log(1 + 2 + "3");
console.log("1" + 2 + 3);
console.log("10" - 4);
console.log(typeof ("10" + 4), typeof ("10" - 4));`,
    },
  },
  {
    ...base,
    id: "variables-2-nan",
    prompt: { id: "Apa output tiap baris log?", en: "What does each log line print?" },
    code: `const size = Number("12px");
console.log(typeof size);
console.log(size === size);`,
    choices: [
      {
        prompt: { id: "Baris 2", en: "Line 2" },
        options: [
          { id: "string", en: "string" },
          { id: "NaN", en: "NaN" },
          { id: "number", en: "number" },
          { id: "undefined", en: "undefined" },
        ],
      },
      {
        prompt: { id: "Baris 3", en: "Line 3" },
        options: [
          { id: "false", en: "false" },
          { id: "true", en: "true" },
          { id: "NaN", en: "NaN" },
        ],
      },
    ],
    explanation: {
      id: "Number menolak seluruh teks \"12px\" dan menghasilkan NaN. NaN tetap bertipe number. NaN juga satu-satunya nilai yang tidak sama dengan dirinya sendiri, jadi pakai Number.isNaN untuk memeriksanya.",
      en: "Number rejects the whole text \"12px\" and gives NaN. NaN still has the type number. It is also the only value that is not equal to itself, so use Number.isNaN to check for it.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "variables-2-sum-text",
    prompt: {
      id: "a dan b adalah teks yang selalu berisi angka yang valid, bisa negatif atau desimal. sumText harus mengembalikan jumlahnya sebagai number. Kode ini malah menggabungkan teksnya. Perbaiki.",
      en: "a and b are texts that always hold a valid number, possibly negative or decimal. sumText must return their sum as a number. This code joins the texts instead. Fix it.",
    },
    starter: `function sumText(a: string, b: string): number {
  return Number(a + b);
}`,
    solution: `function sumText(a: string, b: string): number {
  return Number(a) + Number(b);
}`,
    explanation: {
      id: "a + b berjalan lebih dulu dan menggabungkan teks, baru Number mengubah hasilnya. Ubah tiap teks menjadi angka sebelum dijumlahkan.",
      en: "a + b runs first and joins the texts, and only then does Number convert the result. Convert each text to a number before adding.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'sumText("2", "3")', expected: "5" },
        { call: 'sumText("10", "5")', expected: "15" },
        { call: 'sumText("0", "0")', expected: "0", hidden: true },
        { call: 'sumText("-4", "1.5")', expected: "-2.5", hidden: true },
      ],
    },
  },
];

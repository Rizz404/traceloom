import type { Question } from "../types";

const base = { version: 1, level: "operators-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const operators2: Question[] = [
  {
    ...base,
    id: "operators-2-compare",
    prompt: predict,
    explanation: {
      id: "=== memeriksa tipe dan nilai, jadi angka 5 tidak sama dengan string \"5\". >= bernilai true juga saat kedua sisi sama. 2 > 1 bernilai true, lalu ! membaliknya menjadi false.",
      en: "=== checks both type and value, so the number 5 is not equal to the string \"5\". >= is also true when both sides are equal. 2 > 1 is true, and ! flips it to false.",
    },
    task: {
      type: "output",
      code: `console.log(5 === "5");
console.log(5 !== 6);
console.log(3 >= 3);
console.log(!(2 > 1));`,
    },
  },
  {
    ...base,
    id: "operators-2-precedence",
    prompt: { id: "Tentukan nilai setiap ekspresi.", en: "Find the value of each expression." },
    code: `const first = true || false && false;
const second = !false && false;`,
    choices: [
      {
        prompt: { id: "Nilai first", en: "Value of first" },
        options: [
          { id: "false", en: "false" },
          { id: "true", en: "true" },
          { id: "undefined", en: "undefined" },
        ],
      },
      {
        prompt: { id: "Nilai second", en: "Value of second" },
        options: [
          { id: "false", en: "false" },
          { id: "true", en: "true" },
          { id: "undefined", en: "undefined" },
        ],
      },
    ],
    explanation: {
      id: "&& lebih kuat daripada ||, jadi first adalah true || (false && false), yaitu true. ! lebih kuat daripada &&, jadi second adalah (!false) && false, yaitu false. Membaca dari kiri ke kanan saja memberi jawaban yang salah untuk first.",
      en: "&& binds tighter than ||, so first is true || (false && false), which is true. ! binds tighter than &&, so second is (!false) && false, which is false. Reading strictly from left to right gives the wrong answer for first.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "operators-2-short-circuit",
    prompt: predict,
    explanation: {
      id: "false && berhenti di kiri dan hasilnya false. true || juga berhenti di kiri dan hasilnya true. Hanya baris ketiga yang menjalankan ++count, jadi count bernilai 1, bukan 3.",
      en: "false && stops at the left side and gives false. true || also stops at the left side and gives true. Only the third line runs ++count, so count is 1, not 3.",
    },
    task: {
      type: "output",
      code: `let count = 0;
const a = false && ++count > 0;
const b = true || ++count > 0;
const c = true && ++count > 0;
console.log(a);
console.log(b);
console.log(c);
console.log(count);`,
    },
  },
  {
    ...base,
    id: "operators-2-operands",
    prompt: predict,
    explanation: {
      id: "|| dan && mengembalikan salah satu operand, bukan selalu true atau false. 0 adalah falsy, jadi 0 || \"guest\" memberi \"guest\". ?? hanya mengganti null dan undefined, sehingga 0 ?? 10 tetap 0.",
      en: "|| and && return one of their operands, not always true or false. 0 is falsy, so 0 || \"guest\" gives \"guest\". ?? only replaces null and undefined, so 0 ?? 10 stays 0.",
    },
    task: {
      type: "output",
      code: `console.log(0 || "guest");
console.log("Ana" && 42);
console.log(0 ?? 10);
console.log(null ?? 10);`,
    },
  },
  {
    ...base,
    id: "operators-2-operand-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "0 || ++tries harus membaca sisi kanan, jadi tries menjadi 1. 0 ?? ++tries dan b && ++tries berhenti di kiri dengan hasil 0. !c bernilai true, jadi sisi kanan baris 5 berjalan: tries menjadi 2 dan d berisi 2.",
      en: "0 || ++tries has to read the right side, so tries becomes 1. 0 ?? ++tries and b && ++tries stop at the left with 0. !c is true, so the right side on line 5 runs: tries becomes 2 and d holds 2.",
    },
    task: {
      type: "trace",
      code: `let tries = 0;
const a = 0 || ++tries;
const b = 0 ?? ++tries;
const c = b && ++tries;
const d = !c && ++tries;`,
      checkpoints: [
        { line: 2, visit: 1, variables: ["a", "tries"] },
        { line: 3, visit: 1, variables: ["b", "tries"] },
        { line: 5, visit: 1, variables: ["c", "d", "tries"] },
      ],
    },
  },
  {
    ...base,
    id: "operators-2-discount",
    prompt: {
      id: "getsDiscount(age, isHoliday) harus mengembalikan true hanya jika age di bawah 12 atau minimal 60, dan hari itu bukan hari libur. Selain itu false. Kode ini salah. Perbaiki.",
      en: "getsDiscount(age, isHoliday) must return true only when age is under 12 or at least 60, and the day is not a holiday. Otherwise it returns false. This code is wrong. Fix it.",
    },
    starter: `function getsDiscount(age: number, isHoliday: boolean): boolean {
  return age < 12 || age >= 60 && !isHoliday;
}`,
    solution: `function getsDiscount(age: number, isHoliday: boolean): boolean {
  return (age < 12 || age >= 60) && !isHoliday;
}`,
    explanation: {
      id: "&& dikerjakan sebelum ||, jadi kode lama hanya memeriksa hari libur untuk usia 60 ke atas. Tanda kurung membuat !isHoliday berlaku untuk kedua kelompok usia.",
      en: "&& runs before ||, so the old code only checked the holiday for people aged 60 or more. Parentheses make !isHoliday apply to both age groups.",
    },
    task: {
      type: "code",
      tests: [
        { call: "getsDiscount(8, false)", expected: "true" },
        { call: "getsDiscount(8, true)", expected: "false" },
        { call: "getsDiscount(60, false)", expected: "true", hidden: true },
        { call: "getsDiscount(12, false)", expected: "false", hidden: true },
        { call: "getsDiscount(70, true)", expected: "false", hidden: true },
      ],
    },
  },
];

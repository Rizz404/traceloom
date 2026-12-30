import type { Question } from "../types";

const base = { version: 1, level: "operators-3" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const operators3: Question[] = [
  {
    ...base,
    id: "operators-3-and-or-xor",
    prompt: predict,
    explanation: {
      id: "Dalam biner, 6 adalah 110 dan 3 adalah 011. AND menyisakan 010 (2), OR menghasilkan 111 (7), dan XOR menghasilkan 101 (5). Jangan tertukar dengan && dan ||, yang tidak bekerja per bit.",
      en: "In binary, 6 is 110 and 3 is 011. AND keeps 010 (2), OR gives 111 (7) and XOR gives 101 (5). Do not confuse them with && and ||, which do not work bit by bit.",
    },
    task: {
      type: "output",
      code: `console.log(6 & 3);
console.log(6 | 3);
console.log(6 ^ 3);`,
    },
  },
  {
    ...base,
    id: "operators-3-binary-shift",
    prompt: { id: "Tentukan nilai desimal setiap ekspresi.", en: "Find the decimal value of each expression." },
    choices: [
      {
        prompt: { id: "0b1011", en: "0b1011" },
        options: [
          { id: "11", en: "11" },
          { id: "13", en: "13" },
          { id: "1011", en: "1011" },
        ],
      },
      {
        prompt: { id: "5 << 2", en: "5 << 2" },
        options: [
          { id: "7", en: "7" },
          { id: "10", en: "10" },
          { id: "20", en: "20" },
          { id: "25", en: "25" },
        ],
      },
    ],
    explanation: {
      id: "0b1011 berarti 8 + 0 + 2 + 1 = 11. Geser kiri 2 posisi mengalikan dengan 4, jadi 5 << 2 = 20. Kesalahan umum adalah menganggap << 2 sebagai kali 2 atau pangkat 2.",
      en: "0b1011 means 8 + 0 + 2 + 1 = 11. Shifting left by 2 multiplies by 4, so 5 << 2 = 20. A common mistake is to read << 2 as times 2 or as squaring.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "operators-3-flags-trace",
    prompt: {
      id: "Isi nilai flags (desimal) tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in flags (in decimal) right after the given line has run.",
    },
    explanation: {
      id: "Baris 2 dan 3 menyalakan bit 2 dan bit 0, jadi flags = 5. Baris 4 mematikan bit 2 sehingga tersisa 1. Baris 5 membalik bit 1 yang tadinya mati, jadi hasilnya 3.",
      en: "Lines 2 and 3 set bit 2 and bit 0, so flags = 5. Line 4 clears bit 2 and leaves 1. Line 5 toggles bit 1, which was off, so the result is 3.",
    },
    task: {
      type: "trace",
      code: `let flags = 0;
flags |= 1 << 2;
flags |= 1 << 0;
flags &= ~(1 << 2);
flags ^= 1 << 1;`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["flags"] },
        { line: 4, visit: 1, variables: ["flags"] },
        { line: 5, visit: 1, variables: ["flags"] },
      ],
    },
  },
  {
    ...base,
    id: "operators-3-32-bit",
    prompt: predict,
    explanation: {
      id: "~x sama dengan -x - 1, jadi ~5 adalah -6. >> mempertahankan tanda, sehingga -8 >> 1 adalah -4. Operator bitwise bekerja pada 32 bit: 1 << 31 menyalakan bit tanda, dan bagian 2 ** 32 di luar 32 bit terbuang sehingga tersisa 5.",
      en: "~x equals -x - 1, so ~5 is -6. >> keeps the sign, so -8 >> 1 is -4. Bitwise operators work on 32 bits: 1 << 31 turns on the sign bit, and the 2 ** 32 part lies outside 32 bits, so only 5 is left.",
    },
    task: {
      type: "output",
      code: `console.log(~5);
console.log(-8 >> 1);
console.log(1 << 31);
console.log((2 ** 32 + 5) | 0);`,
    },
  },
  {
    ...base,
    id: "operators-3-test-bit",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const flags = 0b1010;
console.log(flags & (1 << 3), (flags & (1 << 0)) !== 0);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "1 false", en: "1 false" },
          { id: "true false", en: "true false" },
          { id: "8 true", en: "8 true" },
          { id: "8 false", en: "8 false" },
        ],
      },
    ],
    explanation: {
      id: "flags & (1 << 3) menghasilkan nilai bit itu, yaitu 8, bukan 1 atau true. Bit 0 pada 1010 mati, jadi hasil AND adalah 0 dan 0 !== 0 bernilai false.",
      en: "flags & (1 << 3) gives the value of that bit, which is 8, not 1 or true. Bit 0 of 1010 is off, so the AND gives 0, and 0 !== 0 is false.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "operators-3-update-bits",
    prompt: {
      id: "updateBits(value, on, off) harus mengembalikan value dengan bit nomor on menyala dan bit nomor off mati. Bit lain tidak berubah. Nomor bit dihitung dari 0 di paling kanan. on dan off berbeda, dari 0 sampai 30, dan value tidak negatif. Lengkapi isi fungsinya.",
      en: "updateBits(value, on, off) must return value with bit number on turned on and bit number off turned off. All other bits stay the same. Bits are numbered from 0 at the far right. on and off are different, from 0 to 30, and value is not negative. Complete the function body.",
    },
    starter: `function updateBits(value: number, on: number, off: number): number {
  return value;
}`,
    solution: `function updateBits(value: number, on: number, off: number): number {
  return (value | (1 << on)) & ~(1 << off);
}`,
    explanation: {
      id: "value | (1 << on) menyalakan bit, baik bit itu sudah menyala atau belum. & ~(1 << off) mematikan satu bit dan membiarkan yang lain. Memakai + atau - salah jika bit sudah menyala atau sudah mati.",
      en: "value | (1 << on) turns the bit on whether or not it was already on. & ~(1 << off) turns one bit off and leaves the rest. Using + or - is wrong when the bit is already on or already off.",
    },
    task: {
      type: "code",
      tests: [
        { call: "updateBits(2, 0, 1)", expected: "1" },
        { call: "updateBits(8, 1, 3)", expected: "2" },
        { call: "updateBits(5, 2, 0)", expected: "4", hidden: true },
        { call: "updateBits(2, 4, 5)", expected: "18", hidden: true },
        { call: "updateBits(0, 30, 0)", expected: "1073741824", hidden: true },
      ],
    },
  },
];

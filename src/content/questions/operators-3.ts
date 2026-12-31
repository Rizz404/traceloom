import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "operators-3-shift-order",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log(). Catatan: + dan - dikerjakan sebelum << dan >>.",
      en: "Write everything the program prints, one line per console.log(). Note: + and - run before << and >>.",
    },
    ...varying(
      [3, 2],
      (int) => [int(1, 9), int(2, 5)],
      ([x, n]) => ({
        explanation: {
          id: `+ dan - dikerjakan sebelum <<. Jadi baris pertama adalah ${x} << ${n + 1} = ${x << (n + 1)}, sedangkan tanda kurung menggeser dulu: ${x << n} + 1 = ${(x << n) + 1}. (1 << ${n}) - 1 = ${(1 << n) - 1}, yaitu angka yang ${n} bit paling kanannya menyala.`,
          en: `+ and - run before <<. So the first line is ${x} << ${n + 1} = ${x << (n + 1)}, while the parentheses shift first: ${x << n} + 1 = ${(x << n) + 1}. (1 << ${n}) - 1 = ${(1 << n) - 1}, a number whose ${n} far right bits are on.`,
        },
        task: {
          type: "output",
          code: `const x = ${x};
const n = ${n};
console.log(x << n + 1);
console.log((x << n) + 1);
console.log((1 << n) - 1);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-3-pack",
    prompt: predict,
    ...varying(
      [5, 9],
      (int) => [int(1, 15), int(1, 15)],
      ([high, low]) => ({
        explanation: {
          id: `high << 4 memindahkan ${high} ke atas empat bit paling kanan, lalu | mengisi empat bit kosong itu dengan ${low}. Hasilnya ${high} * 16 + ${low} = ${high * 16 + low}. >> 4 mengambil kembali ${high}, dan & 0b1111 hanya menyisakan empat bit paling kanan, yaitu ${low}.`,
          en: `high << 4 moves ${high} above the four far right bits, and | fills those four empty bits with ${low}. The result is ${high} * 16 + ${low} = ${high * 16 + low}. >> 4 gets ${high} back, and & 0b1111 keeps only the four far right bits, which is ${low}.`,
        },
        task: {
          type: "output",
          code: `const high = ${high};
const low = ${low};
const packed = (high << 4) | low;
console.log(packed);
console.log(packed >> 4);
console.log(packed & 0b1111);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-3-cut-decimals",
    prompt: predict,
    ...varying(
      [7, 28],
      (int) => [int(1, 40), int(24, 30)],
      ([a, s]) => ({
        explanation: {
          id: `Operator bitwise membuang bagian desimal lebih dulu, jadi ${a}.9 | 0 adalah ${a} dan -${a}.9 | 0 adalah -${a}: keduanya bergerak ke arah nol. -1 terdiri dari 32 bit bernilai 1. >>> ${s} mengisi 0 dari kiri dan menyisakan ${32 - s} bit, yaitu ${2 ** (32 - s) - 1}. >> ${s} mempertahankan tanda, sehingga tetap -1.`,
          en: `A bitwise operator drops the decimal part first, so ${a}.9 | 0 is ${a} and -${a}.9 | 0 is -${a}: both move toward zero. -1 is 32 bits that are 1. >>> ${s} fills in 0 from the left and leaves ${32 - s} bits, which is ${2 ** (32 - s) - 1}. >> ${s} keeps the sign, so it stays -1.`,
        },
        task: {
          type: "output",
          code: `console.log(${a}.9 | 0);
console.log(-${a}.9 | 0);
console.log(-1 >>> ${s});
console.log(-1 >> ${s});`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-3-read-bits",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis angka dalam desimal.",
      en: "Fill in the variables right after the given line has run. Write numbers in decimal.",
    },
    ...varying(
      [13],
      (int) => [int(8, 63)],
      ([n]) => ({
        explanation: {
          id: `${n} dalam biner adalah ${n.toString(2)}. & 1 membaca bit paling kanan, dan >>= 1 membuang bit itu. Jadi first, second, dan third berisi bit 0, 1, dan 2: ${n & 1}, ${(n >> 1) & 1}, dan ${(n >> 2) & 1}. Digit biner terbaca dari kanan ke kiri.`,
          en: `${n} in binary is ${n.toString(2)}. & 1 reads the far right bit, and >>= 1 drops that bit. So first, second and third hold bits 0, 1 and 2: ${n & 1}, ${(n >> 1) & 1} and ${(n >> 2) & 1}. Binary digits are read from right to left.`,
        },
        task: {
          type: "trace",
          code: `let n = ${n};
const first = n & 1;
n >>= 1;
const second = n & 1;
n >>= 1;
const third = n & 1;`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["first", "n"] },
            { line: 5, visit: 1, variables: ["second", "n"] },
            { line: 6, visit: 1, variables: ["third"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-3-xor-cancel",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis angka dalam desimal.",
      en: "Fill in the variables right after the given line has run. Write numbers in decimal.",
    },
    ...varying(
      [9, 14],
      (int) => {
        const a = int(3, 20);
        return [a, a + int(1, 12)];
      },
      ([a, b]) => ({
        explanation: {
          id: `Setelah dua baris, seen = ${a} ^ ${b} = ${a ^ b}. XOR dengan ${a} sekali lagi menghapus ${a}, karena angka yang di-XOR dengan dirinya sendiri menjadi 0. Yang tersisa ${b}. Urutannya tidak penting, jadi trik ini bisa menemukan angka yang tidak punya pasangan.`,
          en: `After two lines, seen = ${a} ^ ${b} = ${a ^ b}. XOR with ${a} once more removes ${a}, because a number XORed with itself gives 0. ${b} is left. The order does not matter, so this trick can find the number that has no pair.`,
        },
        task: {
          type: "trace",
          code: `let seen = 0;
seen ^= ${a};
seen ^= ${b};
seen ^= ${a};`,
          checkpoints: [
            { line: 2, visit: 1, variables: ["seen"] },
            { line: 3, visit: 1, variables: ["seen"] },
            { line: 4, visit: 1, variables: ["seen"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-3-one-bit",
    prompt: {
      id: "n adalah bilangan bulat dari 1 sampai 1000. Kondisi mana yang bernilai true tepat saat hanya satu bit pada n yang menyala (1, 2, 4, 8, dan seterusnya)?",
      en: "n is a whole number from 1 to 1000. Which condition is true exactly when only one bit of n is on (1, 2, 4, 8 and so on)?",
    },
    choices: [
      {
        prompt: { id: "Kondisi", en: "Condition" },
        options: [
          { id: "(n & 1) === 0", en: "(n & 1) === 0" },
          { id: "(n & (n + 1)) === 0", en: "(n & (n + 1)) === 0" },
          { id: "(n & (n - 1)) === 0", en: "(n & (n - 1)) === 0" },
          { id: "n % 2 === 0", en: "n % 2 === 0" },
        ],
      },
    ],
    explanation: {
      id: "n - 1 membalik bit menyala paling kanan dan semua bit di kanannya, jadi n & (n - 1) mematikan bit itu. Hasilnya 0 hanya jika tidak ada bit lain. Memeriksa genap salah, karena 6 genap tetapi punya dua bit, dan 1 ganjil tetapi punya satu bit.",
      en: "n - 1 flips the lowest bit that is on and every bit to its right, so n & (n - 1) turns that bit off. The result is 0 only if there is no other bit. Checking for even is wrong, because 6 is even but has two bits, and 1 is odd but has one bit.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "operators-3-high-bit",
    prompt: {
      id: "x adalah bilangan bulat 32 bit apa saja, i dari 0 sampai 31, dan mask = 1 << i. Kondisi mana yang benar untuk memeriksa apakah bit i menyala, untuk semua x dan i?",
      en: "x is any 32-bit whole number, i is from 0 to 31 and mask = 1 << i. Which condition correctly tests whether bit i is on, for every x and i?",
    },
    choices: [
      {
        prompt: { id: "Kondisi", en: "Condition" },
        options: [
          { id: "(x & mask) > 0", en: "(x & mask) > 0" },
          { id: "(x & mask) !== 0", en: "(x & mask) !== 0" },
          { id: "(x & mask) === 1", en: "(x & mask) === 1" },
          { id: "(x | mask) !== 0", en: "(x | mask) !== 0" },
        ],
      },
    ],
    explanation: {
      id: "Bit 31 adalah tanda, jadi 1 << 31 bernilai negatif dan > 0 gagal di bit itu. === 1 hanya benar untuk bit 0, karena hasil AND adalah nilai bitnya. x | mask selalu punya bit i yang menyala, sehingga tidak memeriksa apa pun.",
      en: "Bit 31 is the sign, so 1 << 31 is negative and > 0 fails for that bit. === 1 is right only for bit 0, because the AND gives the value of the bit. x | mask always has bit i on, so it tests nothing.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "operators-3-count-ones",
    prompt: {
      id: "Tulis countOnes(n) yang mengembalikan banyaknya bit yang menyala pada n. n adalah bilangan bulat dari 0 sampai 15, jadi paling banyak ada 4 bit. Contoh: 13 adalah 1101, hasilnya 3. Tidak perlu loop.",
      en: "Write countOnes(n), which returns how many bits of n are on. n is a whole number from 0 to 15, so there are at most 4 bits. For example, 13 is 1101, so the result is 3. No loop is needed.",
    },
    starter: `function countOnes(n: number): number {
  return n & 1;
}`,
    solution: `function countOnes(n: number): number {
  return (n & 1) + ((n >> 1) & 1) + ((n >> 2) & 1) + ((n >> 3) & 1);
}`,
    explanation: {
      id: "n >> i memindahkan bit i ke posisi paling kanan, lalu & 1 membacanya sebagai 0 atau 1. Jumlahkan keempatnya. Tanda kurung wajib, karena + dikerjakan sebelum >> dan &.",
      en: "n >> i moves bit i to the far right, and & 1 reads it as 0 or 1. Add the four of them. The parentheses are required, because + runs before >> and &.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countOnes(13)", expected: "3" },
        { call: "countOnes(8)", expected: "1" },
        { call: "countOnes(0)", expected: "0", hidden: true },
        { call: "countOnes(15)", expected: "4", hidden: true },
        { call: "countOnes(6)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "operators-3-has-all",
    prompt: {
      id: "hasAll(flags, required) harus mengembalikan true hanya jika semua bit yang menyala di required juga menyala di flags. Jika required 0, hasilnya true. Kedua angka dari 0 sampai 1000. Kode ini salah. Perbaiki.",
      en: "hasAll(flags, required) must return true only when every bit that is on in required is also on in flags. When required is 0, the result is true. Both numbers are from 0 to 1000. This code is wrong. Fix it.",
    },
    starter: `function hasAll(flags: number, required: number): boolean {
  return (flags & required) !== 0;
}`,
    solution: `function hasAll(flags: number, required: number): boolean {
  return (flags & required) === required;
}`,
    explanation: {
      id: "flags & required menyisakan bit yang ada di keduanya. !== 0 sudah true walaupun hanya satu bit yang cocok. Semua bit ada hanya jika hasilnya sama persis dengan required.",
      en: "flags & required keeps the bits that are in both. !== 0 is already true when only one bit matches. Every bit is there only when the result is exactly required.",
    },
    task: {
      type: "code",
      tests: [
        { call: "hasAll(7, 5)", expected: "true" },
        { call: "hasAll(4, 5)", expected: "false" },
        { call: "hasAll(5, 5)", expected: "true", hidden: true },
        { call: "hasAll(0, 0)", expected: "true", hidden: true },
        { call: "hasAll(10, 5)", expected: "false", hidden: true },
      ],
    },
  },
];

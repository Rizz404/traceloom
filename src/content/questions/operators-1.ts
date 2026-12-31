import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "operators-1-average",
    prompt: predict,
    ...varying(
      [6, 11],
      (int) => {
        const a = int(2, 12);
        return [a, a + 2 * int(1, 6) + 1];
      },
      ([a, b]) => ({
        explanation: {
          id: `Tanpa tanda kurung, hanya b yang dibagi 2: ${a} + ${b / 2} = ${a + b / 2}. Dengan tanda kurung, penjumlahan dikerjakan dulu: ${a + b} / 2 = ${(a + b) / 2}. Lupa tanda kurung adalah kesalahan umum saat menghitung rata-rata.`,
          en: `Without parentheses only b is divided by 2: ${a} + ${b / 2} = ${a + b / 2}. With parentheses the addition runs first: ${a + b} / 2 = ${(a + b) / 2}. Forgetting the parentheses is a common mistake when you compute an average.`,
        },
        task: {
          type: "output",
          code: `const a = ${a};
const b = ${b};
console.log(a + b / 2);
console.log((a + b) / 2);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-1-power",
    prompt: predict,
    ...varying(
      [3, 5],
      (int) => [int(3, 4), int(2, 13)],
      ([a, k]) => ({
        explanation: {
          id: `** dikerjakan sebelum *, jadi baris pertama adalah ${k} * ${a * a} = ${k * a * a}, sedangkan tanda kurung membuat ${k * a} dipangkatkan menjadi ${(k * a) ** 2}. ** dikerjakan dari kanan, jadi 2 ** ${a} ** 2 adalah 2 ** ${a * a} = ${2 ** (a * a)}, bukan ${2 ** a} ** 2 = ${(2 ** a) ** 2}.`,
          en: `** runs before *, so the first line is ${k} * ${a * a} = ${k * a * a}, while the parentheses make ${k * a} get squared to ${(k * a) ** 2}. ** runs from the right, so 2 ** ${a} ** 2 is 2 ** ${a * a} = ${2 ** (a * a)}, not ${2 ** a} ** 2 = ${(2 ** a) ** 2}.`,
        },
        task: {
          type: "output",
          code: `console.log(${k} * ${a} ** 2);
console.log((${k} * ${a}) ** 2);
console.log(2 ** ${a} ** 2);
console.log((2 ** ${a}) ** 2);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-1-whole-quotient",
    prompt: predict,
    ...varying(
      [5, 3, 2],
      (int) => [int(4, 5), int(2, 9), int(1, 3)],
      ([size, full, rest]) => {
        const total = size * full + rest;
        return {
          explanation: {
            id: `/ tidak membulatkan, jadi ${total} / ${size} adalah ${total / size}. ${total} % ${size} adalah sisanya, ${rest}. Kalau sisa itu dikurangkan dulu, ${total - rest} habis dibagi ${size} dan hasilnya bilangan bulat ${full}.`,
            en: `/ does not round, so ${total} / ${size} is ${total / size}. ${total} % ${size} is the remainder, ${rest}. When that remainder is subtracted first, ${total - rest} divides evenly by ${size} and the result is the whole number ${full}.`,
          },
          task: {
            type: "output",
            code: `const total = ${total};
const size = ${size};
const rest = total % size;
console.log(total / size);
console.log((total - rest) / size);
console.log(rest);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "operators-1-swap-trace",
    prompt: fill,
    ...varying(
      [8, 35],
      (int) => [int(2, 30), int(31, 60)],
      ([a, b]) => ({
        explanation: {
          id: `Setelah baris 3, a menyimpan jumlahnya, ${a + b}. Baris 4 menghitung ${a + b} - ${b} = ${a}, jadi b mendapat nilai awal a. Baris 5 menghitung ${a + b} - ${a} = ${b}. Kedua nilai tertukar. Kesalahan umum adalah memakai nilai lama a di baris 4.`,
          en: `After line 3, a holds the sum, ${a + b}. Line 4 computes ${a + b} - ${b} = ${a}, so b gets the first value of a. Line 5 computes ${a + b} - ${a} = ${b}. The two values are swapped. A common mistake is to use the old a on line 4.`,
        },
        task: {
          type: "trace",
          code: `let a = ${a};
let b = ${b};
a = a + b;
b = a - b;
a = a - b;`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["a", "b"] },
            { line: 4, visit: 1, variables: ["a", "b"] },
            { line: 5, visit: 1, variables: ["a", "b"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-1-build-number",
    prompt: fill,
    ...varying(
      [4, 7, 2],
      (int) => [int(1, 9), int(1, 9), int(0, 9)],
      ([x, y, z]) => ({
        explanation: {
          id: `Mengalikan dengan 10 menggeser digit ke kiri dan memberi tempat untuk digit baru: ${x}, lalu ${x * 10 + y}, lalu ${x * 100 + y * 10 + z}. n %= 100 mengambil dua digit terakhir, yaitu ${y * 10 + z}.`,
          en: `Multiplying by 10 moves the digits left and makes room for a new one: ${x}, then ${x * 10 + y}, then ${x * 100 + y * 10 + z}. n %= 100 keeps the last two digits, which is ${y * 10 + z}.`,
        },
        task: {
          type: "trace",
          code: `let n = ${x};
n = n * 10 + ${y};
n = n * 10 + ${z};
n %= 100;`,
          checkpoints: [
            { line: 2, visit: 1, variables: ["n"] },
            { line: 3, visit: 1, variables: ["n"] },
            { line: 4, visit: 1, variables: ["n"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-1-odd-check",
    prompt: {
      id: "n adalah bilangan bulat apa saja, boleh negatif. === berarti sama dengan, dan !== berarti tidak sama dengan. Kondisi mana yang bernilai true tepat saat n ganjil?",
      en: "n is any whole number and may be negative. === means equal to, and !== means not equal to. Which condition is true exactly when n is odd?",
    },
    choices: [
      {
        prompt: { id: "Kondisi", en: "Condition" },
        options: [
          { id: "n % 2 === 1", en: "n % 2 === 1" },
          { id: "n % 2 !== 0", en: "n % 2 !== 0" },
          { id: "n % 2 === -1", en: "n % 2 === -1" },
          { id: "n / 2 !== 0", en: "n / 2 !== 0" },
        ],
      },
    ],
    explanation: {
      id: "Untuk bilangan ganjil negatif, % memberi -1, misalnya -7 % 2 adalah -1. Jadi n % 2 === 1 gagal untuk angka negatif, dan n % 2 === -1 gagal untuk angka positif. n / 2 !== 0 juga true untuk bilangan genap seperti 4.",
      en: "For a negative odd number, % gives -1, for example -7 % 2 is -1. So n % 2 === 1 fails for negative numbers, and n % 2 === -1 fails for positive ones. n / 2 !== 0 is also true for even numbers such as 4.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "operators-1-divide-twice",
    prompt: {
      id: "a = 24, b = 4, dan c = 2. Expression mana yang hasilnya sama dengan a / b / c?",
      en: "a = 24, b = 4 and c = 2. Which expression gives the same result as a / b / c?",
    },
    choices: [
      {
        prompt: { id: "Expression", en: "Expression" },
        options: [
          { id: "a / (b / c)", en: "a / (b / c)" },
          { id: "a * c / b", en: "a * c / b" },
          { id: "a / b * c", en: "a / b * c" },
          { id: "a / (b * c)", en: "a / (b * c)" },
        ],
      },
    ],
    explanation: {
      id: "a / b / c dikerjakan dari kiri: 24 / 4 = 6, lalu 6 / 2 = 3. Membagi dua kali sama dengan membagi sekali dengan hasil kali b dan c, yaitu 24 / 8 = 3. Tiga pilihan lain menghasilkan 12.",
      en: "a / b / c runs from the left: 24 / 4 = 6, then 6 / 2 = 3. Dividing twice is the same as dividing once by the product of b and c, which is 24 / 8 = 3. The other three options give 12.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "operators-1-digit-sum",
    prompt: {
      id: "Tulis digitSum(n) yang mengembalikan jumlah digit dari n. n adalah bilangan bulat dari 0 sampai 999. Contoh: 472 menghasilkan 4 + 7 + 2 = 13. Tidak perlu loop.",
      en: "Write digitSum(n), which returns the sum of the digits of n. n is a whole number from 0 to 999. For example, 472 gives 4 + 7 + 2 = 13. No loop is needed.",
    },
    starter: `function digitSum(n: number): number {
  return n % 10;
}`,
    solution: `function digitSum(n: number): number {
  const ones = n % 10;
  const tens = (n % 100 - ones) / 10;
  const hundreds = (n - n % 100) / 100;
  return hundreds + tens + ones;
}`,
    explanation: {
      id: "n % 10 mengambil digit satuan dan n % 100 mengambil dua digit terakhir. Karena / tidak membulatkan, kurangi dulu sisanya sebelum membagi dengan 10 atau 100.",
      en: "n % 10 takes the last digit and n % 100 takes the last two digits. Since / does not round, subtract the remainder before you divide by 10 or 100.",
    },
    task: {
      type: "code",
      tests: [
        { call: "digitSum(472)", expected: "13" },
        { call: "digitSum(7)", expected: "7" },
        { call: "digitSum(0)", expected: "0", hidden: true },
        { call: "digitSum(100)", expected: "1", hidden: true },
        { call: "digitSum(999)", expected: "27", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "operators-1-boxes",
    prompt: {
      id: "boxesNeeded(items, perBox) mengembalikan jumlah kotak yang dibutuhkan untuk semua barang. Satu kotak memuat perBox barang. items adalah bilangan bulat 0 atau lebih, dan perBox 1 atau lebih. Kode ini memberi satu kotak terlalu banyak pada sebagian kasus. Perbaiki.",
      en: "boxesNeeded(items, perBox) returns the number of boxes needed for all items. One box holds perBox items. items is a whole number, 0 or more, and perBox is 1 or more. This code gives one box too many in some cases. Fix it.",
    },
    starter: `function boxesNeeded(items: number, perBox: number): number {
  return (items - items % perBox) / perBox + 1;
}`,
    solution: `function boxesNeeded(items: number, perBox: number): number {
  const padded = items + perBox - 1;
  return (padded - padded % perBox) / perBox;
}`,
    explanation: {
      id: "Menambah 1 selalu salah saat barang pas memenuhi kotak, misalnya 12 barang dengan 3 per kotak, atau saat barang 0. Tambahkan perBox - 1 sebelum membagi, supaya hanya ada tambahan kotak kalau masih ada sisa.",
      en: "Always adding 1 is wrong when the items fill the boxes exactly, such as 12 items with 3 per box, or when there are 0 items. Add perBox - 1 before dividing, so an extra box appears only when something is left over.",
    },
    task: {
      type: "code",
      tests: [
        { call: "boxesNeeded(10, 3)", expected: "4" },
        { call: "boxesNeeded(12, 3)", expected: "4" },
        { call: "boxesNeeded(0, 5)", expected: "0", hidden: true },
        { call: "boxesNeeded(1, 5)", expected: "1", hidden: true },
        { call: "boxesNeeded(20, 20)", expected: "1", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "operators-2-truthiness",
    prompt: predict,
    explanation: {
      id: "! mengubah nilai menjadi boolean lalu membaliknya. Yang falsy hanya false, 0, \"\", null, undefined, dan NaN. Teks \"0\" dan teks berisi satu spasi tidak kosong, jadi keduanya truthy dan ! memberi false. Kesalahan umum adalah menganggap \"0\" sama dengan 0.",
      en: "! turns the value into a boolean and flips it. Only false, 0, \"\", null, undefined and NaN are falsy. The text \"0\" and a text with one space are not empty, so both are truthy and ! gives false. A common mistake is to treat \"0\" like 0.",
    },
    task: {
      type: "output",
      code: `console.log(!"0");
console.log(!" ");
console.log(!"");
console.log(!0);
console.log(!!"false");`,
    },
  },
  {
    ...base,
    id: "operators-2-operand-chain",
    prompt: predict,
    ...varying(
      [3, 8, 5],
      (int) => [int(1, 9), int(10, 19), int(20, 29)],
      ([a, b, c]) => ({
        explanation: {
          id: `&& dikerjakan sebelum ||. Baris pertama: ${a} && ${b} memberi ${b}, yang truthy, jadi hasilnya ${b}. Di baris kedua dan ketiga hasil && adalah 0, jadi || memberi ${c}. Di baris terakhir ${a} sudah truthy, jadi ${b} && ${c} tidak dijalankan.`,
          en: `&& runs before ||. First line: ${a} && ${b} gives ${b}, which is truthy, so the result is ${b}. On the second and third lines && gives 0, so || gives ${c}. On the last line ${a} is already truthy, so ${b} && ${c} does not run.`,
        },
        task: {
          type: "output",
          code: `const a = ${a};
const b = ${b};
const c = ${c};
console.log(a && b || c);
console.log(0 && b || c);
console.log(a && 0 || c);
console.log(a || b && c);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-2-boundaries",
    prompt: predict,
    ...varying(
      [10, 5],
      (int) => [int(1, 40), int(2, 20)],
      ([low, width]) => ({
        explanation: {
          id: `value sama dengan high, yaitu ${low + width}. < tidak menerima angka yang sama, sedangkan <= menerimanya. Karena itu baris pertama false dan baris kedua true. value tidak berada di luar rentang, dan value < high salah sehingga ! memberi true.`,
          en: `value is equal to high, which is ${low + width}. < does not accept an equal number, while <= does. So the first line is false and the second is true. value is not outside the range, and value < high is false, so ! gives true.`,
        },
        task: {
          type: "output",
          code: `const low = ${low};
const high = ${low + width};
const value = high;
console.log(value > low && value < high);
console.log(value >= low && value <= high);
console.log(value < low || value > high);
console.log(!(value < high));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-2-stored-result",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [7, 5],
      (int) => {
        const x = int(1, 9);
        return [x, 10 - x + int(0, 9)];
      },
      ([x, step]) => ({
        explanation: {
          id: `big dihitung saat x masih ${x}, jadi nilainya false dan tetap false walaupun x kemudian menjadi ${x + step}. both butuh keduanya true, jadi false. either cukup satu, dan x >= 10 sekarang benar. Kesalahan umum adalah mengira big ikut berubah.`,
          en: `big is computed while x is still ${x}, so it is false and stays false even when x becomes ${x + step}. both needs the two to be true, so it is false. either needs only one, and x >= 10 is now true. A common mistake is to think big changes too.`,
        },
        task: {
          type: "trace",
          code: `let x = ${x};
const big = x >= 10;
x += ${step};
const both = big && x >= 10;
const either = big || x >= 10;`,
          checkpoints: [
            { line: 2, visit: 1, variables: ["big"] },
            { line: 4, visit: 1, variables: ["x", "big", "both"] },
            { line: 5, visit: 1, variables: ["either"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-2-exactly-one",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [12],
      (int) => [6 * int(1, 30)],
      ([n]) => ({
        explanation: {
          id: `${n} habis dibagi 2 dan 3, jadi even dan third true. (even || third) benar, tetapi !(even && third) salah, sehingga first false. ${n + 3} hanya habis dibagi 3, jadi kedua perbandingan berbeda dan !== memberi true. Keduanya berarti "tepat satu".`,
          en: `${n} divides by both 2 and 3, so even and third are true. (even || third) is true, but !(even && third) is false, so first is false. ${n + 3} divides by 3 only, so the two comparisons differ and !== gives true. Both forms mean "exactly one".`,
        },
        task: {
          type: "trace",
          code: `let n = ${n};
const even = n % 2 === 0;
const third = n % 3 === 0;
const first = (even || third) && !(even && third);
n += 3;
const second = (n % 2 === 0) !== (n % 3 === 0);`,
          checkpoints: [
            { line: 4, visit: 1, variables: ["even", "third", "first"] },
            { line: 6, visit: 1, variables: ["n", "second"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "operators-2-opposite",
    prompt: {
      id: "Kondisi age >= 13 && age <= 19 memeriksa apakah seseorang remaja. Kondisi mana yang bernilai true tepat saat ia bukan remaja?",
      en: "The condition age >= 13 && age <= 19 checks whether someone is a teenager. Which condition is true exactly when the person is not a teenager?",
    },
    choices: [
      {
        prompt: { id: "Kondisi", en: "Condition" },
        options: [
          { id: "age < 13 && age > 19", en: "age < 13 && age > 19" },
          { id: "age <= 13 || age >= 19", en: "age <= 13 || age >= 19" },
          { id: "age < 13 || age > 19", en: "age < 13 || age > 19" },
          { id: "!(age >= 13) && !(age <= 19)", en: "!(age >= 13) && !(age <= 19)" },
        ],
      },
    ],
    explanation: {
      id: "Saat membalik kondisi, && berubah menjadi || dan tiap perbandingan dibalik: >= menjadi <, dan <= menjadi >. Memakai && tidak pernah true, karena tidak ada umur yang di bawah 13 sekaligus di atas 19.",
      en: "When you flip a condition, && becomes || and every comparison is flipped: >= becomes <, and <= becomes >. With && it is never true, because no age is below 13 and above 19 at once.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "operators-2-implies",
    prompt: {
      id: "Kapan !paid || sent bernilai false?",
      en: "When is !paid || sent false?",
    },
    choices: [
      {
        prompt: { id: "Nilai paid dan sent", en: "Values of paid and sent" },
        options: [
          { id: "paid false, sent false", en: "paid false, sent false" },
          { id: "paid true, sent false", en: "paid true, sent false" },
          { id: "paid false, sent true", en: "paid false, sent true" },
          { id: "paid true, sent true", en: "paid true, sent true" },
        ],
      },
    ],
    explanation: {
      id: "|| bernilai false hanya jika kedua sisi false. !paid false berarti paid true, dan sisi kanan false berarti sent false. ! hanya berlaku untuk paid, bukan untuk seluruh ekspresi.",
      en: "|| is false only when both sides are false. !paid is false when paid is true, and the right side is false when sent is false. ! applies only to paid, not to the whole expression.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "operators-2-leap-year",
    prompt: {
      id: "Tulis isLeapYear(year) yang mengembalikan true jika year tahun kabisat. Tahun kabisat habis dibagi 4. Tetapi tahun yang habis dibagi 100 bukan kabisat, kecuali habis dibagi 400. year adalah bilangan bulat 1 atau lebih.",
      en: "Write isLeapYear(year), which returns true when year is a leap year. A leap year divides by 4. But a year that divides by 100 is not a leap year, unless it divides by 400. year is a whole number, 1 or more.",
    },
    starter: `function isLeapYear(year: number): boolean {
  return year % 4 === 0;
}`,
    solution: `function isLeapYear(year: number): boolean {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}`,
    explanation: {
      id: "Ada dua jalan menjadi kabisat: habis dibagi 400, atau habis dibagi 4 tetapi tidak habis dibagi 100. Kesalahan umum adalah hanya memeriksa % 4, sehingga 1900 ikut dianggap kabisat.",
      en: "There are two ways to be a leap year: divide by 400, or divide by 4 but not by 100. A common mistake is to check only % 4, which also accepts 1900.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isLeapYear(2024)", expected: "true" },
        { call: "isLeapYear(1900)", expected: "false" },
        { call: "isLeapYear(2000)", expected: "true", hidden: true },
        { call: "isLeapYear(2023)", expected: "false", hidden: true },
        { call: "isLeapYear(2100)", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "operators-2-majority",
    prompt: {
      id: "Tulis majority(a, b, c) yang mengembalikan true jika minimal dua dari tiga nilai boolean itu true. Selain itu false.",
      en: "Write majority(a, b, c), which returns true when at least two of the three boolean values are true. Otherwise it returns false.",
    },
    starter: `function majority(a: boolean, b: boolean, c: boolean): boolean {
  return a && b;
}`,
    solution: `function majority(a: boolean, b: boolean, c: boolean): boolean {
  return (a && b) || (a && c) || (b && c);
}`,
    explanation: {
      id: "Ada tiga pasangan yang mungkin, dan cukup satu pasangan yang keduanya true. Hubungkan pasangan dengan ||. Memeriksa a && b saja melewatkan pasangan yang memakai c.",
      en: "There are three possible pairs, and one pair with both true is enough. Join the pairs with ||. Checking only a && b misses the pairs that use c.",
    },
    task: {
      type: "code",
      tests: [
        { call: "majority(true, true, false)", expected: "true" },
        { call: "majority(true, false, false)", expected: "false" },
        { call: "majority(true, false, true)", expected: "true", hidden: true },
        { call: "majority(false, true, true)", expected: "true", hidden: true },
        { call: "majority(false, false, false)", expected: "false", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "variables-1-doubling",
    prompt: predict,
    ...varying(
      [3],
      (int) => [int(2, 40)],
      ([a]) => ({
        explanation: {
          id: `n = n + n membaca n yang sekarang di kedua sisi +. Pertama ${a} + ${a} = ${a * 2}, lalu ${a * 2} + ${a * 2} = ${a * 4}, bukan ${a * 3}. Baris terakhir mengurangi nilai awal satu kali: ${a * 4} - ${a} = ${a * 3}.`,
          en: `n = n + n reads the current n on both sides of +. First ${a} + ${a} = ${a * 2}, then ${a * 2} + ${a * 2} = ${a * 4}, not ${a * 3}. The last assignment takes the first value off once: ${a * 4} - ${a} = ${a * 3}.`,
        },
        task: {
          type: "output",
          code: `let n = ${a};
n = n + n;
console.log(n);
n = n + n;
console.log(n);
n = n - ${a};
console.log(n);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-1-quotes",
    prompt: predict,
    ...varying(
      [15, 3],
      (int) => [int(8, 40), int(2, 9)],
      ([a, b]) => ({
        explanation: {
          id: `Teks di dalam tanda kutip dicetak apa adanya, jadi baris pertama adalah age + ${b}. Tanpa kutip, age dibaca sebagai variabel: ${a} + ${b} = ${a + b}. Tidak ada tanda =, sehingga age tetap ${a}.`,
          en: `Text inside quotes is printed as it is, so the first line is age + ${b}. Without quotes, age is read as a variable: ${a} + ${b} = ${a + b}. There is no = sign, so age stays ${a}.`,
        },
        task: {
          type: "output",
          code: `let age = ${a};
console.log("age + ${b}");
console.log(age + ${b});
console.log(age);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-1-together-or-one-by-one",
    prompt: predict,
    ...varying(
      [2, 3],
      (int) => [int(1, 9), int(1, 9)],
      ([a, gap]) => {
        const b = a + gap;
        return {
          explanation: {
            id: `Destructuring menghitung seluruh ruas kanan dulu, jadi a + b memakai a lama: ${a} + ${b} = ${a + b}. Kalau ditulis dua baris, c sudah berisi ${b} saat d dihitung, sehingga d = ${b} + ${b} = ${b * 2}.`,
            en: `Destructuring works out the whole right side first, so a + b uses the old a: ${a} + ${b} = ${a + b}. Written as two lines, c already holds ${b} when d is computed, so d = ${b} + ${b} = ${b * 2}.`,
          },
          task: {
            type: "output",
            code: `let a = ${a};
let b = ${b};
[a, b] = [b, a + b];
console.log(a, b);
let c = ${a};
let d = ${b};
c = d;
d = c + d;
console.log(c, d);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "variables-1-running-total",
    prompt: fill,
    ...varying(
      [4, 7, 12],
      (int) => [int(1, 9), int(1, 9), int(10, 20)],
      ([a, b, c]) => ({
        explanation: {
          id: `total = total + item menambahkan isi item pada saat itu: ${a}, lalu ${a} + ${b} = ${a + b}. Baris terakhir hanya mengganti item menjadi ${c}. total tidak ikut berubah karena tidak ada baris yang mengisinya lagi.`,
          en: `total = total + item adds what item holds at that moment: ${a}, then ${a} + ${b} = ${a + b}. The last line only changes item to ${c}. total does not change, because no line assigns it again.`,
        },
        task: {
          type: "trace",
          code: `let total = 0;
let item = ${a};
total = total + item;
item = ${b};
total = total + item;
item = ${c};`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["total", "item"] },
            { line: 5, visit: 1, variables: ["total", "item"] },
            { line: 6, visit: 1, variables: ["total", "item"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-1-arithmetic-swap",
    prompt: fill,
    ...varying(
      [3, 5],
      (int) => [int(1, 9), int(1, 9)],
      ([a, gap]) => {
        const b = a + gap;
        return {
          explanation: {
            id: `a lebih dulu menyimpan jumlahnya, ${a + b}. b = a - b menghasilkan ${a + b} - ${b} = ${a}, yaitu a lama. Lalu a = a - b memakai b yang baru: ${a + b} - ${a} = ${b}. Kedua nilai tertukar tanpa variabel ketiga, karena setiap baris memakai nilai terbaru.`,
            en: `a first holds the sum, ${a + b}. b = a - b gives ${a + b} - ${b} = ${a}, which is the old a. Then a = a - b uses the new b: ${a + b} - ${a} = ${b}. The two values are swapped without a third variable, because each line uses the newest values.`,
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
        };
      },
    ),
  },
  {
    ...base,
    id: "variables-1-capital-letter",
    prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
    code: `let count = 4;
console.log(count);
count = count + 1;
console.log(Count);`,
    choices: [
      {
        prompt: { id: "Perilaku program", en: "Program behavior" },
        options: [
          { id: "Mencetak 4, lalu 5", en: "Prints 4, then 5" },
          { id: "Mencetak 4, lalu berhenti dengan error", en: "Prints 4, then stops with an error" },
          { id: "Mencetak 4, lalu 4", en: "Prints 4, then 4" },
          { id: "Error sebelum mencetak apa pun", en: "Fails before printing anything" },
        ],
      },
    ],
    explanation: {
      id: "Huruf besar dan kecil dibedakan, jadi Count bukan count. Tidak ada variabel bernama Count. Baris 2 sudah mencetak 4, lalu baris 4 berhenti dengan ReferenceError. Pemeriksa tipe juga akan menandai kesalahan ini sebelum program dijalankan.",
      en: "Uppercase and lowercase are different, so Count is not count. No variable is called Count. Line 2 has already printed 4, then line 4 stops with a ReferenceError. The type checker would also flag this mistake before the program runs.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "variables-1-line-order",
    prompt: {
      id: "Dua baris mana yang bisa ditukar posisinya tanpa mengubah output?",
      en: "Which two lines can trade places without changing the output?",
    },
    code: `let a = 2;
let b = 5;
a = a + 1;
let c = a * 2;
b = b + 1;
console.log(a, b, c);`,
    choices: [
      {
        prompt: { id: "Baris yang ditukar", en: "Lines to swap" },
        options: [
          { id: "Baris 3 dan 4", en: "Lines 3 and 4" },
          { id: "Baris 1 dan 3", en: "Lines 1 and 3" },
          { id: "Baris 4 dan 5", en: "Lines 4 and 5" },
          { id: "Baris 5 dan 6", en: "Lines 5 and 6" },
        ],
      },
    ],
    explanation: {
      id: "Baris 4 hanya memakai a dan membuat c, sedangkan baris 5 hanya memakai b. Keduanya tidak saling bergantung. Menukar 3 dan 4 membuat c memakai a lama. Menukar 1 dan 3 memakai a sebelum dibuat. Menukar 5 dan 6 mencetak b sebelum ditambah.",
      en: "Line 4 only uses a and creates c, while line 5 only uses b. They do not depend on each other. Swapping 3 and 4 makes c use the old a. Swapping 1 and 3 uses a before it is created. Swapping 5 and 6 prints b before it is increased.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "variables-1-score-steps",
    prompt: {
      id: "Tulis scoreAfter(score, bonus, penalty). Mulai dari score: tambahkan bonus, lalu kalikan hasilnya dengan 2, lalu kurangi penalty. Kembalikan nilai akhirnya. Hasilnya boleh negatif.",
      en: "Write scoreAfter(score, bonus, penalty). Start from score: add bonus, then multiply the result by 2, then subtract penalty. Return the final value. The result may be negative.",
    },
    starter: `function scoreAfter(score: number, bonus: number, penalty: number): number {
  return score;
}`,
    solution: `function scoreAfter(score: number, bonus: number, penalty: number): number {
  score = score + bonus;
  score = score * 2;
  score = score - penalty;
  return score;
}`,
    explanation: {
      id: "Setiap langkah memakai hasil langkah sebelumnya, jadi simpan kembali ke score. Urutannya penting: bonus ikut dikalikan 2, sedangkan penalty tidak.",
      en: "Each step uses the result of the step before, so store it back into score. The order matters: the bonus is doubled too, while the penalty is not.",
    },
    task: {
      type: "code",
      tests: [
        { call: "scoreAfter(5, 1, 2)", expected: "10" },
        { call: "scoreAfter(0, 3, 1)", expected: "5" },
        { call: "scoreAfter(10, 0, 0)", expected: "20", hidden: true },
        { call: "scoreAfter(2, 2, 20)", expected: "-12", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "variables-1-stale-total",
    prompt: {
      id: "discount dipotong dari harga setiap barang, lalu total yang dibayar adalah harga baru dikali count. pay masih mengembalikan total tanpa diskon. Perbaiki. count bisa 0, dan discount tidak pernah lebih besar dari price.",
      en: "discount is taken off the price of each item, and the total to pay is the new price times count. pay still returns the total without the discount. Fix it. count can be 0, and discount is never larger than price.",
    },
    starter: `function pay(price: number, count: number, discount: number): number {
  let total = price * count;
  price = price - discount;
  return total;
}`,
    solution: `function pay(price: number, count: number, discount: number): number {
  price = price - discount;
  let total = price * count;
  return total;
}`,
    explanation: {
      id: "total dihitung sekali, pada saat barisnya dijalankan, dengan price lama. Mengubah price sesudahnya tidak menghitung ulang total. Ubah price dulu, baru hitung total.",
      en: "total is computed once, when its line runs, with the old price. Changing price afterwards does not recompute total. Change price first, then compute total.",
    },
    task: {
      type: "code",
      tests: [
        { call: "pay(10, 3, 2)", expected: "24" },
        { call: "pay(5, 2, 0)", expected: "10" },
        { call: "pay(7, 0, 3)", expected: "0", hidden: true },
        { call: "pay(4, 5, 4)", expected: "0", hidden: true },
        { call: "pay(9, 1, 1)", expected: "8", hidden: true },
      ],
    },
  },
];

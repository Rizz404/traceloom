import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "variables-3" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Jika ada nama yang sama, isi variabel yang dipakai oleh baris itu.",
  en: "Fill in the variables right after the given line has run. If a name exists twice, give the variable that line uses.",
};
const happens = { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" };
const behavior = { id: "Perilaku program", en: "Program behavior" };

export const variables3: Question[] = [
  {
    ...base,
    id: "variables-3-shadow-or-assign",
    prompt: predict,
    explanation: {
      id: "Blok pertama punya let x, jadi itu kotak baru dan x luar tetap 1. Blok kedua tidak punya let, sehingga x = 5 mengubah x luar. Perubahan itu tidak dibatalkan saat blok selesai.",
      en: "The first block has let x, so it is a new box and the outer x stays 1. The second block has no let, so x = 5 changes the outer x. That change is not undone when the block ends.",
    },
    task: {
      type: "output",
      code: `let x = 1;
{
  let x = 2;
  x = x + 10;
  console.log(x);
}
console.log(x);
{
  x = 5;
}
console.log(x);`,
    },
  },
  {
    ...base,
    id: "variables-3-lookup",
    prompt: fill,
    explanation: {
      id: "Di blok terdalam tidak ada step maupun total, jadi pencarian naik satu level dan menemukan step = 5, lalu naik lagi untuk total. Setelah blok selesai, step yang terlihat adalah step luar, yaitu 1.",
      en: "The innermost block has neither step nor total, so the lookup goes one level out and finds step = 5, then goes further out for total. After the block ends, the visible step is the outer one, which is 1.",
    },
    task: {
      type: "trace",
      code: `let total = 0;
let step = 1;
{
  let step = 5;
  {
    total = total + step;
  }
}
total = total + step;`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["total", "step"] },
        { line: 9, visit: 1, variables: ["total", "step"] },
      ],
    },
  },
  {
    ...base,
    id: "variables-3-const",
    prompt: happens,
    code: `const limit = 3;
console.log(limit);
limit = limit + 1;
console.log(limit);`,
    choices: [
      {
        prompt: behavior,
        options: [
          { id: "Mencetak 3, lalu 4", en: "Prints 3, then 4" },
          { id: "Mencetak 3, lalu berhenti dengan error", en: "Prints 3, then stops with an error" },
          { id: "Mencetak 3, lalu 3", en: "Prints 3, then 3" },
          { id: "Error sebelum mencetak apa pun", en: "Fails before printing anything" },
        ],
      },
    ],
    explanation: {
      id: "const tidak boleh diberi nilai baru. Baris 1 dan 2 berjalan normal, lalu baris 3 melempar TypeError sehingga baris 4 tidak dijalankan. Error ini muncul saat baris itu dijalankan, bukan diam-diam diabaikan.",
      en: "A const cannot get a new value. Lines 1 and 2 run normally, then line 3 throws a TypeError, so line 4 never runs. The assignment is not silently ignored.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "variables-3-three-levels",
    prompt: predict,
    explanation: {
      id: "Di blok terdalam, a berasal dari blok tengah dan b dari blok itu sendiri, jadi a menjadi 30. Setelah blok itu selesai, b merujuk ke b paling luar, sehingga 2 + 30 = 32. a paling luar tidak pernah disentuh.",
      en: "In the innermost block, a comes from the middle block and b from the block itself, so a becomes 30. After that block ends, b means the outermost b, so 2 + 30 = 32. The outermost a is never touched.",
    },
    task: {
      type: "output",
      code: `let a = 1;
let b = 2;
{
  let a = 10;
  {
    let b = 20;
    a = a + b;
    console.log(a, b);
  }
  b = b + a;
  console.log(a, b);
}
console.log(a, b);`,
    },
  },
  {
    ...base,
    id: "variables-3-dead-zone",
    prompt: happens,
    code: `let n = 1;
{
  console.log(n);
  let n = 2;
}
console.log(n);`,
    choices: [
      {
        prompt: behavior,
        options: [
          { id: "Mencetak 1, lalu 1", en: "Prints 1, then 1" },
          { id: "Mencetak 2, lalu 1", en: "Prints 2, then 1" },
          { id: "Mencetak undefined, lalu 1", en: "Prints undefined, then 1" },
          { id: "Berhenti dengan error tanpa mencetak apa pun", en: "Stops with an error and prints nothing" },
        ],
      },
    ],
    explanation: {
      id: "Karena blok itu mendeklarasikan n, nama n di seluruh blok merujuk ke n milik blok, bukan n luar. Di baris 3 variabel itu belum diisi, yang disebut temporal dead zone, sehingga muncul ReferenceError.",
      en: "Because the block declares n, the name n means the block's own n in the whole block, not the outer one. On line 3 it is not initialized yet, which is called the temporal dead zone, so a ReferenceError is thrown.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "variables-3-boxes",
    prompt: fill,
    explanation: {
      id: "y tidak dideklarasikan ulang di dalam blok, jadi semua perubahannya mengenai y luar. x di dalam blok adalah kotak baru bernilai 10, lalu 10 + 6 = 16. Setelah blok, x kembali merujuk ke kotak luar yang masih 1, sedangkan y tetap 16.",
      en: "y is not declared again inside the block, so every change hits the outer y. The inner x is a new box holding 10, then 10 + 6 = 16. After the block, x means the outer box that still holds 1, while y stays 16.",
    },
    task: {
      type: "trace",
      code: `let x = 1;
let y = x + 1;
{
  y = y * 3;
  let x = 10;
  x = x + y;
  y = x;
}
x = x + 1;`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["y"] },
        { line: 6, visit: 1, variables: ["x", "y"] },
        { line: 9, visit: 1, variables: ["x", "y"] },
      ],
    },
  },
  {
    ...base,
    id: "variables-3-sibling-blocks",
    prompt: predict,
    ...varying(
      [5, 3, 4],
      (int) => [int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Kedua block punya part masing-masing. Block pertama menambahkan ${b} ke total luar, jadi total menjadi ${a + b}. part itu hilang saat blocknya selesai. Block kedua membuat part baru berisi ${c}, yang menjadi ${c * 2} tanpa mengubah total.`,
          en: `Each block has its own part. The first block adds ${b} to the outer total, so total becomes ${a + b}. That part is gone when its block ends. The second block creates a new part with ${c}, which becomes ${c * 2} without changing total.`,
        },
        task: {
          type: "output",
          code: `let total = ${a};
{
  let part = ${b};
  total = total + part;
}
{
  let part = ${c};
  part = part * 2;
  console.log(total, part);
}
console.log(total);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-3-nearest-box",
    prompt: predict,
    ...varying(
      [1, 10, 5],
      (int) => [int(1, 9), int(10, 19), int(1, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `n = n + ${c} tidak punya let, jadi mengubah kotak terdekat saat mencari ke luar, yaitu n milik block tengah, bukan n paling luar. n tengah menjadi ${b + c}. n paling luar tetap ${a}.`,
          en: `n = n + ${c} has no let, so it changes the nearest box found looking outward: the n of the middle block, not the outermost n. The middle n becomes ${b + c}. The outermost n stays ${a}.`,
        },
        task: {
          type: "output",
          code: `let n = ${a};
{
  let n = ${b};
  {
    n = n + ${c};
  }
  console.log(n);
}
console.log(n);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-3-result-escapes",
    prompt: predict,
    ...varying(
      [20, 7],
      (int) => [int(20, 30), int(2, 9)],
      ([a, b]) => ({
        explanation: {
          id: `Di dalam block, price berarti price baru, yaitu ${b}. doubled tidak dideklarasikan ulang, jadi hasil ${b * 2} disimpan di kotak luar dan tetap ada setelah block selesai. price luar masih ${a}.`,
          en: `Inside the block, price means the new price, ${b}. doubled is not declared again, so the result ${b * 2} is stored in the outer box and stays after the block ends. The outer price is still ${a}.`,
        },
        task: {
          type: "output",
          code: `let price = ${a};
let doubled = price;
{
  let price = ${b};
  doubled = price * 2;
}
console.log(price, doubled);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-3-block-swap",
    prompt: fill,
    ...varying(
      [3, 4],
      (int) => [int(1, 9), int(1, 9)],
      ([a, gap]) => {
        const b = a + gap;
        return {
          explanation: {
            id: `temp hanya hidup di dalam block, tetapi a dan b adalah kotak luar. Pertukarannya tetap berlaku setelah block selesai: a = ${b} dan b = ${a}. Lalu a menjadi ${b + 1}.`,
            en: `temp lives only inside the block, but a and b are outer boxes. The swap stays after the block ends: a = ${b} and b = ${a}. Then a becomes ${b + 1}.`,
          },
          task: {
            type: "trace",
            code: `let a = ${a};
let b = ${b};
{
  const temp = a;
  a = b;
  b = temp;
}
a = a + 1;`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["temp", "a", "b"] },
              { line: 8, visit: 1, variables: ["a", "b"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "variables-3-inner-const",
    prompt: fill,
    ...varying(
      [3, 4],
      (int) => [int(2, 9), int(2, 9)],
      ([a, b]) => ({
        explanation: {
          id: `Di block terdalam, base adalah const baru berisi total + 1 = ${a * b + 1}, jadi result = ${a * b + 1} + ${b} = ${a * b + 1 + b}. Setelah block itu selesai, base berarti base luar, yaitu ${a}. Hasil akhirnya ${a * b + 1 + b + a}. Membuat const dengan nama sama di block dalam boleh, karena itu kotak lain.`,
          en: `In the innermost block, base is a new const holding total + 1 = ${a * b + 1}, so result = ${a * b + 1} + ${b} = ${a * b + 1 + b}. After that block ends, base means the outer base, ${a}. The final result is ${a * b + 1 + b + a}. A const with the same name in an inner block is allowed, because it is another box.`,
        },
        task: {
          type: "trace",
          code: `const base = ${a};
const rate = ${b};
let result = 0;
{
  const total = base * rate;
  {
    const base = total + 1;
    result = base + rate;
  }
  result = result + base;
}`,
          checkpoints: [
            { line: 8, visit: 1, variables: ["base", "result"] },
            { line: 10, visit: 1, variables: ["base", "result"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-3-allowed-lines",
    prompt: {
      id: "Satu baris akan ditaruh di tempat komentar. Baris mana yang menimbulkan error?",
      en: "One line will be put where the comment is. Which line causes an error?",
    },
    code: `const max = 5;
{
  // baris baru / new line
}
console.log(max);`,
    choices: [
      {
        prompt: { id: "Baris yang error", en: "Line with the error" },
        options: [
          { id: "const max = 9;", en: "const max = 9;" },
          { id: "let max = 9;", en: "let max = 9;" },
          { id: "max = 9;", en: "max = 9;" },
          { id: "const copy = max + 1;", en: "const copy = max + 1;" },
        ],
      },
    ],
    explanation: {
      id: "max = 9 tanpa let atau const mengisi ulang const luar, jadi muncul TypeError. const max dan let max membuat kotak baru di dalam block, dan itu boleh. copy hanya membaca max.",
      en: "max = 9 without let or const assigns the outer const again, so a TypeError is thrown. const max and let max create a new box inside the block, which is allowed. copy only reads max.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "variables-3-after-the-block",
    prompt: happens,
    code: `{
  let bonus = 5;
  console.log(bonus);
}
console.log(bonus);`,
    choices: [
      {
        prompt: behavior,
        options: [
          { id: "Mencetak 5, lalu 5", en: "Prints 5, then 5" },
          { id: "Mencetak 5, lalu undefined", en: "Prints 5, then undefined" },
          { id: "Mencetak 5, lalu berhenti dengan error", en: "Prints 5, then stops with an error" },
          { id: "Error sebelum mencetak apa pun", en: "Fails before printing anything" },
        ],
      },
    ],
    explanation: {
      id: "bonus hanya ada di dalam block. Di baris 5 tidak ada lagi variabel bernama bonus, sehingga muncul ReferenceError, bukan undefined. Baris 3 sudah mencetak 5 sebelumnya.",
      en: "bonus exists only inside the block. On line 5 there is no variable called bonus any more, so a ReferenceError is thrown, not undefined. Line 3 has already printed 5 before that.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "variables-3-spend",
    prompt: {
      id: "spend(cost) harus mengurangi variabel balance yang ada di luar. balanceAfter memanggil spend dua kali, lalu mengembalikan balance. Sekarang balance tidak pernah berubah. Perbaiki spend. balance boleh menjadi negatif, dan cost bisa 0.",
      en: "spend(cost) must lower the balance variable outside. balanceAfter calls spend twice and then returns balance. Right now balance never changes. Fix spend. balance may become negative, and cost can be 0.",
    },
    starter: `let balance = 100;

function spend(cost: number) {
  let balance = 100 - cost;
}

function balanceAfter(first: number, second: number): number {
  spend(first);
  spend(second);
  return balance;
}`,
    solution: `let balance = 100;

function spend(cost: number) {
  balance = balance - cost;
}

function balanceAfter(first: number, second: number): number {
  spend(first);
  spend(second);
  return balance;
}`,
    explanation: {
      id: "let balance di dalam spend membuat kotak baru yang hilang saat function selesai. Tanpa let, assignment mengubah balance luar. Ruas kanan juga harus membaca balance, bukan angka 100, supaya pengurangan kedua memakai hasil yang pertama.",
      en: "let balance inside spend creates a new box that is gone when the function ends. Without let, the assignment changes the outer balance. The right side must also read balance, not the number 100, so that the second spend uses the result of the first.",
    },
    task: {
      type: "code",
      tests: [
        { call: "balanceAfter(10, 20)", expected: "70" },
        { call: "balanceAfter(5, 5)", expected: "90" },
        { call: "balanceAfter(0, 0)", expected: "100", hidden: true },
        { call: "balanceAfter(60, 50)", expected: "-10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "variables-3-preview",
    prompt: {
      id: "preview(extra) harus mengembalikan total + extra tanpa mengubah variabel total di luar. extra bisa 0 atau negatif. Kode ini ikut mengubah total. Perbaiki. Test seperti preview(5) * 1000 + total memeriksa hasil dan total sekaligus.",
      en: "preview(extra) must return total + extra without changing the total variable outside. extra can be 0 or negative. This code changes total as well. Fix it. A test such as preview(5) * 1000 + total checks the result and total at once.",
    },
    starter: `let total = 10;

function preview(extra: number): number {
  total = total + extra;
  return total;
}`,
    solution: `let total = 10;

function preview(extra: number): number {
  const next = total + extra;
  return next;
}`,
    explanation: {
      id: "total = ... tanpa let atau const mengubah kotak luar, dan perubahan itu tetap ada setelah function selesai. Simpan hasilnya di variabel baru di dalam function, atau langsung return total + extra.",
      en: "total = ... without let or const changes the outer box, and that change stays after the function ends. Store the result in a new variable inside the function, or return total + extra directly.",
    },
    task: {
      type: "code",
      tests: [
        { call: "preview(5) * 1000 + total", expected: "15010" },
        { call: "preview(3) + preview(4)", expected: "27" },
        { call: "preview(0)", expected: "10", hidden: true },
        { call: "preview(-10) * 1000 + total", expected: "10", hidden: true },
        { call: "preview(90) * 1000 + total", expected: "100010", hidden: true },
      ],
    },
  },
];

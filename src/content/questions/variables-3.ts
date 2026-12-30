import type { Question } from "../types";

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
];

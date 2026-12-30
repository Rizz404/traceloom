import type { Question } from "../types";

const base = { version: 1, level: "set-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const set1: Question[] = [
  {
    ...base,
    id: "set-1-add-delete",
    prompt: predict,
    explanation: {
      id: "Menambah \"red\" untuk kedua kalinya tidak berpengaruh, jadi size 2. delete mengembalikan true saat nilainya ada dan false saat tidak ada. Setelah dihapus, has mengembalikan false.",
      en: "Adding \"red\" a second time does nothing, so size is 2. delete returns true when the value was there and false when it was not. After the removal, has returns false.",
    },
    task: {
      type: "output",
      code: `const colors = new Set<string>();
colors.add("red");
colors.add("blue");
colors.add("red");
console.log(colors.size);
console.log(colors.delete("red"));
console.log(colors.delete("green"));
console.log(colors.has("red"), colors.size);`,
    },
  },
  {
    ...base,
    id: "set-1-order",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const seen = new Set([3, 1, 3, 2, 1]);
seen.add(3);
let line = "";
for (const value of seen) line += value;
console.log(line);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "123", en: "123" },
          { id: "31321", en: "31321" },
          { id: "312", en: "312" },
          { id: "213", en: "213" },
        ],
      },
    ],
    explanation: {
      id: "Set menyimpan tiap nilai sekali, sesuai urutan pertama kali masuk. Set tidak mengurutkan nilai, dan menambahkan 3 lagi tidak memindahkannya.",
      en: "A Set keeps each value once, in the order it was first added. It does not sort, and adding 3 again does not move it.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "set-1-first-repeat",
    prompt: fill,
    explanation: {
      id: "Sebelum menambah, loop memeriksa apakah nilainya sudah pernah dilihat. Nilai 7 muncul lagi pada putaran ketiga, jadi repeat = 7 dan break berjalan. Nilai 4 yang juga berulang tidak pernah dicapai.",
      en: "Before adding, the loop checks whether the value was seen already. 7 shows up again on the third pass, so repeat = 7 and break runs. The repeated 4 is never reached.",
    },
    task: {
      type: "trace",
      code: `const numbers = [7, 4, 7, 4];
const seen = new Set<number>();
let repeat = -1;
for (const x of numbers) {
  if (seen.has(x)) {
    repeat = x;
    break;
  }
  seen.add(x);
}
const size = seen.size;`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["x", "repeat"] },
        { line: 6, visit: 1, variables: ["x", "repeat"] },
        { line: 11, visit: 1, variables: ["repeat", "size"] },
      ],
    },
  },
  {
    ...base,
    id: "set-1-references",
    prompt: predict,
    explanation: {
      id: "Set membandingkan object berdasarkan referensi, bukan isinya. b isinya sama dengan a tetapi object yang berbeda, jadi keduanya disimpan. c menunjuk object yang sama dengan a, sehingga tidak menambah apa pun.",
      en: "A Set compares objects by reference, not by content. b has the same content as a but is a different object, so both are stored. c points to the same object as a, so it adds nothing.",
    },
    task: {
      type: "output",
      code: `const a = { id: 1 };
const b = { id: 1 };
const c = a;
const set = new Set([a, b, c]);
console.log(set.size);
console.log(set.has(c));
console.log(set.has({ id: 1 }));`,
    },
  },
  {
    ...base,
    id: "set-1-has-cost",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Loop pertama mencetak sekali per putaran, tetapi Set hanya menyimpan 0, 1, dan 2 jika n cukup besar. Loop kedua berjalan n kali dan mencetak sekali per putaran, apa pun hasil has. Totalnya 2n, linear.",
      en: "The first loop logs once per pass, although the Set only ever holds 0, 1 and 2 when n is large enough. The second loop runs n times and logs once per pass, whatever has returns. The total is 2n, linear.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const seen = new Set<number>();
  for (let i = 0; i < n; i++) {
    seen.add(i % 3);
    console.log("add", i);
  }
  for (let i = 0; i < n; i++) {
    console.log(seen.has(i));
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "2n",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "set-1-unique",
    prompt: {
      id: "unique(xs) harus mengembalikan array baru berisi nilai xs tanpa duplikat, sesuai urutan kemunculan pertama. xs boleh kosong dan tidak boleh diubah.",
      en: "unique(xs) must return a new array with the values of xs without duplicates, in the order of first appearance. xs may be empty and must not be changed.",
    },
    starter: `function unique(xs: number[]): number[] {
  return xs;
}`,
    solution: `function unique(xs: number[]): number[] {
  return [...new Set(xs)];
}`,
    explanation: {
      id: "new Set(xs) membuang duplikat dan menjaga urutan pertama, lalu spread mengubahnya kembali menjadi array. Mengurutkan xs lebih dulu salah, karena urutan berubah dan xs ikut termodifikasi.",
      en: "new Set(xs) drops duplicates and keeps the first order, and spread turns it back into an array. Sorting xs first is wrong, because the order changes and xs is modified.",
    },
    task: {
      type: "code",
      tests: [
        { call: "unique([2, 1, 2, 3, 1])", expected: "[2, 1, 3]" },
        { call: "unique([5, 5, 5])", expected: "[5]" },
        { call: "unique([])", expected: "[]", hidden: true },
        { call: "unique([0, -1, 0])", expected: "[0, -1]", hidden: true },
        { call: "((xs) => [unique(xs), xs])([3, 1, 3])", expected: "[[3, 1], [3, 1, 3]]", hidden: true },
      ],
    },
  },
];

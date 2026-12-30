import type { Question } from "../types";

const base = { version: 1, level: "combination-permutation-1" };

export const combinationPermutation1: Question[] = [
  {
    ...base,
    id: "combination-permutation-1-subset-order",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Setiap panggilan mencetak subset saat ini sebelum menambah elemen. Rekursi menyelesaikan semua subset yang diawali 1 dulu, baru pindah ke 2 lalu 3. Subset kosong tercetak pertama sebagai {}.",
      en: "Every call prints the current subset before adding elements. The recursion finishes all subsets that start with 1 first, then moves to 2 and 3. The empty subset prints first as {}.",
    },
    task: {
      type: "output",
      code: `const items = [1, 2, 3];
const path: number[] = [];
function go(start: number): void {
  console.log("{" + path.join(",") + "}");
  for (let i = start; i < items.length; i++) {
    path.push(items[i]);
    go(i + 1);
    path.pop();
  }
}
go(0);`,
    },
  },
  {
    ...base,
    id: "combination-permutation-1-count",
    prompt: {
      id: "Ada 4 buah berbeda. Urutan pemilihan tidak penting.",
      en: "There are 4 different fruits. The order of picking does not matter.",
    },
    choices: [
      {
        prompt: {
          id: "Banyaknya semua subset, termasuk yang kosong",
          en: "Number of all subsets, including the empty one",
        },
        options: [
          { id: "8", en: "8" },
          { id: "16", en: "16" },
          { id: "24", en: "24" },
        ],
      },
      {
        prompt: { id: "Banyaknya cara memilih tepat 2 buah", en: "Number of ways to pick exactly 2 fruits" },
        options: [
          { id: "6", en: "6" },
          { id: "8", en: "8" },
          { id: "12", en: "12" },
        ],
      },
    ],
    explanation: {
      id: "Tiap buah punya dua pilihan, ambil atau tidak, jadi 2^4 = 16 subset. Untuk dua buah ada 4 × 3 = 12 urutan, dibagi 2 karena urutan tidak penting, hasilnya 6.",
      en: "Each fruit has two options, take it or not, so there are 2^4 = 16 subsets. For two fruits there are 4 × 3 = 12 ordered picks, divided by 2 because order does not matter, which gives 6.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "combination-permutation-1-pair-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "Fill in the variables right after the given line has run. Write arrays like [1, 2].",
    },
    explanation: {
      id: "Parameter start membuat pilihan berikutnya selalu berada di kanan pilihan sebelumnya. Pasangan yang terbentuk adalah 56, 57, lalu 67. Pasangan seperti 65 tidak pernah muncul.",
      en: "The start parameter keeps the next pick to the right of the previous one. The pairs formed are 56, 57 and then 67. A pair like 65 never appears.",
    },
    task: {
      type: "trace",
      code: `const items = [5, 6, 7];
const path: number[] = [];
let count = 0;
function go(start: number): void {
  if (path.length === 2) {
    count++;
    return;
  }
  for (let i = start; i < items.length; i++) {
    path.push(items[i]);
    go(i + 1);
    path.pop();
  }
}
go(0);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["path", "count"] },
        { line: 6, visit: 2, variables: ["path", "count"] },
        { line: 6, visit: 3, variables: ["path", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "combination-permutation-1-subset-logs",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap level bercabang dua: ambil atau lewati. Setelah n level ada 2^n ujung, dan hanya ujung yang mencetak. Menambah satu elemen menggandakan jumlahnya, jadi eksponensial.",
      en: "Every level splits in two: take or skip. After n levels there are 2^n ends, and only the ends print. One more element doubles the count, so it is exponential.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  function go(i: number, size: number): void {
    if (i === n) {
      console.log(size);
      return;
    }
    go(i + 1, size + 1);
    go(i + 1, size);
  }
  go(0, 0);
}`,
      call: "work(n)",
      n: 6,
      formula: "2^n",
      growth: "exponential",
    },
  },
  {
    ...base,
    id: "combination-permutation-1-reuse",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const result: string[] = [];
function go(start: number, text: string): void {
  if (text.length === 2) {
    result.push(text);
    return;
  }
  for (let i = start; i < 3; i++) {
    go(i, text + "abc"[i]);
  }
}
go(0, "");
console.log(result.join(" "));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "ab ac bc", en: "ab ac bc" },
          { id: "aa ab ac ba bb bc ca cb cc", en: "aa ab ac ba bb bc ca cb cc" },
          { id: "ab ac ba bc ca cb", en: "ab ac ba bc ca cb" },
          { id: "aa ab ac bb bc cc", en: "aa ab ac bb bc cc" },
        ],
      },
    ],
    explanation: {
      id: "Pemanggilan memakai i, bukan i + 1, sehingga huruf yang sama boleh dipilih lagi. start tetap mencegah mundur ke huruf sebelumnya, jadi ba tidak muncul.",
      en: "The call passes i, not i + 1, so the same letter may be picked again. start still prevents going back to an earlier letter, so ba does not appear.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "combination-permutation-1-combine",
    prompt: {
      id: "combine(n, k) harus mengembalikan semua cara memilih k angka berbeda dari 1 sampai n. Tiap kombinasi berurutan menaik, dan daftar kombinasinya juga berurutan menaik dibandingkan dari angka pertama. n ≥ 0 dan k ≥ 0. Untuk k = 0 hasilnya [[]], dan untuk k > n hasilnya [].",
      en: "combine(n, k) must return every way to pick k different numbers from 1 to n. Each combination is in ascending order, and the list of combinations is also ascending, compared from the first number. n ≥ 0 and k ≥ 0. For k = 0 the result is [[]], and for k > n it is [].",
    },
    starter: `function combine(n: number, k: number): number[][] {
  return [];
}`,
    solution: `function combine(n: number, k: number): number[][] {
  const result: number[][] = [];
  const path: number[] = [];
  function go(next: number): void {
    if (path.length === k) {
      result.push([...path]);
      return;
    }
    for (let x = next; x <= n; x++) {
      path.push(x);
      go(x + 1);
      path.pop();
    }
  }
  go(1);
  return result;
}`,
    explanation: {
      id: "Pilih angka x, lalu hanya pertimbangkan angka yang lebih besar. Saat path berisi k angka, simpan salinannya. Menyimpan path tanpa salinan membuat semua hasil kosong.",
      en: "Pick a number x, then only consider larger numbers. When path holds k numbers, store a copy. Storing path without copying leaves every result empty.",
    },
    task: {
      type: "code",
      tests: [
        { call: "combine(4, 2)", expected: "[[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]" },
        { call: "combine(3, 3)", expected: "[[1, 2, 3]]" },
        { call: "combine(0, 0)", expected: "[[]]", hidden: true },
        { call: "combine(2, 3)", expected: "[]", hidden: true },
        { call: "combine(3, 1)", expected: "[[1], [2], [3]]", hidden: true },
      ],
    },
  },
];

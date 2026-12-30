import type { Question } from "../types";

const base = { version: 1, level: "combination-permutation-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const combinationPermutation2: Question[] = [
  {
    ...base,
    id: "combination-permutation-2-order",
    prompt: predict,
    explanation: {
      id: "Posisi pertama mencoba x, y, lalu z. Untuk tiap pilihan, posisi berikutnya memakai huruf yang belum terpakai sesuai urutan aslinya. Ada 3 × 2 × 1 = 6 hasil.",
      en: "The first position tries x, y and then z. For each choice, the next positions use the unused letters in their original order. There are 3 × 2 × 1 = 6 results.",
    },
    task: {
      type: "output",
      code: `const used = new Set<string>();
function go(text: string): void {
  if (text.length === 3) {
    console.log(text);
    return;
  }
  for (const ch of "xyz") {
    if (used.has(ch)) continue;
    used.add(ch);
    go(text + ch);
    used.delete(ch);
  }
}
go("");`,
    },
  },
  {
    ...base,
    id: "combination-permutation-2-count",
    prompt: {
      id: "Hitung susunan yang berbeda. Semua huruf dipakai tepat sekali.",
      en: "Count the different arrangements. Every letter is used exactly once.",
    },
    choices: [
      {
        prompt: { id: "Huruf a, b, c, d", en: "Letters a, b, c, d" },
        options: [
          { id: "16", en: "16" },
          { id: "24", en: "24" },
          { id: "10", en: "10" },
        ],
      },
      {
        prompt: { id: "Huruf a, a, b", en: "Letters a, a, b" },
        options: [
          { id: "6", en: "6" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "Empat huruf berbeda memberi 4 × 3 × 2 × 1 = 24 susunan. Untuk a, a, b, dua huruf a bisa ditukar tanpa mengubah teks, jadi 6 / 2 = 3: aab, aba, baa.",
      en: "Four different letters give 4 × 3 × 2 × 1 = 24 arrangements. For a, a, b the two a letters can trade places without changing the text, so 6 / 2 = 3: aab, aba, baa.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "combination-permutation-2-swap-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write arrays like [1, 2, 3].",
    },
    explanation: {
      id: "Posisi k diisi dengan menukar a[k] dan a[i]. Saat kembali, pertukaran yang sama dilakukan lagi sehingga array pulih. Permutasi yang selesai berurutan 123, 132, lalu 213.",
      en: "Position k is filled by swapping a[k] and a[i]. On the way back the same swap runs again, which restores the array. The finished permutations come as 123, 132 and then 213.",
    },
    task: {
      type: "trace",
      code: `const a = [1, 2, 3];
let done = 0;
function go(k: number): void {
  if (k === a.length) {
    done++;
    return;
  }
  for (let i = k; i < a.length; i++) {
    [a[k], a[i]] = [a[i], a[k]];
    go(k + 1);
    [a[k], a[i]] = [a[i], a[k]];
  }
}
go(0);`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["a", "done"] },
        { line: 5, visit: 2, variables: ["a", "done"] },
        { line: 5, visit: 3, variables: ["a", "done"] },
      ],
    },
  },
  {
    ...base,
    id: "combination-permutation-2-skip-duplicates",
    prompt: predict,
    explanation: {
      id: "Array sudah terurut, jadi angka kembar bersebelahan. Aturan lewati membuat 1 kedua hanya dipakai setelah 1 pertama terpakai. Hasilnya hanya tiga susunan yang berbeda.",
      en: "The array is sorted, so equal numbers sit next to each other. The skip rule lets the second 1 be used only after the first 1 is in use. Only the three different arrangements come out.",
    },
    task: {
      type: "output",
      code: `const a = [1, 1, 2];
const used = [false, false, false];
function go(text: string): void {
  if (text.length === a.length) {
    console.log(text);
    return;
  }
  for (let i = 0; i < a.length; i++) {
    if (used[i]) continue;
    if (i > 0 && a[i] === a[i - 1] && !used[i - 1]) continue;
    used[i] = true;
    go(text + a[i]);
    used[i] = false;
  }
}
go("");`,
    },
  },
  {
    ...base,
    id: "combination-permutation-2-ordered-pairs",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 9, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ini mencetak pasangan berurutan dari dua elemen berbeda. Ada n pilihan pertama dan n - 1 pilihan kedua, jadi n^2 - n. Suku n^2 mendominasi, sehingga kuadratik.",
      en: "This prints the ordered pairs of two different elements. There are n first choices and n - 1 second choices, so n^2 - n. The n^2 term dominates, so it is quadratic.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i !== j) console.log(i, j);
    }
  }
}`,
      call: "work(n)",
      n: 9,
      formula: "n^2 - n",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "combination-permutation-2-unique",
    prompt: {
      id: "arrangements(text) harus mengembalikan semua susunan berbeda dari karakter text, masing-masing sekali, dalam urutan menaik. text hanya berisi huruf kecil, boleh berulang, dan boleh kosong (hasilnya [\"\"]).",
      en: "arrangements(text) must return every different arrangement of the characters of text, each once, in ascending order. text holds only lowercase letters, may repeat them, and may be empty (the result is [\"\"]).",
    },
    starter: `function arrangements(text: string): string[] {
  return [text];
}`,
    solution: `function arrangements(text: string): string[] {
  const a = text.split("").sort();
  const used: boolean[] = [];
  const result: string[] = [];
  function go(current: string): void {
    if (current.length === a.length) {
      result.push(current);
      return;
    }
    for (let i = 0; i < a.length; i++) {
      if (used[i]) continue;
      if (i > 0 && a[i] === a[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      go(current + a[i]);
      used[i] = false;
    }
  }
  go("");
  return result;
}`,
    explanation: {
      id: "Urutkan dulu karakternya, sehingga hasil keluar menaik dan huruf kembar bersebelahan. Lewati huruf kembar jika kembarannya di kiri belum dipakai. Tanpa aturan itu, teks seperti aab menghasilkan susunan ganda.",
      en: "Sort the characters first, so results come out in ascending order and equal letters are neighbors. Skip a letter when its twin on the left is not in use. Without that rule a text like aab gives repeated arrangements.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'arrangements("ba")', expected: '["ab", "ba"]' },
        { call: 'arrangements("aab")', expected: '["aab", "aba", "baa"]' },
        { call: 'arrangements("")', expected: '[""]', hidden: true },
        { call: 'arrangements("zzz")', expected: '["zzz"]', hidden: true },
        { call: 'arrangements("cab")', expected: '["abc", "acb", "bac", "bca", "cab", "cba"]', hidden: true },
      ],
    },
  },
];

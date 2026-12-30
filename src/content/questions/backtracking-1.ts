import type { Question } from "../types";

const base = { version: 1, level: "backtracking-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const backtracking1: Question[] = [
  {
    ...base,
    id: "backtracking-1-push-pop",
    prompt: predict,
    explanation: {
      id: "push menambah di ujung dan pop mengambil dari ujung. Setelah b dibatalkan dengan pop, path kembali berisi a saja sebelum c ditambahkan. Dua pop terakhir mengosongkan path, jadi length bernilai 0.",
      en: "push adds at the end and pop removes from the end. After b is undone with pop, path holds only a again before c is added. The last two pops empty path, so length is 0.",
    },
    task: {
      type: "output",
      code: `const path: string[] = [];
path.push("a");
path.push("b");
console.log(path.join(""));
path.pop();
path.push("c");
console.log(path.join(""));
path.pop();
path.pop();
console.log(path.length);`,
    },
  },
  {
    ...base,
    id: "backtracking-1-binary-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1].",
      en: "Fill in the variables right after the given line has run. Write arrays like [0, 1].",
    },
    explanation: {
      id: "Rekursi masuk sedalam mungkin sebelum mencoba pilihan berikutnya. Setiap push diikuti pop di level yang sama, sehingga path kembali ke keadaan sebelum pilihan itu. Urutan push-nya: 0, 00, 01, 1, lalu seterusnya.",
      en: "The recursion goes as deep as it can before it tries the next option. Every push is followed by a pop at the same level, so path returns to its state before that choice. The pushes go 0, 00, 01, 1 and so on.",
    },
    task: {
      type: "trace",
      code: `const path: number[] = [];
function go(): void {
  if (path.length === 2) return;
  for (let d = 0; d <= 1; d++) {
    path.push(d);
    go();
    path.pop();
  }
}
go();`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["path", "d"] },
        { line: 5, visit: 3, variables: ["path", "d"] },
        { line: 5, visit: 4, variables: ["path", "d"] },
      ],
    },
  },
  {
    ...base,
    id: "backtracking-1-no-undo",
    prompt: {
      id: "Baris pop sengaja dihapus. Apa output program ini?",
      en: "The pop line was removed on purpose. What does this program print?",
    },
    code: `const path: string[] = [];
function go(depth: number): void {
  if (depth === 1) {
    console.log(path.join(""));
    return;
  }
  for (const ch of ["x", "y"]) {
    path.push(ch);
    go(depth + 1);
  }
}
go(0);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "x lalu y", en: "x then y" },
          { id: "x lalu xy", en: "x then xy" },
          { id: "xy lalu xy", en: "xy then xy" },
          { id: "x lalu x", en: "x then x" },
        ],
      },
    ],
    explanation: {
      id: "Tanpa pop, x tetap ada di path saat y dicoba. Jadi yang dicetak adalah x lalu xy. Langkah undo membuat setiap pilihan mulai dari keadaan yang sama.",
      en: "Without pop, x is still in path when y is tried. So it prints x and then xy. The undo step makes every option start from the same state.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "backtracking-1-leaf-order",
    prompt: predict,
    explanation: {
      id: "Level pertama memilih huruf pertama, level kedua memilih huruf kedua. Semua pilihan kedua habis dulu sebelum huruf pertama diganti. Huruf yang sama tidak diambil dua kali karena dilewati dengan continue.",
      en: "The first level picks the first letter and the second level picks the second. All second choices are used up before the first letter changes. A letter is never taken twice because continue skips it.",
    },
    task: {
      type: "output",
      code: `const path: string[] = [];
function go(): void {
  if (path.length === 2) {
    console.log(path.join(""));
    return;
  }
  for (const ch of ["p", "q", "r"]) {
    if (path.includes(ch)) continue;
    path.push(ch);
    go();
    path.pop();
  }
}
go();
console.log(path.length);`,
    },
  },
  {
    ...base,
    id: "backtracking-1-shared-array",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const result: number[][] = [];
const path: number[] = [];
function go(): void {
  if (path.length === 1) {
    result.push(path);
    return;
  }
  for (const d of [7, 8]) {
    path.push(d);
    go();
    path.pop();
  }
}
go();
console.log(JSON.stringify(result));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "[[7],[8]]", en: "[[7],[8]]" },
          { id: "[[8],[8]]", en: "[[8],[8]]" },
          { id: "[[],[]]", en: "[[],[]]" },
          { id: "[]", en: "[]" },
        ],
      },
    ],
    explanation: {
      id: "result.push(path) menyimpan referensi ke array yang sama, bukan salinannya. Array itu kosong lagi setelah semua pop, jadi kedua isi result terlihat kosong. Simpan salinan dengan [...path].",
      en: "result.push(path) stores a reference to the same array, not a copy. That array is empty again after all the pops, so both entries of result look empty. Store a copy with [...path].",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "backtracking-1-words",
    prompt: {
      id: "words(letters, k) harus mengembalikan semua string sepanjang k yang dibentuk dari karakter di letters. Karakter boleh dipakai berulang. Urutkan mengikuti urutan karakter di letters, dengan posisi paling kiri berubah paling lambat. Semua karakter di letters berbeda, letters boleh kosong, dan k ≥ 0. Untuk k = 0 hasilnya [\"\"].",
      en: "words(letters, k) must return every string of length k made from the characters of letters. A character may be used more than once. Order them by the order of the characters in letters, with the leftmost position changing slowest. All characters in letters are different, letters may be empty, and k ≥ 0. For k = 0 the result is [\"\"].",
    },
    starter: `function words(letters: string, k: number): string[] {
  return [];
}`,
    solution: `function words(letters: string, k: number): string[] {
  const result: string[] = [];
  const path: string[] = [];
  function go(): void {
    if (path.length === k) {
      result.push(path.join(""));
      return;
    }
    for (const ch of letters) {
      path.push(ch);
      go();
      path.pop();
    }
  }
  go();
  return result;
}`,
    explanation: {
      id: "Pilih satu karakter, lanjutkan secara rekursif, lalu batalkan. Base case tercapai saat path sepanjang k. Jika letters kosong dan k > 0, loop tidak berjalan sehingga hasilnya kosong.",
      en: "Choose a character, recurse, then undo. The base case is reached when path has length k. If letters is empty and k > 0, the loop never runs, so the result is empty.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'words("ab", 2)', expected: '["aa", "ab", "ba", "bb"]' },
        { call: 'words("xyz", 1)', expected: '["x", "y", "z"]' },
        { call: 'words("ab", 0)', expected: '[""]', hidden: true },
        { call: 'words("", 2)', expected: "[]", hidden: true },
        { call: 'words("q", 3)', expected: '["qqq"]', hidden: true },
      ],
    },
  },
];

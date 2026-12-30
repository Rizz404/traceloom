import type { Question } from "../types";

const base = { version: 1, level: "string-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const string1: Question[] = [
  {
    ...base,
    id: "string-1-index-length",
    prompt: predict,
    explanation: {
      id: "Index dimulai dari 0, jadi word[1] adalah huruf kedua, yaitu o. length bernilai 5, sehingga huruf terakhir ada di index 4. word[5] berada di luar string dan menghasilkan undefined, bukan error.",
      en: "Indexes start at 0, so word[1] is the second letter, o. length is 5, so the last letter is at index 4. word[5] is outside the string and gives undefined, not an error.",
    },
    task: {
      type: "output",
      code: `const word = "robot";
console.log(word[1]);
console.log(word.length);
console.log(word[word.length - 1]);
console.log(word[word.length]);`,
    },
  },
  {
    ...base,
    id: "string-1-immutable",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const name = "rina";
const big = name.toUpperCase();
console.log(name, big);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "RINA RINA", en: "RINA RINA" },
          { id: "rina RINA", en: "rina RINA" },
          { id: "rina rina", en: "rina rina" },
          { id: "Rina RINA", en: "Rina RINA" },
        ],
      },
    ],
    explanation: {
      id: "String tidak bisa diubah di tempat. toUpperCase membuat string baru dan mengembalikannya, sedangkan name tetap \"rina\".",
      en: "A string cannot be changed in place. toUpperCase creates a new string and returns it, while name stays \"rina\".",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "string-1-count-a",
    prompt: fill,
    explanation: {
      id: "Loop membaca karakter dari index 0. count hanya naik saat karakternya a, yaitu di index 1 dan 3. Pada putaran ketiga karakternya n, jadi count tetap 1.",
      en: "The loop reads the characters from index 0. count goes up only when the character is a, at index 1 and 3. On the third pass the character is n, so count stays 1.",
    },
    task: {
      type: "trace",
      code: `const text = "banana";
let count = 0;
for (let i = 0; i < 4; i++) {
  const ch = text[i];
  if (ch === "a") count++;
}`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["ch", "count"] },
        { line: 5, visit: 3, variables: ["ch", "count"] },
        { line: 5, visit: 4, variables: ["i", "ch", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "string-1-slice",
    prompt: predict,
    explanation: {
      id: "slice(start, end) mengambil dari start sampai sebelum end. slice(4) berjalan sampai akhir, dan angka negatif dihitung dari belakang. Hasilnya string baru, jadi code tidak berubah.",
      en: "slice(start, end) takes from start up to but not including end. slice(4) runs to the end, and a negative number counts from the back. Each result is a new string, so code does not change.",
    },
    task: {
      type: "output",
      code: `const code = "keyboard";
console.log(code.slice(0, 3));
console.log(code.slice(3));
console.log(code.slice(-2));
code.slice(1);
console.log(code);`,
    },
  },
  {
    ...base,
    id: "string-1-char-codes",
    prompt: {
      id: "Kode karakter \"a\" adalah 97, dan huruf berikutnya berurutan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "The character code of \"a\" is 97, and the next letters follow in order. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Mengurangi 97 memberi posisi huruf dengan a = 0. Jadi c adalah 2, a adalah 0, dan b adalah 1. sum menjumlahkan posisi itu, bukan kode aslinya.",
      en: "Subtracting 97 gives the position of the letter with a = 0. So c is 2, a is 0 and b is 1. sum adds those positions, not the raw codes.",
    },
    task: {
      type: "trace",
      code: `const word = "cab";
let sum = 0;
for (let i = 0; i < word.length; i++) {
  const position = word.charCodeAt(i) - 97;
  sum += position;
}`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["position", "sum"] },
        { line: 5, visit: 2, variables: ["position", "sum"] },
        { line: 5, visit: 3, variables: ["position", "sum"] },
      ],
    },
  },
  {
    ...base,
    id: "string-1-last-index",
    prompt: {
      id: "lastIndex(text, ch) harus mengembalikan index terakhir tempat karakter ch muncul di text, atau -1 jika tidak ada. Tulis dengan loop. text boleh kosong, dan huruf besar berbeda dari huruf kecil.",
      en: "lastIndex(text, ch) must return the last index where the character ch appears in text, or -1 when it does not. Write it with a loop. text may be empty, and uppercase differs from lowercase.",
    },
    starter: `function lastIndex(text: string, ch: string): number {

}`,
    solution: `function lastIndex(text: string, ch: string): number {
  for (let i = text.length - 1; i >= 0; i--) {
    if (text[i] === ch) return i;
  }
  return -1;
}`,
    explanation: {
      id: "Mulai dari length - 1 dan berjalan mundur, sehingga temuan pertama adalah yang terakhir di string. Kesalahan umum adalah mulai dari length, atau berhenti sebelum index 0.",
      en: "Start at length - 1 and walk backwards, so the first match is the last one in the string. Common mistakes are starting at length or stopping before index 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'lastIndex("banana", "a")', expected: "5" },
        { call: 'lastIndex("banana", "b")', expected: "0" },
        { call: 'lastIndex("", "a")', expected: "-1", hidden: true },
        { call: 'lastIndex("Anna", "a")', expected: "3", hidden: true },
        { call: 'lastIndex("Abc", "a")', expected: "-1", hidden: true },
      ],
    },
  },
];

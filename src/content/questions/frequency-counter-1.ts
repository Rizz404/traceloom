import type { Question } from "../types";

const base = { version: 1, level: "frequency-counter-1" };

export const frequencyCounter1: Question[] = [
  {
    ...base,
    id: "frequency-counter-1-build",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Map menyimpan satu hitungan per huruf yang berbeda: b = 1, a = 3, n = 2. Huruf z tidak pernah dimasukkan, jadi get memberi undefined, bukan 0. size menghitung banyaknya kunci, bukan panjang string.",
      en: "The Map keeps one count per distinct letter: b = 1, a = 3, n = 2. The letter z was never stored, so get gives undefined, not 0. size counts the keys, not the length of the string.",
    },
    task: {
      type: "output",
      code: `const counts = new Map<string, number>();
for (const ch of "banana") {
  counts.set(ch, (counts.get(ch) ?? 0) + 1);
}
console.log(counts.get("a"));
console.log(counts.get("z"));
console.log(counts.size);`,
    },
  },
  {
    ...base,
    id: "frequency-counter-1-set-trap",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `function sameLetters(a: string, b: string): boolean {
  const seen = new Set(a);
  for (const ch of b) {
    if (!seen.has(ch)) return false;
  }
  return a.length === b.length;
}
console.log(sameLetters("aab", "abb"));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "true", en: "true" },
          { id: "false", en: "false" },
          { id: "undefined", en: "undefined" },
        ],
      },
    ],
    explanation: {
      id: "Set hanya tahu huruf apa yang ada, bukan berapa kali. Semua huruf di \"abb\" ada di \"aab\" dan panjangnya sama, jadi hasilnya true walaupun frekuensinya berbeda. Perbandingan frekuensi butuh hitungan.",
      en: "A Set only knows which letters exist, not how many times. Every letter of \"abb\" appears in \"aab\" and the lengths match, so the result is true although the frequencies differ. Comparing frequencies needs counts.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "frequency-counter-1-anagram",
    prompt: {
      id: "isAnagram(a, b) harus mengembalikan true jika b berisi karakter yang persis sama dengan a, masing-masing sama banyaknya, dalam urutan apa pun. Huruf besar berbeda dari huruf kecil. Kedua string boleh kosong.",
      en: "isAnagram(a, b) must return true when b holds exactly the same characters as a, each the same number of times, in any order. Uppercase differs from lowercase. Both strings may be empty.",
    },
    starter: `function isAnagram(a: string, b: string): boolean {
  return a.length === b.length;
}`,
    solution: `function isAnagram(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const counts = new Map<string, number>();
  for (const ch of a) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of b) {
    const left = counts.get(ch) ?? 0;
    if (left === 0) return false;
    counts.set(ch, left - 1);
  }
  return true;
}`,
    explanation: {
      id: "Hitung karakter a, lalu kurangi satu untuk setiap karakter b. Jika ada karakter yang jatahnya sudah habis, jawabannya false. Memeriksa panjang saja atau keberadaan huruf saja tidak cukup.",
      en: "Count the characters of a, then take one away for each character of b. If a character has none left, the answer is false. Checking only the length or only which letters exist is not enough.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'isAnagram("listen", "silent")', expected: "true" },
        { call: 'isAnagram("abc", "abd")', expected: "false" },
        { call: 'isAnagram("", "")', expected: "true", hidden: true },
        { call: 'isAnagram("aab", "abb")', expected: "false", hidden: true },
        { call: 'isAnagram("Ab", "ab")', expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "frequency-counter-1-spend",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Stok awal a = 2 dan b = 1. Setiap huruf yang terpakai mengurangi stoknya. Huruf a ketiga menemukan sisa 0, sehingga ok menjadi false dan used tetap 3.",
      en: "The stock starts at a = 2 and b = 1. Each used letter lowers its stock. The third a finds 0 left, so ok becomes false and used stays 3.",
    },
    task: {
      type: "trace",
      code: `const stock = new Map([["a", 2], ["b", 1]]);
let used = 0;
let ok = true;
for (const ch of "abaa") {
  const left = stock.get(ch) ?? 0;
  if (left === 0) {
    ok = false;
    break;
  }
  stock.set(ch, left - 1);
  used++;
}
console.log(ok, used);`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["ch", "left", "used"] },
        { line: 11, visit: 3, variables: ["ch", "left", "used"] },
        { line: 13, visit: 1, variables: ["ok", "used"] },
      ],
    },
  },
  {
    ...base,
    id: "frequency-counter-1-slow-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Untuk setiap i, loop dalam menyisir semua n posisi, jadi ada n × n = n² log. Menghitung frekuensi dengan cara ini tumbuh kuadratik. Satu putaran dengan Map cukup n langkah.",
      en: "For every i the inner loop scans all n positions, so there are n × n = n² logs. Counting frequencies this way grows quadratically. One pass with a Map needs only n steps.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    let count = 0;
    for (let j = 0; j < n; j++) {
      console.log("compare", i, j);
      if (i % 3 === j % 3) count++;
    }
  }
}`,
      call: "work(n)",
      n: 7,
      formula: "n^2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "frequency-counter-1-first-unique",
    prompt: {
      id: "firstUnique(text) harus mengembalikan index karakter pertama yang muncul tepat satu kali di text, atau -1 jika tidak ada. text boleh kosong.",
      en: "firstUnique(text) must return the index of the first character that appears exactly once in text, or -1 when there is none. text may be empty.",
    },
    starter: `function firstUnique(text: string): number {
  return 0;
}`,
    solution: `function firstUnique(text: string): number {
  const counts = new Map<string, number>();
  for (const ch of text) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (let i = 0; i < text.length; i++) {
    if (counts.get(text[i]) === 1) return i;
  }
  return -1;
}`,
    explanation: {
      id: "Putaran pertama menghitung semua karakter. Putaran kedua berjalan sesuai urutan text dan mengembalikan index pertama yang hitungannya 1. Hitungan harus lengkap dulu, karena sebuah karakter bisa muncul lagi belakangan.",
      en: "The first pass counts every character. The second pass goes in text order and returns the first index whose count is 1. The counts must be complete first, because a character can show up again later.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'firstUnique("swiss")', expected: "1" },
        { call: 'firstUnique("level")', expected: "2" },
        { call: 'firstUnique("")', expected: "-1", hidden: true },
        { call: 'firstUnique("aabb")', expected: "-1", hidden: true },
        { call: 'firstUnique("z")', expected: "0", hidden: true },
      ],
    },
  },
];

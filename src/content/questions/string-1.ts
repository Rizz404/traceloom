import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "string-1-space-count",
    prompt: predict,
    ...varying(
      [1, 0],
      (int) => [int(0, 5), int(0, 5)],
      ([x, y]) => {
        const a = ["red", "blue", "green", "black", "gold", "pink"][x];
        const b = ["fox", "bird", "whale", "cat", "mouse", "lion"][y];
        const length = a.length + 1 + b.length;
        return {
          explanation: {
            id: `length menghitung ${a.length} huruf, 1 spasi, dan ${b.length} huruf, jadi ${length}. Spasi ada di index ${a.length}, sehingga baris kedua output adalah true dan huruf pertama kata kedua ada di index ${a.length + 1}. Kesalahan umum adalah tidak menghitung spasi.`,
            en: `length counts ${a.length} letters, 1 space and ${b.length} letters, so ${length}. The space is at index ${a.length}, so the second output line is true and the first letter of the second word is at index ${a.length + 1}. The common mistake is not to count the space.`,
          },
          task: {
            type: "output",
            code: `const text = "${a} ${b}";
console.log(text.length);
console.log(text[${a.length}] === " ");
console.log(text[${a.length + 1}]);
console.log(text[${a.length - 1}]);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "string-1-slice-limits",
    prompt: { id: "Perhatikan batas slice. Apa isi a dan b?", en: "Watch the limits of slice. What do a and b hold?" },
    code: `const word = "planet";
const a = word.slice(3, 100);
const b = word.slice(4, 2);`,
    choices: [
      {
        prompt: { id: "a", en: "a" },
        options: [
          { id: "\"net\"", en: "\"net\"" },
          { id: "undefined", en: "undefined" },
          { id: "Error", en: "Error" },
        ],
      },
      {
        prompt: { id: "b", en: "b" },
        options: [
          { id: "\"an\"", en: "\"an\"" },
          { id: "Error", en: "Error" },
          { id: "\"\" (string kosong)", en: "\"\" (empty string)" },
        ],
      },
    ],
    explanation: {
      id: "slice tidak error saat batas akhir melewati panjang string, ia berhenti di karakter terakhir. Kalau start lebih besar dari end, hasilnya string kosong. slice tidak membalik urutan.",
      en: "slice does not fail when the end is past the length of the string, it stops at the last character. When start is greater than end, the result is an empty string. slice does not reverse the order.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "string-1-shift-letter",
    prompt: {
      id: "String.fromCharCode(n) memberi karakter dengan kode n. Huruf a berkode 97 dan A berkode 65. Tulis semua output program, satu baris per console.log().",
      en: "String.fromCharCode(n) gives the character with code n. The letter a has code 97 and A has code 65. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [2, 3],
      (int) => [int(0, 12), int(2, 9)],
      ([p, k]) => {
        const code = 97 + p;
        const letter = String.fromCharCode(code);
        const next = String.fromCharCode(code + k);
        return {
          explanation: {
            id: `Kode ${letter} adalah ${code}. Menambah ${k} memberi ${code + k}, yaitu huruf ${next}. Huruf besar berjarak 32 dari huruf kecilnya, jadi ${code - 32} adalah huruf ${letter.toUpperCase()}.`,
            en: `The code of ${letter} is ${code}. Adding ${k} gives ${code + k}, which is the letter ${next}. An uppercase letter is 32 below its lowercase one, so ${code - 32} is the letter ${letter.toUpperCase()}.`,
          },
          task: {
            type: "output",
            code: `const letter = "${letter}";
const code = letter.charCodeAt(0);
console.log(code);
console.log(String.fromCharCode(code + ${k}));
console.log(String.fromCharCode(code - 32));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "string-1-first-match",
    prompt: fill,
    ...varying(
      [2, 0],
      (int) => [int(0, 3), int(0, 5)],
      ([x, y]) => {
        const start = ["b", "fl", "pl", "st"][x];
        const word = `${start}a${["n", "t", "ss", "ck", "mp", "rd"][y]}a`;
        return {
          explanation: {
            id: `found mulai dari -1. Huruf a pertama ada di index ${start.length}, jadi found menjadi ${start.length} dan break langsung menghentikan loop. Huruf a di akhir tidak pernah diperiksa.`,
            en: `found starts at -1. The first a is at index ${start.length}, so found becomes ${start.length} and break ends the loop at once. The a at the end is never checked.`,
          },
          task: {
            type: "trace",
            code: `const word = "${word}";
let found = -1;
for (let i = 0; i < word.length; i++) {
  if (word[i] === "a") {
    found = i;
    break;
  }
}
console.log(found);`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["i", "found"] },
              { line: 5, visit: 1, variables: ["i", "found"] },
              { line: 9, visit: 1, variables: ["found"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "string-1-double-letters",
    prompt: fill,
    ...varying(
      [1, 0, 0],
      (int) => [int(0, 3), int(0, 3), int(0, 3)],
      ([x, y, z]) => {
        const start = ["b", "co", "ma", "fu"][x];
        const double = ["ll", "tt", "nn", "ss"][y];
        const word = start + double + ["o", "er", "a", "y"][z];
        return {
          explanation: {
            id: `Setiap karakter dibandingkan dengan karakter di kirinya, jadi loop mulai dari i = 1. Pasangan ${double} ada di index ${start.length} dan ${start.length + 1}, sehingga count naik hanya saat i = ${start.length + 1}.`,
            en: `Each character is compared with the one on its left, so the loop starts at i = 1. The pair ${double} is at indexes ${start.length} and ${start.length + 1}, so count rises only when i = ${start.length + 1}.`,
          },
          task: {
            type: "trace",
            code: `const word = "${word}";
let count = 0;
for (let i = 1; i < word.length; i++) {
  if (word[i] === word[i - 1]) count++;
}
console.log(count);`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["i", "count"] },
              { line: 4, visit: 2, variables: ["i", "count"] },
              { line: 4, visit: 3, variables: ["i", "count"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "string-1-lowercase-range",
    prompt: {
      id: "code adalah hasil charCodeAt dari satu karakter. Kondisi mana yang true tepat untuk semua huruf kecil a sampai z, dan tidak untuk karakter lain?",
      en: "code is the result of charCodeAt for one character. Which condition is true for exactly the lowercase letters a to z, and for no other character?",
    },
    choices: [
      {
        prompt: { id: "Kondisi", en: "Condition" },
        options: [
          { id: "code > 97 && code < 122", en: "code > 97 && code < 122" },
          { id: "code >= 97 || code <= 122", en: "code >= 97 || code <= 122" },
          { id: "code >= 65 && code <= 90", en: "code >= 65 && code <= 90" },
          { id: "code >= 97 && code <= 122", en: "code >= 97 && code <= 122" },
        ],
      },
    ],
    explanation: {
      id: "a berkode 97 dan z berkode 122, dan keduanya harus ikut, jadi pakai >= dan <=. Dengan || setiap angka lolos. Rentang 65 sampai 90 adalah huruf besar.",
      en: "a has code 97 and z has code 122, and both must count, so use >= and <=. With || every number passes. The range 65 to 90 is the uppercase letters.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "string-1-ends-case",
    prompt: predict,
    ...varying(
      [0, 0],
      (int) => [int(0, 5), int(0, 4)],
      ([x, y]) => {
        const name = ["Anna", "Otto", "Elle", "Abba", "Hannah", "Ada"][x];
        const word = ["level", "noon", "radar", "civic", "kayak"][y];
        const last = name[name.length - 1];
        return {
          explanation: {
            id: `${name[0]} dan ${last} punya kode berbeda, jadi baris pertama output false. Setelah toLowerCase keduanya sama, jadi true. name sendiri tidak berubah. Pada ${word} huruf pertama dan terakhir sudah sama persis.`,
            en: `${name[0]} and ${last} have different codes, so the first output line is false. After toLowerCase they match, so true. name itself does not change. In ${word} the first and last letters already match exactly.`,
          },
          task: {
            type: "output",
            code: `const name = "${name}";
const word = "${word}";
console.log(name[0] === name[name.length - 1]);
const low = name.toLowerCase();
console.log(low[0] === low[low.length - 1]);
console.log(name);
console.log(word[0] === word[word.length - 1]);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "string-1-count-vowels",
    prompt: {
      id: "Tulis countVowels(text) yang menghitung huruf vokal a, e, i, o, u di text, baik huruf kecil maupun besar. Teks kosong menghasilkan 0.",
      en: "Write countVowels(text), which counts the vowels a, e, i, o, u in text, both lowercase and uppercase. An empty text gives 0.",
    },
    starter: `function countVowels(text: string): number {

}`,
    solution: `function countVowels(text: string): number {
  const low = text.toLowerCase();
  let count = 0;
  for (let i = 0; i < low.length; i++) {
    const ch = low[i];
    if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") count++;
  }
  return count;
}`,
    explanation: {
      id: "Ubah dulu ke huruf kecil supaya cukup memeriksa lima huruf. Setiap perbandingan harus ditulis lengkap: ch === \"a\" || ch === \"e\", bukan ch === \"a\" || \"e\".",
      en: "Turn the text into lowercase first so that five letters are enough. Every comparison must be written in full: ch === \"a\" || ch === \"e\", not ch === \"a\" || \"e\".",
    },
    task: {
      type: "code",
      tests: [
        { call: 'countVowels("banana")', expected: "3" },
        { call: 'countVowels("sky")', expected: "0" },
        { call: 'countVowels("")', expected: "0", hidden: true },
        { call: 'countVowels("AEIOU")', expected: "5", hidden: true },
        { call: 'countVowels("Good Idea")', expected: "5", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "string-1-letter-sum",
    prompt: {
      id: "letterSum(text) harus menjumlahkan posisi huruf kecil di alfabet, dengan a = 1 sampai z = 26. Karakter lain, termasuk huruf besar dan spasi, tidak dihitung. Teks kosong menghasilkan 0. Kode ini salah. Perbaiki.",
      en: "letterSum(text) must add up the alphabet positions of the lowercase letters, with a = 1 up to z = 26. Other characters, including uppercase letters and spaces, do not count. An empty text gives 0. This code is wrong. Fix it.",
    },
    starter: `function letterSum(text: string): number {
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    sum += text.charCodeAt(i) - 97;
  }
  return sum;
}`,
    solution: `function letterSum(text: string): number {
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code >= 97 && code <= 122) sum += code - 96;
  }
  return sum;
}`,
    explanation: {
      id: "code - 97 memberi a = 0, jadi untuk a = 1 kurangi 96. Tanpa pemeriksaan rentang, spasi dan huruf besar ikut mengubah jumlahnya, bahkan bisa membuatnya negatif.",
      en: "code - 97 gives a = 0, so for a = 1 subtract 96. Without the range check, spaces and uppercase letters change the sum too and can even make it negative.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'letterSum("abc")', expected: "6" },
        { call: 'letterSum("z")', expected: "26" },
        { call: 'letterSum("")', expected: "0", hidden: true },
        { call: 'letterSum("a b!")', expected: "3", hidden: true },
        { call: 'letterSum("AbC")', expected: "2", hidden: true },
      ],
    },
  },
];

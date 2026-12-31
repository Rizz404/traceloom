import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "string-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const string2: Question[] = [
  {
    ...base,
    id: "string-2-build-reverse",
    prompt: fill,
    explanation: {
      id: "Setiap karakter baru diletakkan di depan result, bukan di belakang. Jadi urutannya terbalik: s, lalu us, lalu sus.",
      en: "Each new character goes in front of result, not behind it. So the order is reversed: s, then us, then sus.",
    },
    task: {
      type: "trace",
      code: `const word = "sun";
let result = "";
for (let i = 0; i < word.length; i++) {
  result = word[i] + result;
}`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["result"] },
        { line: 4, visit: 2, variables: ["result"] },
        { line: 4, visit: 3, variables: ["result"] },
      ],
    },
  },
  {
    ...base,
    id: "string-2-split-join",
    prompt: predict,
    explanation: {
      id: "split(\"-\") memotong di setiap tanda hubung dan menghasilkan tiga bagian. join hanya menaruh pemisah di antara bagian, tidak di ujung. String date sendiri tidak berubah.",
      en: "split(\"-\") cuts at every hyphen and gives three parts. join puts the separator only between parts, not at the ends. The string date itself does not change.",
    },
    task: {
      type: "output",
      code: `const date = "2026-12-30";
const parts = date.split("-");
console.log(parts.length);
console.log(parts.join("/"));
console.log(parts.join(""));
console.log(date);`,
    },
  },
  {
    ...base,
    id: "string-2-order",
    prompt: { id: "Apa hasil tiap perbandingan?", en: "What is the result of each comparison?" },
    code: `console.log("10" < "9");
console.log("apple" < "Banana");`,
    choices: [
      {
        prompt: { id: "Baris 1", en: "Line 1" },
        options: [
          { id: "false", en: "false" },
          { id: "true", en: "true" },
          { id: "Error", en: "Error" },
        ],
      },
      {
        prompt: { id: "Baris 2", en: "Line 2" },
        options: [
          { id: "false", en: "false" },
          { id: "true", en: "true" },
          { id: "undefined", en: "undefined" },
        ],
      },
    ],
    explanation: {
      id: "String dibandingkan karakter demi karakter memakai kode karakter. \"1\" lebih kecil dari \"9\", jadi \"10\" < \"9\" bernilai true. Semua huruf besar berada sebelum huruf kecil, sehingga \"Banana\" lebih kecil dari \"apple\" dan baris 2 false.",
      en: "Strings are compared character by character using character codes. \"1\" is smaller than \"9\", so \"10\" < \"9\" is true. All uppercase letters come before lowercase ones, so \"Banana\" is smaller than \"apple\" and line 2 is false.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "string-2-palindrome-trace",
    prompt: fill,
    explanation: {
      id: "left dan right bergerak ke tengah. Pasangan pertama sama (r dan r). Pasangan kedua berbeda (a dan d), jadi ok menjadi false dan break menghentikan loop sebelum left dan right berubah lagi.",
      en: "left and right move toward the middle. The first pair matches (r and r). The second pair differs (a and d), so ok becomes false and break ends the loop before left and right change again.",
    },
    task: {
      type: "trace",
      code: `const word = "rador";
let left = 0;
let right = word.length - 1;
let ok = true;
while (left < right) {
  if (word[left] !== word[right]) {
    ok = false;
    break;
  }
  left++;
  right--;
}
console.log(ok);`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["left", "right", "ok"] },
        { line: 7, visit: 1, variables: ["left", "right", "ok"] },
        { line: 13, visit: 1, variables: ["left", "right", "ok"] },
      ],
    },
  },
  {
    ...base,
    id: "string-2-reverse-words",
    prompt: predict,
    explanation: {
      id: "split(\" \") menghasilkan kata, sedangkan split(\"\") menghasilkan huruf. reverse pada array kata membalik urutan kata saja, sedangkan pada array huruf membalik semua huruf.",
      en: "split(\" \") gives words, while split(\"\") gives letters. reverse on the word array only reverses the word order, while on the letter array it reverses every letter.",
    },
    task: {
      type: "output",
      code: `const text = "we can go";
console.log(text.split(" ").reverse().join(" "));
console.log(text.split("").reverse().join(""));
console.log(text);`,
    },
  },
  {
    ...base,
    id: "string-2-is-palindrome",
    prompt: {
      id: "isPalindrome(text) harus mengembalikan true jika text sama dibaca dari depan dan belakang. Abaikan spasi dan perbedaan huruf besar dan kecil. text hanya berisi huruf Latin dan spasi, dan boleh kosong (hasilnya true). Kode ini hanya membandingkan apa adanya. Perbaiki.",
      en: "isPalindrome(text) must return true when text reads the same forwards and backwards. Ignore spaces and the difference between uppercase and lowercase. text holds only Latin letters and spaces, and may be empty (the result is true). This code compares it as it is. Fix it.",
    },
    starter: `function isPalindrome(text: string): boolean {
  const reversed = text.split("").reverse().join("");
  return reversed === text;
}`,
    solution: `function isPalindrome(text: string): boolean {
  const clean = text.toLowerCase().split(" ").join("");
  const reversed = clean.split("").reverse().join("");
  return reversed === clean;
}`,
    explanation: {
      id: "Bersihkan dulu string-nya: ubah ke huruf kecil dan buang spasi dengan split lalu join. Baru bandingkan dengan versi terbaliknya. Lupa memakai versi bersih di salah satu sisi adalah kesalahan yang sering terjadi.",
      en: "Clean the string first: make it lowercase and remove spaces with split and join. Then compare it with its reverse. Forgetting to use the clean version on one side is a common mistake.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'isPalindrome("Level")', expected: "true" },
        { call: 'isPalindrome("hello")', expected: "false" },
        { call: 'isPalindrome("nurses run")', expected: "true", hidden: true },
        { call: 'isPalindrome("")', expected: "true", hidden: true },
        { call: 'isPalindrome("ab ca")', expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "string-2-both-sides",
    prompt: fill,
    ...varying(
      [2, 1, 2, 0],
      (int) => [int(0, 2), int(0, 2), int(0, 2), int(0, 2)],
      ([w, x, y, z]) => {
        const [a, b, c, d] = ["abc"[w], "def"[x], "mno"[y], "rst"[z]];
        return {
          explanation: {
            id: `Saat i genap karakter ditempel di belakang, saat i ganjil di depan. Jadi result berubah menjadi ${a}, lalu ${b}${a}, lalu ${b}${a}${c}, lalu ${d}${b}${a}${c}.`,
            en: `When i is even the character goes to the back, when i is odd to the front. So result becomes ${a}, then ${b}${a}, then ${b}${a}${c}, then ${d}${b}${a}${c}.`,
          },
          task: {
            type: "trace",
            code: `const word = "${a}${b}${c}${d}";
let result = "";
for (let i = 0; i < word.length; i++) {
  if (i % 2 === 0) {
    result = result + word[i];
  } else {
    result = word[i] + result;
  }
}
console.log(result);`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["result"] },
              { line: 7, visit: 1, variables: ["result"] },
              { line: 5, visit: 2, variables: ["result"] },
              { line: 7, visit: 2, variables: ["result"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "string-2-trailing-comma",
    prompt: predict,
    ...varying(
      [0, 1, 2],
      (int) => [int(0, 2), int(0, 2), int(0, 2)],
      ([x, y, z]) => {
        const [a, b, c] = [["red", "tan", "sky"][x], ["tea", "jam", "oil"][y], ["cup", "pan", "box"][z]];
        return {
          explanation: {
            id: `Setiap putaran menambah kata dan satu koma, jadi ada koma sisa di ujung. slice membuang satu karakter terakhir itu. join hanya menaruh pemisah di antara bagian, sehingga tidak ada " + " di awal atau akhir.`,
            en: `Each round adds a word and a comma, so one comma is left at the end. slice drops that last character. join puts the separator only between parts, so there is no " + " at the start or end.`,
          },
          task: {
            type: "output",
            code: `const words = ["${a}", "${b}", "${c}"];
let line = "";
for (let i = 0; i < words.length; i++) {
  line += words[i] + ",";
}
console.log(line);
console.log(line.slice(0, line.length - 1));
console.log(words.join(" + "));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "string-2-empty-parts",
    prompt: predict,
    ...varying(
      [0, 0],
      (int) => [int(0, 5), int(0, 5)],
      ([x, y]) => {
        const a = ["ab", "cd", "ef", "gh", "ij", "kl"][x];
        const b = ["mn", "op", "qr", "st", "uv", "wx"][y];
        return {
          explanation: {
            id: `split memotong di setiap koma. Koma di awal, koma di akhir, dan dua koma berurutan menghasilkan bagian kosong. Jadi ada 5 bagian, bukan 2: kosong, ${a}, kosong, ${b}, kosong.`,
            en: `split cuts at every comma. A comma at the start, a comma at the end and two commas in a row give empty parts. So there are 5 parts, not 2: empty, ${a}, empty, ${b}, empty.`,
          },
          task: {
            type: "output",
            code: `const text = ",${a},,${b},";
const parts = text.split(",");
console.log(parts.length);
console.log(parts.join("|"));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "string-2-largest-text",
    prompt: fill,
    ...varying(
      [9, 25, 3],
      (int) => [int(6, 9), int(10, 59), int(2, 5)],
      ([a, b, c]) => ({
        explanation: {
          id: `values berisi string, jadi > membandingkan karakter, bukan nilai angka. "${a}" lebih besar dari "${b}" karena ${a} lebih besar dari ${String(b)[0]}. "${c}" tidak mengalahkan "${a}". Sebagai angka, ${b} tetap lebih besar, sehingga baris terakhir mencetak true.`,
          en: `values holds strings, so > compares characters, not numbers. "${a}" is greater than "${b}" because ${a} is greater than ${String(b)[0]}. "${c}" does not beat "${a}". As numbers, ${b} is still larger, so the last line prints true.`,
        },
        task: {
          type: "trace",
          code: `const values = ["${b}", "${a}", "${c}"];
let best = values[0];
for (let i = 1; i < values.length; i++) {
  if (values[i] > best) best = values[i];
}
console.log(best);
console.log(Number(values[0]) > Number(best));`,
          checkpoints: [
            { line: 4, visit: 1, variables: ["i", "best"] },
            { line: 4, visit: 2, variables: ["i", "best"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "string-2-prefix-order",
    prompt: { id: "Apa hasil tiap perbandingan?", en: "What is the result of each comparison?" },
    code: `console.log("sun" < "sunday");
console.log("b" < "apple");`,
    choices: [
      {
        prompt: { id: "Baris 1", en: "Line 1" },
        options: [
          { id: "false", en: "false" },
          { id: "true", en: "true" },
        ],
      },
      {
        prompt: { id: "Baris 2", en: "Line 2" },
        options: [
          { id: "true", en: "true" },
          { id: "false", en: "false" },
        ],
      },
    ],
    explanation: {
      id: "\"sun\" habis lebih dulu dan semua karakternya sama dengan awal \"sunday\", jadi ia lebih kecil. Pada baris 2 karakter pertama sudah berbeda: b lebih besar dari a. Panjang tidak ikut menentukan di sini.",
      en: "\"sun\" runs out first and all its characters match the start of \"sunday\", so it is smaller. On line 2 the first characters already differ: b is greater than a. Length does not matter here.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "string-2-join-letters",
    prompt: { id: "Perhatikan pemisah pada split dan join. word berisi \"abc\".", en: "Watch the separators of split and join. word holds \"abc\"." },
    choices: [
      {
        prompt: { id: "Ekspresi yang menghasilkan \"a-b-c\"", en: "The expression that gives \"a-b-c\"" },
        options: [
          { id: "word.split(\"-\").join(\"\")", en: "word.split(\"-\").join(\"\")" },
          { id: "word.split(\" \").join(\"-\")", en: "word.split(\" \").join(\"-\")" },
          { id: "word.split(\"\").join(\"-\")", en: "word.split(\"\").join(\"-\")" },
        ],
      },
      {
        prompt: { id: "Hasil [\"x\"].join(\"-\")", en: "The result of [\"x\"].join(\"-\")" },
        options: [
          { id: "\"x-\"", en: "\"x-\"" },
          { id: "\"x\"", en: "\"x\"" },
          { id: "\"-x\"", en: "\"-x\"" },
        ],
      },
    ],
    explanation: {
      id: "split(\"\") memecah menjadi huruf, lalu join menaruh - di antaranya. split(\" \") tidak menemukan spasi, jadi hanya ada satu bagian. Dengan satu bagian tidak ada \"di antara\", sehingga tidak ada pemisah.",
      en: "split(\"\") cuts into letters, then join puts - between them. split(\" \") finds no space, so there is only one part. With one part there is no \"between\", so no separator appears.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "string-2-capitalize",
    prompt: predict,
    ...varying(
      [0, 0],
      (int) => [int(0, 5), int(0, 4)],
      ([x, y]) => {
        const first = ["ana", "budi", "citra", "dewi", "eka", "fajar"][x];
        const last = ["putri", "wijaya", "lestari", "halim", "santoso"][y];
        return {
          explanation: {
            id: `Di setiap kata, huruf di index 0 dijadikan huruf besar lalu disambung dengan sisanya dari slice(1). Hasilnya disimpan kembali ke array, jadi baris terakhir output memakai huruf besar: ${first[0].toUpperCase()}${last[0].toUpperCase()}.`,
            en: `In each word, the letter at index 0 is made uppercase and joined with the rest from slice(1). The result is stored back in the array, so the last output line uses the capitals: ${first[0].toUpperCase()}${last[0].toUpperCase()}.`,
          },
          task: {
            type: "output",
            code: `const name = "${first} ${last}";
const parts = name.split(" ");
for (let i = 0; i < parts.length; i++) {
  parts[i] = parts[i][0].toUpperCase() + parts[i].slice(1);
}
console.log(parts.join(" "));
console.log(name);
console.log(parts[0][0] + parts[1][0]);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "string-2-compress",
    prompt: {
      id: "Tulis compress(text) yang mengganti setiap deretan karakter sama dengan karakternya diikuti jumlahnya. Contoh: \"aaab\" menjadi \"a3b1\". Teks kosong menghasilkan string kosong.",
      en: "Write compress(text), which replaces every run of equal characters with the character followed by the run length. Example: \"aaab\" becomes \"a3b1\". An empty text gives an empty string.",
    },
    starter: `function compress(text: string): string {

}`,
    solution: `function compress(text: string): string {
  let result = "";
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    count++;
    if (text[i] !== text[i + 1]) {
      result += text[i] + count;
      count = 0;
    }
  }
  return result;
}`,
    explanation: {
      id: "Hitung panjang deretan, dan saat karakter berikutnya berbeda, tempel karakter serta jumlahnya lalu mulai dari 0 lagi. Kesalahan umum adalah lupa menulis deretan terakhir.",
      en: "Count the length of the run, and when the next character differs, append the character and the count, then start from 0 again. The common mistake is to forget the last run.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'compress("aaab")', expected: '"a3b1"' },
        { call: 'compress("abc")', expected: '"a1b1c1"' },
        { call: 'compress("")', expected: '""', hidden: true },
        { call: 'compress("aabaa")', expected: '"a2b1a2"', hidden: true },
        { call: 'compress("zzzzzzzzzzzz")', expected: '"z12"', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "string-2-each-word",
    prompt: {
      id: "reverseEachWord(text) harus membalik huruf di setiap kata, tetapi urutan katanya tetap. Kata dipisahkan satu spasi. Contoh: \"ab cd\" menjadi \"ba dc\". Teks kosong menghasilkan string kosong. Kode ini salah. Perbaiki.",
      en: "reverseEachWord(text) must reverse the letters of every word but keep the order of the words. Words are separated by one space. Example: \"ab cd\" becomes \"ba dc\". An empty text gives an empty string. This code is wrong. Fix it.",
    },
    starter: `function reverseEachWord(text: string): string {
  return text.split("").reverse().join("");
}`,
    solution: `function reverseEachWord(text: string): string {
  const words = text.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].split("").reverse().join("");
  }
  return words.join(" ");
}`,
    explanation: {
      id: "Membalik seluruh string juga membalik urutan kata. Potong dulu per spasi, balik tiap kata sendiri, lalu gabungkan lagi dengan spasi.",
      en: "Reversing the whole string also reverses the order of the words. Cut at the spaces first, reverse each word on its own, then join them with spaces again.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'reverseEachWord("ab cd")', expected: '"ba dc"' },
        { call: 'reverseEachWord("hello")', expected: '"olleh"' },
        { call: 'reverseEachWord("")', expected: '""', hidden: true },
        { call: 'reverseEachWord("go is fun")', expected: '"og si nuf"', hidden: true },
        { call: 'reverseEachWord("A b")', expected: '"A b"', hidden: true },
      ],
    },
  },
];

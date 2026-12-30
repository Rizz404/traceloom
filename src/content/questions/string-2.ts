import type { Question } from "../types";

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
];

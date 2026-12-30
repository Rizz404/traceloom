import type { Question } from "../types";

const base = { version: 1, level: "recursion-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const recursion1: Question[] = [
  {
    ...base,
    id: "recursion-1-countdown",
    prompt: predict,
    explanation: {
      id: "Pemanggilan berjalan dengan n = 7, 4, 1, lalu -2. Base case n <= 0 menangkap -2 dan mencetak done. Kalau base case ditulis n === 0, nilai 0 akan terlewati.",
      en: "The calls run with n = 7, 4, 1 and then -2. The base case n <= 0 catches -2 and prints done. With n === 0 as the base case, 0 would be skipped over.",
    },
    task: {
      type: "output",
      code: `function down(n: number): void {
  if (n <= 0) {
    console.log("done", n);
    return;
  }
  console.log(n);
  down(n - 3);
}
down(7);`,
    },
  },
  {
    ...base,
    id: "recursion-1-missed-base",
    prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
    code: `function add(n: number): number {
  if (n === 0) return 0;
  return n + add(n - 2);
}
console.log(add(5));`,
    choices: [
      {
        prompt: { id: "Perilaku program", en: "Program behavior" },
        options: [
          { id: "Mencetak 9", en: "Prints 9" },
          { id: "Mencetak 8", en: "Prints 8" },
          { id: "Error karena pemanggilan terlalu dalam", en: "Fails because the calls go too deep" },
          { id: "Mencetak 0", en: "Prints 0" },
        ],
      },
    ],
    explanation: {
      id: "n berjalan 5, 3, 1, -1, -3, dan seterusnya, tidak pernah tepat 0. Base case tidak pernah tercapai sehingga call stack penuh. Recursive case harus selalu mendekati base case yang benar-benar bisa dicapai.",
      en: "n goes 5, 3, 1, -1, -3 and so on, and is never exactly 0. The base case is never reached, so the call stack overflows. The recursive case must move toward a base case that can actually be hit.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "recursion-1-power",
    prompt: {
      id: "Lengkapi power(base, exp) secara rekursif agar mengembalikan base pangkat exp. base bilangan bulat (boleh negatif) dan exp bilangan bulat ≥ 0. Pangkat 0 selalu menghasilkan 1.",
      en: "Complete power(base, exp) with recursion so it returns base raised to exp. base is a whole number (it may be negative) and exp is a whole number ≥ 0. Any base to the power 0 gives 1.",
    },
    starter: `function power(base: number, exp: number): number {

}`,
    solution: `function power(base: number, exp: number): number {
  if (exp === 0) return 1;
  return base * power(base, exp - 1);
}`,
    explanation: {
      id: "Base case-nya exp === 0 dengan hasil 1. Recursive case mengalikan base dengan jawaban untuk pangkat yang lebih kecil. Mengembalikan 0 di base case membuat semua hasil menjadi 0.",
      en: "The base case is exp === 0 with the result 1. The recursive case multiplies base by the answer for a smaller exponent. Returning 0 in the base case would make every result 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "power(2, 5)", expected: "32" },
        { call: "power(5, 1)", expected: "5" },
        { call: "power(7, 0)", expected: "1", hidden: true },
        { call: "power(-3, 3)", expected: "-27", hidden: true },
        { call: "power(0, 4)", expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "recursion-1-trace-unwind",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Nilainya milik pemanggilan yang sedang menjalankan baris itu.",
      en: "Fill in the variables right after the given line has run. The values belong to the call that is running that line.",
    },
    explanation: {
      id: "Baris 4 baru berjalan setelah pemanggilan di dalamnya kembali. Jadi yang pertama sampai adalah n = 1 dengan below = 1, menghasilkan 3. Lalu n = 2 menghasilkan 8, dan n = 3 menghasilkan 19.",
      en: "Line 4 runs only after the inner call has returned. So the first to get there is n = 1 with below = 1, which gives 3. Then n = 2 gives 8 and n = 3 gives 19.",
    },
    task: {
      type: "trace",
      code: `function build(n: number): number {
  if (n === 0) return 1;
  const below = build(n - 1);
  const result = below * 2 + n;
  return result;
}
console.log(build(3));`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["n", "below", "result"] },
        { line: 4, visit: 2, variables: ["n", "below", "result"] },
        { line: 4, visit: 3, variables: ["n", "below", "result"] },
      ],
    },
  },
  {
    ...base,
    id: "recursion-1-after-call",
    prompt: predict,
    explanation: {
      id: "Log ada setelah pemanggilan rekursif, jadi huruf dicetak saat pemanggilan kembali, mulai dari yang terdalam. Urutannya n, u, s. Setiap tingkat menambah 1 ke hasil, sehingga log terakhir mencetak 3.",
      en: "The log comes after the recursive call, so letters are printed while the calls return, deepest first. The order is n, u, s. Each level adds 1 to the result, so the last log prints 3.",
    },
    task: {
      type: "output",
      code: `function spell(word: string, i: number): number {
  if (i === word.length) return 0;
  const rest = spell(word, i + 1);
  console.log(word[i]);
  return rest + 1;
}
console.log(spell("sun", 0));`,
    },
  },
  {
    ...base,
    id: "recursion-1-palindrome",
    prompt: {
      id: "Lengkapi isPalindrome(text) secara rekursif. Kembalikan true jika text sama dibaca dari depan dan belakang, dengan huruf besar dan kecil dianggap berbeda. String kosong dan satu karakter adalah palindrome. Kamu boleh menambah parameter yang punya nilai default.",
      en: "Complete isPalindrome(text) with recursion. Return true when text reads the same forward and backward, with upper and lower case counted as different. An empty string and a single character are palindromes. You may add parameters that have default values.",
    },
    starter: `function isPalindrome(text: string): boolean {

}`,
    solution: `function isPalindrome(text: string, left: number = 0, right: number = text.length - 1): boolean {
  if (left >= right) return true;
  if (text[left] !== text[right]) return false;
  return isPalindrome(text, left + 1, right - 1);
}`,
    explanation: {
      id: "Ada dua base case: kedua indeks bertemu atau bersilangan (true), dan karakter ujung berbeda (false). Selain itu, periksa bagian dalamnya. Memakai left >= right menangani panjang ganjil dan genap.",
      en: "There are two base cases: the indexes meet or cross (true), and the end characters differ (false). Otherwise check the inner part. Using left >= right handles both odd and even lengths.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'isPalindrome("level")', expected: "true" },
        { call: 'isPalindrome("loop")', expected: "false" },
        { call: 'isPalindrome("")', expected: "true", hidden: true },
        { call: 'isPalindrome("x")', expected: "true", hidden: true },
        { call: 'isPalindrome("abba")', expected: "true", hidden: true },
        { call: 'isPalindrome("Aa")', expected: "false", hidden: true },
      ],
    },
  },
];

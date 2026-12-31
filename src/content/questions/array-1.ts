import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "array-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const array1: Question[] = [
  {
    ...base,
    id: "array-1-index-basics",
    prompt: predict,
    explanation: {
      id: "Index dimulai dari 0, jadi fruits[1] adalah banana dan elemen terakhir ada di index length - 1. fruits[3] berada di luar array, sehingga hasilnya undefined, bukan error. Kesalahan umum adalah menganggap index pertama itu 1.",
      en: "Indexes start at 0, so fruits[1] is banana and the last element is at index length - 1. fruits[3] is outside the array, so it gives undefined, not an error. The common mistake is to think the first index is 1.",
    },
    task: {
      type: "output",
      code: `const fruits = ["apple", "banana", "cherry"];
console.log(fruits[1]);
console.log(fruits[fruits.length - 1]);
console.log(fruits[3]);
fruits[0] = "mango";
console.log(fruits[0], fruits.length);`,
    },
  },
  {
    ...base,
    id: "array-1-running-total",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [4, 1, 5],
      (int) => [int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Setiap putaran menimpa data[i] dengan jumlahnya dan elemen sebelumnya. Elemen sebelumnya sudah diperbarui, jadi putaran kedua memakai ${a + b}, bukan ${b}. Di situlah banyak orang salah hitung.`,
          en: `Each round overwrites data[i] with its sum with the element before it. That element was already updated, so the second round uses ${a + b}, not ${b}. This is where many people miscount.`,
        },
        task: {
          type: "trace",
          code: `const data = [${a}, ${b}, ${c}];
for (let i = 1; i < data.length; i++) {
  data[i] = data[i] + data[i - 1];
}
console.log(data[2]);`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["i", "data"] },
            { line: 3, visit: 2, variables: ["i", "data"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-1-loop-control",
    prompt: predict,
    ...varying(
      [3, -1, 4, 6],
      (int) => [int(1, 3), int(-9, -1), int(4, 6), int(7, 9)],
      ([a, negative, b, last]) => ({
        explanation: {
          id: `Untuk ${negative}, continue melompati kedua log. Untuk 0, log see berjalan dulu karena ada sebelum break, tetapi log ok tidak. Angka ${last} tidak pernah diperiksa, dan done tetap dicetak karena ada di luar loop.`,
          en: `For ${negative}, continue skips both logs. For 0, the see log runs first because it comes before break, but the ok log does not. The ${last} is never checked, and done is still printed because it is outside the loop.`,
        },
        task: {
          type: "output",
          code: `const nums = [${a}, ${negative}, ${b}, 0, ${last}];
for (let i = 0; i < nums.length; i++) {
  if (nums[i] < 0) continue;
  console.log("see", nums[i]);
  if (nums[i] === 0) break;
  console.log("ok", i);
}
console.log("done");`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-1-backward",
    prompt: predict,
    explanation: {
      id: "Kondisi i > 0 membuat loop berhenti sebelum index 0, jadi huruf a terlewat dan word berisi dcb. letters[letters.length] berada satu posisi setelah elemen terakhir, sehingga hasilnya undefined. Untuk menelusuri mundur seluruh array, gunakan i >= 0.",
      en: "The condition i > 0 stops the loop before index 0, so the letter a is missed and word is dcb. letters[letters.length] is one position past the last element, so it gives undefined. To walk the whole array backward, use i >= 0.",
    },
    task: {
      type: "output",
      code: `const letters = ["a", "b", "c", "d"];
let word = "";
for (let i = letters.length - 1; i > 0; i--) {
  word += letters[i];
}
console.log(word);
console.log(letters[letters.length]);`,
    },
  },
  {
    ...base,
    id: "array-1-cost",
    prompt: {
      id: "Sebuah array berisi n angka acak. n bisa sangat besar. Pilih biaya waktu terburuk untuk tiap operasi.",
      en: "An array holds n numbers in random order. n can be very large. Pick the worst-case time cost of each operation.",
    },
    choices: [
      {
        prompt: { id: "Membaca values[n - 1]", en: "Reading values[n - 1]" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
      {
        prompt: { id: "Memeriksa apakah angka 7 ada di array", en: "Checking whether the number 7 is in the array" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
    ],
    explanation: {
      id: "Posisi sebuah index bisa dihitung langsung, jadi membaca elemen terakhir sama cepatnya dengan elemen pertama. Mencari nilai berarti memeriksa elemen satu per satu, dan pada kasus terburuk semua n elemen diperiksa.",
      en: "The position of an index can be computed directly, so reading the last element is as fast as reading the first. Searching for a value means checking elements one by one, and in the worst case all n are checked.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "array-1-last-position",
    prompt: {
      id: "Tulis lastPosition(values, target) yang mengembalikan index terakhir tempat target muncul di values, atau -1 jika tidak ada. Array bisa kosong. Gunakan loop.",
      en: "Write lastPosition(values, target), which returns the last index where target appears in values, or -1 if it does not appear. The array may be empty. Use a loop.",
    },
    starter: `function lastPosition(values: number[], target: number): number {

}`,
    solution: `function lastPosition(values: number[], target: number): number {
  for (let i = values.length - 1; i >= 0; i--) {
    if (values[i] === target) return i;
  }
  return -1;
}`,
    explanation: {
      id: "Menelusuri dari belakang membuat temuan pertama otomatis menjadi index terakhir. Perhatikan i >= 0 supaya index 0 ikut diperiksa, dan return -1 harus berada di luar loop.",
      en: "Walking from the back makes the first hit the last index. Note i >= 0 so that index 0 is checked too, and return -1 must be outside the loop.",
    },
    task: {
      type: "code",
      tests: [
        { call: "lastPosition([5, 2, 5, 1], 5)", expected: "2" },
        { call: "lastPosition([1, 2, 3], 9)", expected: "-1" },
        { call: "lastPosition([], 1)", expected: "-1", hidden: true },
        { call: "lastPosition([8, 3], 8)", expected: "0", hidden: true },
        { call: "lastPosition([4, 4, 4], 4)", expected: "2", hidden: true },
      ],
    },
  },
];

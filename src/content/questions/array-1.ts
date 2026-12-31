import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "array-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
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
  {
    ...base,
    id: "array-1-picked-index",
    prompt: predict,
    ...varying(
      [15, 40, 62, 88, 2, 1],
      (int) => [int(10, 30), int(31, 50), int(51, 70), int(71, 99), int(0, 3), int(1, 3)],
      ([a, b, c, d, p, step]) => {
        const scores = [a, b, c, d];
        const q = (p + step) % 4;
        return {
          explanation: {
            id: `picks[0] berisi ${p}, jadi baris pertama output adalah scores[${p}], yaitu ${scores[p]}. picks[1] berisi ${q}, jadi baris kedua adalah ${scores[q]}. Baris terakhir membaca picks[scores.length - 3], yaitu picks[1], sehingga yang tercetak ${q}, bukan elemen scores.`,
            en: `picks[0] holds ${p}, so the first output line is scores[${p}], which is ${scores[p]}. picks[1] holds ${q}, so the second line is ${scores[q]}. The last line reads picks[scores.length - 3], which is picks[1], so it prints ${q}, not an element of scores.`,
          },
          task: {
            type: "output",
            code: `const scores = [${a}, ${b}, ${c}, ${d}];
const picks = [${p}, ${q}];
console.log(scores[picks[0]]);
console.log(scores[picks[1]]);
console.log(picks[scores.length - 3]);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "array-1-loop-variable",
    prompt: {
      id: "for (let n of nums) memberikan nilai tiap elemen ke n, satu per satu. Tulis semua output program, satu baris per console.log().",
      en: "for (let n of nums) gives the value of each element to n, one by one. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [4, 7, 2],
      (int) => [int(2, 9), int(2, 9), int(2, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `n hanya menerima salinan nilai, jadi mengubah n tidak mengubah array. Baris pertama output tetap ${a} ${c}. Loop kedua menulis lewat nums[i], sehingga elemennya benar-benar berubah menjadi ${a + 1} dan ${c + 1}.`,
          en: `n only receives a copy of the value, so changing n does not change the array. The first output line is still ${a} ${c}. The second loop writes through nums[i], so the elements really become ${a + 1} and ${c + 1}.`,
        },
        task: {
          type: "output",
          code: `const nums = [${a}, ${b}, ${c}];
for (let n of nums) {
  n = n * 10;
}
console.log(nums[0], nums[2]);
for (let i = 0; i < nums.length; i++) {
  nums[i] = nums[i] + 1;
}
console.log(nums[0], nums[2]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-1-write-past-end",
    prompt: { id: "Kali ini program menulis ke index yang belum ada. Apa isi array sesudahnya?", en: "This time the program writes to an index that does not exist yet. What does the array hold afterwards?" },
    code: `const seats = [5, 8];
seats[3] = 1;
console.log(seats.length);
console.log(seats[2]);`,
    choices: [
      {
        prompt: { id: "Output baris 3 program", en: "Output of program line 3" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "Error", en: "Error" },
        ],
      },
      {
        prompt: { id: "Output baris 4 program", en: "Output of program line 4" },
        options: [
          { id: "0", en: "0" },
          { id: "undefined", en: "undefined" },
          { id: "1", en: "1" },
          { id: "Error", en: "Error" },
        ],
      },
    ],
    explanation: {
      id: "Menulis di luar array tidak error. Array diperpanjang sampai index 3, jadi length menjadi 4. Index 2 tidak pernah diisi, sehingga membacanya memberi undefined, bukan 0.",
      en: "Writing outside an array is not an error. The array grows up to index 3, so length becomes 4. Index 2 was never filled, so reading it gives undefined, not 0.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "array-1-swap",
    prompt: predict,
    ...varying(
      [12, 80],
      (int) => [int(10, 49), int(50, 99)],
      ([a, b]) => ({
        explanation: {
          id: `Di pair, baris pertama penukaran menimpa ${a} dengan ${b}. Baris berikutnya menyalin ${b} kembali, jadi hasilnya ${b} ${b}. Di other, nilai ${a} disimpan dulu di keep, sehingga hasilnya benar-benar tertukar: ${b} ${a}.`,
          en: `In pair, the first assignment overwrites ${a} with ${b}. The next one copies ${b} back, so the result is ${b} ${b}. In other, ${a} is saved in keep first, so the values are really swapped: ${b} ${a}.`,
        },
        task: {
          type: "output",
          code: `const pair = [${a}, ${b}];
pair[0] = pair[1];
pair[1] = pair[0];
console.log(pair[0], pair[1]);
const other = [${a}, ${b}];
const keep = other[0];
other[0] = other[1];
other[1] = keep;
console.log(other[0], other[1]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-1-shift-left",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [3, 14, 25, 36],
      (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Setiap putaran menyalin elemen di kanan ke index i. Nilai ${a} hilang di putaran pertama. Elemen terakhir tidak ditimpa apa pun, jadi ${d} muncul dua kali di akhir.`,
          en: `Each round copies the element on the right into index i. The value ${a} is lost in the first round. Nothing overwrites the last element, so ${d} appears twice at the end.`,
        },
        task: {
          type: "trace",
          code: `const data = [${a}, ${b}, ${c}, ${d}];
for (let i = 0; i < data.length - 1; i++) {
  data[i] = data[i + 1];
}
console.log(data[0], data[3]);`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["i", "data"] },
            { line: 3, visit: 2, variables: ["i", "data"] },
            { line: 3, visit: 3, variables: ["i", "data"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-1-best-index",
    prompt: fill,
    ...varying(
      [5, 8, 2, 12],
      (int) => [int(4, 6), int(7, 9), int(1, 3), int(10, 15)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `best menyimpan index, bukan nilai. Ia menjadi 1 karena ${b} lebih besar dari ${a}, tetap 1 saat bertemu nilai ${c}, lalu menjadi 3 karena ${d} lebih besar dari ${b}. high selalu diambil dari data[best].`,
          en: `best stores an index, not a value. It becomes 1 because ${b} is bigger than ${a}, stays 1 at the value ${c}, then becomes 3 because ${d} is bigger than ${b}. high is always taken from data[best].`,
        },
        task: {
          type: "trace",
          code: `const data = [${a}, ${b}, ${c}, ${d}];
let best = 0;
let high = data[0];
for (let i = 1; i < data.length; i++) {
  if (data[i] > data[best]) best = i;
  high = data[best];
}
console.log(best, high);`,
          checkpoints: [
            { line: 6, visit: 1, variables: ["i", "best", "high"] },
            { line: 6, visit: 2, variables: ["i", "best", "high"] },
            { line: 6, visit: 3, variables: ["i", "best", "high"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-1-value-or",
    prompt: {
      id: "Tulis valueOr(values, index, fallback) yang mengembalikan elemen di index index. Kalau index itu di luar array, termasuk angka negatif, kembalikan fallback. Array bisa kosong.",
      en: "Write valueOr(values, index, fallback), which returns the element at index. If that index is outside the array, negative numbers included, return fallback. The array may be empty.",
    },
    starter: `function valueOr(values: number[], index: number, fallback: number): number {
  return values[index];
}`,
    solution: `function valueOr(values: number[], index: number, fallback: number): number {
  if (index >= 0 && index < values.length) return values[index];
  return fallback;
}`,
    explanation: {
      id: "Index yang sah hanya 0 sampai values.length - 1, jadi periksa kedua batas sebelum membaca. Kesalahan umum adalah memakai index <= values.length, atau lupa index negatif.",
      en: "The only valid indexes are 0 to values.length - 1, so check both limits before reading. Common mistakes are using index <= values.length or forgetting negative indexes.",
    },
    task: {
      type: "code",
      tests: [
        { call: "valueOr([4, 8, 6], 1, 0)", expected: "8" },
        { call: "valueOr([4, 8, 6], 3, -1)", expected: "-1" },
        { call: "valueOr([4, 8, 6], -1, 0)", expected: "0", hidden: true },
        { call: "valueOr([], 0, 7)", expected: "7", hidden: true },
        { call: "valueOr([4, 8, 6], 0, 9)", expected: "4", hidden: true },
        { call: "valueOr([4, 8, 6], 2, 9)", expected: "6", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "array-1-reverse-twice",
    prompt: {
      id: "Kode ini ingin membalik urutan array. values.length - 1 - i adalah index pasangan dari i, dihitung dari belakang.",
      en: "This code tries to reverse an array. values.length - 1 - i is the partner of index i, counted from the back.",
    },
    code: `const values = [1, 2, 3, 4];
for (let i = 0; i < values.length; i++) {
  const temp = values[i];
  values[i] = values[values.length - 1 - i];
  values[values.length - 1 - i] = temp;
}
console.log(values[0], values[3]);`,
    choices: [
      {
        prompt: { id: "Output program", en: "Program output" },
        options: [
          { id: "4 1", en: "4 1" },
          { id: "1 4", en: "1 4" },
          { id: "4 4", en: "4 4" },
          { id: "1 1", en: "1 1" },
        ],
      },
      {
        prompt: { id: "Kondisi loop yang membalik array dengan benar", en: "Loop condition that reverses the array correctly" },
        options: [
          { id: "i < values.length - 1", en: "i < values.length - 1" },
          { id: "i < values.length / 2", en: "i < values.length / 2" },
          { id: "i <= values.length / 2", en: "i <= values.length / 2" },
        ],
      },
    ],
    explanation: {
      id: "Setiap pasangan ditukar dua kali: sekali dari sisi kiri, sekali lagi dari sisi kanan. Jadi array kembali seperti semula. Cukup telusuri setengah array, yaitu i < values.length / 2.",
      en: "Every pair is swapped twice: once from the left side and again from the right. So the array ends up as it started. Walk only half the array, i < values.length / 2.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "array-1-count-rises",
    prompt: {
      id: "countRises(values) harus menghitung berapa elemen yang lebih besar dari elemen tepat sebelumnya. Array kosong atau berisi satu elemen menghasilkan 0. Kode ini salah hitung. Perbaiki.",
      en: "countRises(values) must count the elements that are bigger than the element right before them. An empty array or one with a single element gives 0. This code miscounts. Fix it.",
    },
    starter: `function countRises(values: number[]): number {
  let count = 0;
  for (let i = 1; i < values.length - 1; i++) {
    if (values[i] > values[i - 1]) count++;
  }
  return count;
}`,
    solution: `function countRises(values: number[]): number {
  let count = 0;
  for (let i = 1; i < values.length; i++) {
    if (values[i] > values[i - 1]) count++;
  }
  return count;
}`,
    explanation: {
      id: "Loop mulai dari 1 karena elemen pertama tidak punya elemen sebelumnya. Batasnya harus i < values.length. Dengan values.length - 1, elemen terakhir tidak pernah diperiksa.",
      en: "The loop starts at 1 because the first element has nothing before it. The limit must be i < values.length. With values.length - 1, the last element is never checked.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countRises([1, 3, 2, 5])", expected: "2" },
        { call: "countRises([5, 5, 5])", expected: "0" },
        { call: "countRises([])", expected: "0", hidden: true },
        { call: "countRises([2])", expected: "0", hidden: true },
        { call: "countRises([1, 2])", expected: "1", hidden: true },
      ],
    },
  },
];

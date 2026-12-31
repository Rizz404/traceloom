import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "looping-3" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const looping3: Question[] = [
  {
    ...base,
    id: "looping-3-count-and-sum",
    prompt: predict,
    explanation: {
      id: "Yang lolos kondisi score >= 60 adalah 70, 90, dan 60. passed menghitung banyaknya, yaitu 3, sedangkan total menjumlahkan nilainya, yaitu 220. Nilai 60 ikut karena operatornya >=.",
      en: "70, 90 and 60 pass the condition score >= 60. passed counts them, which gives 3, while total adds their values, which gives 220. 60 is included because the operator is >=.",
    },
    task: {
      type: "output",
      code: `const scores = [70, 45, 90, 60];
let passed = 0;
let total = 0;
for (const score of scores) {
  if (score >= 60) {
    passed++;
    total += score;
  }
}
console.log("Passed", passed);
console.log("Total", total);`,
    },
  },
  {
    ...base,
    id: "looping-3-trace-max",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "max mulai dari -Infinity, jadi elemen pertama, -8, langsung menggantikannya. -3 lebih besar dari -8, sedangkan -10 dan -1 dibandingkan dengan -3. Untuk bilangan negatif, yang lebih dekat ke nol adalah yang lebih besar.",
      en: "max starts at -Infinity, so the first element, -8, replaces it at once. -3 is greater than -8, and then -10 and -1 are compared with -3. Among negative numbers, the one closer to zero is greater.",
    },
    task: {
      type: "trace",
      code: `const temps = [-8, -3, -10, -1];
let max = -Infinity;
let seen = 0;
for (let i = 0; i < temps.length; i++) {
  if (temps[i] > max) max = temps[i];
  seen++;
}
console.log(max, seen);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["i", "max"] },
        { line: 6, visit: 3, variables: ["i", "max"] },
        { line: 6, visit: 4, variables: ["max", "seen"] },
      ],
    },
  },
  {
    ...base,
    id: "looping-3-zero-start",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const values = [-7, -2, -9];
let max = 0;
for (const v of values) {
  if (v > max) max = v;
}
console.log(max);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "0", en: "0" },
          { id: "-2", en: "-2" },
          { id: "-9", en: "-9" },
          { id: "-Infinity", en: "-Infinity" },
        ],
      },
    ],
    explanation: {
      id: "Tidak ada bilangan negatif yang lebih besar dari 0, jadi max tidak pernah berubah. Hasilnya 0, angka yang bahkan tidak ada di array. Mulai dengan -Infinity agar hasilnya -2.",
      en: "No negative number is greater than 0, so max never changes. The result is 0, a number that is not even in the array. Start with -Infinity to get -2.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "looping-3-range",
    prompt: {
      id: "Lengkapi range(xs) agar mengembalikan selisih antara nilai terbesar dan terkecil di xs. Angkanya bisa negatif. Untuk array kosong, kembalikan 0.",
      en: "Complete range(xs) so it returns the difference between the largest and the smallest value in xs. The numbers can be negative. Return 0 for an empty array.",
    },
    starter: `function range(xs: number[]): number {

}`,
    solution: `function range(xs: number[]): number {
  if (xs.length === 0) return 0;
  let min = Infinity;
  let max = -Infinity;
  for (const x of xs) {
    if (x < min) min = x;
    if (x > max) max = x;
  }
  return max - min;
}`,
    explanation: {
      id: "Cari min dan max dalam satu loop, mulai dari Infinity dan -Infinity. Array kosong harus ditangani sendiri, karena -Infinity dikurangi Infinity menghasilkan -Infinity. Mulai dari 0 salah untuk array yang semua angkanya positif atau semua negatif.",
      en: "Find min and max in one loop, starting at Infinity and -Infinity. Handle the empty array on its own, because -Infinity minus Infinity gives -Infinity. Starting at 0 is wrong when all numbers are positive or all are negative.",
    },
    task: {
      type: "code",
      tests: [
        { call: "range([3, 9, 4])", expected: "6" },
        { call: "range([5])", expected: "0" },
        { call: "range([])", expected: "0", hidden: true },
        { call: "range([-7, -2, -10])", expected: "8", hidden: true },
        { call: "range([-4, 6])", expected: "10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "looping-3-positive-only",
    prompt: predict,
    explanation: {
      id: "continue melewati -2, 0, dan -5 karena v <= 0. Yang tersisa adalah 4, 7, dan 3, jadi sum = 14 dan min = 3. Angka terkecil di seluruh array, -5, tidak pernah dibandingkan.",
      en: "continue skips -2, 0 and -5 because v <= 0. That leaves 4, 7 and 3, so sum = 14 and min = 3. The smallest number in the whole array, -5, is never compared.",
    },
    task: {
      type: "output",
      code: `const values = [4, -2, 7, 0, -5, 3];
let sum = 0;
let min = Infinity;
for (const v of values) {
  if (v <= 0) continue;
  sum += v;
  if (v < min) min = v;
}
console.log(sum);
console.log(min);`,
    },
  },
  {
    ...base,
    id: "looping-3-min-index",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const prices = [6, 2, 8, 2];
let best = 0;
for (let i = 1; i < prices.length; i++) {
  if (prices[i] < prices[best]) best = i;
}
console.log(best, prices[best]);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "3 2", en: "3 2" },
          { id: "1 2", en: "1 2" },
          { id: "2 1", en: "2 1" },
          { id: "2 8", en: "2 8" },
        ],
      },
    ],
    explanation: {
      id: "best menyimpan indeks, bukan nilai. Indeks 1 berisi 2 dan menjadi best. Di indeks 3, 2 < 2 salah, jadi best tetap 1. Dengan <=, hasilnya akan 3 2.",
      en: "best holds an index, not a value. Index 1 holds 2 and becomes best. At index 3, 2 < 2 is false, so best stays 1. With <=, the result would be 3 2.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "looping-3-positions",
    prompt: predict,
    ...varying(
      [1, 2, 14, 3, 25],
      (int) => [int(0, 4), int(1, 4), int(11, 30), int(1, 9), int(11, 30)],
      ([at, gap, high, low, other]) => {
        const values = [low, 10, low, 10, low];
        values[at] = high;
        values[(at + gap) % 5] = other;
        const [first, second] = [at, (at + gap) % 5].sort((a, b) => a - b);
        const tens = values.includes(10);
        return {
          explanation: {
            id: `picked menyimpan index, bukan nilai, jadi yang masuk adalah ${first} dan ${second}.${tens ? " Angka 10 tidak lolos karena 10 > 10 salah." : ""} Kesalahan umum adalah menulis nilainya, yaitu ${values[first]} dan ${values[second]}.`,
            en: `picked stores indexes, not values, so it gets ${first} and ${second}.${tens ? " The number 10 does not pass, because 10 > 10 is false." : ""} The common mistake is to write the values, ${values[first]} and ${values[second]}.`,
          },
          task: {
            type: "output",
            code: `const xs = [${values.join(", ")}];
const picked = [];
for (let i = 0; i < xs.length; i++) {
  if (xs[i] > 10) picked.push(i);
}
console.log(picked);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-3-new-record",
    prompt: predict,
    ...varying(
      [5, 2, 3, 2],
      (int) => [int(3, 9), int(1, 2), int(1, 5), int(1, 5)],
      ([a, down, up, more]) => {
        const b = a + up;
        const c = b + more;
        return {
          explanation: {
            id: `Baris dicetak hanya saat nilainya lebih besar dari semua nilai sebelumnya, yaitu di index 0, 2, dan 4. Nilai ${b} yang kedua tidak dicetak, karena ${b} > ${b} salah.`,
            en: `A line is printed only when the value is greater than every value before it, which happens at index 0, 2 and 4. The second ${b} is not printed, because ${b} > ${b} is false.`,
          },
          task: {
            type: "output",
            code: `const xs = [${a}, ${a - down}, ${b}, ${b}, ${c}];
let best = 0;
for (let i = 0; i < xs.length; i++) {
  if (xs[i] > best) {
    best = xs[i];
    console.log(i, best);
  }
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-3-loop-copy",
    prompt: predict,
    ...varying(
      [2, 5, 3],
      (int) => [int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `x adalah salinan nilai elemen. Mengalikan x dengan 10 tidak mengubah xs, jadi xs tetap berisi ${a}, ${b}, ${c}. total menjumlahkan x yang sudah dikali, yaitu ${(a + b + c) * 10}.`,
          en: `x is a copy of the element's value. Multiplying x by 10 does not change xs, so xs still holds ${a}, ${b}, ${c}. total adds the multiplied x, which gives ${(a + b + c) * 10}.`,
        },
        task: {
          type: "output",
          code: `const xs = [${a}, ${b}, ${c}];
let total = 0;
for (let x of xs) {
  x *= 10;
  total += x;
}
console.log(xs);
console.log(total);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "looping-3-second-largest",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [12, 6, 2, 4, 3],
      (int) => [int(10, 19), int(5, 9), int(1, 4), int(1, 9), int(1, 9)],
      ([a, up, between, low, more]) => {
        const b = a + up;
        const c = a + between;
        const e = b + more;
        return {
          explanation: {
            id: `first menyimpan nilai terbesar dan second terbesar kedua. Saat juara berganti, juara lama turun menjadi second. ${c} tidak mengalahkan ${b}, tetapi mengalahkan ${a}, jadi hanya second yang berubah. Di akhir, ${e} membuat ${b} turun menjadi second.`,
            en: `first holds the largest value and second the second largest. When there is a new winner, the old one moves down to second. ${c} does not beat ${b}, but it beats ${a}, so only second changes. At the end, ${e} moves ${b} down to second.`,
          },
          task: {
            type: "trace",
            code: `const xs = [${a}, ${b}, ${c}, ${low}, ${e}];
let first = 0;
let second = 0;
let checked = 0;
for (const x of xs) {
  if (x > first) {
    second = first;
    first = x;
  } else if (x > second) {
    second = x;
  }
  checked++;
}
console.log(second);`,
            checkpoints: [
              { line: 12, visit: 2, variables: ["first", "second"] },
              { line: 12, visit: 3, variables: ["first", "second"] },
              { line: 12, visit: 5, variables: ["first", "second"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-3-streak",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 3, 75, 40],
      (int) => [int(2, 3), int(1, 4), int(60, 99), int(10, 59)],
      ([before, after, pass, fail]) => {
        const scores = [...Array<number>(before).fill(pass), fail, ...Array<number>(after).fill(pass)];
        return {
          explanation: {
            id: `current menghitung nilai lulus yang berurutan dan kembali ke 0 saat bertemu ${fail}. best tidak ikut kembali ke 0. Ia menyimpan rentetan terpanjang, yaitu ${Math.max(before, after)}, sedangkan current berakhir di ${after}.`,
            en: `current counts passing scores in a row and goes back to 0 at ${fail}. best does not go back to 0. It keeps the longest run, ${Math.max(before, after)}, while current ends at ${after}.`,
          },
          task: {
            type: "trace",
            code: `const scores = [${scores.join(", ")}];
let current = 0;
let best = 0;
let checked = 0;
for (const s of scores) {
  if (s >= 60) current++;
  else current = 0;
  if (current > best) best = current;
  checked++;
}
console.log(best);`,
            checkpoints: [before, before + 1, scores.length].map((visit) => ({ line: 9, visit, variables: ["current", "best"] })),
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-3-else-if-extremes",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const xs = [9, 6, 2];
let smallest = Infinity;
let largest = -Infinity;
for (const x of xs) {
  if (x < smallest) smallest = x;
  else if (x > largest) largest = x;
}
console.log(smallest, largest);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2 9", en: "2 9" },
          { id: "2 -Infinity", en: "2 -Infinity" },
          { id: "9 2", en: "9 2" },
          { id: "2 6", en: "2 6" },
        ],
      },
    ],
    explanation: {
      id: "Datanya terus turun, jadi setiap elemen lolos kondisi pertama dan else if tidak pernah diperiksa. smallest menjadi 2, tetapi largest tetap -Infinity, bukan 9. Pakai dua if yang terpisah.",
      en: "The values keep going down, so every element passes the first condition and the else if is never checked. smallest becomes 2, but largest stays -Infinity, not 9. Use two separate if statements.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "looping-3-nothing-passes",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const xs = [4, 8, 6];
let count = 0;
let smallest = Infinity;
for (const x of xs) {
  if (x <= 10) continue;
  count++;
  if (x < smallest) smallest = x;
}
console.log(count, smallest);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "0 4", en: "0 4" },
          { id: "0 Infinity", en: "0 Infinity" },
          { id: "0 0", en: "0 0" },
          { id: "3 4", en: "3 4" },
        ],
      },
    ],
    explanation: {
      id: "Tidak ada angka yang lebih besar dari 10, jadi continue selalu berjalan. count tetap 0 dan smallest tetap Infinity, nilai awalnya. Array yang tidak kosong pun bisa tidak punya elemen yang lolos.",
      en: "No number is greater than 10, so continue always runs. count stays 0 and smallest stays Infinity, its starting value. An array that is not empty can still have no element that passes.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "looping-3-highest-rise",
    prompt: {
      id: "Lengkapi highestRise(xs) agar mengembalikan kenaikan terbesar dari satu angka ke angka tepat sesudahnya di xs. Jika tidak pernah naik, atau angkanya kurang dari dua, kembalikan 0.",
      en: "Complete highestRise(xs) so it returns the biggest rise from one number to the number right after it in xs. Return 0 when the numbers never go up, or when there are fewer than two.",
    },
    starter: `function highestRise(xs: number[]): number {

}`,
    solution: `function highestRise(xs: number[]): number {
  let best = 0;
  for (let i = 1; i < xs.length; i++) {
    const rise = xs[i] - xs[i - 1];
    if (rise > best) best = rise;
  }
  return best;
}`,
    explanation: {
      id: "Mulai dari index 1 dan bandingkan setiap angka dengan angka sebelumnya. best mulai dari 0, sehingga penurunan tidak pernah menggantikannya. Mengurangkan nilai terkecil dari nilai terbesar salah, karena urutannya penting.",
      en: "Start at index 1 and compare each number with the one before it. best starts at 0, so a drop never replaces it. Subtracting the smallest value from the largest is wrong, because the order matters.",
    },
    task: {
      type: "code",
      tests: [
        { call: "highestRise([3, 8, 6, 14])", expected: "8" },
        { call: "highestRise([20, 1, 4])", expected: "3" },
        { call: "highestRise([9, 7, 4])", expected: "0", hidden: true },
        { call: "highestRise([])", expected: "0", hidden: true },
        { call: "highestRise([5])", expected: "0", hidden: true },
        { call: "highestRise([-10, -2, -1])", expected: "8", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "looping-3-fix-average",
    prompt: {
      id: "passingAverage harus mengembalikan rata-rata nilai yang lulus, yaitu nilai minimal 60, tanpa angka di belakang koma. Math.trunc membuang angka di belakang koma. Jika tidak ada yang lulus, kembalikan 0. Semua nilai berada antara 0 dan 100. Cari dan perbaiki bugnya.",
      en: "passingAverage must return the average of the passing scores, those of at least 60, without digits after the decimal point. Math.trunc drops those digits. Return 0 when no score passes. All scores are between 0 and 100. Find and fix the bug.",
    },
    starter: `function passingAverage(xs: number[]): number {
  let total = 0;
  for (const x of xs) {
    if (x >= 60) total += x;
  }
  return Math.trunc(total / xs.length);
}`,
    solution: `function passingAverage(xs: number[]): number {
  let total = 0;
  let count = 0;
  for (const x of xs) {
    if (x >= 60) {
      total += x;
      count++;
    }
  }
  if (count === 0) return 0;
  return Math.trunc(total / count);
}`,
    explanation: {
      id: "total hanya berisi nilai yang lulus, jadi pembaginya harus banyaknya nilai yang lulus, bukan banyaknya semua nilai. Hitung dengan count di dalam if, dan tangani count 0 supaya tidak membagi dengan nol.",
      en: "total holds only the passing scores, so it must be divided by how many passed, not by how many scores there are. Count them inside the if, and handle a count of 0 so that you never divide by zero.",
    },
    task: {
      type: "code",
      tests: [
        { call: "passingAverage([70, 40, 90])", expected: "80" },
        { call: "passingAverage([60, 61])", expected: "60" },
        { call: "passingAverage([])", expected: "0", hidden: true },
        { call: "passingAverage([10, 20])", expected: "0", hidden: true },
        { call: "passingAverage([100, 0, 0])", expected: "100", hidden: true },
      ],
    },
  },
];

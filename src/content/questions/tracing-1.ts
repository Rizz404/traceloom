import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "tracing-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const tracing1: Question[] = [
  {
    ...base,
    id: "tracing-1-even-odd-total",
    prompt: fill,
    explanation: {
      id: "Angka ganjil ditambahkan apa adanya, angka genap dikali 10 dulu. Jadi total berubah menjadi 1, 21, 24, lalu 64. Kesalahan yang sering terjadi adalah menjalankan kedua cabang if dalam satu putaran.",
      en: "Odd numbers are added as they are, even numbers are multiplied by 10 first. So total becomes 1, 21, 24 and then 64. A common mistake is to run both branches of the if in one turn.",
    },
    task: {
      type: "trace",
      code: `let total = 0;
for (let i = 1; i <= 4; i++) {
  if (i % 2 === 0) {
    total += i * 10;
  } else {
    total += i;
  }
}
console.log(total);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["i", "total"] },
        { line: 4, visit: 1, variables: ["i", "total"] },
        { line: 6, visit: 2, variables: ["i", "total"] },
        { line: 4, visit: 2, variables: ["i", "total"] },
      ],
    },
  },
  {
    ...base,
    id: "tracing-1-step-until",
    prompt: predict,
    explanation: {
      id: "step mencetak argumennya, lalu mengembalikan nilai yang dua lebih besar. return tidak mencetak apa pun, jadi hasilnya hanya disimpan ke value. Loop berhenti saat value bernilai 7, dan log terakhir mencetaknya.",
      en: "step prints its argument and then returns a value that is two larger. return prints nothing, so the result is only stored in value. The loop stops when value is 7, and the last log prints it.",
    },
    task: {
      type: "output",
      code: `function step(x: number): number {
  console.log("in", x);
  return x + 2;
}
let value = 1;
while (value < 6) {
  value = step(value);
}
console.log("out", value);`,
    },
  },
  {
    ...base,
    id: "tracing-1-boost",
    prompt: fill,
    explanation: {
      id: "Parameter score adalah binding baru di dalam boost, jadi score di luar tetap 5. Panggilan pertama menghasilkan 11. Panggilan kedua memulai score dari 11, mengubahnya menjadi 22, lalu mengembalikan 23.",
      en: "The parameter score is a new binding inside boost, so the outer score stays 5. The first call returns 11. The second call starts score at 11, changes it to 22 and returns 23.",
    },
    task: {
      type: "trace",
      code: `let score = 5;
function boost(score: number): number {
  score = score * 2;
  return score + 1;
}
const first = boost(score);
const second = boost(first);
console.log(score, first, second);`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["score"] },
        { line: 3, visit: 2, variables: ["score", "first"] },
        { line: 8, visit: 1, variables: ["score", "first", "second"] },
      ],
    },
  },
  {
    ...base,
    id: "tracing-1-printed-or-stored",
    prompt: {
      id: "Telusuri program ini. Bedakan angka yang dicetak dengan nilai yang hanya disimpan.",
      en: "Trace this program. Keep the printed numbers apart from the values that are only stored.",
    },
    code: `let count = 0;
let last = 0;
for (let i = 1; i <= 6; i++) {
  if (i === 5) break;
  if (i % 2 === 1) continue;
  count++;
  console.log(i);
  last = i * count;
}`,
    choices: [
      {
        prompt: { id: "Angka terakhir yang dicetak", en: "The last number printed" },
        options: [
          { id: "8", en: "8" },
          { id: "4", en: "4" },
          { id: "6", en: "6" },
        ],
      },
      {
        prompt: { id: "Nilai last setelah loop", en: "The value of last after the loop" },
        options: [
          { id: "4", en: "4" },
          { id: "18", en: "18" },
          { id: "8", en: "8" },
        ],
      },
    ],
    explanation: {
      id: "Hanya i = 2 dan i = 4 yang sampai ke log, lalu i = 5 menjalankan break. Angka terakhir yang dicetak adalah 4. last bernilai 4 × 2 = 8 dan tidak pernah dicetak, sedangkan 6 tidak pernah diproses.",
      en: "Only i = 2 and i = 4 reach the log, then i = 5 runs break. The last number printed is 4. last is 4 × 2 = 8 and is never printed, and 6 is never processed.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "tracing-1-small-and-large",
    prompt: fill,
    explanation: {
      id: "isSmall bernilai false untuk 7 dan 5, jadi keduanya masuk ke right. Angka 3 dan 1 masuk ke left. Setelah putaran keempat n menjadi -1, sehingga kondisi n > 0 salah.",
      en: "isSmall is false for 7 and 5, so both go into right. The numbers 3 and 1 go into left. After the fourth turn n is -1, so the condition n > 0 is false.",
    },
    task: {
      type: "trace",
      code: `function isSmall(x: number): boolean {
  return x < 4;
}
let left = 0;
let right = 0;
let n = 7;
while (n > 0) {
  if (isSmall(n)) {
    left += n;
  } else {
    right += n;
  }
  n -= 2;
}
console.log(left, right);`,
      checkpoints: [
        { line: 13, visit: 1, variables: ["n", "left", "right"] },
        { line: 13, visit: 3, variables: ["n", "left", "right"] },
        { line: 13, visit: 4, variables: ["n", "left", "right"] },
      ],
    },
  },
  {
    ...base,
    id: "tracing-1-final-score",
    prompt: {
      id: "Tulis finalScore(start, rounds). score mulai dari start. Untuk putaran i = 1 sampai rounds: jika score genap, tambahkan i; jika ganjil, kalikan score dengan 2. Setelah perubahan pada sebuah putaran, jika score lebih dari 50, berhenti. Kembalikan score. Jika rounds 0, hasilnya start.",
      en: "Write finalScore(start, rounds). score begins at start. For each round i = 1 to rounds: if score is even, add i; if it is odd, multiply score by 2. After the change in a round, if score is more than 50, stop. Return score. If rounds is 0, the result is start.",
    },
    starter: `function finalScore(start: number, rounds: number): number {

}`,
    solution: `function finalScore(start: number, rounds: number): number {
  let score = start;
  for (let i = 1; i <= rounds; i++) {
    if (score % 2 === 0) {
      score += i;
    } else {
      score *= 2;
    }
    if (score > 50) break;
  }
  return score;
}`,
    explanation: {
      id: "Satu putaran hanya menjalankan satu cabang, jadi pakai if dan else. Dua if terpisah bisa mengubah score dua kali. Pemeriksaan lebih dari 50 dilakukan setelah score diubah, dan nilai tepat 50 belum menghentikan loop.",
      en: "One round runs only one branch, so use if and else. Two separate if statements can change score twice. The check for more than 50 comes after the change, and exactly 50 does not stop the loop yet.",
    },
    task: {
      type: "code",
      tests: [
        { call: "finalScore(2, 3)", expected: "9" },
        { call: "finalScore(1, 2)", expected: "4" },
        { call: "finalScore(5, 0)", expected: "5", hidden: true },
        { call: "finalScore(13, 5)", expected: "62", hidden: true },
        { call: "finalScore(25, 2)", expected: "52", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "tracing-1-rotate",
    prompt: predict,
    ...varying(
      [2, 7, 5],
      (int) => [int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `temp menyimpan a sebelum a ditimpa. Putaran 1 menghasilkan ${b} ${c} ${a + 1}, putaran 2 menghasilkan ${c} ${a + 1} ${b + 2}, dan putaran 3 menghasilkan ${a + 1} ${b + 2} ${c + 3}. Setiap baris assignment memakai nilai terbaru saat itu.`,
          en: `temp keeps a before a is overwritten. Round 1 gives ${b} ${c} ${a + 1}, round 2 gives ${c} ${a + 1} ${b + 2}, and round 3 gives ${a + 1} ${b + 2} ${c + 3}. Every assignment line uses the latest values at that moment.`,
        },
        task: {
          type: "output",
          code: `let a = ${a};
let b = ${b};
let c = ${c};
for (let i = 1; i <= 3; i++) {
  const temp = a;
  a = b;
  b = c;
  c = temp + i;
  console.log(a, b, c);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "tracing-1-two-ifs",
    prompt: predict,
    ...varying(
      [2, 1],
      (int) => [int(1, 9), int(1, 3)],
      ([q, j]) => {
        const start = 4 * q + 2;
        const add = 2 * j + 1;
        const step = (x: number) => {
          const half = x % 2 === 0 ? x / 2 : x;
          return half % 2 === 1 ? half + add : half;
        };
        const one = step(start);
        const two = step(one);
        const three = step(two);
        return {
          explanation: {
            id: `Ini dua if terpisah, jadi if kedua memeriksa x yang mungkin baru saja diubah. Di putaran 1, x menjadi ${2 * q + 1}, nilainya ganjil, sehingga langsung ditambah ${add} menjadi ${one}. Putaran berikutnya menghasilkan ${two}, lalu ${three}.`,
            en: `These are two separate ifs, so the second one checks an x that may have just changed. In round 1, x becomes ${2 * q + 1}, which is odd, so ${add} is added right away, giving ${one}. The next rounds give ${two} and then ${three}.`,
          },
          task: {
            type: "output",
            code: `let x = ${start};
for (let i = 1; i <= 3; i++) {
  if (x % 2 === 0) {
    x = x / 2;
  }
  if (x % 2 === 1) {
    x += ${add};
  }
  console.log(i, x);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "tracing-1-row-reset",
    prompt: predict,
    ...varying(
      [4, 2],
      (int) => [int(3, 7), int(1, 6)],
      ([n, k]) => {
        const all = (n * (n + 1)) / 2;
        const rows = [all * k, (all - 1) * k, (all - 3) * k];
        return {
          explanation: {
            id: `row dibuat lagi dari 0 di setiap putaran luar, sedangkan total terus menumpuk. row bernilai ${rows[0]}, ${rows[1]}, lalu ${rows[2]}. Karena itu total menjadi ${rows[0]}, ${rows[0] + rows[1]}, lalu ${rows[0] + rows[1] + rows[2]}. Loop dalam mulai dari i, bukan dari 1.`,
            en: `row is created again at 0 in every outer round, while total keeps adding up. row is ${rows[0]}, ${rows[1]} and then ${rows[2]}. So total becomes ${rows[0]}, ${rows[0] + rows[1]} and then ${rows[0] + rows[1] + rows[2]}. The inner loop starts at i, not at 1.`,
          },
          task: {
            type: "output",
            code: `let total = 0;
for (let i = 1; i <= 3; i++) {
  let row = 0;
  for (let j = i; j <= ${n}; j++) {
    row += j * ${k};
  }
  total += row;
  console.log(row, total);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "tracing-1-reverse-digits",
    prompt: fill,
    ...varying(
      [4, 7, 2],
      (int) => [int(1, 9), int(1, 9), int(1, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `n % 10 mengambil digit terakhir, dan Math.trunc(n / 10) membuang digit itu. digit bernilai ${c}, ${b}, lalu ${a}, sehingga result tumbuh menjadi ${c}, ${c * 10 + b}, lalu ${c * 100 + b * 10 + a}. result lama digeser dengan dikali 10 sebelum ditambah.`,
          en: `n % 10 takes the last digit, and Math.trunc(n / 10) removes it. digit is ${c}, ${b} and then ${a}, so result grows to ${c}, ${c * 10 + b} and then ${c * 100 + b * 10 + a}. The old result is shifted by multiplying by 10 before adding.`,
        },
        task: {
          type: "trace",
          code: `let n = ${a * 100 + b * 10 + c};
let result = 0;
while (n > 0) {
  const digit = n % 10;
  result = result * 10 + digit;
  n = Math.trunc(n / 10);
}
console.log(result);`,
          checkpoints: [
            { line: 6, visit: 1, variables: ["digit", "result", "n"] },
            { line: 6, visit: 2, variables: ["digit", "result", "n"] },
            { line: 6, visit: 3, variables: ["digit", "result", "n"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "tracing-1-best-so-far",
    prompt: fill,
    ...varying(
      [3, 1],
      (int) => [int(2, 6), int(0, 4)],
      ([k, c]) => {
        const values = [1, 2, 3, 4, 5, 6].map((i) => (i * k + c) % 7);
        const at = (n: number) => values.indexOf(Math.max(...values.slice(0, n))) + 1;
        return {
          explanation: {
            id: `v berturut-turut bernilai ${values.join(", ")}. best dan bestAt hanya berubah saat v lebih besar dari best. Setelah putaran 2, 4, dan 6, best adalah ${values[at(2) - 1]}, ${values[at(4) - 1]}, dan ${values[at(6) - 1]}, dengan bestAt ${at(2)}, ${at(4)}, dan ${at(6)}.`,
            en: `v takes the values ${values.join(", ")}. best and bestAt only change when v is larger than best. After rounds 2, 4 and 6, best is ${values[at(2) - 1]}, ${values[at(4) - 1]} and ${values[at(6) - 1]}, with bestAt ${at(2)}, ${at(4)} and ${at(6)}.`,
          },
          task: {
            type: "trace",
            code: `let best = -1;
let bestAt = 0;
let checked = 0;
for (let i = 1; i <= 6; i++) {
  const v = (i * ${k} + ${c}) % 7;
  if (v > best) {
    best = v;
    bestAt = i;
  }
  checked++;
}
console.log(best, bestAt, checked);`,
            checkpoints: [
              { line: 10, visit: 2, variables: ["v", "best", "bestAt"] },
              { line: 10, visit: 4, variables: ["v", "best", "bestAt"] },
              { line: 10, visit: 6, variables: ["v", "best", "bestAt"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "tracing-1-condition-checks",
    prompt: {
      id: "Telusuri loop ini sampai selesai.",
      en: "Trace this loop until it ends.",
    },
    code: `let x = 3;
while (x < 40) {
  x = x * 2 + 1;
}
console.log(x);`,
    choices: [
      {
        prompt: { id: "Berapa kali kondisi x < 40 diperiksa?", en: "How many times is the condition x < 40 checked?" },
        options: [
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "6", en: "6" },
        ],
      },
      {
        prompt: { id: "Apa yang dicetak?", en: "What is printed?" },
        options: [
          { id: "31", en: "31" },
          { id: "40", en: "40" },
          { id: "63", en: "63" },
        ],
      },
    ],
    explanation: {
      id: "x berubah dari 3 ke 7, 15, 31, lalu 63. Isi loop berjalan 4 kali, tetapi kondisi diperiksa 5 kali karena pemeriksaan terakhir yang bernilai false juga dihitung. Loop tidak berhenti tepat di 40.",
      en: "x goes from 3 to 7, 15, 31 and then 63. The body runs 4 times, but the condition is checked 5 times, because the last check that is false counts too. The loop does not stop exactly at 40.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "tracing-1-counter-moved",
    prompt: {
      id: "Perhatikan bahwa isi loop juga mengubah i. Telusuri program ini.",
      en: "Note that the loop body changes i too. Trace this program.",
    },
    code: `let count = 0;
let i = 0;
for (i = 0; i < 7; i++) {
  count++;
  if (i % 3 === 0) {
    i++;
  }
}
console.log(count, i);`,
    choices: [
      {
        prompt: { id: "count", en: "count" },
        options: [
          { id: "7", en: "7" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
      {
        prompt: { id: "i setelah loop", en: "i after the loop" },
        options: [
          { id: "8", en: "8" },
          { id: "7", en: "7" },
          { id: "6", en: "6" },
        ],
      },
    ],
    explanation: {
      id: "Putaran berjalan dengan i = 0, 2, 3, 5, dan 6, jadi count adalah 5. i++ di dalam isi loop ditambah lagi dengan i++ milik for, sehingga ada angka yang terlewat. Pada i = 6, i menjadi 7 lalu 8.",
      en: "The rounds run with i = 0, 2, 3, 5 and 6, so count is 5. The i++ in the body comes on top of the i++ of the for, so some numbers are skipped. At i = 6, i becomes 7 and then 8.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "tracing-1-steps-to-zero",
    prompt: {
      id: "Tulis stepsToZero(n). Selama n lebih besar dari 0: jika n genap, bagi dua; jika ganjil, kurangi 1. Kembalikan banyaknya langkah. n adalah bilangan bulat ≥ 0. Untuk n = 0 hasilnya 0.",
      en: "Write stepsToZero(n). While n is larger than 0: if n is even, halve it; if it is odd, subtract 1. Return the number of steps. n is a whole number ≥ 0. For n = 0 the result is 0.",
    },
    starter: `function stepsToZero(n: number): number {

}`,
    solution: `function stepsToZero(n: number): number {
  let steps = 0;
  while (n > 0) {
    if (n % 2 === 0) {
      n = n / 2;
    } else {
      n = n - 1;
    }
    steps++;
  }
  return steps;
}`,
    explanation: {
      id: "Setiap putaran melakukan tepat satu operasi, jadi pakai if dan else, lalu tambah steps sekali. Dua if terpisah bisa melakukan dua operasi tetapi hanya menghitung satu.",
      en: "Every round does exactly one operation, so use if and else, then add to steps once. Two separate ifs could do two operations but count only one.",
    },
    task: {
      type: "code",
      tests: [
        { call: "stepsToZero(14)", expected: "6" },
        { call: "stepsToZero(8)", expected: "4" },
        { call: "stepsToZero(0)", expected: "0", hidden: true },
        { call: "stepsToZero(1)", expected: "1", hidden: true },
        { call: "stepsToZero(100)", expected: "9", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "tracing-1-fix-bounce",
    prompt: {
      id: "Sebuah bola mulai di posisi 0 dan bergerak 1 per langkah. Ia berbalik arah setiap kali sampai di limit atau kembali di 0. bounce(steps, limit) mengembalikan posisinya setelah steps langkah, dengan steps ≥ 0 dan limit ≥ 1. Kode ini salah. Telusuri, lalu perbaiki.",
      en: "A ball starts at position 0 and moves 1 per step. It turns around every time it reaches limit or gets back to 0. bounce(steps, limit) returns its position after steps steps, with steps ≥ 0 and limit ≥ 1. This code is wrong. Trace it and fix it.",
    },
    starter: `function bounce(steps: number, limit: number): number {
  let position = 0;
  let direction = 1;
  for (let i = 0; i < steps; i++) {
    position += direction;
    if (position === limit) {
      direction = -direction;
    }
  }
  return position;
}`,
    solution: `function bounce(steps: number, limit: number): number {
  let position = 0;
  let direction = 1;
  for (let i = 0; i < steps; i++) {
    position += direction;
    if (position === limit || position === 0) {
      direction = -direction;
    }
  }
  return position;
}`,
    explanation: {
      id: "Kode awal hanya berbalik di limit, jadi setelah turun ia melewati 0 dan menjadi negatif. Kondisinya harus memeriksa kedua ujung. Kesalahan ini baru terlihat kalau langkahnya cukup banyak.",
      en: "The starting code only turns at limit, so on the way down it passes 0 and becomes negative. The condition has to check both ends. This mistake only shows when there are enough steps.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bounce(2, 3)", expected: "2" },
        { call: "bounce(8, 3)", expected: "2" },
        { call: "bounce(0, 3)", expected: "0", hidden: true },
        { call: "bounce(6, 3)", expected: "0", hidden: true },
        { call: "bounce(5, 1)", expected: "1", hidden: true },
      ],
    },
  },
];

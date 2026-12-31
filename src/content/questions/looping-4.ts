import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "looping-4" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const looping4: Question[] = [
  {
    ...base,
    id: "looping-4-order",
    prompt: predict,
    explanation: {
      id: "Untuk setiap i, loop dalam berjalan penuh dengan j = 0 lalu 1. Setelah itu baru log End dijalankan dan i naik. j mulai lagi dari 0 pada putaran luar berikutnya.",
      en: "For each i, the inner loop runs completely with j = 0 and then 1. Only then does the End log run and i go up. j starts at 0 again on the next outer turn.",
    },
    task: {
      type: "output",
      code: `for (let i = 1; i <= 3; i++) {
  for (let j = 0; j < 2; j++) {
    console.log(i, j);
  }
  console.log("End", i);
}`,
    },
  },
  {
    ...base,
    id: "looping-4-triangle-count",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `let count = 0;
for (let i = 1; i <= 4; i++) {
  for (let j = 0; j < i; j++) {
    count++;
  }
}
console.log(count);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "16", en: "16" },
          { id: "6", en: "6" },
          { id: "4", en: "4" },
          { id: "10", en: "10" },
        ],
      },
    ],
    explanation: {
      id: "Batas loop dalam adalah i, jadi panjangnya berubah: 1, 2, 3, lalu 4 putaran. Jumlahnya 10. Jawaban 16 muncul kalau loop dalam dianggap selalu berjalan 4 kali.",
      en: "The limit of the inner loop is i, so its length changes: 1, 2, 3 and then 4 turns. The sum is 10. You get 16 if you assume the inner loop always runs 4 times.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "looping-4-nested-sum",
    prompt: fill,
    explanation: {
      id: "sum dibuat di luar kedua loop, jadi tidak pernah diulang dari 0. Baris demi baris, yang ditambahkan adalah 1, lalu 1 dan 2, lalu 1, 2, dan 3. Yang kembali ke 1 hanya j.",
      en: "sum is created outside both loops, so it never restarts at 0. Row by row, the values added are 1, then 1 and 2, then 1, 2 and 3. Only j goes back to 1.",
    },
    task: {
      type: "trace",
      code: `let sum = 0;
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= i; j++) {
    sum += j;
  }
}
console.log(sum);`,
      checkpoints: [
        { line: 4, visit: 2, variables: ["i", "j", "sum"] },
        { line: 4, visit: 4, variables: ["i", "j", "sum"] },
        { line: 4, visit: 6, variables: ["i", "j", "sum"] },
      ],
    },
  },
  {
    ...base,
    id: "looping-4-rows",
    prompt: predict,
    explanation: {
      id: "col mulai dari row, bukan dari 1, sehingga setiap baris makin pendek. line dibuat ulang di setiap putaran luar, jadi isinya tidak terbawa ke baris berikutnya.",
      en: "col starts at row, not at 1, so each line gets shorter. line is created again on every outer turn, so its text does not carry over to the next line.",
    },
    task: {
      type: "output",
      code: `for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = row; col <= 3; col++) {
    line += col;
  }
  console.log(line);
}`,
    },
  },
  {
    ...base,
    id: "looping-4-even-pairs",
    prompt: {
      id: "Lengkapi evenPairs(n) agar mengembalikan banyaknya pasangan bilangan bulat (a, b) dengan 1 ≤ a < b ≤ n dan a + b genap. n adalah bilangan bulat ≥ 0. Setiap pasangan dihitung sekali.",
      en: "Complete evenPairs(n) so it returns the number of whole number pairs (a, b) with 1 ≤ a < b ≤ n and an even a + b. n is a whole number ≥ 0. Count each pair once.",
    },
    starter: `function evenPairs(n: number): number {

}`,
    solution: `function evenPairs(n: number): number {
  let count = 0;
  for (let a = 1; a <= n; a++) {
    for (let b = a + 1; b <= n; b++) {
      if ((a + b) % 2 === 0) count++;
    }
  }
  return count;
}`,
    explanation: {
      id: "Mulai b dari a + 1 supaya angka tidak berpasangan dengan dirinya sendiri dan pasangan tidak dihitung dua kali. count harus dibuat di luar kedua loop.",
      en: "Start b at a + 1, so a number is not paired with itself and no pair is counted twice. count must be created outside both loops.",
    },
    task: {
      type: "code",
      tests: [
        { call: "evenPairs(4)", expected: "2" },
        { call: "evenPairs(5)", expected: "4" },
        { call: "evenPairs(0)", expected: "0", hidden: true },
        { call: "evenPairs(1)", expected: "0", hidden: true },
        { call: "evenPairs(6)", expected: "6", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "looping-4-row-reset",
    prompt: fill,
    explanation: {
      id: "row kembali ke 0 di setiap putaran luar, sedangkan total terus bertambah. Untuk i = 0, j bernilai 0 dan 2. Untuk i = 1 dan i = 2, loop dalam hanya berjalan sekali karena j naik 2 dan langsung mencapai 3 atau lebih.",
      en: "row goes back to 0 on every outer turn, while total keeps growing. For i = 0, j is 0 and then 2. For i = 1 and i = 2, the inner loop runs only once, because j steps by 2 and reaches 3 or more at once.",
    },
    task: {
      type: "trace",
      code: `let total = 0;
for (let i = 0; i < 3; i++) {
  let row = 0;
  for (let j = i; j < 3; j += 2) {
    row += j;
  }
  total += row;
}
console.log(total);`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["i", "row", "total"] },
        { line: 7, visit: 2, variables: ["i", "row", "total"] },
        { line: 7, visit: 3, variables: ["i", "row", "total"] },
      ],
    },
  },
  {
    ...base,
    id: "looping-4-inner-break",
    prompt: predict,
    ...varying(
      [2, 3, 5],
      (int) => [int(2, 3), int(2, 4), int(5, 8)],
      ([rows, stop, cols]) => ({
        explanation: {
          id: `break hanya menghentikan loop dalam saat j bernilai ${stop}. Log Next dan loop luar tetap berjalan, jadi i tetap sampai ${rows}. Pada setiap baris, j mulai lagi dari 1.`,
          en: `break only stops the inner loop when j is ${stop}. The Next log and the outer loop still run, so i still reaches ${rows}. On every row, j starts at 1 again.`,
        },
        task: {
          type: "output",
          code: `for (let i = 1; i <= ${rows}; i++) {
  for (let j = 1; j <= ${cols}; j++) {
    if (j === ${stop}) break;
    console.log(i, j);
  }
  console.log("Next", i);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "looping-4-descending-rows",
    prompt: predict,
    ...varying(
      [3, 2],
      (int) => [int(3, 5), int(2, 9)],
      ([rows, factor]) => ({
        explanation: {
          id: `Loop dalam menghitung turun dari i ke 1, jadi angka terbesar ditulis lebih dulu. Setiap angka adalah j dikali ${factor}. line dibuat baru di setiap baris.`,
          en: `The inner loop counts down from i to 1, so the largest number is written first. Each number is j times ${factor}. line is new on every row.`,
        },
        task: {
          type: "output",
          code: `for (let i = 1; i <= ${rows}; i++) {
  let line = "";
  for (let j = i; j >= 1; j--) {
    line += j * ${factor} + ";";
  }
  console.log(line);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "looping-4-empty-inner",
    prompt: predict,
    ...varying(
      [4, 3],
      (int) => [int(1, 15), int(2, 3)],
      ([start, size]) => {
        const last = start + size - 1;
        return {
          explanation: {
            id: `b selalu mulai dari a + 1. Saat a bernilai ${last}, b mulai dari ${last + 1}, sehingga loop dalam berjalan nol kali. Log Done tetap dijalankan untuk a tersebut.`,
            en: `b always starts at a + 1. When a is ${last}, b starts at ${last + 1}, so the inner loop runs zero times. The Done log still runs for that a.`,
          },
          task: {
            type: "output",
            code: `for (let a = ${start}; a <= ${last}; a++) {
  for (let b = a + 1; b <= ${last}; b++) {
    console.log(a, b);
  }
  console.log("Done", a);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-4-inner-continue",
    prompt: fill,
    ...varying(
      [3, 5],
      (int) => [int(3, 4), int(0, 20)],
      ([size, start]) => ({
        explanation: {
          id: `continue di loop dalam hanya melewati satu putaran dalam, yaitu saat i sama dengan j. Loop dalam lalu lanjut ke j berikutnya. Kunjungan ke-${size} sudah berada di i = 2 dengan j = 1, karena j = 1 hanya dilewati saat i = 1.`,
          en: `continue in the inner loop only skips one inner turn, the one where i equals j. The inner loop then goes on with the next j. Visit ${size} is already at i = 2 with j = 1, because j = 1 is only skipped when i is 1.`,
        },
        task: {
          type: "trace",
          code: `let total = ${start};
for (let i = 1; i <= ${size}; i++) {
  for (let j = 1; j <= ${size}; j++) {
    if (i === j) continue;
    total += j;
  }
}
console.log(total);`,
          checkpoints: [1, size - 1, size].map((visit) => ({ line: 5, visit, variables: ["i", "j", "total"] })),
        },
      }),
    ),
  },
  {
    ...base,
    id: "looping-4-best-difference",
    prompt: fill,
    ...varying(
      [5, 2, 9, 4],
      (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
      (xs) => {
        const best = Math.max(0, ...xs.flatMap((x, i) => xs.slice(i + 1).map((y) => y - x)));
        return {
          explanation: {
            id: `Pasangan index diperiksa berurutan: (0,1), (0,2), (0,3), lalu (1,2), (1,3), (2,3). Jadi pada kunjungan ke-4, i sudah 1. best tidak diulang untuk tiap i, dan nilai akhirnya ${best}.`,
            en: `The index pairs are checked in order: (0,1), (0,2), (0,3), then (1,2), (1,3), (2,3). So on the 4th visit, i is already 1. best is not restarted for each i, and it ends at ${best}.`,
          },
          task: {
            type: "trace",
            code: `const xs = [${xs.join(", ")}];
let best = 0;
let seen = 0;
for (let i = 0; i < xs.length; i++) {
  for (let j = i + 1; j < xs.length; j++) {
    if (xs[j] - xs[i] > best) best = xs[j] - xs[i];
    seen++;
  }
}
console.log(best, seen);`,
            checkpoints: [2, 4, 6].map((visit) => ({ line: 7, visit, variables: ["i", "j", "best"] })),
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-4-condition-checks",
    prompt: { id: "Hitung berapa kali tiap kondisi diperiksa.", en: "Count how many times each condition is checked." },
    code: `for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 5; j++) {
    console.log(i, j);
  }
}`,
    choices: [
      {
        prompt: { id: "Kondisi j < 5", en: "The condition j < 5" },
        options: [
          { id: "15", en: "15" },
          { id: "16", en: "16" },
          { id: "18", en: "18" },
        ],
      },
      {
        prompt: { id: "Kondisi i < 3", en: "The condition i < 3" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "16", en: "16" },
        ],
      },
    ],
    explanation: {
      id: "Untuk setiap i, j < 5 benar 5 kali lalu salah sekali, jadi 6 kali per putaran luar dan 18 kali seluruhnya. i < 3 benar 3 kali lalu salah sekali, jadi 4 kali.",
      en: "For each i, j < 5 is true 5 times and then false once, so 6 checks per outer turn and 18 in total. i < 3 is true 3 times and then false once, so 4 checks.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "looping-4-counter-outside",
    prompt: { id: "Perhatikan di mana j dibuat. Apa yang dicetak?", en: "Look at where j is created. What is printed?" },
    code: `let count = 0;
let j = 0;
for (let i = 0; i < 3; i++) {
  while (j < 4) {
    count++;
    j++;
  }
}
console.log(count);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "12", en: "12" },
          { id: "4", en: "4" },
          { id: "7", en: "7" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "j dibuat sekali dan tidak pernah diisi 0 lagi. Setelah putaran luar pertama j bernilai 4, sehingga loop dalam tidak berjalan lagi. count tetap 4, bukan 12.",
      en: "j is created once and never set back to 0. After the first outer turn j is 4, so the inner loop does not run again. count stays 4, not 12.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "looping-4-has-pair",
    prompt: {
      id: "Lengkapi hasPair(xs, target) agar mengembalikan true jika ada dua elemen di posisi berbeda yang jumlahnya target, dan false jika tidak ada. Satu elemen tidak boleh dipakai dua kali. Array bisa kosong.",
      en: "Complete hasPair(xs, target) so it returns true if two elements at different positions add up to target, and false if not. One element may not be used twice. The array may be empty.",
    },
    starter: `function hasPair(xs: number[], target: number): boolean {

}`,
    solution: `function hasPair(xs: number[], target: number): boolean {
  for (let i = 0; i < xs.length; i++) {
    for (let j = i + 1; j < xs.length; j++) {
      if (xs[i] + xs[j] === target) return true;
    }
  }
  return false;
}`,
    explanation: {
      id: "j mulai dari i + 1, sehingga sebuah elemen tidak berpasangan dengan dirinya sendiri. return true keluar dari kedua loop sekaligus. return false baru boleh dijalankan setelah semua pasangan diperiksa.",
      en: "j starts at i + 1, so an element is not paired with itself. return true leaves both loops at once. return false may only run after every pair has been checked.",
    },
    task: {
      type: "code",
      tests: [
        { call: "hasPair([2, 7, 11], 9)", expected: "true" },
        { call: "hasPair([4, 1, 3], 8)", expected: "false" },
        { call: "hasPair([], 0)", expected: "false", hidden: true },
        { call: "hasPair([5, 5], 10)", expected: "true", hidden: true },
        { call: "hasPair([1, 8, 2, 6], 8)", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "looping-4-fix-factorials",
    prompt: {
      id: "sumFactorials(n) harus mengembalikan 1! + 2! + ... + n!, dengan i! = 1 × 2 × ... × i. n adalah bilangan bulat dari 0 sampai 8, dan hasil untuk 0 adalah 0. Cari dan perbaiki bugnya.",
      en: "sumFactorials(n) must return 1! + 2! + ... + n!, where i! = 1 × 2 × ... × i. n is a whole number from 0 to 8, and the result for 0 is 0. Find and fix the bug.",
    },
    starter: `function sumFactorials(n: number): number {
  let total = 0;
  let product = 1;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      product *= j;
    }
    total += product;
  }
  return total;
}`,
    solution: `function sumFactorials(n: number): number {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    let product = 1;
    for (let j = 1; j <= i; j++) {
      product *= j;
    }
    total += product;
  }
  return total;
}`,
    explanation: {
      id: "Setiap i! harus dihitung dari 1 lagi. Karena product dibuat di luar loop luar, hasil i sebelumnya terbawa. Pindahkan let product = 1 ke dalam loop luar.",
      en: "Every i! must be computed from 1 again. Because product is created outside the outer loop, the result of the previous i carries over. Move let product = 1 inside the outer loop.",
    },
    task: {
      type: "code",
      tests: [
        { call: "sumFactorials(3)", expected: "9" },
        { call: "sumFactorials(4)", expected: "33" },
        { call: "sumFactorials(0)", expected: "0", hidden: true },
        { call: "sumFactorials(1)", expected: "1", hidden: true },
        { call: "sumFactorials(6)", expected: "873", hidden: true },
      ],
    },
  },
];

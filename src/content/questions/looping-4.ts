import type { Question } from "../types";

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
];

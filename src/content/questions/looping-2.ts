import type { Question } from "../types";

const base = { version: 1, level: "looping-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const looping2: Question[] = [
  {
    ...base,
    id: "looping-2-countdown",
    prompt: predict,
    explanation: {
      id: "Saat n bernilai 1, angka 1 dicetak lalu n turun menjadi 0. Kondisi n > 0 kini salah, jadi loop selesai. Log terakhir mencetak nilai n setelah loop, yaitu 0, bukan angka terakhir yang dicetak di dalam loop.",
      en: "When n is 1, the loop prints 1 and n drops to 0. The condition n > 0 is now false, so the loop ends. The last log prints n after the loop, which is 0, not the last number printed inside it.",
    },
    task: {
      type: "output",
      code: `let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}
console.log("End", n);`,
    },
  },
  {
    ...base,
    id: "looping-2-do-while",
    prompt: predict,
    explanation: {
      id: "do-while menjalankan isinya dulu, baru memeriksa kondisi. k menjadi 10 dan dicetak, lalu 10 < 8 salah sehingga loop berhenti. Log di luar loop mencetak 10 sekali lagi.",
      en: "do-while runs its body first and checks the condition afterwards. k becomes 10 and is printed, then 10 < 8 is false and the loop stops. The log outside the loop prints 10 once more.",
    },
    task: {
      type: "output",
      code: `let k = 8;
do {
  k += 2;
  console.log(k);
} while (k < 8);
console.log(k);`,
    },
  },
  {
    ...base,
    id: "looping-2-break-sum",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Saat i menjadi 4, break menghentikan loop sebelum baris 6. Jadi 4 tidak pernah ditambahkan dan sum tetap 1 + 2 + 3 = 6. Perubahan i menjadi 4 tidak dibatalkan.",
      en: "When i becomes 4, break ends the loop before line 6. So 4 is never added and sum stays at 1 + 2 + 3 = 6. The change of i to 4 is not undone.",
    },
    task: {
      type: "trace",
      code: `let sum = 0;
let i = 0;
while (i < 6) {
  i++;
  if (i === 4) break;
  sum += i;
}`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["i", "sum"] },
        { line: 6, visit: 3, variables: ["i", "sum"] },
        { line: 5, visit: 4, variables: ["i", "sum"] },
      ],
    },
  },
  {
    ...base,
    id: "looping-2-stuck",
    prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
    code: `let i = 0;
while (i < 3) {
  if (i === 1) continue;
  console.log(i);
  i++;
}`,
    choices: [
      {
        prompt: { id: "Perilaku program", en: "Program behavior" },
        options: [
          { id: "Mencetak 0 dan 2, lalu selesai", en: "Prints 0 and 2, then ends" },
          { id: "Mencetak 0, lalu tidak pernah selesai", en: "Prints 0, then never ends" },
          { id: "Mencetak 0, 1, dan 2, lalu selesai", en: "Prints 0, 1 and 2, then ends" },
        ],
      },
    ],
    explanation: {
      id: "Saat i bernilai 1, continue kembali ke pemeriksaan kondisi dan melewati i++. Nilai i tetap 1 selamanya, jadi loop tidak pernah selesai. Pada for, i++ di bagian update tetap dijalankan setelah continue.",
      en: "When i is 1, continue jumps back to the condition and skips i++. i stays 1 forever, so the loop never ends. In a for loop, the i++ in the update part would still run after continue.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "looping-2-first-even",
    prompt: {
      id: "firstEven harus mengembalikan bilangan genap pertama, atau undefined jika tidak ada. Kode ini mengembalikan yang terakhir. Perbaiki.",
      en: "firstEven must return the first even number, or undefined when there is none. This code returns the last one. Fix it.",
    },
    starter: `function firstEven(xs: number[]): number | undefined {
  let found: number | undefined;
  for (const x of xs) {
    if (x % 2 === 0) found = x;
  }
  return found;
}`,
    solution: `function firstEven(xs: number[]): number | undefined {
  for (const x of xs) {
    if (x % 2 === 0) return x;
  }
  return undefined;
}`,
    explanation: {
      id: "Loop asli terus berjalan setelah menemukan bilangan genap, sehingga found tertimpa. Berhenti begitu ketemu, dengan return atau break.",
      en: "The original loop keeps going after it finds an even number, so found is overwritten. Stop as soon as one is found, with return or break.",
    },
    task: {
      type: "code",
      tests: [
        { call: "firstEven([1, 4, 6])", expected: "4" },
        { call: "firstEven([3, 5])", expected: "undefined" },
        { call: "firstEven([])", expected: "undefined", hidden: true },
        { call: "firstEven([0, 2])", expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "looping-2-count-digits",
    prompt: {
      id: "Tulis countDigits(n) yang mengembalikan banyaknya digit bilangan bulat n, dengan n ≥ 0. Gunakan loop, bukan konversi ke string.",
      en: "Write countDigits(n), which returns how many digits the whole number n has, with n ≥ 0. Use a loop, not a conversion to a string.",
    },
    starter: `function countDigits(n: number): number {

}`,
    solution: `function countDigits(n: number): number {
  let count = 0;
  do {
    count++;
    n = Math.trunc(n / 10);
  } while (n > 0);
  return count;
}`,
    explanation: {
      id: "Setiap pembagian dengan 10 membuang satu digit. do-while cocok karena angka 0 tetap memiliki satu digit, sehingga isinya perlu berjalan minimal sekali.",
      en: "Each division by 10 drops one digit. do-while fits because the number 0 still has one digit, so the body has to run at least once.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countDigits(7)", expected: "1" },
        { call: "countDigits(12345)", expected: "5" },
        { call: "countDigits(0)", expected: "1", hidden: true },
        { call: "countDigits(100)", expected: "3", hidden: true },
      ],
    },
  },
];

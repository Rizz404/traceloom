import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "looping-2-change-then-print",
    prompt: predict,
    ...varying(
      [1, 4, 12],
      (int) => [int(0, 4), int(3, 6), int(12, 20)],
      ([start, step, limit]) => {
        const last = start + Math.ceil((limit - start) / step) * step;
        return {
          explanation: {
            id: `n diubah dulu baru dicetak, jadi ${start} tidak pernah muncul dan angka pertama adalah ${start + step}. Angka ${last} sudah tidak kurang dari ${limit}, tetapi tetap dicetak karena kondisi baru diperiksa sesudahnya.`,
            en: `n is changed first and printed after, so ${start} never appears and the first number is ${start + step}. ${last} is no longer below ${limit}, but it is still printed because the condition is only checked afterwards.`,
          },
          task: {
            type: "output",
            code: `let n = ${start};
while (n < ${limit}) {
  n += ${step};
  console.log(n);
}
console.log("End", n);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-2-around-break",
    prompt: predict,
    ...varying(
      [5, 3],
      (int) => [int(0, 9), int(2, 4)],
      ([start, turns]) => {
        const stop = start + turns;
        return {
          explanation: {
            id: `Saat n bernilai ${stop}, log Before masih dijalankan karena ada di atas break. Log After ada di bawahnya, jadi After ${stop} tidak pernah dicetak.`,
            en: `When n is ${stop}, the Before log still runs because it is above the break. The After log is below it, so After ${stop} is never printed.`,
          },
          task: {
            type: "output",
            code: `let n = ${start};
while (true) {
  n++;
  console.log("Before", n);
  if (n === ${stop}) break;
  console.log("After", n);
}
console.log("End", n);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-2-halving",
    prompt: {
      id: "Math.trunc membuang angka di belakang koma. Tulis semua output program, satu baris per console.log().",
      en: "Math.trunc drops the digits after the decimal point. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [37],
      (int) => [int(20, 120)],
      ([start]) => {
        const values: number[] = [];
        for (let n = start; n > 1; ) values.push((n = Math.trunc(n / 2)));
        return {
          explanation: {
            id: `Setiap putaran membagi n dengan 2 lalu membuang sisanya: ${values.join(", ")}. Saat n menjadi 1, kondisi n > 1 salah. Jadi ada ${values.length} putaran.`,
            en: `Each turn halves n and drops the remainder: ${values.join(", ")}. When n becomes 1, the condition n > 1 is false. So there are ${values.length} turns.`,
          },
          task: {
            type: "output",
            code: `let n = ${start};
let steps = 0;
while (n > 1) {
  n = Math.trunc(n / 2);
  steps++;
  console.log(n);
}
console.log("Steps", steps);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-2-skip-even",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 7],
      (int) => [int(0, 9), int(5, 8)],
      ([start, limit]) => ({
        explanation: {
          id: `i dinaikkan sebelum continue, jadi loop tetap maju. Untuk i genap, total tidak berubah. Yang ditambahkan ke ${start} hanya angka ganjil sampai ${limit}.`,
          en: `i is raised before the continue, so the loop still moves on. For an even i, total does not change. Only the odd numbers up to ${limit} are added to ${start}.`,
        },
        task: {
          type: "trace",
          code: `let total = ${start};
let i = 0;
while (i < ${limit}) {
  i++;
  if (i % 2 === 0) continue;
  total += i;
}
console.log(total);`,
          checkpoints: [
            { line: 6, visit: 2, variables: ["i", "total"] },
            { line: 5, visit: 4, variables: ["i", "total"] },
            { line: 6, visit: 3, variables: ["i", "total"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "looping-2-moving-together",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 17],
      (int) => [int(0, 5), int(14, 24)],
      ([low, high]) => {
        const turns = Math.ceil((high - low) / 5);
        return {
          explanation: {
            id: `Kondisi membandingkan dua variabel yang sama-sama berubah. Jaraknya berkurang 5 setiap putaran, dari ${high - low}, sehingga loop berhenti setelah ${turns} putaran dengan low ${low + 3 * turns} dan high ${high - 2 * turns}.`,
            en: `The condition compares two variables that both change. The gap shrinks by 5 on every turn, starting at ${high - low}, so the loop stops after ${turns} turns with low at ${low + 3 * turns} and high at ${high - 2 * turns}.`,
          },
          task: {
            type: "trace",
            code: `let low = ${low};
let high = ${high};
while (low < high) {
  low += 3;
  high -= 2;
}
console.log(low, high);`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["low", "high"] },
              { line: 5, visit: 2, variables: ["low", "high"] },
              { line: 7, visit: 1, variables: ["low", "high"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "looping-2-jumps-over",
    prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
    code: `let n = 1;
while (n !== 10) {
  n += 2;
}
console.log("Done", n);`,
    choices: [
      {
        prompt: { id: "Perilaku program", en: "Program behavior" },
        options: [
          { id: "Mencetak Done 9", en: "Prints Done 9" },
          { id: "Mencetak Done 11", en: "Prints Done 11" },
          { id: "Tidak pernah selesai dan tidak mencetak apa pun", en: "Never ends and prints nothing" },
          { id: "Mencetak Done 10", en: "Prints Done 10" },
        ],
      },
    ],
    explanation: {
      id: "n hanya bernilai ganjil: 1, 3, 5, 7, 9, 11, dan seterusnya. Angka 10 terlewati, jadi n !== 10 selalu benar. Kondisi n < 10 akan menghentikan loop ini.",
      en: "n only takes odd values: 1, 3, 5, 7, 9, 11 and so on. 10 is jumped over, so n !== 10 is always true. The condition n < 10 would stop this loop.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "looping-2-continue-do-while",
    prompt: {
      id: "Di do ... while, continue melewati sisa isi lalu langsung memeriksa kondisi di bawah. Apa yang terjadi?",
      en: "In do ... while, continue skips the rest of the body and goes straight to the condition at the bottom. What happens?",
    },
    code: `let i = 0;
do {
  i++;
  if (i === 3) continue;
  console.log(i);
} while (i < 3);`,
    choices: [
      {
        prompt: { id: "Perilaku program", en: "Program behavior" },
        options: [
          { id: "Mencetak 1 dan 2, lalu selesai", en: "Prints 1 and 2, then ends" },
          { id: "Mencetak 1, 2, dan 3, lalu selesai", en: "Prints 1, 2 and 3, then ends" },
          { id: "Mencetak 1, 2, 4, 5, dan seterusnya tanpa henti", en: "Prints 1, 2, 4, 5 and so on forever" },
          { id: "Mencetak 1 dan 2, lalu tidak pernah selesai", en: "Prints 1 and 2, then never ends" },
        ],
      },
    ],
    explanation: {
      id: "Saat i bernilai 3, continue melewati log dan menuju kondisi. 3 < 3 salah, jadi loop selesai. continue tidak melompat ke awal isi tanpa memeriksa kondisi.",
      en: "When i is 3, continue skips the log and goes to the condition. 3 < 3 is false, so the loop ends. continue does not jump to the top of the body without checking the condition.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "looping-2-days-to-save",
    prompt: {
      id: "Kamu menabung 1 pada hari pertama, 2 pada hari kedua, 3 pada hari ketiga, dan seterusnya. Tulis daysToSave(goal) yang mengembalikan banyaknya hari sampai total tabungan minimal goal. goal adalah bilangan bulat ≥ 0. Untuk goal 0, kembalikan 0.",
      en: "You save 1 on the first day, 2 on the second day, 3 on the third day, and so on. Write daysToSave(goal), which returns how many days it takes until the total savings are at least goal. goal is a whole number ≥ 0. Return 0 for goal 0.",
    },
    starter: `function daysToSave(goal: number): number {

}`,
    solution: `function daysToSave(goal: number): number {
  let day = 0;
  let total = 0;
  while (total < goal) {
    day++;
    total += day;
  }
  return day;
}`,
    explanation: {
      id: "Banyaknya putaran belum diketahui, jadi while cocok. Ulangi selama total < goal. Karena kondisi diperiksa dulu, goal 0 langsung menghasilkan 0.",
      en: "The number of turns is not known in advance, so while fits. Repeat while total < goal. The condition is checked first, so a goal of 0 gives 0 at once.",
    },
    task: {
      type: "code",
      tests: [
        { call: "daysToSave(10)", expected: "4" },
        { call: "daysToSave(11)", expected: "5" },
        { call: "daysToSave(0)", expected: "0", hidden: true },
        { call: "daysToSave(1)", expected: "1", hidden: true },
        { call: "daysToSave(100)", expected: "14", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "looping-2-stop-at-zero",
    prompt: {
      id: "xs adalah array, yaitu daftar angka, dan for (const x of xs) membacanya satu per satu. sumBeforeZero harus menjumlahkan angka sampai bertemu 0 pertama. Angka setelah 0 itu tidak dihitung. Jika tidak ada 0, semua dijumlahkan. Array kosong menghasilkan 0. Perbaiki.",
      en: "xs is an array, which is a list of numbers, and for (const x of xs) reads them one by one. sumBeforeZero must add the numbers up to the first 0. Numbers after that 0 do not count. Without a 0, all are added. An empty array gives 0. Fix it.",
    },
    starter: `function sumBeforeZero(xs: number[]): number {
  let total = 0;
  for (const x of xs) {
    if (x === 0) continue;
    total += x;
  }
  return total;
}`,
    solution: `function sumBeforeZero(xs: number[]): number {
  let total = 0;
  for (const x of xs) {
    if (x === 0) break;
    total += x;
  }
  return total;
}`,
    explanation: {
      id: "continue hanya melewati angka 0 itu, lalu loop tetap membaca angka sesudahnya. break menghentikan loop, sehingga sisanya tidak pernah dibaca.",
      en: "continue only skips that 0, and the loop still reads the numbers after it. break stops the loop, so the rest is never read.",
    },
    task: {
      type: "code",
      tests: [
        { call: "sumBeforeZero([3, 4, 0, 5])", expected: "7" },
        { call: "sumBeforeZero([2, 5])", expected: "7" },
        { call: "sumBeforeZero([])", expected: "0", hidden: true },
        { call: "sumBeforeZero([0, 8])", expected: "0", hidden: true },
        { call: "sumBeforeZero([-2, 6, 0, 0, 1])", expected: "4", hidden: true },
      ],
    },
  },
];

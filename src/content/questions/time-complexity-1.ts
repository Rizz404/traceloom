import type { Growth } from "@/grading";
import type { Localized, Question } from "../types";
import { type Int, varying } from "../vary";

const base = { version: 1, level: "time-complexity-1" };
const growthOptions = [
  { id: "Konstan", en: "Constant" },
  { id: "Linear", en: "Linear" },
  { id: "Kuadratik", en: "Quadratic" },
];
const varied = <T>(first: T, pick: (int: Int) => T, make: (values: T) => Question): Question => ({
  ...make(first),
  ...varying(first, pick, make),
});

function count(
  id: string,
  n: number,
  formula: string,
  growth: Growth,
  body: string,
  explanation: Localized,
): Question {
  return {
    id: `time-complexity-1-${id}`,
    version: 1,
    level: "time-complexity-1",
    prompt: {
      id: `Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumusnya, dan bagaimana pertumbuhannya?`,
      en: `Count only the console.log() calls when work(n) is called once. How many are there for n = ${n}, what is the formula, and how does it grow?`,
    },
    explanation,
    task: {
      type: "complexity",
      code: `function work(n: number): void {\n${body}\n}`,
      call: "work(n)",
      n,
      formula,
      growth,
    },
  };
}

export const timeComplexity1: Question[] = [
  count(
    "two-logs",
    6,
    "2n+2",
    "linear",
    `  console.log("open");
  for (let i = 0; i < n; i++) {
    console.log("in", i);
    console.log("out", i);
  }
  console.log("close");`,
    {
      id: "Dua log di dalam loop berjalan n kali, jadi 2n. Log open dan close masing-masing sekali. Totalnya 2n + 2, dan tumbuh linear.",
      en: "The two logs inside the loop run n times, so 2n. The open and close logs run once each. The total is 2n + 2, which grows linearly.",
    },
  ),
  count(
    "fixed-inner",
    5,
    "4n",
    "linear",
    `  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 4; j++) {
      console.log(i, j);
    }
  }`,
    {
      id: "Loop dalam selalu berjalan 4 kali, berapa pun n. Jadi jumlahnya 4 × n. Dua loop bersarang tidak otomatis kuadratik.",
      en: "The inner loop always runs 4 times, whatever n is. So the count is 4 × n. Two nested loops are not automatically quadratic.",
    },
  ),
  count(
    "row-and-cells",
    4,
    "n²+n",
    "quadratic",
    `  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      console.log(row, col);
    }
    console.log("end of row", row);
  }`,
    {
      id: "Log di loop dalam berjalan n × n kali. Log akhir baris berjalan sekali per putaran luar, jadi n kali. Totalnya n² + n, dan suku n² menentukan pertumbuhannya.",
      en: "The log in the inner loop runs n × n times. The end of row log runs once per outer turn, so n times. The total is n² + n, and the n² term decides how it grows.",
    },
  ),
  count(
    "constant",
    9,
    "3",
    "constant",
    `  for (let i = 0; i < 3; i++) {
    console.log(n);
  }`,
    {
      id: "Batas loop adalah 3, bukan n. Nilai n hanya ikut dicetak, jadi jumlah pemanggilannya selalu 3.",
      en: "The loop limit is 3, not n. The value of n is only printed, so the number of calls is always 3.",
    },
  ),
  count(
    "two-loops",
    7,
    "2n+1",
    "linear",
    `  for (let i = 0; i < n; i++) console.log("first", i);
  for (let j = 0; j < n; j++) console.log("second", j);
  console.log("done");`,
    {
      id: "Kedua loop berjalan berurutan, bukan bersarang, jadi jumlahnya dijumlahkan: n + n. Ditambah satu log terakhir menjadi 2n + 1.",
      en: "The two loops run one after the other, not nested, so their counts add up: n + n. The last log makes it 2n + 1.",
    },
  ),
  count(
    "grid-and-end",
    3,
    "n²+1",
    "quadratic",
    `  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      console.log(i + j);
    }
  }
  console.log("done");`,
    {
      id: "Loop bersarang mencetak n × n kali. Log done berada di luar kedua loop, jadi hanya berjalan sekali. Totalnya n² + 1.",
      en: "The nested loops print n × n times. The done log is outside both loops, so it runs only once. The total is n² + 1.",
    },
  ),
  {
    ...count("helper-lines", 6, "2n+1", "linear", "", {
      id: "Setiap pemanggilan show mencetak 2 baris, dan show dipanggil n kali, jadi 2n. Ditambah log list menjadi 2n + 1, yaitu 13 untuk n = 6. Kesalahan umum adalah menghitung satu pemanggilan show sebagai satu log.",
      en: "Every call of show prints 2 lines, and show is called n times, so 2n. With the list log it is 2n + 1, which is 13 for n = 6. A common mistake is to count one call of show as one log.",
    }),
    task: {
      type: "complexity",
      code: `function show(item: number): void {
  console.log("item", item);
  console.log("----");
}
function work(n: number): void {
  console.log("list");
  for (let i = 0; i < n; i++) {
    show(i);
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "2n+1",
      growth: "linear",
    },
  },
  count(
    "first-turn",
    9,
    "n+1",
    "linear",
    `  for (let i = 0; i < n; i++) {
    if (i === 0) {
      console.log("first");
    }
    console.log(i);
  }`,
    {
      id: "Log i berjalan n kali. Log first ada di dalam loop, tetapi kondisinya hanya benar saat i = 0, jadi hanya sekali. Totalnya n + 1, yaitu 10 untuk n = 9, bukan 2n.",
      en: "The i log runs n times. The first log is inside the loop, but its condition is true only when i = 0, so it runs once. The total is n + 1, which is 10 for n = 9, not 2n.",
    },
  ),
  varied(
    [3, 2],
    (int) => [int(2, 6), int(1, 5)],
    ([each, tail]) =>
      count(
        "inclusive",
        5,
        `${each}(n+1)+${tail}`,
        "linear",
        `  for (let i = 0; i <= n; i++) {
    for (let j = 0; j < ${each}; j++) {
      console.log(i, j);
    }
  }
  for (let k = 0; k < ${tail}; k++) {
    console.log("end", k);
  }`,
        {
          id: `Karena kondisinya i <= n dan i mulai dari 0, loop luar berjalan n + 1 kali, bukan n. Tiap putaran mencetak ${each} baris. Banyaknya baris dari loop terakhir selalu ${tail}. Untuk n = 5 hasilnya ${each} × 6 + ${tail} = ${each * 6 + tail}.`,
          en: `Because the condition is i <= n and i starts at 0, the outer loop runs n + 1 times, not n. Each turn prints ${each} lines. The number of lines from the last loop is always ${tail}. For n = 5 that is ${each} × 6 + ${tail} = ${each * 6 + tail}.`,
        },
      ),
  ),
  {
    ...base,
    id: "time-complexity-1-double-input",
    prompt: {
      id: "linear(n) dan square(n) memberi banyaknya pemanggilan console.log() dari dua program untuk input n. Tulis semua output program ini, satu baris per console.log().",
      en: "linear(n) and square(n) give the number of console.log() calls of two programs for the input n. Write everything this program prints, one line per console.log().",
    },
    ...varying(
      [10, 5],
      (int) => [int(10, 40), int(1, 9)],
      ([n, extra]) => ({
        explanation: {
          id: `Saat input menjadi dua kali lipat, dari ${n} ke ${2 * n}, hitungan linear naik dari ${3 * n + extra} ke ${6 * n + extra}, kira-kira dua kali. Hitungan kuadratik naik dari ${n * n} ke ${4 * n * n}, yaitu empat kali.`,
          en: `When the input doubles, from ${n} to ${2 * n}, the linear count goes from ${3 * n + extra} to ${6 * n + extra}, about twice as much. The quadratic count goes from ${n * n} to ${4 * n * n}, which is four times as much.`,
        },
        task: {
          type: "output",
          code: `function linear(n: number): number {
  return 3 * n + ${extra};
}
function square(n: number): number {
  return n * n;
}
console.log(linear(${n}), linear(${2 * n}));
console.log(square(${n}), square(${2 * n}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "time-complexity-1-empty-input",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [2, 5],
      (int) => [int(2, 4), int(3, 15)],
      ([n, step]) => ({
        explanation: {
          id: `work(0) tidak masuk ke loop, tetapi log open dan close di luar loop tetap berjalan. Jadi n = 0 masih mencetak 2 baris. work(${n}) mencetak ${n + 2} baris.`,
          en: `work(0) never enters the loop, but the open and close logs outside it still run. So n = 0 still prints 2 lines. work(${n}) prints ${n + 2} lines.`,
        },
        task: {
          type: "output",
          code: `function work(n: number): void {
  console.log("open", n);
  for (let i = 1; i <= n; i++) {
    console.log(i * ${step});
  }
  console.log("close");
}
work(0);
work(${n});`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "time-complexity-1-row-counter",
    prompt: {
      id: "count mencatat banyaknya log yang akan dicetak sebuah grid. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "count records how many logs a grid would print. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [4, 2],
      (int) => [int(3, 10), int(1, 4)],
      ([n, start]) => ({
        explanation: {
          id: `count mulai dari ${start}. Setiap baris grid menambah ${n} dari loop dalam dan 1 dari baris 7 program, jadi ${n + 1} per putaran luar. Kesalahan umum adalah lupa bahwa baris setelah loop dalam ikut berjalan di setiap putaran luar.`,
          en: `count starts at ${start}. Every row adds ${n} from the inner loop and 1 from line 7 of the program, so ${n + 1} per outer turn. A common mistake is to forget that the line after the inner loop also runs on every outer turn.`,
        },
        task: {
          type: "trace",
          code: `const n = ${n};
let count = ${start};
for (let row = 0; row < n; row++) {
  for (let col = 0; col < n; col++) {
    count++;
  }
  count++;
}
console.log(count);`,
          checkpoints: [
            { line: 7, visit: 1, variables: ["row", "count"] },
            { line: 7, visit: 2, variables: ["row", "count"] },
            { line: 7, visit: 3, variables: ["row", "count"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "time-complexity-1-hidden-growth",
    prompt: {
      id: "Hitung hanya pemanggilan console.log(). Bagaimana jumlahnya tumbuh saat n membesar?",
      en: "Count only the console.log() calls. How does the number grow as n gets bigger?",
    },
    code: `function fixed(n: number): void {
  for (let i = 0; i < 1000; i++) {
    console.log(i);
  }
}
function line(n: number): void {
  for (let j = 0; j < n; j++) {
    console.log(j);
  }
}
function repeat(n: number): void {
  for (let i = 0; i < n; i++) {
    line(n);
  }
}`,
    choices: [
      { prompt: { id: "fixed(n)", en: "fixed(n)" }, options: [growthOptions[1], growthOptions[0], growthOptions[2]] },
      { prompt: { id: "repeat(n)", en: "repeat(n)" }, options: growthOptions },
    ],
    explanation: {
      id: "Banyaknya baris dari fixed selalu 1000, berapa pun n, jadi konstan walaupun angkanya besar. repeat hanya punya satu loop, tetapi setiap putarannya memanggil line yang punya loop sampai n. Jadi n × n, kuadratik.",
      en: "The number of lines from fixed is always 1000, whatever n is, so it is constant even though the number is large. repeat has only one loop, but every turn calls line, which has a loop up to n. So n × n, quadratic.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "time-complexity-1-total-lines",
    prompt: {
      id: "Sebuah program mencetak satu judul. Lalu untuk setiap baris tabel ia mencetak satu nomor baris dan satu log per kolom. Di akhir ia mencetak satu baris penutup. Tulis totalLines(rows, cols) yang mengembalikan banyaknya log. rows dan cols boleh 0.",
      en: "A program prints one title. Then for every row of a table it prints one row number and one log per column. At the end it prints one closing line. Write totalLines(rows, cols), which returns the number of logs. rows and cols may be 0.",
    },
    starter: `function totalLines(rows: number, cols: number): number {

}`,
    solution: `function totalLines(rows: number, cols: number): number {
  return rows * (cols + 1) + 2;
}`,
    explanation: {
      id: "Judul dan penutup masing-masing sekali, jadi 2. Setiap baris tabel memberi 1 + cols log. Totalnya rows * (cols + 1) + 2. Kalau cols = 0, nomor baris tetap dicetak.",
      en: "The title and the closing line run once each, so 2. Every table row gives 1 + cols logs. The total is rows * (cols + 1) + 2. When cols = 0, the row numbers are still printed.",
    },
    task: {
      type: "code",
      tests: [
        { call: "totalLines(3, 4)", expected: "17" },
        { call: "totalLines(1, 1)", expected: "4" },
        { call: "totalLines(0, 5)", expected: "2", hidden: true },
        { call: "totalLines(4, 0)", expected: "6", hidden: true },
        { call: "totalLines(10, 10)", expected: "112", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "time-complexity-1-fix-sequence",
    prompt: {
      id: "Sebuah program punya loop pertama yang mencetak 1 baris per putaran, sebanyak n putaran. Setelah loop itu selesai, loop kedua mencetak 2 baris per putaran, juga n putaran. Terakhir ada 1 baris. countLines(n) harus mengembalikan banyaknya baris, tetapi kode ini salah. Perbaiki. n boleh 0.",
      en: "A program has a first loop that prints 1 line per turn, for n turns. After that loop has finished, a second loop prints 2 lines per turn, also for n turns. Last there is 1 line. countLines(n) must return the number of lines, but this code is wrong. Fix it. n may be 0.",
    },
    starter: `function countLines(n: number): number {
  let count = 0;
  for (let i = 0; i < n; i++) {
    count++;
    for (let j = 0; j < n; j++) {
      count += 2;
    }
  }
  return count + 1;
}`,
    solution: `function countLines(n: number): number {
  let count = 0;
  for (let i = 0; i < n; i++) {
    count++;
  }
  for (let j = 0; j < n; j++) {
    count += 2;
  }
  return count + 1;
}`,
    explanation: {
      id: "Loop kedua berada di dalam loop pertama, sehingga ia berjalan lagi di setiap putaran. Loop yang berurutan dijumlahkan: n + 2n + 1 = 3n + 1.",
      en: "The second loop sits inside the first one, so it runs again on every turn. Loops in sequence are added: n + 2n + 1 = 3n + 1.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countLines(3)", expected: "10" },
        { call: "countLines(5)", expected: "16" },
        { call: "countLines(0)", expected: "1", hidden: true },
        { call: "countLines(1)", expected: "4", hidden: true },
        { call: "countLines(10)", expected: "31", hidden: true },
      ],
    },
  },
];

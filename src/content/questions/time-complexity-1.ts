import type { Growth } from "@/grading";
import type { Localized, Question } from "../types";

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
];

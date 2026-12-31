import type { Growth } from "@/grading";
import type { Localized, Question } from "../types";
import { type Int, varying } from "../vary";

const base = { version: 1, level: "time-complexity-2" };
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
    ...base,
    id: `time-complexity-2-${id}`,
    prompt: {
      id: `Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumusnya, dan bagaimana pertumbuhannya? log berarti log basis 2, dan floor() membulatkan ke bawah.`,
      en: `Count only the console.log() calls when work(n) is called once. How many are there for n = ${n}, what is the formula, and how does it grow? log means base 2 log, and floor() rounds down.`,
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

export const timeComplexity2: Question[] = [
  count(
    "triangle",
    6,
    "n(n+1)/2",
    "quadratic",
    `  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      console.log(i, j);
    }
  }`,
    {
      id: "Loop dalam berjalan i kali, jadi totalnya 1 + 2 + ... + n = n(n+1)/2. Untuk n = 6 hasilnya 21, bukan 36. Jumlahnya kira-kira setengah dari n², tetapi pertumbuhannya tetap kuadratik.",
      en: "The inner loop runs i times, so the total is 1 + 2 + ... + n = n(n+1)/2. For n = 6 that is 21, not 36. The count is about half of n², but the growth is still quadratic.",
    },
  ),
  {
    ...base,
    id: "time-complexity-2-doubling",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "i tidak naik satu per satu, tetapi menjadi 1, 2, 4, 8, 16. Saat i menjadi 32, kondisi i <= 20 salah. Jadi loop hanya berjalan 5 kali, bukan 20 kali.",
      en: "i does not go up by one, it goes 1, 2, 4, 8, 16. When i becomes 32, the condition i <= 20 is false. So the loop runs only 5 times, not 20.",
    },
    task: {
      type: "trace",
      code: `let steps = 0;
for (let i = 1; i <= 20; i *= 2) {
  steps++;
}
console.log(steps);`,
      checkpoints: [
        { line: 3, visit: 2, variables: ["i", "steps"] },
        { line: 3, visit: 4, variables: ["i", "steps"] },
        { line: 3, visit: 5, variables: ["i", "steps"] },
      ],
    },
  },
  count(
    "halving",
    20,
    "floor(log n)+1",
    "logarithmic",
    `  let x = n;
  while (x >= 1) {
    console.log(x);
    x = Math.floor(x / 2);
  }`,
    {
      id: "Untuk n = 20, x bernilai 20, 10, 5, 2, 1, jadi ada 5 log. Rumusnya floor(log n) + 1. Tambahan 1 muncul karena putaran saat x bernilai 1 juga mencetak.",
      en: "For n = 20, x is 20, 10, 5, 2, 1, so there are 5 logs. The formula is floor(log n) + 1. The extra 1 is there because the turn where x is 1 also prints.",
    },
  ),
  {
    ...base,
    id: "time-complexity-2-step-three",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali.",
      en: "Count only the console.log() calls when work(n) is called once.",
    },
    code: `function work(n: number): void {
  for (let i = 0; i < n; i += 3) {
    console.log(i);
  }
}`,
    choices: [
      {
        prompt: { id: "Jumlah log untuk n = 10", en: "Number of logs for n = 10" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "10", en: "10" },
        ],
      },
      {
        prompt: { id: "Pertumbuhan saat n membesar", en: "Growth as n gets bigger" },
        options: [
          { id: "Konstan", en: "Constant" },
          { id: "Logaritmik", en: "Logarithmic" },
          { id: "Linear", en: "Linear" },
        ],
      },
    ],
    explanation: {
      id: "i bernilai 0, 3, 6, 9, jadi ada 4 log. Langkah 3 hanya membagi jumlahnya kira-kira dengan 3, sehingga tetap linear. Pertumbuhan logaritmik muncul jika i dikali atau dibagi, bukan ditambah.",
      en: "i is 0, 3, 6, 9, so there are 4 logs. A step of 3 only divides the count by about 3, so it stays linear. Logarithmic growth appears when i is multiplied or divided, not added to.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  count(
    "n-log-n",
    8,
    "n*floor(log n)",
    "linearithmic",
    `  for (let i = 0; i < n; i++) {
    for (let j = n; j > 1; j = Math.floor(j / 2)) {
      console.log(i, j);
    }
  }`,
    {
      id: "Loop dalam membagi j sampai tidak lagi lebih besar dari 1, yaitu floor(log n) kali. Untuk n = 8 itu 3 kali. Loop luar mengulangnya n kali, jadi n × floor(log n) = 24.",
      en: "The inner loop halves j until it is no longer greater than 1, which is floor(log n) times. For n = 8 that is 3 times. The outer loop repeats it n times, so n × floor(log n) = 24.",
    },
  ),
  {
    ...base,
    id: "time-complexity-2-count-halvings",
    prompt: {
      id: "Tulis halvings(n) untuk bilangan bulat n ≥ 1. Selama n lebih besar dari 1, bagi n dengan 2 lalu bulatkan ke bawah. Kembalikan berapa kali pembagian dilakukan.",
      en: "Write halvings(n) for a whole number n ≥ 1. While n is greater than 1, divide n by 2 and round down. Return how many divisions were done.",
    },
    starter: `function halvings(n: number): number {

}`,
    solution: `function halvings(n: number): number {
  let count = 0;
  while (n > 1) {
    n = Math.floor(n / 2);
    count++;
  }
  return count;
}`,
    explanation: {
      id: "Setiap putaran membagi n menjadi setengah, jadi hasilnya floor(log n). Kesalahan yang sering terjadi adalah memakai n >= 1, yang menambah satu pembagian. Tanpa Math.floor, angka seperti 3 juga memberi hasil yang salah.",
      en: "Each turn cuts n in half, so the result is floor(log n). A common mistake is to use n >= 1, which adds one division. Without Math.floor, a number such as 3 also gives a wrong result.",
    },
    task: {
      type: "code",
      tests: [
        { call: "halvings(8)", expected: "3" },
        { call: "halvings(10)", expected: "3" },
        { call: "halvings(1)", expected: "0", hidden: true },
        { call: "halvings(3)", expected: "1", hidden: true },
        { call: "halvings(1024)", expected: "10", hidden: true },
      ],
    },
  },
  count(
    "pairs",
    7,
    "n(n-1)/2",
    "quadratic",
    `  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      console.log(i, j);
    }
  }`,
    {
      id: "Loop dalam mulai dari i + 1, jadi berjalan n - 1 kali, lalu n - 2 kali, sampai 0 kali. Totalnya n(n-1)/2, yaitu 21 untuk n = 7. Baris terakhir tidak mencetak apa pun.",
      en: "The inner loop starts at i + 1, so it runs n - 1 times, then n - 2 times, down to 0 times. The total is n(n-1)/2, which is 21 for n = 7. The last row prints nothing.",
    },
  ),
  count(
    "doubling-outer",
    10,
    "n*(floor(log n)+1)",
    "linearithmic",
    `  for (let i = 1; i <= n; i *= 2) {
    for (let j = 0; j < n; j++) {
      console.log(i, j);
    }
  }`,
    {
      id: "Loop luar menggandakan i, jadi berjalan floor(log n) + 1 kali: untuk n = 10, i bernilai 1, 2, 4, 8. Loop dalam selalu n kali. Hasilnya 4 x 10 = 40.",
      en: "The outer loop doubles i, so it runs floor(log n) + 1 times: for n = 10, i is 1, 2, 4, 8. The inner loop always runs n times. That gives 4 x 10 = 40.",
    },
  ),
  varied(
    [2, 3],
    (int) => [int(1, 5), int(2, 6)],
    ([each, per]) =>
      count(
        "add-parts",
        20,
        `${each}n+${per}floor(log n)`,
        "linear",
        `  for (let i = 0; i < n; i++) {
    for (let k = 0; k < ${each}; k++) {
      console.log("scan", i);
    }
  }
  for (let x = n; x > 1; x = Math.floor(x / 2)) {
    for (let k = 0; k < ${per}; k++) {
      console.log("half", x);
    }
  }`,
        {
          id: `Kedua bagian berurutan, jadi dijumlahkan, bukan dikalikan. Bagian pertama mencetak ${each} baris sebanyak n kali. Loop yang membagi dua berjalan 4 kali untuk n = 20 (20, 10, 5, 2) dan mencetak ${per} baris tiap kali. Totalnya ${each * 20 + per * 4}. Bagian linear yang menentukan pertumbuhannya.`,
          en: `The two parts run one after the other, so they are added, not multiplied. The first part prints ${each} per turn for n turns. The halving loop runs 4 times for n = 20 (20, 10, 5, 2) and prints ${per} lines each time. The total is ${each * 20 + per * 4}. The linear part decides the growth.`,
        },
      ),
  ),
  {
    ...base,
    id: "time-complexity-2-round-up",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [3, 4],
      (int) => [int(3, 6), int(3, 9)],
      ([step, q]) => ({
        explanation: {
          id: `Untuk n = ${step * q}, i berhenti tepat sebelum n, jadi ${q} putaran. Satu angka lebih besar, n = ${step * q + 1}, sudah butuh satu putaran lagi: ${q + 1}. Untuk n = ${step * q + step} tetap ${q + 1}. Hasil bagi n dengan ${step} dibulatkan ke atas.`,
          en: `For n = ${step * q}, i stops right before n, so there are ${q} turns. One more, n = ${step * q + 1}, already needs another turn: ${q + 1}. For n = ${step * q + step} it is still ${q + 1}. It is n divided by ${step}, rounded up.`,
        },
        task: {
          type: "output",
          code: `function turns(n: number): number {
  let count = 0;
  for (let i = 0; i < n; i += ${step}) {
    count++;
  }
  return count;
}
console.log(turns(${step * q}));
console.log(turns(${step * q + 1}));
console.log(turns(${step * q + step}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "time-complexity-2-thirds",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [100],
      (int) => [int(40, 200)],
      ([start]) => {
        const values: number[] = [];
        for (let x = start; x > 0; x = Math.floor(x / 3)) values.push(x);
        return {
          explanation: {
            id: `Setiap putaran membagi x dengan 3 dan membulatkan ke bawah: ${values.join(", ")}, lalu 0 yang menghentikan loop. Hanya ${values.length} putaran. Membagi dengan angka tetap, bukan hanya 2, tetap logaritmik.`,
            en: `Every turn divides x by 3 and rounds down: ${values.join(", ")}, then 0, which stops the loop. Only ${values.length} turns. Dividing by any fixed number, not only 2, is still logarithmic.`,
          },
          task: {
            type: "output",
            code: `let x = ${start};
while (x > 0) {
  console.log(x);
  x = Math.floor(x / 3);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "time-complexity-2-shrinking",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [8],
      (int) => [int(6, 30)],
      ([a]) => ({
        explanation: {
          id: `Loop dalam berjalan i kali, dan i mengecil: ${a}, ${a - 1}, ${a - 2}. Jadi total bertambah makin sedikit: ${a}, ${2 * a - 1}, ${3 * a - 3}. Kesalahan umum adalah menambah ${a} di setiap putaran.`,
          en: `The inner loop runs i times, and i shrinks: ${a}, ${a - 1}, ${a - 2}. So total grows by less each time: ${a}, ${2 * a - 1}, ${3 * a - 3}. A common mistake is to add ${a} on every turn.`,
        },
        task: {
          type: "trace",
          code: `let total = 0;
let rows = 0;
for (let i = ${a}; i > 0; i--) {
  for (let j = 0; j < i; j++) {
    total++;
  }
  rows++;
}
console.log(rows, total);`,
          checkpoints: [
            { line: 7, visit: 1, variables: ["i", "total"] },
            { line: 7, visit: 2, variables: ["i", "total"] },
            { line: 7, visit: 3, variables: ["i", "total"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "time-complexity-2-halving-rows",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali.",
      en: "Count only the console.log() calls when work(n) is called once.",
    },
    code: `function work(n: number): void {
  for (let i = n; i > 0; i = Math.floor(i / 2)) {
    for (let j = 0; j < i; j++) {
      console.log(i, j);
    }
  }
}`,
    choices: [
      {
        prompt: { id: "Jumlah log untuk n = 8", en: "Number of logs for n = 8" },
        options: [
          { id: "32", en: "32" },
          { id: "15", en: "15" },
          { id: "36", en: "36" },
        ],
      },
      {
        prompt: { id: "Pertumbuhan saat n membesar", en: "Growth as n gets bigger" },
        options: [
          { id: "n log n", en: "n log n" },
          { id: "Kuadratik", en: "Quadratic" },
          { id: "Linear", en: "Linear" },
        ],
      },
    ],
    explanation: {
      id: "Baris-barisnya berisi 8, 4, 2, 1 log, jumlahnya 15. Untuk n apa pun, n + n/2 + n/4 + ... selalu kurang dari 2n, jadi linear. Mengalikan n dengan banyaknya putaran luar salah, karena loop dalam ikut mengecil.",
      en: "The rows hold 8, 4, 2, 1 logs, 15 in total. For any n, n + n/2 + n/4 + ... stays below 2n, so it is linear. Multiplying n by the number of outer turns is wrong, because the inner loop shrinks too.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "time-complexity-2-stair-lines",
    prompt: {
      id: "Sebuah program mencetak tangga kursi. Baris ke-i, untuk i dari 1 sampai n, punya i kursi dan mencetak satu log per kursi. Setelah kursinya, setiap baris mencetak satu log pemisah. Tulis stairLines(n) yang mengembalikan banyaknya log, untuk bilangan bulat n dari 0 sampai 1000. Untuk n = 0 hasilnya 0.",
      en: "A program prints a staircase of chairs. Row i, for i from 1 to n, has i chairs and prints one log per chair. After its chairs, every row prints one separator log. Write stairLines(n), which returns the number of logs, for a whole number n from 0 to 1000. For n = 0 the result is 0.",
    },
    starter: `function stairLines(n: number): number {

}`,
    solution: `function stairLines(n: number): number {
  return (n * (n + 1)) / 2 + n;
}`,
    explanation: {
      id: "Kursi memberi 1 + 2 + ... + n = n(n+1)/2 log, bukan n × n, karena baris ke-i hanya punya i kursi. Log pemisah berjalan sekali per baris, jadi n lagi. Untuk n = 4 hasilnya 10 + 4 = 14. Loop yang menjumlahkan baris demi baris juga benar.",
      en: "The chairs give 1 + 2 + ... + n = n(n+1)/2 logs, not n × n, because row i has only i chairs. The separator log runs once per row, so n more. For n = 4 that is 10 + 4 = 14. A loop that adds row by row is also correct.",
    },
    task: {
      type: "code",
      tests: [
        { call: "stairLines(4)", expected: "14" },
        { call: "stairLines(1)", expected: "2" },
        { call: "stairLines(0)", expected: "0", hidden: true },
        { call: "stairLines(7)", expected: "35", hidden: true },
        { call: "stairLines(1000)", expected: "501500", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "time-complexity-2-fix-powers",
    prompt: {
      id: "powersUpTo(n) harus mengembalikan banyaknya angka 1, 2, 4, 8, ... yang tidak lebih besar dari n. Untuk n = 0 hasilnya 0. Kode ini salah untuk sebagian n. Perbaiki.",
      en: "powersUpTo(n) must return how many of the numbers 1, 2, 4, 8, ... are not larger than n. For n = 0 the result is 0. This code is wrong for some n. Fix it.",
    },
    starter: `function powersUpTo(n: number): number {
  let count = 0;
  for (let i = 1; i < n; i *= 2) {
    count++;
  }
  return count;
}`,
    solution: `function powersUpTo(n: number): number {
  let count = 0;
  for (let i = 1; i <= n; i *= 2) {
    count++;
  }
  return count;
}`,
    explanation: {
      id: "Dengan i < n, angka yang tepat sama dengan n terlewat, misalnya 8 saat n = 8. Kondisinya harus i <= n. Untuk n ≥ 1 loop itu berjalan floor(log n) + 1 kali.",
      en: "With i < n, a number equal to n is missed, such as 8 when n = 8. The condition must be i <= n. For n ≥ 1 that loop runs floor(log n) + 1 times.",
    },
    task: {
      type: "code",
      tests: [
        { call: "powersUpTo(8)", expected: "4" },
        { call: "powersUpTo(10)", expected: "4" },
        { call: "powersUpTo(1)", expected: "1", hidden: true },
        { call: "powersUpTo(0)", expected: "0", hidden: true },
        { call: "powersUpTo(1024)", expected: "11", hidden: true },
      ],
    },
  },
];

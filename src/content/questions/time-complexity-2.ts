import type { Growth } from "@/grading";
import type { Localized, Question } from "../types";

const base = { version: 1, level: "time-complexity-2" };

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
];

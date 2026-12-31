import type { Growth } from "@/grading";
import type { Localized, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "big-o-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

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
    id: `big-o-1-${id}`,
    prompt: {
      id: `Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumus tepatnya, dan bagaimana pertumbuhannya?`,
      en: `Count only the console.log() calls when work(n) is called once. How many are there for n = ${n}, what is the exact formula, and how does it grow?`,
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

export const bigO1: Question[] = [
  {
    ...base,
    id: "big-o-1-simplify",
    prompt: {
      id: "Sebuah program melakukan tepat 5n² + 300n + 20 langkah. Apa Big O yang paling ketat?",
      en: "A program does exactly 5n² + 300n + 20 steps. What is the tightest Big O?",
    },
    choices: [
      {
        prompt: { id: "Big O", en: "Big O" },
        options: [
          { id: "O(n)", en: "O(n)" },
          { id: "O(300n)", en: "O(300n)" },
          { id: "O(n²)", en: "O(n²)" },
          { id: "O(5n² + 300n)", en: "O(5n² + 300n)" },
        ],
      },
    ],
    explanation: {
      id: "Suku n² tumbuh paling cepat, jadi 300n dan 20 dibuang, lalu konstanta 5 juga dibuang. Angka 300 memang besar, tetapi begitu n cukup besar, 5n² jauh melampaui 300n.",
      en: "The n² term grows fastest, so 300n and 20 are dropped, and then the factor 5 is dropped too. 300 is a large number, but once n is big enough, 5n² is far beyond 300n.",
    },
    task: { type: "choice", answers: [2] },
  },
  count(
    "three-per-item",
    10,
    "3n+4",
    "linear",
    `  console.log("start");
  for (let i = 0; i < n; i++) {
    console.log("read", i);
    console.log("check", i);
    console.log("save", i);
  }
  console.log("sum");
  console.log("report");
  console.log("end");`,
    {
      id: "Tiga log di dalam loop berjalan n kali, lalu ada empat log di luar. Rumus tepatnya 3n + 4. Untuk Big O, konstanta 3 dan 4 dibuang, sehingga menjadi O(n).",
      en: "The three logs inside the loop run n times, and there are four logs outside it. The exact formula is 3n + 4. For Big O the constants 3 and 4 are dropped, which gives O(n).",
    },
  ),
  count(
    "halving",
    16,
    "floor(log n)+1",
    "logarithmic",
    `  for (let left = n; left > 0; left = Math.floor(left / 2)) {
    console.log(left);
  }`,
    {
      id: "Untuk n = 16, yang dicetak adalah 16, 8, 4, 2, 1, jadi 5 log. Setiap putaran membagi dua, sehingga jumlahnya floor(log n) + 1 dan tumbuh O(log n). Jangan lupa putaran saat left bernilai 1.",
      en: "For n = 16 it prints 16, 8, 4, 2, 1, so 5 logs. Each turn halves the value, so the count is floor(log n) + 1 and grows as O(log n). Do not forget the turn where left is 1.",
    },
  ),
  {
    ...base,
    id: "big-o-1-crossover",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Untuk n = 10, 100n lebih besar daripada n². Keduanya sama di n = 100, lalu n² jauh lebih besar di n = 1000. Itu sebabnya konstanta boleh dibuang untuk n besar, walaupun pada input kecil konstanta tetap berpengaruh.",
      en: "For n = 10, 100n is larger than n². They are equal at n = 100, and n² is far larger at n = 1000. That is why constants can be dropped for large n, although they still matter on small inputs.",
    },
    task: {
      type: "output",
      code: `for (let n = 10; n <= 1000; n *= 10) {
  console.log(100 * n, n * n);
}`,
    },
  },
  {
    ...base,
    id: "big-o-1-upper-bound",
    prompt: {
      id: "Sebuah program melakukan tepat 2n + 1 langkah. Pernyataan mana yang benar?",
      en: "A program does exactly 2n + 1 steps. Which statement is true?",
    },
    choices: [
      {
        prompt: { id: "Pernyataan", en: "Statement" },
        options: [
          {
            id: "O(n²) salah, karena program ini tidak punya loop bersarang",
            en: "O(n²) is false, because the program has no nested loop",
          },
          {
            id: "O(n²) benar sebagai batas atas, tetapi O(n) lebih ketat dan lebih berguna",
            en: "O(n²) is true as an upper bound, but O(n) is tighter and more useful",
          },
          { id: "O(1) benar, karena 1 adalah konstanta", en: "O(1) is true, because 1 is a constant" },
          {
            id: "Hanya O(2n + 1) yang boleh ditulis",
            en: "Only O(2n + 1) may be written",
          },
        ],
      },
    ],
    explanation: {
      id: "Big O adalah batas atas, jadi sesuatu yang tumbuh tidak lebih cepat dari n juga tidak lebih cepat dari n². Kita tetap menyebut batas yang paling ketat karena informasinya paling banyak. O(1) salah karena 2n + 1 terus naik.",
      en: "Big O is an upper bound, so something that grows no faster than n also grows no faster than n². We still name the tightest bound because it says the most. O(1) is false because 2n + 1 keeps rising.",
    },
    task: { type: "choice", answers: [1] },
  },
  count(
    "n-log-n",
    8,
    "n*floor(log n)",
    "linearithmic",
    `  for (let i = 0; i < n; i++) {
    for (let size = n; size > 1; size = Math.floor(size / 2)) {
      console.log(i, size);
    }
  }`,
    {
      id: "Loop luar berjalan n kali. Loop dalam membagi dua sampai 1, jadi berjalan floor(log n) kali. Hasil kalinya tumbuh O(n log n), bukan O(n²), walaupun loopnya bersarang.",
      en: "The outer loop runs n times. The inner loop halves until 1, so it runs floor(log n) times. The product grows as O(n log n), not O(n²), even though the loops are nested.",
    },
  ),
  {
    ...base,
    id: "big-o-1-fixed-inner",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 9, what is the exact formula, and how does it grow?",
    },
    ...varying(
      [4, 2],
      (int) => [int(2, 6), int(1, 5)],
      ([inner, tail]) => ({
        explanation: {
          id: `Loop dalam selalu berjalan ${inner} kali, tidak bergantung pada n. Jadi totalnya ${inner}n + ${tail}, yaitu ${inner * 9 + tail} untuk n = 9, dan itu O(n). Dua loop bersarang belum tentu O(n²).`,
          en: `The inner loop always runs ${inner} times, whatever n is. So the total is ${inner}n + ${tail}, which is ${inner * 9 + tail} for n = 9, and that is O(n). Two nested loops are not always O(n²).`,
        },
        task: {
          type: "complexity",
          code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < ${inner}; j++) {
      console.log(i, j);
    }
  }
  for (let k = 0; k < ${tail}; k++) {
    console.log("tail", k);
  }
}`,
          call: "work(n)",
          n: 9,
          formula: `${inner}n+${tail}`,
          growth: "linear",
        },
      }),
    ),
  },
  {
    ...base,
    id: "big-o-1-constant",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 1000, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 1000, what is the exact formula, and how does it grow?",
    },
    ...varying(
      [5, 3],
      (int) => [int(3, 9), int(2, 5)],
      ([rows, extra]) => ({
        explanation: {
          id: `Batas kedua loop adalah angka tetap, bukan n. Jumlahnya selalu 1 + ${rows} + ${extra} = ${1 + rows + extra}, berapa pun n. Itu O(1). Adanya loop atau parameter n tidak otomatis berarti O(n).`,
          en: `Both loop limits are fixed numbers, not n. The count is always 1 + ${rows} + ${extra} = ${1 + rows + extra}, whatever n is. That is O(1). A loop or a parameter n does not automatically mean O(n).`,
        },
        task: {
          type: "complexity",
          code: `function work(n: number): void {
  console.log("n is", n);
  for (let i = 0; i < ${rows}; i++) {
    console.log("row", i);
  }
  for (let j = 0; j < ${extra}; j++) {
    console.log("extra", j);
  }
}`,
          call: "work(n)",
          n: 1000,
          formula: `${1 + rows + extra}`,
          growth: "constant",
        },
      }),
    ),
  },
  count(
    "doubling-work",
    6,
    "2^n",
    "exponential",
    `  let total = 1;
  for (let i = 0; i < n; i++) {
    total = total * 2;
  }
  for (let k = 0; k < total; k++) {
    console.log(k);
  }`,
    {
      id: "Loop pertama tidak mencetak apa pun, ia hanya menggandakan total sebanyak n kali, jadi total = 2^n. Loop kedua mencetak 2^n kali, yaitu 64 untuk n = 6. Setiap n bertambah 1, pekerjaan menjadi dua kali lipat: O(2^n).",
      en: "The first loop prints nothing, it only doubles total n times, so total = 2^n. The second loop prints 2^n times, which is 64 for n = 6. Each time n grows by 1 the work doubles: O(2^n).",
    },
  ),
  {
    ...base,
    id: "big-o-1-double-input",
    prompt: predict,
    ...varying(
      [5, 12],
      (int) => [int(3, 9), int(10, 25)],
      ([factor, n]) => ({
        explanation: {
          id: `Saat n digandakan dari ${n} menjadi ${2 * n}, hasil linear hanya menjadi 2 kali: ${factor * n} ke ${factor * 2 * n}. Hasil square menjadi 4 kali: ${n * n} ke ${4 * n * n}. Faktor ${factor} tidak mengubah perbandingan itu, sehingga boleh dibuang.`,
          en: `When n doubles from ${n} to ${2 * n}, the linear result only becomes 2 times as large: ${factor * n} to ${factor * 2 * n}. The square result becomes 4 times as large: ${n * n} to ${4 * n * n}. The factor ${factor} does not change that ratio, so it can be dropped.`,
        },
        task: {
          type: "output",
          code: `function linear(n: number): number {
  return ${factor} * n;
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
    id: "big-o-1-leading-share",
    prompt: predict,
    ...varying(
      [50],
      (int) => [int(20, 90)],
      ([factor]) => {
        const share = (n: number) => Math.floor((100 * n * n) / (n * n + factor * n));
        return {
          explanation: {
            id: `Setiap baris output adalah persentase suku n² dari total n² + ${factor}n, dibulatkan ke bawah. Nilainya ${share(10)}, ${share(100)}, lalu ${share(1000)}. Makin besar n, makin kecil pengaruh ${factor}n. Itu sebabnya hanya suku tercepat yang disimpan.`,
            en: `Each output line is the share of the n² term in the total n² + ${factor}n, as a percentage rounded down. It is ${share(10)}, ${share(100)} and then ${share(1000)}. The larger n is, the less ${factor}n matters. That is why only the fastest term is kept.`,
          },
          task: {
            type: "output",
            code: `for (let n = 10; n <= 1000; n *= 10) {
  const total = n * n + ${factor} * n;
  console.log(Math.floor((100 * n * n) / total));
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "big-o-1-three-growths",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [5, 4],
      (int) => [int(3, 8), int(1, 9)],
      ([factor, extra]) => ({
        explanation: {
          id: `linear naik ${factor} setiap putaran, square naik makin cepat, dan power menjadi 2 kali lipat. Saat i = 2, power baru 4 sedangkan linear sudah ${2 * factor + extra}. Saat i = 6, power = 64 sudah melewati square = 36 dan linear = ${6 * factor + extra}. Jangan menilai pertumbuhan dari nilai awal saja.`,
          en: `linear rises by ${factor} each round, square rises faster and faster, and power doubles. At i = 2, power is only 4 while linear is already ${2 * factor + extra}. At i = 6, power = 64 has passed square = 36 and linear = ${6 * factor + extra}. Do not judge growth from the first values only.`,
        },
        task: {
          type: "trace",
          code: `let power = 1;
for (let i = 1; i <= 6; i++) {
  const linear = ${factor} * i + ${extra};
  const square = i * i;
  power = power * 2;
  console.log(linear, square, power);
}`,
          checkpoints: [
            { line: 5, visit: 2, variables: ["linear", "square", "power"] },
            { line: 5, visit: 4, variables: ["linear", "square", "power"] },
            { line: 5, visit: 6, variables: ["linear", "square", "power"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "big-o-1-families",
    prompt: {
      id: "items berisi n angka. Pilih Big O waktu yang paling ketat untuk tiap fungsi.",
      en: "items holds n numbers. Pick the tightest time Big O for each function.",
    },
    code: `function ends(items: number[]): void {
  console.log(items[0], items[items.length - 1]);
}

function everyOther(items: number[]): void {
  for (let i = 0; i < items.length; i += 2) console.log(items[i]);
}

function jumps(items: number[]): void {
  for (let i = 1; i < items.length; i *= 3) console.log(items[i]);
}`,
    choices: ["ends", "everyOther", "jumps"].map((name) => ({
      prompt: { id: name, en: name },
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"].map((text) => ({ id: text, en: text })),
    })),
    explanation: {
      id: "ends membaca dua elemen lewat index, berapa pun n: O(1). everyOther berjalan sekitar n / 2 kali, dan konstanta 1/2 dibuang: O(n). Di jumps, i dikali 3 setiap putaran, jadi putarannya tumbuh seperti logaritma: O(log n). Menambah i dengan 2 berbeda dengan mengalikan i.",
      en: "ends reads two elements by index, whatever n is: O(1). everyOther runs about n / 2 times, and the factor 1/2 is dropped: O(n). In jumps, i is multiplied by 3 each turn, so the turns grow like a logarithm: O(log n). Adding 2 to i is not the same as multiplying i.",
    },
    task: { type: "choice", answers: [0, 2, 1] },
  },
  {
    ...base,
    id: "big-o-1-dominant-term",
    prompt: {
      id: "Tiap bagian memberi jumlah langkah yang tepat. Pilih Big O yang paling ketat.",
      en: "Each part gives an exact number of steps. Pick the tightest Big O.",
    },
    choices: [
      {
        prompt: { id: "8 log n + 2n + 5", en: "8 log n + 2n + 5" },
        options: ["O(log n)", "O(8 log n)", "O(n)", "O(n log n)"].map((text) => ({ id: text, en: text })),
      },
      {
        prompt: { id: "n(n - 1) / 2", en: "n(n - 1) / 2" },
        options: ["O(n)", "O(n²)", "O(n³)", "O(1)"].map((text) => ({ id: text, en: text })),
      },
      {
        prompt: { id: "10000", en: "10000" },
        options: ["O(1)", "O(log n)", "O(n)"].map((text) => ({ id: text, en: text })),
      },
    ],
    explanation: {
      id: "n tumbuh lebih cepat daripada log n, walaupun log n punya faktor 8, jadi O(n). n(n - 1) / 2 sama dengan n² / 2 - n / 2, sehingga O(n²). Angka tetap sebesar apa pun adalah O(1).",
      en: "n grows faster than log n, even though log n has the factor 8, so it is O(n). n(n - 1) / 2 equals n² / 2 - n / 2, so it is O(n²). A fixed number, however large, is O(1).",
    },
    task: { type: "choice", answers: [2, 1, 0] },
  },
  {
    ...base,
    id: "big-o-1-count-halvings",
    prompt: {
      id: "Tulis countHalvings(n) yang mengembalikan berapa kali n bisa dibagi dua (dibulatkan ke bawah) sampai nilainya 1 atau kurang. n bulat dan tidak negatif. Untuk n = 0 atau n = 1, kembalikan 0. Waktunya harus O(log n).",
      en: "Write countHalvings(n), which returns how many times n can be halved (rounding down) until it is 1 or less. n is a whole number and not negative. For n = 0 or n = 1, return 0. The time should be O(log n).",
    },
    starter: `function countHalvings(n: number): number {

}`,
    solution: `function countHalvings(n: number): number {
  let steps = 0;
  while (n > 1) {
    n = Math.floor(n / 2);
    steps++;
  }
  return steps;
}`,
    explanation: {
      id: "Setiap putaran membagi n menjadi setengah, jadi banyak putarannya sekitar log n. Math.floor menjaga n tetap bulat. Kesalahan umum adalah memakai kondisi n > 0, yang menambah satu putaran.",
      en: "Each turn cuts n in half, so there are about log n turns. Math.floor keeps n a whole number. A common mistake is the condition n > 0, which adds one turn.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countHalvings(8)", expected: "3" },
        { call: "countHalvings(1)", expected: "0" },
        { call: "countHalvings(0)", expected: "0", hidden: true },
        { call: "countHalvings(100)", expected: "6", hidden: true },
        { call: "countHalvings(1023)", expected: "9", hidden: true },
        { call: "countHalvings(1000000000)", expected: "29", hidden: true },
      ],
    },
  },
];

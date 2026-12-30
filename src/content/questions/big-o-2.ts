import type { Question } from "../types";

const base = { version: 1, level: "big-o-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const sizes = {
  id: "a berisi n elemen dan b berisi m elemen. n dan m tidak saling bergantung. includes bisa memeriksa seluruh array. Pilih Big O waktu yang paling ketat untuk worst case.",
  en: "a has n elements and b has m elements. n and m do not depend on each other. includes may check the whole array. Pick the tightest worst case time Big O.",
};
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const bigO2: Question[] = [
  {
    ...base,
    id: "big-o-2-add-multiply",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 5, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 5, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Loop pertama berdiri sendiri dan memberi n. Loop bersarang memberi n x n. Keduanya berurutan, jadi dijumlahkan: n² + n, yaitu O(n²). Kesalahan umum adalah mengalikan ketiga loop menjadi n³.",
      en: "The first loop stands alone and gives n. The nested loops give n x n. They run in sequence, so they add up: n² + n, which is O(n²). A common mistake is to multiply all three loops into n³.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    console.log("load", i);
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      console.log("pair", i, j);
    }
  }
}`,
      call: "work(n)",
      n: 5,
      formula: "n^2+n",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "big-o-2-two-inputs",
    prompt: {
      id: "a berisi n elemen dan b berisi m elemen. n dan m tidak saling bergantung. Pilih Big O waktu yang paling ketat untuk tiap fungsi.",
      en: "a has n elements and b has m elements. n and m do not depend on each other. Pick the tightest time Big O for each function.",
    },
    code: `function inSequence(a: number[], b: number[]): void {
  for (const x of a) console.log(x);
  for (const y of b) console.log(y);
}

function nested(a: number[], b: number[]): void {
  for (const x of a) {
    for (const y of b) console.log(x, y);
  }
}`,
    choices: [
      { prompt: { id: "inSequence", en: "inSequence" }, options: options("O(n)", "O(n + m)", "O(n · m)", "O(n²)") },
      { prompt: { id: "nested", en: "nested" }, options: options("O(n²)", "O(n + m)", "O(n · m)", "O(m)") },
    ],
    explanation: {
      id: "Loop yang berurutan dijumlahkan menjadi O(n + m). Loop bersarang dikalikan menjadi O(n · m). Menulis O(n²) berarti menganggap m sama dengan n, padahal keduanya bisa sangat berbeda.",
      en: "Loops in sequence add up to O(n + m). Nested loops multiply to O(n · m). Writing O(n²) assumes m equals n, while the two can be very different.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "big-o-2-hidden-includes",
    prompt: sizes,
    code: `function countShared(a: number[], b: number[]): number {
  let shared = 0;
  for (const x of a) {
    if (b.includes(x)) shared++;
  }
  return shared;
}`,
    choices: [{ prompt: { id: "Big O", en: "Big O" }, options: options("O(n)", "O(n + m)", "O(m)", "O(n · m)") }],
    explanation: {
      id: "Hanya ada satu loop yang terlihat, tetapi includes adalah loop tersembunyi atas b. Untuk setiap dari n elemen, sampai m elemen diperiksa, jadi O(n · m).",
      en: "Only one loop is visible, but includes is a hidden loop over b. For each of the n elements, up to m elements are checked, so it is O(n · m).",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "big-o-2-hidden-slice",
    prompt: {
      id: "slice(0, end) membuat array baru berisi salinan elemen dari index 0 sampai sebelum end. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "slice(0, end) makes a new array with copies of the elements from index 0 up to, not including, end. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setiap slice menyalin i + 1 elemen, jadi total salinan adalah 1, 3, 6, lalu 10. Satu baris di dalam loop bisa bekerja sebanyak n elemen, sehingga total kerjanya O(n²), bukan O(n).",
      en: "Each slice copies i + 1 elements, so the total copied is 1, 3, 6 and then 10. One line inside a loop can handle up to n elements, so the total work is O(n²), not O(n).",
    },
    task: {
      type: "trace",
      code: `const items = [5, 8, 2, 9];
let copied = 0;
for (let i = 0; i < items.length; i++) {
  const part = items.slice(0, i + 1);
  copied += part.length;
}`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["i", "copied"] },
        { line: 5, visit: 3, variables: ["part", "copied"] },
        { line: 5, visit: 4, variables: ["i", "copied"] },
      ],
    },
  },
  {
    ...base,
    id: "big-o-2-small-input",
    prompt: predict,
    explanation: {
      id: "linear melakukan 2n + 100 langkah dan quadratic n² langkah. Di n = 5 yang kuadratik jauh lebih sedikit: 25 melawan 110. Di n = 20 urutannya terbalik. Big O yang lebih rendah menang untuk n besar, belum tentu untuk n kecil.",
      en: "linear does 2n + 100 steps and quadratic does n². At n = 5 the quadratic one does far fewer: 25 against 110. At n = 20 the order flips. A lower Big O wins for large n, not necessarily for small n.",
    },
    task: {
      type: "output",
      code: `function linear(n: number): number {
  return 2 * n + 100;
}
function quadratic(n: number): number {
  return n * n;
}
console.log(linear(5), quadratic(5));
console.log(linear(20), quadratic(20));`,
    },
  },
  {
    ...base,
    id: "big-o-2-combined",
    prompt: sizes,
    code: `function score(a: number[], b: number[]): number {
  let total = 0;
  for (const x of a) {
    for (let k = 0; k < 100; k++) total += x;
  }
  for (const y of b) {
    if (b.includes(y * 2)) total++;
  }
  return total;
}`,
    choices: [
      { prompt: { id: "Big O", en: "Big O" }, options: options("O(n + m)", "O(n + m²)", "O(n · m²)", "O(n · m)") },
    ],
    explanation: {
      id: "Bagian pertama melakukan 100n langkah, yaitu O(n). Bagian kedua memanggil includes atas b sebanyak m kali, yaitu O(m²). Keduanya berurutan sehingga dijumlahkan, dan tidak ada yang bisa dibuang karena n dan m tidak saling bergantung.",
      en: "The first part does 100n steps, which is O(n). The second part calls includes on b m times, which is O(m²). They run in sequence so they add up, and neither can be dropped because n and m are independent.",
    },
    task: { type: "choice", answers: [1] },
  },
];

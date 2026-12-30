import type { Question } from "../types";

const base = { version: 1, level: "recursion-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const recursion2: Question[] = [
  {
    ...base,
    id: "recursion-2-two-branches",
    prompt: predict,
    explanation: {
      id: "Cabang pertama, show(n - 1), selesai seluruhnya sebelum n dicetak. Baru setelah itu cabang show(n - 2) berjalan. Untuk show(3) urutannya 1, 2, 3, 1.",
      en: "The first branch, show(n - 1), finishes completely before n is printed. Only then does the show(n - 2) branch run. For show(3) the order is 1, 2, 3, 1.",
    },
    task: {
      type: "output",
      code: `function show(n: number): void {
  if (n <= 0) return;
  show(n - 1);
  console.log(n);
  show(n - 2);
}
show(3);`,
    },
  },
  {
    ...base,
    id: "recursion-2-count-calls",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali, dengan n ≥ 0. Berapa jumlahnya untuk n = 4, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once, with n ≥ 0. How many are there for n = 4, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap pemanggilan mencetak sekali. Tingkatnya berisi 1, 2, 4, sampai 2^n pemanggilan, jumlahnya 2^(n+1) - 1. Untuk n = 4 hasilnya 31, dan tumbuhnya eksponensial.",
      en: "Every call prints once. The levels hold 1, 2, 4, up to 2^n calls, which adds up to 2^(n+1) - 1. For n = 4 that is 31, and the growth is exponential.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  console.log(n);
  if (n === 0) return;
  work(n - 1);
  work(n - 1);
}`,
      call: "work(n)",
      n: 4,
      formula: "2^(n+1)-1",
      growth: "exponential",
    },
  },
  {
    ...base,
    id: "recursion-2-stairs",
    prompt: {
      id: "Kamu menaiki n anak tangga. Setiap langkah naik 1 atau 3 anak tangga. Lengkapi ways(n) secara rekursif agar mengembalikan banyaknya urutan langkah yang berbeda untuk sampai tepat di anak tangga n. n adalah bilangan bulat dari 0 sampai 20, dan ways(0) bernilai 1.",
      en: "You climb n stairs. Each step goes up 1 or 3 stairs. Complete ways(n) with recursion so it returns the number of different step sequences that land exactly on stair n. n is a whole number from 0 to 20, and ways(0) is 1.",
    },
    starter: `function ways(n: number): number {

}`,
    solution: `function ways(n: number): number {
  if (n < 0) return 0;
  if (n === 0) return 1;
  return ways(n - 1) + ways(n - 3);
}`,
    explanation: {
      id: "Langkah terakhir adalah 1 atau 3, jadi jumlahkan kedua cabang. n negatif berarti melewati tangga, sehingga bernilai 0. n = 0 berarti satu cara yang berhasil.",
      en: "The last step is 1 or 3, so add the two branches. A negative n means you overshot, so it is worth 0. n = 0 is one successful way.",
    },
    task: {
      type: "code",
      tests: [
        { call: "ways(4)", expected: "3" },
        { call: "ways(3)", expected: "2" },
        { call: "ways(0)", expected: "1" },
        { call: "ways(1)", expected: "1", hidden: true },
        { call: "ways(10)", expected: "28", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "recursion-2-total-calls",
    prompt: {
      id: "Berapa kali f dipanggil seluruhnya saat f(4) dijalankan, termasuk pemanggilan pertama?",
      en: "How many times is f called in total when f(4) runs, counting the first call?",
    },
    code: `function f(n: number): number {
  if (n < 2) return n;
  return f(n - 1) + f(n - 2);
}
f(4);`,
    choices: [
      {
        prompt: { id: "Jumlah pemanggilan", en: "Number of calls" },
        options: [
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "9", en: "9" },
          { id: "16", en: "16" },
        ],
      },
    ],
    explanation: {
      id: "f(0) dan f(1) masing-masing satu pemanggilan. f(2) butuh 1 + 1 + 1 = 3, f(3) butuh 1 + 3 + 1 = 5, dan f(4) butuh 1 + 5 + 3 = 9. Pemanggilan dengan argumen sama tetap dihitung lagi.",
      en: "f(0) and f(1) are one call each. f(2) takes 1 + 1 + 1 = 3, f(3) takes 1 + 3 + 1 = 5, and f(4) takes 1 + 5 + 3 = 9. Calls with the same argument are counted again.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "recursion-2-trace-tree",
    prompt: {
      id: "Fungsi ini menjumlahkan value di sebuah struktur bercabang. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "This function adds the values in a branching structure. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    explanation: {
      id: "Baris 6 pertama kali tercapai oleh node tanpa anak yang paling kiri, yaitu 4. Berikutnya node 2, yang menambahkan 4 miliknya menjadi 6. Lalu node 7 selesai, dan terakhir akar dengan 1 + 6 + 7 = 14.",
      en: "Line 6 is first reached by the leftmost node without children, the 4. Next comes node 2, which adds its child's 4 to get 6. Then node 7 finishes, and last the root with 1 + 6 + 7 = 14.",
    },
    task: {
      type: "trace",
      code: `const leaf = { v: 4, kids: [] };
const tree = { v: 1, kids: [{ v: 2, kids: [leaf] }, { v: 7, kids: [] }] };
function total(node: { v: number; kids: any[] }): number {
  let sum = node.v;
  for (const kid of node.kids) sum += total(kid);
  return sum;
}
console.log(total(tree));`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["sum"] },
        { line: 6, visit: 2, variables: ["sum"] },
        { line: 6, visit: 3, variables: ["sum"] },
        { line: 6, visit: 4, variables: ["sum"] },
      ],
    },
  },
  {
    ...base,
    id: "recursion-2-signs",
    prompt: {
      id: "Beri setiap angka di xs tanda + atau -, lalu jumlahkan. Lengkapi countSigns(xs, target) agar mengembalikan banyaknya pilihan tanda yang hasilnya sama dengan target. Setiap posisi dihitung terpisah, walaupun angkanya sama atau 0. Array kosong berjumlah 0. xs berisi paling banyak 12 bilangan bulat.",
      en: "Give every number in xs a + or a - sign, then add them up. Complete countSigns(xs, target) so it returns how many sign choices give exactly target. Each position counts on its own, even for equal numbers or 0. An empty array adds up to 0. xs holds at most 12 whole numbers.",
    },
    starter: `function countSigns(xs: number[], target: number): number {

}`,
    solution: `function countSigns(xs: number[], target: number): number {
  function go(i: number, sum: number): number {
    if (i === xs.length) return sum === target ? 1 : 0;
    return go(i + 1, sum + xs[i]) + go(i + 1, sum - xs[i]);
  }
  return go(0, 0);
}`,
    explanation: {
      id: "Setiap angka membuat dua cabang: ditambah atau dikurangi. Di ujung cabang, hitung 1 jika jumlahnya sama dengan target. Jangan berhenti lebih awal saat jumlahnya sudah pas, karena sisa angka tetap harus diberi tanda.",
      en: "Each number makes two branches: add it or subtract it. At the end of a branch, count 1 when the sum equals target. Do not stop early when the sum already matches, because the remaining numbers still need a sign.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countSigns([1, 1, 1], 1)", expected: "3" },
        { call: "countSigns([2, 3], 0)", expected: "0" },
        { call: "countSigns([], 0)", expected: "1", hidden: true },
        { call: "countSigns([], 2)", expected: "0", hidden: true },
        { call: "countSigns([0, 0], 0)", expected: "4", hidden: true },
        { call: "countSigns([5, -2], -7)", expected: "1", hidden: true },
      ],
    },
  },
];

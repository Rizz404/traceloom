import type { Question } from "../types";

const base = { version: 1, level: "linear-search-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const linearSearch1: Question[] = [
  {
    ...base,
    id: "linear-search-1-last-seen",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Loop ini tidak berhenti saat menemukan 7, jadi found ditimpa setiap kali ada yang cocok. Nilainya berubah dari -1 menjadi 1, lalu 3. Itu sebabnya hasil akhirnya indeks cocok yang terakhir.",
      en: "This loop does not stop when it finds 7, so found is overwritten on every match. It goes from -1 to 1 and then to 3. That is why the result is the index of the last match.",
    },
    task: {
      type: "trace",
      code: `const xs = [4, 7, 2, 7, 5];
let found = -1;
for (let i = 0; i < xs.length; i++) {
  if (xs[i] === 7) {
    found = i;
  }
}
console.log(found);`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["i", "found"] },
        { line: 5, visit: 2, variables: ["i", "found"] },
        { line: 8, visit: 1, variables: ["found"] },
      ],
    },
  },
  {
    ...base,
    id: "linear-search-1-early-false",
    prompt: {
      id: "has seharusnya mengembalikan true jika target ada di xs. Apa yang terjadi?",
      en: "has should return true when target is in xs. What happens?",
    },
    code: `function has(xs: number[], target: number): boolean {
  for (const x of xs) {
    if (x === target) {
      return true;
    } else {
      return false;
    }
  }
  return false;
}`,
    choices: [
      {
        prompt: { id: "Hasil has([3, 8, 9], 8)", en: "Result of has([3, 8, 9], 8)" },
        options: [
          { id: "true", en: "true" },
          { id: "false", en: "false" },
          { id: "undefined", en: "undefined" },
        ],
      },
      {
        prompt: { id: "Elemen yang diperiksa", en: "Elements that are checked" },
        options: [
          { id: "Hanya 3", en: "Only 3" },
          { id: "3 dan 8", en: "3 and 8" },
          { id: "3, 8, dan 9", en: "3, 8 and 9" },
        ],
      },
    ],
    explanation: {
      id: "Pada putaran pertama, 3 tidak sama dengan 8, sehingga else langsung menjalankan return false. Elemen lain tidak pernah dilihat. return false harus berada setelah loop.",
      en: "In the first turn 3 is not 8, so the else runs return false at once. The other elements are never looked at. return false belongs after the loop.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "linear-search-1-first-above",
    prompt: {
      id: "Tulis firstAbove(xs, limit) yang mengembalikan indeks pertama yang nilainya lebih besar dari limit. Nilai yang sama dengan limit tidak dihitung. Jika tidak ada, atau xs kosong, kembalikan -1.",
      en: "Write firstAbove(xs, limit), which returns the first index whose value is greater than limit. A value equal to limit does not count. If there is none, or xs is empty, return -1.",
    },
    starter: `function firstAbove(xs: number[], limit: number): number {

}`,
    solution: `function firstAbove(xs: number[], limit: number): number {
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] > limit) return i;
  }
  return -1;
}`,
    explanation: {
      id: "Kembalikan indeks begitu kondisi terpenuhi, sehingga yang didapat pasti yang pertama. return -1 diletakkan setelah loop, karena baru di situ kamu tahu tidak ada yang cocok.",
      en: "Return the index as soon as the condition holds, so you get the first one. return -1 goes after the loop, because only there do you know that nothing matched.",
    },
    task: {
      type: "code",
      tests: [
        { call: "firstAbove([2, 9, 4, 12], 5)", expected: "1" },
        { call: "firstAbove([1, 2, 3], 9)", expected: "-1" },
        { call: "firstAbove([], 0)", expected: "-1", hidden: true },
        { call: "firstAbove([5, 5, 6, 6], 5)", expected: "2", hidden: true },
        { call: "firstAbove([-8, -3, -1], -4)", expected: "1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "linear-search-1-count-checks",
    prompt: predict,
    explanation: {
      id: "Untuk 8, pencarian berhenti setelah 2 perbandingan. Untuk 5, yang tidak ada, keempat elemen diperiksa. checks tidak direset, jadi nilainya 2 lalu 2 + 4 = 6.",
      en: "For 8 the search stops after 2 comparisons. For 5, which is missing, all four elements are checked. checks is never reset, so it is 2 and then 2 + 4 = 6.",
    },
    task: {
      type: "output",
      code: `let checks = 0;
function indexOf(xs: number[], target: number): number {
  for (let i = 0; i < xs.length; i++) {
    checks++;
    if (xs[i] === target) return i;
  }
  return -1;
}
const xs = [6, 8, 1, 8];
console.log(indexOf(xs, 8), checks);
const missing = indexOf(xs, 5);
console.log(missing, checks);`,
    },
  },
  {
    ...base,
    id: "linear-search-1-cost",
    prompt: {
      id: "find memeriksa xs dari indeks 0 dan berhenti pada kecocokan pertama. xs berisi n nilai.",
      en: "find checks xs from index 0 and stops at the first match. xs holds n values.",
    },
    code: `function find(xs: number[], target: number): number {
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] === target) return i;
  }
  return -1;
}`,
    choices: [
      {
        prompt: { id: "Perbandingan jika target tidak ada", en: "Comparisons when target is missing" },
        options: [
          { id: "1", en: "1" },
          { id: "Sekitar setengah n", en: "About half of n" },
          { id: "n", en: "n" },
        ],
      },
      {
        prompt: { id: "Waktu pada best case", en: "Time in the best case" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
    ],
    explanation: {
      id: "Untuk yakin target tidak ada, setiap elemen harus dibandingkan, jadi n kali. Best case terjadi saat target ada di indeks 0: satu perbandingan, berapa pun n.",
      en: "To be sure the target is missing, every element must be compared, so n times. The best case is a target at index 0: one comparison, whatever n is.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "linear-search-1-first-and-last",
    prompt: {
      id: "Tulis firstAndLast(xs, target) yang mengembalikan [indeks pertama, indeks terakhir] dari target di xs. Jika target tidak ada, kembalikan [-1, -1]. Jika hanya muncul sekali, kedua indeksnya sama. xs tidak harus urut.",
      en: "Write firstAndLast(xs, target), which returns [first index, last index] of target in xs. If target is missing, return [-1, -1]. If it appears only once, both indexes are the same. xs does not have to be sorted.",
    },
    starter: `function firstAndLast(xs: number[], target: number): number[] {

}`,
    solution: `function firstAndLast(xs: number[], target: number): number[] {
  let first = -1;
  let last = -1;
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] !== target) continue;
    if (first === -1) first = i;
    last = i;
  }
  return [first, last];
}`,
    explanation: {
      id: "Satu scan cukup: first hanya diisi saat masih -1, sedangkan last selalu ditimpa. Kesalahan yang sering terjadi adalah berhenti pada kecocokan pertama, sehingga last tidak pernah diperbarui.",
      en: "One scan is enough: first is set only while it is still -1, and last is always overwritten. A common mistake is to stop at the first match, so last is never updated.",
    },
    task: {
      type: "code",
      tests: [
        { call: "firstAndLast([3, 5, 3, 3, 1], 3)", expected: "[0, 3]" },
        { call: "firstAndLast([1, 2], 7)", expected: "[-1, -1]" },
        { call: "firstAndLast([], 1)", expected: "[-1, -1]", hidden: true },
        { call: "firstAndLast([9], 9)", expected: "[0, 0]", hidden: true },
        { call: "firstAndLast([-2, 0, -2], -2)", expected: "[0, 2]", hidden: true },
      ],
    },
  },
];

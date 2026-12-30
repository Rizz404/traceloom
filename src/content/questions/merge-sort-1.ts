import type { Question } from "../types";

const base = { version: 1, level: "merge-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const mergeSort1: Question[] = [
  {
    ...base,
    id: "merge-sort-1-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setiap putaran hanya membandingkan elemen terdepan yang belum diambil, lalu hanya index sisi yang diambil yang naik. Urutan yang diambil adalah 2, 3, 4, lalu loop berhenti karena b habis. Kesalahan umum adalah menaikkan i dan j sekaligus.",
      en: "Each turn compares only the first untaken element of each side, and only the index of the side that was taken moves. The values are taken in the order 2, 3, 4, and then the loop stops because b is used up. A common mistake is to raise both i and j at once.",
    },
    task: {
      type: "trace",
      code: `const a = [2, 7, 9];
const b = [3, 4];
const result: number[] = [];
let i = 0;
let j = 0;
while (i < a.length && j < b.length) {
  result.push(a[i] <= b[j] ? a[i++] : b[j++]);
}`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["result", "i", "j"] },
        { line: 7, visit: 2, variables: ["result", "i", "j"] },
        { line: 7, visit: 3, variables: ["result", "i", "j"] },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-1-leftover",
    prompt: {
      id: "a = [1, 4, 8, 9] dan b = [2, 3] sudah terurut naik. Loop merge berjalan selama kedua array masih punya elemen yang belum diambil. Saat loop itu selesai, apa isi result dan elemen mana yang belum diambil?",
      en: "a = [1, 4, 8, 9] and b = [2, 3] are sorted in ascending order. The merge loop runs while both arrays still have untaken elements. When that loop ends, what is in result and which elements are still untaken?",
    },
    choices: [
      { prompt: { id: "Isi result", en: "Content of result" }, options: options("[1, 2, 3]", "[1, 2, 3, 4]", "[1, 2, 3, 4, 8, 9]") },
      { prompt: { id: "Belum diambil", en: "Still untaken" }, options: options("[9]", "[8, 9]", "[4, 8, 9]") },
    ],
    explanation: {
      id: "Yang diambil berturut-turut 1, 2, 3, lalu b habis sehingga loop berhenti sebelum 4 diambil. Sisa 4, 8, 9 sudah terurut, jadi cukup disalin ke belakang result.",
      en: "The values taken are 1, 2, 3, then b is used up, so the loop stops before 4 is taken. The leftover 4, 8, 9 is already sorted, so it is simply copied to the end of result.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "merge-sort-1-fix-leftover",
    prompt: {
      id: "merge(a, b) menerima dua array angka yang terurut naik dan mengembalikan satu array terurut naik berisi semua elemen keduanya, termasuk duplikat. Salah satu atau keduanya boleh kosong. Kode ini kehilangan sebagian elemen. Perbaiki.",
      en: "merge(a, b) takes two arrays of numbers sorted in ascending order and returns one ascending array with all elements of both, duplicates included. Either or both may be empty. This code loses some elements. Fix it.",
    },
    starter: `function merge(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  return result;
}`,
    solution: `function merge(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);
  return result;
}`,
    explanation: {
      id: "Loop pertama berhenti begitu satu array habis, sehingga sisa array yang lain belum disalin. Tambahkan satu loop untuk sisa a dan satu untuk sisa b. Hanya salah satunya yang benar-benar berjalan.",
      en: "The first loop stops as soon as one array is used up, so the rest of the other one is not copied. Add one loop for the rest of a and one for the rest of b. Only one of them actually runs.",
    },
    task: {
      type: "code",
      tests: [
        { call: "merge([1, 5], [2, 9])", expected: "[1, 2, 5, 9]" },
        { call: "merge([3, 4], [1])", expected: "[1, 3, 4]" },
        { call: "merge([], [])", expected: "[]", hidden: true },
        { call: "merge([], [-2, 0])", expected: "[-2, 0]", hidden: true },
        { call: "merge([2, 2], [2])", expected: "[2, 2, 2]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-1-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 7, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "a berisi angka genap dan b berisi angka ganjil, jadi pengambilan bergantian. Loop berhenti saat a habis dan b masih punya satu elemen. Itu berarti 2n - 1 perbandingan, dan pertumbuhannya linear.",
      en: "a holds even numbers and b holds odd numbers, so the takes alternate. The loop stops when a is used up and b still has one element. That is 2n - 1 comparisons, which grows linearly.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  const b: number[] = [];
  for (let k = 0; k < n; k++) {
    a.push(2 * k);
    b.push(2 * k + 1);
  }
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    console.log("compare", a[i], b[j]);
    if (a[i] <= b[j]) i++;
    else j++;
  }
}`,
      call: "work(n)",
      n: 7,
      formula: "2n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "merge-sort-1-ties",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Karena perbandingannya <=, nilai yang sama diambil dari a lebih dulu. Ini membuat merge stable. Setelah a habis, sisa b diambil oleh loop terakhir.",
      en: "Because the comparison is <=, equal values are taken from a first. This makes the merge stable. After a is used up, the last loop takes the rest of b.",
    },
    task: {
      type: "output",
      code: `const a = [1, 5];
const b = [1, 5, 6];
let i = 0;
let j = 0;
while (i < a.length && j < b.length) {
  if (a[i] <= b[j]) console.log("a", a[i++]);
  else console.log("b", b[j++]);
}
while (j < b.length) console.log("rest", b[j++]);`,
    },
  },
  {
    ...base,
    id: "merge-sort-1-union",
    prompt: {
      id: "a dan b terurut naik dan masing-masing boleh berisi duplikat atau kosong. Lengkapi union(a, b) agar mengembalikan array terurut naik berisi setiap nilai dari a atau b tepat satu kali.",
      en: "a and b are sorted in ascending order, and each may contain duplicates or be empty. Complete union(a, b) so that it returns an ascending array with every value from a or b exactly once.",
    },
    starter: `function union(a: number[], b: number[]): number[] {
  const result: number[] = [];
  return result;
}`,
    solution: `function union(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    const takeA = j >= b.length || (i < a.length && a[i] <= b[j]);
    const value = takeA ? a[i++] : b[j++];
    if (value !== result.at(-1)) result.push(value);
  }
  return result;
}`,
    explanation: {
      id: "Merge seperti biasa menghasilkan nilai dalam urutan naik, jadi duplikat selalu bersebelahan. Cukup bandingkan nilai yang diambil dengan elemen terakhir result. Jangan lupa duplikat di dalam satu array dan sisa setelah satu array habis.",
      en: "A normal merge yields values in ascending order, so duplicates are always next to each other. Just compare the taken value with the last element of result. Do not forget duplicates inside one array and the leftover after one array is used up.",
    },
    task: {
      type: "code",
      tests: [
        { call: "union([1, 3, 5], [3, 4])", expected: "[1, 3, 4, 5]" },
        { call: "union([1, 2], [3])", expected: "[1, 2, 3]" },
        { call: "union([], [])", expected: "[]", hidden: true },
        { call: "union([2, 2, 2], [])", expected: "[2]", hidden: true },
        { call: "union([-3, 0, 0], [-3, -1, 7, 7])", expected: "[-3, -1, 0, 7]", hidden: true },
      ],
    },
  },
];

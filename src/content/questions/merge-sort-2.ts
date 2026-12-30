import type { Question } from "../types";

const base = { version: 1, level: "merge-sort-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const merge = `function merge(a: number[], b: number[]): number[] {
  const out: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) out.push(a[i++]);
    else out.push(b[j++]);
  }
  while (i < a.length) out.push(a[i++]);
  while (j < b.length) out.push(b[j++]);
  return out;
}`;

export const mergeSort2: Question[] = [
  {
    ...base,
    id: "merge-sort-2-split-order",
    prompt: {
      id: "slice(a, b) menyalin elemen dari index a sampai sebelum b. Tulis semua output program, satu baris per console.log().",
      en: "slice(a, b) copies the elements from index a up to, not including, b. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Setiap pemanggilan mencetak bagiannya dulu, lalu menyelesaikan seluruh sisi kiri sebelum mulai sisi kanan. Jadi 5 dan 2 dicetak sebelum 8 1. Kesalahan umum adalah mencetak level demi level.",
      en: "Each call prints its own part first, then finishes the whole left side before starting the right side. So 5 and 2 are printed before 8 1. A common mistake is to print level by level.",
    },
    task: {
      type: "output",
      code: `function split(items: number[]): void {
  console.log(items.join(" "));
  if (items.length <= 1) return;
  const mid = Math.floor(items.length / 2);
  split(items.slice(0, mid));
  split(items.slice(mid));
}
split([5, 2, 8, 1]);`,
    },
  },
  {
    ...base,
    id: "merge-sort-2-halves",
    prompt: {
      id: "Merge sort membagi [5, 3, 9, 1, 7] dengan mid = Math.floor(length / 2). Bagian kiri adalah index 0 sampai sebelum mid, sisanya bagian kanan. Jawab kedua pertanyaan.",
      en: "Merge sort splits [5, 3, 9, 1, 7] with mid = Math.floor(length / 2). The left part is index 0 up to, not including, mid, and the rest is the right part. Answer both questions.",
    },
    choices: [
      {
        prompt: { id: "Dua bagian pertama", en: "The first two parts" },
        options: options("[5, 3, 9] | [1, 7]", "[5, 3] | [9, 1, 7]", "[1, 3] | [5, 7, 9]"),
      },
      {
        prompt: { id: "Dua array yang digabung pada merge terakhir", en: "The two arrays joined by the last merge" },
        options: options("[3, 5] | [1, 7, 9]", "[5, 3] | [9, 1, 7]", "[1, 3] | [5, 7, 9]"),
      },
    ],
    explanation: {
      id: "mid = 2, jadi kiri berisi 2 elemen dan kanan 3 elemen. Sebelum merge terakhir, masing-masing bagian sudah diurutkan sendiri, tanpa bertukar elemen dengan bagian lain.",
      en: "mid = 2, so the left part has 2 elements and the right has 3. Before the last merge each part has been sorted on its own, without swapping elements with the other part.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "merge-sort-2-write",
    prompt: {
      id: "merge(a, b) sudah jadi dan menggabungkan dua array terurut. Lengkapi mergeSort(items) agar mengembalikan array baru yang terurut naik, memakai rekursi dan merge. Array boleh kosong, berisi duplikat, atau angka negatif.",
      en: "merge(a, b) is ready and joins two sorted arrays. Complete mergeSort(items) so that it returns a new ascending array, using recursion and merge. The array may be empty or contain duplicates or negative numbers.",
    },
    starter: `${merge}

function mergeSort(items: number[]): number[] {
  return items;
}`,
    solution: `${merge}

function mergeSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  return merge(mergeSort(items.slice(0, mid)), mergeSort(items.slice(mid)));
}`,
    explanation: {
      id: "Base case adalah array berisi 0 atau 1 elemen, karena sudah terurut. Selain itu, urutkan kedua setengah lalu gabungkan. Base case yang hanya memeriksa length === 1 tidak pernah berhenti untuk array kosong.",
      en: "The base case is an array with 0 or 1 element, because it is already sorted. Otherwise sort both halves and merge them. A base case that only checks length === 1 never stops for an empty array.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mergeSort([5, 2, 4, 1])", expected: "[1, 2, 4, 5]" },
        { call: "mergeSort([3, 1, 2])", expected: "[1, 2, 3]" },
        { call: "mergeSort([])", expected: "[]", hidden: true },
        { call: "mergeSort([7])", expected: "[7]", hidden: true },
        { call: "mergeSort([2, -1, 2, 10, -1])", expected: "[-1, -1, 2, 2, 10]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-2-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Baris itu berjalan di beberapa pemanggilan, dihitung sesuai urutan selesainya.",
      en: "Fill in the variables right after the given line has run. The line runs in several calls, counted in the order they reach it.",
    },
    explanation: {
      id: "Merge pertama terjadi pada pasangan kiri [4, 1], lalu pasangan kanan [3, 2], dan merge seluruh array paling akhir. Saat baris itu berjalan, left dan right sudah terurut.",
      en: "The first merge happens on the left pair [4, 1], then on the right pair [3, 2], and the merge of the whole array comes last. When that line runs, left and right are already sorted.",
    },
    task: {
      type: "trace",
      code: `${merge}

function mergeSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, mid));
  const right = mergeSort(items.slice(mid));
  const result = merge(left, right);
  return result;
}
mergeSort([4, 1, 3, 2]);`,
      checkpoints: [
        { line: 20, visit: 1, variables: ["left", "right", "result"] },
        { line: 20, visit: 2, variables: ["result"] },
        { line: 20, visit: 3, variables: ["left", "right", "result"] },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-2-merge-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 8, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap log mewakili satu merge, dan setiap merge menyatukan dua bagian menjadi satu. Dari n bagian berisi satu elemen dibutuhkan n - 1 merge. Ini jumlah merge, bukan total kerjanya: total elemen yang digabung tumbuh n log n.",
      en: "Each log stands for one merge, and each merge turns two parts into one. Going from n one-element parts takes n - 1 merges. This is the number of merges, not their total work: the total elements merged grows as n log n.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  if (n <= 1) return;
  const mid = Math.floor(n / 2);
  work(mid);
  work(n - mid);
  console.log("merge", n);
}`,
      call: "work(n)",
      n: 8,
      formula: "n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "merge-sort-2-cost",
    prompt: {
      id: "Merge sort ini membuat salinan dengan slice dan array baru di setiap merge. Untuk n elemen, pilih batas paling ketat. Memori tambahan mencakup salinan, array hasil, dan call stack yang ada pada saat yang sama, tidak termasuk input.",
      en: "This merge sort makes copies with slice and a new array in every merge. For n elements, pick the tightest bound. Extra memory includes the copies, result arrays and call stack that exist at the same time, not the input.",
    },
    choices: [
      { prompt: { id: "Waktu worst case", en: "Worst case time" }, options: options("O(n)", "O(n log n)", "O(n²)") },
      { prompt: { id: "Waktu untuk input yang sudah terurut", en: "Time for already sorted input" }, options: options("O(n)", "O(n log n)", "O(n²)") },
      { prompt: { id: "Memori tambahan", en: "Extra memory" }, options: options("O(1)", "O(n)", "O(n²)") },
    ],
    explanation: {
      id: "Ada sekitar log n level dan tiap level memproses n elemen, apa pun urutan inputnya. Array yang dipakai di satu jalur rekursi berukuran n, n/2, n/4, dan seterusnya, sehingga totalnya tetap O(n).",
      en: "There are about log n levels and each level handles n elements, whatever the input order is. The arrays held along one recursion path have sizes n, n/2, n/4 and so on, so the total stays O(n).",
    },
    task: { type: "choice", answers: [1, 1, 1] },
  },
];

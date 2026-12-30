import type { Question } from "../types";

const base = { version: 1, level: "heap-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
/** A ready min-heap. `before(a, b)` says that `a` leaves first. */
const heap = `class Heap<T> {
  items: T[] = [];
  constructor(private before: (a: T, b: T) => boolean) {}
  size(): number { return this.items.length; }
  peek(): T { return this.items[0]; }
  push(value: T): void {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (!this.before(value, items[parent])) break;
      items[i] = items[parent];
      i = parent;
    }
    items[i] = value;
  }
  pop(): T {
    const items = this.items;
    const top = items[0];
    const last = items[items.length - 1];
    items.pop();
    let i = 0;
    while (2 * i + 1 < items.length) {
      let child = 2 * i + 1;
      if (child + 1 < items.length && this.before(items[child + 1], items[child])) child++;
      if (!this.before(items[child], last)) break;
      items[i] = items[child];
      i = child;
    }
    if (items.length > 0) items[i] = last;
    return top;
  }
}`;
const helper = {
  id: "Class Heap sudah tersedia: new Heap(before), push, pop, peek, size. before(a, b) bernilai true jika a harus keluar lebih dulu.",
  en: "The Heap class is ready: new Heap(before), push, pop, peek, size. before(a, b) is true when a must leave first.",
};

export const heap2: Question[] = [
  {
    ...base,
    id: "heap-2-which-heap",
    prompt: {
      id: "Kamu ingin menyimpan k angka terbesar dari aliran n angka, dengan k jauh lebih kecil daripada n. Heap-nya tidak boleh berisi lebih dari k angka setelah tiap angka diproses. Pilih jawaban terbaik.",
      en: "You want to keep the k largest numbers from a stream of n numbers, with k much smaller than n. The heap may hold no more than k numbers after each number is processed. Pick the best answers.",
    },
    choices: [
      { prompt: { id: "Jenis heap", en: "Kind of heap" }, options: options("max-heap", "min-heap") },
      {
        prompt: { id: "Total waktu worst case", en: "Total worst case time" },
        options: options("O(n log k)", "O(k log n)", "O(log k)"),
      },
    ],
    explanation: {
      id: "Yang perlu dibuang adalah angka terkecil di antara yang disimpan, dan min-heap menaruhnya di root. Setiap angka paling banyak memicu satu push dan satu pop pada heap berukuran k, jadi O(n log k).",
      en: "The one to throw away is the smallest of the kept numbers, and a min-heap keeps it at the root. Each number causes at most one push and one pop on a heap of size k, so O(n log k).",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "heap-2-top-two",
    prompt: {
      id: `${helper.id} Program ini menyimpan dua angka terbesar. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
      en: `${helper.en} This program keeps the two largest numbers. Fill in the variables right after the given line has run.`,
    },
    explanation: {
      id: "Setelah setiap putaran, heap berisi paling banyak dua angka terbesar sejauh ini, dan items[0] adalah yang lebih kecil. Setelah 5, 1, 8 isinya 5 dan 8. Angka 3 langsung terbuang, lalu 9 mengusir 5.",
      en: "After every turn the heap holds at most the two largest numbers so far, and items[0] is the smaller one. After 5, 1, 8 it holds 5 and 8. The 3 is thrown out at once, then 9 pushes out 5.",
    },
    task: {
      type: "trace",
      code: `${heap}
const top = new Heap<number>((a, b) => a < b);
for (const x of [5, 1, 8, 3, 9]) {
  top.push(x);
  if (top.size() > 2) top.pop();
  const smallest = top.items[0];
}`,
      checkpoints: [
        { line: 38, visit: 1, variables: ["x", "smallest"] },
        { line: 38, visit: 3, variables: ["x", "smallest"] },
        { line: 38, visit: 4, variables: ["x", "smallest"] },
        { line: 38, visit: 5, variables: ["x", "smallest"] },
      ],
    },
  },
  {
    ...base,
    id: "heap-2-k-largest",
    prompt: {
      id: `${helper.id} Lengkapi kLargest(nums, k) yang mengembalikan k angka terbesar, diurutkan dari terbesar. Duplikat dihitung terpisah. Jika k lebih besar daripada panjang nums, kembalikan semua angka. Jika k = 0, kembalikan array kosong.`,
      en: `${helper.en} Complete kLargest(nums, k), which returns the k largest numbers, ordered from the largest. Duplicates count separately. If k is larger than the length of nums, return all numbers. If k = 0, return an empty array.`,
    },
    starter: `${heap}

function kLargest(nums: number[], k: number): number[] {
  return [];
}`,
    solution: `${heap}

function kLargest(nums: number[], k: number): number[] {
  const top = new Heap<number>((a, b) => a < b);
  for (const x of nums) {
    top.push(x);
    if (top.size() > k) top.pop();
  }
  const result: number[] = [];
  while (top.size() > 0) result.push(top.pop());
  return result.reverse();
}`,
    explanation: {
      id: "Masukkan setiap angka ke min-heap dan buang root begitu ukurannya melebihi k. Sisanya adalah k terbesar. pop memberi dari yang terkecil, jadi hasilnya perlu dibalik.",
      en: "Push every number into a min-heap and drop the root once the size exceeds k. What remains are the k largest. pop gives them from the smallest, so the result must be reversed.",
    },
    task: {
      type: "code",
      tests: [
        { call: "kLargest([4, 9, 1, 7], 2)", expected: "[9, 7]" },
        { call: "kLargest([3, 3, 2], 2)", expected: "[3, 3]" },
        { call: "kLargest([], 3)", expected: "[]", hidden: true },
        { call: "kLargest([5, 1], 0)", expected: "[]", hidden: true },
        { call: "kLargest([-8, -2, -5], 10)", expected: "[-2, -5, -8]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "heap-2-jobs",
    prompt: {
      id: `${helper.id} Tulis semua output program, satu baris per console.log().`,
      en: `${helper.en} Write everything the program prints, one line per console.log().`,
    },
    explanation: {
      id: "Angka prioritas kecil keluar lebih dulu, dan seri diputuskan oleh urutan datang. mail keluar lebih dulu, lalu log masuk dengan prioritas 1 dan mendahului backup serta report.",
      en: "A smaller priority number leaves first, and ties are broken by arrival order. mail leaves first, then log arrives with priority 1 and goes ahead of backup and report.",
    },
    task: {
      type: "output",
      code: `${heap}
type Job = { name: string; priority: number; order: number };
const jobs = new Heap<Job>((a, b) =>
  a.priority < b.priority || (a.priority === b.priority && a.order < b.order));
jobs.push({ name: "backup", priority: 3, order: 1 });
jobs.push({ name: "mail", priority: 1, order: 2 });
jobs.push({ name: "report", priority: 3, order: 3 });
console.log(jobs.pop().name);
jobs.push({ name: "log", priority: 1, order: 4 });
while (jobs.size() > 0) console.log(jobs.pop().name);`,
    },
  },
  {
    ...base,
    id: "heap-2-merge-cost",
    prompt: {
      id: `${helper.id} Menggabungkan dua file berbiaya jumlah ukurannya, dan hasilnya adalah file baru sebesar itu. Lengkapi mergeCost(sizes) yang mengembalikan total biaya minimum untuk menggabungkan semua file menjadi satu. Ukuran bernilai positif. Untuk nol atau satu file, biayanya 0.`,
      en: `${helper.en} Merging two files costs the sum of their sizes, and the result is a new file of that size. Complete mergeCost(sizes), which returns the minimum total cost to merge all files into one. Sizes are positive. With zero or one file, the cost is 0.`,
    },
    starter: `${heap}

function mergeCost(sizes: number[]): number {
  return 0;
}`,
    solution: `${heap}

function mergeCost(sizes: number[]): number {
  const files = new Heap<number>((a, b) => a < b);
  for (const size of sizes) files.push(size);
  let total = 0;
  while (files.size() > 1) {
    const merged = files.pop() + files.pop();
    total += merged;
    files.push(merged);
  }
  return total;
}`,
    explanation: {
      id: "Selalu gabungkan dua file terkecil yang ada saat itu, termasuk file hasil gabungan. Mengurutkan sekali di awal lalu menggabungkan dari kiri salah, karena file hasil bisa lebih besar daripada file yang tersisa.",
      en: "Always merge the two smallest files that exist at that moment, merged files included. Sorting once and merging from the left is wrong, because a merged file can be larger than the files still waiting.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mergeCost([1, 2, 3, 4])", expected: "19" },
        { call: "mergeCost([10, 20])", expected: "30" },
        { call: "mergeCost([])", expected: "0", hidden: true },
        { call: "mergeCost([9])", expected: "0", hidden: true },
        { call: "mergeCost([5, 5, 5, 5])", expected: "40", hidden: true },
        { call: "mergeCost([8, 1, 6, 2, 7])", expected: "51", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "heap-2-costs",
    prompt: {
      id: "Priority queue berisi n elemen. Bandingkan dua cara menyimpannya: array tanpa urutan (push di akhir, cari minimum dengan memeriksa semua) dan min-heap. Pilih biaya worst case mengambil dan membuang minimum.",
      en: "A priority queue holds n elements. Compare two ways to store it: an unordered array (push at the end, find the minimum by checking everything) and a min-heap. Pick the worst case cost of taking out the minimum.",
    },
    choices: [
      { prompt: { id: "Array tanpa urutan", en: "Unordered array" }, options: options("O(1)", "O(log n)", "O(n)") },
      { prompt: { id: "Min-heap", en: "Min-heap" }, options: options("O(1)", "O(log n)", "O(n)") },
    ],
    explanation: {
      id: "Array tanpa urutan harus memeriksa semua elemen untuk menemukan minimum. Heap sudah tahu minimum ada di root, tetapi membuangnya butuh memperbaiki satu jalur setinggi log n. Melihat saja tanpa membuang baru O(1).",
      en: "An unordered array has to check every element to find the minimum. A heap already has it at the root, but removing it means repairing one path of height log n. Only peeking without removing is O(1).",
    },
    task: { type: "choice", answers: [2, 1] },
  },
];

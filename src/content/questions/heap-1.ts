import type { Question } from "../types";

const base = { version: 1, level: "heap-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const popRules = {
  id: "Elemen terakhir dipindah ke root, lalu selama ia lebih besar daripada anak terkecilnya, tukar dengan anak itu. Jika kedua anak sama, pilih anak kiri.",
  en: "The last element moves to the root, then while it is larger than its smallest child, swap it with that child. If both children are equal, pick the left one.",
};

export const heap1: Question[] = [
  {
    ...base,
    id: "heap-1-property",
    prompt: {
      id: "Min-heap disimpan dalam array dengan index mulai 0. Anak node i ada di 2i + 1 dan 2i + 2. Jawab kedua pertanyaan.",
      en: "A min-heap is stored in an array with indexes starting at 0. The children of node i are at 2i + 1 and 2i + 2. Answer both questions.",
    },
    choices: [
      {
        prompt: { id: "Array mana yang merupakan min-heap?", en: "Which array is a min-heap?" },
        options: options("[1, 5, 3, 4, 6]", "[1, 3, 2, 7, 4]", "[2, 1, 3, 4, 5]"),
      },
      {
        prompt: { id: "Index parent dari index 6", en: "Index of the parent of index 6" },
        options: options("1", "2", "3"),
      },
    ],
    explanation: {
      id: "Di [1, 3, 2, 7, 4] setiap parent tidak lebih besar daripada anaknya, walaupun array-nya tidak terurut. Parent index i adalah floor((i - 1) / 2), jadi untuk 6 hasilnya 2.",
      en: "In [1, 3, 2, 7, 4] no parent is larger than its children, although the array is not sorted. The parent of index i is floor((i - 1) / 2), which gives 2 for 6.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "heap-1-sift-up",
    prompt: {
      id: "Angka 1 dimasukkan ke min-heap. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "The number 1 is inserted into a min-heap. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "1 mulai di index 5, naik ke index 2, lalu ke root. Setiap tukar hanya melibatkan node dan parent-nya, jadi elemen di cabang lain tidak bergerak.",
      en: "The 1 starts at index 5, climbs to index 2, then to the root. Each swap involves only a node and its parent, so elements on other branches do not move.",
    },
    task: {
      type: "trace",
      code: `const heap = [2, 5, 4, 9, 6];
heap.push(1);
let i = heap.length - 1;
while (i > 0) {
  const parent = Math.floor((i - 1) / 2);
  if (heap[parent] <= heap[i]) break;
  const t = heap[i];
  heap[i] = heap[parent];
  heap[parent] = t;
  i = parent;
}`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["i", "heap"] },
        { line: 10, visit: 1, variables: ["i", "heap"] },
        { line: 10, visit: 2, variables: ["i", "heap"] },
      ],
    },
  },
  {
    ...base,
    id: "heap-1-check",
    prompt: {
      id: "Lengkapi isMinHeap(a) yang mengembalikan true jika array a memenuhi aturan min-heap: setiap elemen tidak lebih besar daripada anak-anaknya di index 2i + 1 dan 2i + 2. Nilai sama diperbolehkan. Array boleh kosong atau berisi angka negatif.",
      en: "Complete isMinHeap(a), which returns true when the array a follows the min-heap rule: no element is larger than its children at indexes 2i + 1 and 2i + 2. Equal values are allowed. The array may be empty or contain negative numbers.",
    },
    starter: `function isMinHeap(a: number[]): boolean {
  return false;
}`,
    solution: `function isMinHeap(a: number[]): boolean {
  for (let i = 1; i < a.length; i++) {
    if (a[Math.floor((i - 1) / 2)] > a[i]) return false;
  }
  return true;
}`,
    explanation: {
      id: "Lebih mudah memeriksa setiap anak terhadap parent-nya, karena semua index dari 1 punya tepat satu parent. Memeriksa apakah array terurut salah: banyak heap yang tidak terurut.",
      en: "It is easiest to check every child against its parent, because each index from 1 has exactly one parent. Checking that the array is sorted is wrong: many heaps are not sorted.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isMinHeap([1, 3, 2, 4])", expected: "true" },
        { call: "isMinHeap([3, 1, 2])", expected: "false" },
        { call: "isMinHeap([])", expected: "true", hidden: true },
        { call: "isMinHeap([7, 7, 7])", expected: "true", hidden: true },
        { call: "isMinHeap([-5, -2, -4, 0, -1])", expected: "true", hidden: true },
        { call: "isMinHeap([1, 2, 3, 4, 5, 6, 2])", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "heap-1-pop-output",
    prompt: {
      id: `Program ini membuang nilai terkecil dari min-heap. ${popRules.id} Tulis semua output program.`,
      en: `This program removes the smallest value from a min-heap. ${popRules.en} Write everything the program prints.`,
    },
    explanation: {
      id: "Root 1 keluar dan 8 pindah ke root. 8 ditukar dengan 2, lalu dengan 5. Elemen terakhir yang naik ke root bukan elemen terkecil berikutnya, jadi ia harus turun.",
      en: "The root 1 leaves and 8 moves to the root. The 8 swaps with 2, then with 5. The last element that moves to the root is not the next smallest, so it has to sink.",
    },
    task: {
      type: "output",
      code: `const heap = [1, 4, 2, 7, 9, 5, 8];
console.log(heap[0]);
heap[0] = heap[heap.length - 1];
heap.pop();
let i = 0;
while (2 * i + 1 < heap.length) {
  let child = 2 * i + 1;
  if (child + 1 < heap.length && heap[child + 1] < heap[child]) child++;
  if (heap[i] <= heap[child]) break;
  const t = heap[i];
  heap[i] = heap[child];
  heap[child] = t;
  i = child;
}
console.log(heap.join(" "));`,
    },
  },
  {
    ...base,
    id: "heap-1-height",
    prompt: {
      id: "Elemen baru di index n - 1 lebih kecil daripada semua elemen lain, jadi naik sampai root. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 16, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "A new element at index n - 1 is smaller than all others, so it climbs to the root. Count only the console.log() calls when work(n) is called once. How many are there for n = 16, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap langkah naik satu level, dan index n - 1 berada di level floor(log n). Untuk n = 16 jalurnya 15, 7, 3, 1, jadi 4 log. Itu sebabnya push berharga O(log n).",
      en: "Each step climbs one level, and index n - 1 is on level floor(log n). For n = 16 the path is 15, 7, 3, 1, so 4 logs. That is why push costs O(log n).",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  let i = n - 1;
  while (i > 0) {
    console.log(i);
    i = Math.floor((i - 1) / 2);
  }
}`,
      call: "work(n)",
      n: 16,
      formula: "floor(log n)",
      growth: "logarithmic",
    },
  },
  {
    ...base,
    id: "heap-1-pop",
    prompt: {
      id: `Lengkapi pop(heap) untuk min-heap dalam array. Fungsi ini membuang dan mengembalikan nilai terkecil, lalu memperbaiki heap di tempat. ${popRules.id} Untuk heap kosong, kembalikan undefined dan biarkan array kosong.`,
      en: `Complete pop(heap) for a min-heap stored in an array. It removes and returns the smallest value, then repairs the heap in place. ${popRules.en} For an empty heap, return undefined and leave the array empty.`,
    },
    starter: `function pop(heap: number[]): number | undefined {
  return heap[0];
}`,
    solution: `function pop(heap: number[]): number | undefined {
  if (heap.length <= 1) return heap.pop();
  const top = heap[0];
  heap[0] = heap[heap.length - 1];
  heap.pop();
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let child = 2 * i + 1;
    if (child + 1 < heap.length && heap[child + 1] < heap[child]) child++;
    if (heap[i] <= heap[child]) break;
    const t = heap[i];
    heap[i] = heap[child];
    heap[child] = t;
    i = child;
  }
  return top;
}`,
    explanation: {
      id: "Kasus 0 atau 1 elemen cukup dengan pop biasa. Jika tidak, simpan root, pindahkan elemen terakhir ke atas, lalu turunkan ke anak terkecil. Menukar dengan anak yang lebih besar merusak aturan heap.",
      en: "With 0 or 1 element a plain pop is enough. Otherwise save the root, move the last element to the top, then sink it toward the smallest child. Swapping with the larger child breaks the heap rule.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((h) => [pop(h), h])([1, 3, 2])", expected: "[1, [2, 3]]" },
        { call: "((h) => [pop(h), h])([2, 4, 3, 8, 5])", expected: "[2, [3, 4, 5, 8]]" },
        { call: "((h) => [pop(h), h])([])", expected: "[undefined, []]", hidden: true },
        { call: "((h) => [pop(h), h])([6])", expected: "[6, []]", hidden: true },
        { call: "((h) => [pop(h), h])([-3, 0, 0, 5, 6, 7])", expected: "[-3, [0, 5, 0, 7, 6]]", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "heap-1-children",
    prompt: {
      id: "Program ini mencetak anak dari beberapa node. Tulis semua output program.",
      en: "This program prints the children of some nodes. Write everything the program prints.",
    },
    ...varying(
      [2, 3],
      (int) => [int(1, 9), int(3, 6)],
      ([a, d]) => ({
        explanation: {
          id: `Anak index i ada di 2i + 1 dan 2i + 2, asalkan index itu masih di dalam array. Node index 1 punya dua anak, index 2 hanya punya anak di index 5, dan index 3 tidak punya anak. Jadi baris output terakhir hanya berisi ${a + d + 2} dan titik dua.`,
          en: `The children of index i are at 2i + 1 and 2i + 2, as long as that index is inside the array. Index 1 has two children, index 2 only has a child at index 5, and index 3 has none. So the last output line holds only ${a + d + 2} and the colon.`,
        },
        task: {
          type: "output",
          code: `const heap = [${a}, ${a + d}, ${a + 1}, ${a + d + 2}, ${a + d + 3}, ${a + 4}];
for (const i of [1, 2, 3]) {
  let line = heap[i] + ":";
  for (let c = 2 * i + 1; c <= 2 * i + 2 && c < heap.length; c++) {
    line += " " + heap[c];
  }
  console.log(line);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "heap-1-levels",
    prompt: {
      id: "Program ini mencetak heap per level tree, satu baris per level. Tulis semua output program.",
      en: "This program prints a heap level by level, one line per tree level. Write everything the program prints.",
    },
    ...varying(
      [4, 2],
      (int) => [int(1, 20), int(1, 4)],
      ([a, d]) => ({
        explanation: {
          id: `Level berisi 1, 2, lalu 4 node, berurutan di array. Level terakhir hanya terisi 3 node karena array habis. Di level itu ${a + d + 5} ditulis sebelum ${a + 3}, karena heap tidak mengurutkan isi satu level.`,
          en: `The levels hold 1, 2, then 4 nodes, one after another in the array. The last level has only 3 nodes because the array ends. In that level ${a + d + 5} comes before ${a + 3}, because a heap does not sort a level.`,
        },
        task: {
          type: "output",
          code: `const heap = [${a}, ${a + 2}, ${a + 1}, ${a + d + 5}, ${a + 3}, ${a + 4}];
let start = 0;
let width = 1;
while (start < heap.length) {
  console.log(heap.slice(start, start + width).join(" "));
  start += width;
  width *= 2;
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "heap-1-positions",
    prompt: {
      id: "Sebuah min-heap berisi 7 angka berbeda di index 0 sampai 6. Kamu hanya tahu bahwa aturan min-heap dipenuhi. Di mana dua angka ini bisa berada?",
      en: "A min-heap holds 7 different numbers at indexes 0 to 6. You only know that the min-heap rule holds. Where can these two numbers be?",
    },
    choices: [
      {
        prompt: { id: "Angka terkecil kedua", en: "The second smallest number" },
        options: [
          { id: "Pasti di index 1", en: "Always at index 1" },
          { id: "Di index 1 atau 2", en: "At index 1 or 2" },
          { id: "Di index mana saja dari 1 sampai 6", en: "At any index from 1 to 6" },
        ],
      },
      {
        prompt: { id: "Angka terbesar", en: "The largest number" },
        options: [
          { id: "Pasti di index 6", en: "Always at index 6" },
          { id: "Di index 5 atau 6", en: "At index 5 or 6" },
          { id: "Di index 3, 4, 5, atau 6", en: "At index 3, 4, 5 or 6" },
        ],
      },
    ],
    explanation: {
      id: "Parent angka terkecil kedua hanya bisa root, jadi ia anak root: index 1 atau 2. Angka terbesar tidak boleh punya anak, jadi ia salah satu leaf, index 3 sampai 6. Heap tidak menentukan urutan antar cabang.",
      en: "The parent of the second smallest number can only be the root, so it is a child of the root: index 1 or 2. The largest number cannot have a child, so it is one of the leaves, index 3 to 6. A heap does not order one branch against another.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "heap-1-skip-branch",
    prompt: {
      id: "Program ini menjumlahkan angka di min-heap yang lebih kecil daripada limit, dan juga menghitung berapa elemen yang dibacanya. Tulis semua output program.",
      en: "This program adds up the numbers in a min-heap that are smaller than limit, and also counts how many elements it reads. Write everything the program prints.",
    },
    ...varying(
      [2, 2, 5],
      (int) => [int(1, 9), int(1, 4), int(2, 6)],
      ([a, g, k]) => {
        const limit = a + k * g;
        const total = k > 3 ? 3 * a + 5 * g : k > 2 ? 2 * a + 2 * g : a;
        const reads = k > 2 ? 5 : 3;
        return {
          explanation: {
            id: `Jika sebuah node tidak lebih kecil daripada ${limit}, semua di bawahnya juga tidak, jadi cabang itu dilewati. ${a + 6 * g} dibaca tetapi kedua anaknya tidak. Jumlahnya: ${total}. Elemen yang dibaca: ${reads} dari 7.`,
            en: `If a node is not smaller than ${limit}, nothing below it is either, so that branch is skipped. ${a + 6 * g} is read but its two children are not. The sum is ${total}. Elements read: ${reads} of 7.`,
          },
          task: {
            type: "output",
            code: `const heap = [${a}, ${a + 6 * g}, ${a + 2 * g}, ${a + 8 * g}, ${a + 9 * g}, ${a + 3 * g}, ${a + 7 * g}];
let reads = 0;
function count(i: number, limit: number): number {
  if (i >= heap.length) return 0;
  reads++;
  if (heap[i] >= limit) return 0;
  return heap[i] + count(2 * i + 1, limit) + count(2 * i + 2, limit);
}
console.log(count(0, ${limit}));
console.log(reads);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "heap-1-build",
    prompt: {
      id: "Heap dibangun dari array kosong dengan memasukkan angka satu per satu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "A heap is built from an empty array by inserting numbers one at a time. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    ...varying(
      [1, 1],
      (int) => [int(1, 9), int(1, 4)],
      ([a, g]) => ({
        explanation: {
          id: `Setiap angka baru hanya naik lewat jalur parent-nya sendiri. ${a} naik dua level sampai root. ${a + 6 * g} tetap di index 4 karena parent-nya ${a + 2 * g} lebih kecil, sehingga array akhirnya tidak terurut.`,
          en: `Each new number only climbs along its own path of parents. ${a} climbs two levels to the root. ${a + 6 * g} stays at index 4 because its parent ${a + 2 * g} is smaller, so the final array is not sorted.`,
        },
        task: {
          type: "trace",
          code: `const heap: number[] = [];
let pushed = 0;
for (const x of [${a + 2 * g}, ${a + 7 * g}, ${a + 4 * g}, ${a}, ${a + 6 * g}]) {
  let i = heap.push(x) - 1;
  while (i > 0) {
    const p = Math.floor((i - 1) / 2);
    if (heap[p] <= heap[i]) break;
    const t = heap[i];
    heap[i] = heap[p];
    heap[p] = t;
    i = p;
  }
  pushed++;
}`,
          checkpoints: [
            { line: 13, visit: 3, variables: ["heap"] },
            { line: 13, visit: 4, variables: ["heap"] },
            { line: 13, visit: 5, variables: ["heap"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "heap-1-remove-middle",
    prompt: {
      id: "Program ini membuang elemen di index 3, bukan root. Elemen terakhir dipindah ke lubang itu, lalu posisinya diperbaiki. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "This program removes the element at index 3, not the root. The last element moves into that hole, then its position is repaired. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    ...varying(
      [3, 2],
      (int) => [int(1, 20), int(1, 3)],
      ([a, g]) => ({
        explanation: {
          id: `${a + 3 * g} datang dari cabang kanan ke bawah ${a + 10 * g}. Ia lebih kecil daripada parent barunya, jadi harus naik, bukan turun. Di index 1 parent-nya ${a}, sehingga berhenti. Kalau hanya menjalankan sift down, aturan heap tetap rusak.`,
          en: `${a + 3 * g} comes from the right branch to a place under ${a + 10 * g}. It is smaller than its new parent, so it must move up, not down. At index 1 the parent is ${a}, so it stops. Running only sift down would leave the heap rule broken.`,
        },
        task: {
          type: "trace",
          code: `const heap = [${a}, ${a + 10 * g}, ${a + g}, ${a + 11 * g}, ${a + 12 * g}, ${a + 2 * g}, ${a + 3 * g}];
const k = 3;
heap[k] = heap[heap.length - 1];
heap.pop();
let i = k;
while (i > 0) {
  const p = Math.floor((i - 1) / 2);
  if (heap[p] <= heap[i]) break;
  const t = heap[i];
  heap[i] = heap[p];
  heap[p] = t;
  i = p;
}
console.log(heap.join(" "));`,
          checkpoints: [
            { line: 4, visit: 1, variables: ["heap"] },
            { line: 12, visit: 1, variables: ["i", "heap"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "heap-1-why-last",
    prompt: {
      id: "Sebuah min-heap berisi n angka disimpan dalam array. Jawab dua pertanyaan ini.",
      en: "A min-heap of n numbers is stored in an array. Answer these two questions.",
    },
    choices: [
      {
        prompt: { id: "Mengapa pop memindahkan elemen terakhir ke root?", en: "Why does pop move the last element to the root?" },
        options: [
          { id: "Karena elemen terakhir pasti yang terbesar", en: "Because the last element is always the largest" },
          {
            id: "Supaya tree tetap penuh dari kiri dan hanya satu jalur yang perlu diperbaiki",
            en: "So that the tree stays filled from the left and only one path needs repair",
          },
          { id: "Karena elemen terakhir adalah yang terkecil berikutnya", en: "Because the last element is the next smallest" },
        ],
      },
      {
        prompt: {
          id: "Biaya worst case memeriksa apakah suatu angka ada di heap",
          en: "Worst case cost of checking whether some number is in the heap",
        },
        options: options("O(1)", "O(log n)", "O(n)"),
      },
    ],
    explanation: {
      id: "Membuang elemen terakhir tidak meninggalkan lubang dan tidak menggeser apa pun. Menggeser semua elemen ke depan merusak hubungan parent dan anak. Aturan heap tidak memberi tahu cabang mana berisi suatu angka, jadi pencarian bisa memeriksa semua elemen.",
      en: "Removing the last element leaves no hole and shifts nothing. Shifting all elements forward would break the parent and child links. The heap rule does not say which branch holds a number, so a search may check every element.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "heap-1-push-max",
    prompt: {
      id: "Lengkapi pushMax(heap, value) untuk max-heap dalam array, yaitu parent tidak lebih kecil daripada anaknya. Masukkan value, perbaiki heap, lalu kembalikan array-nya. Heap boleh kosong, angka boleh negatif, dan angka yang sama dengan parent tidak ditukar.",
      en: "Complete pushMax(heap, value) for a max-heap in an array, where a parent is not smaller than its children. Insert value, repair the heap, then return the array. The heap may be empty, numbers may be negative, and a number equal to its parent is not swapped.",
    },
    starter: `function pushMax(heap: number[], value: number): number[] {
  return heap;
}`,
    solution: `function pushMax(heap: number[], value: number): number[] {
  let i = heap.push(value) - 1;
  while (i > 0) {
    const p = Math.floor((i - 1) / 2);
    if (heap[p] >= heap[i]) break;
    const t = heap[i];
    heap[i] = heap[p];
    heap[p] = t;
    i = p;
  }
  return heap;
}`,
    explanation: {
      id: "Sift up-nya sama, hanya perbandingannya dibalik: tukar selama node lebih besar daripada parent. Berhenti begitu parent tidak lebih kecil.",
      en: "The sift up is the same with the comparison flipped: swap while the node is larger than its parent. Stop as soon as the parent is not smaller.",
    },
    task: {
      type: "code",
      tests: [
        { call: "pushMax([9, 5, 7], 8)", expected: "[9, 8, 7, 5]" },
        { call: "pushMax([5, 3], 10)", expected: "[10, 3, 5]" },
        { call: "pushMax([], 4)", expected: "[4]", hidden: true },
        { call: "pushMax([7, 7], 7)", expected: "[7, 7, 7]", hidden: true },
        { call: "pushMax([-4, -9], -1)", expected: "[-1, -9, -4]", hidden: true },
        { call: "pushMax([20, 15, 18, 3, 9, 11], 25)", expected: "[25, 15, 20, 3, 9, 11, 18]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "heap-1-fix-decrease",
    prompt: {
      id: "decreaseAt(heap, i, value) harus mengganti angka di index i pada min-heap dengan value yang lebih kecil atau sama, menaikkannya sampai aturan heap terpenuhi, lalu mengembalikan array. i selalu index yang ada, dan angka yang sama dengan parent tidak ditukar. Temukan dan perbaiki bug-nya.",
      en: "decreaseAt(heap, i, value) should replace the number at index i of a min-heap with a value that is smaller or equal, move it up until the heap rule holds, then return the array. i is always an existing index, and a number equal to its parent is not swapped. Find and fix the bug.",
    },
    starter: `function decreaseAt(heap: number[], i: number, value: number): number[] {
  heap[i] = value;
  while (i > 0) {
    const p = Math.floor(i / 2);
    if (heap[p] <= heap[i]) break;
    const t = heap[i];
    heap[i] = heap[p];
    heap[p] = t;
    i = p;
  }
  return heap;
}`,
    solution: `function decreaseAt(heap: number[], i: number, value: number): number[] {
  heap[i] = value;
  while (i > 0) {
    const p = Math.floor((i - 1) / 2);
    if (heap[p] <= heap[i]) break;
    const t = heap[i];
    heap[i] = heap[p];
    heap[p] = t;
    i = p;
  }
  return heap;
}`,
    explanation: {
      id: "Parent index i adalah floor((i - 1) / 2). Rumus i / 2 kebetulan benar untuk index ganjil, tetapi untuk index genap menunjuk node yang salah, misalnya index 2 menunjuk sibling-nya di index 1.",
      en: "The parent of index i is floor((i - 1) / 2). The formula i / 2 happens to be right for odd indexes, but for even indexes it points at the wrong node: index 2 points at its sibling at index 1.",
    },
    task: {
      type: "code",
      tests: [
        { call: "decreaseAt([1, 5, 8], 2, 3)", expected: "[1, 5, 3]" },
        { call: "decreaseAt([2, 4, 6, 9, 7], 4, 1)", expected: "[1, 2, 6, 9, 4]" },
        { call: "decreaseAt([5], 0, 2)", expected: "[2]", hidden: true },
        { call: "decreaseAt([1, 4, 2], 1, 0)", expected: "[0, 1, 2]", hidden: true },
        { call: "decreaseAt([3, 8, 5], 2, 3)", expected: "[3, 8, 3]", hidden: true },
        { call: "decreaseAt([-2, 0, 4, 3, 5, 9, 8], 6, -5)", expected: "[-5, 0, -2, 3, 5, 9, 4]", hidden: true },
      ],
    },
  },
];

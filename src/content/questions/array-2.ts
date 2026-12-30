import type { Question } from "../types";

const base = { version: 1, level: "array-2" };
const predict = {
  id: 'Tulis semua output program, satu baris per console.log(). join(",") menggabungkan isi array menjadi satu teks.',
  en: 'Write everything the program prints, one line per console.log(). join(",") turns the contents of an array into one string.',
};

export const array2: Question[] = [
  {
    ...base,
    id: "array-2-both-ends",
    prompt: predict,
    explanation: {
      id: "push dan pop bekerja di akhir array, unshift dan shift di awal. pop dan shift mengembalikan elemen yang dibuang, jadi a adalah 4 dan b adalah 1. Kesalahan umum adalah menukar ujung mana yang diubah.",
      en: "push and pop work at the end of the array, unshift and shift at the front. pop and shift return the removed element, so a is 4 and b is 1. The common mistake is to mix up which end changes.",
    },
    task: {
      type: "output",
      code: `const queue = [2, 3];
queue.push(4);
queue.unshift(1);
const a = queue.pop();
const b = queue.shift();
console.log(a, b);
console.log(queue.join(","));`,
    },
  },
  {
    ...base,
    id: "array-2-front-cost",
    prompt: {
      id: "Array items berisi n elemen. Mana yang perlu menggeser semua elemen lama ke index baru?",
      en: "The array items holds n elements. Which call has to move all the old elements to new indexes?",
    },
    choices: [
      {
        prompt: { id: "Pemanggilan", en: "Call" },
        options: [
          { id: "items.push(0)", en: "items.push(0)" },
          { id: "items.pop()", en: "items.pop()" },
          { id: "items.unshift(0)", en: "items.unshift(0)" },
          { id: "items[0] = 0", en: "items[0] = 0" },
        ],
      },
    ],
    explanation: {
      id: "unshift menaruh elemen di index 0, sehingga setiap elemen lama harus pindah satu posisi. Biayanya O(n). push dan pop hanya menyentuh ujung belakang, dan items[0] = 0 hanya menimpa satu nilai.",
      en: "unshift puts an element at index 0, so every old element has to move one position. It costs O(n). push and pop only touch the back end, and items[0] = 0 just overwrites one value.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "array-2-slice-splice",
    prompt: predict,
    explanation: {
      id: "slice(1, 3) menyalin index 1 dan 2 tanpa mengubah array asal. splice(1, 2) membuang 2 elemen mulai index 1 dari array asal dan mengembalikannya. Angka kedua pada slice adalah index akhir, sedangkan pada splice adalah jumlah elemen.",
      en: "slice(1, 3) copies indexes 1 and 2 and leaves the original array alone. splice(1, 2) removes 2 elements from index 1 of the original array and returns them. The second number of slice is an end index, while in splice it is a count.",
    },
    task: {
      type: "output",
      code: `const nums = [10, 20, 30, 40];
const part = nums.slice(1, 3);
console.log(part.join(","));
console.log(nums.join(","));
const cut = nums.splice(1, 2);
console.log(cut.join(","));
console.log(nums.join(","));`,
    },
  },
  {
    ...base,
    id: "array-2-remove-loop",
    prompt: {
      id: "Kode ini ingin membuang semua 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This code tries to remove every 0. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "Setelah splice, elemen di kanan bergeser ke index i, lalu i++ melewatinya. Akibatnya 0 kedua tidak pernah diperiksa dan tetap ada. Perbaikannya adalah menelusuri mundur, atau tidak menaikkan i setelah membuang.",
      en: "After splice, the element to the right moves into index i, and then i++ skips it. So the second 0 is never checked and stays. The fix is to walk backward, or not to increase i after removing.",
    },
    task: {
      type: "trace",
      code: `const list = [5, 0, 0, 7];
for (let i = 0; i < list.length; i++) {
  if (list[i] === 0) {
    list.splice(i, 1);
  }
}
console.log(list.length);`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["i", "list"] },
        { line: 3, visit: 3, variables: ["i", "list"] },
        { line: 7, visit: 1, variables: ["list"] },
      ],
    },
  },
  {
    ...base,
    id: "array-2-shallow-copy",
    prompt: predict,
    explanation: {
      id: "Spread hanya menyalin array luar. Array di dalamnya masih dipakai bersama, jadi copy[0].push(9) terlihat dari grid. Mengganti copy[1] atau menambah elemen ke copy hanya mengubah array luar milik copy.",
      en: "Spread copies only the outer array. The inner arrays are still shared, so copy[0].push(9) is visible through grid. Replacing copy[1] or adding an element to copy changes only the outer array of copy.",
    },
    task: {
      type: "output",
      code: `function change(table: number[][]) {
  table[0].push(9);
  table[1] = [7];
  table.push([8]);
}
const grid = [[1], [2]];
const copy = [...grid];
change(copy);
console.log(grid.length, copy.length);
console.log(grid[0].join(","));
console.log(grid[1].join(","));`,
    },
  },
  {
    ...base,
    id: "array-2-remove-negatives",
    prompt: {
      id: "Tulis removeNegatives(values) yang membuang semua angka di bawah 0 dari array yang diberikan. Ubah array itu sendiri, jangan membuat array baru sebagai pengganti. Urutan angka lain tetap sama, 0 tidak dibuang, dan function tidak perlu mengembalikan apa pun.",
      en: "Write removeNegatives(values), which removes every number below 0 from the given array. Change that array itself, do not build a new one to replace it. The other numbers keep their order, 0 stays, and the function does not need to return anything.",
    },
    starter: `function removeNegatives(values: number[]): void {

}`,
    solution: `function removeNegatives(values: number[]): void {
  for (let i = values.length - 1; i >= 0; i--) {
    if (values[i] < 0) values.splice(i, 1);
  }
}`,
    explanation: {
      id: "Menelusuri mundur aman, karena splice hanya menggeser elemen yang sudah diperiksa. Mengisi values dengan array baru di dalam function tidak mengubah array milik pemanggil.",
      en: "Walking backward is safe, because splice only moves elements that were already checked. Assigning a new array to values inside the function does not change the caller's array.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => { removeNegatives(a); return a; })([3, -1, 4])", expected: "[3, 4]" },
        { call: "((a) => { removeNegatives(a); return a; })([1, 2])", expected: "[1, 2]" },
        { call: "((a) => { removeNegatives(a); return a; })([-1, -2, 5, -3, -4])", expected: "[5]", hidden: true },
        { call: "((a) => { removeNegatives(a); return a; })([0, -5, 0])", expected: "[0, 0]", hidden: true },
        { call: "((a) => { removeNegatives(a); return a; })([])", expected: "[]", hidden: true },
      ],
    },
  },
];

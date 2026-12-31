import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "array-2-insert-middle",
    prompt: {
      id: 'splice(i, 0, x) tidak membuang apa pun dan menyisipkan x di index i. Tulis semua output program, satu baris per console.log(). join(",") menggabungkan isi array menjadi satu teks.',
      en: 'splice(i, 0, x) removes nothing and inserts x at index i. Write everything the program prints, one line per console.log(). join(",") turns the contents of an array into one string.',
    },
    ...varying(
      [2, 5, 8, 14, 23],
      (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 19), int(20, 29)],
      ([a, b, c, x, y]) => ({
        explanation: {
          id: `Menyisipkan ${x} di index 1 mendorong ${b} dan ${c} ke kanan, jadi index 2 sekarang berisi ${b}. Sisipan kedua memakai index 3 pada array yang sudah berubah, sehingga ${y} masuk di antara ${b} dan ${c}.`,
          en: `Inserting ${x} at index 1 pushes ${b} and ${c} to the right, so index 2 now holds ${b}. The second insert uses index 3 of the changed array, so ${y} goes between ${b} and ${c}.`,
        },
        task: {
          type: "output",
          code: `const nums = [${a}, ${b}, ${c}];
nums.splice(1, 0, ${x});
console.log(nums.join(","));
console.log(nums[2]);
nums.splice(3, 0, ${y});
console.log(nums.join(","));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-2-rotate",
    prompt: predict,
    ...varying(
      [3, 5, 7, 9, 2],
      (int) => [int(1, 3), int(4, 5), int(6, 7), int(8, 9), int(1, 3)],
      ([a, b, c, d, k]) => {
        const start = [a, b, c, d];
        const end = [...start.slice(k), ...start.slice(0, k)];
        return {
          explanation: {
            id: `Setiap putaran menambahkan elemen depan di belakang, lalu membuang yang di depan dengan shift. Jumlah putarannya ${k}, jadi urutan akhirnya ${end.join(",")}. Panjang array kembali 4, hanya index tiap elemen yang berubah.`,
            en: `Each round adds the front element at the back, then removes the one in front with shift. The number of rounds is ${k}, so the final order is ${end.join(",")}. The length is 4 again, only the index of each element changes.`,
          },
          task: {
            type: "output",
            code: `const line = [${a}, ${b}, ${c}, ${d}];
for (let i = 0; i < ${k}; i++) {
  line.push(line[0]);
  line.shift();
}
console.log(line.join(","));
console.log(line[0]);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "array-2-rename",
    prompt: predict,
    ...varying(
      [4, 15, 26],
      (int) => [int(1, 9), int(10, 19), int(20, 29)],
      ([x, y, z]) => ({
        explanation: {
          id: `a.push(${y}) yang pertama mengubah array yang juga ditunjuk b. Lalu a = [${z}] membuat a menunjuk array lain. b tidak ikut pindah, jadi b tetap ${x},${y}, sedangkan a menjadi ${z},${y}.`,
          en: `The first a.push(${y}) changes the array that b also points to. Then a = [${z}] makes a point to another array. b does not move along, so b stays ${x},${y} while a becomes ${z},${y}.`,
        },
        task: {
          type: "output",
          code: `let a = [${x}];
const b = a;
a.push(${y});
a = [${z}];
a.push(${y});
console.log(a.join(","));
console.log(b.join(","));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-2-move-back",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [2, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Setiap putaran menyalin elemen terakhir source ke akhir target dengan push, lalu membuangnya dengan pop. ${c} pindah pertama, lalu ${b}, lalu ${a}. Jadi urutan di target terbalik dan source menjadi kosong.`,
          en: `Each round copies the last element of source to the end of target with push, then removes it with pop. ${c} moves first, then ${b}, then ${a}. So target holds the reverse order and source ends up empty.`,
        },
        task: {
          type: "trace",
          code: `const source = [${a}, ${b}, ${c}];
const target: number[] = [];
while (source.length > 0) {
  target.push(source[source.length - 1]);
  source.pop();
}
console.log(target.join(","));`,
          checkpoints: [
            { line: 5, visit: 1, variables: ["source", "target"] },
            { line: 5, visit: 2, variables: ["source", "target"] },
            { line: 5, visit: 3, variables: ["source", "target"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-2-insert-loop",
    prompt: {
      id: "splice(i, 0, 0) menyisipkan angka 0 di index i. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "splice(i, 0, 0) inserts the number 0 at index i. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [7, 12],
      (int) => [int(5, 9), int(10, 19)],
      ([p, q]) => ({
        explanation: {
          id: `Setelah 0 disisipkan, ${p} yang sama pindah ke index i + 1. i++ di dalam if melompati 0 itu, sehingga ${p} tidak diproses dua kali. Tanpa baris itu, loop akan terus menemukan ${p} yang sama dan tidak pernah berhenti.`,
          en: `After the 0 is inserted, the same ${p} moves to index i + 1. The i++ inside the if steps over that 0, so ${p} is not handled twice. Without that line, the loop would keep finding the same ${p} and never stop.`,
        },
        task: {
          type: "trace",
          code: `const list = [${p}, ${q}, ${p}];
for (let i = 0; i < list.length; i++) {
  if (list[i] === ${p}) {
    list.splice(i, 0, 0);
    i++;
  }
}
console.log(list.length);`,
          checkpoints: [
            { line: 5, visit: 1, variables: ["i", "list"] },
            { line: 3, visit: 2, variables: ["i", "list"] },
            { line: 5, visit: 2, variables: ["i", "list"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "array-2-returned-pieces",
    prompt: { id: "Apa isi a dan b?", en: "What do a and b hold?" },
    code: `const items = [4, 6, 9];
const a = items.splice(1, 1);
const b = items.slice(1);`,
    choices: [
      {
        prompt: { id: "a", en: "a" },
        options: [
          { id: "6", en: "6" },
          { id: "[6]", en: "[6]" },
          { id: "[4, 9]", en: "[4, 9]" },
        ],
      },
      {
        prompt: { id: "b", en: "b" },
        options: [
          { id: "[9]", en: "[9]" },
          { id: "9", en: "9" },
          { id: "[6, 9]", en: "[6, 9]" },
        ],
      },
    ],
    explanation: {
      id: "splice selalu mengembalikan array berisi elemen yang dibuang, walau hanya satu, jadi a adalah [6]. Setelah itu items berisi [4, 9], sehingga slice(1) menyalin [9], bukan [6, 9].",
      en: "splice always returns an array of the removed elements, even for just one, so a is [6]. After that items holds [4, 9], so slice(1) copies [9], not [6, 9].",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "array-2-build-cost",
    prompt: {
      id: "Sebuah array dibuat dari kosong dengan memasukkan n angka satu per satu. n sangat besar. Pilih biaya total untuk memasukkan semuanya.",
      en: "An array is built from empty by adding n numbers one by one. n is very large. Pick the total cost of adding all of them.",
    },
    choices: [
      {
        prompt: { id: "Selalu memakai push", en: "Always using push" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
      {
        prompt: { id: "Selalu memakai unshift", en: "Always using unshift" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
    ],
    explanation: {
      id: "Satu push biasanya O(1), jadi n kali menjadi O(n). Satu unshift menggeser semua elemen yang sudah ada: 0, lalu 1, sampai n - 1. Jumlahnya kira-kira n²/2, yaitu O(n²).",
      en: "One push is usually O(1), so n of them make O(n). One unshift moves all the elements already there: 0, then 1, up to n - 1. The sum is about n²/2, which is O(n²).",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "array-2-insert-sorted",
    prompt: {
      id: "values sudah urut dari kecil ke besar. Tulis insertSorted(values, x) yang menyisipkan x sehingga array tetap urut, lalu mengembalikan array itu. Array bisa kosong, dan x boleh sama dengan angka yang sudah ada.",
      en: "values is sorted from small to large. Write insertSorted(values, x), which inserts x so that the array stays sorted, then returns the array. The array may be empty, and x may equal a number already there.",
    },
    starter: `function insertSorted(values: number[], x: number): number[] {

}`,
    solution: `function insertSorted(values: number[], x: number): number[] {
  let i = 0;
  while (i < values.length && values[i] < x) i++;
  values.splice(i, 0, x);
  return values;
}`,
    explanation: {
      id: "Maju selama elemennya lebih kecil dari x, lalu sisipkan di index itu dengan splice(i, 0, x). Kalau semua lebih kecil, atau array kosong, i sama dengan length dan x masuk di akhir.",
      en: "Move forward while the element is smaller than x, then insert at that index with splice(i, 0, x). If all are smaller, or the array is empty, i equals length and x goes at the end.",
    },
    task: {
      type: "code",
      tests: [
        { call: "insertSorted([1, 3, 5], 4)", expected: "[1, 3, 4, 5]" },
        { call: "insertSorted([2, 4], 9)", expected: "[2, 4, 9]" },
        { call: "insertSorted([], 7)", expected: "[7]", hidden: true },
        { call: "insertSorted([5, 6], 1)", expected: "[1, 5, 6]", hidden: true },
        { call: "insertSorted([2, 2], 2)", expected: "[2, 2, 2]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "array-2-with-extra",
    prompt: {
      id: "withExtra(values, extra) harus mengembalikan array baru berisi isi values ditambah extra di akhir. values tidak boleh berubah, juga saat values kosong. Kode ini mengubah array milik pemanggil. Perbaiki.",
      en: "withExtra(values, extra) must return a new array with the contents of values plus extra at the end. values must not change, also when it is empty. This code changes the caller's array. Fix it.",
    },
    starter: `function withExtra(values: number[], extra: number): number[] {
  const result = values;
  result.push(extra);
  return result;
}`,
    solution: `function withExtra(values: number[], extra: number): number[] {
  const result = values.slice();
  result.push(extra);
  return result;
}`,
    explanation: {
      id: "const result = values hanya memberi nama kedua untuk array yang sama. slice() tanpa argumen membuat salinan, sehingga push hanya mengubah salinan itu.",
      en: "const result = values only gives the same array a second name. slice() with no arguments makes a copy, so push changes only that copy.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [withExtra(a, 3), a])([1, 2])", expected: "[[1, 2, 3], [1, 2]]" },
        { call: "withExtra([], 5)", expected: "[5]" },
        { call: "((a) => { withExtra(a, 0); return a; })([])", expected: "[]", hidden: true },
        { call: "((a) => [withExtra(a, -1).length, a.length])([4, 4, 4])", expected: "[4, 3]", hidden: true },
        { call: "((a) => { const r = withExtra(a, 9); r[0] = 100; return a; })([1])", expected: "[1]", hidden: true },
      ],
    },
  },
];

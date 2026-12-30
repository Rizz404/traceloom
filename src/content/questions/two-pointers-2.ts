import type { Question } from "../types";

const base = { version: 1, level: "two-pointers-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const twoPointers2: Question[] = [
  {
    ...base,
    id: "two-pointers-2-leftover",
    prompt: predict,
    explanation: {
      id: "write hanya maju saat elemen disimpan, jadi ia berhenti di 2. Program menimpa bagian depan dengan 5 dan 7, tetapi panjang array tidak berubah. Sisa lama di index 2 dan 3 masih ada.",
      en: "write only moves when an element is kept, so it ends at 2. The program overwrites the front with 5 and 7, but the length of the array does not change. The old values at indexes 2 and 3 are still there.",
    },
    task: {
      type: "output",
      code: `const a = [0, 5, 0, 7];
let write = 0;
for (let read = 0; read < a.length; read++) {
  if (a[read] !== 0) {
    a[write] = a[read];
    write++;
  }
}
console.log(write);
console.log(a.join(","));`,
    },
  },
  {
    ...base,
    id: "two-pointers-2-unique-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "slow menunjuk nilai unik terakhir, fast mencari nilai baru. Saat fast menemukan nilai berbeda, slow maju dulu, baru nilai itu ditulis. Banyaknya nilai unik adalah slow + 1.",
      en: "slow points at the last unique value, fast looks for a new one. When fast finds a different value, slow moves first and then the value is written. The number of unique values is slow + 1.",
    },
    task: {
      type: "trace",
      code: `const a = [1, 1, 2, 3, 3];
let slow = 0;
for (let fast = 1; fast < a.length; fast++) {
  if (a[fast] !== a[slow]) {
    slow++;
    a[slow] = a[fast];
  }
}
console.log(slow + 1);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["fast", "slow", "a"] },
        { line: 6, visit: 2, variables: ["fast", "slow", "a"] },
        { line: 9, visit: 1, variables: ["slow"] },
      ],
    },
  },
  {
    ...base,
    id: "two-pointers-2-invariant",
    prompt: {
      id: "Loop ini menyimpan angka positif di bagian depan array. Pernyataan mana yang selalu benar di awal setiap putaran, untuk array apa pun?",
      en: "This loop keeps the positive numbers at the front of the array. Which statement is always true at the start of every round, for any array?",
    },
    code: `let write = 0;
for (let read = 0; read < a.length; read++) {
  if (a[read] > 0) {
    a[write] = a[read];
    write++;
  }
}`,
    choices: [
      {
        prompt: { id: "Pernyataan", en: "Statement" },
        options: [
          { id: "write === read", en: "write === read" },
          { id: "write > read", en: "write > read" },
          { id: "write + read === a.length", en: "write + read === a.length" },
          { id: "write <= read", en: "write <= read" },
        ],
      },
    ],
    explanation: {
      id: "read maju setiap putaran, sedangkan write maju paling banyak sekali per putaran. Jadi write tidak pernah mendahului read. Karena itu menimpa a[write] tidak menghilangkan elemen yang belum dibaca.",
      en: "read moves every round, while write moves at most once per round. So write never gets ahead of read. That is why overwriting a[write] never loses an element that has not been read.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "two-pointers-2-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali: satu per elemen yang dibaca dan satu per elemen yang disimpan. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once: one per element read and one per element kept. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap elemen dibaca sekali, jadi n log. Nilai i % 2 bergantian 0 dan 1, sehingga floor(n / 2) elemen disimpan. Totalnya n + floor(n / 2), tetap linear walaupun ada dua pointer.",
      en: "Every element is read once, so n logs. The values i % 2 alternate between 0 and 1, so floor(n / 2) elements are kept. The total is n + floor(n / 2), still linear even with two pointers.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let i = 0; i < n; i++) a.push(i % 2);
  let write = 0;
  for (let read = 0; read < a.length; read++) {
    console.log("read", read);
    if (a[read] !== 0) {
      console.log("keep", write);
      a[write] = a[read];
      write++;
    }
  }
}`,
      call: "work(n)",
      n: 7,
      formula: "n+floor(n/2)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "two-pointers-2-shrink",
    prompt: predict,
    explanation: {
      id: "Elemen selain 3 dipindah ke depan, lalu pop memotong sisanya sampai panjangnya sama dengan write. same dan nums menunjuk array yang sama, jadi perubahannya terlihat lewat keduanya.",
      en: "The elements other than 3 move to the front, then pop cuts off the rest until the length equals write. same and nums point to the same array, so the change is visible through both.",
    },
    task: {
      type: "output",
      code: `function removeValue(a: number[], target: number): number {
  let write = 0;
  for (let read = 0; read < a.length; read++) {
    if (a[read] !== target) {
      a[write] = a[read];
      write++;
    }
  }
  while (a.length > write) a.pop();
  return write;
}
const nums = [3, 1, 3, 4];
const same = nums;
console.log(removeValue(nums, 3));
console.log(same.join(","));`,
    },
  },
  {
    ...base,
    id: "two-pointers-2-dedupe",
    prompt: {
      id: "values terurut menaik. Tulis removeDuplicates(values) yang mengubah array itu sendiri sehingga setiap nilai muncul sekali dengan urutan tetap, lalu mengembalikan panjang barunya. Elemen sisa harus dibuang, misalnya dengan pop(). Array kosong menghasilkan 0. Waktunya harus O(n).",
      en: "values is sorted in ascending order. Write removeDuplicates(values), which changes the array itself so that each value appears once in the same order, then returns the new length. Leftover elements must be removed, for example with pop(). An empty array gives 0. It must run in O(n) time.",
    },
    starter: `function removeDuplicates(values: number[]): number {

}`,
    solution: `function removeDuplicates(values: number[]): number {
  if (values.length === 0) return 0;
  let slow = 0;
  for (let fast = 1; fast < values.length; fast++) {
    if (values[fast] !== values[slow]) {
      slow++;
      values[slow] = values[fast];
    }
  }
  while (values.length > slow + 1) values.pop();
  return values.length;
}`,
    explanation: {
      id: "Karena terurut, nilai kembar selalu bersebelahan, jadi cukup membandingkan dengan nilai unik terakhir. Memanggil splice untuk setiap duplikat atau includes untuk setiap elemen bisa menjadi O(n²).",
      en: "Because the array is sorted, equal values are next to each other, so comparing with the last unique value is enough. Calling splice for every duplicate or includes for every element can become O(n²).",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [removeDuplicates(a), a])([1, 1, 2])", expected: "[2, [1, 2]]" },
        { call: "((a) => [removeDuplicates(a), a])([1, 2, 3])", expected: "[3, [1, 2, 3]]" },
        { call: "((a) => [removeDuplicates(a), a])([])", expected: "[0, []]", hidden: true },
        { call: "((a) => [removeDuplicates(a), a])([4])", expected: "[1, [4]]", hidden: true },
        { call: "((a) => [removeDuplicates(a), a])([-3, -3, -3, 0, 0])", expected: "[2, [-3, 0]]", hidden: true },
        { call: "removeDuplicates(Array(8000).fill(1))", expected: "1", hidden: true },
        { call: "removeDuplicates(Array.from({ length: 8000 }, (_, i) => i))", expected: "8000", hidden: true },
      ],
    },
  },
];

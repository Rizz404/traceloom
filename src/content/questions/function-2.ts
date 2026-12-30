import type { Question } from "../types";

const base = { version: 1, level: "function-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function2: Question[] = [
  {
    ...base,
    id: "function-2-copy",
    prompt: predict,
    explanation: {
      id: "Saat dipanggil, x menerima salinan nilai score. x++ hanya mengubah salinan itu, jadi score tetap 10. Kesalahan umum adalah mengira score ikut menjadi 11.",
      en: "In the call, x receives a copy of the value of score. x++ changes only that copy, so score stays 10. The common mistake is to think score becomes 11 too.",
    },
    task: {
      type: "output",
      code: `function raise(x: number): number {
  x++;
  console.log(x);
  return x;
}
let score = 10;
raise(score);
console.log(score);`,
    },
  },
  {
    ...base,
    id: "function-2-shadow",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `let total = 50;
function reset(total: number) {
  total = 0;
}
reset(total);
console.log(total);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "0", en: "0" },
          { id: "50", en: "50" },
          { id: "undefined", en: "undefined" },
          { id: "Error karena nama total dipakai dua kali", en: "An error because the name total is used twice" },
        ],
      },
    ],
    explanation: {
      id: "Parameter total menutupi (shadow) variabel total di luar. Baris 3 mengubah parameter, bukan variabel luar, sehingga yang tercetak tetap 50. Nama yang sama di scope berbeda tidak menimbulkan error.",
      en: "The parameter total shadows the outer variable total. Line 3 changes the parameter, not the outer variable, so the program still prints 50. The same name in a different scope is not an error.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "function-2-outer-change",
    prompt: fill,
    explanation: {
      id: "count tidak dideklarasikan di dalam add, jadi function mengubah variabel luar. Perubahan itu tetap ada setelah function selesai, sehingga nilainya naik dari 0 ke 2 lalu ke 7. count tidak kembali ke 0 pada pemanggilan kedua.",
      en: "count is not declared inside add, so the function changes the outer variable. That change stays after the function ends, so the value goes from 0 to 2 and then to 7. count does not go back to 0 on the second call.",
    },
    task: {
      type: "trace",
      code: `let count = 0;
function add(step: number) {
  count += step;
}
add(2);
add(5);
console.log(count);`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["step", "count"] },
        { line: 3, visit: 2, variables: ["step", "count"] },
        { line: 7, visit: 1, variables: ["count"] },
      ],
    },
  },
  {
    ...base,
    id: "function-2-return-vs-outer",
    prompt: predict,
    explanation: {
      id: "next mengubah n milik luar sekaligus mengembalikan nilai barunya. a menyimpan 2 dan tidak ikut berubah saat next dipanggil lagi. b menyimpan 3, sama dengan nilai n sekarang.",
      en: "next changes the outer n and also returns the new value. a stores 2 and does not change when next is called again. b stores 3, the same as n now.",
    },
    task: {
      type: "output",
      code: `let n = 1;
function next(): number {
  n++;
  return n;
}
const a = next();
const b = next();
console.log(a, b);
console.log(n);`,
    },
  },
  {
    ...base,
    id: "function-2-array",
    prompt: {
      id: "nums adalah array, yaitu daftar nilai. push() menambah nilai di akhir daftar. Apa output program ini?",
      en: "nums is an array, which is a list of values. push() adds a value at the end of the list. What does this program print?",
    },
    code: `function change(list: number[]) {
  list.push(3);
  list = [9];
  list.push(4);
}
const nums = [1, 2];
change(nums);
console.log(nums.join(","));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "1,2", en: "1,2" },
          { id: "9,4", en: "9,4" },
          { id: "1,2,3,4", en: "1,2,3,4" },
          { id: "1,2,3", en: "1,2,3" },
        ],
      },
    ],
    explanation: {
      id: "list menerima salinan referensi ke array yang sama, jadi push(3) terlihat dari nums. list = [9] hanya membuat parameter menunjuk ke array baru. Setelah itu push(4) masuk ke array baru, bukan ke nums.",
      en: "list receives a copy of the reference to the same array, so push(3) is visible through nums. list = [9] only points the parameter at a new array. After that, push(4) goes into the new array, not into nums.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "function-2-pure-total",
    prompt: {
      id: "addAll(n) harus mengembalikan jumlah 1 sampai n, dengan n ≥ 0. Pemanggilan kedua memberi hasil salah karena sum berada di luar function. Perbaiki agar setiap pemanggilan menghitung dari nol.",
      en: "addAll(n) must return the sum of 1 to n, with n ≥ 0. The second call gives a wrong result because sum lives outside the function. Fix it so every call counts from zero.",
    },
    starter: `let sum = 0;
function addAll(n: number): number {
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}`,
    solution: `function addAll(n: number): number {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}`,
    explanation: {
      id: "Variabel di luar function menyimpan nilainya di antara pemanggilan. Jika sum dideklarasikan di dalam function, setiap pemanggilan mendapat sum baru yang bernilai 0.",
      en: "A variable outside the function keeps its value between calls. When sum is declared inside the function, every call gets a new sum that starts at 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "addAll(3)", expected: "6" },
        { call: "addAll(4)", expected: "10" },
        { call: "addAll(3) + addAll(3)", expected: "12", hidden: true },
        { call: "addAll(0)", expected: "0", hidden: true },
      ],
    },
  },
];

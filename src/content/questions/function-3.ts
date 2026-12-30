import type { Question } from "../types";

const base = { version: 1, level: "function-3" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function3: Question[] = [
  {
    ...base,
    id: "function-3-inner-first",
    prompt: predict,
    explanation: {
      id: "Argument harus dihitung dulu, jadi double(3) berjalan sebelum addOne. Hasilnya 6 dikirim ke addOne, yang mengembalikan 7. Kesalahan umum adalah membaca dari luar ke dalam dan mencetak addOne lebih dulu.",
      en: "The argument has to be computed first, so double(3) runs before addOne. Its result 6 goes into addOne, which returns 7. The common mistake is to read from the outside in and print addOne first.",
    },
    task: {
      type: "output",
      code: `function double(n: number): number {
  console.log("double", n);
  return n * 2;
}
function addOne(n: number): number {
  console.log("addOne", n);
  return n + 1;
}
console.log(addOne(double(3)));`,
    },
  },
  {
    ...base,
    id: "function-3-stack-top",
    prompt: {
      id: "Saat baris 2 dijalankan, function mana yang masih ada di call stack? Urutkan dari paling bawah ke paling atas.",
      en: "When line 2 runs, which functions are still on the call stack? Order them from bottom to top.",
    },
    code: `function c() {
  console.log("c");
}
function b() {
  c();
}
function a() {
  b();
}
a();`,
    choices: [
      {
        prompt: { id: "Isi stack, bawah ke atas", en: "Stack contents, bottom to top" },
        options: [
          { id: "a, b, c", en: "a, b, c" },
          { id: "c, b, a", en: "c, b, a" },
          { id: "Hanya c", en: "Only c" },
          { id: "b, c", en: "b, c" },
        ],
      },
    ],
    explanation: {
      id: "a memanggil b, lalu b memanggil c. Belum ada yang selesai, jadi ketiganya masih di stack. c ada di paling atas karena dipanggil terakhir, dan akan selesai paling dulu.",
      en: "a calls b, then b calls c. None of them has finished yet, so all three are still on the stack. c is on top because it was called last, and it will finish first.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "function-3-trace-chain",
    prompt: fill,
    explanation: {
      id: "area memanggil square dua kali. Setiap square selesai dan mengembalikan nilainya sebelum area lanjut. Jadi a adalah 9, b adalah 16, dan total di luar adalah 25.",
      en: "area calls square twice. Each square finishes and returns its value before area goes on. So a is 9, b is 16, and total outside is 25.",
    },
    task: {
      type: "trace",
      code: `function square(n: number): number {
  const result = n * n;
  return result;
}
function area(x: number, y: number): number {
  const a = square(x);
  const b = square(y);
  return a + b;
}
const total = area(3, 4);
console.log(total);`,
      checkpoints: [
        { line: 2, visit: 1, variables: ["n", "result"] },
        { line: 2, visit: 2, variables: ["n", "result"] },
        { line: 8, visit: 1, variables: ["a", "b"] },
        { line: 11, visit: 1, variables: ["total"] },
      ],
    },
  },
  {
    ...base,
    id: "function-3-around-call",
    prompt: predict,
    explanation: {
      id: "Saat first memanggil second, first berhenti sementara di baris itu. Setelah second selesai, first melanjutkan dari sana. Karena itu \"first end\" muncul setelah semua output second, dan nilai 5 dicetak paling akhir.",
      en: "When first calls second, first pauses on that line. After second finishes, first goes on from there. So \"first end\" comes after all output of second, and the value 5 is printed last.",
    },
    task: {
      type: "output",
      code: `function second(): number {
  console.log("second start");
  console.log("second end");
  return 5;
}
function first(): number {
  console.log("first start");
  const value = second();
  console.log("first end");
  return value;
}
console.log(first());`,
    },
  },
  {
    ...base,
    id: "function-3-two-arguments",
    prompt: predict,
    explanation: {
      id: "Argument dihitung dari kiri ke kanan: get(2) dulu, lalu get(7), lalu twice untuk hasil get(7). Baru setelah semua argument siap, diff berjalan. Hasilnya 2 - 14 = -12, bukan 12.",
      en: "Arguments are computed from left to right: get(2) first, then get(7), then twice for the result of get(7). Only when all arguments are ready does diff run. The result is 2 - 14 = -12, not 12.",
    },
    task: {
      type: "output",
      code: `function get(n: number): number {
  console.log("get", n);
  return n;
}
function twice(n: number): number {
  console.log("twice", n);
  return n * 2;
}
function diff(a: number, b: number): number {
  console.log("diff");
  return a - b;
}
console.log(diff(get(2), twice(get(7))));`,
    },
  },
  {
    ...base,
    id: "function-3-sum-even-squares",
    prompt: {
      id: "isEven dan square sudah tersedia. Lengkapi sumEvenSquares(n) yang mengembalikan jumlah kuadrat semua bilangan genap dari 1 sampai n, dengan n ≥ 0. Jika tidak ada bilangan genap, kembalikan 0. Panggil kedua function tersebut.",
      en: "isEven and square are given. Complete sumEvenSquares(n), which returns the sum of the squares of all even numbers from 1 to n, with n ≥ 0. If there is no even number, return 0. Call both functions.",
    },
    starter: `function isEven(n: number): boolean {
  return n % 2 === 0;
}
function square(n: number): number {
  return n * n;
}
function sumEvenSquares(n: number): number {

}`,
    solution: `function isEven(n: number): boolean {
  return n % 2 === 0;
}
function square(n: number): number {
  return n * n;
}
function sumEvenSquares(n: number): number {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    if (isEven(i)) sum += square(i);
  }
  return sum;
}`,
    explanation: {
      id: "Loop memeriksa setiap angka dengan isEven, lalu menambahkan hasil square ke sum. Nilai return function kecil langsung bisa dipakai di kondisi dan penjumlahan. Jangan lupa memakai <= agar n ikut dihitung.",
      en: "The loop checks each number with isEven, then adds the result of square to sum. The return value of a small function can be used directly in a condition or a sum. Remember to use <= so that n is included.",
    },
    task: {
      type: "code",
      tests: [
        { call: "sumEvenSquares(4)", expected: "20" },
        { call: "sumEvenSquares(5)", expected: "20" },
        { call: "sumEvenSquares(0)", expected: "0", hidden: true },
        { call: "sumEvenSquares(1)", expected: "0", hidden: true },
        { call: "sumEvenSquares(6)", expected: "56", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "function-3-order-matters",
    prompt: predict,
    ...varying(
      [5, 3, 2],
      (int) => [int(2, 9), int(1, 9), int(2, 5)],
      ([x, k, m]) => ({
        explanation: {
          id: `Yang paling dalam berjalan dulu. add(times(${x})) menghitung ${x} * ${m} = ${x * m}, lalu menambah ${k} menjadi ${x * m + k}. times(add(${x})) menambah dulu menjadi ${x + k}, lalu dikali ${m} menjadi ${(x + k) * m}. Urutan penggabungan mengubah hasil.`,
          en: `The innermost call runs first. add(times(${x})) works out ${x} * ${m} = ${x * m}, then adds ${k} to get ${x * m + k}. times(add(${x})) adds first to get ${x + k}, then multiplies by ${m} to get ${(x + k) * m}. The order of joining changes the result.`,
        },
        task: {
          type: "output",
          code: `function add(n: number): number {
  return n + ${k};
}
function times(n: number): number {
  return n * ${m};
}
console.log(add(times(${x})));
console.log(times(add(${x})));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-3-loop-interleave",
    prompt: predict,
    ...varying(
      [2, 4],
      (int) => [int(1, 6), int(2, 9)],
      ([start, size]) => ({
        explanation: {
          id: `Di setiap putaran, make selesai dulu baru serve berjalan. Jadi barisnya bergantian: make ${start}, serve ${start * size}, make ${start + 1}, serve ${(start + 1) * size}. Kesalahan umum adalah mencetak semua make dulu, baru semua serve.`,
          en: `In every round, make finishes before serve runs. So the lines take turns: make ${start}, serve ${start * size}, make ${start + 1}, serve ${(start + 1) * size}. The common mistake is to print every make first and every serve after that.`,
        },
        task: {
          type: "output",
          code: `function make(n: number): number {
  console.log("make", n);
  return n * ${size};
}
function serve(plate: number) {
  console.log("serve", plate);
}
for (let i = ${start}; i <= ${start + 1}; i++) {
  serve(make(i));
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-3-skipped-call",
    prompt: predict,
    ...varying(
      [3, 25, 10],
      (int) => [int(1, 9), int(20, 29), int(10, 19)],
      ([low, high, limit]) => ({
        explanation: {
          id: `&& berhenti jika sisi kiri false, jadi check("B") tidak pernah dipanggil. || berhenti jika sisi kiri true, jadi check("D") juga dilewati. Pada baris terakhir, ${high} > ${limit} bernilai true, sehingga && harus memanggil sisi kanan, yang menghasilkan false.`,
          en: `&& stops when the left side is false, so check("B") is never called. || stops when the left side is true, so check("D") is skipped too. On the last line, ${high} > ${limit} is true, so && has to call the right side, which gives false.`,
        },
        task: {
          type: "output",
          code: `function check(name: string, n: number): boolean {
  console.log(name);
  return n > ${limit};
}
console.log(check("A", ${low}) && check("B", ${high}));
console.log(check("C", ${high}) || check("D", ${low}));
console.log(check("E", ${high}) && check("F", ${low}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-3-three-levels",
    prompt: fill,
    ...varying(
      [4, 5],
      (int) => [int(1, 6), int(1, 9)],
      ([x, k]) => ({
        explanation: {
          id: `outer mengirim ${x + 1} ke middle, dan middle mengirim ${(x + 1) * 2} ke inner. Baris 2 berjalan lebih dulu dengan hasil ${(x + 1) * 2 + k}. middle lalu menghitung ${((x + 1) * 2 + k) * 3}, dan outer menghitung ${((x + 1) * 2 + k) * 3 - x}. Setiap frame punya n dan out sendiri.`,
          en: `outer passes ${x + 1} to middle, and middle passes ${(x + 1) * 2} to inner. Line 2 runs first and gives ${(x + 1) * 2 + k}. middle then computes ${((x + 1) * 2 + k) * 3}, and outer computes ${((x + 1) * 2 + k) * 3 - x}. Every frame has its own n and out.`,
        },
        task: {
          type: "trace",
          code: `function inner(n: number): number {
  const out = n + ${k};
  return out;
}
function middle(n: number): number {
  const got = inner(n * 2);
  const out = got * 3;
  return out;
}
function outer(n: number): number {
  const got = middle(n + 1);
  const out = got - n;
  return out;
}
console.log(outer(${x}));`,
          checkpoints: [
            { line: 2, visit: 1, variables: ["n", "out"] },
            { line: 7, visit: 1, variables: ["n", "got", "out"] },
            { line: 12, visit: 1, variables: ["n", "got", "out"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-3-feed-back",
    prompt: fill,
    ...varying(
      [2, 1],
      (int) => [int(1, 5), int(1, 5)],
      ([s, k]) => {
        const one = s * 2 + k;
        const two = one * 2 + k;
        const three = two * 2 + k;
        return {
          explanation: {
            id: `Hasil dua function di satu putaran menjadi input putaran berikutnya. x berubah dari ${s} menjadi ${one}, lalu ${two}, lalu ${three}. Setiap putaran memakai x terbaru, bukan x awal.`,
            en: `The result of the two functions in one round becomes the input of the next round. x goes from ${s} to ${one}, then ${two}, then ${three}. Every round uses the latest x, not the first one.`,
          },
          task: {
            type: "trace",
            code: `function double(n: number): number {
  return n * 2;
}
function shift(n: number): number {
  return n + ${k};
}
let x = ${s};
for (let i = 1; i <= 3; i++) {
  const d = double(x);
  x = shift(d);
  const seen = x;
}
console.log(x);`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["i", "d", "x"] },
              { line: 11, visit: 2, variables: ["i", "d", "x"] },
              { line: 11, visit: 3, variables: ["i", "d", "x"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "function-3-finished-frame",
    prompt: {
      id: "Saat baris 2 dijalankan, function mana yang ada di call stack? Urutkan dari paling bawah ke paling atas.",
      en: "When line 2 runs, which functions are on the call stack? Order them from bottom to top.",
    },
    code: `function log() {
  console.log("saved");
}
function load() {}
function save() {
  log();
}
function run() {
  load();
  save();
}
run();`,
    choices: [
      {
        prompt: { id: "Isi stack, bawah ke atas", en: "Stack contents, bottom to top" },
        options: [
          { id: "run, load, save, log", en: "run, load, save, log" },
          { id: "log, save, run", en: "log, save, run" },
          { id: "save, log", en: "save, log" },
          { id: "run, save, log", en: "run, save, log" },
        ],
      },
    ],
    explanation: {
      id: "load sudah selesai sebelum save dipanggil, jadi frame-nya sudah dibuang. run masih menunggu save, dan save menunggu log.",
      en: "load has finished before save is called, so its frame is already removed. run is still waiting for save, and save is waiting for log.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "function-3-max-depth",
    prompt: {
      id: "Paling banyak berapa frame function yang ada di call stack pada saat yang sama? Hitung hanya pay, pack, dan order.",
      en: "What is the largest number of function frames on the call stack at the same time? Count only pay, pack and order.",
    },
    code: `function pay() {}
function pack() {
  pay();
}
function order() {
  pack();
  pay();
}
order();
pack();`,
    choices: [
      {
        prompt: { id: "Frame terbanyak", en: "Largest number of frames" },
        options: [
          { id: "3", en: "3" },
          { id: "6", en: "6" },
          { id: "4", en: "4" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Saat paling dalam, stack berisi order, pack, pay. Total ada 6 pemanggilan, tetapi frame dibuang begitu function selesai, sehingga tidak menumpuk semuanya.",
      en: "At its deepest, the stack holds order, pack, pay. There are 6 calls in total, but a frame is removed as soon as its function ends, so they do not all pile up.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "function-3-fix-order",
    prompt: {
      id: "Harga akhir dihitung begini: diskon dulu, baru ongkos kirim ditambahkan. discount dan addFee sudah benar, tetapi checkout salah. Perbaiki. price adalah bilangan bulat ≥ 0.",
      en: "The final price is computed like this: the discount first, and then the delivery fee is added. discount and addFee are correct, but checkout is wrong. Fix it. price is a whole number ≥ 0.",
    },
    starter: `function discount(price: number): number {
  if (price >= 100) return price - 20;
  return price;
}
function addFee(price: number): number {
  return price + 15;
}
function checkout(price: number): number {
  return discount(addFee(price));
}`,
    solution: `function discount(price: number): number {
  if (price >= 100) return price - 20;
  return price;
}
function addFee(price: number): number {
  return price + 15;
}
function checkout(price: number): number {
  return addFee(discount(price));
}`,
    explanation: {
      id: "Function yang paling dalam berjalan dulu. discount(addFee(price)) menambah ongkos lebih dulu, sehingga harga 90 menjadi 105 dan ikut mendapat diskon. Yang benar adalah addFee(discount(price)).",
      en: "The innermost function runs first. discount(addFee(price)) adds the fee first, so a price of 90 becomes 105 and wrongly gets the discount. The correct form is addFee(discount(price)).",
    },
    task: {
      type: "code",
      tests: [
        { call: "checkout(90)", expected: "105" },
        { call: "checkout(120)", expected: "115" },
        { call: "checkout(85)", expected: "100", hidden: true },
        { call: "checkout(100)", expected: "95", hidden: true },
        { call: "checkout(0)", expected: "15", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "function-3-count-primes",
    prompt: {
      id: "Tulis dua function. isPrime(n) mengembalikan true jika n bilangan prima, yaitu lebih besar dari 1 dan hanya habis dibagi 1 dan n. countPrimes(n) mengembalikan banyaknya bilangan prima dari 1 sampai n, dengan memanggil isPrime. n adalah bilangan bulat dari 0 sampai 1000.",
      en: "Write two functions. isPrime(n) returns true if n is a prime, which means larger than 1 and only divisible by 1 and n. countPrimes(n) returns how many primes there are from 1 to n, by calling isPrime. n is a whole number from 0 to 1000.",
    },
    starter: `function isPrime(n: number): boolean {
  return false;
}
function countPrimes(n: number): number {
  return 0;
}`,
    solution: `function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d < n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}
function countPrimes(n: number): number {
  let count = 0;
  for (let i = 1; i <= n; i++) {
    if (isPrime(i)) count++;
  }
  return count;
}`,
    explanation: {
      id: "isPrime keluar dengan false begitu menemukan pembagi, dan baru mengembalikan true setelah loop selesai. countPrimes tidak perlu tahu cara memeriksanya, cukup memakai hasil isPrime.",
      en: "isPrime leaves with false as soon as it finds a divisor, and returns true only after the loop ends. countPrimes does not need to know how the check works, it just uses the result of isPrime.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countPrimes(10)", expected: "4" },
        { call: "isPrime(7)", expected: "true" },
        { call: "isPrime(1)", expected: "false", hidden: true },
        { call: "isPrime(9)", expected: "false", hidden: true },
        { call: "countPrimes(0)", expected: "0", hidden: true },
        { call: "countPrimes(2)", expected: "1", hidden: true },
      ],
    },
  },
];

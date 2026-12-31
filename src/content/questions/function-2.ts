import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "function-2-swap",
    prompt: predict,
    ...varying(
      [3, 5],
      (int) => [int(1, 9), int(1, 9)],
      ([x, gap]) => ({
        explanation: {
          id: `swap hanya menukar kedua parameternya, yang berisi salinan nilai. Di dalam function hasilnya ${x + gap} dan ${x}, tetapi variabel luar tetap ${x} dan ${x + gap}. Nama yang sama tidak membuat keduanya terhubung.`,
          en: `swap only exchanges its two parameters, which hold copies of the values. Inside the function they are ${x + gap} and ${x}, but the outer variables are still ${x} and ${x + gap}. Equal names do not link them.`,
        },
        task: {
          type: "output",
          code: `function swap(a: number, b: number) {
  const temp = a;
  a = b;
  b = temp;
  console.log("inside", a, b);
}
const a = ${x};
const b = ${x + gap};
swap(a, b);
console.log("outside", a, b);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-2-read-at-call",
    prompt: predict,
    ...varying(
      [4, 3, 2],
      (int) => [int(2, 9), int(2, 9), int(1, 5)],
      ([rate, hours, raise]) => ({
        explanation: {
          id: `bill membaca rate saat ia dipanggil, bukan saat ditulis. Pemanggilan pertama memakai ${rate}, hasilnya ${hours * rate}. Setelah rate menjadi ${rate + raise}, pemanggilan baru menghasilkan ${hours * (rate + raise)}. before tidak ikut berubah.`,
          en: `bill reads rate when it is called, not when it is written. The first call uses ${rate} and gives ${hours * rate}. After rate becomes ${rate + raise}, a new call gives ${hours * (rate + raise)}. before does not change with it.`,
        },
        task: {
          type: "output",
          code: `let rate = ${rate};
function bill(hours: number): number {
  return hours * rate;
}
const before = bill(${hours});
rate += ${raise};
console.log(before);
console.log(bill(${hours}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-2-element-or-array",
    prompt: {
      id: "nums[0] berarti nilai pertama di array nums. Tulis semua output program, satu baris per console.log().",
      en: "nums[0] means the first value in the array nums. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [5, 8, 10],
      (int) => [int(1, 9), int(1, 9), int(2, 20)],
      ([first, second, add]) => ({
        explanation: {
          id: `nums[0] adalah sebuah angka, jadi bumpValue hanya menerima salinannya dan nums tetap berisi ${first}. bumpFirst menerima referensi array, sehingga list[0] yang diubah adalah nums[0] juga. Nilainya menjadi ${first + add}.`,
          en: `nums[0] is a number, so bumpValue only receives a copy of it and nums still holds ${first}. bumpFirst receives the reference of the array, so the list[0] it changes is nums[0] too. It becomes ${first + add}.`,
        },
        task: {
          type: "output",
          code: `function bumpValue(value: number) {
  value += ${add};
}
function bumpFirst(list: number[]) {
  list[0] += ${add};
}
const nums = [${first}, ${second}];
bumpValue(nums[0]);
console.log(nums[0]);
bumpFirst(nums);
console.log(nums[0]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-2-same-name-trace",
    prompt: fill,
    ...varying(
      [6, 1],
      (int) => [int(2, 9), int(1, 9)],
      ([start, extra]) => ({
        explanation: {
          id: `Di baris 3, total adalah parameter, dan nilainya menjadi ${start * 2}. total di luar masih ${start} saat before dibuat. Baru baris 8 yang mengubah variabel luar, menjadi ${start * 2 + extra}. kept tetap ${start * 2}.`,
          en: `On line 3, total is the parameter, and it becomes ${start * 2}. The outer total is still ${start} when before is created. Only line 8 changes the outer variable, to ${start * 2 + extra}. kept stays ${start * 2}.`,
        },
        task: {
          type: "trace",
          code: `let total = ${start};
function grow(total: number): number {
  total = total * 2;
  return total;
}
const kept = grow(total);
const before = total;
total = kept + ${extra};
console.log(total, before);`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["total"] },
            { line: 7, visit: 1, variables: ["total", "kept", "before"] },
            { line: 8, visit: 1, variables: ["total", "kept"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-2-fresh-local",
    prompt: fill,
    ...varying(
      [4, 7],
      (int) => [int(2, 9), int(2, 9)],
      ([x, y]) => ({
        explanation: {
          id: `sum dibuat baru di setiap pemanggilan, jadi pemanggilan kedua mulai dari 0 lagi dan baris 4 memberinya ${y}, bukan ${2 * x + y}. calls ada di luar function, sehingga nilainya terus bertambah.`,
          en: `sum is created anew on every call, so the second call starts at 0 again and line 4 gives it ${y}, not ${2 * x + y}. calls lives outside the function, so it keeps growing.`,
        },
        task: {
          type: "trace",
          code: `let calls = 0;
function addTwice(x: number): number {
  let sum = 0;
  sum += x;
  sum += x;
  calls++;
  return sum;
}
const first = addTwice(${x});
const second = addTwice(${y});
console.log(calls, first, second);`,
          checkpoints: [
            { line: 4, visit: 1, variables: ["sum", "calls"] },
            { line: 4, visit: 2, variables: ["sum", "calls"] },
            { line: 6, visit: 2, variables: ["sum", "calls"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-2-local-outside",
    prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
    code: `function reveal(): number {
  const secret = 5;
  return secret * 2;
}
console.log(reveal());
console.log(secret);`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "Mencetak 10, lalu 5", en: "It prints 10, then 5" },
          { id: "Mencetak 10, lalu undefined", en: "It prints 10, then undefined" },
          { id: "Mencetak 10, lalu berhenti dengan error", en: "It prints 10, then stops with an error" },
          { id: "Mencetak 10, lalu 10", en: "It prints 10, then 10" },
        ],
      },
    ],
    explanation: {
      id: "secret hanya ada di dalam reveal, dan hilang saat function selesai. Di luar, nama itu tidak dikenal, sehingga baris terakhir menimbulkan ReferenceError. Yang keluar dari function hanya nilai return. Pemeriksa tipe juga akan menandai kesalahan ini sebelum program dijalankan.",
      en: "secret only exists inside reveal and is gone when the function ends. Outside, the name is unknown, so the last line gives a ReferenceError. Only the return value comes out of the function. The type checker would also flag this mistake before the program runs.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "function-2-declare-or-assign",
    prompt: {
      id: "Perhatikan mana yang dibuat baru dan mana yang hanya diisi di dalam pick. Berapa nilai variabel luar setelah pick() selesai?",
      en: "Look at which name is created anew and which is only assigned inside pick. What are the outer variables after pick() ends?",
    },
    code: `let apples = 3;
let pears = 3;
function pick() {
  let apples = 10;
  apples--;
  pears = apples;
}
pick();
console.log(apples, pears);`,
    choices: [
      {
        prompt: { id: "apples", en: "apples" },
        options: [
          { id: "9", en: "9" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
        ],
      },
      {
        prompt: { id: "pears", en: "pears" },
        options: [
          { id: "3", en: "3" },
          { id: "9", en: "9" },
          { id: "10", en: "10" },
        ],
      },
    ],
    explanation: {
      id: "let apples membuat variabel lokal, jadi apples-- mengurangi yang lokal menjadi 9 dan apples luar tetap 3. pears tidak dideklarasikan di dalam pick, sehingga yang diisi adalah variabel luar, dengan nilai 9.",
      en: "let apples creates a local variable, so apples-- lowers the local one to 9 and the outer apples stays 3. pears is not declared inside pick, so the outer variable is assigned, and it gets 9.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "function-2-keep-score",
    prompt: {
      id: "addPoints(points) harus menambahkan points ke score di luar function dan mengembalikan totalnya. Sekarang setiap pemanggilan mulai dari 0 lagi. Perbaiki. points adalah bilangan bulat ≥ 0.",
      en: "addPoints(points) must add points to the score outside the function and return the total. Right now every call starts at 0 again. Fix it. points is a whole number ≥ 0.",
    },
    starter: `let score = 0;
function addPoints(points: number): number {
  let score = 0;
  score += points;
  return score;
}`,
    solution: `let score = 0;
function addPoints(points: number): number {
  score += points;
  return score;
}`,
    explanation: {
      id: "let di dalam function membuat score baru yang menutupi score luar dan hilang setiap kali function selesai. Tanpa baris itu, score yang diubah adalah variabel luar, sehingga totalnya bertahan.",
      en: "A let inside the function creates a new score that hides the outer one and is gone each time the function ends. Without that line, the outer variable is the one that changes, so the total stays.",
    },
    task: {
      type: "code",
      tests: [
        { call: "addPoints(5)", expected: "5" },
        { call: "[addPoints(5), addPoints(3)]", expected: "[5, 8]" },
        { call: "[addPoints(2), addPoints(0), addPoints(4)]", expected: "[2, 2, 6]", hidden: true },
        { call: "addPoints(7) + score", expected: "14", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "function-2-highest",
    prompt: {
      id: "Tulis highest(n) yang mengembalikan angka terbesar di antara semua angka yang sudah pernah dikirim, termasuk n. Semua angka adalah bilangan bulat ≥ 0. Simpan yang terbesar di variabel best di luar function.",
      en: "Write highest(n), which returns the largest of all numbers passed so far, including n. All numbers are whole numbers ≥ 0. Keep the largest one in the variable best outside the function.",
    },
    starter: `let best = 0;
function highest(n: number): number {
  return n;
}`,
    solution: `let best = 0;
function highest(n: number): number {
  if (n > best) best = n;
  return best;
}`,
    explanation: {
      id: "best harus berada di luar function agar nilainya bertahan di antara pemanggilan. Ia hanya diganti jika n lebih besar, lalu selalu best yang dikembalikan, bukan n.",
      en: "best has to live outside the function so that its value stays between calls. It is only replaced when n is larger, and the function always returns best, not n.",
    },
    task: {
      type: "code",
      tests: [
        { call: "highest(7)", expected: "7" },
        { call: "[highest(3), highest(9), highest(4)]", expected: "[3, 9, 9]" },
        { call: "highest(0)", expected: "0", hidden: true },
        { call: "[highest(8), highest(8), highest(2)]", expected: "[8, 8, 8]", hidden: true },
        { call: "[highest(1), highest(0), highest(6)]", expected: "[1, 1, 6]", hidden: true },
      ],
    },
  },
];

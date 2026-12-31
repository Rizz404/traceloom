import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "function-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function1: Question[] = [
  {
    ...base,
    id: "function-1-param-argument",
    prompt: {
      id: "Perhatikan kode ini. Mana yang parameter dan mana yang argument?",
      en: "Look at this code. Which one is the parameter and which one is the argument?",
    },
    code: `function double(n: number): number {
  return n * 2;
}
const price = 40;
console.log(double(price));`,
    choices: [
      {
        prompt: { id: "Pasangan yang benar", en: "The correct pair" },
        options: [
          { id: "Parameter: price. Argument: n", en: "Parameter: price. Argument: n" },
          { id: "Parameter: double. Argument: price", en: "Parameter: double. Argument: price" },
          { id: "Parameter: n. Argument: price", en: "Parameter: n. Argument: price" },
          { id: "Parameter: n. Argument: 80", en: "Parameter: n. Argument: 80" },
        ],
      },
    ],
    explanation: {
      id: "Parameter adalah nama di deklarasi function, yaitu n. Argument adalah nilai yang dikirim saat function dipanggil, yaitu price yang bernilai 40. Angka 80 adalah hasil return, bukan argument.",
      en: "A parameter is the name in the function declaration, here n. An argument is the value you pass in the call, here price, which is 40. The number 80 is the returned result, not an argument.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "function-1-silent-return",
    prompt: predict,
    explanation: {
      id: "return hanya mengirim nilai kembali ke pemanggil, tidak mencetaknya. Pemanggilan pertama membuang hasilnya, jadi tidak ada output dari baris itu. Hanya dua console.log yang mencetak.",
      en: "return only hands a value back to the caller, it does not print it. The first call throws its result away, so that line prints nothing. Only the two console.log calls print.",
    },
    task: {
      type: "output",
      code: `function add(a: number, b: number): number {
  return a + b;
}
add(1, 2);
const total = add(3, 4);
console.log("Total");
console.log(total);`,
    },
  },
  {
    ...base,
    id: "function-1-early-return",
    prompt: fill,
    explanation: {
      id: "Untuk score 90, return di baris 3 langsung mengakhiri function, sehingga bonus tidak dihitung. Untuk score 60, kondisinya salah dan eksekusi lanjut ke baris 5. Kesalahan umum adalah mengira baris setelah if selalu dijalankan.",
      en: "For score 90, the return on line 3 ends the function at once, so no bonus is computed. For score 60, the condition is false and execution goes on to line 5. The common mistake is to think the lines after the if always run.",
    },
    task: {
      type: "trace",
      code: `function reward(score: number): number {
  if (score >= 80) {
    return 100;
  }
  const bonus = score / 2;
  return bonus;
}
const first = reward(90);
const second = reward(60);
console.log(first, second);`,
      checkpoints: [
        { line: 2, visit: 1, variables: ["score"] },
        { line: 5, visit: 1, variables: ["score", "bonus"] },
        { line: 10, visit: 1, variables: ["first", "second"] },
      ],
    },
  },
  {
    ...base,
    id: "function-1-missing-return",
    prompt: predict,
    explanation: {
      id: "greet mencetak teks, tetapi tidak punya return, jadi hasil pemanggilannya undefined. Teks muncul saat function berjalan, lalu baris berikutnya mencetak undefined. Mencetak sebuah nilai tidak sama dengan mengembalikannya.",
      en: "greet prints a text but has no return, so the call gives undefined. The text appears while the function runs, then the next line prints undefined. Printing a value is not the same as returning it.",
    },
    task: {
      type: "output",
      code: `function greet(name: string) {
  console.log("Hi " + name);
}
const result = greet("Sari");
console.log(result);
console.log(greet("Budi"));`,
    },
  },
  {
    ...base,
    id: "function-1-return-in-loop",
    prompt: predict,
    explanation: {
      id: "return mengakhiri seluruh function, bukan hanya satu putaran loop. Untuk limit 10, function keluar saat i menjadi 3. Untuk limit 2, loop selesai tanpa menemukan kelipatan 3, sehingga return terakhir yang dijalankan.",
      en: "return ends the whole function, not just one round of the loop. For limit 10, the function leaves when i is 3. For limit 2, the loop ends without finding a multiple of 3, so the last return runs.",
    },
    task: {
      type: "output",
      code: `function find(limit: number): number {
  for (let i = 1; i <= limit; i++) {
    console.log("check", i);
    if (i % 3 === 0) return i;
  }
  return -1;
}
console.log(find(10));
console.log(find(2));`,
    },
  },
  {
    ...base,
    id: "function-1-clamp",
    prompt: {
      id: "Tulis function clamp(n, min, max). Jika n lebih kecil dari min, kembalikan min. Jika n lebih besar dari max, kembalikan max. Selain itu kembalikan n. Anggap min ≤ max. Gunakan return, bukan console.log().",
      en: "Write the function clamp(n, min, max). If n is smaller than min, return min. If n is larger than max, return max. Otherwise return n. Assume min ≤ max. Use return, not console.log().",
    },
    starter: `function clamp(n: number, min: number, max: number): number {

}`,
    solution: `function clamp(n: number, min: number, max: number): number {
  if (n < min) return min;
  if (n > max) return max;
  return n;
}`,
    explanation: {
      id: "Setiap return mengakhiri function, jadi kamu tidak perlu else. Jika n lolos dari dua pemeriksaan, n sudah berada di dalam rentang. Jika kamu hanya mencetak hasilnya, pemanggil menerima undefined.",
      en: "Each return ends the function, so you do not need else. If n passes both checks, it is already inside the range. If you only print the result, the caller gets undefined.",
    },
    task: {
      type: "code",
      tests: [
        { call: "clamp(5, 1, 10)", expected: "5" },
        { call: "clamp(15, 1, 10)", expected: "10" },
        { call: "clamp(-3, 0, 10)", expected: "0", hidden: true },
        { call: "clamp(10, 1, 10)", expected: "10", hidden: true },
        { call: "clamp(0, -5, 5)", expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "function-1-names-cross",
    prompt: predict,
    ...varying(
      [15, 4],
      (int) => [int(10, 20), int(1, 8)],
      ([big, small]) => ({
        explanation: {
          id: `Argument masuk ke parameter sesuai posisi, bukan sesuai nama. Pada diff(second, first), parameter first menerima ${big} dan parameter second menerima ${small}, jadi hasilnya ${big - small}. Pemanggilan kedua kebalikannya: ${small - big}.`,
          en: `Arguments go into parameters by position, not by name. In diff(second, first), the parameter first receives ${big} and the parameter second receives ${small}, so the result is ${big - small}. The second call is the other way round: ${small - big}.`,
        },
        task: {
          type: "output",
          code: `function diff(first: number, second: number): number {
  return first - second;
}
const first = ${small};
const second = ${big};
console.log(diff(second, first));
console.log(diff(first, second));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-1-call-value",
    prompt: predict,
    ...varying(
      [3, 4],
      (int) => [int(2, 7), int(2, 7)],
      ([a, b]) => ({
        explanation: {
          id: `Setiap pemanggilan berubah menjadi nilai return-nya. Baris pertama menjadi ${a * a} + ${b * b} * 2 = ${a * a + 2 * b * b}, karena perkalian dihitung dulu. square(${a} + ${b}) menerima satu angka, ${a + b}, sehingga hasilnya ${(a + b) ** 2}, bukan ${a * a + b * b}.`,
          en: `Every call turns into its return value. The first line becomes ${a * a} + ${b * b} * 2 = ${a * a + 2 * b * b}, because multiplication comes first. square(${a} + ${b}) receives one number, ${a + b}, so the result is ${(a + b) ** 2}, not ${a * a + b * b}.`,
        },
        task: {
          type: "output",
          code: `function square(n: number): number {
  return n * n;
}
console.log(square(${a}) + square(${b}) * 2);
console.log(square(${a} + ${b}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-1-check-order",
    prompt: predict,
    ...varying(
      [95, 7],
      (int) => [int(90, 99), int(1, 9)],
      ([high, low]) => ({
        explanation: {
          id: `Pemeriksaan berjalan dari atas, dan return pertama yang tercapai mengakhiri function. ${high} >= 10 sudah benar, jadi hasilnya bronze, dan cabang gold tidak pernah tercapai. ${low} tidak lolos pemeriksaan mana pun, sehingga hasilnya none.`,
          en: `The checks run from the top, and the first return reached ends the function. ${high} >= 10 is already true, so the result is bronze, and the gold branch is never reached. ${low} passes no check, so the result is none.`,
        },
        task: {
          type: "output",
          code: `function tier(points: number): string {
  if (points >= 10) return "bronze";
  if (points >= 50) return "silver";
  if (points >= 90) return "gold";
  return "none";
}
console.log(tier(${high}));
console.log(tier(${low}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-1-loop-calls",
    prompt: fill,
    ...varying(
      [4, 2],
      (int) => [int(2, 9), int(1, 5)],
      ([price, fee]) => ({
        explanation: {
          id: `Setiap putaran memanggil cost dari awal dengan n yang baru. Hasilnya ${price + fee}, ${2 * price + fee}, lalu ${3 * price + fee}, sehingga total menjadi ${price + fee}, ${3 * price + 2 * fee}, lalu ${6 * price + 3 * fee}. fee ikut ditambahkan di setiap pemanggilan, bukan sekali saja.`,
          en: `Every round calls cost anew with a new n. The results are ${price + fee}, ${2 * price + fee} and ${3 * price + fee}, so total becomes ${price + fee}, ${3 * price + 2 * fee} and then ${6 * price + 3 * fee}. The fee is added on every call, not just once.`,
        },
        task: {
          type: "trace",
          code: `function cost(n: number): number {
  return n * ${price} + ${fee};
}
let total = 0;
for (let i = 1; i <= 3; i++) {
  const part = cost(i);
  total += part;
}
console.log(total);`,
          checkpoints: [
            { line: 7, visit: 1, variables: ["i", "part", "total"] },
            { line: 7, visit: 2, variables: ["i", "part", "total"] },
            { line: 7, visit: 3, variables: ["i", "part", "total"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-1-argument-expressions",
    prompt: fill,
    ...varying(
      [4, 3],
      (int) => [int(2, 8), int(2, 5)],
      ([side, k]) => ({
        explanation: {
          id: `Argument dihitung dulu, baru function berjalan. Pemanggilan pertama mengirim ${side + 1} dan ${side * k}, sehingga hasilnya ${(side + 1) * side * k}. Pemanggilan kedua mengirim ${(side + 1) * side * k} - ${side} = ${(side + 1) * side * k - side} dan 2. side sendiri tetap ${side}.`,
          en: `The arguments are computed first, and only then the function runs. The first call passes ${side + 1} and ${side * k}, so the result is ${(side + 1) * side * k}. The second call passes ${(side + 1) * side * k} - ${side} = ${(side + 1) * side * k - side} and 2. side itself stays ${side}.`,
        },
        task: {
          type: "trace",
          code: `function area(width: number, height: number): number {
  const result = width * height;
  return result;
}
const side = ${side};
const first = area(side + 1, side * ${k});
const second = area(first - side, 2);
console.log(first, second);`,
          checkpoints: [
            { line: 2, visit: 1, variables: ["width", "height", "result"] },
            { line: 2, visit: 2, variables: ["width", "height", "result"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "function-1-no-path",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `function label(n: number) {
  if (n > 0) {
    return "plus";
  } else if (n < 0) {
    return "minus";
  }
}
console.log(label(0));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "plus", en: "plus" },
          { id: "minus", en: "minus" },
          { id: "undefined", en: "undefined" },
          { id: "Tidak ada output sama sekali", en: "No output at all" },
        ],
      },
    ],
    explanation: {
      id: "Untuk 0, kedua kondisi salah. Function sampai di akhir tanpa return, sehingga pemanggilan menghasilkan undefined. console.log tetap berjalan dan mencetaknya. Cabang else if bukan else, jadi tidak menangkap sisa kasus.",
      en: "For 0, both conditions are false. The function reaches its end without a return, so the call gives undefined. console.log still runs and prints it. An else if is not an else, so it does not catch the remaining case.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "function-1-call-count",
    prompt: { id: "Berapa baris yang dicetak program ini?", en: "How many lines does this program print?" },
    code: `function ping() {
  console.log("ping");
}
function pong() {
  console.log("pong");
}
for (let i = 0; i < 5; i++) {
  if (i % 2 === 0) ping();
}
console.log("end");`,
    choices: [
      {
        prompt: { id: "Banyak baris", en: "Number of lines" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "6", en: "6" },
        ],
      },
    ],
    explanation: {
      id: "ping dipanggil saat i bernilai 0, 2, dan 4, jadi ada tiga baris ping, lalu satu baris end. pong hanya ditulis dan tidak pernah dipanggil, sehingga isinya tidak berjalan.",
      en: "ping is called when i is 0, 2 and 4, so there are three ping lines, and then one end line. pong is only written and never called, so its body does not run.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "function-1-can-ride",
    prompt: {
      id: "Tulis function canRide(height, age, withAdult). Kembalikan true jika height minimal 120 dan, selain itu, age minimal 12 atau withAdult bernilai true. Selain itu kembalikan false.",
      en: "Write the function canRide(height, age, withAdult). Return true if height is at least 120 and, in addition, age is at least 12 or withAdult is true. Otherwise return false.",
    },
    starter: `function canRide(height: number, age: number, withAdult: boolean): boolean {

}`,
    solution: `function canRide(height: number, age: number, withAdult: boolean): boolean {
  return height >= 120 && (age >= 12 || withAdult);
}`,
    explanation: {
      id: "Sebuah kondisi sudah bernilai true atau false, jadi bisa langsung di-return. Tanda kurung penting: tanpa itu, withAdult true akan meloloskan anak yang terlalu pendek.",
      en: "A condition already is true or false, so you can return it directly. The parentheses matter: without them, a true withAdult would let a child who is too short pass.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canRide(130, 14, false)", expected: "true" },
        { call: "canRide(130, 8, false)", expected: "false" },
        { call: "canRide(110, 8, true)", expected: "false", hidden: true },
        { call: "canRide(120, 12, false)", expected: "true", hidden: true },
        { call: "canRide(125, 9, true)", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "function-1-count-divisors",
    prompt: {
      id: "Tulis function countDivisors(n) yang mengembalikan banyaknya angka dari 1 sampai n yang habis membagi n. n adalah bilangan bulat ≥ 0. Untuk n = 0 hasilnya 0.",
      en: "Write the function countDivisors(n), which returns how many numbers from 1 to n divide n without a remainder. n is a whole number ≥ 0. For n = 0 the result is 0.",
    },
    starter: `function countDivisors(n: number): number {

}`,
    solution: `function countDivisors(n: number): number {
  let count = 0;
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) count++;
  }
  return count;
}`,
    explanation: {
      id: "Variabel count dibuat di dalam function, ditambah di dalam loop, lalu di-return setelah loop selesai. Jika return ditaruh di dalam loop, function berhenti pada putaran pertama yang mencapainya.",
      en: "The variable count is created inside the function, raised in the loop and returned after the loop ends. If the return is inside the loop, the function stops in the first round that reaches it.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countDivisors(6)", expected: "4" },
        { call: "countDivisors(7)", expected: "2" },
        { call: "countDivisors(0)", expected: "0", hidden: true },
        { call: "countDivisors(1)", expected: "1", hidden: true },
        { call: "countDivisors(36)", expected: "9", hidden: true },
      ],
    },
  },
];

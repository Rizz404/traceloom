import type { Question } from "../types";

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
];

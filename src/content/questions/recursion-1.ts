import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "recursion-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const recursion1: Question[] = [
  {
    ...base,
    id: "recursion-1-countdown",
    prompt: predict,
    explanation: {
      id: "Pemanggilan berjalan dengan n = 7, 4, 1, lalu -2. Base case n <= 0 menangkap -2 dan mencetak done. Kalau base case ditulis n === 0, nilai 0 akan terlewati.",
      en: "The calls run with n = 7, 4, 1 and then -2. The base case n <= 0 catches -2 and prints done. With n === 0 as the base case, 0 would be skipped over.",
    },
    task: {
      type: "output",
      code: `function down(n: number): void {
  if (n <= 0) {
    console.log("done", n);
    return;
  }
  console.log(n);
  down(n - 3);
}
down(7);`,
    },
  },
  {
    ...base,
    id: "recursion-1-missed-base",
    prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
    code: `function add(n: number): number {
  if (n === 0) return 0;
  return n + add(n - 2);
}
console.log(add(5));`,
    choices: [
      {
        prompt: { id: "Perilaku program", en: "Program behavior" },
        options: [
          { id: "Mencetak 9", en: "Prints 9" },
          { id: "Mencetak 8", en: "Prints 8" },
          { id: "Error karena pemanggilan terlalu dalam", en: "Fails because the calls go too deep" },
          { id: "Mencetak 0", en: "Prints 0" },
        ],
      },
    ],
    explanation: {
      id: "n berjalan 5, 3, 1, -1, -3, dan seterusnya, tidak pernah tepat 0. Base case tidak pernah tercapai sehingga call stack penuh. Recursive case harus selalu mendekati base case yang benar-benar bisa dicapai.",
      en: "n goes 5, 3, 1, -1, -3 and so on, and is never exactly 0. The base case is never reached, so the call stack overflows. The recursive case must move toward a base case that can actually be hit.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "recursion-1-power",
    prompt: {
      id: "Lengkapi power(base, exp) secara rekursif agar mengembalikan base pangkat exp. base bilangan bulat (boleh negatif) dan exp bilangan bulat ≥ 0. Pangkat 0 selalu menghasilkan 1.",
      en: "Complete power(base, exp) with recursion so it returns base raised to exp. base is a whole number (it may be negative) and exp is a whole number ≥ 0. Any base to the power 0 gives 1.",
    },
    starter: `function power(base: number, exp: number): number {

}`,
    solution: `function power(base: number, exp: number): number {
  if (exp === 0) return 1;
  return base * power(base, exp - 1);
}`,
    explanation: {
      id: "Base case-nya exp === 0 dengan hasil 1. Recursive case mengalikan base dengan jawaban untuk pangkat yang lebih kecil. Mengembalikan 0 di base case membuat semua hasil menjadi 0.",
      en: "The base case is exp === 0 with the result 1. The recursive case multiplies base by the answer for a smaller exponent. Returning 0 in the base case would make every result 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "power(2, 5)", expected: "32" },
        { call: "power(5, 1)", expected: "5" },
        { call: "power(7, 0)", expected: "1", hidden: true },
        { call: "power(-3, 3)", expected: "-27", hidden: true },
        { call: "power(0, 4)", expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "recursion-1-trace-unwind",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Nilainya milik pemanggilan yang sedang menjalankan baris itu.",
      en: "Fill in the variables right after the given line has run. The values belong to the call that is running that line.",
    },
    explanation: {
      id: "Baris 4 baru berjalan setelah pemanggilan di dalamnya kembali. Jadi yang pertama sampai adalah n = 1 dengan below = 1, menghasilkan 3. Lalu n = 2 menghasilkan 8, dan n = 3 menghasilkan 19.",
      en: "Line 4 runs only after the inner call has returned. So the first to get there is n = 1 with below = 1, which gives 3. Then n = 2 gives 8 and n = 3 gives 19.",
    },
    task: {
      type: "trace",
      code: `function build(n: number): number {
  if (n === 0) return 1;
  const below = build(n - 1);
  const result = below * 2 + n;
  return result;
}
console.log(build(3));`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["n", "below", "result"] },
        { line: 4, visit: 2, variables: ["n", "below", "result"] },
        { line: 4, visit: 3, variables: ["n", "below", "result"] },
      ],
    },
  },
  {
    ...base,
    id: "recursion-1-after-call",
    prompt: predict,
    explanation: {
      id: "Log ada setelah pemanggilan rekursif, jadi huruf dicetak saat pemanggilan kembali, mulai dari yang terdalam. Urutannya n, u, s. Setiap tingkat menambah 1 ke hasil, sehingga log terakhir mencetak 3.",
      en: "The log comes after the recursive call, so letters are printed while the calls return, deepest first. The order is n, u, s. Each level adds 1 to the result, so the last log prints 3.",
    },
    task: {
      type: "output",
      code: `function spell(word: string, i: number): number {
  if (i === word.length) return 0;
  const rest = spell(word, i + 1);
  console.log(word[i]);
  return rest + 1;
}
console.log(spell("sun", 0));`,
    },
  },
  {
    ...base,
    id: "recursion-1-palindrome",
    prompt: {
      id: "Lengkapi isPalindrome(text) secara rekursif. Kembalikan true jika text sama dibaca dari depan dan belakang, dengan huruf besar dan kecil dianggap berbeda. String kosong dan satu karakter adalah palindrome. Kamu boleh menambah parameter yang punya nilai default.",
      en: "Complete isPalindrome(text) with recursion. Return true when text reads the same forward and backward, with upper and lower case counted as different. An empty string and a single character are palindromes. You may add parameters that have default values.",
    },
    starter: `function isPalindrome(text: string): boolean {

}`,
    solution: `function isPalindrome(text: string, left: number = 0, right: number = text.length - 1): boolean {
  if (left >= right) return true;
  if (text[left] !== text[right]) return false;
  return isPalindrome(text, left + 1, right - 1);
}`,
    explanation: {
      id: "Ada dua base case: kedua indeks bertemu atau bersilangan (true), dan karakter ujung berbeda (false). Selain itu, periksa bagian dalamnya. Memakai left >= right menangani panjang ganjil dan genap.",
      en: "There are two base cases: the indexes meet or cross (true), and the end characters differ (false). Otherwise check the inner part. Using left >= right handles both odd and even lengths.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'isPalindrome("level")', expected: "true" },
        { call: 'isPalindrome("loop")', expected: "false" },
        { call: 'isPalindrome("")', expected: "true", hidden: true },
        { call: 'isPalindrome("x")', expected: "true", hidden: true },
        { call: 'isPalindrome("abba")', expected: "true", hidden: true },
        { call: 'isPalindrome("Aa")', expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "recursion-1-halving",
    prompt: predict,
    ...varying(
      [45],
      (int) => [int(20, 99)],
      ([start]) => {
        const chain = [start];
        while (chain[chain.length - 1] > 1) chain.push(Math.floor(chain[chain.length - 1] / 2));
        const shown = chain.slice(0, -1);
        return {
          explanation: {
            id: `n berjalan ${chain.join(", ")}. Saat n = 1, base case langsung mengembalikan 0 tanpa mencetak. Jadi yang tercetak adalah ${shown.join(", ")}, lalu hasilnya ${shown.length}, yaitu banyaknya pembagian sampai menjadi 1.`,
            en: `n goes ${chain.join(", ")}. At n = 1 the base case returns 0 without printing. So ${shown.join(", ")} are printed, then the result ${shown.length}, which is the number of halvings needed to reach 1.`,
          },
          task: {
            type: "output",
            code: `function halve(n: number): number {
  if (n === 1) return 0;
  console.log(n);
  return 1 + halve(Math.floor(n / 2));
}
console.log(halve(${start}));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "recursion-1-digit-order",
    prompt: predict,
    ...varying(
      [4, 0, 3],
      (int) => [int(1, 9), int(0, 9), int(1, 9)],
      ([x, y, shift]) => {
        const z = (x + shift) % 10;
        const n = 100 * x + 10 * y + z;
        return {
          explanation: {
            id: `Pemanggilan turun dengan ${n}, ${10 * x + y}, lalu ${x}. Hanya ${x} yang langsung dicetak. Saat kembali, tiap pemanggilan mencetak digit terakhirnya: ${y}, lalu ${z}. Jadi digit muncul dalam urutan aslinya, bukan terbalik.`,
            en: `The calls go down with ${n}, ${10 * x + y} and then ${x}. Only ${x} is printed right away. On the way back each call prints its last digit: ${y}, then ${z}. So the digits come out in their original order, not reversed.`,
          },
          task: {
            type: "output",
            code: `function digits(n: number): void {
  if (n < 10) {
    console.log(n);
    return;
  }
  digits(Math.floor(n / 10));
  console.log(n % 10);
}
digits(${n});`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "recursion-1-nested-subtract",
    prompt: predict,
    ...varying(
      [15, 8, 3],
      (int) => [int(10, 19), int(6, 9), int(1, 5)],
      ([a, b, c]) => ({
        explanation: {
          id: `Pengurangan dikerjakan dari yang terdalam. diff(2) = ${c} - 0 = ${c}, diff(1) = ${b} - ${c} = ${b - c}, dan diff(0) = ${a} - ${b - c} = ${a - b + c}. Menghitung ${a} - ${b} - ${c} dari kiri ke kanan memberi hasil yang salah.`,
          en: `The subtractions are done from the deepest call. diff(2) = ${c} - 0 = ${c}, diff(1) = ${b} - ${c} = ${b - c}, and diff(0) = ${a} - ${b - c} = ${a - b + c}. Computing ${a} - ${b} - ${c} from left to right gives the wrong result.`,
        },
        task: {
          type: "output",
          code: `const xs = [${a}, ${b}, ${c}];
function diff(i: number): number {
  if (i === xs.length) return 0;
  return xs[i] - diff(i + 1);
}
console.log(diff(1));
console.log(diff(0));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "recursion-1-trace-accumulator",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankan baris itu.",
      en: "Fill in the variables right after the given line has run, for the call that runs that line.",
    },
    ...varying(
      [2, 7, 3],
      (int) => [int(1, 9), int(1, 9), int(1, 8)],
      ([x, y, shift]) => {
        const z = ((x - 1 + shift) % 9) + 1;
        const n = 100 * x + 10 * y + z;
        return {
          explanation: {
            id: `Di sini perhitungan terjadi saat turun: built dibuat sebelum pemanggilan berikutnya, lalu dikirim sebagai acc. Nilainya ${z}, lalu ${10 * z + y}, lalu ${100 * z + 10 * y + x}. Base case tinggal mengembalikan acc yang sudah jadi.`,
            en: `Here the work happens on the way down: built is made before the next call and then passed on as acc. It is ${z}, then ${10 * z + y}, then ${100 * z + 10 * y + x}. The base case only returns the finished acc.`,
          },
          task: {
            type: "trace",
            code: `function flip(n: number, acc: number): number {
  if (n === 0) return acc;
  const built = acc * 10 + (n % 10);
  return flip(Math.floor(n / 10), built);
}
console.log(flip(${n}, 0));`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["n", "acc", "built"] },
              { line: 3, visit: 2, variables: ["n", "acc", "built"] },
              { line: 3, visit: 3, variables: ["n", "acc", "built"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "recursion-1-trace-largest",
    prompt: {
      id: "Fungsi ini mencari nilai terbesar mulai dari index i. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "This function finds the largest value from index i onwards. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    ...varying(
      [11, 17, 4, 9],
      (int) => [int(10, 14), int(15, 19), int(2, 6), int(8, 12)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Baris 4 pertama kali berjalan pada i = 2, bukan i = 0. Di sana rest = ${d} dan best = ${d}. Pada i = 1, ${b} mengalahkan ${d}. Pada i = 0, rest = ${b} lebih besar dari ${a}, jadi hasilnya tetap ${b}.`,
          en: `Line 4 first runs at i = 2, not at i = 0. There rest = ${d} and best = ${d}. At i = 1, ${b} beats ${d}. At i = 0, rest = ${b} is larger than ${a}, so the result stays ${b}.`,
        },
        task: {
          type: "trace",
          code: `function largest(xs: number[], i: number): number {
  if (i === xs.length - 1) return xs[i];
  const rest = largest(xs, i + 1);
  const best = Math.max(xs[i], rest);
  return best;
}
console.log(largest([${a}, ${b}, ${c}, ${d}], 0));`,
          checkpoints: [
            { line: 4, visit: 1, variables: ["i", "rest", "best"] },
            { line: 4, visit: 2, variables: ["i", "rest", "best"] },
            { line: 4, visit: 3, variables: ["i", "rest", "best"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "recursion-1-bad-input",
    prompt: {
      id: "count(n) seharusnya mengembalikan n. Jawab dua pertanyaan tentang base case-nya.",
      en: "count(n) is meant to return n. Answer two questions about its base case.",
    },
    code: `function count(n: number): number {
  if (n === 1) return 1;
  return 1 + count(n - 1);
}`,
    choices: [
      {
        prompt: { id: "Argumen mana yang membuat pemanggilan terus menumpuk sampai error?", en: "Which argument makes the calls pile up until an error?" },
        options: [
          { id: "1", en: "1" },
          { id: "8", en: "8" },
          { id: "0", en: "0" },
          { id: "20", en: "20" },
        ],
      },
      {
        prompt: {
          id: "Base case mana yang membuat count(n) mengembalikan n untuk setiap n dari 0 sampai 100?",
          en: "Which base case makes count(n) return n for every n from 0 to 100?",
        },
        options: [
          { id: "Jika n === 0, kembalikan 0", en: "If n === 0, return 0" },
          { id: "Jika n === 0, kembalikan 1", en: "If n === 0, return 1" },
          { id: "Jika n === 1, kembalikan 0", en: "If n === 1, return 0" },
          { id: "Jika n <= 1, kembalikan 1", en: "If n <= 1, return 1" },
        ],
      },
    ],
    explanation: {
      id: "count(0) sudah di bawah 1 dan terus turun ke -1, -2, dan seterusnya sampai call stack penuh. Base case n === 0 dengan hasil 0 memperbaikinya. Kalau n <= 1 mengembalikan 1, pemanggilan berhenti tetapi count(0) salah, yaitu 1.",
      en: "count(0) starts below 1 and goes to -1, -2 and so on until the call stack is full. The base case n === 0 with the result 0 fixes it. With n <= 1 returning 1 the calls stop, but count(0) is wrong: it gives 1.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "recursion-1-dropped-result",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `function size(word: string, i: number): number {
  if (i === word.length) return 0;
  size(word, i + 1);
  return 1;
}
console.log(size("lamp", 0));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "4", en: "4" },
          { id: "0", en: "0" },
          { id: "5", en: "5" },
          { id: "1", en: "1" },
        ],
      },
    ],
    explanation: {
      id: "Baris 3 memanggil size tetapi membuang hasilnya. Setiap pemanggilan yang bukan base case hanya mengembalikan 1, jadi yang paling luar juga 1. Yang benar adalah return 1 + size(word, i + 1).",
      en: "Line 3 calls size but throws its result away. Every call that is not the base case just returns 1, so the outer one returns 1 too. The right line is return 1 + size(word, i + 1).",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "recursion-1-fix-count-of",
    prompt: {
      id: "countOf(xs, target) harus mengembalikan berapa kali target muncul di xs, secara rekursif. Kode ini salah. Cari dan perbaiki. xs berisi paling banyak 100 bilangan bulat, boleh kosong.",
      en: "countOf(xs, target) must return how many times target appears in xs, using recursion. This code is wrong. Find the bug and fix it. xs holds at most 100 whole numbers and may be empty.",
    },
    starter: `function countOf(xs: number[], target: number, i: number = 0): number {
  if (i === xs.length - 1) return 0;
  const here = xs[i] === target ? 1 : 0;
  return here + countOf(xs, target, i + 1);
}`,
    solution: `function countOf(xs: number[], target: number, i: number = 0): number {
  if (i === xs.length) return 0;
  const here = xs[i] === target ? 1 : 0;
  return here + countOf(xs, target, i + 1);
}`,
    explanation: {
      id: "Base case harus berlaku setelah elemen terakhir, yaitu saat i === xs.length. Dengan xs.length - 1, elemen terakhir tidak pernah diperiksa. Pada array kosong, i = 0 tidak pernah sama dengan -1, sehingga pemanggilan tidak berhenti.",
      en: "The base case must apply after the last element, when i === xs.length. With xs.length - 1 the last element is never checked. On an empty array, i = 0 never equals -1, so the calls do not stop.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countOf([4, 2, 4], 4)", expected: "2" },
        { call: "countOf([1, 2, 3], 9)", expected: "0" },
        { call: "countOf([7], 7)", expected: "1", hidden: true },
        { call: "countOf([], 5)", expected: "0", hidden: true },
        { call: "countOf([5, 5, 5], 5)", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "recursion-1-reverse-text",
    prompt: {
      id: "Lengkapi reverse(text) secara rekursif agar mengembalikan text dengan urutan karakter terbalik. String kosong menghasilkan string kosong. Panjang text paling banyak 100.",
      en: "Complete reverse(text) with recursion so it returns text with its characters in reverse order. An empty string gives an empty string. text has at most 100 characters.",
    },
    starter: `function reverse(text: string): string {
  return text;
}`,
    solution: `function reverse(text: string): string {
  if (text === "") return "";
  return reverse(text.slice(1)) + text[0];
}`,
    explanation: {
      id: "Percayai bahwa reverse(text.slice(1)) sudah membalik sisanya. Tugasmu hanya menaruh karakter pertama di belakang. Menaruhnya di depan akan menghasilkan text yang sama persis.",
      en: "Trust that reverse(text.slice(1)) has already reversed the rest. Your only job is to put the first character at the end. Putting it in front would rebuild the same text.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'reverse("abc")', expected: '"cba"' },
        { call: 'reverse("on")', expected: '"no"' },
        { call: 'reverse("")', expected: '""', hidden: true },
        { call: 'reverse("z")', expected: '"z"', hidden: true },
        { call: 'reverse("stressed")', expected: '"desserts"', hidden: true },
      ],
    },
  },
];

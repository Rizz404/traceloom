import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "combination-permutation-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const combinationPermutation1: Question[] = [
  {
    ...base,
    id: "combination-permutation-1-subset-order",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Setiap panggilan mencetak subset saat ini sebelum menambah elemen. Rekursi menyelesaikan semua subset yang diawali 1 dulu, baru pindah ke 2 lalu 3. Subset kosong tercetak pertama sebagai {}.",
      en: "Every call prints the current subset before adding elements. The recursion finishes all subsets that start with 1 first, then moves to 2 and 3. The empty subset prints first as {}.",
    },
    task: {
      type: "output",
      code: `const items = [1, 2, 3];
const path: number[] = [];
function go(start: number): void {
  console.log("{" + path.join(",") + "}");
  for (let i = start; i < items.length; i++) {
    path.push(items[i]);
    go(i + 1);
    path.pop();
  }
}
go(0);`,
    },
  },
  {
    ...base,
    id: "combination-permutation-1-count",
    prompt: {
      id: "Ada 4 buah berbeda. Urutan pemilihan tidak penting.",
      en: "There are 4 different fruits. The order of picking does not matter.",
    },
    choices: [
      {
        prompt: {
          id: "Banyaknya semua subset, termasuk yang kosong",
          en: "Number of all subsets, including the empty one",
        },
        options: [
          { id: "8", en: "8" },
          { id: "16", en: "16" },
          { id: "24", en: "24" },
        ],
      },
      {
        prompt: { id: "Banyaknya cara memilih tepat 2 buah", en: "Number of ways to pick exactly 2 fruits" },
        options: [
          { id: "6", en: "6" },
          { id: "8", en: "8" },
          { id: "12", en: "12" },
        ],
      },
    ],
    explanation: {
      id: "Tiap buah punya dua pilihan, ambil atau tidak, jadi 2^4 = 16 subset. Untuk dua buah ada 4 × 3 = 12 urutan, dibagi 2 karena urutan tidak penting, hasilnya 6.",
      en: "Each fruit has two options, take it or not, so there are 2^4 = 16 subsets. For two fruits there are 4 × 3 = 12 ordered picks, divided by 2 because order does not matter, which gives 6.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "combination-permutation-1-pair-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "Fill in the variables right after the given line has run. Write arrays like [1, 2].",
    },
    explanation: {
      id: "Parameter start membuat pilihan berikutnya selalu berada di kanan pilihan sebelumnya. Pasangan yang terbentuk adalah 56, 57, lalu 67. Pasangan seperti 65 tidak pernah muncul.",
      en: "The start parameter keeps the next pick to the right of the previous one. The pairs formed are 56, 57 and then 67. A pair like 65 never appears.",
    },
    task: {
      type: "trace",
      code: `const items = [5, 6, 7];
const path: number[] = [];
let count = 0;
function go(start: number): void {
  if (path.length === 2) {
    count++;
    return;
  }
  for (let i = start; i < items.length; i++) {
    path.push(items[i]);
    go(i + 1);
    path.pop();
  }
}
go(0);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["path", "count"] },
        { line: 6, visit: 2, variables: ["path", "count"] },
        { line: 6, visit: 3, variables: ["path", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "combination-permutation-1-subset-logs",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap level bercabang dua: ambil atau lewati. Setelah n level ada 2^n ujung, dan hanya ujung yang mencetak. Menambah satu elemen menggandakan jumlahnya, jadi eksponensial.",
      en: "Every level splits in two: take or skip. After n levels there are 2^n ends, and only the ends print. One more element doubles the count, so it is exponential.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  function go(i: number, size: number): void {
    if (i === n) {
      console.log(size);
      return;
    }
    go(i + 1, size + 1);
    go(i + 1, size);
  }
  go(0, 0);
}`,
      call: "work(n)",
      n: 6,
      formula: "2^n",
      growth: "exponential",
    },
  },
  {
    ...base,
    id: "combination-permutation-1-reuse",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const result: string[] = [];
function go(start: number, text: string): void {
  if (text.length === 2) {
    result.push(text);
    return;
  }
  for (let i = start; i < 3; i++) {
    go(i, text + "abc"[i]);
  }
}
go(0, "");
console.log(result.join(" "));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "ab ac bc", en: "ab ac bc" },
          { id: "aa ab ac ba bb bc ca cb cc", en: "aa ab ac ba bb bc ca cb cc" },
          { id: "ab ac ba bc ca cb", en: "ab ac ba bc ca cb" },
          { id: "aa ab ac bb bc cc", en: "aa ab ac bb bc cc" },
        ],
      },
    ],
    explanation: {
      id: "Pemanggilan memakai i, bukan i + 1, sehingga huruf yang sama boleh dipilih lagi. start tetap mencegah mundur ke huruf sebelumnya, jadi ba tidak muncul.",
      en: "The call passes i, not i + 1, so the same letter may be picked again. start still prevents going back to an earlier letter, so ba does not appear.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "combination-permutation-1-combine",
    prompt: {
      id: "combine(n, k) harus mengembalikan semua cara memilih k angka berbeda dari 1 sampai n. Tiap kombinasi berurutan menaik, dan daftar kombinasinya juga berurutan menaik dibandingkan dari angka pertama. n ≥ 0 dan k ≥ 0. Untuk k = 0 hasilnya [[]], dan untuk k > n hasilnya [].",
      en: "combine(n, k) must return every way to pick k different numbers from 1 to n. Each combination is in ascending order, and the list of combinations is also ascending, compared from the first number. n ≥ 0 and k ≥ 0. For k = 0 the result is [[]], and for k > n it is [].",
    },
    starter: `function combine(n: number, k: number): number[][] {
  return [];
}`,
    solution: `function combine(n: number, k: number): number[][] {
  const result: number[][] = [];
  const path: number[] = [];
  function go(next: number): void {
    if (path.length === k) {
      result.push([...path]);
      return;
    }
    for (let x = next; x <= n; x++) {
      path.push(x);
      go(x + 1);
      path.pop();
    }
  }
  go(1);
  return result;
}`,
    explanation: {
      id: "Pilih angka x, lalu hanya pertimbangkan angka yang lebih besar. Saat path berisi k angka, simpan salinannya. Menyimpan path tanpa salinan membuat semua hasil kosong.",
      en: "Pick a number x, then only consider larger numbers. When path holds k numbers, store a copy. Storing path without copying leaves every result empty.",
    },
    task: {
      type: "code",
      tests: [
        { call: "combine(4, 2)", expected: "[[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]" },
        { call: "combine(3, 3)", expected: "[[1, 2, 3]]" },
        { call: "combine(0, 0)", expected: "[[]]", hidden: true },
        { call: "combine(2, 3)", expected: "[]", hidden: true },
        { call: "combine(3, 1)", expected: "[[1], [2], [3]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "combination-permutation-1-skip-first",
    prompt: predict,
    ...varying(
      [2, 5, 11],
      (int) => [int(1, 3), int(4, 6), int(10, 14)],
      ([x, y, z]) => ({
        explanation: {
          id: `Di sini cabang lewati dipanggil lebih dulu. Jadi subset kosong (total 0) tercetak pertama dan subset penuh (total ${x + y + z}) terakhir. Keputusan untuk elemen terakhir paling cepat berubah, sehingga ${z} muncul sebelum ${y}.`,
          en: `Here the skip branch is called first. So the empty subset (total 0) prints first and the full one (total ${x + y + z}) last. The decision for the last element changes fastest, so ${z} shows up before ${y}.`,
        },
        task: {
          type: "output",
          code: `const items = [${x}, ${y}, ${z}];
function go(i: number, total: number): void {
  if (i === items.length) {
    console.log(total);
    return;
  }
  go(i + 1, total);
  go(i + 1, total + items[i]);
}
go(0, 0);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "combination-permutation-1-first-count",
    prompt: predict,
    ...varying(
      [12, 4, 3],
      (int) => [int(4, 40), int(4, 6), int(2, 3)],
      ([p, length, k]) => {
        const items = [p, p + 3, p + 5, p + 9, p + 10, p + 15].slice(0, length);
        const ways = (right: number) => (k === 2 ? right : (right * (right - 1)) / 2);
        return {
          explanation: {
            id: `Tiap baris menghitung kombinasi ${k} angka yang angka pertamanya adalah angka itu. Sisanya hanya boleh diambil dari sebelah kanan. Jadi ${items[0]} mendapat ${ways(length - 1)} dan ${items[1]} mendapat ${ways(length - 2)}. ${k === 2 ? "Angka terakhir tidak punya angka di kanannya" : "Dua angka terakhir tidak punya cukup angka di kanannya"}, jadi hasilnya 0.`,
            en: `Each line counts the combinations of ${k} numbers whose first number is that one. The rest may only come from the right. So ${items[0]} gets ${ways(length - 1)} and ${items[1]} gets ${ways(length - 2)}. ${k === 2 ? "The last number has no number to its right" : "The last two numbers do not have enough numbers to their right"}, so the result is 0.`,
          },
          task: {
            type: "output",
            code: `const items = [${items.join(", ")}];
function count(start: number, size: number): number {
  if (size === ${k}) return 1;
  let total = 0;
  for (let i = start; i < items.length; i++) {
    total += count(i + 1, size + 1);
  }
  return total;
}
for (let i = 0; i < items.length; i++) {
  console.log(items[i], count(i + 1, 1));
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "combination-permutation-1-no-copy",
    prompt: predict,
    explanation: {
      id: "Ada 3 hasil, tetapi ketiganya adalah array path yang sama, bukan salinan. Setelah recursion selesai, semua elemen sudah di-pop, jadi path kosong. Simpan salinannya dengan [...path].",
      en: "There are 3 results, but all three are the same array path, not copies. After the recursion ends every element has been popped, so path is empty. Store a copy with [...path].",
    },
    task: {
      type: "output",
      code: `const items = [1, 2, 3];
const path: number[] = [];
const result: number[][] = [];
function go(start: number): void {
  if (path.length === 2) {
    result.push(path);
    return;
  }
  for (let i = start; i < items.length; i++) {
    path.push(items[i]);
    go(i + 1);
    path.pop();
  }
}
go(0);
console.log(result.length);
for (const item of result) console.log("[" + item.join(",") + "]");`,
    },
  },
  {
    ...base,
    id: "combination-permutation-1-leaf-trace",
    prompt: {
      id: fill.id + " Tulis array seperti [1, 2].",
      en: fill.en + " Write arrays like [1, 2].",
    },
    ...varying(
      [3, 5, 9],
      (int) => {
        const a = int(1, 9);
        const b = a + int(1, 5);
        return [a, b, b + int(1, 5)];
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Cabang ambil selalu lebih dulu. Ujung ke-1 berisi ketiga angka, ujung ke-2 [${a}, ${b}], ke-3 [${a}, ${c}], ke-4 [${a}], ke-5 [${b}, ${c}], dan ke-6 [${b}]. Setelah pop, elemen itu tidak ikut lagi di cabang lewati.`,
          en: `The take branch always comes first. End 1 holds all three numbers, end 2 [${a}, ${b}], end 3 [${a}, ${c}], end 4 [${a}], end 5 [${b}, ${c}] and end 6 [${b}]. After the pop, that element is no longer part of the skip branch.`,
        },
        task: {
          type: "trace",
          code: `const items = [${a}, ${b}, ${c}];
const path: number[] = [];
let total = 0;
function go(i: number): void {
  if (i === items.length) {
    total++;
    return;
  }
  path.push(items[i]);
  go(i + 1);
  path.pop();
  go(i + 1);
}
go(0);`,
          checkpoints: [
            { line: 6, visit: 2, variables: ["path", "total"] },
            { line: 6, visit: 4, variables: ["path", "total"] },
            { line: 6, visit: 6, variables: ["path", "total"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "combination-permutation-1-undo-trace",
    prompt: {
      id: fill.id + " Tulis array seperti [1, 2].",
      en: fill.en + " Write arrays like [1, 2].",
    },
    ...varying(
      [4, 6, 7],
      (int) => {
        const a = int(1, 9);
        const b = a + int(1, 5);
        return [a, b, b + int(1, 5)];
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Tiap pemanggilan punya start dan i sendiri. Pop kedua terjadi di pemanggilan dengan start 1. Pop ketiga terjadi di pemanggilan pertama, setelah semua pasangan berawalan ${a} selesai. Pop keempat ada di pemanggilan dengan start 2, dan ${b} masih ada di path.`,
          en: `Every call has its own start and i. The second pop happens in the call with start 1. The third pop happens in the first call, after all pairs beginning with ${a} are done. The fourth is in the call with start 2, and ${b} is still in path.`,
        },
        task: {
          type: "trace",
          code: `const items = [${a}, ${b}, ${c}];
const path: number[] = [];
function go(start: number): void {
  if (path.length === 2) return;
  for (let i = start; i < items.length; i++) {
    path.push(items[i]);
    go(i + 1);
    path.pop();
  }
}
go(0);`,
          checkpoints: [
            { line: 8, visit: 2, variables: ["start", "i", "path"] },
            { line: 8, visit: 3, variables: ["start", "i", "path"] },
            { line: 8, visit: 4, variables: ["start", "i", "path"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "combination-permutation-1-call-count",
    prompt: {
      id: "Kedua function menjelajahi semua subset dari 3 elemen. Hitung berapa kali masing-masing dipanggil, termasuk pemanggilan pertama.",
      en: "Both functions walk through all subsets of 3 elements. Count how often each one is called, including the first call.",
    },
    code: `function byStart(start: number): void {
  for (let i = start; i < 3; i++) byStart(i + 1);
}
function takeOrSkip(i: number): void {
  if (i === 3) return;
  takeOrSkip(i + 1);
  takeOrSkip(i + 1);
}
byStart(0);
takeOrSkip(0);`,
    choices: [
      {
        prompt: { id: "byStart", en: "byStart" },
        options: [
          { id: "3", en: "3" },
          { id: "8", en: "8" },
          { id: "15", en: "15" },
        ],
      },
      {
        prompt: { id: "takeOrSkip", en: "takeOrSkip" },
        options: [
          { id: "15", en: "15" },
          { id: "8", en: "8" },
          { id: "14", en: "14" },
        ],
      },
    ],
    explanation: {
      id: "Di byStart, setiap pemanggilan sudah mewakili satu subset, jadi ada 2^3 = 8 pemanggilan. Di takeOrSkip, hanya ujung pohon yang mewakili subset. Ditambah simpul di atasnya, jumlahnya 2^4 - 1 = 15.",
      en: "In byStart every call already stands for one subset, so there are 2^3 = 8 calls. In takeOrSkip only the ends of the tree stand for subsets. With the nodes above them there are 2^4 - 1 = 15.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "combination-permutation-1-required-item",
    prompt: { id: "Urutan pemilihan tidak penting.", en: "The order of picking does not matter." },
    choices: [
      {
        prompt: {
          id: "Ada 5 topping. Banyaknya subset yang pasti memuat keju",
          en: "There are 5 toppings. Number of subsets that do contain cheese",
        },
        options: [
          { id: "16", en: "16" },
          { id: "31", en: "31" },
          { id: "5", en: "5" },
        ],
      },
      {
        prompt: { id: "Banyaknya cara memilih 4 dari 6 buku", en: "Number of ways to pick 4 out of 6 books" },
        options: [
          { id: "360", en: "360" },
          { id: "15", en: "15" },
          { id: "24", en: "24" },
        ],
      },
    ],
    explanation: {
      id: "Keju sudah pasti diambil, jadi yang diputuskan tinggal 4 topping lain: 2^4 = 16. Memilih 4 buku yang diambil sama dengan memilih 2 buku yang ditinggal, yaitu 6 × 5 / 2 = 15.",
      en: "Cheese is taken for sure, so only the other 4 toppings are left to decide: 2^4 = 16. Picking the 4 books to take is the same as picking the 2 books to leave, which is 6 × 5 / 2 = 15.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "combination-permutation-1-subset-sums",
    prompt: {
      id: "subsetSums(nums) harus mengembalikan array berisi total dari setiap subset (dipilih per posisi), diurutkan menaik. Total yang sama ditulis sebanyak kemunculannya. Subset kosong totalnya 0. Angka boleh negatif, dan input boleh kosong. result.sort((a, b) => a - b) mengurutkan angka dari kecil ke besar.",
      en: "subsetSums(nums) must return the array with the total of every subset (picked by position), sorted ascending. A total that occurs more than once is listed that often. The empty subset has total 0. Numbers may be negative, and the input may be empty. result.sort((a, b) => a - b) sorts numbers from small to large.",
    },
    starter: `function subsetSums(nums: number[]): number[] {
  return [];
}`,
    solution: `function subsetSums(nums: number[]): number[] {
  const result: number[] = [];
  function go(i: number, total: number): void {
    if (i === nums.length) {
      result.push(total);
      return;
    }
    go(i + 1, total + nums[i]);
    go(i + 1, total);
  }
  go(0, 0);
  return result.sort((a, b) => a - b);
}`,
    explanation: {
      id: "Putuskan ambil atau lewati untuk tiap angka sambil membawa totalnya, lalu simpan total itu di ujung pohon. Semua 2^n subset tercatat, termasuk yang kosong. Urutkan sekali di akhir.",
      en: "Decide take or skip for each number while carrying the total, and store the total at the end of the tree. All 2^n subsets are recorded, including the empty one. Sort once at the end.",
    },
    task: {
      type: "code",
      tests: [
        { call: "subsetSums([1, 2])", expected: "[0, 1, 2, 3]" },
        { call: "subsetSums([4, 1, 6])", expected: "[0, 1, 4, 5, 6, 7, 10, 11]" },
        { call: "subsetSums([])", expected: "[0]", hidden: true },
        { call: "subsetSums([5, 5])", expected: "[0, 5, 5, 10]", hidden: true },
        { call: "subsetSums([-3, 2])", expected: "[-3, -1, 0, 2]", hidden: true },
        { call: "subsetSums([10, 2, 30])", expected: "[0, 2, 10, 12, 30, 32, 40, 42]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "combination-permutation-1-team-bug",
    prompt: {
      id: "teams(letters, k) harus mengembalikan array berisi semua tim berukuran k dari huruf-huruf letters (semuanya berbeda), tiap tim sekali. Huruf dalam tim mengikuti urutan di letters, dan tim diurutkan menurut posisi huruf pertamanya, lalu berikutnya. k ≥ 0. Untuk k = 0 hasilnya [\"\"], dan kalau k lebih besar dari panjang letters hasilnya kosong. Cari dan perbaiki bug-nya.",
      en: "teams(letters, k) must return the array with every team of size k from the letters of letters (all different), each team once. Letters in a team follow their order in letters, and teams are ordered by the position of their first letter, then the next. k ≥ 0. For k = 0 the result is [\"\"], and if k is larger than the length of letters it is empty. Find and fix the bug.",
    },
    starter: `function teams(letters: string, k: number): string[] {
  const result: string[] = [];
  function go(start: number, text: string): void {
    if (text.length === k) {
      result.push(text);
      return;
    }
    for (let i = start; i < letters.length; i++) {
      go(start + 1, text + letters[i]);
    }
  }
  go(0, "");
  return result;
}`,
    solution: `function teams(letters: string, k: number): string[] {
  const result: string[] = [];
  function go(start: number, text: string): void {
    if (text.length === k) {
      result.push(text);
      return;
    }
    for (let i = start; i < letters.length; i++) {
      go(i + 1, text + letters[i]);
    }
  }
  go(0, "");
  return result;
}`,
    explanation: {
      id: "Pemanggilan berikutnya harus mulai setelah huruf yang baru dipilih, yaitu i + 1. Dengan start + 1, posisi yang sudah lewat bisa dipilih lagi, sehingga muncul huruf kembar dan tim ganda.",
      en: "The next call must start after the letter just picked, which is i + 1. With start + 1, positions already passed can be picked again, so repeated letters and repeated teams appear.",
    },
    task: {
      type: "code",
      tests: [
        { call: "teams(\"abc\", 2)", expected: "[\"ab\", \"ac\", \"bc\"]" },
        { call: "teams(\"wxyz\", 2)", expected: "[\"wx\", \"wy\", \"wz\", \"xy\", \"xz\", \"yz\"]" },
        { call: "teams(\"abcd\", 3)", expected: "[\"abc\", \"abd\", \"acd\", \"bcd\"]", hidden: true },
        { call: "teams(\"ab\", 0)", expected: "[\"\"]", hidden: true },
        { call: "teams(\"ab\", 3)", expected: "[]", hidden: true },
        { call: "teams(\"\", 0)", expected: "[\"\"]", hidden: true },
      ],
    },
  },
];

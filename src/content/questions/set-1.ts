import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "set-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const set1: Question[] = [
  {
    ...base,
    id: "set-1-add-delete",
    prompt: predict,
    explanation: {
      id: "Menambah \"red\" untuk kedua kalinya tidak berpengaruh, jadi size 2. delete mengembalikan true saat nilainya ada dan false saat tidak ada. Setelah dihapus, has mengembalikan false.",
      en: "Adding \"red\" a second time does nothing, so size is 2. delete returns true when the value was there and false when it was not. After the removal, has returns false.",
    },
    task: {
      type: "output",
      code: `const colors = new Set<string>();
colors.add("red");
colors.add("blue");
colors.add("red");
console.log(colors.size);
console.log(colors.delete("red"));
console.log(colors.delete("green"));
console.log(colors.has("red"), colors.size);`,
    },
  },
  {
    ...base,
    id: "set-1-order",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const seen = new Set([3, 1, 3, 2, 1]);
seen.add(3);
let line = "";
for (const value of seen) line += value;
console.log(line);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "123", en: "123" },
          { id: "31321", en: "31321" },
          { id: "312", en: "312" },
          { id: "213", en: "213" },
        ],
      },
    ],
    explanation: {
      id: "Set menyimpan tiap nilai sekali, sesuai urutan pertama kali masuk. Set tidak mengurutkan nilai, dan menambahkan 3 lagi tidak memindahkannya.",
      en: "A Set keeps each value once, in the order it was first added. It does not sort, and adding 3 again does not move it.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "set-1-first-repeat",
    prompt: fill,
    explanation: {
      id: "Sebelum menambah, loop memeriksa apakah nilainya sudah pernah dilihat. Nilai 7 muncul lagi pada putaran ketiga, jadi repeat = 7 dan break berjalan. Nilai 4 yang juga berulang tidak pernah dicapai.",
      en: "Before adding, the loop checks whether the value was seen already. 7 shows up again on the third pass, so repeat = 7 and break runs. The repeated 4 is never reached.",
    },
    task: {
      type: "trace",
      code: `const numbers = [7, 4, 7, 4];
const seen = new Set<number>();
let repeat = -1;
for (const x of numbers) {
  if (seen.has(x)) {
    repeat = x;
    break;
  }
  seen.add(x);
}
const size = seen.size;`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["x", "repeat"] },
        { line: 6, visit: 1, variables: ["x", "repeat"] },
        { line: 11, visit: 1, variables: ["repeat", "size"] },
      ],
    },
  },
  {
    ...base,
    id: "set-1-references",
    prompt: predict,
    explanation: {
      id: "Set membandingkan object berdasarkan referensi, bukan isinya. b isinya sama dengan a tetapi object yang berbeda, jadi keduanya disimpan. c menunjuk object yang sama dengan a, sehingga tidak menambah apa pun.",
      en: "A Set compares objects by reference, not by content. b has the same content as a but is a different object, so both are stored. c points to the same object as a, so it adds nothing.",
    },
    task: {
      type: "output",
      code: `const a = { id: 1 };
const b = { id: 1 };
const c = a;
const set = new Set([a, b, c]);
console.log(set.size);
console.log(set.has(c));
console.log(set.has({ id: 1 }));`,
    },
  },
  {
    ...base,
    id: "set-1-has-cost",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Loop pertama mencetak sekali per putaran, tetapi Set hanya menyimpan 0, 1, dan 2 jika n cukup besar. Loop kedua berjalan n kali dan mencetak sekali per putaran, apa pun hasil has. Totalnya 2n, linear.",
      en: "The first loop logs once per pass, although the Set only ever holds 0, 1 and 2 when n is large enough. The second loop runs n times and logs once per pass, whatever has returns. The total is 2n, linear.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const seen = new Set<number>();
  for (let i = 0; i < n; i++) {
    seen.add(i % 3);
    console.log("add", i);
  }
  for (let i = 0; i < n; i++) {
    console.log(seen.has(i));
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "2n",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "set-1-unique",
    prompt: {
      id: "unique(xs) harus mengembalikan array baru berisi nilai xs tanpa duplikat, sesuai urutan kemunculan pertama. xs boleh kosong dan tidak boleh diubah.",
      en: "unique(xs) must return a new array with the values of xs without duplicates, in the order of first appearance. xs may be empty and must not be changed.",
    },
    starter: `function unique(xs: number[]): number[] {
  return xs;
}`,
    solution: `function unique(xs: number[]): number[] {
  return [...new Set(xs)];
}`,
    explanation: {
      id: "new Set(xs) membuang duplikat dan menjaga urutan pertama, lalu spread mengubahnya kembali menjadi array. Mengurutkan xs lebih dulu salah, karena urutan berubah dan xs ikut termodifikasi.",
      en: "new Set(xs) drops duplicates and keeps the first order, and spread turns it back into an array. Sorting xs first is wrong, because the order changes and xs is modified.",
    },
    task: {
      type: "code",
      tests: [
        { call: "unique([2, 1, 2, 3, 1])", expected: "[2, 1, 3]" },
        { call: "unique([5, 5, 5])", expected: "[5]" },
        { call: "unique([])", expected: "[]", hidden: true },
        { call: "unique([0, -1, 0])", expected: "[0, -1]", hidden: true },
        { call: "((xs) => [unique(xs), xs])([3, 1, 3])", expected: "[[3, 1], [3, 1, 3]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "set-1-copy",
    prompt: predict,
    ...varying(
      [4, 15, 23, 37],
      (int) => [int(1, 9), int(11, 19), int(21, 29), int(31, 39)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `\`new Set(items)\` menyalin nilai yang ada saat itu, yaitu ${a} dan ${b}. Menambah ${c} ke array sesudahnya tidak masuk ke Set. \`[...set]\` juga array baru, jadi \`push\` ke sana tidak mengubah Set.`,
          en: `\`new Set(items)\` copies the values that exist at that moment, ${a} and ${b}. Adding ${c} to the array afterwards does not reach the Set. \`[...set]\` is a new array too, so \`push\` on it does not change the Set.`,
        },
        task: {
          type: "output",
          code: `const items = [${a}, ${b}, ${a}];
const set = new Set(items);
items.push(${c});
console.log(items.length, set.size);
console.log(set.has(${c}));
const list = [...set];
list.push(${d});
console.log(list.length, set.size);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "set-1-guest-check",
    prompt: predict,
    ...varying(
      [3, 12, 25, 31],
      (int) => [int(1, 9), int(11, 19), int(21, 29), int(31, 39)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Loop berjalan atas \`arrivals\`, bukan atas Set. Jadi ${b} dicetak dua kali karena muncul dua kali di \`arrivals\`, dan ${d} dilewati karena tidak diundang. \`has\` tidak mengubah Set, jadi size tetap 3.`,
          en: `The loop runs over \`arrivals\`, not over the Set. So ${b} is printed twice because it appears twice in \`arrivals\`, and ${d} is skipped because it was not invited. \`has\` does not change the Set, so size stays 3.`,
        },
        task: {
          type: "output",
          code: `const invited = new Set([${a}, ${b}, ${c}]);
const arrivals = [${b}, ${d}, ${b}, ${a}];
for (const guest of arrivals) {
  if (invited.has(guest)) console.log(guest);
}
console.log(invited.size);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "set-1-toggle",
    prompt: predict,
    ...varying(
      [2, 14, 27],
      (int) => [int(1, 9), int(11, 19), int(21, 29)],
      ([a, b, c]) => ({
        explanation: {
          id: `Setiap nilai dihapus kalau sudah ada, dan ditambah kalau belum. Jadi size naik turun: 1, 2, 1, 2, 1, 2. ${a} muncul tiga kali sehingga akhirnya ada. ${b} muncul dua kali sehingga akhirnya tidak ada.`,
          en: `Each value is deleted when it is there and added when it is not. So size goes up and down: 1, 2, 1, 2, 1, 2. ${a} appears three times, so it ends up inside. ${b} appears twice, so it ends up gone.`,
        },
        task: {
          type: "output",
          code: `const lit = new Set<number>();
for (const room of [${a}, ${b}, ${a}, ${c}, ${b}, ${a}]) {
  if (lit.has(room)) lit.delete(room);
  else lit.add(room);
  console.log(lit.size);
}
console.log(lit.has(${a}), lit.has(${b}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "set-1-move-to-end",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const tags = new Set(["a", "b", "c"]);
tags.add("a");
tags.delete("b");
tags.add("b");
console.log([...tags].join(""));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "abc", en: "abc" },
          { id: "cba", en: "cba" },
          { id: "acb", en: "acb" },
          { id: "acab", en: "acab" },
        ],
      },
    ],
    explanation: {
      id: "Menambah \"a\" yang sudah ada tidak memindahkannya. \"b\" dihapus, lalu ditambah lagi sebagai nilai baru, sehingga pindah ke akhir.",
      en: "Adding \"a\", which is already there, does not move it. \"b\" is deleted and then added again as a new value, so it moves to the end.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "set-1-count-repeats",
    prompt: fill,
    ...varying(
      [6, 13, 28],
      (int) => [int(1, 9), int(11, 19), int(21, 29)],
      ([a, b, c]) => ({
        explanation: {
          id: `Setiap nilai yang sudah ada menambah \`repeats\`, tanpa berhenti. Itu terjadi untuk ${a} (dua kali) dan ${b} (sekali), jadi \`repeats\` = 3. Set hanya berisi ${a}, ${b}, dan ${c}, jadi \`unique\` = 3.`,
          en: `Every value that is already there raises \`repeats\`, without stopping. That happens for ${a} (twice) and ${b} (once), so \`repeats\` = 3. The Set only holds ${a}, ${b} and ${c}, so \`unique\` = 3.`,
        },
        task: {
          type: "trace",
          code: `const nums = [${a}, ${b}, ${a}, ${c}, ${a}, ${b}];
const seen = new Set<number>();
let repeats = 0;
for (const x of nums) {
  if (seen.has(x)) {
    repeats++;
  } else {
    seen.add(x);
  }
}
const unique = seen.size;`,
          checkpoints: [
            { line: 6, visit: 2, variables: ["x", "repeats"] },
            { line: 11, visit: 1, variables: ["repeats", "unique"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "set-1-mutated-object",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const user = { name: "Ana" };
const online = new Set([user]);
user.name = "Budi";
online.add(user);
console.log(online.has(user), online.size);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "true 1", en: "true 1" },
          { id: "true 2", en: "true 2" },
          { id: "false 1", en: "false 1" },
          { id: "false 2", en: "false 2" },
        ],
      },
    ],
    explanation: {
      id: "Set melihat identitas object, bukan isinya. Mengubah name tidak membuat object baru, jadi user tetap ditemukan dan add tidak menambah apa pun.",
      en: "A Set looks at the identity of an object, not its content. Changing name does not create a new object, so user is still found and add adds nothing.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "set-1-fix-duplicate",
    prompt: {
      id: "Perbaiki hasDuplicate(xs). Fungsi ini harus mengembalikan true hanya kalau ada nilai yang muncul lebih dari sekali. Untuk array kosong, kembalikan false.",
      en: "Fix hasDuplicate(xs). It must return true only when some value appears more than once. For an empty array, return false.",
    },
    starter: `function hasDuplicate(xs: number[]): boolean {
  const seen = new Set<number>();
  for (const x of xs) {
    seen.add(x);
    if (seen.has(x)) return true;
  }
  return false;
}`,
    solution: `function hasDuplicate(xs: number[]): boolean {
  const seen = new Set<number>();
  for (const x of xs) {
    if (seen.has(x)) return true;
    seen.add(x);
  }
  return false;
}`,
    explanation: {
      id: "Kalau nilai ditambah dulu, has pasti true, bahkan pada kemunculan pertama. Periksa dulu, baru tambah.",
      en: "When the value is added first, has is always true, even on its first appearance. Check first, then add.",
    },
    task: {
      type: "code",
      tests: [
        { call: "hasDuplicate([1, 2, 1])", expected: "true" },
        { call: "hasDuplicate([1, 2, 3])", expected: "false" },
        { call: "hasDuplicate([])", expected: "false", hidden: true },
        { call: "hasDuplicate([4, 5, 6, 6])", expected: "true", hidden: true },
        { call: "hasDuplicate([0])", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "set-1-jumps",
    prompt: fill,
    ...varying(
      [1, 1, 0],
      (int) => [int(0, 3), int(0, 2), int(0, 1)],
      (picks) => {
        const free = [1, 2, 3, 4];
        const [p, q, r] = picks.map((i) => free.splice(i, 1)[0]);
        const jumps = [0, 0, 0, 0, 0];
        jumps[0] = p;
        jumps[p] = q;
        jumps[q] = r;
        jumps[r] = p;
        return {
          explanation: {
            id: `Program melompat 0, ${p}, ${q}, ${r}, lalu kembali ke ${p}. ${p} sudah ada di \`visited\`, jadi loop berhenti dengan \`i\` = ${p}. Ada 4 posisi yang dikunjungi. Posisi ${free[0]} tidak pernah dicapai. Tanpa Set, loop ini tidak akan berhenti.`,
            en: `The program jumps 0, ${p}, ${q}, ${r}, then back to ${p}. ${p} is already in \`visited\`, so the loop stops with \`i\` = ${p}. 4 positions were visited. Position ${free[0]} is never reached. Without the Set this loop would not end.`,
          },
          task: {
            type: "trace",
            code: `const jumps = [${jumps.join(", ")}];
const visited = new Set<number>();
let i = 0;
while (!visited.has(i)) {
  visited.add(i);
  i = jumps[i];
}
const count = visited.size;`,
            checkpoints: [
              { line: 6, visit: 2, variables: ["i"] },
              { line: 6, visit: 4, variables: ["i"] },
              { line: 8, visit: 1, variables: ["count"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "set-1-missing",
    prompt: {
      id: "Tulis missing(n, xs). Kembalikan array berisi angka dari 1 sampai n yang tidak ada di xs, dari kecil ke besar. xs boleh berisi duplikat dan angka di luar 1 sampai n. Kalau n adalah 0, kembalikan array kosong.",
      en: "Write missing(n, xs). Return an array of the numbers from 1 to n that are not in xs, from small to large. xs may hold duplicates and numbers outside 1 to n. When n is 0, return an empty array.",
    },
    starter: `function missing(n: number, xs: number[]): number[] {
  return [];
}`,
    solution: `function missing(n: number, xs: number[]): number[] {
  const present = new Set(xs);
  const result: number[] = [];
  for (let value = 1; value <= n; value++) {
    if (!present.has(value)) result.push(value);
  }
  return result;
}`,
    explanation: {
      id: "Masukkan xs ke Set sekali, lalu periksa setiap angka 1 sampai n dengan has. Meloop xs saja tidak cukup, karena angka yang hilang tidak ada di xs.",
      en: "Put xs into a Set once, then check every number from 1 to n with has. Looping over xs alone is not enough, because the missing numbers are not in xs.",
    },
    task: {
      type: "code",
      tests: [
        { call: "missing(5, [2, 4])", expected: "[1, 3, 5]" },
        { call: "missing(3, [3, 1, 2])", expected: "[]" },
        { call: "missing(0, [1])", expected: "[]", hidden: true },
        { call: "missing(4, [])", expected: "[1, 2, 3, 4]", hidden: true },
        { call: "missing(3, [2, 2, 9, -1])", expected: "[1, 3]", hidden: true },
      ],
    },
  },
];

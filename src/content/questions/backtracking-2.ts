import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "backtracking-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const backtracking2: Question[] = [
  {
    ...base,
    id: "backtracking-2-prune-output",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Setiap panggilan mencetak totalnya. Cabang yang membuat total lebih dari 6 tidak pernah dipanggil. Jadi 4 + 5 dan 5 tambah angka lain tidak muncul.",
      en: "Every call prints its total. A branch that would push the total above 6 is never called. So 4 + 5 and anything added to 5 never appear.",
    },
    task: {
      type: "output",
      code: `const nums = [2, 4, 5];
function go(start: number, total: number): void {
  console.log(total);
  for (let i = start; i < nums.length; i++) {
    if (total + nums[i] > 6) continue;
    go(i + 1, total + nums[i]);
  }
}
go(0, 0);`,
    },
  },
  {
    ...base,
    id: "backtracking-2-safe-prune",
    prompt: {
      id: "Sebuah backtracking mencari subset dengan jumlah sama dengan target. Ia langsung berhenti saat total > target. Syarat mana yang membuat pemangkasan ini pasti aman?",
      en: "A backtracking search looks for a subset whose sum equals target. It stops as soon as total > target. Which condition guarantees that this pruning is safe?",
    },
    choices: [
      {
        prompt: { id: "Syarat", en: "Condition" },
        options: [
          { id: "Semua angka berbeda", en: "All numbers are different" },
          { id: "Jumlah angkanya genap", en: "There is an even count of numbers" },
          { id: "Tidak ada angka negatif", en: "No number is negative" },
          { id: "target lebih besar dari setiap angka", en: "target is larger than every number" },
        ],
      },
    ],
    explanation: {
      id: "Tanpa angka negatif, total tidak pernah turun saat cabang diperpanjang, jadi yang sudah lewat target tidak bisa kembali. Dengan angka negatif, misalnya 5 lalu -2 untuk target 3, pemangkasan membuang jawaban yang benar.",
      en: "Without negative numbers the total never goes down as a branch grows, so once past the target it cannot come back. With negatives, for example 5 then -2 for target 3, pruning throws away a correct answer.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "backtracking-2-no-adjacent",
    prompt: {
      id: "noDoubleOnes(n) harus mengembalikan semua string biner sepanjang n yang tidak mengandung \"11\", dalam urutan menaik (0 dicoba sebelum 1). n ≥ 0, dan untuk n = 0 hasilnya [\"\"].",
      en: "noDoubleOnes(n) must return every binary string of length n that does not contain \"11\", in ascending order (try 0 before 1). n ≥ 0, and for n = 0 the result is [\"\"].",
    },
    starter: `function noDoubleOnes(n: number): string[] {
  const result: string[] = [];
  function go(text: string): void {
    if (text.length === n) {
      result.push(text);
      return;
    }
    go(text + "0");
    go(text + "1");
  }
  go("");
  return result;
}`,
    solution: `function noDoubleOnes(n: number): string[] {
  const result: string[] = [];
  function go(text: string): void {
    if (text.length === n) {
      result.push(text);
      return;
    }
    go(text + "0");
    if (text[text.length - 1] !== "1") go(text + "1");
  }
  go("");
  return result;
}`,
    explanation: {
      id: "Angka 1 hanya boleh ditambahkan jika karakter sebelumnya bukan 1. Memeriksa sebelum memanggil membuang seluruh cabang sekaligus. String di sini tidak perlu undo karena setiap panggilan mendapat string baru.",
      en: "A 1 may be added only when the previous character is not 1. Checking before the call drops the whole branch at once. No undo is needed here because every call gets a new string.",
    },
    task: {
      type: "code",
      tests: [
        { call: "noDoubleOnes(2)", expected: '["00", "01", "10"]' },
        { call: "noDoubleOnes(3)", expected: '["000", "001", "010", "100", "101"]' },
        { call: "noDoubleOnes(0)", expected: '[""]', hidden: true },
        { call: "noDoubleOnes(1)", expected: '["0", "1"]', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "backtracking-2-limit-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Huruf a tidak boleh mengikuti a. Jadi setelah a hanya b yang dicoba, sedangkan setelah b keduanya dicoba. Hasil lengkapnya ab, ba, dan bb, sehingga found berakhir 3.",
      en: "An a may not follow an a. So after a only b is tried, while after b both are tried. The complete results are ab, ba and bb, so found ends at 3.",
    },
    task: {
      type: "trace",
      code: `let found = 0;
function go(text: string): void {
  if (text.length === 2) {
    found++;
    return;
  }
  for (const ch of "ab") {
    if (ch === "a" && text.endsWith("a")) continue;
    go(text + ch);
  }
}
go("");
console.log(found);`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["text", "found"] },
        { line: 4, visit: 2, variables: ["text", "found"] },
        { line: 4, visit: 3, variables: ["text", "found"] },
      ],
    },
  },
  {
    ...base,
    id: "backtracking-2-one-one",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Aturan ones ≤ 1 hanya meloloskan string tanpa angka 1 (satu buah) dan string dengan tepat satu angka 1 (n buah). Jadi ada n + 1 log, padahal tanpa aturan itu ada 2^n. Yang linear adalah jumlah log, bukan seluruh pekerjaan rekursinya.",
      en: "The rule ones ≤ 1 only lets through the string with no 1 (one of them) and the strings with exactly one 1 (n of them). So there are n + 1 logs, while without the rule there would be 2^n. The log count is linear, not all the work of the recursion.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  function go(text: string, ones: number): void {
    if (ones > 1) return;
    if (text.length === n) {
      console.log(text);
      return;
    }
    go(text + "0", ones);
    go(text + "1", ones + 1);
  }
  go("", 0);
}`,
      call: "work(n)",
      n: 8,
      formula: "n+1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "backtracking-2-parentheses",
    prompt: {
      id: "brackets(n) harus mengembalikan semua susunan valid dari n pasang kurung. Valid berarti setiap \")\" menutup \"(\" sebelumnya. Di setiap posisi, coba \"(\" lebih dulu, lalu \")\". n ≥ 0, dan untuk n = 0 hasilnya [\"\"].",
      en: "brackets(n) must return every valid arrangement of n pairs of parentheses. Valid means every \")\" closes an earlier \"(\". At each position try \"(\" first, then \")\". n ≥ 0, and for n = 0 the result is [\"\"].",
    },
    starter: `function brackets(n: number): string[] {
  return [];
}`,
    solution: `function brackets(n: number): string[] {
  const result: string[] = [];
  function go(text: string, open: number, close: number): void {
    if (text.length === 2 * n) {
      result.push(text);
      return;
    }
    if (open < n) go(text + "(", open + 1, close);
    if (close < open) go(text + ")", open, close + 1);
  }
  go("", 0, 0);
  return result;
}`,
    explanation: {
      id: "Dua aturan memangkas cabang: \"(\" hanya boleh selama belum n buah, dan \")\" hanya boleh jika ada \"(\" yang belum ditutup. Dengan begitu setiap string yang selesai pasti valid. Menyaring semua string setelah jadi jauh lebih boros.",
      en: "Two rules prune branches: \"(\" is allowed only while there are fewer than n, and \")\" only when an \"(\" is still open. So every finished string is valid. Building every string and filtering afterwards wastes much more work.",
    },
    task: {
      type: "code",
      tests: [
        { call: "brackets(2)", expected: '["(())", "()()"]' },
        { call: "brackets(3)", expected: '["((()))", "(()())", "(())()", "()(())", "()()()"]' },
        { call: "brackets(0)", expected: '[""]', hidden: true },
        { call: "brackets(1)", expected: '["()"]', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "backtracking-2-check-at-start",
    prompt: predict,
    ...varying(
      [3, 4, 0],
      (int) => [int(2, 8), int(2, 8), int(0, 1)],
      ([a, b, d]) => {
        const limit = Math.max(a, b) + d;
        return {
          explanation: {
            id: `Pemeriksaan ada di awal function, jadi panggilan dengan total ${a + b} tetap terjadi. Ia mencetak ${a + b} dulu, baru berhenti karena lebih dari ${limit}. Jadi angka 1 tidak pernah ditambahkan ke total itu. Kalau pemeriksaan dilakukan sebelum memanggil, ${a + b} tidak akan muncul sama sekali.`,
            en: `The check sits at the start of the function, so the call with total ${a + b} still happens. It prints ${a + b} first and only then stops, because it is above ${limit}. So the 1 is never added to that total. With a check before the call, ${a + b} would not appear at all.`,
          },
          task: {
            type: "output",
            code: `const nums = [${a}, ${b}, 1];
function go(i: number, total: number): void {
  console.log(total);
  if (total > ${limit} || i === nums.length) return;
  go(i + 1, total + nums[i]);
  go(i + 1, total);
}
go(0, 0);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "backtracking-2-sorted-break",
    prompt: predict,
    ...varying(
      [2, 1, 2],
      (int) => [int(2, 6), int(1, 3), int(1, 4)],
      ([a, gap, extra]) => {
        const b = a + gap;
        const c = a + b + extra;
        return {
          explanation: {
            id: `Setiap angka dicetak sebelum diperiksa. Array sudah terurut, jadi saat ${c} terlalu besar, break menghentikan seluruh loop itu. Angka ${c + 1} tidak pernah dicetak. continue akan tetap mencobanya walau percuma.`,
            en: `Each number is printed before it is checked. The array is sorted, so once ${c} is too big, break ends that whole loop. ${c + 1} is never printed. continue would still try it for nothing.`,
          },
          task: {
            type: "output",
            code: `const nums = [${a}, ${b}, ${c}, ${c + 1}];
function go(start: number, total: number): void {
  for (let i = start; i < nums.length; i++) {
    console.log(nums[i]);
    if (total + nums[i] > ${a + b}) break;
    go(i + 1, total + nums[i]);
  }
}
go(0, 0);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "backtracking-2-first-answer",
    prompt: predict,
    ...varying(
      3,
      (int) => int(2, 30),
      (a) => ({
        explanation: {
          id: `Begitu total ${2 * a + 2} ditemukan, true diteruskan ke atas. Operator || tidak menjalankan sisi kanannya kalau sisi kiri sudah true, jadi cabang lain tidak dijelajahi. Termasuk cabang yang melewati ${a} di panggilan pertama.`,
          en: `As soon as the total ${2 * a + 2} is found, true is passed upwards. The || operator does not run its right side when the left side is already true, so no other branch is explored. That includes the branch that skips ${a} in the first call.`,
        },
        task: {
          type: "output",
          code: `const nums = [${a}, ${a + 1}, ${a + 2}];
function go(i: number, total: number): boolean {
  console.log(total);
  if (total === ${2 * a + 2}) return true;
  if (i === nums.length || total > ${2 * a + 2}) return false;
  return go(i + 1, total + nums[i]) || go(i + 1, total);
}
console.log(go(0, 0));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "backtracking-2-gap-trace",
    prompt: {
      id: "Aturannya: dua angka bersebelahan harus berselisih minimal 2. Math.abs memberi selisih tanpa tanda minus. " + fill.id,
      en: "The rule: two neighbors must differ by at least 2. Math.abs gives the difference without a minus sign. " + fill.en,
    },
    ...varying(
      4,
      (int) => int(2, 30),
      (x) => ({
        explanation: {
          id: `skipped bertambah setiap kali sebuah pilihan ditolak. Setelah ${x}, angka ${x} dan ${x + 1} ditolak. Setelah ${x + 1}, ketiga angka ditolak, jadi cabang itu buntu. Setelah ${x + 2}, hanya ${x} yang lolos.`,
          en: `skipped goes up every time a choice is rejected. After ${x}, both ${x} and ${x + 1} are rejected. After ${x + 1}, all three numbers are rejected, so that branch is a dead end. After ${x + 2}, only ${x} passes.`,
        },
        task: {
          type: "trace",
          code: `const digits = [${x}, ${x + 1}, ${x + 2}];
let skipped = 0;
function go(text: string, last: number, size: number): void {
  if (size === 2) return;
  for (const d of digits) {
    if (size > 0 && Math.abs(d - last) < 2) {
      skipped++;
      continue;
    }
    go(text + d, d, size + 1);
  }
}
go("", 0, 0);`,
          checkpoints: [
            { line: 7, visit: 2, variables: ["d", "last", "skipped"] },
            { line: 7, visit: 4, variables: ["d", "last", "skipped"] },
            { line: 7, visit: 6, variables: ["d", "last", "skipped"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "backtracking-2-cannot-reach",
    prompt: {
      id: "Program mencari subset dengan total minimal target. rest adalah jumlah angka yang belum diputuskan. " + fill.id,
      en: "The program looks for subsets with a total of at least target. rest is the sum of the numbers not decided yet. " + fill.en,
    },
    ...varying(
      [6, 5, 2],
      (int) => [int(5, 9), int(5, 9), int(1, 4)],
      ([a, b, c]) => ({
        explanation: {
          id: `total + rest adalah total terbesar yang masih bisa dicapai. Melewati ${b} membuat batas itu ${a + c}, kurang dari ${a + b}, jadi cabang dipangkas. Melewati ${a} membuat batasnya ${b + c}, juga terlalu kecil. Di sini yang dipangkas adalah total yang tidak mungkin cukup, bukan yang kebesaran.`,
          en: `total + rest is the largest total still possible. Skipping ${b} makes that limit ${a + c}, below ${a + b}, so the branch is cut. Skipping ${a} makes it ${b + c}, also too small. Here the cut is for totals that can never be enough, not for totals that are too big.`,
        },
        task: {
          type: "trace",
          code: `const nums = [${a}, ${b}, ${c}];
const target = ${a + b};
let cut = 0;
function go(i: number, total: number, rest: number): void {
  if (total + rest < target) {
    cut++;
    return;
  }
  if (i === nums.length) return;
  go(i + 1, total + nums[i], rest - nums[i]);
  go(i + 1, total, rest - nums[i]);
}
go(0, 0, ${a + b + c});`,
          checkpoints: [
            { line: 6, visit: 1, variables: ["i", "total", "rest"] },
            { line: 6, visit: 2, variables: ["i", "total", "rest"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "backtracking-2-call-count",
    prompt: {
      id: "Hitung berapa kali go dipanggil, termasuk panggilan pertama.",
      en: "Count how many times go is called, including the first call.",
    },
    code: `function go(text: string): void {
  if (text.length === 3) return;
  go(text + "0");
  if (!text.endsWith("1")) go(text + "1");
}
go("");`,
    choices: [
      {
        prompt: {
          id: "Kalau syarat if di depan go(text + \"1\") dihapus",
          en: "If the if condition in front of go(text + \"1\") is removed",
        },
        options: [
          { id: "8", en: "8" },
          { id: "14", en: "14" },
          { id: "15", en: "15" },
        ],
      },
      {
        prompt: { id: "Program seperti yang tertulis", en: "The program as written" },
        options: [
          { id: "11", en: "11" },
          { id: "5", en: "5" },
          { id: "12", en: "12" },
        ],
      },
    ],
    explanation: {
      id: "Tanpa syarat, tiap panggilan sampai panjang 3 bercabang dua: 1 + 2 + 4 + 8 = 15 panggilan. Dengan pruning, jumlah teks per panjang adalah 1, 2, 3, dan 5, totalnya 11. Yang hilang bukan hanya teks akhir, tetapi juga panggilan di atasnya.",
      en: "Without the condition every call below length 3 splits in two: 1 + 2 + 4 + 8 = 15 calls. With pruning the number of texts per length is 1, 2, 3 and 5, which makes 11. Not only final texts disappear, but the calls above them too.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "backtracking-2-early-rule",
    prompt: {
      id: "Sebuah backtracking menyusun string dari huruf a dan b, satu huruf per panggilan, sampai panjang 4. Untuk aturan mana string yang belum lengkap aman dibuang begitu ia melanggar?",
      en: "A backtracking search builds strings from the letters a and b, one letter per call, up to length 4. For which rule is it safe to drop an unfinished string as soon as it breaks the rule?",
    },
    choices: [
      {
        prompt: { id: "Aturan", en: "Rule" },
        options: [
          { id: "Minimal ada satu b", en: "There is at least one b" },
          { id: "Tidak ada dua a bersebelahan", en: "No two a letters are side by side" },
          { id: "Huruf terakhirnya b", en: "The last letter is b" },
          { id: "Jumlah a sama dengan jumlah b", en: "There are as many a letters as b letters" },
        ],
      },
    ],
    explanation: {
      id: "Kalau \"aa\" sudah ada, menambah huruf di belakang tidak akan menghapusnya. Tiga aturan lain masih bisa terpenuhi nanti: b bisa datang belakangan, huruf terakhir berubah, dan jumlahnya bisa jadi seimbang.",
      en: "Once \"aa\" is there, adding letters at the end never removes it. The other three rules can still be met later: a b may come afterwards, the last letter changes and the counts can even out.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "backtracking-2-break-bug",
    prompt: {
      id: "countSums(nums, target) harus mengembalikan banyaknya subset (dipilih per posisi) yang jumlahnya tepat target. Semua angka positif, urutannya acak, dan nums boleh kosong. target ≥ 0, dan untuk target = 0 hasilnya 1 (subset kosong). Cari dan perbaiki bug pada pemangkasannya.",
      en: "countSums(nums, target) must return how many subsets (picked by position) add up to exactly target. All numbers are positive, in no particular order, and nums may be empty. target ≥ 0, and for target = 0 the result is 1 (the empty subset). Find and fix the bug in the pruning.",
    },
    starter: `function countSums(nums: number[], target: number): number {
  let count = 0;
  function go(start: number, total: number): void {
    if (total === target) {
      count++;
      return;
    }
    for (let i = start; i < nums.length; i++) {
      if (total + nums[i] > target) break;
      go(i + 1, total + nums[i]);
    }
  }
  go(0, 0);
  return count;
}`,
    solution: `function countSums(nums: number[], target: number): number {
  let count = 0;
  function go(start: number, total: number): void {
    if (total === target) {
      count++;
      return;
    }
    for (let i = start; i < nums.length; i++) {
      if (total + nums[i] > target) continue;
      go(i + 1, total + nums[i]);
    }
  }
  go(0, 0);
  return count;
}`,
    explanation: {
      id: "break hanya aman kalau angkanya terurut naik: baru saat itu semua angka berikutnya pasti juga terlalu besar. Di array acak, angka kecil bisa ada di belakang angka besar. Pakai continue, atau urutkan dulu.",
      en: "break is safe only when the numbers are sorted ascending: only then are all later numbers too big as well. In an unsorted array a small number can sit behind a big one. Use continue, or sort first.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countSums([5, 1, 2], 3)", expected: "1" },
        { call: "countSums([1, 2, 3], 3)", expected: "2" },
        { call: "countSums([4, 2, 3, 1], 5)", expected: "2", hidden: true },
        { call: "countSums([], 0)", expected: "1", hidden: true },
        { call: "countSums([7, 8], 6)", expected: "0", hidden: true },
        { call: "countSums([2, 2, 2], 4)", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "backtracking-2-queens",
    prompt: {
      id: "countQueens(n) harus mengembalikan banyaknya cara menaruh n ratu di papan n × n sehingga tidak ada dua ratu di baris, kolom, atau diagonal yang sama. n dari 1 sampai 6. Kalau tidak ada cara, hasilnya 0.",
      en: "countQueens(n) must return the number of ways to place n queens on an n × n board so that no two share a row, column or diagonal. n is from 1 to 6. If there is no way, the result is 0.",
    },
    starter: `function countQueens(n: number): number {
  return 0;
}`,
    solution: `function countQueens(n: number): number {
  const cols: number[] = [];
  let count = 0;
  function safe(col: number): boolean {
    const row = cols.length;
    for (let r = 0; r < row; r++) {
      if (cols[r] === col || Math.abs(cols[r] - col) === row - r) return false;
    }
    return true;
  }
  function go(): void {
    if (cols.length === n) {
      count++;
      return;
    }
    for (let col = 0; col < n; col++) {
      if (!safe(col)) continue;
      cols.push(col);
      go();
      cols.pop();
    }
  }
  go();
  return count;
}`,
    explanation: {
      id: "Isi satu baris per level, jadi aturan baris otomatis terpenuhi. Sebelum memanggil, periksa kolom dan diagonal terhadap ratu yang sudah ada. Dua ratu satu diagonal kalau selisih kolomnya sama dengan selisih barisnya.",
      en: "Fill one row per level, so the row rule holds by itself. Before the call, check the column and diagonals against the queens already placed. Two queens share a diagonal when their column difference equals their row difference.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countQueens(4)", expected: "2" },
        { call: "countQueens(1)", expected: "1" },
        { call: "countQueens(2)", expected: "0", hidden: true },
        { call: "countQueens(5)", expected: "10", hidden: true },
        { call: "countQueens(6)", expected: "4", hidden: true },
      ],
    },
  },
];

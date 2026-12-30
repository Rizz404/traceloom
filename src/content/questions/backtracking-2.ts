import type { Question } from "../types";

const base = { version: 1, level: "backtracking-2" };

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
];

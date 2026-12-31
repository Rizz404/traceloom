import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "stack-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const stack1: Question[] = [
  {
    ...base,
    id: "stack-1-push-pop",
    prompt: predict,
    explanation: {
      id: "pop selalu mengambil elemen yang paling akhir masuk. pop pertama memberi B. Setelah C masuk, pop berikutnya memberi C, lalu yang tersisa di atas adalah A.",
      en: "pop always takes the element that was added last. The first pop gives B. After C is pushed, the next pop gives C, and what is left on top is A.",
    },
    task: {
      type: "output",
      code: `const stack = [];
stack.push("A");
stack.push("B");
console.log(stack.pop());
stack.push("C");
console.log(stack.pop());
console.log(stack.pop());
console.log(stack.length);`,
    },
  },
  {
    ...base,
    id: "stack-1-peek",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const stack = [4, 8, 15];
const top = stack[stack.length - 1];
const taken = stack.pop();
const next = stack[stack.length - 1];
console.log(top + taken, next, stack.length);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "23 4 1", en: "23 4 1" },
          { id: "30 8 2", en: "30 8 2" },
          { id: "30 15 3", en: "30 15 3" },
          { id: "8 8 2", en: "8 8 2" },
        ],
      },
    ],
    explanation: {
      id: "Membaca elemen terakhir (peek) tidak menghapusnya, jadi top dan taken sama-sama 15. Setelah pop, elemen teratas adalah 8 dan panjangnya 2. Kalau peek dianggap menghapus, kamu mendapat 23.",
      en: "Reading the last element (peek) does not remove it, so top and taken are both 15. After pop, the top is 8 and the length is 2. If you think peek removes, you get 23.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "stack-1-trace-undo",
    prompt: {
      id: "Di sini \"<\" berarti undo. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Here \"<\" means undo. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setiap huruf di-push, sedangkan \"<\" membuang huruf paling atas. Dua undo berturut-turut membuang t lalu a, sehingga tersisa c. Terakhir u masuk di atas c.",
      en: "Every letter is pushed, and \"<\" drops the top letter. Two undos in a row drop t and then a, which leaves c. Finally u goes on top of c.",
    },
    task: {
      type: "trace",
      code: `const history = [];
for (const key of ["c", "a", "t", "<", "<", "u"]) {
  if (key === "<") history.pop();
  else history.push(key);
  console.log(history.length);
}`,
      checkpoints: [
        { line: 5, visit: 3, variables: ["history"] },
        { line: 5, visit: 5, variables: ["history"] },
        { line: 5, visit: 6, variables: ["history"] },
      ],
    },
  },
  {
    ...base,
    id: "stack-1-balanced",
    prompt: {
      id: "Lengkapi isBalanced(text). text hanya berisi karakter ()[]{}. Kembalikan true jika setiap kurung buka ditutup oleh pasangan yang sejenis dengan urutan yang benar, dan tidak ada kurung yang tersisa. String kosong dianggap seimbang.",
      en: "Complete isBalanced(text). text contains only the characters ()[]{}. Return true when every opening bracket is closed by the matching kind in the right order and no bracket is left over. An empty string is balanced.",
    },
    starter: `function isBalanced(text: string): boolean {

}`,
    solution: `function isBalanced(text: string): boolean {
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];
  for (const ch of text) {
    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
    else if (stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}`,
    explanation: {
      id: "Kurung yang dibuka terakhir harus ditutup lebih dulu, persis urutan stack. Periksa dua kegagalan: penutup yang tidak cocok dengan elemen teratas, dan kurung buka yang tersisa di akhir.",
      en: "The bracket opened last must be closed first, which is exactly stack order. Check both failures: a closer that does not match the top, and an opener left over at the end.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'isBalanced("([]{})")', expected: "true" },
        { call: 'isBalanced("([)]")', expected: "false" },
        { call: 'isBalanced("")', expected: "true", hidden: true },
        { call: 'isBalanced("((")', expected: "false", hidden: true },
        { call: 'isBalanced(")(")', expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "stack-1-call-stack",
    prompt: predict,
    explanation: {
      id: "Setiap pemanggilan visit menunggu di call stack sampai pemanggilan di dalamnya selesai. Pemanggilan terakhir selesai lebih dulu, sehingga baris out tercetak dengan urutan terbalik: 1, 2, 3.",
      en: "Each call of visit waits on the call stack until the call inside it is done. The last call finishes first, so the out lines appear in reverse order: 1, 2, 3.",
    },
    task: {
      type: "output",
      code: `function visit(n: number): void {
  if (n === 0) return;
  console.log("in", n);
  visit(n - 1);
  console.log("out", n);
}
visit(3);`,
    },
  },
  {
    ...base,
    id: "stack-1-remove-pairs",
    prompt: {
      id: "Lengkapi removePairs(text): hapus dua karakter sama yang bersebelahan, dan ulangi sampai tidak ada pasangan seperti itu. Karakter yang menjadi bersebelahan setelah penghapusan juga dihitung. Kembalikan string sisanya. Contoh: \"abbac\" menjadi \"c\".",
      en: "Complete removePairs(text): remove two equal characters that are next to each other, and repeat until no such pair is left. Characters that become neighbors after a removal count too. Return the remaining string. Example: \"abbac\" becomes \"c\".",
    },
    starter: `function removePairs(text: string): string {

}`,
    solution: `function removePairs(text: string): string {
  const stack: string[] = [];
  for (const ch of text) {
    if (stack.length > 0 && stack[stack.length - 1] === ch) stack.pop();
    else stack.push(ch);
  }
  return stack.join("");
}`,
    explanation: {
      id: "Stack menyimpan karakter yang belum punya pasangan. Jika karakter baru sama dengan elemen teratas, pop. Cara ini menangani pasangan baru yang muncul setelah penghapusan dalam satu kali jalan.",
      en: "The stack keeps the characters that have no partner yet. If the new character equals the top, pop it. This handles new pairs that appear after a removal in a single pass.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'removePairs("abbac")', expected: '"c"' },
        { call: 'removePairs("abc")', expected: '"abc"' },
        { call: 'removePairs("")', expected: '""', hidden: true },
        { call: 'removePairs("xyyx")', expected: '""', hidden: true },
        { call: 'removePairs("aaa")', expected: '"a"', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "stack-1-drain",
    prompt: predict,
    ...varying(
      [2, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Yang masuk terakhir keluar lebih dulu, jadi urutan pop adalah ${c}, ${b}, ${a}. Setiap pop menambah satu digit di kanan, sehingga hasilnya ${c}${b}${a}, bukan ${a}${b}${c}.`,
          en: `The last one in comes out first, so the pop order is ${c}, ${b}, ${a}. Every pop adds one digit on the right, so the result is ${c}${b}${a}, not ${a}${b}${c}.`,
        },
        task: {
          type: "output",
          code: `const stack = [];
for (const digit of [${a}, ${b}, ${c}]) {
  stack.push(digit);
}
let number = 0;
while (stack.length > 0) {
  number = number * 10 + stack.pop();
}
console.log(number);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "stack-1-empty-pops",
    prompt: predict,
    ...varying(
      [3, 7],
      (int) => [int(1, 5), int(6, 10)],
      ([a, b]) => ({
        explanation: {
          id: `Hanya ada dua elemen. Dua putaran pertama mengeluarkan ${b} lalu ${a}. Di dua putaran terakhir panjang stack 0, jadi yang tercetak empty dan pop tidak dipanggil.`,
          en: `There are only two elements. The first two turns take out ${b} and then ${a}. In the last two turns the length is 0, so empty is printed and pop is not called.`,
        },
        task: {
          type: "output",
          code: `const stack = [${a}, ${b}];
for (let i = 0; i < 4; i++) {
  if (stack.length > 0) {
    console.log(stack.pop());
  } else {
    console.log("empty");
  }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "stack-1-call-order",
    prompt: predict,
    ...varying(
      5,
      (int) => int(1, 30),
      (x) => ({
        explanation: {
          id: `Fungsi yang dipanggil selalu selesai sebelum pemanggilnya lanjut. work memanggil step(${x}) dan baru mencetak work out. Setelah work selesai, run memanggil step(${x + 1}), lalu mencetak run out.`,
          en: `A called function always finishes before its caller goes on. work calls step(${x}) and only then prints work out. After work is done, run calls step(${x + 1}) and then prints run out.`,
        },
        task: {
          type: "output",
          code: `function step(n: number): void {
  console.log("step", n);
}
function work(n: number): void {
  console.log("work in");
  step(n);
  console.log("work out");
}
function run(n: number): void {
  console.log("run in");
  work(n);
  step(n + 1);
  console.log("run out");
}
run(${x});`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "stack-1-trace-subtract",
    prompt: {
      id: "Di program ini 0 berarti: ambil dua angka teratas dan push hasil pengurangannya. Tulis isi stack dari bawah ke atas, seperti [1, 2, 3], setelah baris yang diminta selesai dijalankan.",
      en: "In this program 0 means: take the two top numbers and push their difference. Fill in the stack from bottom to top, like [1, 2, 3], right after the given line has run.",
    },
    ...varying(
      [10, 7, 2],
      (int) => [int(10, 20), int(6, 9), int(1, 5)],
      ([a, b, c]) => ({
        explanation: {
          id: `pop pertama memberi angka paling atas sebagai right, pop kedua memberi yang di bawahnya sebagai left. Jadi ${b} - ${c} = ${b - c} dihitung dulu, lalu ${a} - ${b - c} = ${a - b + c}. Kalau urutannya dibalik, hasilnya salah.`,
          en: `The first pop gives the top number as right, the second gives the one below it as left. So ${b} - ${c} = ${b - c} is computed first, then ${a} - ${b - c} = ${a - b + c}. Swapping the order gives a wrong result.`,
        },
        task: {
          type: "trace",
          code: `const stack: number[] = [];
for (const token of [${a}, ${b}, ${c}, 0, 0]) {
  if (token === 0) {
    const right = stack.pop();
    const left = stack.pop();
    stack.push(left - right);
  } else {
    stack.push(token);
  }
}
console.log(stack[0]);`,
          checkpoints: [
            { line: 8, visit: 3, variables: ["stack"] },
            { line: 6, visit: 1, variables: ["stack"] },
            { line: 6, visit: 2, variables: ["stack"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "stack-1-trace-depth",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "size adalah banyaknya kurung yang masih terbuka, jadi naik saat push dan turun saat pop. deepest hanya naik: ia menyimpan size terbesar yang pernah ada, yaitu 3, walaupun di akhir stack kosong.",
      en: "size is the number of brackets still open, so it goes up on push and down on pop. deepest only goes up: it keeps the largest size seen, 3, even though the stack is empty at the end.",
    },
    task: {
      type: "trace",
      code: `const open: string[] = [];
let deepest = 0;
for (const ch of "(()(()))") {
  if (ch === "(") open.push(ch);
  else open.pop();
  const size = open.length;
  if (size > deepest) deepest = size;
  console.log(size);
}`,
      checkpoints: [
        { line: 8, visit: 2, variables: ["size", "deepest"] },
        { line: 8, visit: 3, variables: ["size", "deepest"] },
        { line: 8, visit: 5, variables: ["size", "deepest"] },
        { line: 8, visit: 8, variables: ["size", "deepest"] },
      ],
    },
  },
  {
    ...base,
    id: "stack-1-swap-top",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const stack = [1, 2, 3];
const first = stack.pop();
const second = stack.pop();
stack.push(first);
stack.push(second);
console.log(stack.pop(), stack.pop(), stack.pop());`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "3 2 1", en: "3 2 1" },
          { id: "2 3 1", en: "2 3 1" },
          { id: "1 3 2", en: "1 3 2" },
          { id: "1 2 3", en: "1 2 3" },
        ],
      },
    ],
    explanation: {
      id: "first adalah 3 dan second adalah 2. Karena first di-push lebih dulu, ia sekarang ada di bawah second. Stack dari bawah menjadi 1, 3, 2, sehingga pop memberi 2, 3, 1.",
      en: "first is 3 and second is 2. Because first is pushed back first, it now sits below second. From the bottom the stack is 1, 3, 2, so popping gives 2, 3, 1.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "stack-1-no-end-check",
    prompt: {
      id: "Pemeriksa kurung ini lupa melihat sisa stack di akhir. Apa hasil tiap pemanggilan?",
      en: "This bracket checker forgets to look at what is left in the stack. What does each call give?",
    },
    code: `function check(text: string): boolean {
  const open = [];
  for (const ch of text) {
    if (ch === "(") open.push(ch);
    else if (open.pop() === undefined) return false;
  }
  return true;
}
console.log(check("(()"));
console.log(check("())"));`,
    choices: [
      {
        prompt: { id: 'check("(()")', en: 'check("(()")' },
        options: [
          { id: "true", en: "true" },
          { id: "false", en: "false" },
        ],
      },
      {
        prompt: { id: 'check("())")', en: 'check("())")' },
        options: [
          { id: "true", en: "true" },
          { id: "false", en: "false" },
        ],
      },
    ],
    explanation: {
      id: '"(()" menyisakan satu kurung buka, tetapi fungsi tidak memeriksanya, jadi hasilnya true padahal salah. "())" tetap tertangkap, karena penutup terakhir datang saat stack kosong, sehingga hasilnya false.',
      en: '"(()" leaves one opening bracket behind, but the function never checks for it, so it gives true, which is wrong. "())" is still caught, because the last closer arrives when the stack is empty, so it gives false.',
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "stack-1-unmatched-index",
    prompt: {
      id: 'text hanya berisi ( dan ). Lengkapi unmatchedIndex(text): jika ada ")" tanpa pasangan, kembalikan indeks ")" pertama yang seperti itu. Jika tidak ada tetapi masih ada "(" yang tidak ditutup, kembalikan indeks "(" paling kiri yang tersisa. Jika seimbang (termasuk string kosong), kembalikan -1.',
      en: 'text contains only ( and ). Complete unmatchedIndex(text): if some ")" has no partner, return the index of the first such ")". Otherwise, if some "(" is never closed, return the index of the leftmost one left over. If balanced (including an empty string), return -1.',
    },
    starter: `function unmatchedIndex(text: string): number {
  return -1;
}`,
    solution: `function unmatchedIndex(text: string): number {
  const open: number[] = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "(") open.push(i);
    else if (open.pop() === undefined) return i;
  }
  return open.length === 0 ? -1 : open[0];
}`,
    explanation: {
      id: "Simpan indeks, bukan karakter, di stack. Penutup saat stack kosong langsung memberi jawaban. Di akhir, sisa paling kiri ada di dasar stack, bukan di puncaknya.",
      en: "Store the index on the stack, not the character. A closer on an empty stack gives the answer right away. At the end, the leftmost leftover is at the bottom of the stack, not on top.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'unmatchedIndex("(()")', expected: "0" },
        { call: 'unmatchedIndex("())(")', expected: "2" },
        { call: 'unmatchedIndex("")', expected: "-1", hidden: true },
        { call: 'unmatchedIndex("()(()")', expected: "2", hidden: true },
        { call: 'unmatchedIndex("(())")', expected: "-1", hidden: true },
        { call: 'unmatchedIndex("((()")', expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "stack-1-path-bug",
    prompt: {
      id: 'resolvePath(parts) membaca bagian path satu per satu dan mengembalikan folder yang tersisa. ".." berarti kembali satu folder (diabaikan jika sudah kosong), "." berarti tetap di tempat, selain itu nama folder yang dimasuki. Kode ini salah. Temukan dan perbaiki.',
      en: 'resolvePath(parts) reads the parts of a path one by one and returns the folders that remain. ".." means go back one folder (ignored when already empty), "." means stay, anything else is a folder to enter. This code is wrong. Find the bug and fix it.',
    },
    starter: `function resolvePath(parts: string[]): string[] {
  const stack: string[] = [];
  for (const part of parts) {
    if (part === "..") stack.shift();
    else if (part !== ".") stack.push(part);
  }
  return stack;
}`,
    solution: `function resolvePath(parts: string[]): string[] {
  const stack: string[] = [];
  for (const part of parts) {
    if (part === "..") stack.pop();
    else if (part !== ".") stack.push(part);
  }
  return stack;
}`,
    explanation: {
      id: "Kembali satu folder berarti keluar dari folder yang paling baru dimasuki, yaitu puncak stack. shift membuang folder tertua, jadi ambil dari ujung belakang dengan pop.",
      en: "Going back means leaving the folder entered last, which is the top of the stack. shift drops the oldest folder, so take from the back end with pop.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'resolvePath(["a", "b", "..", "c"])', expected: '["a", "c"]' },
        { call: 'resolvePath(["a", ".", "b"])', expected: '["a", "b"]' },
        { call: 'resolvePath(["..", "a"])', expected: '["a"]', hidden: true },
        { call: "resolvePath([])", expected: "[]", hidden: true },
        { call: 'resolvePath(["x", "y", "..", ".."])', expected: "[]", hidden: true },
      ],
    },
  },
];

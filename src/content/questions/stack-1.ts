import type { Question } from "../types";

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
];

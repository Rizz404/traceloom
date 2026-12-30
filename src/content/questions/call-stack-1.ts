import type { Question } from "../types";

const base = { version: 1, level: "call-stack-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Nilainya milik frame yang sedang menjalankan baris itu.",
  en: "Fill in the variables right after the given line has run. The values belong to the frame that is running that line.",
};

export const callStack1: Question[] = [
  {
    ...base,
    id: "call-stack-1-order",
    prompt: predict,
    explanation: {
      id: "first menunggu second, dan second menunggu third. Yang paling atas di stack selesai lebih dulu, lalu pemanggilnya lanjut dari baris setelah pemanggilan. Karena itu urutan penutupnya kebalikan dari urutan pembukanya.",
      en: "first waits for second, and second waits for third. The frame on top of the stack finishes first, then its caller continues after the call. So the closing lines come in the reverse order of the opening lines.",
    },
    task: {
      type: "output",
      code: `function third(): void {
  console.log("third");
}
function second(): void {
  console.log("second in");
  third();
  console.log("second out");
}
function first(): void {
  console.log("first in");
  second();
  third();
  console.log("first out");
}
first();`,
    },
  },
  {
    ...base,
    id: "call-stack-1-frames",
    prompt: {
      id: "Saat baris console.log(\"here\") berjalan, frame fungsi apa saja yang ada di call stack, dari bawah ke atas? Kode di luar fungsi tidak dihitung.",
      en: "When the line console.log(\"here\") runs, which function frames are on the call stack, from bottom to top? Code outside functions is not counted.",
    },
    code: `function load() {
  return 1;
}
function check() {
  console.log("here");
}
function save() {
  check();
}
function main() {
  load();
  save();
}
main();`,
    choices: [
      {
        prompt: { id: "Isi call stack", en: "Call stack content" },
        options: [
          { id: "main, load, save, check", en: "main, load, save, check" },
          { id: "check, save, main", en: "check, save, main" },
          { id: "main, save, check", en: "main, save, check" },
          { id: "hanya check", en: "only check" },
        ],
      },
    ],
    explanation: {
      id: "load sudah selesai sebelum save dipanggil, jadi frame-nya sudah dilepas. main masih menunggu save, dan save masih menunggu check. Bagian bawah stack adalah pemanggilan yang paling awal.",
      en: "load finished before save was called, so its frame is already gone. main is still waiting for save, and save is waiting for check. The bottom of the stack is the earliest call.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "call-stack-1-locals",
    prompt: fill,
    explanation: {
      id: "Setiap frame punya n dan mine sendiri. Frame paling dalam sampai di baris 5 lebih dulu dengan mine = 10. Saat frame di bawahnya lanjut, mine miliknya masih 20, lalu 30.",
      en: "Every frame has its own n and mine. The deepest frame reaches line 5 first with mine = 10. When the frame below continues, its own mine is still 20, and then 30.",
    },
    task: {
      type: "trace",
      code: `function step(n: number): number {
  if (n === 0) return 0;
  const mine = n * 10;
  const below = step(n - 1);
  const out = mine + below;
  return out;
}
console.log(step(3));`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["n", "mine", "out"] },
        { line: 5, visit: 2, variables: ["n", "mine", "out"] },
        { line: 5, visit: 3, variables: ["n", "mine", "out"] },
      ],
    },
  },
  {
    ...base,
    id: "call-stack-1-max-depth",
    prompt: {
      id: "Saat walk(5) dijalankan, berapa paling banyak frame walk yang berada di call stack pada saat yang sama?",
      en: "When walk(5) runs, what is the largest number of walk frames on the call stack at the same time?",
    },
    code: `function walk(n: number): void {
  if (n <= 1) return;
  walk(n - 1);
  walk(n - 2);
}
walk(5);`,
    choices: [
      {
        prompt: { id: "Kedalaman maksimum", en: "Maximum depth" },
        options: [
          { id: "3", en: "3" },
          { id: "5", en: "5" },
          { id: "8", en: "8" },
          { id: "15", en: "15" },
        ],
      },
    ],
    explanation: {
      id: "Jalur terdalam adalah walk(5), walk(4), walk(3), walk(2), walk(1), yaitu 5 frame. Total pemanggilannya 15, tetapi cabang kedua baru mulai setelah cabang pertama dilepas. Kedalaman berbeda dari jumlah pemanggilan.",
      en: "The deepest path is walk(5), walk(4), walk(3), walk(2), walk(1), which is 5 frames. There are 15 calls in total, but the second branch starts only after the first one is popped. Depth is not the number of calls.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "call-stack-1-own-stack",
    prompt: {
      id: "Program ini menghitung tanpa rekursi, memakai stack sendiri sebagai pengganti frame. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program computes without recursion, using its own stack in place of frames. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Loop pertama menaruh 4, 3, 2, 1, seperti pemanggilan yang menumpuk. Loop kedua mengambil dari atas, jadi urutannya 1, 2, 3, 4. result menjadi 1, 2, 6, lalu 24.",
      en: "The first loop pushes 4, 3, 2, 1, like calls piling up. The second loop takes from the top, so the order is 1, 2, 3, 4. result becomes 1, 2, 6 and then 24.",
    },
    task: {
      type: "trace",
      code: `const stack = [];
for (let n = 4; n > 0; n--) stack.push(n);
let result = 1;
while (stack.length > 0) {
  const n = stack.pop();
  result *= n;
  console.log(result);
}`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["stack", "result"] },
        { line: 6, visit: 3, variables: ["stack", "result"] },
        { line: 6, visit: 4, variables: ["stack", "result"] },
      ],
    },
  },
  {
    ...base,
    id: "call-stack-1-nesting",
    prompt: {
      id: "Lengkapi depth(value) agar mengembalikan tingkat array bersarang yang paling dalam. Angka bernilai 0, array kosong bernilai 1, dan array lain bernilai 1 ditambah kedalaman terbesar isinya. Array.isArray(value) memberi true jika value adalah array. Kedalaman paling banyak 50.",
      en: "Complete depth(value) so it returns how deeply arrays are nested. A number has depth 0, an empty array has depth 1, and any other array has 1 plus the largest depth among its elements. Array.isArray(value) is true when value is an array. The depth is at most 50.",
    },
    starter: `function depth(value: any): number {

}`,
    solution: `function depth(value: any): number {
  if (!Array.isArray(value)) return 0;
  let deepest = 0;
  for (const item of value) deepest = Math.max(deepest, depth(item));
  return deepest + 1;
}`,
    explanation: {
      id: "Setiap tingkat array menambah satu frame, dan setiap frame menyimpan deepest miliknya. Ambil yang terbesar dari anak-anaknya, bukan jumlahnya. Menjumlahkan akan salah untuk array yang punya beberapa anak array.",
      en: "Every level of arrays adds one frame, and each frame keeps its own deepest. Take the largest of the children, not their sum. Adding them would be wrong for an array with several inner arrays.",
    },
    task: {
      type: "code",
      tests: [
        { call: "depth([1, [2, [3]]])", expected: "3" },
        { call: "depth(7)", expected: "0" },
        { call: "depth([])", expected: "1", hidden: true },
        { call: "depth([[1], [2], [3]])", expected: "2", hidden: true },
        { call: "depth([[], [[[]]], 4])", expected: "4", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "call-stack-1-return-one-frame",
    prompt: predict,
    ...varying(
      [1, 3],
      (int) => [int(1, 9), int(2, 4)],
      ([start, steps]) => ({
        explanation: {
          id: `return di climb(${start + steps}) hanya melepas frame itu. ${steps} frame di bawahnya masih menunggu dan lanjut satu per satu, dari ${start + steps - 1} turun ke ${start}. end baru dicetak setelah semuanya dilepas.`,
          en: `The return in climb(${start + steps}) removes only that frame. The ${steps} frames below are still waiting and continue one by one, from ${start + steps - 1} down to ${start}. end is printed only after all of them are popped.`,
        },
        task: {
          type: "output",
          code: `function climb(n: number): void {
  if (n === ${start + steps}) {
    console.log("top " + n);
    return;
  }
  climb(n + 1);
  console.log("left " + n);
}
climb(${start});
console.log("end");`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "call-stack-1-copy-and-shared",
    prompt: predict,
    ...varying(
      [10],
      (int) => [int(4, 40)],
      ([start]) => ({
        explanation: {
          id: `total adalah parameter, jadi setiap frame punya salinannya sendiri: ${start + 3}, ${start + 5}, ${start + 6}. Saat frame kembali, masing-masing mencetak miliknya, dari yang terdalam. first tidak berubah, tetap ${start}. Hanya array seen yang dipakai bersama, jadi ketiga nilai terkumpul di sana.`,
          en: `total is a parameter, so every frame has its own copy: ${start + 3}, ${start + 5}, ${start + 6}. As the frames return, each prints its own, deepest first. first does not change and stays ${start}. Only the array seen is shared, so all three values collect there.`,
        },
        task: {
          type: "output",
          code: `const seen: number[] = [];
function visit(n: number, total: number): void {
  if (n === 0) return;
  total += n;
  seen.push(total);
  visit(n - 1, total);
  console.log(total);
}
const first = ${start};
visit(3, first);
console.log(first);
console.log(seen.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "call-stack-1-loop-position",
    prompt: predict,
    ...varying(
      [4, 3, 1],
      (int) => {
        const width = int(3, 4);
        return [int(1, 9), width, int(0, width - 2)];
      },
      ([from, width, at]) => ({
        explanation: {
          id: `Frame pertama berhenti sementara di i = ${from + at} selama visit(2) berjalan dengan i miliknya sendiri, dari ${from} sampai ${from + width - 1}. Setelah frame itu dilepas, frame pertama lanjut ke i = ${from + at + 1}. Loop-nya tidak mulai ulang dan tidak ikut selesai.`,
          en: `The first frame pauses at i = ${from + at} while visit(2) runs with its own i, from ${from} to ${from + width - 1}. After that frame is popped, the first frame goes on with i = ${from + at + 1}. Its loop neither restarts nor ends with the inner one.`,
        },
        task: {
          type: "output",
          code: `function visit(level: number): void {
  for (let i = ${from}; i < ${from + width}; i++) {
    console.log(level, i);
    if (level === 1 && i === ${from + at}) visit(2);
  }
}
visit(1);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "call-stack-1-trace-depth-counter",
    prompt: {
      id: "depth naik saat frame dibuat dan turun saat frame selesai. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. n milik frame yang menjalankan baris itu.",
      en: "depth goes up when a frame is made and down when it finishes. Fill in the variables right after the given line has run. n belongs to the frame that runs the line.",
    },
    ...varying(
      [2, 1],
      (int) => [int(2, 9), int(1, 5)],
      ([step, stop]) => ({
        explanation: {
          id: `Frame yang selesai pertama adalah yang terdalam, n = ${stop}: depth turun dari 4 ke 3, tetapi peak tetap 4. n = ${stop + step} baru selesai setelah kedua anaknya (depth 2), begitu juga n = ${stop + 2 * step} (depth 1). Cabang kedua milik akar kemudian naik lagi, sehingga depth tidak hanya turun.`,
          en: `The first frame to finish is the deepest one, n = ${stop}: depth drops from 4 to 3, but peak stays 4. n = ${stop + step} finishes only after both of its children (depth 2), and so does n = ${stop + 2 * step} (depth 1). The second branch of the root then goes up again, so depth does not only fall.`,
        },
        task: {
          type: "trace",
          code: `let depth = 0;
let peak = 0;
function walk(n: number): void {
  depth++;
  peak = Math.max(peak, depth);
  if (n > ${stop}) {
    walk(n - ${step});
    walk(n - ${2 * step});
  }
  depth--;
}
walk(${stop + 3 * step});
console.log(peak);`,
          checkpoints: [
            { line: 10, visit: 1, variables: ["n", "depth", "peak"] },
            { line: 10, visit: 3, variables: ["n", "depth", "peak"] },
            { line: 10, visit: 5, variables: ["n", "depth", "peak"] },
            { line: 10, visit: 6, variables: ["n", "depth", "peak"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "call-stack-1-trace-same-name",
    prompt: {
      id: "Ada tiga variabel bernama x. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik frame yang menjalankan baris itu.",
      en: "There are three variables called x. Fill in the variables right after the given line has run, for the frame that runs it.",
    },
    ...varying(
      [4, 3],
      (int) => [int(2, 9), int(2, 9)],
      ([first, add]) => ({
        explanation: {
          id: `Di inner, x menjadi ${2 * (first + add)}, tetapi x milik middle tetap ${first + add}. Karena itu total di middle menambahkan ${first + add}, bukan ${2 * (first + add)}. x di luar fungsi tidak pernah berubah, tetap ${first}.`,
          en: `In inner, x becomes ${2 * (first + add)}, but the x of middle stays ${first + add}. So total in middle adds ${first + add}, not ${2 * (first + add)}. The x outside the functions never changes and stays ${first}.`,
        },
        task: {
          type: "trace",
          code: `function inner(x: number): number {
  x = x * 2;
  return x + 1;
}
function middle(x: number): number {
  x = x + ${add};
  const got = inner(x);
  const total = got + x;
  return total;
}
const x = ${first};
const result = middle(x);
console.log(x, result);`,
          checkpoints: [
            { line: 2, visit: 1, variables: ["x"] },
            { line: 8, visit: 1, variables: ["x", "got", "total"] },
            { line: 13, visit: 1, variables: ["x", "result"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "call-stack-1-loop-calls",
    prompt: { id: "Jawab dua pertanyaan tentang run(). Kode di luar fungsi tidak dihitung.", en: "Answer two questions about run(). Code outside functions is not counted." },
    code: `function inner(i: number): number {
  return i;
}
function outer(i: number): number {
  return inner(i) + 1;
}
function run(): number {
  let sum = 0;
  for (let i = 0; i < 500; i++) sum += outer(i);
  return sum;
}
run();`,
    choices: [
      {
        prompt: { id: "Paling banyak berapa frame ada di call stack pada saat yang sama?", en: "At most how many frames are on the call stack at the same time?" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "501", en: "501" },
          { id: "1001", en: "1001" },
        ],
      },
      {
        prompt: { id: "Berapa frame yang dibuat seluruhnya?", en: "How many frames are made in total?" },
        options: [
          { id: "3", en: "3" },
          { id: "501", en: "501" },
          { id: "1001", en: "1001" },
          { id: "1500", en: "1500" },
        ],
      },
    ],
    explanation: {
      id: "Paling banyak ada run, outer, dan inner, karena frame outer dan inner dilepas sebelum putaran berikutnya. Totalnya 1 frame run ditambah 500 frame outer dan 500 frame inner, yaitu 1001. Banyaknya pemanggilan tidak menentukan kedalaman.",
      en: "At most run, outer and inner are there, because the outer and inner frames are popped before the next round. In total there is 1 run frame plus 500 outer and 500 inner frames, 1001. The number of calls does not decide the depth.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "call-stack-1-which-overflows",
    prompt: {
      id: "Di TraceLoom, call stack hanya muat sekitar 400 pemanggilan bersarang. Pemanggilan mana yang berhenti dengan stack overflow?",
      en: "In TraceLoom the call stack holds only about 400 nested calls. Which call stops with a stack overflow?",
    },
    code: `function down(n: number): number {
  if (n === 0) return 0;
  return down(n - 1);
}
function half(n: number): number {
  if (n === 0) return 0;
  return half(Math.floor(n / 2));
}
function tree(n: number): void {
  if (n === 0) return;
  tree(n - 1);
  tree(n - 1);
}
function step(i: number): number {
  return i;
}
function many(n: number): void {
  for (let i = 0; i < n; i++) step(i);
}`,
    choices: [
      {
        prompt: { id: "Pemanggilan", en: "Call" },
        options: [
          { id: "half(100000)", en: "half(100000)" },
          { id: "tree(12)", en: "tree(12)" },
          { id: "down(1000)", en: "down(1000)" },
          { id: "many(5000)", en: "many(5000)" },
        ],
      },
    ],
    explanation: {
      id: "down(1000) menumpuk 1001 frame. half(100000) hanya sekitar 18 frame karena n dibagi dua. tree(12) membuat ribuan pemanggilan, tetapi paling dalam hanya 13 frame. many(5000) tidak pernah lebih dari 2 frame.",
      en: "down(1000) stacks 1001 frames. half(100000) needs only about 18 frames because n is halved. tree(12) makes thousands of calls, but is at most 13 frames deep. many(5000) is never more than 2 frames.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "call-stack-1-fix-shared-variable",
    prompt: {
      id: "sumSquares(n) harus mengembalikan 1*1 + 2*2 + ... + n*n secara rekursif, dengan n dari 0 sampai 100. Untuk n = 0 hasilnya 0. Hasil kode ini salah. Cari dan perbaiki.",
      en: "sumSquares(n) must return 1*1 + 2*2 + ... + n*n with recursion, where n is from 0 to 100. For n = 0 the result is 0. This code gives wrong results. Find the bug and fix it.",
    },
    starter: `let current = 0;
function sumSquares(n: number): number {
  if (n === 0) return 0;
  current = n * n;
  const rest = sumSquares(n - 1);
  return current + rest;
}`,
    solution: `function sumSquares(n: number): number {
  if (n === 0) return 0;
  const current = n * n;
  const rest = sumSquares(n - 1);
  return current + rest;
}`,
    explanation: {
      id: "current di luar fungsi hanya satu untuk semua frame. Pemanggilan yang lebih dalam menimpanya, sehingga saat kembali semua frame membaca 1. Jadikan current variabel lokal, supaya setiap frame menyimpan nilainya sendiri.",
      en: "The current outside the function is one variable for all frames. Deeper calls overwrite it, so on the way back every frame reads 1. Make current a local variable, so each frame keeps its own value.",
    },
    task: {
      type: "code",
      tests: [
        { call: "sumSquares(3)", expected: "14" },
        { call: "sumSquares(1)", expected: "1" },
        { call: "sumSquares(0)", expected: "0", hidden: true },
        { call: "sumSquares(5)", expected: "55", hidden: true },
        { call: "sumSquares(100)", expected: "338350", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "call-stack-1-open-frames",
    prompt: {
      id: "events adalah catatan pemanggilan secara berurutan. String \"return\" berarti frame paling atas selesai. String lain adalah nama fungsi yang dipanggil. Lengkapi openFrames(events) agar mengembalikan nama frame yang masih ada di call stack, dari bawah ke atas. \"return\" saat stack kosong diabaikan. events boleh kosong dan berisi paling banyak 100 string.",
      en: "events is a log of calls in order. The string \"return\" means the top frame finishes. Any other string is the name of a function that is called. Complete openFrames(events) so it returns the names of the frames still on the call stack, from bottom to top. A \"return\" on an empty stack is ignored. events may be empty and holds at most 100 strings.",
    },
    starter: `function openFrames(events: string[]): string[] {
  return [];
}`,
    solution: `function openFrames(events: string[]): string[] {
  const stack: string[] = [];
  for (const event of events) {
    if (event !== "return") stack.push(event);
    else if (stack.length > 0) stack.pop();
  }
  return stack;
}`,
    explanation: {
      id: "Pemanggilan menaruh nama di atas, return melepas yang paling atas, yaitu yang paling baru dan belum selesai. Membuang dari bawah atau mencari nama tertentu akan salah saat fungsi yang sama muncul lebih dari sekali.",
      en: "A call puts a name on top, and return removes the top one, which is the newest unfinished one. Removing from the bottom or looking for a certain name goes wrong when the same function appears more than once.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'openFrames(["main", "load", "return", "save"])', expected: '["main", "save"]' },
        { call: 'openFrames(["a", "b", "c"])', expected: '["a", "b", "c"]' },
        { call: "openFrames([])", expected: "[]", hidden: true },
        { call: 'openFrames(["return", "a"])', expected: '["a"]', hidden: true },
        { call: 'openFrames(["f", "g", "f", "return", "return"])', expected: '["f"]', hidden: true },
      ],
    },
  },
];

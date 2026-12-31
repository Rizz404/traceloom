import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "backtracking-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const backtracking1: Question[] = [
  {
    ...base,
    id: "backtracking-1-push-pop",
    prompt: predict,
    explanation: {
      id: "push menambah di ujung dan pop mengambil dari ujung. Setelah b dibatalkan dengan pop, path kembali berisi a saja sebelum c ditambahkan. Dua pop terakhir mengosongkan path, jadi length bernilai 0.",
      en: "push adds at the end and pop removes from the end. After b is undone with pop, path holds only a again before c is added. The last two pops empty path, so length is 0.",
    },
    task: {
      type: "output",
      code: `const path: string[] = [];
path.push("a");
path.push("b");
console.log(path.join(""));
path.pop();
path.push("c");
console.log(path.join(""));
path.pop();
path.pop();
console.log(path.length);`,
    },
  },
  {
    ...base,
    id: "backtracking-1-binary-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [0, 1].",
      en: "Fill in the variables right after the given line has run. Write arrays like [0, 1].",
    },
    explanation: {
      id: "Rekursi masuk sedalam mungkin sebelum mencoba pilihan berikutnya. Setiap push diikuti pop di level yang sama, sehingga path kembali ke keadaan sebelum pilihan itu. Urutan push-nya: 0, 00, 01, 1, lalu seterusnya.",
      en: "The recursion goes as deep as it can before it tries the next option. Every push is followed by a pop at the same level, so path returns to its state before that choice. The pushes go 0, 00, 01, 1 and so on.",
    },
    task: {
      type: "trace",
      code: `const path: number[] = [];
function go(): void {
  if (path.length === 2) return;
  for (let d = 0; d <= 1; d++) {
    path.push(d);
    go();
    path.pop();
  }
}
go();`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["path", "d"] },
        { line: 5, visit: 3, variables: ["path", "d"] },
        { line: 5, visit: 4, variables: ["path", "d"] },
      ],
    },
  },
  {
    ...base,
    id: "backtracking-1-no-undo",
    prompt: {
      id: "Baris pop sengaja dihapus. Apa output program ini?",
      en: "The pop line was removed on purpose. What does this program print?",
    },
    code: `const path: string[] = [];
function go(depth: number): void {
  if (depth === 1) {
    console.log(path.join(""));
    return;
  }
  for (const ch of ["x", "y"]) {
    path.push(ch);
    go(depth + 1);
  }
}
go(0);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "x lalu y", en: "x then y" },
          { id: "x lalu xy", en: "x then xy" },
          { id: "xy lalu xy", en: "xy then xy" },
          { id: "x lalu x", en: "x then x" },
        ],
      },
    ],
    explanation: {
      id: "Tanpa pop, x tetap ada di path saat y dicoba. Jadi yang dicetak adalah x lalu xy. Langkah undo membuat setiap pilihan mulai dari keadaan yang sama.",
      en: "Without pop, x is still in path when y is tried. So it prints x and then xy. The undo step makes every option start from the same state.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "backtracking-1-leaf-order",
    prompt: predict,
    explanation: {
      id: "Level pertama memilih huruf pertama, level kedua memilih huruf kedua. Semua pilihan kedua habis dulu sebelum huruf pertama diganti. Huruf yang sama tidak diambil dua kali karena dilewati dengan continue.",
      en: "The first level picks the first letter and the second level picks the second. All second choices are used up before the first letter changes. A letter is never taken twice because continue skips it.",
    },
    task: {
      type: "output",
      code: `const path: string[] = [];
function go(): void {
  if (path.length === 2) {
    console.log(path.join(""));
    return;
  }
  for (const ch of ["p", "q", "r"]) {
    if (path.includes(ch)) continue;
    path.push(ch);
    go();
    path.pop();
  }
}
go();
console.log(path.length);`,
    },
  },
  {
    ...base,
    id: "backtracking-1-shared-array",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const result: number[][] = [];
const path: number[] = [];
function go(): void {
  if (path.length === 1) {
    result.push(path);
    return;
  }
  for (const d of [7, 8]) {
    path.push(d);
    go();
    path.pop();
  }
}
go();
console.log(JSON.stringify(result));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "[[7],[8]]", en: "[[7],[8]]" },
          { id: "[[8],[8]]", en: "[[8],[8]]" },
          { id: "[[],[]]", en: "[[],[]]" },
          { id: "[]", en: "[]" },
        ],
      },
    ],
    explanation: {
      id: "result.push(path) menyimpan referensi ke array yang sama, bukan salinannya. Array itu kosong lagi setelah semua pop, jadi kedua isi result terlihat kosong. Simpan salinan dengan [...path].",
      en: "result.push(path) stores a reference to the same array, not a copy. That array is empty again after all the pops, so both entries of result look empty. Store a copy with [...path].",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "backtracking-1-words",
    prompt: {
      id: "words(letters, k) harus mengembalikan semua string sepanjang k yang dibentuk dari karakter di letters. Karakter boleh dipakai berulang. Urutkan mengikuti urutan karakter di letters, dengan posisi paling kiri berubah paling lambat. Semua karakter di letters berbeda, letters boleh kosong, dan k ≥ 0. Untuk k = 0 hasilnya [\"\"].",
      en: "words(letters, k) must return every string of length k made from the characters of letters. A character may be used more than once. Order them by the order of the characters in letters, with the leftmost position changing slowest. All characters in letters are different, letters may be empty, and k ≥ 0. For k = 0 the result is [\"\"].",
    },
    starter: `function words(letters: string, k: number): string[] {
  return [];
}`,
    solution: `function words(letters: string, k: number): string[] {
  const result: string[] = [];
  const path: string[] = [];
  function go(): void {
    if (path.length === k) {
      result.push(path.join(""));
      return;
    }
    for (const ch of letters) {
      path.push(ch);
      go();
      path.pop();
    }
  }
  go();
  return result;
}`,
    explanation: {
      id: "Pilih satu karakter, lanjutkan secara rekursif, lalu batalkan. Base case tercapai saat path sepanjang k. Jika letters kosong dan k > 0, loop tidak berjalan sehingga hasilnya kosong.",
      en: "Choose a character, recurse, then undo. The base case is reached when path has length k. If letters is empty and k > 0, the loop never runs, so the result is empty.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'words("ab", 2)', expected: '["aa", "ab", "ba", "bb"]' },
        { call: 'words("xyz", 1)', expected: '["x", "y", "z"]' },
        { call: 'words("ab", 0)', expected: '[""]', hidden: true },
        { call: 'words("", 2)', expected: "[]", hidden: true },
        { call: 'words("q", 3)', expected: '["qqq"]', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "backtracking-1-every-node",
    prompt: predict,
    ...varying(
      [1, 1],
      (int) => [int(1, 9), int(1, 8)],
      ([a, shift]) => {
        const b = ((a - 1 + shift) % 9) + 1;
        return {
          explanation: {
            id: `console.log ada di awal go, sebelum base case. Jadi setiap keadaan dicetak, bukan hanya yang lengkap: <> dulu, lalu <${a}> beserta dua anaknya, lalu <${b}> beserta dua anaknya. Totalnya 1 + 2 + 4 = 7 baris.`,
            en: `console.log is at the start of go, before the base case. So every state is printed, not only the complete ones: <> first, then <${a}> with its two children, then <${b}> with its two children. That is 1 + 2 + 4 = 7 lines.`,
          },
          task: {
            type: "output",
            code: `const path: string[] = [];
function go(): void {
  console.log("<" + path.join("") + ">");
  if (path.length === 2) return;
  for (const ch of ["${a}", "${b}"]) {
    path.push(ch);
    go();
    path.pop();
  }
}
go();`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "backtracking-1-options-per-level",
    prompt: predict,
    ...varying(
      [1, 4, 7, 2, 5],
      (int) => [int(1, 3), int(4, 6), int(7, 9), int(1, 3), int(4, 6)],
      ([a, b, c, d, e]) => ({
        explanation: {
          id: `Setiap level punya pilihannya sendiri, sesuai path.length. Level terakhir (${d} atau ${e}) berganti paling cepat. Level tengah hanya punya ${c}, jadi selalu sama. Level pertama baru berganti ke ${b} setelah semua hasil dengan ${a} selesai. Totalnya 2 × 1 × 2 = 4.`,
          en: `Every level has its own options, picked by path.length. The last level (${d} or ${e}) changes fastest. The middle level only has ${c}, so it is always the same. The first level moves to ${b} only after all results with ${a} are done. That is 2 × 1 × 2 = 4.`,
        },
        task: {
          type: "output",
          code: `const options = [["${a}", "${b}"], ["${c}"], ["${d}", "${e}"]];
const path: string[] = [];
function go(): void {
  if (path.length === options.length) {
    console.log(path.join(""));
    return;
  }
  for (const ch of options[path.length]) {
    path.push(ch);
    go();
    path.pop();
  }
}
go();`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "backtracking-1-undo-total",
    prompt: predict,
    ...varying(
      [20, 2, 7],
      (int) => [int(10, 30), int(1, 4), int(5, 9)],
      ([start, a, b]) => ({
        explanation: {
          id: `Di sini yang dibangun adalah angka, jadi undo-nya adalah total -= x. Setiap daun mulai dari ${start} ditambah dua pilihan: ${start + 2 * a}, ${start + a + b}, ${start + b + a}, ${start + 2 * b}. Karena setiap tambah dibatalkan, baris terakhir output kembali ${start}.`,
          en: `Here the thing being built is a number, so the undo is total -= x. Every leaf is ${start} plus two choices: ${start + 2 * a}, ${start + a + b}, ${start + b + a}, ${start + 2 * b}. Since every addition is undone, the last output line is ${start} again.`,
        },
        task: {
          type: "output",
          code: `let total = ${start};
function go(depth: number): void {
  if (depth === 2) {
    console.log(total);
    return;
  }
  for (const x of [${a}, ${b}]) {
    total += x;
    go(depth + 1);
    total -= x;
  }
}
go(0);
console.log(total);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "backtracking-1-trace-used",
    prompt: {
      id: "used[i] bernilai 1 kalau items[i] sedang ada di path. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 0].",
      en: "used[i] is 1 while items[i] is in path. Fill in the variables right after the given line has run. Write arrays like [1, 0].",
    },
    ...varying(
      [2, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([x, y, z]) => ({
        explanation: {
          id: `Setelah [${x}, ${y}, ${z}], dua level dibatalkan: ${z} lalu ${y}. Tanda used ikut kembali ke 0, sehingga ${z} bisa dipilih di posisi kedua dengan used = [1, 0, 1], lalu ${y} dipilih lagi di posisi ketiga.`,
          en: `After [${x}, ${y}, ${z}], two levels are undone: ${z} and then ${y}. The used marks go back to 0 too, so ${z} can take the second place with used = [1, 0, 1], and then ${y} is picked again for the third place.`,
        },
        task: {
          type: "trace",
          code: `const items = [${x}, ${y}, ${z}];
const used = [0, 0, 0];
const path: number[] = [];
function go(): void {
  if (path.length === 3) return;
  for (let i = 0; i < 3; i++) {
    if (used[i] === 1) continue;
    used[i] = 1;
    path.push(items[i]);
    go();
    path.pop();
    used[i] = 0;
  }
}
go();`,
          checkpoints: [
            { line: 9, visit: 3, variables: ["path", "used"] },
            { line: 9, visit: 4, variables: ["path", "used"] },
            { line: 9, visit: 5, variables: ["path", "used"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "backtracking-1-trace-after-undo",
    prompt: {
      id: "Program ini menjelajahi semua jalan di kisi: 1 berarti ke kanan, 0 berarti ke bawah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya. Tulis array seperti [1, 0].",
      en: "This program explores all routes in a grid: 1 means right, 0 means down. Fill in the variables right after the given line has run, for the call that runs it. Write arrays like [1, 0].",
    },
    explanation: {
      id: "Baris 7 adalah undo untuk langkah ke kanan. Saat pertama berjalan, path tinggal [1] di pemanggilan right = 1. Kedua, path kembali ke [1, 0]. Ketiga, seluruh cabang kanan dari titik awal selesai, jadi path kosong. right dan down tidak pernah diubah, tiap pemanggilan punya nilainya sendiri.",
      en: "Line 7 is the undo for a step to the right. The first time, path is back to [1] in the call with right = 1. The second time it is back to [1, 0]. The third time the whole right branch from the start is done, so path is empty. right and down are never changed, each call has its own.",
    },
    task: {
      type: "trace",
      code: `const path: number[] = [];
function walk(right: number, down: number): void {
  if (right === 0 && down === 0) return;
  if (right > 0) {
    path.push(1);
    walk(right - 1, down);
    path.pop();
  }
  if (down > 0) {
    path.push(0);
    walk(right, down - 1);
    path.pop();
  }
}
walk(2, 1);`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["path", "right", "down"] },
        { line: 7, visit: 2, variables: ["path", "right", "down"] },
        { line: 7, visit: 3, variables: ["path", "right", "down"] },
      ],
    },
  },
  {
    ...base,
    id: "backtracking-1-count-work",
    prompt: { id: "Jawab dua pertanyaan tentang program ini.", en: "Answer two questions about this program." },
    code: `const path: string[] = [];
function go(): void {
  if (path.length === 3) {
    console.log(path.join(""));
    return;
  }
  for (const ch of ["a", "b", "c"]) {
    path.push(ch);
    go();
    path.pop();
  }
}
go();`,
    choices: [
      {
        prompt: { id: "Berapa baris yang dicetak?", en: "How many lines are printed?" },
        options: [
          { id: "9", en: "9" },
          { id: "27", en: "27" },
          { id: "39", en: "39" },
          { id: "81", en: "81" },
        ],
      },
      {
        prompt: { id: "Berapa kali path.push dijalankan seluruhnya?", en: "How many times does path.push run in total?" },
        options: [
          { id: "81", en: "81" },
          { id: "27", en: "27" },
          { id: "9", en: "9" },
          { id: "39", en: "39" },
        ],
      },
    ],
    explanation: {
      id: "Setiap level punya 3 pilihan, jadi ada 3 × 3 × 3 = 27 hasil lengkap. push terjadi di setiap cabang, bukan hanya di ujung: 3 di level pertama, 9 di level kedua, dan 27 di level ketiga, jumlahnya 39.",
      en: "Every level has 3 options, so there are 3 × 3 × 3 = 27 complete results. A push happens on every branch, not only at the ends: 3 on the first level, 9 on the second and 27 on the third, 39 in total.",
    },
    task: { type: "choice", answers: [1, 3] },
  },
  {
    ...base,
    id: "backtracking-1-undo-after-loop",
    prompt: {
      id: "Baris pop dipindah ke bawah loop. Apa output program ini?",
      en: "The pop line was moved below the loop. What does this program print?",
    },
    code: `const path: string[] = [];
function go(depth: number): void {
  if (depth === 2) {
    console.log(path.join(""));
    return;
  }
  for (const ch of ["x", "y"]) {
    path.push(ch);
    go(depth + 1);
  }
  path.pop();
}
go(0);`,
    choices: [
      {
        prompt: { id: "Output, baris demi baris", en: "Output, line by line" },
        options: [
          { id: "xx, xy, yx, yy", en: "xx, xy, yx, yy" },
          { id: "xx, xxy, yx, yxy", en: "xx, xxy, yx, yxy" },
          { id: "xx, xxy, xxyx, xxyxy", en: "xx, xxy, xxyx, xxyxy" },
          { id: "xx, xy, xyx, xyy", en: "xx, xy, xyx, xyy" },
        ],
      },
    ],
    explanation: {
      id: "Loop menambah dua huruf tetapi hanya satu yang dibuang setelahnya. Sisanya menumpuk di path: xx, lalu xxy. Setelah satu pop tersisa xx, lalu cabang y menambah di atasnya menjadi xxyx dan xxyxy. Setiap push butuh pop sendiri di dalam loop.",
      en: "The loop adds two letters but only one is removed afterwards. The rest piles up in path: xx, then xxy. After the single pop xx is left, and the y branch builds on top of it: xxyx and xxyxy. Every push needs its own pop inside the loop.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "backtracking-1-fix-arrange",
    prompt: {
      id: "arrange(letters, k) harus mengembalikan semua string sepanjang k dari huruf di letters, tiap huruf paling banyak sekali per string, diurutkan mengikuti urutan huruf di letters. Kode ini salah. Perbaiki. Huruf di letters berbeda, paling banyak 6, dan k ≥ 0. Untuk k = 0 hasilnya [\"\"], dan kalau k lebih dari banyaknya huruf hasilnya [].",
      en: "arrange(letters, k) must return every string of length k made from the letters in letters, using each letter at most once per string, ordered by the order of the letters. This code is wrong. Fix it. The letters are all different, there are at most 6, and k ≥ 0. For k = 0 the result is [\"\"], and when k is more than the number of letters it is [].",
    },
    starter: `function arrange(letters: string, k: number): string[] {
  const result: string[] = [];
  const path: string[] = [];
  const used = new Set<string>();
  function go(): void {
    if (path.length === k) {
      result.push(path.join(""));
      return;
    }
    for (const ch of letters) {
      if (used.has(ch)) continue;
      used.add(ch);
      path.push(ch);
      go();
      path.pop();
    }
  }
  go();
  return result;
}`,
    solution: `function arrange(letters: string, k: number): string[] {
  const result: string[] = [];
  const path: string[] = [];
  const used = new Set<string>();
  function go(): void {
    if (path.length === k) {
      result.push(path.join(""));
      return;
    }
    for (const ch of letters) {
      if (used.has(ch)) continue;
      used.add(ch);
      path.push(ch);
      go();
      path.pop();
      used.delete(ch);
    }
  }
  go();
  return result;
}`,
    explanation: {
      id: "Ada dua perubahan saat memilih, jadi harus ada dua pembatalan. path.pop() sudah ada, tetapi huruf tetap ditandai di used, sehingga cabang berikutnya tidak bisa memakainya. Tambahkan used.delete(ch).",
      en: "Choosing makes two changes, so there must be two undos. path.pop() is there, but the letter stays marked in used, so later branches cannot take it. Add used.delete(ch).",
    },
    task: {
      type: "code",
      tests: [
        { call: 'arrange("abc", 2)', expected: '["ab", "ac", "ba", "bc", "ca", "cb"]' },
        { call: 'arrange("xy", 2)', expected: '["xy", "yx"]' },
        { call: 'arrange("ab", 0)', expected: '[""]', hidden: true },
        { call: 'arrange("ab", 3)', expected: "[]", hidden: true },
        { call: 'arrange("qrs", 1)', expected: '["q", "r", "s"]', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "backtracking-1-cuts",
    prompt: {
      id: "Potong text menjadi potongan sepanjang 1 atau 2 karakter, tanpa mengubah urutan. cuts(text) harus mengembalikan semua cara, tiap cara ditulis dengan | di antara potongan. Di setiap posisi coba potongan 1 karakter dulu, baru 2. text paling banyak 10 huruf. Untuk text kosong hasilnya [\"\"].",
      en: "Cut text into pieces of 1 or 2 characters, keeping the order. cuts(text) must return every way to do it, each written with | between the pieces. At every position try the piece of 1 character first, then 2. text has at most 10 letters. For an empty text the result is [\"\"].",
    },
    starter: `function cuts(text: string): string[] {
  return [];
}`,
    solution: `function cuts(text: string): string[] {
  const result: string[] = [];
  const path: string[] = [];
  function go(start: number): void {
    if (start === text.length) {
      result.push(path.join("|"));
      return;
    }
    for (let size = 1; size <= 2; size++) {
      if (start + size > text.length) continue;
      path.push(text.slice(start, start + size));
      go(start + size);
      path.pop();
    }
  }
  go(0);
  return result;
}`,
    explanation: {
      id: "Pilihannya adalah panjang potongan berikutnya. Ambil potongan itu, lanjutkan dari posisi setelahnya, lalu buang. Lewati ukuran yang melewati akhir teks. Base case tercapai saat posisinya sama dengan panjang teks.",
      en: "The choice is the length of the next piece. Take that piece, continue from the position after it, then remove it. Skip a size that runs past the end. The base case is reached when the position equals the length of the text.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'cuts("abc")', expected: '["a|b|c", "a|bc", "ab|c"]' },
        { call: 'cuts("no")', expected: '["n|o", "no"]' },
        { call: 'cuts("")', expected: '[""]', hidden: true },
        { call: 'cuts("z")', expected: '["z"]', hidden: true },
        { call: 'cuts("wxyz")', expected: '["w|x|y|z", "w|x|yz", "w|xy|z", "wx|y|z", "wx|yz"]', hidden: true },
      ],
    },
  },
];

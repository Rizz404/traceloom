import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "combination-permutation-2" };
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const combinationPermutation2: Question[] = [
  {
    ...base,
    id: "combination-permutation-2-order",
    prompt: predict,
    explanation: {
      id: "Posisi pertama mencoba x, y, lalu z. Untuk tiap pilihan, posisi berikutnya memakai huruf yang belum terpakai sesuai urutan aslinya. Ada 3 × 2 × 1 = 6 hasil.",
      en: "The first position tries x, y and then z. For each choice, the next positions use the unused letters in their original order. There are 3 × 2 × 1 = 6 results.",
    },
    task: {
      type: "output",
      code: `const used = new Set<string>();
function go(text: string): void {
  if (text.length === 3) {
    console.log(text);
    return;
  }
  for (const ch of "xyz") {
    if (used.has(ch)) continue;
    used.add(ch);
    go(text + ch);
    used.delete(ch);
  }
}
go("");`,
    },
  },
  {
    ...base,
    id: "combination-permutation-2-count",
    prompt: {
      id: "Hitung susunan yang berbeda. Semua huruf dipakai tepat sekali.",
      en: "Count the different arrangements. Every letter is used exactly once.",
    },
    choices: [
      {
        prompt: { id: "Huruf a, b, c, d", en: "Letters a, b, c, d" },
        options: [
          { id: "16", en: "16" },
          { id: "24", en: "24" },
          { id: "10", en: "10" },
        ],
      },
      {
        prompt: { id: "Huruf a, a, b", en: "Letters a, a, b" },
        options: [
          { id: "6", en: "6" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "Empat huruf berbeda memberi 4 × 3 × 2 × 1 = 24 susunan. Untuk a, a, b, dua huruf a bisa ditukar tanpa mengubah teks, jadi 6 / 2 = 3: aab, aba, baa.",
      en: "Four different letters give 4 × 3 × 2 × 1 = 24 arrangements. For a, a, b the two a letters can trade places without changing the text, so 6 / 2 = 3: aab, aba, baa.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "combination-permutation-2-swap-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write arrays like [1, 2, 3].",
    },
    explanation: {
      id: "Posisi k diisi dengan menukar a[k] dan a[i]. Saat kembali, pertukaran yang sama dilakukan lagi sehingga array pulih. Permutasi yang selesai berurutan 123, 132, lalu 213.",
      en: "Position k is filled by swapping a[k] and a[i]. On the way back the same swap runs again, which restores the array. The finished permutations come as 123, 132 and then 213.",
    },
    task: {
      type: "trace",
      code: `const a = [1, 2, 3];
let done = 0;
function go(k: number): void {
  if (k === a.length) {
    done++;
    return;
  }
  for (let i = k; i < a.length; i++) {
    [a[k], a[i]] = [a[i], a[k]];
    go(k + 1);
    [a[k], a[i]] = [a[i], a[k]];
  }
}
go(0);`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["a", "done"] },
        { line: 5, visit: 2, variables: ["a", "done"] },
        { line: 5, visit: 3, variables: ["a", "done"] },
      ],
    },
  },
  {
    ...base,
    id: "combination-permutation-2-skip-duplicates",
    prompt: predict,
    explanation: {
      id: "Array sudah terurut, jadi angka kembar bersebelahan. Aturan lewati membuat 1 kedua hanya dipakai setelah 1 pertama terpakai. Hasilnya hanya tiga susunan yang berbeda.",
      en: "The array is sorted, so equal numbers sit next to each other. The skip rule lets the second 1 be used only after the first 1 is in use. Only the three different arrangements come out.",
    },
    task: {
      type: "output",
      code: `const a = [1, 1, 2];
const used = [false, false, false];
function go(text: string): void {
  if (text.length === a.length) {
    console.log(text);
    return;
  }
  for (let i = 0; i < a.length; i++) {
    if (used[i]) continue;
    if (i > 0 && a[i] === a[i - 1] && !used[i - 1]) continue;
    used[i] = true;
    go(text + a[i]);
    used[i] = false;
  }
}
go("");`,
    },
  },
  {
    ...base,
    id: "combination-permutation-2-ordered-pairs",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 9, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ini mencetak pasangan berurutan dari dua elemen berbeda. Ada n pilihan pertama dan n - 1 pilihan kedua, jadi n^2 - n. Suku n^2 mendominasi, sehingga kuadratik.",
      en: "This prints the ordered pairs of two different elements. There are n first choices and n - 1 second choices, so n^2 - n. The n^2 term dominates, so it is quadratic.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i !== j) console.log(i, j);
    }
  }
}`,
      call: "work(n)",
      n: 9,
      formula: "n^2 - n",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "combination-permutation-2-unique",
    prompt: {
      id: "arrangements(text) harus mengembalikan semua susunan berbeda dari karakter text, masing-masing sekali, dalam urutan menaik. text hanya berisi huruf kecil, boleh berulang, dan boleh kosong (hasilnya [\"\"]).",
      en: "arrangements(text) must return every different arrangement of the characters of text, each once, in ascending order. text holds only lowercase letters, may repeat them, and may be empty (the result is [\"\"]).",
    },
    starter: `function arrangements(text: string): string[] {
  return [text];
}`,
    solution: `function arrangements(text: string): string[] {
  const a = text.split("").sort();
  const used: boolean[] = [];
  const result: string[] = [];
  function go(current: string): void {
    if (current.length === a.length) {
      result.push(current);
      return;
    }
    for (let i = 0; i < a.length; i++) {
      if (used[i]) continue;
      if (i > 0 && a[i] === a[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      go(current + a[i]);
      used[i] = false;
    }
  }
  go("");
  return result;
}`,
    explanation: {
      id: "Urutkan dulu karakternya, sehingga hasil keluar menaik dan huruf kembar bersebelahan. Lewati huruf kembar jika kembarannya di kiri belum dipakai. Tanpa aturan itu, teks seperti aab menghasilkan susunan ganda.",
      en: "Sort the characters first, so results come out in ascending order and equal letters are neighbors. Skip a letter when its twin on the left is not in use. Without that rule a text like aab gives repeated arrangements.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'arrangements("ba")', expected: '["ab", "ba"]' },
        { call: 'arrangements("aab")', expected: '["aab", "aba", "baa"]' },
        { call: 'arrangements("")', expected: '[""]', hidden: true },
        { call: 'arrangements("zzz")', expected: '["zzz"]', hidden: true },
        { call: 'arrangements("cab")', expected: '["abc", "acb", "bac", "bca", "cab", "cba"]', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "combination-permutation-2-forgot-unmark",
    prompt: predict,
    ...varying(
      ["a","b","c"],
      (int) => {
        const letters = "abcdefghij";
        const first = int(0, 3);
        const second = first + int(1, 3);
        return [letters[first], letters[second], letters[second + int(1, 3)]];
      },
      ([x, y, z]) => ({
        explanation: {
          id: `Tanda used tidak pernah dilepas. Cabang pertama memakai ketiga huruf dan mencetak ${x}${y}${z}. Setelah kembali, semua posisi masih bertanda terpakai, jadi setiap loop hanya melewatinya. Cuma satu baris yang tercetak, bukan 6.`,
          en: `The used marks are never removed. The first branch uses all three letters and prints ${x}${y}${z}. After returning, every position is still marked, so every loop just skips it. Only one line is printed, not 6.`,
        },
        task: {
          type: "output",
          code: `const items = "${x}${y}${z}";
const used = [false, false, false];
function go(text: string): void {
  if (text.length === 3) {
    console.log(text);
    return;
  }
  for (let i = 0; i < 3; i++) {
    if (used[i]) continue;
    used[i] = true;
    go(text + items[i]);
  }
}
go("");`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "combination-permutation-2-pick-two",
    prompt: predict,
    ...varying(
      ["A","B","C"],
      (int) => {
        const letters = "ABCDEFGHIJKL";
        const first = int(0, 5);
        const second = first + int(1, 3);
        return [letters[first], letters[second], letters[second + int(1, 3)]];
      },
      ([x, y, z]) => ({
        explanation: {
          id: `Base case berhenti saat sudah 2 nama, padahal ada 3 nama. Urutan tetap penting, jadi ${x}${y} dan ${y}${x} dua-duanya tercetak. Ada 3 × 2 = 6 baris, bukan 3 seperti pada combination.`,
          en: `The base case stops at 2 names although there are 3. Order still matters, so both ${x}${y} and ${y}${x} are printed. There are 3 × 2 = 6 lines, not 3 as with combinations.`,
        },
        task: {
          type: "output",
          code: `const names = ["${x}", "${y}", "${z}"];
function go(text: string, taken: string[]): void {
  if (taken.length === 2) {
    console.log(text);
    return;
  }
  for (const name of names) {
    if (taken.includes(name)) continue;
    go(text + name, [...taken, name]);
  }
}
go("", []);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "combination-permutation-2-rotated-rest",
    prompt: predict,
    ...varying(
      ["x","y","z"],
      (int) => {
        const letters = "mnopqrstuv";
        const first = int(0, 3);
        const second = first + int(1, 3);
        return [letters[first], letters[second], letters[second + int(1, 3)]];
      },
      ([x, y, z]) => ({
        explanation: {
          id: `Sisa huruf disusun sebagai bagian kanan lalu bagian kiri, jadi urutannya berputar. Setelah ${y} dipilih, sisanya ${z}${x}, bukan ${x}${z}. Karena itu ${y}${z}${x} tercetak sebelum ${y}${x}${z}. Semua 6 susunan tetap muncul.`,
          en: `The remaining letters are built as the right part and then the left part, so their order rotates. After ${y} is picked, the rest is ${z}${x}, not ${x}${z}. So ${y}${z}${x} is printed before ${y}${x}${z}. All 6 arrangements still appear.`,
        },
        task: {
          type: "output",
          code: `function go(done: string, rest: string): void {
  if (rest === "") {
    console.log(done);
    return;
  }
  for (let i = 0; i < rest.length; i++) {
    go(done + rest[i], rest.slice(i + 1) + rest.slice(0, i));
  }
}
go("", "${x}${y}${z}");`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "combination-permutation-2-used-trace",
    prompt: {
      id: fill.id + " Tulis array seperti [1, 2]. Nilai boolean ditulis true atau false.",
      en: fill.en + " Write arrays like [1, 2]. Write booleans as true or false.",
    },
    ...varying(
      [2, 5, 8],
      (int) => {
        const a = int(1, 9);
        const b = a + int(1, 5);
        return [a, b, b + int(1, 5)];
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Baris itu jalan setiap kali satu angka ditambahkan. Kali ke-3 melengkapi [${a}, ${b}, ${c}]. Kali ke-4 terjadi setelah ${c} dan ${b} dilepas, lalu ${c} mengisi posisi kedua. Kali ke-5 menambahkan ${b} di belakangnya. ${b} boleh dipakai lagi karena tandanya sudah dilepas.`,
          en: `That line runs every time one number is added. The 3rd time completes [${a}, ${b}, ${c}]. The 4th time happens after ${c} and ${b} are released, and ${c} fills the second position. The 5th time adds ${b} after it. ${b} may be used again because its mark was removed.`,
        },
        task: {
          type: "trace",
          code: `const items = [${a}, ${b}, ${c}];
const used = [false, false, false];
const path: number[] = [];
function go(): void {
  if (path.length === 3) return;
  for (let i = 0; i < 3; i++) {
    if (used[i]) continue;
    used[i] = true;
    path.push(items[i]);
    go();
    path.pop();
    used[i] = false;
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
    id: "combination-permutation-2-no-swap-back",
    prompt: {
      id: "Program ini menukar huruf, tetapi tidak pernah menukarnya kembali. " + fill.id + " Tulis array seperti [\"a\", \"b\"].",
      en: "This program swaps letters but never swaps them back. " + fill.en + " Write arrays like [\"a\", \"b\"].",
    },
    ...varying(
      ["a","b","c"],
      (int) => {
        const letters = "abcdefghij";
        const first = int(0, 3);
        const second = first + int(1, 3);
        return [letters[first], letters[second], letters[second + int(1, 3)]];
      },
      ([x, y, z]) => ({
        explanation: {
          id: `Tanpa tukar balik, tiap putaran mulai dari susunan yang ditinggalkan cabang sebelumnya. Cabang pertama meninggalkan ["${x}", "${z}", "${y}"]. Lalu posisi 0 dan 1 ditukar, hasilnya ["${z}", "${x}", "${y}"], bukan ["${y}", "${x}", "${z}"] seperti kalau susunannya dipulihkan.`,
          en: `Without the swap back, each round starts from the arrangement the previous branch left behind. The first branch leaves ["${x}", "${z}", "${y}"]. Then positions 0 and 1 are swapped, which gives ["${z}", "${x}", "${y}"], not ["${y}", "${x}", "${z}"] as it would be if the arrangement had been restored.`,
        },
        task: {
          type: "trace",
          code: `const word = ["${x}", "${y}", "${z}"];
function go(k: number): void {
  if (k === 3) return;
  for (let i = k; i < 3; i++) {
    [word[k], word[i]] = [word[i], word[k]];
    go(k + 1);
  }
}
go(0);`,
          checkpoints: [
            { line: 5, visit: 4, variables: ["k", "word"] },
            { line: 5, visit: 5, variables: ["k", "word"] },
            { line: 5, visit: 6, variables: ["k", "word"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "combination-permutation-2-roles-or-team",
    prompt: {
      id: "Ada 5 orang. Satu orang paling banyak mendapat satu tempat.",
      en: "There are 5 people. One person gets at most one spot.",
    },
    choices: [
      {
        prompt: { id: "Banyaknya cara memilih juara 1, 2, dan 3", en: "Number of ways to choose 1st, 2nd and 3rd place" },
        options: [
          { id: "10", en: "10" },
          { id: "20", en: "20" },
          { id: "60", en: "60" },
          { id: "125", en: "125" },
        ],
      },
      {
        prompt: {
          id: "Banyaknya cara memilih tim berisi 3 orang tanpa jabatan",
          en: "Number of ways to choose a team of 3 with no roles",
        },
        options: [
          { id: "60", en: "60" },
          { id: "10", en: "10" },
          { id: "15", en: "15" },
        ],
      },
    ],
    explanation: {
      id: "Dengan jabatan, urutan penting: 5 × 4 × 3 = 60. Untuk tim, 6 urutan dari orang yang sama adalah satu tim, jadi 60 / 6 = 10.",
      en: "With roles, order matters: 5 × 4 × 3 = 60. For a team, the 6 orders of the same people are one team, so 60 / 6 = 10.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "combination-permutation-2-count-without-rule",
    prompt: {
      id: "Program ini menghitung susunan huruf dari abab tanpa aturan untuk huruf kembar.",
      en: "This program counts the arrangements of the letters of abab with no rule for equal letters.",
    },
    code: `function work(): void {
  const text = "abab";
  const used = [false, false, false, false];
  let count = 0;
  function go(length: number): void {
    if (length === text.length) {
      count++;
      return;
    }
    for (let i = 0; i < text.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      go(length + 1);
      used[i] = false;
    }
  }
  go(0);
  console.log(count);
}
work();`,
    choices: [
      {
        prompt: { id: "Angka yang dicetak", en: "The number it prints" },
        options: [
          { id: "4", en: "4" },
          { id: "6", en: "6" },
          { id: "24", en: "24" },
        ],
      },
      {
        prompt: {
          id: "Berapa kali satu susunan yang sama ikut dihitung",
          en: "How many times one and the same arrangement is counted",
        },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "6", en: "6" },
        ],
      },
    ],
    explanation: {
      id: "Program memperlakukan 4 posisi sebagai berbeda, jadi mencetak 4! = 24. Dua huruf a bisa bertukar tempat dalam 2 cara, begitu juga dua huruf b, tanpa mengubah teks. Jadi satu susunan dihitung 2 × 2 = 4 kali.",
      en: "The program treats the 4 positions as different, so it prints 4! = 24. The two a letters can trade places in 2 ways, and so can the two b letters, without changing the text. So one arrangement is counted 2 × 2 = 4 times.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "combination-permutation-2-permutations",
    prompt: {
      id: "permutations(nums) harus mengembalikan array berisi semua permutation dari nums (semua angkanya berbeda). Urutannya mengikuti posisi di nums: semua yang diawali elemen pertama lebih dulu, lalu elemen kedua, dan seterusnya. Aturan yang sama berlaku untuk posisi berikutnya. Jangan mengurutkan nums. Untuk nums kosong hasilnya [[]].",
      en: "permutations(nums) must return the array with every permutation of nums (all numbers are different). The order follows the positions in nums: all that start with the first element come first, then the second element, and so on. The same rule holds for the later positions. Do not sort nums. For an empty nums the result is [[]].",
    },
    starter: `function permutations(nums: number[]): number[][] {
  return [];
}`,
    solution: `function permutations(nums: number[]): number[][] {
  const result: number[][] = [];
  const used: boolean[] = [];
  const path: number[] = [];
  function go(): void {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      go();
      path.pop();
      used[i] = false;
    }
  }
  go();
  return result;
}`,
    explanation: {
      id: "Tiap level mengisi satu posisi. Loop selalu mulai dari 0 dan melewati yang sudah dipakai, sehingga urutannya sesuai posisi asli. Simpan salinan path, lalu lepaskan angka dan tandanya.",
      en: "Each level fills one position. The loop always starts at 0 and skips what is in use, so the order follows the original positions. Store a copy of path, then remove the number and its mark.",
    },
    task: {
      type: "code",
      tests: [
        { call: "permutations([1, 2])", expected: "[[1, 2], [2, 1]]" },
        { call: "permutations([3, 1, 2])", expected: "[[3, 1, 2], [3, 2, 1], [1, 3, 2], [1, 2, 3], [2, 3, 1], [2, 1, 3]]" },
        { call: "permutations([])", expected: "[[]]", hidden: true },
        { call: "permutations([7])", expected: "[[7]]", hidden: true },
        { call: "permutations([5, -1])", expected: "[[5, -1], [-1, 5]]", hidden: true },
        { call: "permutations([4, 3, 2, 1])", expected: "[[4, 3, 2, 1], [4, 3, 1, 2], [4, 2, 3, 1], [4, 2, 1, 3], [4, 1, 3, 2], [4, 1, 2, 3], [3, 4, 2, 1], [3, 4, 1, 2], [3, 2, 4, 1], [3, 2, 1, 4], [3, 1, 4, 2], [3, 1, 2, 4], [2, 4, 3, 1], [2, 4, 1, 3], [2, 3, 4, 1], [2, 3, 1, 4], [2, 1, 4, 3], [2, 1, 3, 4], [1, 4, 3, 2], [1, 4, 2, 3], [1, 3, 4, 2], [1, 3, 2, 4], [1, 2, 4, 3], [1, 2, 3, 4]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "combination-permutation-2-seatings",
    prompt: {
      id: "seatings(names, apart1, apart2) harus mengembalikan banyaknya cara menjajarkan semua orang di names (satu huruf per orang, semuanya berbeda, paling banyak 7) sehingga apart1 dan apart2 tidak bersebelahan, dalam urutan mana pun. Kalau salah satunya tidak ada di names, semua susunan dihitung. Untuk names kosong hasilnya 1.",
      en: "seatings(names, apart1, apart2) must return the number of ways to line up everyone in names (one letter per person, all different, at most 7) so that apart1 and apart2 are not side by side, in either order. If one of them is not in names, every arrangement counts. For an empty names the result is 1.",
    },
    starter: `function seatings(names: string, apart1: string, apart2: string): number {
  return 0;
}`,
    solution: `function seatings(names: string, apart1: string, apart2: string): number {
  const used: boolean[] = [];
  function go(length: number, last: string): number {
    if (length === names.length) return 1;
    let count = 0;
    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      if (used[i]) continue;
      if ((last === apart1 && name === apart2) || (last === apart2 && name === apart1)) continue;
      used[i] = true;
      count += go(length + 1, name);
      used[i] = false;
    }
    return count;
  }
  return go(0, "");
}`,
    explanation: {
      id: "Bangun susunan satu orang per level sambil mengingat orang terakhir. Sebelum memanggil, lewati orang yang sudah dipakai, atau yang membuat dua orang itu bersebelahan. Periksa kedua urutannya.",
      en: "Build the line one person per level while remembering the last one. Before the call, skip a person who is in use, or who would put those two side by side. Check both orders.",
    },
    task: {
      type: "code",
      tests: [
        { call: "seatings(\"abc\", \"a\", \"b\")", expected: "2" },
        { call: "seatings(\"abcd\", \"a\", \"d\")", expected: "12" },
        { call: "seatings(\"ab\", \"a\", \"b\")", expected: "0", hidden: true },
        { call: "seatings(\"abc\", \"a\", \"z\")", expected: "6", hidden: true },
        { call: "seatings(\"a\", \"a\", \"b\")", expected: "1", hidden: true },
        { call: "seatings(\"\", \"a\", \"b\")", expected: "1", hidden: true },
        { call: "seatings(\"abcde\", \"b\", \"d\")", expected: "72", hidden: true },
      ],
    },
  },
];

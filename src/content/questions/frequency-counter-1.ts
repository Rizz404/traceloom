import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "frequency-counter-1" };

export const frequencyCounter1: Question[] = [
  {
    ...base,
    id: "frequency-counter-1-build",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Map menyimpan satu hitungan per huruf yang berbeda: b = 1, a = 3, n = 2. Huruf z tidak pernah dimasukkan, jadi get memberi undefined, bukan 0. size menghitung banyaknya kunci, bukan panjang string.",
      en: "The Map keeps one count per distinct letter: b = 1, a = 3, n = 2. The letter z was never stored, so get gives undefined, not 0. size counts the keys, not the length of the string.",
    },
    task: {
      type: "output",
      code: `const counts = new Map<string, number>();
for (const ch of "banana") {
  counts.set(ch, (counts.get(ch) ?? 0) + 1);
}
console.log(counts.get("a"));
console.log(counts.get("z"));
console.log(counts.size);`,
    },
  },
  {
    ...base,
    id: "frequency-counter-1-set-trap",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `function sameLetters(a: string, b: string): boolean {
  const seen = new Set(a);
  for (const ch of b) {
    if (!seen.has(ch)) return false;
  }
  return a.length === b.length;
}
console.log(sameLetters("aab", "abb"));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "true", en: "true" },
          { id: "false", en: "false" },
          { id: "undefined", en: "undefined" },
        ],
      },
    ],
    explanation: {
      id: "Set hanya tahu huruf apa yang ada, bukan berapa kali. Semua huruf di \"abb\" ada di \"aab\" dan panjangnya sama, jadi hasilnya true walaupun frekuensinya berbeda. Perbandingan frekuensi butuh hitungan.",
      en: "A Set only knows which letters exist, not how many times. Every letter of \"abb\" appears in \"aab\" and the lengths match, so the result is true although the frequencies differ. Comparing frequencies needs counts.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "frequency-counter-1-anagram",
    prompt: {
      id: "isAnagram(a, b) harus mengembalikan true jika b berisi karakter yang persis sama dengan a, masing-masing sama banyaknya, dalam urutan apa pun. Huruf besar berbeda dari huruf kecil. Kedua string boleh kosong.",
      en: "isAnagram(a, b) must return true when b holds exactly the same characters as a, each the same number of times, in any order. Uppercase differs from lowercase. Both strings may be empty.",
    },
    starter: `function isAnagram(a: string, b: string): boolean {
  return a.length === b.length;
}`,
    solution: `function isAnagram(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const counts = new Map<string, number>();
  for (const ch of a) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of b) {
    const left = counts.get(ch) ?? 0;
    if (left === 0) return false;
    counts.set(ch, left - 1);
  }
  return true;
}`,
    explanation: {
      id: "Hitung karakter a, lalu kurangi satu untuk setiap karakter b. Jika ada karakter yang jatahnya sudah habis, jawabannya false. Memeriksa panjang saja atau keberadaan huruf saja tidak cukup.",
      en: "Count the characters of a, then take one away for each character of b. If a character has none left, the answer is false. Checking only the length or only which letters exist is not enough.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'isAnagram("listen", "silent")', expected: "true" },
        { call: 'isAnagram("abc", "abd")', expected: "false" },
        { call: 'isAnagram("", "")', expected: "true", hidden: true },
        { call: 'isAnagram("aab", "abb")', expected: "false", hidden: true },
        { call: 'isAnagram("Ab", "ab")', expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "frequency-counter-1-spend",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Stok awal a = 2 dan b = 1. Setiap huruf yang terpakai mengurangi stoknya. Huruf a ketiga menemukan sisa 0, sehingga ok menjadi false dan used tetap 3.",
      en: "The stock starts at a = 2 and b = 1. Each used letter lowers its stock. The third a finds 0 left, so ok becomes false and used stays 3.",
    },
    task: {
      type: "trace",
      code: `const stock = new Map([["a", 2], ["b", 1]]);
let used = 0;
let ok = true;
for (const ch of "abaa") {
  const left = stock.get(ch) ?? 0;
  if (left === 0) {
    ok = false;
    break;
  }
  stock.set(ch, left - 1);
  used++;
}
console.log(ok, used);`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["ch", "left", "used"] },
        { line: 11, visit: 3, variables: ["ch", "left", "used"] },
        { line: 13, visit: 1, variables: ["ok", "used"] },
      ],
    },
  },
  {
    ...base,
    id: "frequency-counter-1-slow-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Untuk setiap i, loop dalam menyisir semua n posisi, jadi ada n × n = n² log. Menghitung frekuensi dengan cara ini tumbuh kuadratik. Satu putaran dengan Map cukup n langkah.",
      en: "For every i the inner loop scans all n positions, so there are n × n = n² logs. Counting frequencies this way grows quadratically. One pass with a Map needs only n steps.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    let count = 0;
    for (let j = 0; j < n; j++) {
      console.log("compare", i, j);
      if (i % 3 === j % 3) count++;
    }
  }
}`,
      call: "work(n)",
      n: 7,
      formula: "n^2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "frequency-counter-1-first-unique",
    prompt: {
      id: "firstUnique(text) harus mengembalikan index karakter pertama yang muncul tepat satu kali di text, atau -1 jika tidak ada. text boleh kosong.",
      en: "firstUnique(text) must return the index of the first character that appears exactly once in text, or -1 when there is none. text may be empty.",
    },
    starter: `function firstUnique(text: string): number {
  return 0;
}`,
    solution: `function firstUnique(text: string): number {
  const counts = new Map<string, number>();
  for (const ch of text) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (let i = 0; i < text.length; i++) {
    if (counts.get(text[i]) === 1) return i;
  }
  return -1;
}`,
    explanation: {
      id: "Putaran pertama menghitung semua karakter. Putaran kedua berjalan sesuai urutan text dan mengembalikan index pertama yang hitungannya 1. Hitungan harus lengkap dulu, karena sebuah karakter bisa muncul lagi belakangan.",
      en: "The first pass counts every character. The second pass goes in text order and returns the first index whose count is 1. The counts must be complete first, because a character can show up again later.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'firstUnique("swiss")', expected: "1" },
        { call: 'firstUnique("level")', expected: "2" },
        { call: 'firstUnique("")', expected: "-1", hidden: true },
        { call: 'firstUnique("aabb")', expected: "-1", hidden: true },
        { call: 'firstUnique("z")', expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "frequency-counter-1-tie",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [0, 1, 4, 3],
      (int) => [int(0, 8), int(1, 3), int(4, 5), int(2, 4)],
      ([start, near, far, m]) => {
        const p = "abdkmnrst"[start];
        const q = "abdkmnrst"[(start + near) % 9];
        const r = "abdkmnrst"[(start + far) % 9];
        return {
          explanation: {
            id: `${p} dan ${q} sama-sama muncul ${m} kali. Loop terakhir berjalan sesuai urutan text, bukan urutan Map, dan hanya mengganti best kalau hitungannya LEBIH besar. ${p} dibaca lebih dulu, jadi ia bertahan, walaupun ${q} yang lebih dulu terkumpul ${m} huruf di dalam text.`,
            en: `${p} and ${q} both appear ${m} times. The last loop goes in text order, not Map order, and replaces best only when a count is GREATER. ${p} is read first, so it stays, although ${q} is the first to collect ${m} letters inside the text.`,
          },
          task: {
            type: "output",
            code: `const text = "${p + q.repeat(m) + r + p.repeat(m - 1)}";
const counts = new Map<string, number>();
for (const ch of text) counts.set(ch, (counts.get(ch) ?? 0) + 1);
let best = "";
let top = 0;
for (const ch of text) {
  if (counts.get(ch)! > top) {
    top = counts.get(ch)!;
    best = ch;
  }
}
console.log(best, top);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "frequency-counter-1-pairs",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [4, 3, 3],
      (int) => [int(1, 9), int(1, 9), int(3, 5)],
      ([a, gap, m]) => {
        const b = a + gap;
        const nums = [a, b, ...Array<number>(m - 1).fill(a), b];
        const own = (m * (m - 1)) / 2;
        return {
          explanation: {
            id: `Sebelum dicatat, setiap elemen berpasangan dengan semua kemunculan nilai yang sama sebelumnya. Nilai ${a} muncul ${m} kali dan memberi ${own} pasangan, sedangkan ${b} memberi 1. Totalnya ${own + 1}. Angka kedua adalah banyaknya nilai berbeda, yaitu 2.`,
            en: `Before it is recorded, each element pairs with every earlier appearance of the same value. The value ${a} appears ${m} times and gives ${own} pairs, while ${b} gives 1. The total is ${own + 1}. The second number is how many distinct values there are, 2.`,
          },
          task: {
            type: "output",
            code: `const nums = [${nums.join(", ")}];
const seen = new Map<number, number>();
let pairs = 0;
for (const x of nums) {
  pairs += seen.get(x) ?? 0;
  seen.set(x, (seen.get(x) ?? 0) + 1);
}
console.log(pairs, seen.size);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "frequency-counter-1-balance",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [2, 4, 1, 2],
      (int) => [int(1, 3), int(3, 5), int(1, 2), int(1, 3)],
      ([p, q, r, s]) => ({
        explanation: {
          id: `first menambah hitungan dan second menguranginya. a kembali ke 0, jadi tidak dicetak. b tersisa ${q - r}. c tidak ada di first, sehingga hitungannya turun di bawah nol, menjadi ${-s}. Nilai negatif berarti second punya lebih banyak.`,
          en: `first raises the counts and second lowers them. a returns to 0, so it is not printed. b has ${q - r} left. c is not in first, so its count goes below zero, to ${-s}. A negative value means second has more.`,
        },
        task: {
          type: "output",
          code: `const first = "${"ab" + "a".repeat(p - 1) + "b".repeat(q - 1)}";
const second = "${"c".repeat(s) + "b".repeat(r) + "a".repeat(p)}";
const counts = new Map<string, number>();
for (const ch of first) counts.set(ch, (counts.get(ch) ?? 0) + 1);
for (const ch of second) counts.set(ch, (counts.get(ch) ?? 0) - 1);
for (const ch of "abc") {
  const left = counts.get(ch) ?? 0;
  if (left !== 0) console.log(ch, left);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "frequency-counter-1-leader",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [0, 2, 3],
      (int) => [int(0, 5), int(1, 5), int(0, 5)],
      ([i, step, last]) => {
        const names = ["ana", "budi", "cici", "dodi", "eka", "fajar"];
        const x = names[i];
        const y = names[(i + step) % 6];
        return {
          explanation: {
            id: `leader hanya berganti kalau ada hitungan yang LEBIH besar dari top. Di vote ketiga ${y} mencapai 2 dan memimpin. Di vote keempat ${x} juga mencapai 2, tetapi seri tidak mengganti leader. Baru di vote kelima ${x} mencapai 3.`,
            en: `leader changes only when a count is GREATER than top. At the third vote ${y} reaches 2 and leads. At the fourth vote ${x} also reaches 2, but a tie does not replace the leader. Only at the fifth vote does ${x} reach 3.`,
          },
          task: {
            type: "trace",
            code: `const votes = ["${x}", "${y}", "${y}", "${x}", "${x}", "${names[last]}"];
const counts = new Map<string, number>();
let leader = "";
let top = 0;
let read = 0;
for (const name of votes) {
  counts.set(name, (counts.get(name) ?? 0) + 1);
  if (counts.get(name)! > top) {
    top = counts.get(name)!;
    leader = name;
  }
  read++;
}`,
            checkpoints: [
              { line: 12, visit: 3, variables: ["leader", "top"] },
              { line: 12, visit: 4, variables: ["leader", "top"] },
              { line: 12, visit: 5, variables: ["leader", "top"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "frequency-counter-1-buckets",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    ...varying(
      [0, 3, 4],
      (int) => [int(0, 2), int(1, 9), int(1, 9)],
      ([shape, a, gap]) => {
        const b = a + gap;
        const nums = [
          [a, b, a, a, b],
          [a, b, b, a, b],
          [a, a, b, a, b + 1],
        ][shape];
        return {
          explanation: {
            id: "buckets[k] adalah banyaknya nilai yang sudah muncul tepat k kali. Saat sebuah nilai muncul lagi, ia pindah dari kelompok old ke kelompok old + 1: kelompok lama berkurang satu, kelompok baru bertambah satu. Jumlah semua isi buckets sama dengan banyaknya nilai berbeda, bukan banyaknya elemen.",
            en: "buckets[k] is how many values have appeared exactly k times so far. When a value appears again it moves from group old to group old + 1: the old group loses one and the new group gains one. The entries of buckets add up to the number of distinct values, not the number of elements.",
          },
          task: {
            type: "trace",
            code: `const nums = [${nums.join(", ")}];
const seen = new Map<number, number>();
const buckets = [0, 0, 0, 0];
for (const x of nums) {
  const old = seen.get(x) ?? 0;
  if (old > 0) buckets[old]--;
  seen.set(x, old + 1);
  buckets[old + 1]++;
}`,
            checkpoints: [
              { line: 8, visit: 3, variables: ["buckets"] },
              { line: 8, visit: 4, variables: ["buckets"] },
              { line: 8, visit: 5, variables: ["buckets"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "frequency-counter-1-no-length",
    prompt: {
      id: "Pemeriksaan panjang dihapus dari isAnagram. Fungsi di bawah ini sebenarnya memeriksa apa?",
      en: "The length check was removed from isAnagram. What does the function below really check?",
    },
    code: `function check(a: string, b: string): boolean {
  const counts = new Map<string, number>();
  for (const ch of a) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of b) {
    const left = counts.get(ch) ?? 0;
    if (left === 0) return false;
    counts.set(ch, left - 1);
  }
  return true;
}`,
    choices: [
      {
        prompt: { id: "Fungsi mengembalikan true jika...", en: "The function returns true when..." },
        options: [
          { id: "a dan b anagram", en: "a and b are anagrams" },
          { id: "Semua huruf a bisa diambil dari huruf b, sesuai jumlahnya", en: "All letters of a can be taken from the letters of b, counting repeats" },
          { id: "Semua huruf b bisa diambil dari huruf a, sesuai jumlahnya", en: "All letters of b can be taken from the letters of a, counting repeats" },
          { id: "Setiap huruf b ada di a, berapa pun jumlahnya", en: "Every letter of b is in a, however many times" },
        ],
      },
    ],
    explanation: {
      id: 'Stok dibuat dari a, lalu setiap huruf b mengambil satu. Sisa stok tidak pernah diperiksa, jadi b boleh lebih pendek: a = "aab" dan b = "ab" menghasilkan true. Huruf yang diminta lebih banyak dari stoknya tetap ditolak.',
      en: 'The stock is built from a, then each letter of b takes one. Leftover stock is never checked, so b may be shorter: a = "aab" and b = "ab" gives true. A letter requested more often than its stock is still rejected.',
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "frequency-counter-1-memory",
    prompt: {
      id: "Sebuah frequency counter membaca n elemen satu kali. Pilih memori tambahan untuk hitungannya, pada kasus terburuk.",
      en: "A frequency counter reads n elements once. Pick the extra memory for its counts in the worst case.",
    },
    choices: [
      {
        prompt: { id: "Elemennya huruf kecil a sampai z", en: "The elements are lowercase letters a to z" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
      {
        prompt: { id: "Elemennya ID pesanan, dan semuanya bisa berbeda", en: "The elements are order IDs, and all of them may differ" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
    ],
    explanation: {
      id: "Memori mengikuti banyaknya key, bukan banyaknya elemen yang dibaca. Huruf a sampai z paling banyak memberi 26 key, berapa pun n, jadi O(1). ID yang semuanya berbeda memberi n key, jadi O(n).",
      en: "Memory follows the number of keys, not the number of elements read. Letters a to z give at most 26 keys whatever n is, so O(1). IDs that all differ give n keys, so O(n).",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "frequency-counter-1-extra",
    prompt: {
      id: "b berisi semua karakter a dalam urutan acak, ditambah tepat satu karakter lagi. Tulis findExtra(a, b) yang mengembalikan karakter tambahan itu sebagai string. Karakter tambahan boleh sudah ada di a, dan a boleh kosong.",
      en: "b holds all the characters of a in any order, plus exactly one more. Write findExtra(a, b), which returns that extra character as a string. The extra character may already be in a, and a may be empty.",
    },
    starter: `function findExtra(a: string, b: string): string {
  return "";
}`,
    solution: `function findExtra(a: string, b: string): string {
  const counts = new Map<string, number>();
  for (const ch of a) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of b) {
    const left = counts.get(ch) ?? 0;
    if (left === 0) return ch;
    counts.set(ch, left - 1);
  }
  return "";
}`,
    explanation: {
      id: "Hitung karakter a, lalu ambil satu untuk setiap karakter b. Karakter yang tidak punya stok lagi adalah tambahannya. Memeriksa apakah karakter itu ada di a saja gagal saat tambahannya huruf kembar.",
      en: "Count the characters of a, then take one for each character of b. The character with no stock left is the extra one. Only checking whether a character is in a fails when the extra one is a repeat.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'findExtra("abcd", "cadeb")', expected: '"e"' },
        { call: 'findExtra("aab", "abab")', expected: '"b"' },
        { call: 'findExtra("", "q")', expected: '"q"', hidden: true },
        { call: 'findExtra("zz", "zzz")', expected: '"z"', hidden: true },
        { call: 'findExtra("Aa", "aAa")', expected: '"a"', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "frequency-counter-1-fix-common",
    prompt: {
      id: "commonCount(a, b) harus menghitung berapa karakter yang dimiliki bersama, dengan memperhatikan jumlahnya: kalau a punya dua x dan b punya tiga x, x menyumbang 2. Kalau tidak ada atau salah satu string kosong, hasilnya 0. Kode ini salah. Perbaiki.",
      en: "commonCount(a, b) must count how many characters the two strings share, respecting the counts: if a has two x and b has three x, x adds 2. With nothing shared or an empty string the result is 0. This code is wrong. Fix it.",
    },
    starter: `function commonCount(a: string, b: string): number {
  const seen = new Set(a);
  let shared = 0;
  for (const ch of b) {
    if (seen.has(ch)) shared++;
  }
  return shared;
}`,
    solution: `function commonCount(a: string, b: string): number {
  const counts = new Map<string, number>();
  for (const ch of a) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let shared = 0;
  for (const ch of b) {
    const left = counts.get(ch) ?? 0;
    if (left > 0) {
      shared++;
      counts.set(ch, left - 1);
    }
  }
  return shared;
}`,
    explanation: {
      id: "Kode awal hanya bertanya apakah huruf itu ada, sehingga satu huruf di a bisa dipakai berkali-kali. Simpan hitungan dan kurangi satu setiap kali sebuah huruf dipasangkan.",
      en: "The starting code only asks whether the letter exists, so one letter of a can be used many times. Keep counts and take one away each time a letter is matched.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'commonCount("aabc", "abbb")', expected: "2" },
        { call: 'commonCount("abc", "xyz")', expected: "0" },
        { call: 'commonCount("", "a")', expected: "0", hidden: true },
        { call: 'commonCount("aaa", "aa")', expected: "2", hidden: true },
        { call: 'commonCount("ab", "bbbb")', expected: "1", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";

const base = { version: 1, level: "mixed-problems-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const mixedProblems1: Question[] = [
  {
    ...base,
    id: "mixed-problems-1-lonely-letter",
    prompt: predict,
    explanation: {
      id: 'Pola ini adalah menghitung frekuensi dengan hash map. Loop pertama menghitung semua huruf, lalu loop kedua mengikuti urutan teks. "s" dan "w" berjumlah lebih dari 1, jadi huruf pertama yang hanya muncul sekali adalah "i" di index 2.',
      en: 'The pattern is frequency counting with a hash map. The first loop counts every letter, then the second follows the order of the text. "s" and "w" occur more than once, so the first letter that occurs once is "i" at index 2.',
    },
    task: {
      type: "output",
      code: `const text = "swiss wow";
const counts = new Map<string, number>();
for (const ch of text) counts.set(ch, (counts.get(ch) ?? 0) + 1);
for (let i = 0; i < text.length; i++) {
  if (counts.get(text[i]) === 1) {
    console.log(i, text[i]);
    break;
  }
}
console.log(counts.get("s"), counts.get("w"));`,
    },
  },
  {
    ...base,
    id: "mixed-problems-1-mystery",
    prompt: {
      id: "Apa hasil mystery([5, 1, 5, 5, 1, 2])?",
      en: "What does mystery([5, 1, 5, 5, 1, 2]) return?",
    },
    code: `function mystery(a: number[]): number {
  let write = 0;
  const seen = new Set<number>();
  for (let read = 0; read < a.length; read++) {
    if (!seen.has(a[read])) {
      seen.add(a[read]);
      a[write] = a[read];
      write++;
    }
  }
  return write;
}`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "6", en: "6" },
          { id: "1", en: "1" },
        ],
      },
    ],
    explanation: {
      id: "Ini pola dua pointer searah: read membaca semua elemen, write hanya maju untuk nilai yang baru. Set mengingat nilai yang sudah ada. Nilai berbeda adalah 5, 1, dan 2, jadi hasilnya 3.",
      en: "This is the same direction two pointers pattern: read visits every element and write moves only for a new value. The Set remembers values already kept. The distinct values are 5, 1 and 2, so the result is 3.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "mixed-problems-1-shuffled-words",
    prompt: {
      id: "Dua kata sekelompok kalau huruf-hurufnya sama persis dengan jumlah yang sama, hanya urutannya boleh berbeda. Tulis countGroups(words) yang mengembalikan banyaknya kelompok. Semua kata berisi huruf kecil a sampai z dan bisa kosong.",
      en: "Two words are in the same group when they have exactly the same letters the same number of times, in any order. Write countGroups(words), which returns how many groups there are. All words use lowercase a to z and may be empty.",
    },
    starter: `function countGroups(words: string[]): number {
  return words.length;
}`,
    solution: `function countGroups(words: string[]): number {
  const keys = new Set<string>();
  for (const word of words) keys.add(word.split("").sort().join(""));
  return keys.size;
}`,
    explanation: {
      id: "Buat key yang sama untuk kata sekelompok, misalnya huruf yang sudah diurutkan, lalu hitung key yang berbeda dengan Set. Hanya membandingkan huruf yang ada, tanpa jumlahnya, akan salah.",
      en: "Build one key shared by words of a group, for example the sorted letters, then count distinct keys with a Set. Comparing only which letters appear, without their counts, gives a wrong result.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'countGroups(["tea", "ate", "bat"])', expected: "2" },
        { call: 'countGroups(["a", "b", "c"])', expected: "3" },
        { call: 'countGroups(["aab", "abb", "baa"])', expected: "2", hidden: true },
        { call: "countGroups([])", expected: "0", hidden: true },
        { call: 'countGroups(["", "", "z"])', expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-1-best-gap",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Ini satu kali jalan sambil mengingat nilai terkecil sejauh ini. best adalah selisih terbesar antara harga sekarang dan low. Saat low turun menjadi 2, best yang lama tetap disimpan.",
      en: "This is a single pass that remembers the smallest value so far. best is the largest difference between the current price and low. When low drops to 2, the old best is kept.",
    },
    task: {
      type: "trace",
      code: `const prices = [8, 3, 6, 2, 7];
let low = prices[0];
let best = 0;
for (let i = 1; i < prices.length; i++) {
  best = Math.max(best, prices[i] - low);
  low = Math.min(low, prices[i]);
}`,
      checkpoints: [
        { line: 6, visit: 2, variables: ["low", "best"] },
        { line: 6, visit: 3, variables: ["low", "best"] },
        { line: 6, visit: 4, variables: ["low", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-1-longest-chain",
    prompt: {
      id: "Tulis longestChain(nums) yang mengembalikan panjang deret bilangan bulat berurutan terpanjang (misalnya 4, 5, 6) yang semua nilainya ada di nums. Posisi di array tidak penting dan duplikat dihitung sekali. Array kosong menghasilkan 0. Solusimu harus O(n log n) atau lebih cepat. Solusi O(n^2) akan melewati batas operasi pada input besar.",
      en: "Write longestChain(nums), which returns the length of the longest run of consecutive integers (such as 4, 5, 6) whose values all appear in nums. Their positions do not matter and duplicates count once. An empty array gives 0. Your solution must be O(n log n) or faster. An O(n^2) solution will exceed the operation limit on large input.",
    },
    starter: `function longestChain(nums: number[]): number {
  return 0;
}`,
    solution: `function longestChain(nums: number[]): number {
  const values = new Set(nums);
  let best = 0;
  for (const x of values) {
    if (values.has(x - 1)) continue;
    let length = 1;
    while (values.has(x + length)) length++;
    best = Math.max(best, length);
  }
  return best;
}`,
    explanation: {
      id: "Masukkan semua nilai ke Set, lalu mulai menghitung hanya dari nilai yang tidak punya x - 1. Setiap nilai dikunjungi paling banyak dua kali, jadi rata-rata O(n). Mengurutkan lalu memindai juga benar, dengan O(n log n).",
      en: "Put every value in a Set, then start counting only from values without x - 1. Each value is visited at most twice, so it is O(n) on average. Sorting and scanning is also correct, at O(n log n).",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestChain([10, 4, 6, 5])", expected: "3" },
        { call: "longestChain([1, 3, 5])", expected: "1" },
        { call: "[longestChain([]), longestChain([9])]", expected: "[0, 1]", hidden: true },
        { call: "longestChain([2, 2, 3, 3])", expected: "2", hidden: true },
        { call: "longestChain([0, -2, -1, 7])", expected: "3", hidden: true },
        { call: "longestChain(Array.from({ length: 5000 }, (_, i) => i))", expected: "5000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "mixed-problems-1-handshakes",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 10, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 10, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "j selalu mulai setelah i, jadi setiap pasangan dicetak sekali. Jumlahnya (n-1) + (n-2) + ... + 0 = n(n-1)/2. Walaupun kira-kira setengah dari n x n, pertumbuhannya tetap kuadratik.",
      en: "j always starts after i, so each pair is printed once. The count is (n-1) + (n-2) + ... + 0 = n(n-1)/2. It is about half of n x n, but the growth is still quadratic.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      console.log(i, j);
    }
  }
}`,
      call: "work(n)",
      n: 10,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
];

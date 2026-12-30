import type { Question } from "../types";

const base = { version: 1, level: "hash-map-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const hashMap2: Question[] = [
  {
    ...base,
    id: "hash-map-2-letters",
    prompt: predict,
    explanation: {
      id: "Saat huruf pertama kali muncul, get memberi undefined, lalu ?? 0 menggantinya dengan 0 sebelum ditambah 1. Loop atas Map berjalan menurut urutan huruf pertama kali muncul, yaitu b, a, n. Urutannya bukan abjad dan bukan menurut jumlah.",
      en: "The first time a letter appears, get gives undefined, and ?? 0 turns it into 0 before 1 is added. Looping over the Map follows the order in which letters first appeared: b, a, n. It is not alphabetical and not sorted by count.",
    },
    task: {
      type: "output",
      code: `const counts = new Map<string, number>();
for (const ch of "banana") {
  counts.set(ch, (counts.get(ch) ?? 0) + 1);
}
for (const [ch, count] of counts) {
  console.log(ch, count);
}`,
    },
  },
  {
    ...base,
    id: "hash-map-2-group",
    prompt: fill,
    explanation: {
      id: 'Key kelompok adalah panjang kata. "to" membuat kelompok 2, "tea" membuat kelompok 3, lalu "of" masuk ke kelompok 2 yang sudah ada. Jumlah kelompok tidak bertambah saat key sudah ada.',
      en: 'The group key is the word length. "to" creates group 2, "tea" creates group 3, and "of" joins the existing group 2. The number of groups does not grow when the key already exists.',
    },
    task: {
      type: "trace",
      code: `const groups = new Map<number, string[]>();
let total = 0;
let last: string[] = [];
for (const word of ["to", "tea", "of"]) {
  const key = word.length;
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key)!.push(word);
  last = groups.get(key)!;
  total = groups.size;
}`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["last", "total"] },
        { line: 9, visit: 2, variables: ["last", "total"] },
        { line: 9, visit: 3, variables: ["last", "total"] },
      ],
    },
  },
  {
    ...base,
    id: "hash-map-2-tie",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const votes = new Map([["red", 2], ["blue", 3], ["green", 3]]);
let winner = "";
let best = 0;
for (const [color, count] of votes) {
  if (count >= best) {
    winner = color;
    best = count;
  }
}
console.log(winner, best);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "blue 3", en: "blue 3" },
          { id: "red 2", en: "red 2" },
          { id: "green 3", en: "green 3" },
          { id: "blue green 3", en: "blue green 3" },
        ],
      },
    ],
    explanation: {
      id: "Kondisinya memakai >=, jadi nilai yang sama ikut menggantikan pemenang. green datang setelah blue dengan jumlah 3, sehingga green menang. Dengan >, pemenangnya adalah yang pertama, yaitu blue.",
      en: "The condition uses >=, so an equal count also replaces the winner. green comes after blue with a count of 3, so green wins. With > the first one, blue, would win.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "hash-map-2-pair",
    prompt: predict,
    explanation: {
      id: "Program memeriksa dulu apakah pasangan 10 - x sudah tersimpan, baru menyimpan x beserta index-nya. Pada index 2, angka 7 menemukan 3 di index 0. Pada index 3, angka 5 belum menemukan 5 lain. Pada index 4, angka 5 menemukan 5 di index 3.",
      en: "The program first checks whether the partner 10 - x is already stored, and only then stores x with its index. At index 2, the number 7 finds 3 from index 0. At index 3, the number 5 finds no other 5 yet. At index 4, the number 5 finds the 5 from index 3.",
    },
    task: {
      type: "output",
      code: `const nums = [3, 4, 7, 5, 5];
const seen = new Map<number, number>();
for (let i = 0; i < nums.length; i++) {
  const need = 10 - nums[i];
  if (seen.has(need)) console.log(seen.get(need), i);
  seen.set(nums[i], i);
}
console.log(seen.size);`,
    },
  },
  {
    ...base,
    id: "hash-map-2-most-frequent",
    prompt: {
      id: "Lengkapi mostFrequent(words). Kembalikan kata yang paling sering muncul. Kalau ada beberapa kata dengan jumlah yang sama, kembalikan kata yang pertama kali muncul di words. Untuk array kosong, kembalikan undefined.",
      en: "Complete mostFrequent(words). Return the word that appears most often. When several words have the same count, return the one that appears first in words. For an empty array, return undefined.",
    },
    starter: `function mostFrequent(words: string[]): string | undefined {
  return words[0];
}`,
    solution: `function mostFrequent(words: string[]): string | undefined {
  const counts = new Map<string, number>();
  for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
  let winner: string | undefined;
  let best = 0;
  for (const [word, count] of counts) {
    if (count > best) {
      winner = word;
      best = count;
    }
  }
  return winner;
}`,
    explanation: {
      id: "Hitung dulu semua kata, baru cari jumlah terbesar. Map menyimpan urutan kemunculan pertama, jadi membandingkan dengan > mempertahankan kata yang lebih awal saat seri. Memakai >= akan memilih kata yang lebih belakang.",
      en: "Count every word first, then look for the largest count. The Map keeps the order of first appearance, so comparing with > keeps the earlier word on a tie. Using >= would pick a later word.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'mostFrequent(["a", "b", "b"])', expected: '"b"' },
        { call: 'mostFrequent(["x", "y", "x", "z"])', expected: '"x"' },
        { call: 'mostFrequent(["a", "b", "b", "a"])', expected: '"a"', hidden: true },
        { call: "mostFrequent([])", expected: "undefined", hidden: true },
        { call: 'mostFrequent(["c", "d", "d", "e", "e"])', expected: '"d"', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "hash-map-2-pair-indices",
    prompt: {
      id: "Tulis pairIndices(nums, target). Kembalikan [i, j] dengan i < j dan nums[i] + nums[j] sama dengan target. Kalau ada beberapa pasangan, pilih yang j-nya paling kecil. Kalau nilai pasangannya muncul beberapa kali sebelum j, pakai index yang paling akhir. Kalau tidak ada pasangan, kembalikan array kosong. Usahakan cukup satu loop.",
      en: "Write pairIndices(nums, target). Return [i, j] with i < j and nums[i] + nums[j] equal to target. When there are several pairs, pick the one with the smallest j. When the partner value appears more than once before j, use its latest index. When there is no pair, return an empty array. Try to use a single loop.",
    },
    starter: `function pairIndices(nums: number[], target: number): number[] {

}`,
    solution: `function pairIndices(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let j = 0; j < nums.length; j++) {
    const i = seen.get(target - nums[j]);
    if (i !== undefined) return [i, j];
    seen.set(nums[j], j);
  }
  return [];
}`,
    explanation: {
      id: "Simpan nilai dan index-nya sambil berjalan, lalu cari target - nums[j] sebelum menyimpan nilai sekarang. Dengan begitu satu elemen tidak dipakai dua kali. Periksa hasil get dengan !== undefined, karena index 0 adalah jawaban yang sah.",
      en: "Store each value with its index as you go, and look up target - nums[j] before storing the current value. That way one element is never used twice. Check the result of get with !== undefined, because index 0 is a valid answer.",
    },
    task: {
      type: "code",
      tests: [
        { call: "pairIndices([2, 7, 11], 9)", expected: "[0, 1]" },
        { call: "pairIndices([1, 5, 3, 4], 7)", expected: "[2, 3]" },
        { call: "pairIndices([3, 1], 6)", expected: "[]", hidden: true },
        { call: "pairIndices([4, 4, 4], 8)", expected: "[0, 1]", hidden: true },
        { call: "pairIndices([2, 2, 5], 7)", expected: "[1, 2]", hidden: true },
      ],
    },
  },
];

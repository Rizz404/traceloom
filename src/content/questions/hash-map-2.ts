import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "hash-map-2-only-repeated",
    prompt: predict,
    ...varying(
      [24, 13, 35],
      (int) => [int(21, 29), int(11, 19), int(31, 39)],
      ([a, b, c]) => ({
        explanation: {
          id: `Hitungannya: ${a} muncul 2 kali, ${b} 3 kali, ${c} sekali. Hanya yang lebih dari 1 dicetak, sesuai urutan pertama kali muncul, jadi ${a} lebih dulu walaupun ${b} lebih sering dan lebih kecil.`,
          en: `The counts are: ${a} appears 2 times, ${b} 3 times, ${c} once. Only counts above 1 are printed, in order of first appearance, so ${a} comes first even though ${b} is more frequent and smaller.`,
        },
        task: {
          type: "output",
          code: `const counts = new Map<number, number>();
for (const n of [${a}, ${b}, ${c}, ${b}, ${a}, ${b}]) {
  counts.set(n, (counts.get(n) ?? 0) + 1);
}
for (const [n, count] of counts) {
  if (count > 1) console.log(n, count);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-2-second-time",
    prompt: predict,
    ...varying(
      [14, 22, 37],
      (int) => [int(11, 19), int(21, 29), int(31, 39)],
      ([a, b, c]) => ({
        explanation: {
          id: `Sebuah angka dicetak hanya saat hitungannya tepat 2, yaitu kemunculan keduanya. Kemunculan ketiga ${a} tidak mencetak lagi, dan ${c} hanya muncul sekali.`,
          en: `A number is printed only when its count is exactly 2, on its second appearance. The third ${a} prints nothing again, and ${c} appears only once.`,
        },
        task: {
          type: "output",
          code: `const counts = new Map<number, number>();
for (const n of [${a}, ${b}, ${a}, ${a}, ${b}, ${c}]) {
  const count = (counts.get(n) ?? 0) + 1;
  counts.set(n, count);
  if (count === 2) console.log(n);
}
console.log(counts.size);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-2-first-unique",
    prompt: predict,
    ...varying(
      [12, 25, 31, 48],
      (int) => [int(11, 19), int(21, 29), int(31, 39), int(41, 49)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Loop pertama menghitung semua angka. Loop kedua membaca array asli dari depan: ${a} dan ${b} punya hitungan 2, lalu ${c} punya hitungan 1. break berhenti di sana, jadi ${d} tidak dicetak.`,
          en: `The first loop counts every number. The second loop reads the original array from the front: ${a} and ${b} have count 2, then ${c} has count 1. break stops there, so ${d} is not printed.`,
        },
        task: {
          type: "output",
          code: `const nums = [${a}, ${b}, ${a}, ${c}, ${b}, ${d}];
const counts = new Map<number, number>();
for (const n of nums) counts.set(n, (counts.get(n) ?? 0) + 1);
for (const n of nums) {
  if (counts.get(n) === 1) {
    console.log(n);
    break;
  }
}
console.log(counts.size);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-2-store-first",
    prompt: {
      id: "Program ini menyimpan dulu, baru memeriksa. Apa output-nya?",
      en: "This program stores first and checks afterwards. What does it print?",
    },
    code: `const nums = [4, 1, 7];
const seen = new Map<number, number>();
for (let i = 0; i < nums.length; i++) {
  seen.set(nums[i], i);
  const need = 8 - nums[i];
  if (seen.has(need)) console.log(seen.get(need), i);
}`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "hanya 1 2", en: "only 1 2" },
          { id: "0 0 lalu 1 2", en: "0 0 then 1 2" },
          { id: "hanya 0 0", en: "only 0 0" },
          { id: "tidak ada output", en: "no output" },
        ],
      },
    ],
    explanation: {
      id: "Di index 0, angka 4 sudah tersimpan saat program mencari 8 - 4 = 4, jadi ia berpasangan dengan dirinya sendiri dan tercetak 0 0. Di index 2, angka 7 menemukan 1 di index 1.",
      en: "At index 0, the number 4 is already stored when the program looks for 8 - 4 = 4, so it pairs with itself and prints 0 0. At index 2, the number 7 finds 1 at index 1.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "hash-map-2-totals",
    prompt: fill,
    ...varying(
      [5, 22, 8],
      (int) => [int(2, 9), int(21, 29), int(2, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Value di sini adalah total uang, bukan jumlah kemunculan. ana mulai dengan ${a}, budi ${b}, lalu belanja kedua ana menambah ${c} menjadi ${a + c}. Jumlah orang tetap 2.`,
          en: `The value here is a total amount, not a number of appearances. ana starts with ${a}, budi with ${b}, then the second purchase of ana adds ${c} to make ${a + c}. The number of people stays 2.`,
        },
        task: {
          type: "trace",
          code: `const names = ["ana", "budi", "ana"];
const amounts = [${a}, ${b}, ${c}];
const totals = new Map<string, number>();
let last = 0;
let people = 0;
for (let i = 0; i < names.length; i++) {
  const name = names[i];
  totals.set(name, (totals.get(name) ?? 0) + amounts[i]);
  last = totals.get(name)!;
  people = totals.size;
}`,
          checkpoints: [
            { line: 10, visit: 1, variables: ["last", "people"] },
            { line: 10, visit: 2, variables: ["last", "people"] },
            { line: 10, visit: 3, variables: ["last", "people"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-2-default-one",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const counts = new Map<string, number>();
for (const ch of "aab") {
  counts.set(ch, (counts.get(ch) ?? 1) + 1);
}
console.log(counts.get("a"), counts.get("b"));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2 1", en: "2 1" },
          { id: "3 1", en: "3 1" },
          { id: "3 2", en: "3 2" },
          { id: "2 2", en: "2 2" },
        ],
      },
    ],
    explanation: {
      id: "Nilai cadangannya 1, padahal seharusnya 0. Key baru langsung mendapat 1 + 1 = 2. Jadi setiap hitungan lebih satu: a menjadi 3 dan b menjadi 2.",
      en: "The fallback is 1, but it should be 0. A new key gets 1 + 1 = 2 right away. So every count is one too high: a becomes 3 and b becomes 2.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "hash-map-2-use-up",
    prompt: fill,
    ...varying(
      [3, 14, 26],
      (int) => [int(1, 9), int(11, 19), int(21, 29)],
      ([a, b, c]) => ({
        explanation: {
          id: `Awalnya ${a} berjumlah 2, ${b} 1, dan ${c} 1. Mengambil ${a} menyisakan 1. Mengambil ${c} dan ${b} menyisakan 0, sehingga key-nya dihapus. Akhirnya hanya ${a} yang tersisa di Map.`,
          en: `At first ${a} has 2, ${b} 1 and ${c} 1. Taking ${a} leaves 1. Taking ${c} and ${b} leaves 0, so those keys are deleted. In the end only ${a} is left in the Map.`,
        },
        task: {
          type: "trace",
          code: `const counts = new Map<number, number>();
for (const x of [${a}, ${b}, ${a}, ${c}]) {
  counts.set(x, (counts.get(x) ?? 0) + 1);
}
let left = 0;
let size = 0;
for (const x of [${a}, ${c}, ${b}]) {
  left = counts.get(x)! - 1;
  counts.set(x, left);
  if (left === 0) counts.delete(x);
  size = counts.size;
}`,
          checkpoints: [
            { line: 11, visit: 1, variables: ["left", "size"] },
            { line: 11, visit: 2, variables: ["left", "size"] },
            { line: 11, visit: 3, variables: ["left", "size"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-2-best-score",
    prompt: {
      id: "Perbaiki bestScores(names, scores). scores[i] adalah skor milik names[i], dan kedua array sama panjang. Kembalikan Map dari nama ke skor tertingginya. Skor bisa negatif. Untuk array kosong, kembalikan Map kosong.",
      en: "Fix bestScores(names, scores). scores[i] is a score of names[i], and both arrays have the same length. Return a Map from each name to its highest score. Scores may be negative. For empty arrays, return an empty Map.",
    },
    starter: `function bestScores(names: string[], scores: number[]): Map<string, number> {
  const best = new Map<string, number>();
  for (let i = 0; i < names.length; i++) {
    best.set(names[i], Math.max(best.get(names[i]) ?? 0, scores[i]));
  }
  return best;
}`,
    solution: `function bestScores(names: string[], scores: number[]): Map<string, number> {
  const best = new Map<string, number>();
  for (let i = 0; i < names.length; i++) {
    const current = best.get(names[i]);
    if (current === undefined || scores[i] > current) best.set(names[i], scores[i]);
  }
  return best;
}`,
    explanation: {
      id: "Nilai cadangan 0 ikut dibandingkan, sehingga skor negatif kalah dan hasilnya 0. Untuk key baru, simpan skor itu apa adanya.",
      en: "The fallback 0 takes part in the comparison, so a negative score loses and the result is 0. For a new key, store the score as it is.",
    },
    task: {
      type: "code",
      tests: [
        { call: '[...bestScores(["a", "b", "a"], [3, 5, 9])]', expected: '[["a", 9], ["b", 5]]' },
        { call: '[...bestScores(["a", "a"], [-7, -2])]', expected: '[["a", -2]]' },
        { call: "bestScores([], []).size", expected: "0", hidden: true },
        { call: '[...bestScores(["x", "x"], [8, 1])]', expected: '[["x", 8]]', hidden: true },
        { call: '[...bestScores(["a", "b"], [0, -4])]', expected: '[["a", 0], ["b", -4]]', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "hash-map-2-count-pairs",
    prompt: {
      id: "Tulis countPairs(nums, target). Kembalikan banyaknya pasangan index i < j dengan nums[i] + nums[j] sama dengan target. Nilai yang sama di index berbeda dihitung sebagai pasangan berbeda. Kalau tidak ada pasangan, kembalikan 0. Usahakan cukup satu loop.",
      en: "Write countPairs(nums, target). Return the number of index pairs i < j with nums[i] + nums[j] equal to target. Equal values at different indexes make different pairs. When there is no pair, return 0. Try to use a single loop.",
    },
    starter: `function countPairs(nums: number[], target: number): number {
  return 0;
}`,
    solution: `function countPairs(nums: number[], target: number): number {
  const counts = new Map<number, number>();
  let total = 0;
  for (const x of nums) {
    total += counts.get(target - x) ?? 0;
    counts.set(x, (counts.get(x) ?? 0) + 1);
  }
  return total;
}`,
    explanation: {
      id: "Simpan berapa kali tiap nilai sudah lewat. Angka sekarang berpasangan dengan semua kemunculan sebelumnya dari target - x, jadi tambahkan jumlahnya. Menyimpan hanya ada atau tidaknya akan menghitung terlalu sedikit.",
      en: "Keep how many times each value has passed. The current number pairs with every earlier appearance of target - x, so add that count. Storing only whether it was there counts too few.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countPairs([1, 3, 1, 3], 4)", expected: "4" },
        { call: "countPairs([1, 2, 3], 4)", expected: "1" },
        { call: "countPairs([], 4)", expected: "0", hidden: true },
        { call: "countPairs([2, 2, 2], 4)", expected: "3", hidden: true },
        { call: "countPairs([5], 10)", expected: "0", hidden: true },
      ],
    },
  },
];

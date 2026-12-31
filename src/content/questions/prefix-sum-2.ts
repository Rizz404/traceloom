import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "prefix-sum-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const prefixSum2: Question[] = [
  {
    ...base,
    id: "prefix-sum-2-count-trace",
    prompt: fill,
    explanation: {
      id: "Di setiap putaran, count bertambah sebanyak kemunculan sum - 3 yang sudah tersimpan, baru sum saat ini dicatat. Pada elemen kedua sum = 3 dan 0 sudah ada sekali. Pada elemen keempat sum = 6, dan 3 sudah tercatat dua kali, jadi count naik 2.",
      en: "In each turn, count grows by how many times sum - 3 is already stored, and only then is the current sum recorded. At the second element sum = 3 and 0 is stored once. At the fourth element sum = 6, and 3 has been recorded twice, so count rises by 2.",
    },
    task: {
      type: "trace",
      code: `const nums = [1, 2, 0, 3];
const seen = new Map([[0, 1]]);
let sum = 0;
let count = 0;
for (const x of nums) {
  sum += x;
  count += seen.get(sum - 3) ?? 0;
  seen.set(sum, (seen.get(sum) ?? 0) + 1);
}`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["sum", "count"] },
        { line: 7, visit: 3, variables: ["sum", "count"] },
        { line: 7, visit: 4, variables: ["sum", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-2-zero",
    prompt: {
      id: "Untuk menghitung subarray dengan jumlah k, kenapa Map diawali dengan entry 0 dengan jumlah 1?",
      en: "When counting subarrays with sum k, why does the Map start with the entry 0 with count 1?",
    },
    choices: [
      {
        prompt: { id: "Alasan", en: "Reason" },
        options: [
          { id: "Agar subarray yang mulai dari index 0 ikut terhitung", en: "So subarrays starting at index 0 are counted" },
          { id: "Agar subarray kosong dihitung sebagai jawaban", en: "So the empty subarray is counted as an answer" },
          { id: "Karena get tidak bisa dipakai pada Map kosong", en: "Because get cannot be used on an empty Map" },
          { id: "Agar angka negatif bisa ditangani", en: "So negative numbers can be handled" },
        ],
      },
    ],
    explanation: {
      id: "Sebelum elemen pertama, running total adalah 0. Saat sum sama dengan k, pencarian sum - k = 0 harus menemukan titik itu. Tanpa entry awal, subarray dari index 0 terlewat.",
      en: "Before the first element the running total is 0. When sum equals k, the lookup of sum - k = 0 has to find that point. Without the starting entry, subarrays from index 0 are missed.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "prefix-sum-2-zero-sum",
    prompt: predict,
    explanation: {
      id: "Kalau running total yang sama muncul lagi, elemen di antara keduanya berjumlah 0. Map hanya menyimpan index pertama. Total 2 muncul di index 0, 2, dan 5, sedangkan total 0 pada awalnya disimpan di index -1.",
      en: "When the same running total appears again, the elements in between add up to 0. The Map keeps only the first index. Total 2 appears at indices 0, 2 and 5, while total 0 is stored at index -1 from the start.",
    },
    task: {
      type: "output",
      code: `const nums = [2, 3, -3, -2, 1, 1];
const first = new Map([[0, -1]]);
let sum = 0;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
  if (first.has(sum)) {
    console.log(first.get(sum)! + 1, i);
  } else {
    first.set(sum, i);
  }
}`,
    },
  },
  {
    ...base,
    id: "prefix-sum-2-longest-trace",
    prompt: fill,
    explanation: {
      id: "Index hanya disimpan saat sum belum pernah ada, sehingga jaraknya sepanjang mungkin. Pada i = 2, sum = 1 dan sum - 3 = -2 ada di index 0, jadi panjangnya 2. Pada i = 4, sum = 3 dan sum - 3 = 0 ada di index -1, jadi panjangnya 5.",
      en: "An index is stored only when sum is new, so the distance is as long as possible. At i = 2, sum = 1 and sum - 3 = -2 sits at index 0, so the length is 2. At i = 4, sum = 3 and sum - 3 = 0 sits at index -1, so the length is 5.",
    },
    task: {
      type: "trace",
      code: `const nums = [-2, 1, 2, 3, -1];
const first = new Map([[0, -1]]);
let sum = 0;
let best = 0;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
  const start = first.get(sum - 3);
  if (start !== undefined) best = Math.max(best, i - start);
  if (!first.has(sum)) first.set(sum, i);
}`,
      checkpoints: [
        { line: 9, visit: 3, variables: ["sum", "best"] },
        { line: 9, visit: 4, variables: ["sum", "best"] },
        { line: 9, visit: 5, variables: ["sum", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-2-count",
    prompt: {
      id: "Tulis countSubarrays(nums, k) yang mengembalikan banyaknya subarray berurutan dan tidak kosong yang jumlahnya tepat k. Angka boleh negatif atau 0. Solusimu harus O(n) rata-rata. Mencoba semua pasangan awal dan akhir akan melewati batas operasi pada input besar.",
      en: "Write countSubarrays(nums, k), which returns how many non-empty consecutive subarrays add up to exactly k. Numbers may be negative or 0. Your solution must be O(n) on average. Trying every pair of start and end will exceed the operation limit on large input.",
    },
    starter: `function countSubarrays(nums: number[], k: number): number {
  return 0;
}`,
    solution: `function countSubarrays(nums: number[], k: number): number {
  const seen = new Map([[0, 1]]);
  let sum = 0;
  let count = 0;
  for (const x of nums) {
    sum += x;
    count += seen.get(sum - k) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}`,
    explanation: {
      id: "Subarray berjumlah k ada setiap kali running total lama sama dengan sum - k. Simpan berapa kali tiap total muncul, bukan hanya ada atau tidak. Cari dulu, baru catat, supaya subarray kosong tidak terhitung saat k = 0.",
      en: "A subarray with sum k exists for every earlier running total equal to sum - k. Store how often each total appeared, not just whether it did. Look up first and record afterwards, so the empty subarray is not counted when k = 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countSubarrays([1, 1, 1], 2)", expected: "2" },
        { call: "countSubarrays([3, 4], 9)", expected: "0" },
        { call: "[countSubarrays([], 0), countSubarrays([5], 5)]", expected: "[0, 1]", hidden: true },
        { call: "countSubarrays([0, 0, 0], 0)", expected: "6", hidden: true },
        { call: "countSubarrays([1, -1, 1, -1], -1)", expected: "3", hidden: true },
        { call: "countSubarrays(Array.from({ length: 8000 }, () => 1), 4000)", expected: "4001", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-2-balanced",
    prompt: {
      id: "bits hanya berisi 0 dan 1. Tulis longestBalanced(bits) yang mengembalikan panjang subarray berurutan terpanjang dengan jumlah 0 dan 1 yang sama. Kalau tidak ada, kembalikan 0.",
      en: "bits holds only 0 and 1. Write longestBalanced(bits), which returns the length of the longest consecutive subarray with as many 0s as 1s. Return 0 when there is none.",
    },
    starter: `function longestBalanced(bits: number[]): number {
  return 0;
}`,
    solution: `function longestBalanced(bits: number[]): number {
  const first = new Map([[0, -1]]);
  let sum = 0;
  let best = 0;
  for (let i = 0; i < bits.length; i++) {
    sum += bits[i] === 1 ? 1 : -1;
    const start = first.get(sum);
    if (start === undefined) first.set(sum, i);
    else best = Math.max(best, i - start);
  }
  return best;
}`,
    explanation: {
      id: "Anggap 0 sebagai -1. Subarray seimbang berarti jumlahnya 0, yaitu running total yang sama muncul dua kali. Simpan index pertama tiap total, dan mulai dengan total 0 di index -1.",
      en: "Treat 0 as -1. A balanced subarray then adds up to 0, meaning the same running total appears twice. Store the first index of each total, and start with total 0 at index -1.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestBalanced([0, 1, 1])", expected: "2" },
        { call: "longestBalanced([1, 0, 0, 1])", expected: "4" },
        { call: "[longestBalanced([]), longestBalanced([1]), longestBalanced([0, 0, 0])]", expected: "[0, 0, 0]", hidden: true },
        { call: "longestBalanced([1, 1, 0, 0, 1, 1, 1])", expected: "4", hidden: true },
        { call: "longestBalanced([0, 0, 1, 0, 1, 1])", expected: "6", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-2-record-order",
    prompt: predict,
    ...varying(
      [3, 4, 1],
      (int) => [int(1, 9), int(1, 9), int(0, 3)],
      ([a, extra, zeros]) => {
        const nums = [a, -a, ...Array<number>(zeros).fill(0), a + extra];
        const right = ((zeros + 2) * (zeros + 1)) / 2;
        return {
          explanation: {
            id: `Yang dicari subarray berjumlah 0, jadi yang dibaca adalah total yang sama dengan sum. right membaca dulu baru mencatat, hasilnya ${right}. wrong mencatat dulu, sehingga di setiap putaran total saat ini menemukan dirinya sendiri. Itu menambah satu subarray kosong per elemen: ${right} + ${nums.length} = ${right + nums.length}.`,
            en: `We look for subarrays with sum 0, so the total we read is sum itself. right reads first and records afterwards, giving ${right}. wrong records first, so in every turn the current total finds itself. That adds one empty subarray per element: ${right} + ${nums.length} = ${right + nums.length}.`,
          },
          task: {
            type: "output",
            code: `const nums = [${nums.join(", ")}];
const early = new Map([[0, 1]]);
const late = new Map([[0, 1]]);
let sum = 0;
let right = 0;
let wrong = 0;
for (const x of nums) {
  sum += x;
  right += early.get(sum) ?? 0;
  early.set(sum, (early.get(sum) ?? 0) + 1);
  late.set(sum, (late.get(sum) ?? 0) + 1);
  wrong += late.get(sum) ?? 0;
}
console.log(right, wrong);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "prefix-sum-2-set-exists",
    prompt: predict,
    ...varying(
      [2, 3, 4, 1],
      (int) => [int(1, 9), int(1, 9), int(1, 5), int(1, 5)],
      ([b, c, p, q]) => {
        const k = b + c;
        const total = k + p + b + c;
        return {
          explanation: {
            id: `Di index 2, sum = ${total} dan sum - ${k} = ${total - k} sudah ada di seen, jadi elemen index 1 sampai 2 berjumlah ${k}. Tidak ada putaran lain yang cocok. Kalau pertanyaannya hanya ada atau tidak, Set sudah cukup.`,
            en: `At index 2, sum = ${total} and sum - ${k} = ${total - k} is already in seen, so the elements at index 1 to 2 add up to ${k}. No other turn matches. When the question is only yes or no, a Set is enough.`,
          },
          task: {
            type: "output",
            code: `const nums = [${k + p}, ${b}, ${c}, ${k + q}];
const seen = new Set([0]);
let sum = 0;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
  if (seen.has(sum - ${k})) console.log(i, sum);
  seen.add(sum);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "prefix-sum-2-overwrite",
    prompt: predict,
    ...varying(
      [4, 2, 2],
      (int) => [int(1, 9), int(1, 5), int(1, 4)],
      ([x, extra, zeros]) => {
        const k = x + extra;
        const nums = [x, ...Array<number>(zeros).fill(0), k];
        return {
          explanation: {
            id: `Total ${x} muncul ${zeros + 1} kali. first menyimpan index pertamanya, yaitu 0, sehingga di akhir panjangnya ${zeros + 1}. last menimpanya sampai index ${zeros}, sehingga hanya mendapat 1. Untuk subarray terpanjang, jangan timpa index yang sudah ada.`,
            en: `The total ${x} appears ${zeros + 1} times. first keeps its first index, 0, so at the end the length is ${zeros + 1}. last overwrites it up to index ${zeros}, so it only gets 1. For the longest subarray, do not overwrite an existing index.`,
          },
          task: {
            type: "output",
            code: `const nums = [${nums.join(", ")}];
const first = new Map([[0, -1]]);
const last = new Map([[0, -1]]);
let sum = 0;
let a = 0;
let b = 0;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
  if (first.has(sum - ${k})) a = Math.max(a, i - first.get(sum - ${k})!);
  if (last.has(sum - ${k})) b = Math.max(b, i - last.get(sum - ${k})!);
  if (!first.has(sum)) first.set(sum, i);
  last.set(sum, i);
}
console.log(a, b);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "prefix-sum-2-odd-count",
    prompt: {
      id: "Program ini menghitung subarray yang berisi tepat 2 angka ganjil. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program counts the subarrays that hold exactly 2 odd numbers. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [1, 0, 3, 5, 7, 4],
      (int) => [int(0, 2), int(0, 1), int(0, 4) * 2 + 1, int(0, 4) * 2 + 1, int(0, 4) * 2 + 1, int(1, 5) * 2],
      ([lead, lastOdd, p, q, r, even]) => {
        const nums = [...[even + 2, even + 4].slice(0, lead), p, even, q, r, lastOdd ? p + 2 : even + 6];
        return {
          explanation: {
            id: `x % 2 bernilai 1 untuk angka ganjil positif, jadi sum adalah banyaknya angka ganjil sejauh ini. Yang ditambahkan ke count adalah berapa kali sum - 2 pernah muncul, bisa lebih dari 1. Di checkpoint kedua, total 1 sudah tercatat dua kali, jadi count naik 2.`,
            en: `x % 2 is 1 for a positive odd number, so sum is how many odd numbers there are so far. What is added to count is how often sum - 2 has appeared, which can be more than 1. At the second checkpoint the total 1 has been recorded twice, so count rises by 2.`,
          },
          task: {
            type: "trace",
            code: `const nums = [${nums.join(", ")}];
const seen = new Map([[0, 1]]);
let sum = 0;
let count = 0;
for (const x of nums) {
  sum += x % 2;
  count += seen.get(sum - 2) ?? 0;
  seen.set(sum, (seen.get(sum) ?? 0) + 1);
}`,
            checkpoints: [
              { line: 7, visit: lead + 3, variables: ["sum", "count"] },
              { line: 7, visit: lead + 4, variables: ["sum", "count"] },
              { line: 7, visit: lead + 5, variables: ["sum", "count"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "prefix-sum-2-shortest",
    prompt: {
      id: "Program ini mencari subarray TERPENDEK berjumlah k, jadi Map menyimpan index terakhir tiap total. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program looks for the SHORTEST subarray with sum k, so the Map keeps the last index of each total. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 4, 3, 2],
      (int) => [int(1, 2), int(3, 9), int(3, 9), int(1, 5)],
      ([b, c, d, extra]) => {
        const k = c + d;
        const a = k + extra;
        return {
          explanation: {
            id: `Total ${a} muncul di index 0 dan lagi di index 2, dan yang baru menimpa yang lama. Di index 4, sum - ${k} = ${a}, jadi panjangnya 4 - 2 = 2. Dengan index pertama hasilnya 4, terlalu panjang.`,
            en: `The total ${a} appears at index 0 and again at index 2, and the newer one overwrites the older one. At index 4, sum - ${k} = ${a}, so the length is 4 - 2 = 2. With the first index it would be 4, which is too long.`,
          },
          task: {
            type: "trace",
            code: `const nums = [${a}, ${b}, ${-b}, ${c}, ${d}];
const last = new Map([[0, -1]]);
let sum = 0;
let best = nums.length + 1;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
  const start = last.get(sum - ${k});
  if (start !== undefined) best = Math.min(best, i - start);
  last.set(sum, i);
}`,
            checkpoints: [
              { line: 9, visit: 3, variables: ["sum", "best"] },
              { line: 9, visit: 4, variables: ["sum", "best"] },
              { line: 9, visit: 5, variables: ["sum", "best"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "prefix-sum-2-what-to-store",
    prompt: {
      id: "Kamu memakai running total untuk mencari subarray berjumlah k. Pilih isi paling hemat yang cukup untuk tiap soal.",
      en: "You use a running total to find subarrays with sum k. Pick the smallest thing that is enough to store for each problem.",
    },
    choices: [
      {
        prompt: { id: "Apakah ada subarray berjumlah k?", en: "Is there any subarray with sum k?" },
        options: [
          { id: "Set berisi total", en: "A Set of totals" },
          { id: "Map dari total ke banyaknya kemunculan", en: "A Map from total to how often it appeared" },
          { id: "Map dari total ke index pertama", en: "A Map from total to its first index" },
          { id: "Satu variabel berisi total sebelumnya", en: "One variable with the previous total" },
        ],
      },
      {
        prompt: { id: "Berapa panjang subarray terpanjang berjumlah k?", en: "How long is the longest subarray with sum k?" },
        options: [
          { id: "Set berisi total", en: "A Set of totals" },
          { id: "Map dari total ke banyaknya kemunculan", en: "A Map from total to how often it appeared" },
          { id: "Map dari total ke index pertama", en: "A Map from total to its first index" },
          { id: "Map dari total ke index terakhir", en: "A Map from total to its last index" },
        ],
      },
    ],
    explanation: {
      id: "Soal ada atau tidak hanya butuh tahu total lama pernah muncul, jadi Set cukup. Panjang butuh posisi, dan posisi pertama memberi jarak terjauh. Satu total sebelumnya tidak cukup, karena awal subarray bisa di mana saja.",
      en: "A yes or no problem only needs to know that an earlier total appeared, so a Set is enough. A length needs a position, and the first one gives the longest distance. One previous total is not enough, because the subarray can start anywhere.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "prefix-sum-2-boundaries",
    prompt: {
      id: "Running total tepat setelah index 2 adalah 12. Setelah index 6 totalnya juga 12, dan setelah index 8 totalnya 17.",
      en: "The running total right after index 2 is 12. After index 6 it is also 12, and after index 8 it is 17.",
    },
    choices: [
      {
        prompt: { id: "Rentang mana yang pasti berjumlah 0?", en: "Which range surely adds up to 0?" },
        options: [
          { id: "Index 2 sampai 6", en: "Index 2 to 6" },
          { id: "Index 2 sampai 5", en: "Index 2 to 5" },
          { id: "Index 3 sampai 6", en: "Index 3 to 6" },
          { id: "Index 3 sampai 5", en: "Index 3 to 5" },
        ],
      },
      {
        prompt: { id: "Berapa jumlah index 7 sampai 8?", en: "What do indices 7 to 8 add up to?" },
        options: [
          { id: "17", en: "17" },
          { id: "29", en: "29" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "Selisih dua total adalah jumlah elemen SETELAH posisi total lama sampai posisi total baru. 12 - 12 = 0 untuk index 3 sampai 6, dan 17 - 12 = 5 untuk index 7 sampai 8. Kesalahan umum adalah ikut menghitung elemen di posisi total lama.",
      en: "The difference of two totals is the sum of the elements AFTER the earlier position up to the later one. 12 - 12 = 0 for index 3 to 6, and 17 - 12 = 5 for index 7 to 8. The common mistake is to include the element at the earlier position.",
    },
    task: { type: "choice", answers: [2, 2] },
  },
  {
    ...base,
    id: "prefix-sum-2-longest-code",
    prompt: {
      id: "Tulis longestWithSum(nums, k) yang mengembalikan panjang subarray berurutan dan tidak kosong terpanjang yang jumlahnya tepat k, atau 0 jika tidak ada. Angka boleh negatif atau 0. Solusimu harus O(n) rata-rata.",
      en: "Write longestWithSum(nums, k), which returns the length of the longest non-empty consecutive subarray adding up to exactly k, or 0 when there is none. Numbers may be negative or 0. Your solution must be O(n) on average.",
    },
    starter: `function longestWithSum(nums: number[], k: number): number {
  return 0;
}`,
    solution: `function longestWithSum(nums: number[], k: number): number {
  const first = new Map([[0, -1]]);
  let sum = 0;
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    const start = first.get(sum - k);
    if (start !== undefined) best = Math.max(best, i - start);
    if (!first.has(sum)) first.set(sum, i);
  }
  return best;
}`,
    explanation: {
      id: "Simpan index pertama tiap total, mulai dengan total 0 di index -1. Di tiap posisi, cari sum - k dan bandingkan jaraknya. Jangan timpa index yang sudah ada.",
      en: "Store the first index of each total, starting with total 0 at index -1. At each position look up sum - k and compare the distance. Do not overwrite an existing index.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestWithSum([1, 2, 1, 1, 1], 3)", expected: "3" },
        { call: "longestWithSum([5, 1], 3)", expected: "0" },
        { call: "longestWithSum([], 0)", expected: "0", hidden: true },
        { call: "longestWithSum([2, -2, 2, -2], 0)", expected: "4", hidden: true },
        { call: "longestWithSum([-3, 1, 1, 1], -1)", expected: "3", hidden: true },
        { call: "longestWithSum(Array.from({ length: 8000 }, () => 1), 4000)", expected: "4000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "prefix-sum-2-fix-equal-bits",
    prompt: {
      id: "bits hanya berisi 0 dan 1. countEqual(bits) harus mengembalikan BANYAKNYA subarray berurutan dan tidak kosong dengan jumlah 0 dan 1 yang sama. Kode ini menghitung terlalu sedikit. Perbaiki. Solusimu harus O(n) rata-rata.",
      en: "bits holds only 0 and 1. countEqual(bits) must return HOW MANY non-empty consecutive subarrays have as many 0s as 1s. This code counts too few. Fix it. Your solution must be O(n) on average.",
    },
    starter: `function countEqual(bits: number[]): number {
  const seen = new Set([0]);
  let sum = 0;
  let count = 0;
  for (const bit of bits) {
    sum += bit === 1 ? 1 : -1;
    if (seen.has(sum)) count++;
    seen.add(sum);
  }
  return count;
}`,
    solution: `function countEqual(bits: number[]): number {
  const seen = new Map([[0, 1]]);
  let sum = 0;
  let count = 0;
  for (const bit of bits) {
    sum += bit === 1 ? 1 : -1;
    count += seen.get(sum) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}`,
    explanation: {
      id: "Setiap kemunculan lama dari total yang sama adalah satu awal subarray yang berbeda. Set hanya memberi paling banyak 1 per posisi, jadi simpan banyaknya kemunculan di Map.",
      en: "Every earlier appearance of the same total is one more possible start. A Set gives at most 1 per position, so store the number of appearances in a Map.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countEqual([0, 1, 0, 1])", expected: "4" },
        { call: "countEqual([1, 1, 1])", expected: "0" },
        { call: "countEqual([])", expected: "0", hidden: true },
        { call: "countEqual([1, 0, 1, 0, 1, 0])", expected: "9", hidden: true },
        { call: "countEqual([0, 0, 1, 1])", expected: "2", hidden: true },
        { call: "countEqual(Array.from({ length: 8000 }, (_, i) => i % 2))", expected: "16000000", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "binary-search-1" };

export const binarySearch1: Question[] = [
  {
    ...base,
    id: "binary-search-1-bounds",
    prompt: {
      id: "xs urut naik. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "xs is sorted in ascending order. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Pertama mid = 3 bernilai 17, terlalu kecil, jadi lo menjadi 4. Lalu mid = 5 bernilai 30, terlalu besar, jadi hi menjadi 4. Terakhir mid = 4 cocok. Kesalahan yang sering terjadi adalah lupa bahwa mid dihitung ulang dari lo dan hi yang baru.",
      en: "First mid = 3 holds 17, which is too small, so lo becomes 4. Then mid = 5 holds 30, too large, so hi becomes 4. Last, mid = 4 matches. A common mistake is to forget that mid is computed again from the new lo and hi.",
    },
    task: {
      type: "trace",
      code: `const xs = [3, 8, 12, 17, 21, 30, 44];
const target = 21;
let lo = 0;
let hi = xs.length - 1;
let found = -1;
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (xs[mid] === target) {
    found = mid;
    break;
  } else if (xs[mid] < target) {
    lo = mid + 1;
  } else {
    hi = mid - 1;
  }
}
console.log(found);`,
      checkpoints: [
        { line: 12, visit: 1, variables: ["mid", "lo", "hi"] },
        { line: 14, visit: 1, variables: ["mid", "lo", "hi"] },
        { line: 9, visit: 1, variables: ["mid", "found"] },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-1-which-mids",
    prompt: {
      id: "Binary search mencari 16 di [2, 4, 6, 8, 10, 12, 14, 16, 18]. Mulai dengan lo = 0 dan hi = 8, mid dibulatkan ke bawah, dan pencarian berhenti saat cocok.",
      en: "Binary search looks for 16 in [2, 4, 6, 8, 10, 12, 14, 16, 18]. It starts with lo = 0 and hi = 8, mid is rounded down, and the search stops on a match.",
    },
    choices: [
      {
        prompt: { id: "Indeks mid yang diperiksa, berurutan", en: "The mid indexes checked, in order" },
        options: [
          { id: "0, 1, 2, 3, 4, 5, 6, 7", en: "0, 1, 2, 3, 4, 5, 6, 7" },
          { id: "4, 7", en: "4, 7" },
          { id: "4, 6, 7", en: "4, 6, 7" },
          { id: "4, 2, 3", en: "4, 2, 3" },
        ],
      },
    ],
    explanation: {
      id: "mid pertama 4 bernilai 10, jadi lo = 5. mid berikutnya floor(13 / 2) = 6 bernilai 14, jadi lo = 7. Lalu mid = floor(15 / 2) = 7 bernilai 16. Jawaban 4, 7 muncul kalau pembulatannya ke atas.",
      en: "The first mid is 4, which holds 10, so lo = 5. The next mid is floor(13 / 2) = 6, which holds 14, so lo = 7. Then mid = floor(15 / 2) = 7, which holds 16. The answer 4, 7 comes from rounding up.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "binary-search-1-index-of",
    prompt: {
      id: "xs urut naik tanpa nilai ganda. Tulis indexOfSorted(xs, target) yang mengembalikan indeks target, atau -1 jika tidak ada. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
      en: "xs is sorted in ascending order with no repeated values. Write indexOfSorted(xs, target), which returns the index of target, or -1 if it is missing. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
    },
    starter: `function indexOfSorted(xs: number[], target: number): number {

}`,
    solution: `function indexOfSorted(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] === target) return mid;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    explanation: {
      id: "Rentang lo sampai hi selalu berisi satu-satunya tempat target mungkin berada. Kondisi lo <= hi penting, karena rentang berisi satu elemen masih harus diperiksa. mid + 1 dan mid - 1 memastikan rentangnya selalu menyusut.",
      en: "The range from lo to hi always holds the only places where target can be. The condition lo <= hi matters, because a range with one element still has to be checked. mid + 1 and mid - 1 make sure the range always shrinks.",
    },
    task: {
      type: "code",
      tests: [
        { call: "indexOfSorted([1, 4, 9, 15], 9)", expected: "2" },
        { call: "indexOfSorted([1, 4, 9, 15], 5)", expected: "-1" },
        { call: "indexOfSorted([], 3)", expected: "-1", hidden: true },
        { call: "indexOfSorted([7], 7)", expected: "0", hidden: true },
        { call: "indexOfSorted([-9, -4, 0, 2], -9)", expected: "0", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(i * 2); let total = 0; for (let q = 0; q < 600; q++) total += indexOfSorted(xs, 19998 - q * 2); return total; })()",
          expected: "5819700",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-1-steps",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 20, apa rumusnya, dan bagaimana pertumbuhannya? log berarti log basis 2, dan floor() membulatkan ke bawah.",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 20, what is the formula, and how does it grow? log means base 2 log, and floor() rounds down.",
    },
    explanation: {
      id: "Target n lebih besar dari semua nilai, jadi setiap putaran membuang mid dan bagian kiri. Ukuran rentang menjadi n, lalu floor(n / 2), dan seterusnya sampai habis. Untuk n = 20: 20, 10, 5, 2, 1, yaitu 5 log atau floor(log n) + 1.",
      en: "The target n is larger than every value, so each turn drops mid and the left part. The range size goes n, then floor(n / 2), and so on until nothing is left. For n = 20: 20, 10, 5, 2, 1, so 5 logs or floor(log n) + 1.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const xs: number[] = [];
  for (let i = 0; i < n; i++) xs.push(i);
  let lo = 0;
  let hi = n - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    console.log(mid);
    if (xs[mid] < n) lo = mid + 1;
    else hi = mid - 1;
  }
}`,
      call: "work(n)",
      n: 20,
      formula: "floor(log n)+1",
      growth: "logarithmic",
    },
  },
  {
    ...base,
    id: "binary-search-1-unsorted",
    prompt: {
      id: "Perhatikan bahwa xs tidak urut. Tulis semua output program, satu baris per console.log().",
      en: "Note that xs is not sorted. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Untuk 9 dan 5, pencarian membuang separuh yang sebenarnya berisi target, jadi hasilnya false. Nilai 1 ditemukan hanya karena kebetulan berada di tengah. Binary search hanya benar pada data yang urut.",
      en: "For 9 and 5 the search throws away the half that really holds the target, so it returns false. The value 1 is found only because it happens to sit in the middle. Binary search is correct only on sorted data.",
    },
    task: {
      type: "output",
      code: `function has(xs: number[], target: number): boolean {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] === target) return true;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}
const xs = [5, 9, 1, 7, 3];
console.log(has(xs, 9));
console.log(has(xs, 5));
console.log(has(xs, 1));`,
    },
  },
  {
    ...base,
    id: "binary-search-1-descending",
    prompt: {
      id: "xs urut TURUN tanpa nilai ganda. Tulis indexInDescending(xs, target) yang mengembalikan indeks target, atau -1 jika tidak ada. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
      en: "xs is sorted in DESCENDING order with no repeated values. Write indexInDescending(xs, target), which returns the index of target, or -1 if it is missing. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
    },
    starter: `function indexInDescending(xs: number[], target: number): number {

}`,
    solution: `function indexInDescending(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] === target) return mid;
    if (xs[mid] > target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    explanation: {
      id: "Pada urutan turun, nilai yang lebih kecil ada di kanan. Jadi jika xs[mid] lebih besar dari target, geser lo ke kanan. Kesalahan yang sering terjadi adalah menyalin perbandingan dari versi urut naik.",
      en: "In descending order the smaller values are on the right. So when xs[mid] is larger than target, move lo to the right. A common mistake is to copy the comparison from the ascending version.",
    },
    task: {
      type: "code",
      tests: [
        { call: "indexInDescending([20, 11, 6, 2], 6)", expected: "2" },
        { call: "indexInDescending([20, 11, 6, 2], 7)", expected: "-1" },
        { call: "indexInDescending([], 1)", expected: "-1", hidden: true },
        { call: "indexInDescending([4], 4)", expected: "0", hidden: true },
        { call: "indexInDescending([3, 0, -5], -5)", expected: "2", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(20000 - i * 2); let total = 0; for (let q = 0; q < 600; q++) total += indexInDescending(xs, 2 + q * 2); return total; })()",
          expected: "5819700",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-1-given-range",
    prompt: {
      id: "search() hanya mencari di rentang indeks from sampai to. Tulis semua output program, satu baris per console.log().",
      en: "search() looks only in the index range from to to. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [3, 4, 3, 5, 2, 4, 3, 2],
      (int) => [int(1, 9), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(1, 5)],
      ([start, a, b, c, d, e, f, k]) => {
        const xs = [a, b, c, d, e, f].reduce((list, gap) => [...list, list[list.length - 1] + gap], [start]);
        return {
          explanation: {
            id: `${xs[k]} ada di indeks ${k}. Ia ditemukan hanya kalau indeks ${k} ada di dalam rentang. Rentang ${k} sampai ${k} berisi satu elemen dan tetap diperiksa, karena from dan to sama-sama termasuk. Rentang yang berhenti di ${k - 1} atau mulai di ${k + 1} menghasilkan -1.`,
            en: `${xs[k]} is at index ${k}. It is found only when index ${k} is inside the range. The range ${k} to ${k} holds one element and is still checked, because from and to are both included. A range that stops at ${k - 1} or starts at ${k + 1} gives -1.`,
          },
          task: {
            type: "output",
            code: `const xs = [${xs.join(", ")}];
function search(target: number, from: number, to: number): number {
  let lo = from;
  let hi = to;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] === target) return mid;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
console.log(search(${xs[k]}, 0, ${k - 1}));
console.log(search(${xs[k]}, ${k}, ${k}));
console.log(search(${xs[k]}, ${k + 1}, 6));
console.log(search(${xs[k]}, 0, 6));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "binary-search-1-crossed",
    prompt: {
      id: "Target tidak ada di xs. Tulis semua output program, satu baris per console.log().",
      en: "The target is not in xs. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [4, 3, 5, 2, 4, 3, 5, 2],
      (int) => [int(1, 9), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(0, 5)],
      ([start, a, b, c, d, e, f, k]) => {
        const xs = [a, b, c, d, e, f].reduce((list, gap) => [...list, list[list.length - 1] + gap], [start]);
        const target = xs[k] + 1;
        return {
          explanation: {
            id: `${target} seharusnya berada di antara ${xs[k]} (indeks ${k}) dan ${xs[k + 1]} (indeks ${k + 1}). Loop baru berhenti saat lo melewati hi, jadi lo = ${k + 1} dan hi = ${k}. Banyak orang mengira lo dan hi berhenti di angka yang sama.`,
            en: `${target} would belong between ${xs[k]} (index ${k}) and ${xs[k + 1]} (index ${k + 1}). The loop stops only when lo passes hi, so lo = ${k + 1} and hi = ${k}. Many people expect lo and hi to stop at the same number.`,
          },
          task: {
            type: "output",
            code: `const xs = [${xs.join(", ")}];
const target = ${target};
let lo = 0;
let hi = xs.length - 1;
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (xs[mid] === target) break;
  if (xs[mid] < target) lo = mid + 1;
  else hi = mid - 1;
}
console.log(lo);
console.log(hi);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "binary-search-1-strict",
    prompt: {
      id: "Perhatikan kondisi loop: lo < hi, bukan lo <= hi. Tulis semua output program, satu baris per console.log().",
      en: "Note the loop condition: lo < hi, not lo <= hi. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "15 cocok pada mid = 2, dan 4 cocok pada mid = 0. Untuk 9 dan 31, lo dan hi bertemu tepat di indeks target, lalu loop berhenti sebelum memeriksanya, jadi hasilnya -1. Dengan lo <= hi keduanya ditemukan.",
      en: "15 matches at mid = 2, and 4 matches at mid = 0. For 9 and 31, lo and hi meet exactly at the index of the target, and the loop stops before checking it, so the result is -1. With lo <= hi both are found.",
    },
    task: {
      type: "output",
      code: `function search(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] === target) return mid;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
const xs = [4, 9, 15, 22, 31];
console.log(search(xs, 15));
console.log(search(xs, 4));
console.log(search(xs, 9));
console.log(search(xs, 31));`,
    },
  },
  {
    ...base,
    id: "binary-search-1-words",
    prompt: {
      id: "Binary search juga bisa dipakai pada string yang urut abjad: < berarti lebih dulu di abjad. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Binary search also works on strings in alphabetical order: < means earlier in the alphabet. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [1, 2],
      (int) => [int(0, 9), int(0, 3)],
      ([offset, half]) => {
        const words = "apple banana cherry date fig grape kiwi lemon mango melon olive papaya peach pear plum quince".split(" ").slice(offset, offset + 7);
        const at = half * 2;
        const second = at < 3 ? 1 : 5;
        return {
          explanation: {
            id: `Target "${words[at]}". mid = 3 berisi "${words[3]}", jadi ${at < 3 ? "hi = 2" : "lo = 4"}. Lalu mid = ${second} berisi "${words[second]}", dan terakhir mid = ${at}. Yang penting datanya urut, tidak harus berupa angka.`,
            en: `The target is "${words[at]}". mid = 3 holds "${words[3]}", so ${at < 3 ? "hi = 2" : "lo = 4"}. Then mid = ${second} holds "${words[second]}", and last mid = ${at}. What matters is that the data is sorted, not that it is numbers.`,
          },
          task: {
            type: "trace",
            code: `const xs = [${words.map((w) => `"${w}"`).join(", ")}];
const target = "${words[at]}";
let lo = 0;
let hi = xs.length - 1;
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (xs[mid] === target) break;
  if (xs[mid] < target) lo = mid + 1;
  else hi = mid - 1;
}
console.log(target);`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["mid", "lo", "hi"] },
              { line: 6, visit: 2, variables: ["mid", "lo", "hi"] },
              { line: 6, visit: 3, variables: ["mid", "lo", "hi"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "binary-search-1-guess",
    prompt: {
      id: "Komputer menebak angka rahasia antara 1 dan 100. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "The computer guesses a secret number between 1 and 100. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [68],
      (int) => [int(51, 74)],
      ([secret]) => ({
        explanation: {
          id: `Tebakan pertama 50 terlalu kecil, jadi lo = 51. Tebakan kedua floor(151 / 2) = 75 lebih besar dari ${secret}, jadi hi = 74. Tebakan ketiga floor(125 / 2) = 62. Rentangnya 1 sampai 100, jadi tidak perlu array sama sekali.`,
          en: `The first guess 50 is too small, so lo = 51. The second guess floor(151 / 2) = 75 is larger than ${secret}, so hi = 74. The third guess is floor(125 / 2) = 62. The range is 1 to 100, so no array is needed at all.`,
        },
        task: {
          type: "trace",
          code: `const secret = ${secret};
let lo = 1;
let hi = 100;
let tries = 0;
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  tries++;
  if (mid === secret) break;
  if (mid < secret) {
    lo = mid + 1;
  } else {
    hi = mid - 1;
  }
}
console.log(tries);`,
          checkpoints: [
            { line: 7, visit: 1, variables: ["mid", "tries"] },
            { line: 7, visit: 2, variables: ["mid", "lo", "hi", "tries"] },
            { line: 7, visit: 3, variables: ["mid", "lo", "hi", "tries"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "binary-search-1-grow",
    prompt: {
      id: "Pada array urut berisi 100 nilai, binary search memeriksa paling banyak 7 elemen. Paling banyak berapa elemen diperiksa jika isinya 800 nilai?",
      en: "On a sorted array of 100 values, binary search checks at most 7 elements. At most how many does it check when there are 800 values?",
    },
    choices: [
      {
        prompt: { id: "Pemeriksaan terbanyak", en: "Most checks" },
        options: [
          { id: "56", en: "56" },
          { id: "14", en: "14" },
          { id: "10", en: "10" },
          { id: "8", en: "8" },
        ],
      },
    ],
    explanation: {
      id: "800 adalah 100 yang digandakan tiga kali. Setiap penggandaan hanya menambah satu pemeriksaan, karena satu pemeriksaan membuang separuh. Jadi 7 + 3 = 10. Jawaban 56 muncul kalau biayanya dikira naik sebanding dengan jumlah data.",
      en: "800 is 100 doubled three times. Each doubling adds only one check, because one check throws away half. So 7 + 3 = 10. The answer 56 comes from thinking the cost grows in step with the data.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "binary-search-1-duplicates",
    prompt: {
      id: "Binary search biasa (berhenti begitu cocok, mid dibulatkan ke bawah) mencari 5 di [1, 5, 5, 5, 5, 8, 9, 12]. Indeks berapa yang dikembalikan?",
      en: "A plain binary search (it stops on the first match, mid is rounded down) looks for 5 in [1, 5, 5, 5, 5, 8, 9, 12]. Which index does it return?",
    },
    choices: [
      {
        prompt: { id: "Indeks yang dikembalikan", en: "Returned index" },
        options: [
          { id: "1", en: "1" },
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "-1", en: "-1" },
        ],
      },
    ],
    explanation: {
      id: "mid pertama floor(7 / 2) = 3 sudah bernilai 5, jadi pencarian langsung berhenti. Ia tidak mencari kemunculan pertama (indeks 1) atau terakhir (indeks 4). Nilai ganda membuat indeks mana pun mungkin, tergantung posisi mid.",
      en: "The first mid, floor(7 / 2) = 3, already holds 5, so the search stops at once. It does not look for the first appearance (index 1) or the last one (index 4). With repeated values the index depends on where mid lands.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "binary-search-1-count-checks",
    prompt: {
      id: "xs urut naik tanpa nilai ganda. Tulis countChecks(xs, target) yang mengembalikan berapa elemen diperiksa binary search (mid dibulatkan ke bawah, berhenti saat cocok). Target yang tidak ada tetap dihitung pemeriksaannya. Untuk array kosong hasilnya 0.",
      en: "xs is sorted in ascending order with no repeated values. Write countChecks(xs, target), which returns how many elements binary search checks (mid rounded down, stop on a match). Checks are counted for a missing target too. For an empty array the result is 0.",
    },
    starter: `function countChecks(xs: number[], target: number): number {

}`,
    solution: `function countChecks(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length - 1;
  let checks = 0;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    checks++;
    if (xs[mid] === target) break;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return checks;
}`,
    explanation: {
      id: "Tambah penghitung tepat saat elemen mid diperiksa, sebelum ada kemungkinan keluar dari loop. Kalau ditambah setelah pengecekan cocok, pemeriksaan yang berhasil tidak terhitung.",
      en: "Add to the counter right when the mid element is checked, before there is any way to leave the loop. If you add after the match test, the successful check is not counted.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countChecks([1, 3, 5, 7, 9, 11, 13], 7)", expected: "1" },
        { call: "countChecks([1, 3, 5, 7, 9, 11, 13], 1)", expected: "3" },
        { call: "countChecks([], 4)", expected: "0", hidden: true },
        { call: "countChecks([5], 5)", expected: "1", hidden: true },
        { call: "countChecks([1, 3, 5, 7, 9, 11, 13], 4)", expected: "3", hidden: true },
        { call: "countChecks([2, 4, 6, 8, 10, 12, 14, 16], 16)", expected: "4", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-1-fix-mid",
    prompt: {
      id: "find(xs, target) seharusnya mengembalikan indeks target di array urut naik, atau -1 jika tidak ada. Untuk sebagian target loop-nya tidak pernah selesai. Cari dan perbaiki bug-nya.",
      en: "find(xs, target) should return the index of target in an ascending array, or -1 if it is missing. For some targets the loop never ends. Find and fix the bug.",
    },
    starter: `function find(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((hi - lo) / 2);
    if (xs[mid] === target) return mid;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    solution: `function find(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (xs[mid] === target) return mid;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    explanation: {
      id: "(hi - lo) / 2 hanyalah setengah panjang rentang, bukan posisi tengahnya. Harus ditambah lo. Selama lo = 0 keduanya sama, jadi bug baru muncul setelah lo bergerak.",
      en: "(hi - lo) / 2 is only half the length of the range, not its middle position. lo has to be added. While lo = 0 the two are the same, so the bug shows only after lo moves.",
    },
    task: {
      type: "code",
      tests: [
        { call: "find([2, 4, 6, 8, 10], 10)", expected: "4" },
        { call: "find([2, 4, 6, 8, 10], 2)", expected: "0" },
        { call: "find([], 1)", expected: "-1", hidden: true },
        { call: "find([2, 4, 6, 8, 10], 8)", expected: "3", hidden: true },
        { call: "find([2, 4, 6, 8, 10], 11)", expected: "-1", hidden: true },
        { call: "find([7], 7)", expected: "0", hidden: true },
      ],
    },
  },
];

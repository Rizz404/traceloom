import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "binary-search-2" };

export const binarySearch2: Question[] = [
  {
    ...base,
    id: "binary-search-2-first-five",
    prompt: {
      id: "xs urut naik dan punya nilai ganda. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "xs is sorted in ascending order and has repeated values. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Saat xs[mid] sama dengan 5, pencarian tidak berhenti. hi digeser ke mid untuk mencari 5 yang lebih kiri. Loop selesai saat lo dan hi sama, yaitu di indeks 1.",
      en: "When xs[mid] equals 5 the search does not stop. hi moves to mid to look for a 5 further left. The loop ends when lo and hi meet, at index 1.",
    },
    task: {
      type: "trace",
      code: `const xs = [2, 5, 5, 5, 9, 11];
const target = 5;
let lo = 0;
let hi = xs.length;
while (lo < hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (xs[mid] < target) {
    lo = mid + 1;
  } else {
    hi = mid;
  }
}
console.log(lo);`,
      checkpoints: [
        { line: 10, visit: 1, variables: ["mid", "lo", "hi"] },
        { line: 10, visit: 2, variables: ["mid", "lo", "hi"] },
        { line: 8, visit: 1, variables: ["mid", "lo", "hi"] },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-2-insert-where",
    prompt: {
      id: "Posisi sisip adalah indeks pertama yang nilainya lebih besar atau sama dengan target, atau panjang array jika tidak ada. Array: [10, 20, 30, 40], urut naik.",
      en: "The insert position is the first index whose value is greater than or equal to target, or the array length if there is none. Array: [10, 20, 30, 40], ascending.",
    },
    choices: [
      {
        prompt: { id: "Posisi sisip untuk 25", en: "Insert position for 25" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "-1", en: "-1" },
        ],
      },
      {
        prompt: { id: "Posisi sisip untuk 50", en: "Insert position for 50" },
        options: [
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "-1", en: "-1" },
        ],
      },
    ],
    explanation: {
      id: "25 disisipkan sebelum 30, yang ada di indeks 2. 50 lebih besar dari semua nilai, jadi posisinya 4, satu setelah indeks terakhir. Karena itu hi dimulai dari panjang array, bukan panjang dikurangi 1.",
      en: "25 goes before 30, which is at index 2. 50 is larger than every value, so its position is 4, one past the last index. That is why hi starts at the length, not at the length minus 1.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "binary-search-2-insert-position",
    prompt: {
      id: "xs urut naik dan boleh punya nilai ganda. Tulis insertPosition(xs, target) yang mengembalikan indeks pertama i dengan xs[i] >= target, atau xs.length jika tidak ada. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
      en: "xs is sorted in ascending order and may have repeated values. Write insertPosition(xs, target), which returns the first index i with xs[i] >= target, or xs.length if there is none. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
    },
    starter: `function insertPosition(xs: number[], target: number): number {

}`,
    solution: `function insertPosition(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
    explanation: {
      id: "Semua indeks sebelum lo berisi nilai yang lebih kecil dari target, dan semua indeks mulai dari hi tidak lebih kecil. Saat keduanya bertemu, itulah batasnya. Jangan langsung return saat menemukan nilai yang sama, karena mungkin ada yang lebih kiri.",
      en: "Every index before lo holds a value smaller than target, and every index from hi on does not. Where they meet is the boundary. Do not return as soon as you see an equal value, because there may be one further left.",
    },
    task: {
      type: "code",
      tests: [
        { call: "insertPosition([1, 4, 4, 9], 4)", expected: "1" },
        { call: "insertPosition([1, 4, 4, 9], 5)", expected: "3" },
        { call: "insertPosition([], 2)", expected: "0", hidden: true },
        { call: "insertPosition([3], 8)", expected: "1", hidden: true },
        { call: "insertPosition([-5, -1], -9)", expected: "0", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(i * 2); let total = 0; for (let q = 0; q < 600; q++) total += insertPosition(xs, 19999 - q * 2); return total; })()",
          expected: "5820300",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-2-upper",
    prompt: {
      id: "xs urut naik. Perhatikan tanda <= pada perbandingan. Tulis semua output program, satu baris per console.log().",
      en: "xs is sorted in ascending order. Note the <= in the comparison. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Dengan <=, nilai yang sama dengan target juga dilewati. Hasilnya indeks pertama yang nilainya lebih besar dari target. Untuk 3 itu 4, untuk 0 itu 0, dan untuk 7 itu panjang array, yaitu 5.",
      en: "With <=, values equal to target are skipped too. The result is the first index whose value is greater than target. For 3 that is 4, for 0 it is 0, and for 7 it is the array length, 5.",
    },
    task: {
      type: "output",
      code: `function after(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] <= target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const xs = [1, 3, 3, 3, 7];
console.log(after(xs, 3));
console.log(after(xs, 0));
console.log(after(xs, 7));`,
    },
  },
  {
    ...base,
    id: "binary-search-2-stuck",
    prompt: {
      id: "xs adalah [1, 4, 6], target 6, dan mid dibulatkan ke bawah. Apa yang terjadi saat first(xs, 6) dipanggil?",
      en: "xs is [1, 4, 6], target is 6, and mid is rounded down. What happens when first(xs, 6) is called?",
    },
    code: `function first(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] < target) lo = mid;
    else hi = mid;
  }
  return lo;
}`,
    choices: [
      {
        prompt: { id: "Perilaku function", en: "Function behavior" },
        options: [
          { id: "Mengembalikan 2", en: "It returns 2" },
          { id: "Mengembalikan 3", en: "It returns 3" },
          { id: "Loop tidak pernah selesai", en: "The loop never ends" },
        ],
      },
    ],
    explanation: {
      id: "Setelah dua putaran, lo = 1 dan hi = 2, sehingga mid = 1. Karena 4 < 6, lo diisi 1 lagi dan tidak ada yang berubah. Gunakan lo = mid + 1, karena mid sudah pasti bukan jawabannya.",
      en: "After two turns lo = 1 and hi = 2, so mid = 1. Because 4 < 6, lo is set to 1 again and nothing changes. Use lo = mid + 1, since mid is surely not the answer.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "binary-search-2-count-equal",
    prompt: {
      id: "xs urut naik dan boleh punya banyak nilai ganda. Tulis countEqual(xs, target) yang mengembalikan berapa kali target muncul (0 jika tidak ada). Waktunya harus O(log n): test besar punya ribuan nilai sama, jadi menghitung satu per satu terlalu lambat.",
      en: "xs is sorted in ascending order and may have many repeated values. Write countEqual(xs, target), which returns how many times target appears (0 if never). It must run in O(log n) time: a large test has thousands of equal values, so counting one by one is too slow.",
    },
    starter: `function countEqual(xs: number[], target: number): number {

}`,
    solution: `function countEqual(xs: number[], target: number): number {
  function boundary(skipEqual: boolean): number {
    let lo = 0;
    let hi = xs.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (xs[mid] < target || (skipEqual && xs[mid] === target)) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
  return boundary(true) - boundary(false);
}`,
    explanation: {
      id: "Cari dua batas: indeks pertama yang >= target dan indeks pertama yang > target. Selisihnya adalah jumlah kemunculan, dan menjadi 0 kalau target tidak ada. Menemukan satu target lalu menyebar ke kiri dan kanan bisa memakan n langkah.",
      en: "Find two boundaries: the first index >= target and the first index > target. Their difference is the number of appearances, and it is 0 when target is missing. Finding one target and then spreading left and right can take n steps.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countEqual([1, 2, 2, 2, 5], 2)", expected: "3" },
        { call: "countEqual([1, 2, 5], 3)", expected: "0" },
        { call: "countEqual([], 1)", expected: "0", hidden: true },
        { call: "countEqual([4, 4, 4], 4)", expected: "3", hidden: true },
        { call: "countEqual([-3, -3, 0], -3)", expected: "2", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(i < 5000 ? 1 : 3); let total = 0; for (let q = 0; q < 600; q++) total += countEqual(xs, q % 2 === 0 ? 1 : 3); return total; })()",
          expected: "3000000",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-2-exists",
    prompt: {
      id: "check() mencetak posisi sisip dan apakah target benar-benar ada. Tulis semua output program, satu baris per console.log().",
      en: "check() prints the insert position and whether the target is really there. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [4, 3, 4, 2],
      (int) => [int(2, 9), int(2, 5), int(2, 5), int(1, 3)],
      ([a, up, more, past]) => {
        const b = a + up;
        const c = b + more;
        return {
          explanation: {
            id: `${b} ada, mulai di indeks 1. ${b + 1} tidak ada, dan posisi sisipnya 3, tempat ${c} berada. ${c + past} lebih besar dari semua nilai, jadi posisinya 4. Karena i < xs.length diperiksa dulu, xs[4] tidak pernah dibaca.`,
            en: `${b} is there, starting at index 1. ${b + 1} is missing, and its insert position is 3, where ${c} sits. ${c + past} is larger than every value, so its position is 4. Because i < xs.length is checked first, xs[4] is never read.`,
          },
          task: {
            type: "output",
            code: `const xs = [${a}, ${b}, ${b}, ${c}];
function check(target: number): void {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  console.log(lo, lo < xs.length && xs[lo] === target);
}
check(${b});
check(${b + 1});
check(${c + past});`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "binary-search-2-grow",
    prompt: {
      id: "Setiap nilai disisipkan di posisi sisipnya. splice(lo, 0, v) menyisipkan v di indeks lo. Tulis semua output program, satu baris per console.log().",
      en: "Every value is inserted at its insert position. splice(lo, 0, v) inserts v at index lo. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [6, 2, 8, 4],
      (int) => [int(4, 9), int(1, 3), int(1, 9), int(1, 9)],
      (picked) => {
        const values = picked.map((p, i) => p * 4 + i);
        const places = values.map((v, i) => values.slice(0, i).filter((w) => w < v).length);
        return {
          explanation: {
            id: `Posisi sisip sama dengan banyaknya nilai yang sudah ada dan lebih kecil. Untuk ${values.join(", ")} posisinya ${places.join(", ")}. List selalu tetap urut, jadi binary search boleh dipakai lagi pada nilai berikutnya.`,
            en: `The insert position equals how many values already there are smaller. For ${values.join(", ")} the positions are ${places.join(", ")}. The list always stays sorted, so binary search works again for the next value.`,
          },
          task: {
            type: "output",
            code: `const xs: number[] = [];
for (const v of [${values.join(", ")}]) {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] < v) lo = mid + 1;
    else hi = mid;
  }
  xs.splice(lo, 0, v);
  console.log(lo);
}
console.log(xs.join(","));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "binary-search-2-below",
    prompt: {
      id: "below() mencari nilai terbesar yang lebih kecil dari target. Tulis semua output program, satu baris per console.log().",
      en: "below() looks for the largest value smaller than target. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [5, 3, 4, 2, 5],
      (int) => [int(3, 9), int(2, 6), int(2, 6), int(2, 6), int(2, 6)],
      ([start, a, b, c, d]) => {
        const xs = [a, b, c, d].reduce((list, gap) => [...list, list[list.length - 1] + gap], [start]);
        return {
          explanation: {
            id: `lo berhenti di indeks pertama yang >= target, jadi jawabannya satu di kirinya. Untuk ${xs[2]} hasilnya ${xs[1]}, bukan ${xs[2]}, karena harus lebih kecil. Untuk ${xs[3] + 1} hasilnya ${xs[3]}. Untuk ${xs[0]} tidak ada yang lebih kecil, jadi -1.`,
            en: `lo stops at the first index >= target, so the answer is one to its left. For ${xs[2]} the result is ${xs[1]}, not ${xs[2]}, because it must be smaller. For ${xs[3] + 1} it is ${xs[3]}. For ${xs[0]} nothing is smaller, so -1.`,
          },
          task: {
            type: "output",
            code: `const xs = [${xs.join(", ")}];
function below(target: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  if (lo === 0) return -1;
  return xs[lo - 1];
}
console.log(below(${xs[2]}));
console.log(below(${xs[3] + 1}));
console.log(below(${xs[0]}));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "binary-search-2-falling",
    prompt: {
      id: "xs urut TURUN. Program mencari indeks pertama yang nilainya <= target. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "xs is sorted in DESCENDING order. The program looks for the first index whose value is <= target. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [3, 4, 2, 5, 3, 4, 2, 2, 0],
      (int) => [int(1, 9), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(0, 3), int(0, 1)],
      ([low, a, b, c, d, e, f, pick, extra]) => {
        const xs = [a, b, c, d, e, f].reduce((list, gap) => [list[0] + gap, ...list], [low]);
        const at = [1, 2, 4, 5][pick];
        const target = xs[at] + extra;
        return {
          explanation: {
            id: `Di urutan turun, nilai yang terlalu besar ada di kiri, jadi xs[mid] > target membuat lo = mid + 1. Kalau tidak, mid mungkin jawabannya, jadi hi = mid. Untuk target ${target} keduanya bertemu di indeks ${at}, yang berisi ${xs[at]}.`,
            en: `In descending order the values that are too large are on the left, so xs[mid] > target gives lo = mid + 1. Otherwise mid may be the answer, so hi = mid. For target ${target} the two meet at index ${at}, which holds ${xs[at]}.`,
          },
          task: {
            type: "trace",
            code: `const xs = [${xs.join(", ")}];
const target = ${target};
let lo = 0;
let hi = xs.length;
while (lo < hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (xs[mid] > target) lo = mid + 1;
  else hi = mid;
}
console.log(lo);`,
            checkpoints: [
              { line: 6, visit: 2, variables: ["mid", "lo", "hi"] },
              { line: 6, visit: 3, variables: ["mid", "lo", "hi"] },
              { line: 10, visit: 1, variables: ["lo"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "binary-search-2-first-bad",
    prompt: {
      id: "Versi 1 sampai n. Mulai dari firstBad, semua versi rusak. Program mencari versi rusak pertama tanpa array. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Versions 1 to n. From firstBad on, every version is broken. The program finds the first broken version without an array. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [16, 11],
      (int) => {
        const n = int(12, 20);
        return [n, int(2, n)];
      },
      ([n, firstBad]) => ({
        explanation: {
          id: `Kondisinya mid >= firstBad: false untuk versi bagus, true mulai dari versi ${firstBad}. Kalau true, mid masih mungkin jawabannya, jadi hi = mid. Kalau false, lo = mid + 1. Keduanya bertemu di ${firstBad}.`,
          en: `The condition is mid >= firstBad: false for good versions, true from version ${firstBad} on. When it is true, mid may still be the answer, so hi = mid. When false, lo = mid + 1. The two meet at ${firstBad}.`,
        },
        task: {
          type: "trace",
          code: `const n = ${n};
const firstBad = ${firstBad};
let lo = 1;
let hi = n;
while (lo < hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (mid >= firstBad) {
    hi = mid;
  } else {
    lo = mid + 1;
  }
}
console.log(lo);`,
          checkpoints: [
            { line: 6, visit: 1, variables: ["mid", "lo", "hi"] },
            { line: 6, visit: 2, variables: ["mid", "lo", "hi"] },
            { line: 13, visit: 1, variables: ["lo"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "binary-search-2-last-index",
    prompt: {
      id: "xs = [2, 6, 6, 6, 9]. lowerBound(xs, t) memberi indeks pertama yang >= t, dan after(xs, t) indeks pertama yang > t.",
      en: "xs = [2, 6, 6, 6, 9]. lowerBound(xs, t) gives the first index >= t, and after(xs, t) the first index > t.",
    },
    choices: [
      {
        prompt: { id: "Indeks terakhir nilai 6", en: "Last index of the value 6" },
        options: [
          { id: "lowerBound(xs, 6) + 1", en: "lowerBound(xs, 6) + 1" },
          { id: "after(xs, 6) - 1", en: "after(xs, 6) - 1" },
          { id: "after(xs, 6)", en: "after(xs, 6)" },
          { id: "lowerBound(xs, 6) - 1", en: "lowerBound(xs, 6) - 1" },
        ],
      },
      {
        prompt: { id: "Nilai after(xs, 5) - 1, padahal 5 tidak ada", en: "The value of after(xs, 5) - 1, although 5 is missing" },
        options: [
          { id: "0", en: "0" },
          { id: "-1", en: "-1" },
          { id: "1", en: "1" },
        ],
      },
    ],
    explanation: {
      id: "after(xs, 6) = 4, satu setelah 6 yang terakhir, jadi dikurangi 1. Untuk 5, after(xs, 5) = 1, sehingga hasilnya 0, indeks milik nilai 2. Karena itu kamu tetap harus memeriksa apakah nilai di indeks itu sama dengan target.",
      en: "after(xs, 6) = 4, one past the last 6, so subtract 1. For 5, after(xs, 5) = 1, so the result is 0, the index of the value 2. That is why you still have to check that the value at that index equals the target.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "binary-search-2-skips",
    prompt: {
      id: "Function ini seharusnya mengembalikan indeks pertama yang >= target. Ia menulis hi = mid - 1. Apa hasil first([1, 4, 7, 9, 12], 7)?",
      en: "This function should return the first index >= target. It writes hi = mid - 1. What is the result of first([1, 4, 7, 9, 12], 7)?",
    },
    code: `function first(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return lo;
}`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "1", en: "1" },
          { id: "Loop tidak pernah selesai", en: "The loop never ends" },
        ],
      },
    ],
    explanation: {
      id: "mid = 2 sudah bernilai 7, tetapi hi = mid - 1 = 1 membuang jawabannya dari rentang. Setelah itu lo menjadi 1 dan loop selesai. Di pola ini mid yang mungkin benar harus dipertahankan dengan hi = mid.",
      en: "mid = 2 already holds 7, but hi = mid - 1 = 1 throws the answer out of the range. Then lo becomes 1 and the loop ends. In this pattern a mid that may be right has to be kept with hi = mid.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "binary-search-2-in-range",
    prompt: {
      id: "xs urut naik dan boleh punya nilai ganda. Tulis countInRange(xs, minValue, maxValue) yang mengembalikan banyaknya elemen dari minValue sampai maxValue, keduanya termasuk. Jika minValue > maxValue, hasilnya 0. Waktunya harus O(log n): test besar memanggilnya berkali-kali.",
      en: "xs is sorted in ascending order and may have repeated values. Write countInRange(xs, minValue, maxValue), which returns how many elements lie from minValue to maxValue, both included. If minValue > maxValue, the result is 0. It must run in O(log n) time: a large test calls it many times.",
    },
    starter: `function countInRange(xs: number[], minValue: number, maxValue: number): number {

}`,
    solution: `function countInRange(xs: number[], minValue: number, maxValue: number): number {
  if (minValue > maxValue) return 0;
  function boundary(target: number, skipEqual: boolean): number {
    let lo = 0;
    let hi = xs.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (xs[mid] < target || (skipEqual && xs[mid] === target)) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
  return boundary(maxValue, true) - boundary(minValue, false);
}`,
    explanation: {
      id: "Batas kiri adalah indeks pertama >= minValue, dan batas kanan indeks pertama > maxValue. Selisihnya adalah jumlah elemen di antaranya. Kedua nilai batas tidak perlu ada di xs.",
      en: "The left boundary is the first index >= minValue, and the right one is the first index > maxValue. Their difference is the number of elements between them. Neither limit value has to be in xs.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countInRange([1, 3, 3, 5, 8], 3, 5)", expected: "3" },
        { call: "countInRange([1, 3, 3, 5, 8], 6, 7)", expected: "0" },
        { call: "countInRange([], 1, 9)", expected: "0", hidden: true },
        { call: "countInRange([1, 4, 9], 9, 1)", expected: "0", hidden: true },
        { call: "countInRange([1, 4, 9], -5, 100)", expected: "3", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(i); let total = 0; for (let q = 0; q < 600; q++) total += countInRange(xs, q, 9999 - q); return total; })()",
          expected: "5640600",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "binary-search-2-stairs",
    prompt: {
      id: "Tangga dengan k anak tangga memakai 1 + 2 + ... + k = k * (k + 1) / 2 balok. Tulis smallestSteps(n) yang mengembalikan k terkecil dengan balok minimal n, untuk 0 ≤ n ≤ 10000. Cari batasnya dengan binary search pada k.",
      en: "Stairs with k steps use 1 + 2 + ... + k = k * (k + 1) / 2 blocks. Write smallestSteps(n), which returns the smallest k that uses at least n blocks, for 0 ≤ n ≤ 10000. Find the boundary with binary search over k.",
    },
    starter: `function smallestSteps(n: number): number {

}`,
    solution: `function smallestSteps(n: number): number {
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if ((mid * (mid + 1)) / 2 < n) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
    explanation: {
      id: "Kondisi balok >= n bernilai false untuk k kecil, lalu true terus. Jadi ada satu batas yang bisa dicari tanpa array. k = n selalu cukup, sehingga hi = n aman.",
      en: "The condition blocks >= n is false for small k and then stays true. So there is one boundary that can be found without an array. k = n is always enough, so hi = n is safe.",
    },
    task: {
      type: "code",
      tests: [
        { call: "smallestSteps(6)", expected: "3" },
        { call: "smallestSteps(7)", expected: "4" },
        { call: "smallestSteps(0)", expected: "0", hidden: true },
        { call: "smallestSteps(1)", expected: "1", hidden: true },
        { call: "smallestSteps(2)", expected: "2", hidden: true },
        { call: "smallestSteps(10000)", expected: "141", hidden: true },
      ],
    },
  },
];

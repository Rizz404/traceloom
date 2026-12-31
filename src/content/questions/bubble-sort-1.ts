import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bubble-sort-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const bubbleSort1: Question[] = [
  {
    ...base,
    id: "bubble-sort-1-one-pass",
    prompt: predict,
    explanation: {
      id: "Loop ini hanya satu pass. Angka 5 terus ditukar ke kanan sampai di ujung, tetapi elemen lain belum tentu terurut: 4 masih di kiri 2. Kesalahan umum adalah mengira satu pass sudah mengurutkan semuanya.",
      en: "This loop is only one pass. The 5 keeps swapping to the right until it reaches the end, but the other elements are not sorted yet: 4 is still left of 2. The common mistake is to think one pass sorts everything.",
    },
    task: {
      type: "output",
      code: `const a = [5, 1, 4, 2];
for (let i = 0; i < a.length - 1; i++) {
  if (a[i] > a[i + 1]) {
    const temp = a[i];
    a[i] = a[i + 1];
    a[i + 1] = temp;
  }
}
console.log(a.join(","));`,
    },
  },
  {
    ...base,
    id: "bubble-sort-1-two-passes",
    prompt: {
      id: "Bubble sort menaik membandingkan pasangan bersebelahan dari kiri ke kanan. Apa isi [4, 3, 2, 1] setelah tepat dua pass penuh?",
      en: "An ascending bubble sort compares neighbor pairs from left to right. What does [4, 3, 2, 1] hold after exactly two full passes?",
    },
    choices: [
      {
        prompt: { id: "Isi array", en: "Array contents" },
        options: [
          { id: "1, 2, 3, 4", en: "1, 2, 3, 4" },
          { id: "2, 1, 3, 4", en: "2, 1, 3, 4" },
          { id: "3, 2, 1, 4", en: "3, 2, 1, 4" },
          { id: "1, 2, 4, 3", en: "1, 2, 4, 3" },
        ],
      },
    ],
    explanation: {
      id: "Pass pertama membawa 4 ke ujung: 3, 2, 1, 4. Pass kedua membawa 3 ke posisi sebelum 4: 2, 1, 3, 4. Setiap pass menjamin satu nilai terbesar lagi berada di tempatnya.",
      en: "The first pass carries 4 to the end: 3, 2, 1, 4. The second pass carries 3 to the place before 4: 2, 1, 3, 4. Each pass guarantees that one more large value is in its final place.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "bubble-sort-1-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "Pass pertama melakukan dua swap, lalu end berkurang. Pass kedua tidak menukar apa pun, sehingga swapped tetap false dan loop berhenti. swapped diatur ulang menjadi false di awal setiap pass.",
      en: "The first pass makes two swaps, then end goes down. The second pass swaps nothing, so swapped stays false and the loop stops. swapped is reset to false at the start of every pass.",
    },
    task: {
      type: "trace",
      code: `const a = [3, 1, 2];
let end = a.length - 1;
let swapped = true;
while (swapped) {
  swapped = false;
  for (let i = 0; i < end; i++) {
    if (a[i] > a[i + 1]) {
      const temp = a[i];
      a[i] = a[i + 1];
      a[i + 1] = temp;
      swapped = true;
    }
  }
  end--;
}`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["i", "a"] },
        { line: 11, visit: 2, variables: ["i", "a"] },
        { line: 14, visit: 2, variables: ["end", "swapped"] },
      ],
    },
  },
  {
    ...base,
    id: "bubble-sort-1-sorted-cost",
    prompt: {
      id: "Input work(n) sudah terurut menaik. Hitung hanya pemanggilan console.log(), yaitu satu per perbandingan. Berapa jumlahnya untuk n = 8, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
      en: "The input in work(n) is already sorted in ascending order. Count only the console.log() calls, one per comparison. How many are there for n = 8, what is the formula for n ≥ 1, and how does it grow?",
    },
    explanation: {
      id: "Pass pertama membuat n - 1 perbandingan dan tidak menukar apa pun. swapped tetap false, jadi tidak ada pass kedua. Karena early exit, input terurut hanya butuh waktu linear, bukan kuadratik.",
      en: "The first pass makes n - 1 comparisons and swaps nothing. swapped stays false, so there is no second pass. Thanks to the early exit, sorted input takes linear time, not quadratic.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let i = 0; i < n; i++) a.push(i);
  let end = a.length - 1;
  let swapped = true;
  while (swapped) {
    swapped = false;
    for (let i = 0; i < end; i++) {
      console.log("compare", i);
      if (a[i] > a[i + 1]) {
        const temp = a[i];
        a[i] = a[i + 1];
        a[i + 1] = temp;
        swapped = true;
      }
    }
    end--;
  }
}`,
      call: "work(n)",
      n: 8,
      formula: "n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "bubble-sort-1-swap-count",
    prompt: predict,
    explanation: {
      id: "Pass 1 menukar (4, 1) dan (4, 3), pass 2 menukar (2, 1). Array sudah terurut setelah pass 2, tetapi loop baru tahu setelah pass 3 tidak menukar apa pun. Pass terakhir itu sering terlupa.",
      en: "Pass 1 swaps (4, 1) and (4, 3), pass 2 swaps (2, 1). The array is sorted after pass 2, but the loop only knows after pass 3 swaps nothing. That last pass is often forgotten.",
    },
    task: {
      type: "output",
      code: `const a = [2, 4, 1, 3];
let pass = 0;
let swaps = 1;
while (swaps > 0) {
  swaps = 0;
  pass++;
  for (let i = 0; i < a.length - 1; i++) {
    if (a[i] > a[i + 1]) {
      const temp = a[i];
      a[i] = a[i + 1];
      a[i + 1] = temp;
      swaps++;
    }
  }
  console.log(pass, swaps);
}`,
    },
  },
  {
    ...base,
    id: "bubble-sort-1-pass",
    prompt: {
      id: "Tulis bubblePass(values) yang menjalankan satu pass bubble sort menaik, dari kiri ke kanan, langsung pada array itu. Tukar pasangan bersebelahan hanya jika yang kiri lebih besar. Kembalikan banyaknya swap. Untuk array kosong atau satu elemen, kembalikan 0.",
      en: "Write bubblePass(values), which runs one pass of an ascending bubble sort, from left to right, on the array itself. Swap a neighbor pair only if the left one is larger. Return the number of swaps. For an empty array or a single element, return 0.",
    },
    starter: `function bubblePass(values: number[]): number {

}`,
    solution: `function bubblePass(values: number[]): number {
  let swaps = 0;
  for (let i = 0; i < values.length - 1; i++) {
    if (values[i] > values[i + 1]) {
      const temp = values[i];
      values[i] = values[i + 1];
      values[i + 1] = temp;
      swaps++;
    }
  }
  return swaps;
}`,
    explanation: {
      id: "Batasnya i < values.length - 1 karena setiap langkah membaca values[i + 1]. Simpan salah satu nilai di variabel sementara sebelum menimpa. Nilai yang sama tidak perlu ditukar.",
      en: "The limit is i < values.length - 1 because every step reads values[i + 1]. Keep one value in a temporary variable before you overwrite it. Equal values do not need a swap.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [bubblePass(a), a])([3, 1, 2])", expected: "[2, [1, 2, 3]]" },
        { call: "((a) => [bubblePass(a), a])([1, 2, 3])", expected: "[0, [1, 2, 3]]" },
        { call: "((a) => [bubblePass(a), a])([])", expected: "[0, []]", hidden: true },
        { call: "((a) => [bubblePass(a), a])([7])", expected: "[0, [7]]", hidden: true },
        { call: "((a) => [bubblePass(a), a])([2, 2, 1])", expected: "[1, [2, 1, 2]]", hidden: true },
        { call: "((a) => [bubblePass(a), a])([-1, -3, -2])", expected: "[2, [-3, -2, -1]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bubble-sort-1-pairs",
    prompt: {
      id: "Program mencetak setiap pasangan tepat sebelum membandingkannya. Tulis semua output program, satu baris per console.log().",
      en: "The program prints every pair right before comparing it. Write everything it prints, one line per console.log().",
    },
    ...varying(
      [2, 3, 1, 4],
      (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
      ([w, gap1, gap2, gap3]) => {
        const x = w + gap1;
        const y = x + gap2;
        const z = y + gap3;
        return {
          explanation: {
            id: `Pasangan diambil dari isi array saat itu, bukan isi awal. Setelah ${z} ditukar, ia ikut dibandingkan lagi di langkah berikutnya. Pass pertama punya 3 pasangan, lalu 2, lalu 1, karena end mengecil.`,
            en: `Each pair comes from the array as it is at that moment, not as it started. After ${z} is swapped it is compared again in the next step. The first pass has 3 pairs, then 2, then 1, because end shrinks.`,
          },
          task: {
            type: "output",
            code: `const a = [${x}, ${z}, ${w}, ${y}];
for (let end = a.length - 1; end > 0; end--) {
  for (let i = 0; i < end; i++) {
    console.log(a[i], a[i + 1]);
    if (a[i] > a[i + 1]) {
      const temp = a[i];
      a[i] = a[i + 1];
      a[i + 1] = temp;
    }
  }
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "bubble-sort-1-equal-swaps",
    prompt: {
      id: "Perhatikan bahwa pass ini memakai >=. Tulis semua output program, satu baris per console.log().",
      en: "Note that this pass uses >=. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [2, 3, 4],
      (int) => [int(1, 9), int(1, 5), int(1, 5)],
      ([small, gap1, gap2]) => {
        const middle = small + gap1;
        const large = middle + gap2;
        return {
          explanation: {
            id: `Dengan >=, dua angka ${middle} yang sama juga ditukar. Isinya tidak berubah, tetapi swaps bertambah. Lalu ${middle} ditukar dengan ${small}, jadi totalnya 2. Dengan > hanya ada 1 swap.`,
            en: `With >=, the two equal ${middle} values are swapped too. The contents do not change, but swaps goes up. Then ${middle} swaps with ${small}, so the total is 2. With > there is only 1 swap.`,
          },
          task: {
            type: "output",
            code: `const a = [${middle}, ${middle}, ${small}, ${large}];
let swaps = 0;
for (let i = 0; i < a.length - 1; i++) {
  if (a[i] >= a[i + 1]) {
    const temp = a[i];
    a[i] = a[i + 1];
    a[i + 1] = temp;
    swaps++;
  }
}
console.log(swaps);
console.log(a.join(","));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "bubble-sort-1-descending",
    prompt: {
      id: "Perhatikan tanda < pada perbandingan. Tulis semua output program, satu baris per console.log().",
      en: "Note the < in the comparison. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [2, 3, 1, 2],
      (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
      ([w, gap1, gap2, gap3]) => {
        const x = w + gap1;
        const y = x + gap2;
        const z = y + gap3;
        return {
          explanation: {
            id: `Dengan <, pasangan ditukar kalau yang kiri lebih kecil, jadi urutannya menurun. Yang terbawa ke ujung kanan sekarang nilai terkecil: ${w} di pass pertama, lalu ${x} di pass kedua.`,
            en: `With <, a pair is swapped when the left one is smaller, so the order is descending. The value carried to the right end is now the smallest: ${w} in the first pass, then ${x} in the second.`,
          },
          task: {
            type: "output",
            code: `const a = [${x}, ${w}, ${z}, ${y}];
for (let pass = 0; pass < 2; pass++) {
  for (let i = 0; i < a.length - 1; i++) {
    if (a[i] < a[i + 1]) {
      const temp = a[i];
      a[i] = a[i + 1];
      a[i + 1] = temp;
    }
  }
  console.log(a.join(","));
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "bubble-sort-1-names",
    prompt: {
      id: "Nama ikut ditukar bersama nilainya. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [\"x\", \"y\"].",
      en: "Each name is swapped together with its score. Fill in the variables right after the given line has run. Write an array like [\"x\", \"y\"].",
    },
    ...varying(
      [3, 4],
      (int) => [int(1, 9), int(1, 5)],
      ([small, gap]) => {
        const big = small + gap;
        return {
          explanation: {
            id: `Ani dan Budi sama-sama ${big}. Perbandingan > tidak menukar nilai yang sama, jadi Ani tetap di depan Budi. Hanya Citra (${small}) yang melewati mereka satu per satu. Hasil akhirnya Citra, Ani, Budi.`,
            en: `Ani and Budi both have ${big}. The > comparison does not swap equal values, so Ani stays before Budi. Only Citra (${small}) passes them one by one. The final order is Citra, Ani, Budi.`,
          },
          task: {
            type: "trace",
            code: `const scores = [${big}, ${big}, ${small}];
const names = ["Ani", "Budi", "Citra"];
for (let end = scores.length - 1; end > 0; end--) {
  for (let i = 0; i < end; i++) {
    if (scores[i] > scores[i + 1]) {
      const score = scores[i];
      scores[i] = scores[i + 1];
      scores[i + 1] = score;
      const name = names[i];
      names[i] = names[i + 1];
      names[i + 1] = name;
    }
  }
}`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["scores", "names"] },
              { line: 11, visit: 2, variables: ["scores", "names"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "bubble-sort-1-mid-swap",
    prompt: {
      id: "Perhatikan isi array di tengah-tengah sebuah swap. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Look at the array in the middle of a swap. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [2, 3, 4],
      (int) => [int(1, 9), int(1, 5), int(1, 5)],
      ([small, gap1, gap2]) => {
        const middle = small + gap1;
        const large = middle + gap2;
        return {
          explanation: {
            id: `Setelah a[i] = a[i + 1], nilai yang sama muncul dua kali dan ${large} hanya ada di temp. Baris berikutnya mengembalikannya ke array. Tanpa temp, ${large} akan hilang.`,
            en: `After a[i] = a[i + 1], the same value appears twice and ${large} lives only in temp. The next line puts it back into the array. Without temp, ${large} would be lost.`,
          },
          task: {
            type: "trace",
            code: `const a = [${large}, ${small}, ${middle}];
for (let i = 0; i < a.length - 1; i++) {
  if (a[i] > a[i + 1]) {
    const temp = a[i];
    a[i] = a[i + 1];
    a[i + 1] = temp;
  }
}`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["a", "temp"] },
              { line: 5, visit: 2, variables: ["a", "temp"] },
              { line: 6, visit: 2, variables: ["a"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "bubble-sort-1-most-passes",
    prompt: {
      id: "Bubble sort menaik berjalan dari kiri ke kanan. Array mana yang butuh paling banyak pass yang berisi swap?",
      en: "An ascending bubble sort runs from left to right. Which array needs the most passes that contain a swap?",
    },
    choices: [
      {
        prompt: { id: "Array", en: "Array" },
        options: [
          { id: "[4, 1, 2, 3]", en: "[4, 1, 2, 3]" },
          { id: "[2, 1, 4, 3]", en: "[2, 1, 4, 3]" },
          { id: "[2, 3, 4, 1]", en: "[2, 3, 4, 1]" },
          { id: "[1, 3, 2, 4]", en: "[1, 3, 2, 4]" },
        ],
      },
    ],
    explanation: {
      id: "Nilai besar bisa berjalan jauh ke kanan dalam satu pass, jadi [4, 1, 2, 3] selesai dalam satu pass. Nilai kecil hanya maju satu langkah ke kiri per pass, sehingga 1 di ujung kanan [2, 3, 4, 1] butuh 3 pass.",
      en: "A large value can travel far to the right in one pass, so [4, 1, 2, 3] is done in one pass. A small value moves only one step left per pass, so the 1 at the right end of [2, 3, 4, 1] needs 3 passes.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "bubble-sort-1-total-swaps",
    prompt: {
      id: "Berapa total swap yang dilakukan bubble sort menaik sampai array terurut?",
      en: "How many swaps does an ascending bubble sort make in total until the array is sorted?",
    },
    choices: [
      {
        prompt: { id: "Untuk [3, 4, 1, 2]", en: "For [3, 4, 1, 2]" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "6", en: "6" },
        ],
      },
      {
        prompt: { id: "Untuk [5, 4, 3, 2, 1]", en: "For [5, 4, 3, 2, 1]" },
        options: [
          { id: "10", en: "10" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "20", en: "20" },
        ],
      },
    ],
    explanation: {
      id: "Setiap swap membetulkan tepat satu pasangan yang urutannya salah. [3, 4, 1, 2] punya 4 pasangan seperti itu. Pada array terbalik berisi 5 nilai, semua 10 pasangan salah urut.",
      en: "Every swap fixes exactly one pair that is in the wrong order. [3, 4, 1, 2] has 4 such pairs. In a reversed array of 5 values, all 10 pairs are in the wrong order.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "bubble-sort-1-count-passes",
    prompt: {
      id: "Tulis sortCountingPasses(values) yang mengurutkan array itu menaik dengan bubble sort, langsung di tempat. Ulangi pass sampai satu pass tidak menukar apa pun, lalu kembalikan banyaknya pass, termasuk pass terakhir itu. Array kosong atau satu elemen menghasilkan 1.",
      en: "Write sortCountingPasses(values), which sorts the array in ascending order with bubble sort, in place. Repeat passes until one pass swaps nothing, then return the number of passes, including that last one. An empty array or a single element gives 1.",
    },
    starter: `function sortCountingPasses(values: number[]): number {

}`,
    solution: `function sortCountingPasses(values: number[]): number {
  let passes = 0;
  let swapped = true;
  while (swapped) {
    swapped = false;
    passes++;
    for (let i = 0; i < values.length - 1; i++) {
      if (values[i] > values[i + 1]) {
        const temp = values[i];
        values[i] = values[i + 1];
        values[i + 1] = temp;
        swapped = true;
      }
    }
  }
  return passes;
}`,
    explanation: {
      id: "Atur swapped ke false dan tambah penghitung di awal setiap pass. Dengan begitu pass terakhir yang hanya memeriksa ikut terhitung.",
      en: "Set swapped to false and add to the counter at the start of every pass. That way the last pass, which only checks, is counted too.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [sortCountingPasses(a), a])([3, 1, 2])", expected: "[2, [1, 2, 3]]" },
        { call: "((a) => [sortCountingPasses(a), a])([1, 2, 3])", expected: "[1, [1, 2, 3]]" },
        { call: "((a) => [sortCountingPasses(a), a])([])", expected: "[1, []]", hidden: true },
        { call: "((a) => [sortCountingPasses(a), a])([3, 2, 1])", expected: "[3, [1, 2, 3]]", hidden: true },
        { call: "((a) => [sortCountingPasses(a), a])([2, 3, 4, 1])", expected: "[4, [1, 2, 3, 4]]", hidden: true },
        { call: "((a) => [sortCountingPasses(a), a])([2, 2])", expected: "[1, [2, 2]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bubble-sort-1-fix-flag",
    prompt: {
      id: "bubbleSort(values) seharusnya mengembalikan array yang terurut menaik, tetapi untuk sebagian input hasilnya belum urut. Cari dan perbaiki bug-nya.",
      en: "bubbleSort(values) should return the array sorted in ascending order, but for some inputs the result is not sorted. Find and fix the bug.",
    },
    starter: `function bubbleSort(values: number[]): number[] {
  let swapped = true;
  while (swapped) {
    swapped = false;
    for (let i = 0; i < values.length - 1; i++) {
      if (values[i] > values[i + 1]) {
        const temp = values[i];
        values[i] = values[i + 1];
        values[i + 1] = temp;
        swapped = true;
      } else {
        swapped = false;
      }
    }
  }
  return values;
}`,
    solution: `function bubbleSort(values: number[]): number[] {
  let swapped = true;
  while (swapped) {
    swapped = false;
    for (let i = 0; i < values.length - 1; i++) {
      if (values[i] > values[i + 1]) {
        const temp = values[i];
        values[i] = values[i + 1];
        values[i + 1] = temp;
        swapped = true;
      }
    }
  }
  return values;
}`,
    explanation: {
      id: "Cabang else menghapus catatan swap yang terjadi lebih awal di pass yang sama. swapped hanya boleh diatur ke false sekali, di awal pass.",
      en: "The else branch erases the record of an earlier swap in the same pass. swapped may be set to false only once, at the start of the pass.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bubbleSort([3, 2, 1, 4])", expected: "[1, 2, 3, 4]" },
        { call: "bubbleSort([5, 1, 2])", expected: "[1, 2, 5]" },
        { call: "bubbleSort([])", expected: "[]", hidden: true },
        { call: "bubbleSort([4, 3, 2, 1, 5])", expected: "[1, 2, 3, 4, 5]", hidden: true },
        { call: "bubbleSort([2, 2, 1, 3])", expected: "[1, 2, 2, 3]", hidden: true },
        { call: "bubbleSort([6])", expected: "[6]", hidden: true },
      ],
    },
  },
];

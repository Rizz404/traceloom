import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "selection-sort-1" };

export const selectionSort1: Question[] = [
  {
    ...base,
    id: "selection-sort-1-min-index",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Setiap putaran mencetak i dan index nilai terkecil di bagian yang belum terurut, lalu menukarnya. Pada putaran terakhir, nilai terkecil sudah ada di index 2. Ingat bahwa array berubah setelah setiap swap, jadi cari minimum di array yang baru.",
      en: "Each round prints i and the index of the smallest value in the unsorted part, then swaps it. In the last round, the smallest value is already at index 2. Remember that the array changes after every swap, so search the new array.",
    },
    task: {
      type: "output",
      code: `const a = [29, 10, 14, 37];
for (let i = 0; i < a.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < a.length; j++) {
    if (a[j] < a[min]) min = j;
  }
  console.log(i, min);
  const temp = a[i];
  a[i] = a[min];
  a[min] = temp;
}
console.log(a.join(","));`,
    },
  },
  {
    ...base,
    id: "selection-sort-1-two-rounds",
    prompt: {
      id: "Selection sort menaik menukar nilai terkecil yang belum terurut dengan elemen pertama bagian itu. Apa isi [5, 3, 4, 1, 2] setelah tepat dua putaran?",
      en: "An ascending selection sort swaps the smallest unsorted value with the first element of that part. What does [5, 3, 4, 1, 2] hold after exactly two rounds?",
    },
    choices: [
      {
        prompt: { id: "Isi array", en: "Array contents" },
        options: [
          { id: "1, 2, 3, 4, 5", en: "1, 2, 3, 4, 5" },
          { id: "3, 4, 1, 2, 5", en: "3, 4, 1, 2, 5" },
          { id: "1, 2, 4, 5, 3", en: "1, 2, 4, 5, 3" },
          { id: "1, 2, 5, 3, 4", en: "1, 2, 5, 3, 4" },
        ],
      },
    ],
    explanation: {
      id: "Putaran pertama menukar 5 dan 1: 1, 3, 4, 5, 2. Putaran kedua menukar 3 dan 2: 1, 2, 4, 5, 3. Selection sort menukar, bukan menggeser elemen lain.",
      en: "The first round swaps 5 and 1: 1, 3, 4, 5, 2. The second round swaps 3 and 2: 1, 2, 4, 5, 3. Selection sort swaps, it does not shift the other elements.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "selection-sort-1-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "min menyimpan index, bukan nilai. Ia pindah ke 1 saat menemukan 4, lalu ke 3 saat menemukan 2. Array baru berubah setelah pencarian selesai.",
      en: "min stores an index, not a value. It moves to 1 when 4 is found, then to 3 when 2 is found. The array changes only after the search is over.",
    },
    task: {
      type: "trace",
      code: `const a = [7, 4, 9, 2];
let min = 0;
for (let j = 1; j < a.length; j++) {
  if (a[j] < a[min]) {
    min = j;
  }
}
const temp = a[0];
a[0] = a[min];
a[min] = temp;`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["j", "min"] },
        { line: 5, visit: 2, variables: ["j", "min"] },
        { line: 10, visit: 1, variables: ["a"] },
      ],
    },
  },
  {
    ...base,
    id: "selection-sort-1-comparisons",
    prompt: {
      id: "Input work(n) sudah terurut menaik. Hitung hanya pemanggilan console.log(), yaitu satu per perbandingan. Berapa jumlahnya untuk n = 6, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
      en: "The input in work(n) is already sorted in ascending order. Count only the console.log() calls, one per comparison. How many are there for n = 6, what is the formula for n ≥ 1, and how does it grow?",
    },
    explanation: {
      id: "Putaran pertama membuat n - 1 perbandingan, berikutnya n - 2, sampai 1. Jumlahnya n(n - 1) / 2. Selection sort tidak bisa berhenti lebih awal, karena ia harus memeriksa semua sisa elemen untuk yakin mana yang terkecil.",
      en: "The first round makes n - 1 comparisons, the next n - 2, down to 1. The total is n(n - 1) / 2. Selection sort cannot stop early, because it has to check all remaining elements to be sure which is smallest.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let i = 0; i < n; i++) a.push(i);
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      console.log("compare", j);
      if (a[j] < a[min]) min = j;
    }
    const temp = a[i];
    a[i] = a[min];
    a[min] = temp;
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "selection-sort-1-stability",
    prompt: {
      id: "Tiga kartu diurutkan menaik berdasarkan angkanya saja: 2A, 2B, 1C. Selection sort memilih angka terkecil yang pertama ditemukan (memakai <), lalu menukarnya dengan posisi pertama yang belum terurut. Apa urutan akhirnya?",
      en: "Three cards are sorted in ascending order by their number only: 2A, 2B, 1C. Selection sort picks the first smallest number it finds (using <), then swaps it with the first unsorted position. What is the final order?",
    },
    choices: [
      {
        prompt: { id: "Urutan akhir", en: "Final order" },
        options: [
          { id: "1C, 2B, 2A", en: "1C, 2B, 2A" },
          { id: "1C, 2A, 2B", en: "1C, 2A, 2B" },
          { id: "2A, 2B, 1C", en: "2A, 2B, 1C" },
        ],
      },
    ],
    explanation: {
      id: "Putaran pertama menukar 2A dengan 1C, sehingga 2A melompat ke belakang 2B. Putaran kedua tidak menukar, karena 2A tidak lebih kecil dari 2B. Karena itu selection sort versi ini tidak stable.",
      en: "The first round swaps 2A with 1C, so 2A jumps behind 2B. The second round swaps nothing, because 2A is not smaller than 2B. That is why this selection sort is not stable.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "selection-sort-1-step",
    prompt: {
      id: "Tulis selectionStep(values, start), dengan start ≥ 0. Cari nilai terkecil dari index start sampai akhir, lalu tukar dengan values[start] langsung pada array itu. Kembalikan index tempat nilai itu ditemukan sebelum swap. Jika ada beberapa yang sama kecil, pakai yang pertama. Jika start ≥ values.length, kembalikan -1 dan jangan ubah array.",
      en: "Write selectionStep(values, start), with start ≥ 0. Find the smallest value from index start to the end, then swap it with values[start] on the array itself. Return the index where that value was found before the swap. If several are equally small, use the first one. If start ≥ values.length, return -1 and leave the array unchanged.",
    },
    starter: `function selectionStep(values: number[], start: number): number {

}`,
    solution: `function selectionStep(values: number[], start: number): number {
  if (start >= values.length) return -1;
  let min = start;
  for (let j = start + 1; j < values.length; j++) {
    if (values[j] < values[min]) min = j;
  }
  const temp = values[start];
  values[start] = values[min];
  values[min] = temp;
  return min;
}`,
    explanation: {
      id: "Mulai dengan min = start, bukan 0, supaya bagian yang sudah terurut tidak disentuh. Memakai < membuat yang pertama di antara nilai sama tetap terpilih.",
      en: "Start with min = start, not 0, so the sorted part is not touched. Using < keeps the first of equal values selected.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [selectionStep(a, 0), a])([3, 1, 2])", expected: "[1, [1, 3, 2]]" },
        { call: "((a) => [selectionStep(a, 2), a])([1, 2, 9, 8])", expected: "[3, [1, 2, 8, 9]]" },
        { call: "((a) => [selectionStep(a, 0), a])([])", expected: "[-1, []]", hidden: true },
        { call: "((a) => [selectionStep(a, 0), a])([9])", expected: "[0, [9]]", hidden: true },
        { call: "((a) => [selectionStep(a, 1), a])([1, 5, 3, 3])", expected: "[2, [1, 3, 5, 3]]", hidden: true },
        { call: "((a) => [selectionStep(a, 0), a])([0, -4, -4])", expected: "[1, [-4, 0, -4]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "selection-sort-1-equal-min",
    prompt: {
      id: "Dua pencarian hanya berbeda di < dan <=. Tulis semua output program, satu baris per console.log().",
      en: "The two searches differ only in < and <=. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [2, 3, 4],
      (int) => [int(1, 9), int(1, 5), int(1, 5)],
      ([small, gap1, gap2]) => {
        const middle = small + gap1;
        const large = middle + gap2;
        return {
          explanation: {
            id: `Nilai terkecil ${small} ada di index 1 dan 3. Dengan <, yang sama tidak dianggap lebih kecil, jadi yang pertama bertahan. Dengan <=, yang sama menggantikan, jadi hasilnya yang terakhir.`,
            en: `The smallest value ${small} is at index 1 and index 3. With <, an equal value does not count as smaller, so the first one stays. With <=, an equal value takes over, so the result is the last one.`,
          },
          task: {
            type: "output",
            code: `const a = [${middle}, ${small}, ${large}, ${small}];
let first = 0;
let last = 0;
for (let j = 1; j < a.length; j++) {
  if (a[j] < a[first]) first = j;
  if (a[j] <= a[last]) last = j;
}
console.log(first);
console.log(last);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "selection-sort-1-largest",
    prompt: {
      id: "Versi ini memilih nilai TERBESAR dan menaruhnya di ujung kanan. Tulis semua output program, satu baris per console.log().",
      en: "This version picks the LARGEST value and puts it at the right end. Write everything the program prints, one line per console.log().",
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
            id: `Bagian yang final tumbuh dari kanan: ${z} dulu, lalu ${y}, lalu ${x}. end mengecil setiap putaran, dan ${w} otomatis benar di index 0.`,
            en: `The final part grows from the right: first ${z}, then ${y}, then ${x}. end shrinks every round, and ${w} is correct at index 0 by itself.`,
          },
          task: {
            type: "output",
            code: `const a = [${x}, ${z}, ${w}, ${y}];
for (let end = a.length - 1; end > 0; end--) {
  let largest = 0;
  for (let j = 1; j <= end; j++) {
    if (a[j] > a[largest]) largest = j;
  }
  const temp = a[end];
  a[end] = a[largest];
  a[largest] = temp;
  console.log(a.join(","));
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "selection-sort-1-skip",
    prompt: {
      id: "Versi ini hanya menukar kalau perlu. Tulis semua output program, satu baris per console.log().",
      en: "This version swaps only when needed. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [1, 2, 3, 2],
      (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
      ([w, gap1, gap2, gap3]) => {
        const x = w + gap1;
        const y = x + gap2;
        const z = y + gap3;
        return {
          explanation: {
            id: `Di putaran 0, ${w} sudah di tempatnya. Di putaran 1, ${x} ditukar dengan ${z}. Swap itu juga menempatkan ${z} dengan benar, sehingga putaran 2 tidak perlu menukar.`,
            en: `In round 0, ${w} is already in place. In round 1, ${x} swaps with ${z}. That swap also puts ${z} in the right place, so round 2 needs no swap.`,
          },
          task: {
            type: "output",
            code: `const a = [${w}, ${z}, ${y}, ${x}];
for (let i = 0; i < a.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < a.length; j++) {
    if (a[j] < a[min]) min = j;
  }
  if (min === i) {
    console.log(i, "skip");
  } else {
    const temp = a[i];
    a[i] = a[min];
    a[min] = temp;
    console.log(i, "swap");
  }
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "selection-sort-1-reversed-count",
    prompt: {
      id: "Input terbalik, dan comparisons menghitung perbandingan. Isi nilai variabel di akhir setiap putaran, tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "The input is reversed, and comparisons counts the comparisons. Fill in the variables at the end of every round, right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [2, 3, 1, 3],
      (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
      ([w, gap1, gap2, gap3]) => {
        const x = w + gap1;
        const y = x + gap2;
        const z = y + gap3;
        return {
          explanation: {
            id: `Array sudah terurut setelah dua putaran, tetapi putaran ketiga tetap membandingkan sekali lagi. Hitungannya 3, lalu 5, lalu 6. Selection sort tidak tahu sisanya sudah urut.`,
            en: `The array is sorted after two rounds, but the third round still compares once more. The count goes 3, then 5, then 6. Selection sort does not know that the rest is already in order.`,
          },
          task: {
            type: "trace",
            code: `const a = [${z}, ${y}, ${x}, ${w}];
let comparisons = 0;
for (let i = 0; i < a.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < a.length; j++) {
    comparisons++;
    if (a[j] < a[min]) min = j;
  }
  const temp = a[i];
  a[i] = a[min];
  a[min] = temp;
}`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["comparisons", "a"] },
              { line: 11, visit: 2, variables: ["comparisons", "a"] },
              { line: 11, visit: 3, variables: ["comparisons", "a"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "selection-sort-1-swap-inside",
    prompt: {
      id: "Program ini menukar di dalam inner loop, bukan setelah pencarian selesai. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This program swaps inside the inner loop, not after the search is over. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [2, 1, 3, 2],
      (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
      ([w, gap1, gap2, gap3]) => {
        const x = w + gap1;
        const y = x + gap2;
        const z = y + gap3;
        return {
          explanation: {
            id: `Setiap nilai yang lebih kecil langsung ditukar, jadi ada 3 swap. ${w} memang sampai di depan, tetapi sisanya teracak. Selection sort hanya mencatat index, lalu menukar satu kali.`,
            en: `Every smaller value is swapped at once, so there are 3 swaps. ${w} does reach the front, but the rest is shuffled. Selection sort only records the index, then swaps once.`,
          },
          task: {
            type: "trace",
            code: `const a = [${z}, ${y}, ${x}, ${w}];
for (let j = 1; j < a.length; j++) {
  if (a[j] < a[0]) {
    const temp = a[0];
    a[0] = a[j];
    a[j] = temp;
  }
}`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["j", "a"] },
              { line: 6, visit: 2, variables: ["j", "a"] },
              { line: 6, visit: 3, variables: ["j", "a"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "selection-sort-1-after-two",
    prompt: {
      id: "Selection sort menaik sudah menjalankan dua putaran pada array acak yang panjang. Pernyataan mana yang pasti benar?",
      en: "An ascending selection sort has run two rounds on a long random array. Which statement is surely true?",
    },
    choices: [
      {
        prompt: { id: "Pasti benar", en: "Surely true" },
        options: [
          { id: "Dua nilai terbesar ada di ujung kanan", en: "The two largest values are at the right end" },
          { id: "Dua elemen pertama yang lama sekarang terurut di depan", en: "The two elements that were first are now in order at the front" },
          { id: "Dua posisi pertama berisi dua nilai terkecil, dalam urutan menaik", en: "The first two positions hold the two smallest values, in ascending order" },
          { id: "Semua elemen lain masih di posisi aslinya", en: "All other elements are still in their original positions" },
        ],
      },
    ],
    explanation: {
      id: "Setiap putaran memilih yang terkecil dari seluruh sisa, lalu menaruhnya di batas bagian final. Swap bisa memindahkan elemen lain, dan nilai terbesar belum tentu di mana pun.",
      en: "Each round picks the smallest of all that is left and puts it at the border of the final part. A swap can move other elements, and the largest values can be anywhere.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "selection-sort-1-early-exit",
    prompt: {
      id: "Seseorang menambahkan early exit: berhenti kalau satu putaran tidak perlu menukar. Apa isi array [1, 3, 2] setelah program ini?",
      en: "Someone added an early exit: stop when a round needs no swap. What does the array [1, 3, 2] hold after this program?",
    },
    code: `const a = [1, 3, 2];
for (let i = 0; i < a.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < a.length; j++) {
    if (a[j] < a[min]) min = j;
  }
  if (min === i) break;
  const temp = a[i];
  a[i] = a[min];
  a[min] = temp;
}`,
    choices: [
      {
        prompt: { id: "Isi array", en: "Array contents" },
        options: [
          { id: "1, 2, 3", en: "1, 2, 3" },
          { id: "1, 3, 2", en: "1, 3, 2" },
          { id: "3, 2, 1", en: "3, 2, 1" },
        ],
      },
    ],
    explanation: {
      id: "Putaran pertama menemukan 1 sudah di tempatnya, lalu break. Itu hanya membuktikan posisi pertama benar, bukan sisanya. Early exit milik bubble sort tidak berlaku di sini.",
      en: "The first round finds 1 already in place, then breaks. That only proves the first position is right, not the rest. The early exit of bubble sort does not work here.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "selection-sort-1-kth",
    prompt: {
      id: "Tulis kthSmallest(values, k) yang mengembalikan nilai terkecil ke-k (k = 1 berarti paling kecil) dengan menjalankan k putaran selection sort. Array boleh berubah. Jika k < 1 atau k > values.length, kembalikan -1. Semua nilai tidak negatif.",
      en: "Write kthSmallest(values, k), which returns the k-th smallest value (k = 1 means the smallest) by running k rounds of selection sort. The array may change. If k < 1 or k > values.length, return -1. No value is negative.",
    },
    starter: `function kthSmallest(values: number[], k: number): number {

}`,
    solution: `function kthSmallest(values: number[], k: number): number {
  if (k < 1 || k > values.length) return -1;
  for (let i = 0; i < k; i++) {
    let min = i;
    for (let j = i + 1; j < values.length; j++) {
      if (values[j] < values[min]) min = j;
    }
    const temp = values[i];
    values[i] = values[min];
    values[min] = temp;
  }
  return values[k - 1];
}`,
    explanation: {
      id: "Setelah k putaran, k posisi pertama sudah final, jadi jawabannya ada di index k - 1. Tidak perlu mengurutkan sisanya.",
      en: "After k rounds the first k positions are final, so the answer is at index k - 1. The rest does not need sorting.",
    },
    task: {
      type: "code",
      tests: [
        { call: "kthSmallest([7, 2, 9, 4], 1)", expected: "2" },
        { call: "kthSmallest([7, 2, 9, 4], 3)", expected: "7" },
        { call: "kthSmallest([], 1)", expected: "-1", hidden: true },
        { call: "kthSmallest([3, 3, 1], 2)", expected: "3", hidden: true },
        { call: "kthSmallest([4, 8], 3)", expected: "-1", hidden: true },
        { call: "kthSmallest([4, 8], 0)", expected: "-1", hidden: true },
        { call: "kthSmallest([6, 5], 2)", expected: "6", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "selection-sort-1-fix-compare",
    prompt: {
      id: "selectionSort(values) seharusnya mengembalikan array yang terurut menaik, tetapi untuk sebagian input hasilnya belum urut. Cari dan perbaiki bug-nya.",
      en: "selectionSort(values) should return the array sorted in ascending order, but for some inputs the result is not sorted. Find and fix the bug.",
    },
    starter: `function selectionSort(values: number[]): number[] {
  for (let i = 0; i < values.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < values.length; j++) {
      if (values[j] < values[i]) min = j;
    }
    const temp = values[i];
    values[i] = values[min];
    values[min] = temp;
  }
  return values;
}`,
    solution: `function selectionSort(values: number[]): number[] {
  for (let i = 0; i < values.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < values.length; j++) {
      if (values[j] < values[min]) min = j;
    }
    const temp = values[i];
    values[i] = values[min];
    values[min] = temp;
  }
  return values;
}`,
    explanation: {
      id: "Membandingkan dengan values[i] menemukan elemen TERAKHIR yang lebih kecil dari posisi awal, bukan yang terkecil. Bandingkan dengan kandidat terbaik saat ini, yaitu values[min].",
      en: "Comparing with values[i] finds the LAST element smaller than the start position, not the smallest one. Compare with the best candidate so far, values[min].",
    },
    task: {
      type: "code",
      tests: [
        { call: "selectionSort([3, 1, 2])", expected: "[1, 2, 3]" },
        { call: "selectionSort([2, 3, 1])", expected: "[1, 2, 3]" },
        { call: "selectionSort([])", expected: "[]", hidden: true },
        { call: "selectionSort([9, -1, 4, 0])", expected: "[-1, 0, 4, 9]", hidden: true },
        { call: "selectionSort([2, 2, 1])", expected: "[1, 2, 2]", hidden: true },
        { call: "selectionSort([8, 1, 5, 3])", expected: "[1, 3, 5, 8]", hidden: true },
      ],
    },
  },
];

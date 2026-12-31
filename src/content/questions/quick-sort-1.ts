import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "quick-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const partition = `function partition(a: number[]): number {
  const high = a.length - 1;
  const pivot = a[high];
  let i = 0;
  for (let j = 0; j < high; j++) {
    if (a[j] < pivot) {
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
      i++;
    }
  }
  a[high] = a[i];
  a[i] = pivot;
  return i;
}`;

export const quickSort1: Question[] = [
  {
    ...base,
    id: "quick-sort-1-meaning",
    prompt: {
      id: "Partition selesai pada array angka berbeda, dengan pivot di index p. Elemen lebih kecil dipindah ke kiri. Mana yang pasti benar?",
      en: "Partition has finished on an array of distinct numbers, with the pivot at index p. Smaller elements were moved to the left. Which is certainly true?",
    },
    choices: [
      {
        prompt: { id: "Pernyataan", en: "Statement" },
        options: [
          { id: "Seluruh array sudah terurut", en: "The whole array is now sorted" },
          {
            id: "Pivot sudah di posisi akhirnya, tetapi kedua sisi belum tentu terurut",
            en: "The pivot is in its final position, but the two sides may not be sorted",
          },
          { id: "Pivot selalu berada di tengah", en: "The pivot is always in the middle" },
          { id: "Sisi kiri sudah terurut", en: "The left side is sorted" },
        ],
      },
    ],
    explanation: {
      id: "Semua yang di kiri lebih kecil dan semua yang di kanan lebih besar, jadi pivot tidak perlu pindah lagi. Urutan di dalam tiap sisi belum diatur. Posisi pivot bergantung pada nilainya.",
      en: "Everything on the left is smaller and everything on the right is larger, so the pivot never has to move again. The order inside each side is not arranged yet. Where the pivot lands depends on its value.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "quick-sort-1-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Pivot adalah 5. Hanya 2 dan 4 yang lebih kecil, jadi i naik dua kali. i menunjuk tempat berikutnya untuk elemen kecil, dan di akhir pivot ditukar ke sana.",
      en: "The pivot is 5. Only 2 and 4 are smaller, so i moves twice. i marks the next slot for a small element, and at the end the pivot is swapped there.",
    },
    task: {
      type: "trace",
      code: `const a = [7, 2, 9, 4, 5];
const pivot = a[4];
let i = 0;
for (let j = 0; j < 4; j++) {
  if (a[j] < pivot) {
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
    i++;
  }
}
a[4] = a[i];
a[i] = pivot;`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["a", "i", "j"] },
        { line: 9, visit: 2, variables: ["a", "i", "j"] },
        { line: 13, visit: 1, variables: ["a", "i"] },
      ],
    },
  },
  {
    ...base,
    id: "quick-sort-1-write",
    prompt: {
      id: "Lengkapi partition(a) dengan skema Lomuto. Pivot adalah elemen terakhir. i mulai dari 0, dan j berjalan dari kiri sampai sebelum pivot. Jika a[j] < pivot, tukar a[i] dengan a[j] lalu naikkan i. Terakhir, tukar a[i] dengan pivot dan kembalikan i. Ubah a di tempat. Untuk array kosong, kembalikan -1.",
      en: "Complete partition(a) with the Lomuto scheme. The pivot is the last element. i starts at 0, and j goes from the left up to just before the pivot. If a[j] < pivot, swap a[i] with a[j] and raise i. Finally swap a[i] with the pivot and return i. Change a in place. For an empty array, return -1.",
    },
    starter: `function partition(a: number[]): number {
  return 0;
}`,
    solution: `function partition(a: number[]): number {
  if (a.length === 0) return -1;
  const high = a.length - 1;
  const pivot = a[high];
  let i = 0;
  for (let j = 0; j < high; j++) {
    if (a[j] < pivot) {
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
      i++;
    }
  }
  a[high] = a[i];
  a[i] = pivot;
  return i;
}`,
    explanation: {
      id: "i memisahkan elemen yang lebih kecil dari yang lain. Setiap elemen kecil ditukar ke posisi i. Array kosong perlu diperiksa dulu karena tidak punya pivot.",
      en: "i separates the smaller elements from the rest. Each small element is swapped into position i. The empty array has to be checked first because it has no pivot.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [partition(a), a])([7, 2, 9, 4, 5])", expected: "[2, [2, 4, 5, 7, 9]]" },
        { call: "((a) => [partition(a), a])([3, 1, 2])", expected: "[1, [1, 2, 3]]" },
        { call: "((a) => [partition(a), a])([])", expected: "[-1, []]", hidden: true },
        { call: "((a) => [partition(a), a])([8])", expected: "[0, [8]]", hidden: true },
        { call: "((a) => [partition(a), a])([4, 4, 4])", expected: "[0, [4, 4, 4]]", hidden: true },
        { call: "((a) => [partition(a), a])([0, -5, 6, -1])", expected: "[1, [-5, -1, 6, 0]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "quick-sort-1-output",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Pivot 4. Angka 3 dan 1 lebih kecil, jadi pivot berakhir di index 2. Penukaran juga menggeser 8 ke belakang, sehingga sisi kanan menjadi 6 8, bukan 8 6.",
      en: "The pivot is 4. 3 and 1 are smaller, so the pivot ends at index 2. The swaps also move 8 to the back, so the right side is 6 8, not 8 6.",
    },
    task: {
      type: "output",
      code: `${partition}
const items = [3, 8, 1, 6, 4];
console.log(partition(items));
console.log(items.join(" "));`,
    },
  },
  {
    ...base,
    id: "quick-sort-1-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 9, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "j berjalan dari index 0 sampai sebelum pivot, jadi setiap elemen selain pivot dibandingkan sekali. Jumlahnya n - 1, apa pun isi array. Satu partition bersifat linear.",
      en: "j goes from index 0 up to just before the pivot, so every element except the pivot is compared once. The count is n - 1, whatever the array holds. One partition is linear.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let k = 0; k < n; k++) a.push(n - k);
  const pivot = a[n - 1];
  let i = 0;
  for (let j = 0; j < n - 1; j++) {
    console.log("compare", a[j], pivot);
    if (a[j] < pivot) i++;
  }
}`,
      call: "work(n)",
      n: 9,
      formula: "n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "quick-sort-1-sorted-input",
    prompt: {
      id: "Partition Lomuto memakai elemen terakhir sebagai pivot dan memindahkan elemen yang lebih kecil (<) ke kiri. Inputnya [1, 2, 3, 4, 5]. Berapa elemen di tiap sisi pivot sesudahnya?",
      en: "Lomuto partition uses the last element as the pivot and moves smaller elements (<) to the left. The input is [1, 2, 3, 4, 5]. How many elements are on each side of the pivot afterwards?",
    },
    choices: [
      {
        prompt: { id: "Kiri dan kanan", en: "Left and right" },
        options: [
          { id: "2 di kiri, 2 di kanan", en: "2 on the left, 2 on the right" },
          { id: "0 di kiri, 4 di kanan", en: "0 on the left, 4 on the right" },
          { id: "4 di kiri, 0 di kanan", en: "4 on the left, 0 on the right" },
        ],
      },
    ],
    explanation: {
      id: "Pivot 5 adalah nilai terbesar, jadi empat elemen lain semuanya ke kiri dan sisi kanan kosong. Array yang sudah terurut justru memberi pembagian paling tidak seimbang untuk pivot terakhir.",
      en: "The pivot 5 is the largest value, so the other four go left and the right side is empty. An already sorted array gives the most unbalanced split for a last-element pivot.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "quick-sort-1-smallest-pivot",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [8, 6, 11, 2],
      (int) => [int(8, 9), int(5, 7), int(10, 12), int(1, 4)],
      ([p, q, r, s]) => ({
        explanation: {
          id: `Tidak ada elemen yang lebih kecil dari pivot ${s}, jadi loop tidak menukar apa pun dan i tetap 0. Penukaran terakhir menaruh pivot di index 0 dan memindahkan ${p} ke ujung. Elemen lain tidak bergeser.`,
          en: `No element is smaller than the pivot ${s}, so the loop swaps nothing and i stays 0. The last swap puts the pivot at index 0 and moves ${p} to the end. The other elements do not shift.`,
        },
        task: {
          type: "output",
          code: `${partition}
const items = [${p}, ${q}, ${r}, ${s}];
console.log(partition(items));
console.log(items.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "quick-sort-1-equal-to-pivot",
    prompt: {
      id: "Perhatikan nilai yang sama dengan pivot. Tulis semua output program, satu baris per console.log().",
      en: "Watch the values equal to the pivot. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [9, 2, 6],
      (int) => [int(9, 12), int(1, 4), int(5, 8)],
      ([x, y, z]) => ({
        explanation: {
          id: `Kondisinya a[j] < pivot, jadi ${x} yang sama dengan pivot tidak dipindah ke kiri. Hanya ${y} dan ${z} yang lebih kecil, sehingga pivot berakhir di index 2 dan semua ${x} ada di posisi 2 sampai 4.`,
          en: `The condition is a[j] < pivot, so a ${x} equal to the pivot is not moved left. Only ${y} and ${z} are smaller, so the pivot ends at index 2 and every ${x} is in positions 2 to 4.`,
        },
        task: {
          type: "output",
          code: `${partition}
const items = [${x}, ${y}, ${x}, ${z}, ${x}];
console.log(partition(items));
console.log(items.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "quick-sort-1-lost-value",
    prompt: {
      id: "Penukaran di dalam loop ini ditulis tanpa variabel sementara. Tulis semua output program, satu baris per console.log().",
      en: "The swap inside this loop is written without a temporary variable. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [8, 2, 5],
      (int) => [int(7, 9), int(1, 3), int(4, 6)],
      ([x, y, z]) => ({
        explanation: {
          id: `Saat ${y} ditemukan, a[0] = a[1] menimpa ${x}. Baris berikutnya hanya menyalin ${y} kembali. ${x} hilang dan ${y} muncul dua kali. Penukaran butuh variabel sementara untuk menyimpan nilai lama.`,
          en: `When ${y} is found, a[0] = a[1] overwrites ${x}. The next line only copies ${y} back. ${x} is lost and ${y} appears twice. A swap needs a temporary variable to keep the old value.`,
        },
        task: {
          type: "output",
          code: `const a = [${x}, ${y}, ${z}];
const pivot = a[2];
let i = 0;
for (let j = 0; j < 2; j++) {
  if (a[j] < pivot) {
    a[i] = a[j];
    a[j] = a[i];
    i++;
  }
}
a[2] = a[i];
a[i] = pivot;
console.log(a.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "quick-sort-1-self-swap",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [21, 34, 80, 7, 55],
      (int) => [int(20, 29), int(30, 39), int(70, 89), int(1, 9), int(50, 59)],
      ([p, q, big, small, pivot]) => ({
        explanation: {
          id: `${p} dan ${q} lebih kecil dari pivot, dan saat itu i sama dengan j, jadi elemen ditukar dengan dirinya sendiri. Baru setelah ${big} dilewati, i tertinggal dari j dan ${small} benar-benar pindah.`,
          en: `${p} and ${q} are smaller than the pivot, and at that time i equals j, so each element is swapped with itself. Only after ${big} is skipped does i fall behind j, and ${small} really moves.`,
        },
        task: {
          type: "trace",
          code: `const a = [${p}, ${q}, ${big}, ${small}, ${pivot}];
const pivot = a[4];
let i = 0;
for (let j = 0; j < 4; j++) {
  if (a[j] < pivot) {
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
    i++;
  }
}
a[4] = a[i];
a[i] = pivot;`,
          checkpoints: [
            { line: 9, visit: 2, variables: ["a", "i", "j"] },
            { line: 9, visit: 3, variables: ["a", "i", "j"] },
            { line: 13, visit: 1, variables: ["a", "i"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "quick-sort-1-first-pivot",
    prompt: {
      id: "Kali ini pivot yang dipilih adalah elemen pertama. Ia ditukar dulu ke posisi terakhir, lalu loop Lomuto berjalan seperti biasa. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This time the chosen pivot is the first element. It is first swapped into the last position, then the usual Lomuto loop runs. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [52, 71, 14, 90, 36],
      (int) => [int(50, 59), int(60, 79), int(10, 29), int(80, 99), int(30, 49)],
      ([pivot, big, small, bigger, low]) => ({
        explanation: {
          id: `Penukaran pertama menaruh ${pivot} di ujung dan ${low} di depan. ${low} dan ${small} lebih kecil dari pivot. Setelah loop, ${pivot} ditukar ke index 2, menggantikan ${big} yang pindah ke ujung.`,
          en: `The first swap puts ${pivot} at the end and ${low} in front. ${low} and ${small} are smaller than the pivot. After the loop, ${pivot} is swapped into index 2, replacing ${big}, which moves to the end.`,
        },
        task: {
          type: "trace",
          code: `const a = [${pivot}, ${big}, ${small}, ${bigger}, ${low}];
const pivot = a[0];
a[0] = a[4];
a[4] = pivot;
let i = 0;
for (let j = 0; j < 4; j++) {
  if (a[j] < pivot) {
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
    i++;
  }
}
a[4] = a[i];
a[i] = pivot;`,
          checkpoints: [
            { line: 4, visit: 1, variables: ["a"] },
            { line: 11, visit: 2, variables: ["a", "i", "j"] },
            { line: 15, visit: 1, variables: ["a", "i"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "quick-sort-1-possible-result",
    prompt: {
      id: "Array berisi 2, 4, 6, 7, 9 diacak, dengan 6 di posisi terakhir. Setelah partition dengan pivot 6, array mana yang mungkin menjadi hasilnya, dan index berapa yang dikembalikan?",
      en: "An array holding 2, 4, 6, 7, 9 is shuffled, with 6 in the last position. After partition with pivot 6, which array can be the result, and which index is returned?",
    },
    choices: [
      {
        prompt: { id: "Hasil yang mungkin", en: "Possible result" },
        options: options("[2, 4, 9, 6, 7]", "[6, 4, 2, 9, 7]", "[4, 2, 6, 9, 7]", "[4, 7, 6, 2, 9]"),
      },
      { prompt: { id: "Index yang dikembalikan", en: "Returned index" }, options: options("2", "3", "4") },
    ],
    explanation: {
      id: "Hasil yang sah punya semua nilai lebih kecil di kiri 6 dan semua nilai lebih besar di kanannya. Urutan di dalam tiap sisi boleh acak. Ada dua nilai yang lebih kecil, jadi 6 berada di index 2.",
      en: "A valid result has every smaller value left of 6 and every larger value right of it. The order inside each side may be anything. There are two smaller values, so 6 is at index 2.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "quick-sort-1-less-or-equal",
    prompt: {
      id: "partition dijalankan pada [4, 4, 4, 4]. Index berapa yang dikembalikan untuk tiap kondisi di dalam loop?",
      en: "partition runs on [4, 4, 4, 4]. Which index is returned for each condition inside the loop?",
    },
    choices: [
      { prompt: { id: "Dengan a[j] < pivot", en: "With a[j] < pivot" }, options: options("0", "2", "3") },
      { prompt: { id: "Dengan a[j] <= pivot", en: "With a[j] <= pivot" }, options: options("0", "2", "3") },
    ],
    explanation: {
      id: "Dengan <, tidak ada yang lolos sehingga i tetap 0. Dengan <=, ketiga elemen sebelum pivot lolos sehingga i menjadi 3. Keduanya membuat salah satu sisi kosong, jadi banyak nilai sama membuat pembagian tidak seimbang.",
      en: "With <, nothing passes, so i stays 0. With <=, all three elements before the pivot pass, so i becomes 3. Both leave one side empty, so many equal values give an unbalanced split.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "quick-sort-1-move-smaller",
    prompt: {
      id: "Lengkapi moveSmaller(a, value). Pindahkan semua elemen yang lebih kecil dari value ke depan dengan cara Lomuto: i mulai dari 0, j memeriksa semua elemen, dan jika a[j] < value, tukar a[i] dengan a[j] lalu naikkan i. Kembalikan banyaknya elemen yang lebih kecil. value belum tentu ada di a. Untuk array kosong, kembalikan 0.",
      en: "Complete moveSmaller(a, value). Move every element smaller than value to the front the Lomuto way: i starts at 0, j checks all elements, and if a[j] < value, swap a[i] with a[j] and raise i. Return how many elements are smaller. value does not have to be in a. For an empty array, return 0.",
    },
    starter: `function moveSmaller(a: number[], value: number): number {
  return 0;
}`,
    solution: `function moveSmaller(a: number[], value: number): number {
  let i = 0;
  for (let j = 0; j < a.length; j++) {
    if (a[j] < value) {
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
      i++;
    }
  }
  return i;
}`,
    explanation: {
      id: "Di sini patokannya bukan elemen array, jadi loop memeriksa semua elemen dan tidak ada penukaran terakhir. Nilai akhir i sama dengan banyaknya elemen yang lebih kecil.",
      en: "Here the reference is not an element of the array, so the loop checks every element and there is no last swap. The final i equals the number of smaller elements.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [moveSmaller(a, 5), a])([7, 2, 9, 4])", expected: "[2, [2, 4, 9, 7]]" },
        { call: "((a) => [moveSmaller(a, 4), a])([1, 8, 3])", expected: "[2, [1, 3, 8]]" },
        { call: "((a) => [moveSmaller(a, 3), a])([])", expected: "[0, []]", hidden: true },
        { call: "((a) => [moveSmaller(a, 5), a])([5, 6])", expected: "[0, [5, 6]]", hidden: true },
        { call: "((a) => [moveSmaller(a, 10), a])([3, 1])", expected: "[2, [3, 1]]", hidden: true },
        { call: "((a) => [moveSmaller(a, 0), a])([0, -4, 2, -1])", expected: "[2, [-4, -1, 2, 0]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "quick-sort-1-fix-compare",
    prompt: {
      id: "partition(a) harus memakai skema Lomuto dengan elemen terakhir sebagai pivot, mengubah a di tempat, dan mengembalikan index pivot. Untuk array kosong hasilnya -1. Kode ini kadang salah. Cari dan perbaiki bug-nya.",
      en: "partition(a) must use the Lomuto scheme with the last element as the pivot, change a in place and return the pivot index. For an empty array the result is -1. This code is sometimes wrong. Find and fix the bug.",
    },
    starter: `function partition(a: number[]): number {
  if (a.length === 0) return -1;
  const high = a.length - 1;
  const pivot = a[high];
  let i = 0;
  for (let j = 0; j < high; j++) {
    if (a[j] < a[i]) {
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
      i++;
    }
  }
  a[high] = a[i];
  a[i] = pivot;
  return i;
}`,
    solution: `function partition(a: number[]): number {
  if (a.length === 0) return -1;
  const high = a.length - 1;
  const pivot = a[high];
  let i = 0;
  for (let j = 0; j < high; j++) {
    if (a[j] < pivot) {
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
      i++;
    }
  }
  a[high] = a[i];
  a[i] = pivot;
  return i;
}`,
    explanation: {
      id: "a[i] hanyalah tempat berikutnya untuk elemen kecil, bukan patokan. Nilainya berubah-ubah selama loop. Setiap elemen harus dibandingkan dengan pivot.",
      en: "a[i] is only the next slot for a small element, not the reference. Its value changes during the loop. Every element has to be compared with pivot.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [partition(a), a])([9, 7, 2, 5])", expected: "[1, [2, 5, 9, 7]]" },
        { call: "((a) => [partition(a), a])([8, 6, 3])", expected: "[0, [3, 6, 8]]" },
        { call: "((a) => [partition(a), a])([])", expected: "[-1, []]", hidden: true },
        { call: "((a) => [partition(a), a])([4])", expected: "[0, [4]]", hidden: true },
        { call: "((a) => [partition(a), a])([1, 2, 3])", expected: "[2, [1, 2, 3]]", hidden: true },
        { call: "((a) => [partition(a), a])([6, 6, 1, 6])", expected: "[1, [1, 6, 6, 6]]", hidden: true },
      ],
    },
  },
];

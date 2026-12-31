import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "quick-sort-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const partition = `function partition(a: number[], low: number, high: number): number {
  const pivot = a[high];
  let i = low;
  for (let j = low; j < high; j++) {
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

export const quickSort2: Question[] = [
  {
    ...base,
    id: "quick-sort-2-pivots",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Pivot pertama adalah 3, yang langsung berada di index 2. Rekursi menyelesaikan sisi kiri (pivot 2) sebelum sisi kanan (pivot 5). Bagian berisi satu elemen tidak mencetak apa pun.",
      en: "The first pivot is 3, which lands at index 2 right away. The recursion finishes the left side (pivot 2) before the right side (pivot 5). Parts with one element print nothing.",
    },
    task: {
      type: "output",
      code: `${partition}
function quickSort(a: number[], low: number, high: number): void {
  if (low >= high) return;
  const p = partition(a, low, high);
  console.log(a[p]);
  quickSort(a, low, p - 1);
  quickSort(a, p + 1, high);
}
const items = [4, 1, 5, 2, 3];
quickSort(items, 0, items.length - 1);
console.log(items.join(" "));`,
    },
  },
  {
    ...base,
    id: "quick-sort-2-worst",
    prompt: {
      id: "Quick sort memakai Lomuto dengan elemen terakhir sebagai pivot, dan n angkanya berbeda. Jawab kedua pertanyaan.",
      en: "Quick sort uses Lomuto with the last element as the pivot, and the n numbers are distinct. Answer both questions.",
    },
    choices: [
      {
        prompt: { id: "Input yang memicu worst case", en: "An input that triggers the worst case" },
        options: [
          { id: "Array yang sudah terurut naik", en: "An array already sorted in ascending order" },
          {
            id: "Array yang pivotnya selalu nilai tengah",
            en: "An array where the pivot is always the median value",
          },
          { id: "Tidak ada, worst case selalu sama dengan average", en: "None, the worst case always equals the average" },
        ],
      },
      { prompt: { id: "Waktu worst case", en: "Worst case time" }, options: options("O(n)", "O(n log n)", "O(n²)") },
    ],
    explanation: {
      id: "Pada array terurut, pivot selalu nilai terbesar sehingga satu sisi kosong dan sisi lain hanya berkurang satu. Jumlah perbandingannya (n - 1) + (n - 2) + ... + 1, yaitu O(n²).",
      en: "On a sorted array the pivot is always the largest value, so one side is empty and the other shrinks by only one. The comparisons are (n - 1) + (n - 2) + ... + 1, which is O(n²).",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "quick-sort-2-duplicates",
    prompt: {
      id: "quickSort(items) harus mengembalikan array baru terurut naik berisi semua elemen, tanpa mengubah items. Array boleh kosong, berisi duplikat, atau angka negatif. Kode ini kehilangan elemen. Perbaiki.",
      en: "quickSort(items) must return a new ascending array with all elements, without changing items. The array may be empty or contain duplicates or negative numbers. This code loses elements. Fix it.",
    },
    starter: `function quickSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const pivot = items[0];
  const left = items.filter((x) => x < pivot);
  const right = items.filter((x) => x > pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}`,
    solution: `function quickSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const pivot = items[0];
  const left = items.filter((x) => x < pivot);
  const same = items.filter((x) => x === pivot);
  const right = items.filter((x) => x > pivot);
  return [...quickSort(left), ...same, ...quickSort(right)];
}`,
    explanation: {
      id: "Elemen lain yang sama dengan pivot tidak masuk left maupun right, lalu hanya satu pivot yang dikembalikan. Kumpulkan semua yang sama dalam satu kelompok dan jangan urutkan lagi kelompok itu.",
      en: "Other elements equal to the pivot go into neither left nor right, and only one pivot is returned. Collect all equal ones in their own group and do not sort that group again.",
    },
    task: {
      type: "code",
      tests: [
        { call: "quickSort([3, 1, 2])", expected: "[1, 2, 3]" },
        { call: "quickSort([2, 3, 2, 1])", expected: "[1, 2, 2, 3]" },
        { call: "quickSort([])", expected: "[]", hidden: true },
        { call: "quickSort([5, 5, 5])", expected: "[5, 5, 5]", hidden: true },
        { call: "((a) => [quickSort(a), a])([0, -4, 7, -4])", expected: "[[-4, -4, 0, 7], [0, -4, 7, -4]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "quick-sort-2-sorted-count",
    prompt: {
      id: "work(n) menjalankan quick sort dengan pivot terakhir pada array yang sudah terurut. Setiap log mewakili satu perbandingan. Hitung hanya pemanggilan console.log(). Berapa jumlahnya untuk n = 6, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "work(n) runs a last-pivot quick sort on an already sorted array. Each log stands for one comparison. Count only the console.log() calls. How many are there for n = 6, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Pivot selalu nilai terbesar, jadi bagian berikutnya hanya lebih kecil satu elemen. Perbandingannya 5 + 4 + 3 + 2 + 1 = 15 untuk n = 6. Rumusnya n(n - 1) / 2, yaitu kuadratik.",
      en: "The pivot is always the largest value, so the next part is only one element smaller. The comparisons are 5 + 4 + 3 + 2 + 1 = 15 for n = 6. The formula is n(n - 1) / 2, which is quadratic.",
    },
    task: {
      type: "complexity",
      code: `function sort(a: number[], low: number, high: number): void {
  if (low >= high) return;
  const pivot = a[high];
  let i = low;
  for (let j = low; j < high; j++) {
    console.log("compare", a[j], pivot);
    if (a[j] < pivot) i++;
  }
  sort(a, low, i - 1);
  sort(a, i + 1, high);
}
function work(n: number): void {
  const a: number[] = [];
  for (let k = 0; k < n; k++) a.push(k);
  sort(a, 0, n - 1);
}`,
      call: "work(n)",
      n: 6,
      formula: "n(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "quick-sort-2-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Baris itu berjalan di beberapa pemanggilan, sesuai urutan eksekusi.",
      en: "Fill in the variables right after the given line has run. The line runs in several calls, in execution order.",
    },
    explanation: {
      id: "Pemanggilan pertama menaruh 3 di index 2. Lalu bagian kiri 0..1 dikerjakan, dan pivot 1 jatuh di index 0. Baru kemudian bagian kanan 3..4, dengan pivot 5 di index 4.",
      en: "The first call puts 3 at index 2. Then the left part 0..1 is handled, and pivot 1 lands at index 0. Only then the right part 3..4, with pivot 5 at index 4.",
    },
    task: {
      type: "trace",
      code: `${partition}
function quickSort(a: number[], low: number, high: number): void {
  if (low >= high) return;
  const p = partition(a, low, high);
  const size = high - low + 1;
  quickSort(a, low, p - 1);
  quickSort(a, p + 1, high);
}
quickSort([2, 5, 1, 4, 3], 0, 4);`,
      checkpoints: [
        { line: 19, visit: 1, variables: ["low", "high", "p", "a"] },
        { line: 19, visit: 2, variables: ["low", "high", "p", "a"] },
        { line: 19, visit: 3, variables: ["low", "high", "p"] },
      ],
    },
  },
  {
    ...base,
    id: "quick-sort-2-pivot-choice",
    prompt: {
      id: "n angka berbeda sudah terurut naik. Quick sort diubah: sebelum partition, elemen tengah ditukar ke posisi terakhir. Pilih pernyataan yang benar.",
      en: "n distinct numbers are sorted in ascending order. Quick sort is changed: before partition, the middle element is swapped into the last position. Pick the true statement.",
    },
    choices: [
      {
        prompt: { id: "Pernyataan", en: "Statement" },
        options: [
          {
            id: "Untuk input ini waktunya O(n log n), tetapi masih ada input lain yang memicu O(n²)",
            en: "On this input the time is O(n log n), but other inputs can still trigger O(n²)",
          },
          {
            id: "Sekarang tidak ada input yang bisa memicu O(n²)",
            en: "No input can trigger O(n²) any more",
          },
          {
            id: "Waktunya untuk input ini tetap O(n²)",
            en: "The time on this input is still O(n²)",
          },
        ],
      },
    ],
    explanation: {
      id: "Pada array terurut, elemen tengah adalah median sehingga kedua sisi seimbang. Aturan pivot yang tetap hanya memindahkan worst case ke input lain. Pivot acak membuat worst case sangat jarang, bukan mustahil.",
      en: "On a sorted array the middle element is the median, so both sides are balanced. A fixed pivot rule only moves the worst case to other inputs. A random pivot makes the worst case very unlikely, not impossible.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "quick-sort-2-ranges",
    prompt: {
      id: "Setiap pemanggilan mencetak low dan high sebelum memeriksa base case. Tulis semua output program, satu baris per console.log().",
      en: "Every call prints low and high before it checks the base case. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [18, 3, 12, 7],
      (int) => [int(16, 19), int(1, 5), int(11, 15), int(6, 10)],
      ([p, q, r, s]) => ({
        explanation: {
          id: `Pivot pertama ${s} berakhir di index 1. Sisi kiri 0..0 hanya satu elemen. Sisi kanan 2..3 dipartisi dengan pivot ${p}, yang berakhir di index 3, lalu memanggil 2..2 dan 4..3. Rentang dengan low > high kosong dan juga berhenti di base case.`,
          en: `The first pivot ${s} ends at index 1. The left side 0..0 holds one element. The right side 2..3 is partitioned with pivot ${p}, which ends at index 3, and then 2..2 and 4..3 are called. A range with low > high is empty and also stops at the base case.`,
        },
        task: {
          type: "output",
          code: `${partition}
function quickSort(a: number[], low: number, high: number): void {
  console.log(low, high);
  if (low >= high) return;
  const p = partition(a, low, high);
  quickSort(a, low, p - 1);
  quickSort(a, p + 1, high);
}
quickSort([${p}, ${q}, ${r}, ${s}], 0, 3);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "quick-sort-2-groups",
    prompt: {
      id: "Setiap pemanggilan yang membagi mencetak pivot, lalu banyak elemen di left, same, dan right. Tulis semua output program, satu baris per console.log().",
      en: "Every call that splits prints the pivot, then the number of elements in left, same and right. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [5, 2, 8],
      (int) => [int(4, 6), int(1, 3), int(7, 9)],
      ([mid, low, high]) => ({
        explanation: {
          id: `Pivot ${mid} mendapat dua elemen di left, dua di same, dan satu di right. Lalu left [${low}, ${low}] dikerjakan: keduanya masuk same. Right hanya berisi ${high}, jadi langsung base case dan tidak mencetak.`,
          en: `Pivot ${mid} gets two elements in left, two in same and one in right. Then left [${low}, ${low}] is handled: both go into same. Right holds only ${high}, so it is a base case at once and prints nothing.`,
        },
        task: {
          type: "output",
          code: `function quickSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const pivot = items[0];
  const left = items.filter((x) => x < pivot);
  const same = items.filter((x) => x === pivot);
  const right = items.filter((x) => x > pivot);
  console.log(pivot, left.length, same.length, right.length);
  return [...quickSort(left), ...same, ...quickSort(right)];
}
console.log(quickSort([${mid}, ${low}, ${high}, ${mid}, ${low}]).join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "quick-sort-2-depth",
    prompt: {
      id: "depth adalah dalamnya pemanggilan sekarang, deepest yang paling dalam sejauh ini. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "depth is how deep the current call is, deepest the deepest so far. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Inputnya sudah terurut, jadi pivot terakhir selalu terbesar. Tiap level hanya berkurang satu elemen: 0..3, 0..2, 0..1, 0..0, sedalam 4. Sesudah kembali, pemanggilan lain lebih dangkal, tetapi deepest tetap 4. Untuk n elemen terurut, kedalamannya n.",
      en: "The input is already sorted, so the last pivot is always the largest. Each level loses only one element: 0..3, 0..2, 0..1, 0..0, which is 4 deep. The later calls are shallower, but deepest stays 4. For n sorted elements the depth is n.",
    },
    task: {
      type: "trace",
      code: `${partition}

let deepest = 0;
function quickSort(a: number[], low: number, high: number, depth: number): void {
  deepest = Math.max(deepest, depth);
  if (low >= high) return;
  const p = partition(a, low, high);
  quickSort(a, low, p - 1, depth + 1);
  quickSort(a, p + 1, high, depth + 1);
}
quickSort([1, 2, 3, 4], 0, 3, 1);`,
      checkpoints: [
        { line: 19, visit: 3, variables: ["low", "high", "deepest"] },
        { line: 19, visit: 5, variables: ["low", "high", "deepest"] },
        { line: 19, visit: 7, variables: ["low", "high", "deepest"] },
      ],
    },
  },
  {
    ...base,
    id: "quick-sort-2-comparisons",
    prompt: {
      id: "Satu partition pada bagian low..high melakukan high - low perbandingan. comparisons menjumlahkannya. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "One partition of the part low..high makes high - low comparisons. comparisons adds them up. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [13, 32, 25, 61, 74, 58, 46],
      (int) => [int(10, 19), int(30, 39), int(20, 29), int(60, 69), int(70, 79), int(50, 59), int(40, 49)],
      (v) => ({
        explanation: {
          id: `Pivot ${v[6]} membagi 7 elemen menjadi 3 dan 3. Pivot di tiap sisi juga nilai tengah. Totalnya hanya 6 + 2 + 2 = 10 perbandingan. Array terurut dengan 7 elemen butuh 21.`,
          en: `Pivot ${v[6]} splits 7 elements into 3 and 3. The pivot of each side is its middle value too. The total is only 6 + 2 + 2 = 10 comparisons. A sorted array of 7 elements needs 21.`,
        },
        task: {
          type: "trace",
          code: `${partition}

let comparisons = 0;
function quickSort(a: number[], low: number, high: number): void {
  if (low >= high) return;
  comparisons += high - low;
  const p = partition(a, low, high);
  quickSort(a, low, p - 1);
  quickSort(a, p + 1, high);
}
quickSort([${v.join(", ")}], 0, 6);`,
          checkpoints: [
            { line: 20, visit: 1, variables: ["low", "high", "comparisons"] },
            { line: 20, visit: 2, variables: ["low", "high", "comparisons"] },
            { line: 20, visit: 3, variables: ["low", "high", "comparisons"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "quick-sort-2-equal-values",
    prompt: {
      id: "groups memakai tiga kelompok, dan nilai yang sama dengan pivot tidak diurutkan lagi. Semua n nilai sama. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
      en: "groups uses three groups, and values equal to the pivot are not sorted again. All n values are equal. Count only the console.log() calls when work(n) is called once. How many are there for n = 8, what is the exact formula for n ≥ 1, and how does it grow?",
    },
    explanation: {
      id: "Pemanggilan pertama melihat n elemen. Tidak ada yang lebih kecil atau lebih besar, jadi left dan right kosong dan langsung berhenti. Totalnya n. Partition Lomuto pada input yang sama butuh n(n - 1) / 2 perbandingan.",
      en: "The first call looks at n elements. None is smaller or larger, so left and right are empty and stop at once. The total is n. A Lomuto partition sort on the same input needs n(n - 1) / 2 comparisons.",
    },
    task: {
      type: "complexity",
      code: `function groups(items: number[]): void {
  if (items.length === 0) return;
  const pivot = items[0];
  const left: number[] = [];
  const right: number[] = [];
  for (const x of items) {
    console.log("look", x);
    if (x < pivot) left.push(x);
    else if (x > pivot) right.push(x);
  }
  groups(left);
  groups(right);
}
function work(n: number): void {
  const items: number[] = [];
  for (let k = 0; k < n; k++) items.push(7);
  groups(items);
}`,
      call: "work(n)",
      n: 8,
      formula: "n",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "quick-sort-2-keeps-pivot",
    prompt: {
      id: "Rekursi kiri di kode ini memakai high = p, bukan p - 1. partition adalah Lomuto dengan pivot terakhir. Apa yang terjadi saat quickSort([3, 8], 0, 1) dipanggil?",
      en: "The left recursion in this code uses high = p instead of p - 1. partition is Lomuto with the last pivot. What happens when quickSort([3, 8], 0, 1) is called?",
    },
    code: `function quickSort(a: number[], low: number, high: number): void {
  if (low >= high) return;
  const p = partition(a, low, high);
  quickSort(a, low, p);
  quickSort(a, p + 1, high);
}`,
    choices: [
      {
        prompt: { id: "Yang terjadi", en: "What happens" },
        options: [
          { id: "Selesai, dengan array [3, 8]", en: "It finishes with the array [3, 8]" },
          { id: "Selesai, dengan array [8, 3]", en: "It finishes with the array [8, 3]" },
          { id: "Rekursi tidak berhenti sampai stack overflow", en: "The recursion never stops until the stack overflows" },
        ],
      },
    ],
    explanation: {
      id: "8 adalah nilai terbesar, jadi partition mengembalikan p = 1, sama dengan high. quickSort(a, 0, p) adalah pemanggilan yang persis sama lagi. Bagian harus mengecil di setiap level, karena itu pivot tidak boleh ikut.",
      en: "8 is the largest value, so partition returns p = 1, which equals high. quickSort(a, 0, p) is exactly the same call again. The part must shrink on every level, so the pivot must be left out.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "quick-sort-2-stability",
    prompt: {
      id: "Quick sort di tempat (Lomuto, pivot terakhir) mengurutkan data berdasarkan nilai: Ani 2, Budi 2, Citra 1, Dodi 1. Perbandingannya hanya memakai nilai dengan <. Bagaimana urutan nama di hasil akhir?",
      en: "The in-place quick sort (Lomuto, last pivot) orders records by score: Ani 2, Budi 2, Citra 1, Dodi 1. It compares only the scores, with <. What is the order of the names at the end?",
    },
    choices: [
      {
        prompt: { id: "Urutan akhir", en: "Final order" },
        options: options("Citra, Dodi, Ani, Budi", "Dodi, Citra, Ani, Budi", "Dodi, Citra, Budi, Ani"),
      },
    ],
    explanation: {
      id: "Partition pertama memakai Dodi sebagai pivot dan menukarnya dengan Ani, sehingga Dodi melompati Citra. Citra tidak pernah kembali ke depan Dodi. Ani dan Budi kebetulan kembali ke urutan asal. Jadi versi di tempat tidak stable.",
      en: "The first partition uses Dodi as the pivot and swaps it with Ani, so Dodi jumps over Citra. Citra never gets back in front of Dodi. Ani and Budi happen to return to their first order. So the in-place version is not stable.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "quick-sort-2-in-place",
    prompt: {
      id: "partition sudah jadi. Lengkapi quickSort(a, low, high) agar mengurutkan naik bagian a dari index low sampai high, di tempat, lalu mengembalikan a. Elemen di luar bagian itu tidak boleh berubah. Jika low >= high, jangan ubah apa pun.",
      en: "partition is ready. Complete quickSort(a, low, high) so that it sorts the part of a from index low to high in ascending order, in place, and returns a. Elements outside that part must not change. If low >= high, change nothing.",
    },
    starter: `${partition}

function quickSort(a: number[], low: number, high: number): number[] {
  return a;
}`,
    solution: `${partition}

function quickSort(a: number[], low: number, high: number): number[] {
  if (low >= high) return a;
  const p = partition(a, low, high);
  quickSort(a, low, p - 1);
  quickSort(a, p + 1, high);
  return a;
}`,
    explanation: {
      id: "Cek base case dulu. Sesudah partition, pivot di index p sudah benar, jadi rekursi hanya untuk low..p - 1 dan p + 1..high. Pakai low dan high, bukan 0 dan a.length - 1, supaya bagian lain tidak tersentuh.",
      en: "Check the base case first. After partition the pivot at index p is in place, so recurse only on low..p - 1 and p + 1..high. Use low and high, not 0 and a.length - 1, so the rest is not touched.",
    },
    task: {
      type: "code",
      tests: [
        { call: "quickSort([3, 1, 4, 2], 0, 3)", expected: "[1, 2, 3, 4]" },
        { call: "quickSort([9, 7, 5, 1], 1, 2)", expected: "[9, 5, 7, 1]" },
        { call: "quickSort([], 0, -1)", expected: "[]", hidden: true },
        { call: "quickSort([6], 0, 0)", expected: "[6]", hidden: true },
        { call: "quickSort([2, -3, 2, 0, -3], 0, 4)", expected: "[-3, -3, 0, 2, 2]", hidden: true },
        { call: "quickSort([8, 4, 6, 2, 0], 2, 4)", expected: "[8, 4, 0, 2, 6]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "quick-sort-2-kth-smallest",
    prompt: {
      id: "partition sudah jadi. Lengkapi kthSmallest(items, k) yang mengembalikan nilai yang akan ada di index k jika items diurutkan naik, tanpa mengubah items. Sesudah partition, cukup lanjutkan ke sisi yang memuat index k. items tidak kosong dan 0 <= k < items.length.",
      en: "partition is ready. Complete kthSmallest(items, k), which returns the value that would be at index k if items were sorted in ascending order, without changing items. After a partition, only continue on the side that holds index k. items is not empty and 0 <= k < items.length.",
    },
    starter: `${partition}

function kthSmallest(items: number[], k: number): number {
  return items[k];
}`,
    solution: `${partition}

function kthSmallest(items: number[], k: number): number {
  const a = [...items];
  let low = 0;
  let high = a.length - 1;
  while (low < high) {
    const p = partition(a, low, high);
    if (p === k) return a[p];
    if (k < p) high = p - 1;
    else low = p + 1;
  }
  return a[k];
}`,
    explanation: {
      id: "Pivot di index p sudah berada di posisi akhirnya. Jika p = k, itu jawabannya. Jika k lebih kecil dari p, jawabannya di kiri, selain itu di kanan. Sisi yang lain tidak perlu diurutkan. Kerjakan pada salinan supaya items tidak berubah.",
      en: "The pivot at index p is in its final position. If p = k, it is the answer. If k is smaller than p, the answer is on the left, otherwise on the right. The other side never needs sorting. Work on a copy so items does not change.",
    },
    task: {
      type: "code",
      tests: [
        { call: "kthSmallest([7, 2, 9, 4], 0)", expected: "2" },
        { call: "kthSmallest([5, 8, 1, 6, 3], 2)", expected: "5" },
        { call: "kthSmallest([4], 0)", expected: "4", hidden: true },
        { call: "kthSmallest([3, 3, 1, 3], 3)", expected: "3", hidden: true },
        { call: "kthSmallest([-2, 10, -7, 0], 1)", expected: "-2", hidden: true },
        { call: "((a) => [kthSmallest(a, 1), a])([9, 6, 8])", expected: "[8, [9, 6, 8]]", hidden: true },
      ],
    },
  },
];

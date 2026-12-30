import type { Question } from "../types";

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
];

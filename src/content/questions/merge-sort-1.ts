import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "merge-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const mergeSort1: Question[] = [
  {
    ...base,
    id: "merge-sort-1-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setiap putaran hanya membandingkan elemen terdepan yang belum diambil, lalu hanya index sisi yang diambil yang naik. Urutan yang diambil adalah 2, 3, 4, lalu loop berhenti karena b habis. Kesalahan umum adalah menaikkan i dan j sekaligus.",
      en: "Each turn compares only the first untaken element of each side, and only the index of the side that was taken moves. The values are taken in the order 2, 3, 4, and then the loop stops because b is used up. A common mistake is to raise both i and j at once.",
    },
    task: {
      type: "trace",
      code: `const a = [2, 7, 9];
const b = [3, 4];
const result: number[] = [];
let i = 0;
let j = 0;
while (i < a.length && j < b.length) {
  result.push(a[i] <= b[j] ? a[i++] : b[j++]);
}`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["result", "i", "j"] },
        { line: 7, visit: 2, variables: ["result", "i", "j"] },
        { line: 7, visit: 3, variables: ["result", "i", "j"] },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-1-leftover",
    prompt: {
      id: "a = [1, 4, 8, 9] dan b = [2, 3] sudah terurut naik. Loop merge berjalan selama kedua array masih punya elemen yang belum diambil. Saat loop itu selesai, apa isi result dan elemen mana yang belum diambil?",
      en: "a = [1, 4, 8, 9] and b = [2, 3] are sorted in ascending order. The merge loop runs while both arrays still have untaken elements. When that loop ends, what is in result and which elements are still untaken?",
    },
    choices: [
      { prompt: { id: "Isi result", en: "Content of result" }, options: options("[1, 2, 3]", "[1, 2, 3, 4]", "[1, 2, 3, 4, 8, 9]") },
      { prompt: { id: "Belum diambil", en: "Still untaken" }, options: options("[9]", "[8, 9]", "[4, 8, 9]") },
    ],
    explanation: {
      id: "Yang diambil berturut-turut 1, 2, 3, lalu b habis sehingga loop berhenti sebelum 4 diambil. Sisa 4, 8, 9 sudah terurut, jadi cukup disalin ke belakang result.",
      en: "The values taken are 1, 2, 3, then b is used up, so the loop stops before 4 is taken. The leftover 4, 8, 9 is already sorted, so it is simply copied to the end of result.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "merge-sort-1-fix-leftover",
    prompt: {
      id: "merge(a, b) menerima dua array angka yang terurut naik dan mengembalikan satu array terurut naik berisi semua elemen keduanya, termasuk duplikat. Salah satu atau keduanya boleh kosong. Kode ini kehilangan sebagian elemen. Perbaiki.",
      en: "merge(a, b) takes two arrays of numbers sorted in ascending order and returns one ascending array with all elements of both, duplicates included. Either or both may be empty. This code loses some elements. Fix it.",
    },
    starter: `function merge(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  return result;
}`,
    solution: `function merge(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);
  return result;
}`,
    explanation: {
      id: "Loop pertama berhenti begitu satu array habis, sehingga sisa array yang lain belum disalin. Tambahkan satu loop untuk sisa a dan satu untuk sisa b. Hanya salah satunya yang benar-benar berjalan.",
      en: "The first loop stops as soon as one array is used up, so the rest of the other one is not copied. Add one loop for the rest of a and one for the rest of b. Only one of them actually runs.",
    },
    task: {
      type: "code",
      tests: [
        { call: "merge([1, 5], [2, 9])", expected: "[1, 2, 5, 9]" },
        { call: "merge([3, 4], [1])", expected: "[1, 3, 4]" },
        { call: "merge([], [])", expected: "[]", hidden: true },
        { call: "merge([], [-2, 0])", expected: "[-2, 0]", hidden: true },
        { call: "merge([2, 2], [2])", expected: "[2, 2, 2]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-1-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 7, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "a berisi angka genap dan b berisi angka ganjil, jadi pengambilan bergantian. Loop berhenti saat a habis dan b masih punya satu elemen. Itu berarti 2n - 1 perbandingan, dan pertumbuhannya linear.",
      en: "a holds even numbers and b holds odd numbers, so the takes alternate. The loop stops when a is used up and b still has one element. That is 2n - 1 comparisons, which grows linearly.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  const b: number[] = [];
  for (let k = 0; k < n; k++) {
    a.push(2 * k);
    b.push(2 * k + 1);
  }
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    console.log("compare", a[i], b[j]);
    if (a[i] <= b[j]) i++;
    else j++;
  }
}`,
      call: "work(n)",
      n: 7,
      formula: "2n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "merge-sort-1-ties",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Karena perbandingannya <=, nilai yang sama diambil dari a lebih dulu. Ini membuat merge stable. Setelah a habis, sisa b diambil oleh loop terakhir.",
      en: "Because the comparison is <=, equal values are taken from a first. This makes the merge stable. After a is used up, the last loop takes the rest of b.",
    },
    task: {
      type: "output",
      code: `const a = [1, 5];
const b = [1, 5, 6];
let i = 0;
let j = 0;
while (i < a.length && j < b.length) {
  if (a[i] <= b[j]) console.log("a", a[i++]);
  else console.log("b", b[j++]);
}
while (j < b.length) console.log("rest", b[j++]);`,
    },
  },
  {
    ...base,
    id: "merge-sort-1-union",
    prompt: {
      id: "a dan b terurut naik dan masing-masing boleh berisi duplikat atau kosong. Lengkapi union(a, b) agar mengembalikan array terurut naik berisi setiap nilai dari a atau b tepat satu kali.",
      en: "a and b are sorted in ascending order, and each may contain duplicates or be empty. Complete union(a, b) so that it returns an ascending array with every value from a or b exactly once.",
    },
    starter: `function union(a: number[], b: number[]): number[] {
  const result: number[] = [];
  return result;
}`,
    solution: `function union(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    const takeA = j >= b.length || (i < a.length && a[i] <= b[j]);
    const value = takeA ? a[i++] : b[j++];
    if (value !== result.at(-1)) result.push(value);
  }
  return result;
}`,
    explanation: {
      id: "Merge seperti biasa menghasilkan nilai dalam urutan naik, jadi duplikat selalu bersebelahan. Cukup bandingkan nilai yang diambil dengan elemen terakhir result. Jangan lupa duplikat di dalam satu array dan sisa setelah satu array habis.",
      en: "A normal merge yields values in ascending order, so duplicates are always next to each other. Just compare the taken value with the last element of result. Do not forget duplicates inside one array and the leftover after one array is used up.",
    },
    task: {
      type: "code",
      tests: [
        { call: "union([1, 3, 5], [3, 4])", expected: "[1, 3, 4, 5]" },
        { call: "union([1, 2], [3])", expected: "[1, 2, 3]" },
        { call: "union([], [])", expected: "[]", hidden: true },
        { call: "union([2, 2, 2], [])", expected: "[2]", hidden: true },
        { call: "union([-3, 0, 0], [-3, -1, 7, 7])", expected: "[-3, -1, 0, 7]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-1-few-comparisons",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [8, 11, 14, 2, 5],
      (int) => [int(7, 9), int(10, 12), int(13, 15), int(1, 3), int(4, 6)],
      ([p, q, r, s, t]) => ({
        explanation: {
          id: `Kedua elemen b (${s} dan ${t}) lebih kecil dari ${p}, jadi hanya ada 2 perbandingan. Sesudah itu b habis, dan sisa a disalin tanpa dibandingkan. Batas n + m - 1 = 4 adalah jumlah paling banyak, bukan jumlah yang selalu terjadi.`,
          en: `Both elements of b (${s} and ${t}) are smaller than ${p}, so there are only 2 comparisons. After that b is used up, and the rest of a is copied without comparing. The bound n + m - 1 = 4 is the largest possible count, not what always happens.`,
        },
        task: {
          type: "output",
          code: `const a = [${p}, ${q}, ${r}];
const b = [${s}, ${t}];
const result: number[] = [];
let i = 0;
let j = 0;
let comparisons = 0;
while (i < a.length && j < b.length) {
  comparisons++;
  if (a[i] <= b[j]) result.push(a[i++]);
  else result.push(b[j++]);
}
while (i < a.length) result.push(a[i++]);
while (j < b.length) result.push(b[j++]);
console.log(comparisons);
console.log(result.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "merge-sort-1-unsorted-input",
    prompt: {
      id: "Perhatikan isi kedua input. Tulis semua output program, satu baris per console.log().",
      en: "Look at the two inputs. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [6, 2, 3, 8],
      (int) => [int(6, 7), int(1, 2), int(3, 5), int(8, 9)],
      ([x, y, z, w]) => ({
        explanation: {
          id: `a tidak terurut. Merge hanya melihat elemen terdepan, jadi ${y} yang tersembunyi di belakang ${x} baru diambil sesudah ${x}. Hasilnya tidak terurut. Merge butuh kedua input yang sudah terurut.`,
          en: `a is not sorted. Merge only looks at the front elements, so ${y}, hidden behind ${x}, is taken only after ${x}. The result is not sorted. Merge needs two inputs that are already sorted.`,
        },
        task: {
          type: "output",
          code: `const a = [${x}, ${y}];
const b = [${z}, ${w}];
const result: number[] = [];
let i = 0;
let j = 0;
while (i < a.length && j < b.length) {
  if (a[i] <= b[j]) result.push(a[i++]);
  else result.push(b[j++]);
}
while (i < a.length) result.push(a[i++]);
while (j < b.length) result.push(b[j++]);
console.log(result.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "merge-sort-1-descending",
    prompt: {
      id: "Di sini kedua input terurut menurun. Tulis semua output program, satu baris per console.log().",
      en: "Here both inputs are sorted in descending order. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [18, 8, 14, 11, 3],
      (int) => [int(17, 19), int(7, 9), int(13, 15), int(10, 12), int(1, 5)],
      ([h, l, m, n, bottom]) => ({
        explanation: {
          id: `Dengan >=, elemen terdepan yang lebih besar diambil lebih dulu, sehingga hasilnya menurun: ${h} dari a, ${m} dan ${n} dari b, lalu ${l} dari a. Sisa b, yaitu ${bottom}, disalin paling akhir.`,
          en: `With >=, the larger front element is taken first, so the result is descending: ${h} from a, ${m} and ${n} from b, then ${l} from a. The rest of b, which is ${bottom}, is copied last.`,
        },
        task: {
          type: "output",
          code: `const a = [${h}, ${l}];
const b = [${m}, ${n}, ${bottom}];
const result: number[] = [];
let i = 0;
let j = 0;
while (i < a.length && j < b.length) {
  if (a[i] >= b[j]) result.push(a[i++]);
  else result.push(b[j++]);
}
while (i < a.length) result.push(a[i++]);
while (j < b.length) result.push(b[j++]);
console.log(result.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "merge-sort-1-one-loop",
    prompt: {
      id: "Versi ini memakai satu loop: elemen diambil dari a jika b sudah habis, atau jika a masih ada dan a[i] <= b[j]. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This version uses one loop: an element is taken from a if b is used up, or if a still has one and a[i] <= b[j]. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [2, 9, 4, 6],
      (int) => [int(1, 3), int(8, 9), int(4, 5), int(6, 7)],
      ([p, q, r, s]) => ({
        explanation: {
          id: `Urutan yang diambil: ${p} dari a, ${r} dan ${s} dari b, lalu ${q} dari a. Pada putaran keempat j sama dengan b.length, jadi bagian kiri || sudah benar dan b[j] tidak dibaca. Satu loop ini menggantikan loop utama dan loop sisa.`,
          en: `The values are taken in this order: ${p} from a, ${r} and ${s} from b, then ${q} from a. In the fourth turn j equals b.length, so the left side of || is already true and b[j] is not read. This single loop replaces the main loop and the leftover loops.`,
        },
        task: {
          type: "trace",
          code: `const a = [${p}, ${q}];
const b = [${r}, ${s}];
const result: number[] = [];
let i = 0;
let j = 0;
for (let k = 0; k < 4; k++) {
  if (j === b.length || (i < a.length && a[i] <= b[j])) result.push(a[i++]);
  else result.push(b[j++]);
  console.log(k);
}`,
          checkpoints: [
            { line: 9, visit: 2, variables: ["result", "i", "j"] },
            { line: 9, visit: 3, variables: ["result", "i", "j"] },
            { line: 9, visit: 4, variables: ["result", "i", "j"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "merge-sort-1-from-back",
    prompt: {
      id: "nums punya dua tempat kosong (berisi 0) di belakang untuk menampung b. Merge berjalan dari belakang: nilai terbesar ditulis lebih dulu di index k. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "nums has two free slots (holding 0) at the end to take b. The merge runs from the back: the largest value is written first at index k. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [1, 5, 9, 3, 7],
      (int) => [int(1, 2), int(5, 6), int(9, 12), int(3, 4), int(7, 8)],
      ([p, q, r, s, t]) => ({
        explanation: {
          id: `${r} ditulis di index 4, lalu ${t} dari b di index 3, lalu ${q} di index 2, dan ${s} di index 1. ${p} sudah di tempatnya. Karena menulis dari belakang, elemen nums yang belum dibaca tidak tertimpa.`,
          en: `${r} is written at index 4, then ${t} from b at index 3, then ${q} at index 2, and ${s} at index 1. ${p} is already in place. Writing from the back never overwrites an element of nums that was not read yet.`,
        },
        task: {
          type: "trace",
          code: `const nums = [${p}, ${q}, ${r}, 0, 0];
const b = [${s}, ${t}];
let i = 2;
let j = 1;
let k = 4;
while (j >= 0) {
  if (i >= 0 && nums[i] > b[j]) nums[k] = nums[i--];
  else nums[k] = b[j--];
  k--;
}`,
          checkpoints: [
            { line: 9, visit: 1, variables: ["nums", "i", "j"] },
            { line: 9, visit: 2, variables: ["nums", "i", "j"] },
            { line: 9, visit: 4, variables: ["nums", "i", "j"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "merge-sort-1-push-cost",
    prompt: {
      id: "b berisi dua kali lebih banyak elemen daripada a. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 5, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "b holds twice as many elements as a. Count only the console.log() calls when work(n) is called once. How many are there for n = 5, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Ketiga loop bersama-sama mencetak satu kali untuk setiap elemen yang masuk ke hasil. Itu n dari a dan 2n dari b, jadi 3n. Perbandingannya hanya n, tetapi elemen sisa tetap harus disalin.",
      en: "Together the three loops print once for every element that goes into the result. That is n from a and 2n from b, so 3n. There are only n comparisons, but the leftover elements still have to be copied.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  const b: number[] = [];
  for (let k = 0; k < n; k++) a.push(k);
  for (let k = n; k < 3 * n; k++) b.push(k);
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) console.log(a[i++]);
    else console.log(b[j++]);
  }
  while (i < a.length) console.log(a[i++]);
  while (j < b.length) console.log(b[j++]);
}`,
      call: "work(n)",
      n: 5,
      formula: "3n",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "merge-sort-1-or-condition",
    prompt: {
      id: "Kondisi loop utama salah ditulis dengan ||, bukan &&. Apa yang terjadi saat kode ini dijalankan?",
      en: "The main loop condition was wrongly written with || instead of &&. What happens when this code runs?",
    },
    code: `const a = [5];
const b = [1, 2];
const result: number[] = [];
let i = 0;
let j = 0;
while (i < a.length || j < b.length) {
  if (a[i] <= b[j]) result.push(a[i++]);
  else result.push(b[j++]);
}
console.log(result.join(" "));`,
    choices: [
      {
        prompt: { id: "Yang terjadi", en: "What happens" },
        options: [
          { id: "Program mencetak 1 2 5", en: "The program prints 1 2 5" },
          { id: "Loop tidak berhenti dan terus memasukkan undefined", en: "The loop never stops and keeps pushing undefined" },
          { id: "Error saat membaca b[2]", en: "An error when b[2] is read" },
          { id: "Program mencetak 1 2", en: "The program prints 1 2" },
        ],
      },
    ],
    explanation: {
      id: "Sesudah 1 dan 2 diambil, b[2] adalah undefined. Membacanya tidak error, dan 5 <= undefined bernilai false. Jadi undefined dimasukkan dan j naik terus, sementara i tetap 0. Loop utama harus memakai &&.",
      en: "After 1 and 2 are taken, b[2] is undefined. Reading it is no error, and 5 <= undefined is false. So undefined is pushed and j keeps rising, while i stays 0. The main loop must use &&.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "merge-sort-1-common",
    prompt: {
      id: "a dan b terurut naik dan boleh kosong atau berisi duplikat. Tulis common(a, b) yang mengembalikan array terurut naik berisi nilai yang ada di a dan juga di b, masing-masing tepat satu kali. Jika tidak ada, kembalikan array kosong. Pakai dua index seperti pada merge.",
      en: "a and b are sorted in ascending order and may be empty or contain duplicates. Write common(a, b), which returns an ascending array of the values found in both a and b, each exactly once. If there are none, return an empty array. Use two indexes as in a merge.",
    },
    starter: `function common(a: number[], b: number[]): number[] {
  const result: number[] = [];
  return result;
}`,
    solution: `function common(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] < b[j]) i++;
    else if (a[i] > b[j]) j++;
    else {
      if (result.at(-1) !== a[i]) result.push(a[i]);
      i++;
      j++;
    }
  }
  return result;
}`,
    explanation: {
      id: "Index pada nilai yang lebih kecil dinaikkan, karena nilai itu tidak mungkin muncul lagi di sisi lain. Kalau sama, simpan nilainya jika belum tersimpan, lalu naikkan keduanya. Sisa di akhir tidak punya pasangan, jadi tidak perlu loop sisa.",
      en: "Raise the index at the smaller value, because that value cannot appear on the other side any more. If they are equal, store the value if it is not stored yet, then raise both. What is left at the end has no partner, so there is no leftover loop.",
    },
    task: {
      type: "code",
      tests: [
        { call: "common([1, 3, 5, 7], [3, 4, 7])", expected: "[3, 7]" },
        { call: "common([2, 4], [1, 4, 9])", expected: "[4]" },
        { call: "common([], [1])", expected: "[]", hidden: true },
        { call: "common([2, 2, 2], [2, 2])", expected: "[2]", hidden: true },
        { call: "common([1, 2], [3, 4])", expected: "[]", hidden: true },
        { call: "common([-5, -1, 0], [-5, 0, 0])", expected: "[-5, 0]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-1-fix-index",
    prompt: {
      id: "merge(a, b) harus mengembalikan array baru terurut naik berisi semua elemen dari dua array yang terurut naik. Salah satu atau keduanya boleh kosong. Kode ini kadang salah urutan. Cari dan perbaiki bug-nya.",
      en: "merge(a, b) must return a new ascending array with all elements of two ascending arrays. Either or both may be empty. This code sometimes gets the order wrong. Find and fix the bug.",
    },
    starter: `function merge(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[i]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);
  return result;
}`,
    solution: `function merge(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);
  return result;
}`,
    explanation: {
      id: "Perbandingannya membaca b[i], padahal elemen terdepan b adalah b[j]. Tiap array punya index sendiri. Bug ini tidak terlihat selama i dan j kebetulan sama.",
      en: "The comparison reads b[i], but the front element of b is b[j]. Each array has its own index. The bug stays hidden while i and j happen to be equal.",
    },
    task: {
      type: "code",
      tests: [
        { call: "merge([1, 5], [2, 9])", expected: "[1, 2, 5, 9]" },
        { call: "merge([1, 2, 3], [0, 5])", expected: "[0, 1, 2, 3, 5]" },
        { call: "merge([], [4])", expected: "[4]", hidden: true },
        { call: "merge([4], [])", expected: "[4]", hidden: true },
        { call: "merge([3, 8, 9], [-1, 4, 6])", expected: "[-1, 3, 4, 6, 8, 9]", hidden: true },
      ],
    },
  },
];

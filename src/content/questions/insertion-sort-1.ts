import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "insertion-sort-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const insertionSort1: Question[] = [
  {
    ...base,
    id: "insertion-sort-1-each-round",
    prompt: predict,
    explanation: {
      id: "Setiap putaran menyisipkan a[i] ke bagian kiri yang sudah terurut. Elemen di kanan i belum disentuh. Baru pada putaran terakhir angka 1 pindah ke depan.",
      en: "Each round inserts a[i] into the sorted part on the left. The elements right of i are not touched yet. Only the last round moves the 1 to the front.",
    },
    task: {
      type: "output",
      code: `const a = [4, 2, 3, 1];
for (let i = 1; i < a.length; i++) {
  const key = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] > key) {
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = key;
  console.log(a.join(","));
}`,
    },
  },
  {
    ...base,
    id: "insertion-sort-1-shift-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "Saat menggeser, sebuah nilai sementara muncul dua kali di array. Nilai 4 aman karena disimpan di key. Ia baru ditulis kembali di index j + 1 setelah loop.",
      en: "While shifting, a value appears twice in the array for a while. The 4 is safe because it is stored in key. It is written back at index j + 1 only after the loop.",
    },
    task: {
      type: "trace",
      code: `const a = [3, 5, 8, 4];
const key = a[3];
let j = 2;
while (j >= 0 && a[j] > key) {
  a[j + 1] = a[j];
  j--;
}
a[j + 1] = key;`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["j", "a"] },
        { line: 5, visit: 2, variables: ["j", "a"] },
        { line: 8, visit: 1, variables: ["j", "a"] },
      ],
    },
  },
  {
    ...base,
    id: "insertion-sort-1-partial",
    prompt: {
      id: "Insertion sort menaik sudah selesai memproses i = 1 dan i = 2 pada [6, 2, 5, 1, 4]. Apa isi array sekarang?",
      en: "An ascending insertion sort has finished i = 1 and i = 2 on [6, 2, 5, 1, 4]. What does the array hold now?",
    },
    choices: [
      {
        prompt: { id: "Isi array", en: "Array contents" },
        options: [
          { id: "1, 2, 5, 6, 4", en: "1, 2, 5, 6, 4" },
          { id: "2, 5, 1, 4, 6", en: "2, 5, 1, 4, 6" },
          { id: "2, 5, 6, 1, 4", en: "2, 5, 6, 1, 4" },
          { id: "1, 2, 4, 5, 6", en: "1, 2, 4, 5, 6" },
        ],
      },
    ],
    explanation: {
      id: "Hanya tiga elemen pertama yang diurutkan: 6, 2, 5 menjadi 2, 5, 6. Angka 1 dan 4 belum disentuh. Berbeda dengan selection sort, bagian kiri belum tentu berisi nilai terkecil dari seluruh array.",
      en: "Only the first three elements are sorted: 6, 2, 5 becomes 2, 5, 6. The 1 and 4 are not touched yet. Unlike selection sort, the left part does not have to hold the smallest values of the whole array.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "insertion-sort-1-reversed-cost",
    prompt: {
      id: "Input work(n) terurut menurun tanpa nilai kembar. Hitung hanya pemanggilan console.log(), yaitu satu per pergeseran. Berapa jumlahnya untuk n = 5, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
      en: "The input in work(n) is in descending order with no duplicates. Count only the console.log() calls, one per shift. How many are there for n = 5, what is the formula for n ≥ 1, and how does it grow?",
    },
    explanation: {
      id: "Setiap key lebih kecil dari semua elemen di kirinya, jadi ia menggeser i elemen. Jumlahnya 1 + 2 + ... + (n - 1) = n(n - 1) / 2. Ini kasus terburuk; input yang sudah terurut tidak menggeser apa pun.",
      en: "Every key is smaller than all elements on its left, so it shifts i elements. The total is 1 + 2 + ... + (n - 1) = n(n - 1) / 2. This is the worst case; sorted input shifts nothing.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let i = n; i > 0; i--) a.push(i);
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      console.log("shift", a[j]);
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
}`,
      call: "work(n)",
      n: 5,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "insertion-sort-1-count-moves",
    prompt: predict,
    explanation: {
      id: "Kondisinya memakai >, bukan >=, jadi 3 yang kedua tidak menggeser 3 yang pertama. Hanya key 2 yang menggeser, yaitu melewati dua angka 3. Angka 1 tidak lebih besar dari 2, sehingga loop berhenti.",
      en: "The condition uses >, not >=, so the second 3 does not shift the first 3. Only the key 2 shifts, past both 3s. The 1 is not larger than 2, so the loop stops.",
    },
    task: {
      type: "output",
      code: `const a = [1, 3, 3, 2];
for (let i = 1; i < a.length; i++) {
  const key = a[i];
  let j = i - 1;
  let moves = 0;
  while (j >= 0 && a[j] > key) {
    a[j + 1] = a[j];
    j--;
    moves++;
  }
  a[j + 1] = key;
  console.log(key, moves);
}
console.log(a.join(","));`,
    },
  },
  {
    ...base,
    id: "insertion-sort-1-insert-last",
    prompt: {
      id: "Semua elemen values kecuali yang terakhir sudah terurut menaik. Tulis insertLast(values) yang memindahkan elemen terakhir ke posisi yang benar, langsung pada array itu. Kembalikan banyaknya elemen yang digeser ke kanan. Elemen yang sama dengan elemen terakhir tidak digeser. Untuk array kosong, kembalikan 0.",
      en: "All elements of values except the last are sorted in ascending order. Write insertLast(values), which moves the last element to its correct position on the array itself. Return how many elements were shifted to the right. Elements equal to the last one are not shifted. For an empty array, return 0.",
    },
    starter: `function insertLast(values: number[]): number {

}`,
    solution: `function insertLast(values: number[]): number {
  if (values.length === 0) return 0;
  const key = values[values.length - 1];
  let j = values.length - 2;
  let moves = 0;
  while (j >= 0 && values[j] > key) {
    values[j + 1] = values[j];
    j--;
    moves++;
  }
  values[j + 1] = key;
  return moves;
}`,
    explanation: {
      id: "Simpan elemen terakhir dulu, karena pergeseran pertama menimpanya. Periksa j >= 0 sebelum membaca values[j]. Setelah loop, posisi yang kosong ada di j + 1.",
      en: "Save the last element first, because the first shift overwrites it. Check j >= 0 before reading values[j]. After the loop, the free position is j + 1.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [insertLast(a), a])([1, 4, 6, 3])", expected: "[2, [1, 3, 4, 6]]" },
        { call: "((a) => [insertLast(a), a])([1, 2, 9])", expected: "[0, [1, 2, 9]]" },
        { call: "((a) => [insertLast(a), a])([])", expected: "[0, []]", hidden: true },
        { call: "((a) => [insertLast(a), a])([5])", expected: "[0, [5]]", hidden: true },
        { call: "((a) => [insertLast(a), a])([1, 2, 2, 2])", expected: "[0, [1, 2, 2, 2]]", hidden: true },
        { call: "((a) => [insertLast(a), a])([2, 3, -1])", expected: "[2, [-1, 2, 3]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "insertion-sort-1-landing",
    prompt: predict,
    ...varying(
      [50, 80, 3, 25],
      (int) => [int(40, 60), int(70, 90), int(1, 9), int(20, 30)],
      ([p, q, r, s]) => ({
        explanation: {
          id: `Yang dicetak adalah key dan index tempatnya mendarat, yaitu j + 1. ${q} tidak perlu pindah. ${r} lebih kecil dari semuanya, jadi j sampai -1 dan ia mendarat di index 0. ${s} melewati ${q} dan ${p}, tetapi berhenti di belakang ${r}.`,
          en: `Each line shows the key and the index where it lands, which is j + 1. ${q} does not need to move. ${r} is smaller than everything, so j reaches -1 and it lands at index 0. ${s} passes ${q} and ${p}, but stops behind ${r}.`,
        },
        task: {
          type: "output",
          code: `const a = [${p}, ${q}, ${r}, ${s}];
for (let i = 1; i < a.length; i++) {
  const key = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] > key) {
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = key;
  console.log(key, j + 1);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "insertion-sort-1-descending",
    prompt: predict,
    ...varying(
      [2, 9, 5],
      (int) => [int(1, 3), int(7, 9), int(4, 6)],
      ([low, high, mid]) => ({
        explanation: {
          id: `Kondisinya a[j] < key, jadi yang digeser adalah elemen yang lebih kecil. Hasilnya terurut menurun. Putaran pertama membawa ${high} ke depan, putaran kedua menyelipkan ${mid} di antara ${high} dan ${low}.`,
          en: `The condition is a[j] < key, so the smaller elements are shifted. The result is in descending order. The first round brings ${high} to the front, and the second slips ${mid} between ${high} and ${low}.`,
        },
        task: {
          type: "output",
          code: `const a = [${low}, ${high}, ${mid}];
for (let i = 1; i < a.length; i++) {
  const key = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] < key) {
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = key;
  console.log(a.join(" "));
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "insertion-sort-1-lost-key",
    prompt: predict,
    ...varying(
      [4, 7, 1],
      (int) => [int(4, 6), int(7, 9), int(1, 3)],
      ([x, y, z]) => ({
        explanation: {
          id: `Program ini tidak menyimpan key, ia terus membaca a[i]. Pergeseran pertama menimpa a[2] dengan ${y}, jadi ${z} hilang. Setelah itu ${x} dibandingkan dengan ${y}, bukan dengan ${z}, dan ${y} ditulis lagi di index 1.`,
          en: `This program does not save the key, it keeps reading a[i]. The first shift overwrites a[2] with ${y}, so ${z} is lost. After that ${x} is compared with ${y}, not with ${z}, and ${y} is written at index 1 again.`,
        },
        task: {
          type: "output",
          code: `const a = [${x}, ${y}, ${z}];
for (let i = 1; i < a.length; i++) {
  let j = i - 1;
  while (j >= 0 && a[j] > a[i]) {
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = a[i];
  console.log(a.join(" "));
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "insertion-sort-1-comparisons",
    prompt: {
      id: "comparisons menghitung berapa kali sebuah elemen dibandingkan dengan key. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "comparisons counts how many times an element is compared with key. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "Perbandingan yang menghentikan loop juga dihitung. Jadi setiap putaran minimal satu perbandingan, walau tidak ada yang digeser. Hanya key 4 yang butuh dua. Pada input yang hampir terurut, jumlahnya dekat dengan n.",
      en: "The comparison that stops the loop counts too. So every round makes at least one comparison, even when nothing shifts. Only the key 4 needs two. On almost sorted input the total stays close to n.",
    },
    task: {
      type: "trace",
      code: `const a = [2, 3, 5, 4, 6];
let comparisons = 0;
for (let i = 1; i < a.length; i++) {
  const key = a[i];
  let j = i - 1;
  while (j >= 0) {
    comparisons++;
    if (a[j] <= key) break;
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = key;
}`,
      checkpoints: [
        { line: 12, visit: 1, variables: ["j", "comparisons"] },
        { line: 12, visit: 3, variables: ["a", "j", "comparisons"] },
        { line: 12, visit: 4, variables: ["j", "comparisons"] },
      ],
    },
  },
  {
    ...base,
    id: "insertion-sort-1-swap-version",
    prompt: {
      id: "Versi ini tidak memakai key. Elemen baru ditukar dengan tetangga kirinya sampai pas. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This version has no key. The new element is swapped with its left neighbour until it fits. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [5, 8, 2],
      (int) => [int(4, 6), int(7, 9), int(1, 3)],
      ([x, y, z]) => ({
        explanation: {
          id: `Pada i = 1 tidak ada penukaran karena ${x} < ${y}. Pada i = 2, angka ${z} berjalan ke kiri, satu penukaran per langkah. Tidak seperti pergeseran dengan key, setiap kali satu penukaran selesai, tidak ada nilai kembar di array.`,
          en: `At i = 1 nothing is swapped because ${x} < ${y}. At i = 2, ${z} walks to the left, one swap per step. Unlike shifting with a key, the array holds no doubled value each time a swap is done.`,
        },
        task: {
          type: "trace",
          code: `const a = [${x}, ${y}, ${z}];
for (let i = 1; i < a.length; i++) {
  let j = i;
  while (j > 0 && a[j - 1] > a[j]) {
    const t = a[j];
    a[j] = a[j - 1];
    a[j - 1] = t;
    j--;
  }
}`,
          checkpoints: [
            { line: 8, visit: 1, variables: ["j", "a"] },
            { line: 8, visit: 2, variables: ["j", "a"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "insertion-sort-1-stable-ties",
    prompt: {
      id: "Data masuk berurutan: Ani 80, Budi 70, Citra 80, Dodi 70. Insertion sort mengurutkannya menaik berdasarkan nilai, dan nama ikut pindah bersama nilainya. Jawab untuk dua kondisi while.",
      en: "The records arrive in this order: Ani 80, Budi 70, Citra 80, Dodi 70. Insertion sort orders them ascending by score, and each name moves with its score. Answer for both while conditions.",
    },
    choices: [
      {
        prompt: { id: "Digeser jika nilainya > key", en: "Shift when the score is > key" },
        options: [
          { id: "Budi, Dodi, Ani, Citra", en: "Budi, Dodi, Ani, Citra" },
          { id: "Dodi, Budi, Citra, Ani", en: "Dodi, Budi, Citra, Ani" },
          { id: "Budi, Dodi, Citra, Ani", en: "Budi, Dodi, Citra, Ani" },
        ],
      },
      {
        prompt: { id: "Digeser jika nilainya >= key", en: "Shift when the score is >= key" },
        options: [
          { id: "Budi, Dodi, Ani, Citra", en: "Budi, Dodi, Ani, Citra" },
          { id: "Dodi, Budi, Ani, Citra", en: "Dodi, Budi, Ani, Citra" },
          { id: "Dodi, Budi, Citra, Ani", en: "Dodi, Budi, Citra, Ani" },
        ],
      },
    ],
    explanation: {
      id: "Dengan >, nilai yang sama tidak saling melewati, jadi urutan asli terjaga (stable). Dengan >=, setiap data baru melompati semua yang nilainya sama, sehingga urutan di antara nilai sama terbalik.",
      en: "With >, equal scores do not pass each other, so the original order is kept (stable). With >=, every new record jumps over all equal ones, so the order among equal scores is reversed.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "insertion-sort-1-shift-count",
    prompt: {
      id: "Insertion sort menaik dijalankan pada tiap array. Bandingkan banyaknya pergeseran.",
      en: "An ascending insertion sort runs on each array. Compare the number of shifts.",
    },
    choices: [
      {
        prompt: { id: "Pergeseran paling banyak", en: "Most shifts" },
        options: [
          { id: "[6, 1, 2, 3, 4, 5]", en: "[6, 1, 2, 3, 4, 5]" },
          { id: "[3, 2, 1, 4, 5, 6]", en: "[3, 2, 1, 4, 5, 6]" },
          { id: "[5, 6, 1, 2, 3, 4]", en: "[5, 6, 1, 2, 3, 4]" },
        ],
      },
      {
        prompt: { id: "Pergeseran paling sedikit", en: "Fewest shifts" },
        options: [
          { id: "[2, 1, 4, 3, 6, 5]", en: "[2, 1, 4, 3, 6, 5]" },
          { id: "[1, 2, 3, 4, 6, 5]", en: "[1, 2, 3, 4, 6, 5]" },
          { id: "[3, 2, 1, 4, 5, 6]", en: "[3, 2, 1, 4, 5, 6]" },
        ],
      },
    ],
    explanation: {
      id: "Satu pergeseran terjadi untuk tiap pasangan yang urutannya terbalik. [5, 6, 1, 2, 3, 4] punya 8 pasangan, lebih banyak dari 5 pada array yang diawali 6. Array dengan satu pasangan terbalik hanya butuh 1 pergeseran.",
      en: "There is one shift for every pair that is in the wrong order. [5, 6, 1, 2, 3, 4] has 8 such pairs, more than the 5 of the array that starts with 6. An array with one wrong pair needs only 1 shift.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "insertion-sort-1-sort-and-count",
    prompt: {
      id: "Tulis insertionSort(values) yang mengurutkan array itu menaik di tempat dengan insertion sort, lalu mengembalikan total pergeseran elemen. Elemen yang sama dengan key tidak digeser. Untuk array kosong, kembalikan 0.",
      en: "Write insertionSort(values), which sorts the array itself in ascending order with insertion sort and returns the total number of element shifts. Elements equal to key are not shifted. For an empty array, return 0.",
    },
    starter: `function insertionSort(values: number[]): number {
  return 0;
}`,
    solution: `function insertionSort(values: number[]): number {
  let shifts = 0;
  for (let i = 1; i < values.length; i++) {
    const key = values[i];
    let j = i - 1;
    while (j >= 0 && values[j] > key) {
      values[j + 1] = values[j];
      j--;
      shifts++;
    }
    values[j + 1] = key;
  }
  return shifts;
}`,
    explanation: {
      id: "Buat shifts di luar loop luar supaya tidak kembali ke 0 setiap putaran. Naikkan hanya di dalam while, karena di sanalah sebuah elemen digeser.",
      en: "Create shifts outside the outer loop so it does not go back to 0 every round. Raise it only inside the while loop, because that is where an element is shifted.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [insertionSort(a), a])([5, 2, 4])", expected: "[2, [2, 4, 5]]" },
        { call: "((a) => [insertionSort(a), a])([1, 2, 3])", expected: "[0, [1, 2, 3]]" },
        { call: "((a) => [insertionSort(a), a])([])", expected: "[0, []]", hidden: true },
        { call: "((a) => [insertionSort(a), a])([4, 3, 2, 1])", expected: "[6, [1, 2, 3, 4]]", hidden: true },
        { call: "((a) => [insertionSort(a), a])([2, 1, 2, 1])", expected: "[3, [1, 1, 2, 2]]", hidden: true },
        { call: "((a) => [insertionSort(a), a])([0, -3])", expected: "[1, [-3, 0]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "insertion-sort-1-fix-first",
    prompt: {
      id: "insertionSort(values) harus mengurutkan array itu menaik di tempat lalu mengembalikannya. Array boleh kosong, berisi duplikat, atau angka negatif. Kode ini kadang salah. Perbaiki.",
      en: "insertionSort(values) must sort the array itself in ascending order and return it. The array may be empty or contain duplicates or negative numbers. This code is sometimes wrong. Fix it.",
    },
    starter: `function insertionSort(values: number[]): number[] {
  for (let i = 1; i < values.length; i++) {
    const key = values[i];
    let j = i - 1;
    while (j > 0 && values[j] > key) {
      values[j + 1] = values[j];
      j--;
    }
    values[j + 1] = key;
  }
  return values;
}`,
    solution: `function insertionSort(values: number[]): number[] {
  for (let i = 1; i < values.length; i++) {
    const key = values[i];
    let j = i - 1;
    while (j >= 0 && values[j] > key) {
      values[j + 1] = values[j];
      j--;
    }
    values[j + 1] = key;
  }
  return values;
}`,
    explanation: {
      id: "Dengan j > 0, elemen di index 0 tidak pernah dibandingkan. Key yang lebih kecil darinya berhenti di index 1. Kondisi yang benar adalah j >= 0.",
      en: "With j > 0, the element at index 0 is never compared. A key smaller than it stops at index 1. The right condition is j >= 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "insertionSort([3, 1, 2])", expected: "[1, 2, 3]" },
        { call: "insertionSort([2, 6, 4])", expected: "[2, 4, 6]" },
        { call: "insertionSort([])", expected: "[]", hidden: true },
        { call: "insertionSort([9, 1])", expected: "[1, 9]", hidden: true },
        { call: "insertionSort([0, -2, 0, -7])", expected: "[-7, -2, 0, 0]", hidden: true },
      ],
    },
  },
];

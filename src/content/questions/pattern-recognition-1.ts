import type { Question } from "../types";

const base = { version: 1, level: "pattern-recognition-1" };
const which = { id: "Pendekatan", en: "Approach" };

export const patternRecognition1: Question[] = [
  {
    ...base,
    id: "pattern-recognition-1-parcels",
    prompt: {
      id: "Berat paket sudah diurutkan naik. Cari apakah ada dua paket berbeda yang beratnya berjumlah tepat sama dengan kapasitas sebuah loker. Waktu harus O(n) dan memori tambahan O(1). Pendekatan mana yang cocok?",
      en: "Parcel weights are already sorted in ascending order. Find whether two different parcels add up to exactly the capacity of a locker. Time must be O(n) and extra memory O(1). Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Simpan berat yang sudah dilihat di hash set", en: "Store the weights seen so far in a hash set" },
          { id: "Dua pointer dari kedua ujung", en: "Two pointers from both ends" },
          { id: "Coba semua pasangan paket", en: "Try every pair of parcels" },
          { id: "Breadth-first search", en: "Breadth-first search" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah data sudah terurut, mencari pasangan, dan memori O(1). Dua pointer dari kedua ujung memenuhi semuanya. Hash set juga O(n), tetapi memakai memori O(n).",
      en: "The clues are sorted data, a search for a pair and O(1) memory. Two pointers from both ends meet all of them. A hash set is also O(n) but uses O(n) memory.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "pattern-recognition-1-doors",
    prompt: {
      id: "Sebuah museum punya banyak ruang yang dihubungkan pintu dua arah. Cari jumlah pintu paling sedikit yang harus dilewati dari pintu masuk ke ruang lukisan. Pendekatan mana yang cocok?",
      en: "A museum has many rooms connected by two-way doors. Find the smallest number of doors you must pass to get from the entrance to the painting room. Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Depth-first search, lalu pakai jalur pertama yang ditemukan", en: "Depth-first search, then take the first path found" },
          { id: "Binary search pada nomor ruang", en: "Binary search on the room numbers" },
          { id: "Breadth-first search dari pintu masuk", en: "Breadth-first search from the entrance" },
          { id: "Prefix sum atas daftar ruang", en: "Prefix sums over the list of rooms" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah langkah paling sedikit saat setiap langkah berbiaya sama. BFS menjelajah lapis demi lapis, jadi pertama kali sampai berarti jalur terpendek. Jalur pertama dari DFS bisa jauh lebih panjang.",
      en: "The clue is the fewest steps when every step costs the same. BFS explores layer by layer, so the first arrival is a shortest path. The first path DFS finds can be much longer.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "pattern-recognition-1-meet",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Karena array terurut, jumlah yang terlalu kecil diperbaiki dengan menaikkan left, dan yang terlalu besar dengan menurunkan right. Pasangan yang diperiksa adalah 1+12, 3+12, 3+10, lalu 4+10 yang berjumlah 14.",
      en: "Because the array is sorted, a sum that is too small is fixed by raising left, and one that is too large by lowering right. The pairs checked are 1+12, 3+12, 3+10, then 4+10, which adds up to 14.",
    },
    task: {
      type: "output",
      code: `const weights = [1, 3, 4, 8, 10, 12];
let left = 0;
let right = weights.length - 1;
while (left < right) {
  const sum = weights[left] + weights[right];
  console.log(sum);
  if (sum === 14) break;
  if (sum < 14) left++;
  else right--;
}
console.log(left, right);`,
    },
  },
  {
    ...base,
    id: "pattern-recognition-1-sales",
    prompt: {
      id: "Sebuah toko punya catatan untung rugi harian yang tidak berubah lagi. Angkanya bisa negatif. Akan ada ribuan pertanyaan berbentuk: berapa total dari hari a sampai hari b? Pendekatan mana yang cocok?",
      en: "A shop has a record of daily profit and loss that no longer changes. The numbers can be negative. There will be thousands of questions of the form: what is the total from day a to day b? Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Bangun prefix sum sekali, lalu kurangkan dua entry", en: "Build prefix sums once, then subtract two entries" },
          { id: "Sliding window berukuran tetap", en: "A fixed size sliding window" },
          { id: "Simpan semua angka di heap", en: "Keep all the numbers in a heap" },
          { id: "Union find atas hari-hari", en: "Union find over the days" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah data tetap, banyak pertanyaan, dan jumlah sebuah rentang. Prefix sum menjawab tiap pertanyaan dalam O(1), juga untuk angka negatif. Panjang rentangnya berbeda-beda, jadi satu window berukuran tetap tidak cukup.",
      en: "The clues are fixed data, many questions and the sum of a range. Prefix sums answer each question in O(1), negative numbers included. The range lengths differ, so one fixed size window is not enough.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "pattern-recognition-1-folders",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: 'Nama folder ditumpuk, dan ".." membuang yang paling akhir masuk. Itu petunjuk stack: yang terakhir masuk, pertama keluar. Setelah "docs" dibuang, "img" berada tepat di atas "home".',
      en: 'Folder names pile up, and ".." removes the one added last. That is the clue for a stack: last in, first out. After "docs" is removed, "img" sits right on top of "home".',
    },
    task: {
      type: "trace",
      code: `const steps = ["home", "docs", "..", "img", "..", ".."];
const path: string[] = [];
for (const step of steps) {
  if (step === "..") {
    path.pop();
  } else {
    path.push(step);
  }
}`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["path"] },
        { line: 5, visit: 1, variables: ["path"] },
        { line: 7, visit: 3, variables: ["path"] },
        { line: 5, visit: 3, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "pattern-recognition-1-first-repeat",
    prompt: {
      id: "Pengunjung memindai kartu satu per satu. Tulis firstRepeat(ids) yang mengembalikan id pertama yang dipindai untuk kedua kalinya, menurut posisi pemindaian kedua itu. Kalau tidak ada yang berulang, kembalikan undefined. Solusimu harus O(n) rata-rata. Membandingkan setiap pasangan akan melewati batas operasi pada input besar.",
      en: "Visitors scan their cards one by one. Write firstRepeat(ids), which returns the first id that is scanned a second time, judged by where that second scan happens. Return undefined when nothing repeats. Your solution must be O(n) on average. Comparing every pair will exceed the operation limit on large input.",
    },
    starter: `function firstRepeat(ids: number[]): number | undefined {
  return ids[0];
}`,
    solution: `function firstRepeat(ids: number[]): number | undefined {
  const seen = new Set<number>();
  for (const id of ids) {
    if (seen.has(id)) return id;
    seen.add(id);
  }
  return undefined;
}`,
    explanation: {
      id: 'Petunjuknya adalah pertanyaan "sudah pernah lihat ini?" di setiap langkah. Set menjawabnya dalam O(1) rata-rata, dan loop berhenti pada pengulangan pertama.',
      en: 'The clue is the question "have I seen this before?" at every step. A Set answers it in O(1) on average, and the loop stops at the first repeat.',
    },
    task: {
      type: "code",
      tests: [
        { call: "firstRepeat([4, 7, 4, 7])", expected: "4" },
        { call: "firstRepeat([1, 2, 3])", expected: "undefined" },
        { call: "firstRepeat([5, 8, 8, 5])", expected: "8", hidden: true },
        { call: "[firstRepeat([]), firstRepeat([9])]", expected: "[undefined, undefined]", hidden: true },
        { call: "firstRepeat([0, -1, 0])", expected: "0", hidden: true },
        { call: "firstRepeat(Array.from({ length: 8000 }, (_, i) => i))", expected: "undefined", hidden: true },
      ],
    },
  },
];

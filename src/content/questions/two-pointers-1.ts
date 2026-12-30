import type { Question } from "../types";

const base = { version: 1, level: "two-pointers-1" };

export const twoPointers1: Question[] = [
  {
    ...base,
    id: "two-pointers-1-reverse",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    explanation: {
      id: "Setiap putaran menukar dua ujung, lalu kedua pointer bergerak ke tengah. Setelah baris 7 pada putaran pertama, 10 dan 50 sudah bertukar. Saat left dan right sama-sama 2, loop selesai dan elemen tengah tetap di tempatnya.",
      en: "Every turn swaps the two ends and then both pointers move inward. After line 7 in the first turn, 10 and 50 have changed places. When left and right are both 2 the loop ends, and the middle element stays where it is.",
    },
    task: {
      type: "trace",
      code: `const xs = [10, 20, 30, 40, 50];
let left = 0;
let right = xs.length - 1;
while (left < right) {
  const temp = xs[left];
  xs[left] = xs[right];
  xs[right] = temp;
  left++;
  right--;
}
console.log(xs);`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["left", "right", "xs"] },
        { line: 9, visit: 1, variables: ["left", "right"] },
        { line: 7, visit: 2, variables: ["left", "right", "xs"] },
      ],
    },
  },
  {
    ...base,
    id: "two-pointers-1-which-moves",
    prompt: {
      id: "Array urut naik [1, 3, 4, 8, 11]. Kita mencari dua elemen berbeda yang jumlahnya 7, dengan left mulai di awal dan right di akhir.",
      en: "Ascending array [1, 3, 4, 8, 11]. We look for two different elements that add up to 7, with left at the start and right at the end.",
    },
    choices: [
      {
        prompt: { id: "Setelah memeriksa 1 + 11", en: "After checking 1 + 11" },
        options: [
          { id: "left maju", en: "left moves right" },
          { id: "right mundur", en: "right moves left" },
          { id: "Keduanya bergerak", en: "Both move" },
        ],
      },
      {
        prompt: { id: "Banyak jumlah yang dihitung sampai ketemu", en: "Sums computed until the pair is found" },
        options: [
          { id: "2", en: "2" },
          { id: "10", en: "10" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "12 terlalu besar, dan pasangan lain dengan 11 pasti lebih besar lagi, jadi 11 boleh dibuang dengan menggeser right. Urutan jumlahnya 12, 9, 5, lalu 7, sehingga ada 4 jumlah.",
      en: "12 is too large, and any other pair with 11 is larger still, so 11 can be dropped by moving right. The sums are 12, 9, 5 and then 7, so 4 sums.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "two-pointers-1-mirror",
    prompt: {
      id: "Tulis isMirror(xs) yang mengembalikan true jika xs terbaca sama dari depan dan dari belakang. Array kosong dan array satu elemen menghasilkan true. Jangan ubah xs.",
      en: "Write isMirror(xs), which returns true when xs reads the same from the front and from the back. An empty array and a one element array give true. Do not change xs.",
    },
    starter: `function isMirror(xs: number[]): boolean {

}`,
    solution: `function isMirror(xs: number[]): boolean {
  let left = 0;
  let right = xs.length - 1;
  while (left < right) {
    if (xs[left] !== xs[right]) return false;
    left++;
    right--;
  }
  return true;
}`,
    explanation: {
      id: "Bandingkan kedua ujung lalu bergerak ke tengah. Satu pasangan yang berbeda sudah cukup untuk return false, tetapi true baru boleh dikembalikan setelah semua pasangan diperiksa.",
      en: "Compare the two ends and move inward. One pair that differs is enough to return false, but true may only be returned after all pairs are checked.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isMirror([1, 2, 1])", expected: "true" },
        { call: "isMirror([1, 2, 3])", expected: "false" },
        { call: "isMirror([])", expected: "true", hidden: true },
        { call: "isMirror([7])", expected: "true", hidden: true },
        { call: "isMirror([4, -1, -1, 4])", expected: "true", hidden: true },
        { call: "isMirror([1, 2, 3, 1])", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "two-pointers-1-walk",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "2 + 13 = 15 terlalu besar, jadi right mundur. 2 + 9 = 11 terlalu kecil, jadi left maju. 5 + 9 = 14 cocok, dan yang dicetak terakhir adalah indeksnya, yaitu 1 dan 3, bukan nilainya.",
      en: "2 + 13 = 15 is too large, so right moves left. 2 + 9 = 11 is too small, so left moves right. 5 + 9 = 14 matches, and the last line prints the indexes, 1 and 3, not the values.",
    },
    task: {
      type: "output",
      code: `const xs = [2, 5, 6, 9, 13];
let left = 0;
let right = xs.length - 1;
while (left < right) {
  const sum = xs[left] + xs[right];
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
    id: "two-pointers-1-has-pair",
    prompt: {
      id: "xs urut naik. Tulis hasPair(xs, target) yang mengembalikan true jika ada dua elemen pada posisi berbeda yang jumlahnya target, dan false jika tidak ada. Satu elemen tidak boleh dipakai dua kali. Waktunya harus lebih baik dari O(n²): ada test dengan 10000 nilai.",
      en: "xs is sorted in ascending order. Write hasPair(xs, target), which returns true when two elements at different positions add up to target, and false otherwise. One element cannot be used twice. It must be faster than O(n²): one test has 10000 values.",
    },
    starter: `function hasPair(xs: number[], target: number): boolean {

}`,
    solution: `function hasPair(xs: number[], target: number): boolean {
  let left = 0;
  let right = xs.length - 1;
  while (left < right) {
    const sum = xs[left] + xs[right];
    if (sum === target) return true;
    if (sum < target) left++;
    else right--;
  }
  return false;
}`,
    explanation: {
      id: "Jumlah yang terlalu kecil hanya bisa dibesarkan dengan memajukan left, dan yang terlalu besar dikecilkan dengan memundurkan right. Setiap langkah membuang satu elemen, jadi waktunya O(n). Kondisi left < right mencegah satu elemen dipakai dua kali.",
      en: "A sum that is too small can only grow by moving left, and one that is too large shrinks by moving right. Every step drops one element, so the time is O(n). The condition left < right stops one element from being used twice.",
    },
    task: {
      type: "code",
      tests: [
        { call: "hasPair([1, 4, 6, 10], 10)", expected: "true" },
        { call: "hasPair([1, 4, 6, 10], 8)", expected: "false" },
        { call: "hasPair([], 0)", expected: "false", hidden: true },
        { call: "hasPair([5], 10)", expected: "false", hidden: true },
        { call: "hasPair([3, 3], 6)", expected: "true", hidden: true },
        { call: "hasPair([-5, -2, 0, 4], -7)", expected: "true", hidden: true },
        {
          call: "(() => { const xs = []; for (let i = 0; i < 10000; i++) xs.push(i); return hasPair(xs, 19998); })()",
          expected: "false",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "two-pointers-1-unsorted",
    prompt: {
      id: "Function ini dirancang untuk array urut naik, tetapi diberi [8, 1, 5, 3] dengan target 6.",
      en: "This function is designed for an ascending array, but it gets [8, 1, 5, 3] with target 6.",
    },
    code: `function hasPair(xs: number[], target: number): boolean {
  let left = 0;
  let right = xs.length - 1;
  while (left < right) {
    const sum = xs[left] + xs[right];
    if (sum === target) return true;
    if (sum < target) left++;
    else right--;
  }
  return false;
}`,
    choices: [
      {
        prompt: { id: "Hasilnya", en: "The result" },
        options: [
          { id: "false, walaupun 1 + 5 = 6 ada", en: "false, although 1 + 5 = 6 exists" },
          { id: "true", en: "true" },
          { id: "Loop tidak pernah selesai", en: "The loop never ends" },
        ],
      },
    ],
    explanation: {
      id: "Semua jumlah dengan 8 terlalu besar, jadi right terus mundur sampai bertemu left di indeks 0. Elemen 8 tidak pernah dibuang. Alasan membuang elemen hanya berlaku kalau datanya urut.",
      en: "Every sum with 8 is too large, so right keeps moving until it meets left at index 0. The 8 is never dropped. The reason for dropping an element holds only when the data is sorted.",
    },
    task: { type: "choice", answers: [0] },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "two-pointers-1-pairs-visited",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [14, 23, 31, 47, 52, 66],
      (int) => [int(10, 19), int(20, 29), int(30, 39), int(40, 49), int(50, 59), int(60, 69)],
      ([a, b, c, d, e, f]) => ({
        explanation: {
          id: `Loop mencetak pasangan ${a} ${f}, ${b} ${e}, lalu ${c} ${d}. Setelah itu left = 3 dan right = 2. Keduanya sudah bersilangan, sehingga left < right salah. Pada panjang genap tidak ada elemen tengah, dan baris terakhir mencetak index 3 2, bukan 3 3.`,
          en: `The loop prints the pairs ${a} ${f}, ${b} ${e}, then ${c} ${d}. After that left = 3 and right = 2. They have crossed, so left < right is false. An even length has no middle element, and the last line prints the indexes 3 2, not 3 3.`,
        },
        task: {
          type: "output",
          code: `const xs = [${a}, ${b}, ${c}, ${d}, ${e}, ${f}];
let left = 0;
let right = xs.length - 1;
while (left < right) {
  console.log(xs[left], xs[right]);
  left++;
  right--;
}
console.log(left, right);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "two-pointers-1-same-element",
    prompt: {
      id: "Function ini mirip hasPair di pelajaran, tetapi kondisi loopnya left <= right. Array sudah urut naik.",
      en: "This function is like hasPair from the lesson, but its loop condition is left <= right. The array is sorted in ascending order.",
    },
    code: `function hasPair(xs: number[], target: number): boolean {
  let left = 0;
  let right = xs.length - 1;
  while (left <= right) {
    const sum = xs[left] + xs[right];
    if (sum === target) return true;
    if (sum < target) left++;
    else right--;
  }
  return false;
}
console.log(hasPair([2, 5, 9], 10));`,
    choices: [
      {
        prompt: { id: "Output program", en: "Program output" },
        options: [
          { id: "false", en: "false" },
          { id: "true", en: "true" },
          { id: "Error", en: "Error" },
        ],
      },
      {
        prompt: { id: "Banyak jumlah yang dihitung", en: "Number of sums computed" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "2 + 9 = 11 terlalu besar, lalu 2 + 5 = 7 terlalu kecil. Sekarang left dan right sama-sama 1. Kondisi <= masih benar, sehingga 5 + 5 = 10 dan hasilnya true, padahal angka 5 hanya ada satu. Karena itu kondisinya harus left < right.",
      en: "2 + 9 = 11 is too large, then 2 + 5 = 7 is too small. Now left and right are both 1. The condition <= still holds, so 5 + 5 = 10 and the result is true, although there is only one 5. That is why the condition must be left < right.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "two-pointers-1-squares",
    prompt: {
      id: "Array urut naik dan berisi angka negatif. Tulis semua output program, satu baris per console.log().",
      en: "The array is in ascending order and holds negative numbers. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [8, 2, 3, 6],
      (int) => [int(7, 9), int(1, 2), int(3, 4), int(5, 6)],
      ([p, q, r, s]) => ({
        explanation: {
          id: `Kuadrat terbesar selalu ada di salah satu ujung, jadi outputnya ${p * p}, ${s * s}, ${r * r}, lalu ${q * q}. Pada putaran terakhir left dan right menunjuk -${q} yang sama. Kondisi <= membuat elemen itu tetap dicetak, sedangkan < akan melewatkannya.`,
          en: `The largest square is always at one of the ends, so the output is ${p * p}, ${s * s}, ${r * r}, then ${q * q}. In the last turn left and right point at the same -${q}. The condition <= still prints that element, while < would skip it.`,
        },
        task: {
          type: "output",
          code: `const xs = [-${p}, -${q}, ${r}, ${s}];
let left = 0;
let right = xs.length - 1;
while (left <= right) {
  const a = xs[left] * xs[left];
  const b = xs[right] * xs[right];
  if (a > b) {
    console.log(a);
    left++;
  } else {
    console.log(b);
    right--;
  }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "two-pointers-1-partition",
    prompt: {
      id: "Program ini memindahkan angka genap ke depan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "This program moves the even numbers to the front. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    ...varying(
      [3, 8, 11, 12],
      (int) => [int(1, 4) * 2 + 1, int(1, 4) * 2, int(5, 8) * 2 + 1, int(5, 8) * 2],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Pada putaran pertama ${a} ganjil dan ${d} genap, jadi keduanya ditukar tanpa menggeser pointer. Lalu left maju melewati ${d} dan ${b}. Di index 2 ada ${c} yang ganjil, dan ujung kanan ${a} juga ganjil, sehingga right mundur sampai bertemu left. Tiap putaran hanya menjalankan satu cabang.`,
          en: `In the first turn ${a} is odd and ${d} is even, so they are swapped and no pointer moves. Then left moves past ${d} and ${b}. Index 2 holds the odd ${c}, and the right end ${a} is odd too, so right moves back until it meets left. Every turn runs only one branch.`,
        },
        task: {
          type: "trace",
          code: `const xs = [${a}, ${b}, ${c}, ${d}];
let left = 0;
let right = xs.length - 1;
while (left < right) {
  if (xs[left] % 2 === 0) {
    left++;
  } else if (xs[right] % 2 !== 0) {
    right--;
  } else {
    const temp = xs[left];
    xs[left] = xs[right];
    xs[right] = temp;
  }
}
console.log(xs);`,
          checkpoints: [
            { line: 12, visit: 1, variables: ["left", "right", "xs"] },
            { line: 6, visit: 2, variables: ["left", "right"] },
            { line: 8, visit: 1, variables: ["left", "right", "xs"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "two-pointers-1-skip-spaces",
    prompt: {
      id: "Program ini memeriksa apakah teks terbaca sama dari dua arah tanpa menghitung spasi. Tulis semua output program, satu baris per console.log().",
      en: "This program checks whether a text reads the same both ways, ignoring spaces. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [0, 2, 5],
      (int) => [int(0, 7), int(1, 3), int(4, 7)],
      ([i, j, k]) => {
        const x = "abcdefgh"[i];
        const y = "abcdefgh"[(i + j) % 8];
        const z = "abcdefgh"[(i + k) % 8];
        return {
          explanation: {
            id: `Spasi dilewati dengan menggeser hanya pointer yang menunjuknya, tanpa mencetak apa pun. Yang dibandingkan hanya ${x} dengan ${x} dan ${y} dengan ${y}. Huruf ${z} ada di tengah, di index 3, jadi loop berhenti saat left dan right sama-sama 3.`,
            en: `A space is skipped by moving only the pointer that points at it, and nothing is printed. The only comparisons are ${x} with ${x} and ${y} with ${y}. The letter ${z} is in the middle, at index 3, so the loop stops when left and right are both 3.`,
          },
          task: {
            type: "output",
            code: `const text = "${x}${y} ${z}${y}  ${x}";
let left = 0;
let right = text.length - 1;
while (left < right) {
  if (text[left] === " ") {
    left++;
  } else if (text[right] === " ") {
    right--;
  } else {
    console.log(text[left], text[right]);
    if (text[left] !== text[right]) break;
    left++;
    right--;
  }
}
console.log(left, right);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "two-pointers-1-descending",
    prompt: {
      id: "Array [15, 11, 8, 4, 1] urut turun. Kita mencari dua elemen berjumlah 12, dengan left di awal dan right di akhir. Pointer mana yang harus digeser ke tengah?",
      en: "The array [15, 11, 8, 4, 1] is in descending order. We look for two elements that add up to 12, with left at the start and right at the end. Which pointer must move toward the middle?",
    },
    choices: [
      {
        prompt: { id: "Kalau jumlahnya terlalu besar", en: "When the sum is too large" },
        options: [
          { id: "left++", en: "left++" },
          { id: "right--", en: "right--" },
          { id: "Keduanya", en: "Both" },
        ],
      },
      {
        prompt: { id: "Kalau jumlahnya terlalu kecil", en: "When the sum is too small" },
        options: [
          { id: "left++", en: "left++" },
          { id: "right--", en: "right--" },
          { id: "Keduanya", en: "Both" },
        ],
      },
    ],
    explanation: {
      id: "Pada array urut turun, nilai besar ada di kiri. Jumlah yang terlalu besar dikecilkan dengan left++, dan jumlah yang terlalu kecil dibesarkan dengan right--. Ini kebalikan dari array urut naik. Menghafal gerakannya tanpa melihat urutan data adalah kesalahan umum.",
      en: "In a descending array the large values are on the left. A sum that is too large shrinks with left++, and a sum that is too small grows with right--. This is the reverse of an ascending array. Memorizing the moves without looking at the order of the data is a common mistake.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "two-pointers-1-reverse-range",
    prompt: {
      id: "reverseRange(xs, from, to) harus membalik hanya elemen dari index from sampai index to (termasuk keduanya), langsung di xs. from dan to selalu index yang sah. Kalau from >= to, tidak ada yang berubah. Kode ini salah. Perbaiki.",
      en: "reverseRange(xs, from, to) must reverse only the elements from index from through index to (both included), inside xs itself. from and to are always valid indexes. When from >= to, nothing changes. This code is wrong. Fix it.",
    },
    starter: `function reverseRange(xs: number[], from: number, to: number): void {
  let left = from;
  let right = xs.length - 1 - from;
  while (left < right) {
    const temp = xs[left];
    xs[left] = xs[right];
    xs[right] = temp;
    left++;
    right--;
  }
}`,
    solution: `function reverseRange(xs: number[], from: number, to: number): void {
  let left = from;
  let right = to;
  while (left < right) {
    const temp = xs[left];
    xs[left] = xs[right];
    xs[right] = temp;
    left++;
    right--;
  }
}`,
    explanation: {
      id: "Pointer tidak harus mulai dari ujung array. Di sini keduanya mulai dari ujung bagian yang dibalik, jadi right = to. Rumus xs.length - 1 - from hanya kebetulan benar kalau bagian itu berada tepat di tengah array.",
      en: "Pointers do not have to start at the ends of the array. Here both start at the ends of the part to reverse, so right = to. The formula xs.length - 1 - from is only right by chance, when that part sits exactly in the middle of the array.",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => { reverseRange(a, 1, 3); return a; })([1, 2, 3, 4, 5, 6])", expected: "[1, 4, 3, 2, 5, 6]" },
        { call: "((a) => { reverseRange(a, 0, 2); return a; })([7, 8, 9])", expected: "[9, 8, 7]" },
        { call: "((a) => { reverseRange(a, 2, 2); return a; })([1, 2, 3, 4, 5, 6])", expected: "[1, 2, 3, 4, 5, 6]", hidden: true },
        { call: "((a) => { reverseRange(a, 0, 1); return a; })([4, 6, 8, 10])", expected: "[6, 4, 8, 10]", hidden: true },
        { call: "((a) => { reverseRange(a, 3, 1); return a; })([1, 2, 3, 4, 5])", expected: "[1, 2, 3, 4, 5]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "two-pointers-1-closest",
    prompt: {
      id: "Program ini mencari jumlah dua elemen yang paling dekat dengan target. Math.abs(x) memberi x tanpa tanda minus. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program looks for the sum of two elements closest to a target. Math.abs(x) gives x without its minus sign. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [0],
      (int) => [int(0, 30)],
      ([s]) => ({
        explanation: {
          id: `Jumlah pertama ${13 + 2 * s} berjarak 3 dari target ${10 + 2 * s}. Lalu ${8 + 2 * s} berjarak 2 dan ${11 + 2 * s} berjarak 1, sehingga best berubah dua kali. Pointer tetap digeser menurut sum dibanding target, bukan dibanding best.`,
          en: `The first sum ${13 + 2 * s} is 3 away from the target ${10 + 2 * s}. Then ${8 + 2 * s} is 2 away and ${11 + 2 * s} is 1 away, so best changes twice. The pointers still move by comparing sum with the target, not with best.`,
        },
        task: {
          type: "trace",
          code: `const xs = [${1 + s}, ${4 + s}, ${7 + s}, ${12 + s}];
let left = 0;
let right = xs.length - 1;
let best = xs[left] + xs[right];
while (left < right) {
  const sum = xs[left] + xs[right];
  if (Math.abs(sum - ${10 + 2 * s}) < Math.abs(best - ${10 + 2 * s})) best = sum;
  if (sum < ${10 + 2 * s}) left++;
  else right--;
}
console.log(best);`,
          checkpoints: [
            { line: 7, visit: 1, variables: ["left", "right", "best"] },
            { line: 7, visit: 2, variables: ["left", "right", "best"] },
            { line: 7, visit: 3, variables: ["left", "right", "best"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "two-pointers-1-max-area",
    prompt: {
      id: "heights berisi tinggi beberapa dinding yang berjarak 1. Luas air di antara dinding i dan j (i < j) adalah (j - i) dikali tinggi yang lebih pendek. Tulis maxArea(heights) yang mengembalikan luas terbesar. Kurang dari dua dinding menghasilkan 0. Mulai dari kedua ujung, lalu geser dinding yang lebih pendek. Waktunya harus O(n): ada test dengan 10000 dinding.",
      en: "heights holds the heights of walls that stand 1 apart. The water area between walls i and j (i < j) is (j - i) times the shorter height. Write maxArea(heights), which returns the largest area. Fewer than two walls give 0. Start at both ends, then move the shorter wall. It must run in O(n): one test has 10000 walls.",
    },
    starter: `function maxArea(heights: number[]): number {
  return 0;
}`,
    solution: `function maxArea(heights: number[]): number {
  let left = 0;
  let right = heights.length - 1;
  let best = 0;
  while (left < right) {
    const area = (right - left) * Math.min(heights[left], heights[right]);
    best = Math.max(best, area);
    if (heights[left] < heights[right]) left++;
    else right--;
  }
  return best;
}`,
    explanation: {
      id: "Luas dibatasi dinding yang lebih pendek. Kalau dinding yang lebih tinggi digeser, lebarnya berkurang dan tingginya tidak bisa naik melebihi dinding pendek itu. Jadi dinding pendek aman dibuang, dan setiap langkah membuang satu dinding.",
      en: "The area is limited by the shorter wall. Moving the taller one makes the width smaller, and the height can never rise above that short wall. So the short wall is safe to drop, and every step drops one wall.",
    },
    task: {
      type: "code",
      tests: [
        { call: "maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])", expected: "49" },
        { call: "maxArea([4, 4])", expected: "4" },
        { call: "[maxArea([]), maxArea([5])]", expected: "[0, 0]", hidden: true },
        { call: "maxArea([2, 1])", expected: "1", hidden: true },
        { call: "maxArea([1, 100, 100, 1])", expected: "100", hidden: true },
        { call: "maxArea(Array.from({ length: 10000 }, () => 1))", expected: "9999", hidden: true },
      ],
    },
  },
];

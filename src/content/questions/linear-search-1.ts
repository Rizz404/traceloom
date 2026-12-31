import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "linear-search-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const linearSearch1: Question[] = [
  {
    ...base,
    id: "linear-search-1-last-seen",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Loop ini tidak berhenti saat menemukan 7, jadi found ditimpa setiap kali ada yang cocok. Nilainya berubah dari -1 menjadi 1, lalu 3. Itu sebabnya hasil akhirnya indeks cocok yang terakhir.",
      en: "This loop does not stop when it finds 7, so found is overwritten on every match. It goes from -1 to 1 and then to 3. That is why the result is the index of the last match.",
    },
    task: {
      type: "trace",
      code: `const xs = [4, 7, 2, 7, 5];
let found = -1;
for (let i = 0; i < xs.length; i++) {
  if (xs[i] === 7) {
    found = i;
  }
}
console.log(found);`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["i", "found"] },
        { line: 5, visit: 2, variables: ["i", "found"] },
        { line: 8, visit: 1, variables: ["found"] },
      ],
    },
  },
  {
    ...base,
    id: "linear-search-1-early-false",
    prompt: {
      id: "has seharusnya mengembalikan true jika target ada di xs. Apa yang terjadi?",
      en: "has should return true when target is in xs. What happens?",
    },
    code: `function has(xs: number[], target: number): boolean {
  for (const x of xs) {
    if (x === target) {
      return true;
    } else {
      return false;
    }
  }
  return false;
}`,
    choices: [
      {
        prompt: { id: "Hasil has([3, 8, 9], 8)", en: "Result of has([3, 8, 9], 8)" },
        options: [
          { id: "true", en: "true" },
          { id: "false", en: "false" },
          { id: "undefined", en: "undefined" },
        ],
      },
      {
        prompt: { id: "Elemen yang diperiksa", en: "Elements that are checked" },
        options: [
          { id: "Hanya 3", en: "Only 3" },
          { id: "3 dan 8", en: "3 and 8" },
          { id: "3, 8, dan 9", en: "3, 8 and 9" },
        ],
      },
    ],
    explanation: {
      id: "Pada putaran pertama, 3 tidak sama dengan 8, sehingga else langsung menjalankan return false. Elemen lain tidak pernah dilihat. return false harus berada setelah loop.",
      en: "In the first turn 3 is not 8, so the else runs return false at once. The other elements are never looked at. return false belongs after the loop.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "linear-search-1-first-above",
    prompt: {
      id: "Tulis firstAbove(xs, limit) yang mengembalikan indeks pertama yang nilainya lebih besar dari limit. Nilai yang sama dengan limit tidak dihitung. Jika tidak ada, atau xs kosong, kembalikan -1.",
      en: "Write firstAbove(xs, limit), which returns the first index whose value is greater than limit. A value equal to limit does not count. If there is none, or xs is empty, return -1.",
    },
    starter: `function firstAbove(xs: number[], limit: number): number {

}`,
    solution: `function firstAbove(xs: number[], limit: number): number {
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] > limit) return i;
  }
  return -1;
}`,
    explanation: {
      id: "Kembalikan indeks begitu kondisi terpenuhi, sehingga yang didapat pasti yang pertama. return -1 diletakkan setelah loop, karena baru di situ kamu tahu tidak ada yang cocok.",
      en: "Return the index as soon as the condition holds, so you get the first one. return -1 goes after the loop, because only there do you know that nothing matched.",
    },
    task: {
      type: "code",
      tests: [
        { call: "firstAbove([2, 9, 4, 12], 5)", expected: "1" },
        { call: "firstAbove([1, 2, 3], 9)", expected: "-1" },
        { call: "firstAbove([], 0)", expected: "-1", hidden: true },
        { call: "firstAbove([5, 5, 6, 6], 5)", expected: "2", hidden: true },
        { call: "firstAbove([-8, -3, -1], -4)", expected: "1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "linear-search-1-count-checks",
    prompt: predict,
    explanation: {
      id: "Untuk 8, pencarian berhenti setelah 2 perbandingan. Untuk 5, yang tidak ada, keempat elemen diperiksa. checks tidak direset, jadi nilainya 2 lalu 2 + 4 = 6.",
      en: "For 8 the search stops after 2 comparisons. For 5, which is missing, all four elements are checked. checks is never reset, so it is 2 and then 2 + 4 = 6.",
    },
    task: {
      type: "output",
      code: `let checks = 0;
function indexOf(xs: number[], target: number): number {
  for (let i = 0; i < xs.length; i++) {
    checks++;
    if (xs[i] === target) return i;
  }
  return -1;
}
const xs = [6, 8, 1, 8];
console.log(indexOf(xs, 8), checks);
const missing = indexOf(xs, 5);
console.log(missing, checks);`,
    },
  },
  {
    ...base,
    id: "linear-search-1-cost",
    prompt: {
      id: "find memeriksa xs dari indeks 0 dan berhenti pada kecocokan pertama. xs berisi n nilai.",
      en: "find checks xs from index 0 and stops at the first match. xs holds n values.",
    },
    code: `function find(xs: number[], target: number): number {
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] === target) return i;
  }
  return -1;
}`,
    choices: [
      {
        prompt: { id: "Perbandingan jika target tidak ada", en: "Comparisons when target is missing" },
        options: [
          { id: "1", en: "1" },
          { id: "Sekitar setengah n", en: "About half of n" },
          { id: "n", en: "n" },
        ],
      },
      {
        prompt: { id: "Waktu pada best case", en: "Time in the best case" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
    ],
    explanation: {
      id: "Untuk yakin target tidak ada, setiap elemen harus dibandingkan, jadi n kali. Best case terjadi saat target ada di indeks 0: satu perbandingan, berapa pun n.",
      en: "To be sure the target is missing, every element must be compared, so n times. The best case is a target at index 0: one comparison, whatever n is.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "linear-search-1-first-and-last",
    prompt: {
      id: "Tulis firstAndLast(xs, target) yang mengembalikan [indeks pertama, indeks terakhir] dari target di xs. Jika target tidak ada, kembalikan [-1, -1]. Jika hanya muncul sekali, kedua indeksnya sama. xs tidak harus urut.",
      en: "Write firstAndLast(xs, target), which returns [first index, last index] of target in xs. If target is missing, return [-1, -1]. If it appears only once, both indexes are the same. xs does not have to be sorted.",
    },
    starter: `function firstAndLast(xs: number[], target: number): number[] {

}`,
    solution: `function firstAndLast(xs: number[], target: number): number[] {
  let first = -1;
  let last = -1;
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] !== target) continue;
    if (first === -1) first = i;
    last = i;
  }
  return [first, last];
}`,
    explanation: {
      id: "Satu scan cukup: first hanya diisi saat masih -1, sedangkan last selalu ditimpa. Kesalahan yang sering terjadi adalah berhenti pada kecocokan pertama, sehingga last tidak pernah diperbarui.",
      en: "One scan is enough: first is set only while it is still -1, and last is always overwritten. A common mistake is to stop at the first match, so last is never updated.",
    },
    task: {
      type: "code",
      tests: [
        { call: "firstAndLast([3, 5, 3, 3, 1], 3)", expected: "[0, 3]" },
        { call: "firstAndLast([1, 2], 7)", expected: "[-1, -1]" },
        { call: "firstAndLast([], 1)", expected: "[-1, -1]", hidden: true },
        { call: "firstAndLast([9], 9)", expected: "[0, 0]", hidden: true },
        { call: "firstAndLast([-2, 0, -2], -2)", expected: "[0, 2]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "linear-search-1-last-skips-first",
    prompt: predict,
    ...varying(
      [2, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Scan dari belakang menemukan ${b} di index 3 dan ${c} di index 2. Untuk ${a}, hasilnya -1 padahal ${a} ada di index 0: \`i > 0\` berhenti sebelum index 0 diperiksa.`,
          en: `The scan from the back finds ${b} at index 3 and ${c} at index 2. For ${a} the result is -1 although ${a} is at index 0: \`i > 0\` stops before index 0 is checked.`,
        },
        task: {
          type: "output",
          code: `function lastIndex(xs: number[], target: number): number {
  for (let i = xs.length - 1; i > 0; i--) {
    if (xs[i] === target) return i;
  }
  return -1;
}
const xs = [${a}, ${b}, ${c}, ${b}];
console.log(lastIndex(xs, ${b}));
console.log(lastIndex(xs, ${a}));
console.log(lastIndex(xs, ${c}));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "linear-search-1-zero-is-found",
    prompt: predict,
    ...varying(
      [4, 6, 11],
      (int) => [int(1, 4), int(5, 8), int(9, 12)],
      ([a, b, c]) => ({
        explanation: {
          id: `${c} ada di index 2, jadi dicetak found 2. ${a} ada di index 0, tetapi 0 > 0 bernilai salah, jadi program mencetak missing padahal nilainya ada. 0 memang tidak ada. Cek yang benar adalah i >= 0 atau membandingkan dengan -1.`,
          en: `${c} is at index 2, so found 2 is printed. ${a} is at index 0, but 0 > 0 is false, so the program prints missing although the value is there. 0 really is missing. The right check is i >= 0 or a comparison with -1.`,
        },
        task: {
          type: "output",
          code: `function indexOf(xs: number[], target: number): number {
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] === target) return i;
  }
  return -1;
}
function report(target: number): void {
  const i = indexOf([${a}, ${b}, ${c}], target);
  if (i > 0) console.log("found", i);
  else console.log("missing");
}
report(${c});
report(${a});
report(0);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "linear-search-1-parallel-lookup",
    prompt: predict,
    ...varying(
      [4, 8, 12],
      (int) => [int(3, 6), int(7, 9), int(10, 14)],
      ([p, m, late]) => ({
        explanation: {
          id: `Kedua data dihubungkan lewat index yang sama. milk ada di index 1, jadi ${m}. tea ada di index 0 dan 2, dan pencarian berhenti di yang pertama, jadi ${p}, bukan ${late}. rice tidak ada, jadi 0.`,
          en: `The two lists of data are linked by the same index. milk is at index 1, so ${m}. tea is at indexes 0 and 2, and the search stops at the first, so ${p}, not ${late}. rice is missing, so 0.`,
        },
        task: {
          type: "output",
          code: `const names = ["tea", "milk", "tea"];
const prices = [${p}, ${m}, ${late}];
function priceOf(name: string): number {
  for (let i = 0; i < names.length; i++) {
    if (names[i] === name) return prices[i];
  }
  return 0;
}
console.log(priceOf("milk"));
console.log(priceOf("tea"));
console.log(priceOf("rice"));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "linear-search-1-first-without-break",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 6, 11],
      (int) => [int(1, 4), int(5, 9), int(10, 14)],
      ([a, t, b]) => ({
        explanation: {
          id: `Cocok pertama ada di index 1. Loop tidak berhenti, tetapi syarat found === -1 hanya benar sekali, jadi found tetap 1 sementara count terus naik sampai 3. Tanpa syarat itu, found akan berisi index terakhir, yaitu 4.`,
          en: `The first match is at index 1. The loop does not stop, but the condition found === -1 is true only once, so found stays 1 while count keeps rising to 3. Without that condition found would hold the last index, 4.`,
        },
        task: {
          type: "trace",
          code: `const xs = [${a}, ${t}, ${b}, ${t}, ${t}];
let found = -1;
let count = 0;
for (let i = 0; i < xs.length; i++) {
  if (xs[i] === ${t}) {
    count++;
    if (found === -1) found = i;
  }
}
console.log(found, count);`,
          checkpoints: [
            { line: 6, visit: 1, variables: ["i", "found", "count"] },
            { line: 6, visit: 2, variables: ["i", "found", "count"] },
            { line: 10, visit: 1, variables: ["found", "count"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "linear-search-1-backward-while",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 3, 6, 8, 1],
      (int) => [int(1, 2), int(3, 4), int(5, 6), int(7, 9), int(0, 2)],
      ([a, b, c, d, p]) => {
        const xs = [a, b, c, d];
        return {
          explanation: {
            id: `Loop pertama mundur sampai xs[i] sama dengan ${xs[p]}, jadi berhenti di i = ${p}. Loop kedua mencari 0 yang tidak ada, sehingga j turun sampai -1. Syarat j >= 0 dicek lebih dulu, dan && tidak mengecek sisi kanan kalau sisi kiri salah, jadi xs[-1] tidak pernah dibaca.`,
            en: `The first loop walks back until xs[i] equals ${xs[p]}, so it stops at i = ${p}. The second loop looks for 0, which is missing, so j falls to -1. The condition j >= 0 is checked first, and && skips the right side when the left side is false, so xs[-1] is never read.`,
          },
          task: {
            type: "trace",
            code: `const xs = [${a}, ${b}, ${c}, ${d}];
let i = xs.length - 1;
while (i >= 0 && xs[i] !== ${xs[p]}) {
  i--;
}
console.log(i);
let j = xs.length - 1;
while (j >= 0 && xs[j] !== 0) {
  j--;
}
console.log(j);`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["i"] },
              { line: 6, visit: 1, variables: ["i"] },
              { line: 9, visit: 4, variables: ["i", "j"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "linear-search-1-missing-as-index",
    prompt: {
      id: "Target yang dicari tidak ada. Jawab kedua pertanyaan.",
      en: "The target searched for is missing. Answer both questions.",
    },
    code: `function indexOf(xs: number[], target: number): number {
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] === target) return i;
  }
  return -1;
}
const xs = [7, 2, 9];
const i = indexOf(xs, 4);
console.log(xs[i]);`,
    choices: [
      {
        prompt: { id: "Hasil console.log(xs[i])", en: "Result of console.log(xs[i])" },
        options: [
          { id: "9", en: "9" },
          { id: "-1", en: "-1" },
          { id: "undefined", en: "undefined" },
          { id: "Error saat dijalankan", en: "A runtime error" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang tepat", en: "The right fix" },
        options: [
          { id: "Mulai loop dari index 1", en: "Start the loop at index 1" },
          { id: "Kembalikan 0 kalau tidak ketemu", en: "Return 0 when not found" },
          { id: "Cetak hanya jika i !== -1", en: "Print only if i !== -1" },
        ],
      },
    ],
    explanation: {
      id: "indexOf mengembalikan -1. Array tidak punya elemen di index -1, jadi xs[-1] bernilai undefined tanpa error. Kesalahan ini mudah lolos, jadi cek dulu i !== -1. Mengembalikan 0 tidak membantu, karena 0 adalah index elemen pertama.",
      en: "indexOf returns -1. The array has no element at index -1, so xs[-1] is undefined without an error. The mistake slips by easily, so check i !== -1 first. Returning 0 does not help, because 0 is the index of the first element.",
    },
    task: { type: "choice", answers: [2, 2] },
  },
  {
    ...base,
    id: "linear-search-1-early-break",
    prompt: {
      id: "has seharusnya mengembalikan true jika target ada di xs. Penulisnya menambahkan break agar pencarian cepat berhenti. Jawab kedua pertanyaan.",
      en: "has should return true when target is in xs. Its author added a break so that the search stops sooner. Answer both questions.",
    },
    code: `function has(xs: number[], target: number): boolean {
  for (const x of xs) {
    if (x === target) return true;
    if (x > target) break;
  }
  return false;
}`,
    choices: [
      {
        prompt: { id: "Panggilan yang hasilnya salah", en: "The call with a wrong result" },
        options: [
          { id: "has([2, 5, 8], 5)", en: "has([2, 5, 8], 5)" },
          { id: "has([2, 5, 8], 4)", en: "has([2, 5, 8], 4)" },
          { id: "has([9, 3, 4], 3)", en: "has([9, 3, 4], 3)" },
          { id: "has([1, 6, 7], 9)", en: "has([1, 6, 7], 9)" },
        ],
      },
      {
        prompt: { id: "break itu aman jika", en: "That break is safe if" },
        options: [
          { id: "xs urut dari kecil ke besar", en: "xs is sorted from small to large" },
          { id: "Nilai di xs tidak ada yang kembar", en: "xs has no repeated values" },
          { id: "target bernilai positif", en: "target is positive" },
        ],
      },
    ],
    explanation: {
      id: "Pada data 9 di depan, 9 lebih besar dari target 3, sehingga break berjalan sebelum 3 diperiksa. Berhenti lebih awal hanya benar kalau semua nilai sesudahnya pasti lebih besar lagi, yaitu saat data urut. Linear search biasa tidak butuh data urut.",
      en: "In the data that starts with 9, 9 is greater than the target 3, so break runs before 3 is checked. Stopping early is only right when every later value is surely greater still, which means sorted data. A plain linear search needs no sorted data.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "linear-search-1-fix-overwrite",
    prompt: {
      id: "has seharusnya mengembalikan true jika target ada di mana saja di xs, dan false jika tidak ada atau xs kosong. Cari dan perbaiki bug-nya.",
      en: "has should return true when target is anywhere in xs, and false when it is missing or xs is empty. Find and fix the bug.",
    },
    starter: `function has(xs: number[], target: number): boolean {
  let found = false;
  for (let i = 0; i < xs.length; i++) {
    found = xs[i] === target;
  }
  return found;
}`,
    solution: `function has(xs: number[], target: number): boolean {
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] === target) return true;
  }
  return false;
}`,
    explanation: {
      id: "found ditimpa di setiap putaran, jadi hasilnya hanya menggambarkan elemen terakhir. Begitu cocok, langsung return. Cara lain: hanya ubah found saat cocok, jangan pernah mengembalikannya ke false.",
      en: "found is overwritten in every turn, so the result only describes the last element. Return as soon as there is a match. Another way: change found only on a match, and never set it back to false.",
    },
    task: {
      type: "code",
      tests: [
        { call: "has([4, 7, 2], 7)", expected: "true" },
        { call: "has([4, 7, 2], 5)", expected: "false" },
        { call: "has([], 1)", expected: "false", hidden: true },
        { call: "has([9, 3, 3], 9)", expected: "true", hidden: true },
        { call: "has([1, 6], 6)", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "linear-search-1-second-index",
    prompt: {
      id: "Tulis secondIndex(xs, target) yang mengembalikan indeks kemunculan kedua target di xs. Jika target muncul kurang dari dua kali, atau xs kosong, kembalikan -1.",
      en: "Write secondIndex(xs, target), which returns the index of the second time target appears in xs. If target appears fewer than two times, or xs is empty, return -1.",
    },
    starter: `function secondIndex(xs: number[], target: number): number {

}`,
    solution: `function secondIndex(xs: number[], target: number): number {
  let seen = 0;
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] === target) {
      seen++;
      if (seen === 2) return i;
    }
  }
  return -1;
}`,
    explanation: {
      id: "Hitung berapa kali target sudah ditemukan, dan kembalikan index saat hitungannya menjadi 2. Kemunculan pertama tidak menghentikan loop. Kesalahan umum adalah mengembalikan index terakhir, yang salah kalau target muncul tiga kali.",
      en: "Count how often target has been found, and return the index when the count becomes 2. The first appearance does not stop the loop. A common mistake is to return the last index, which is wrong when target appears three times.",
    },
    task: {
      type: "code",
      tests: [
        { call: "secondIndex([5, 2, 5, 5], 5)", expected: "2" },
        { call: "secondIndex([1, 2, 3], 2)", expected: "-1" },
        { call: "secondIndex([], 4)", expected: "-1", hidden: true },
        { call: "secondIndex([7, 7], 7)", expected: "1", hidden: true },
        { call: "secondIndex([3, 1, 1, 3], 3)", expected: "3", hidden: true },
      ],
    },
  },
];

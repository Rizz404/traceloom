import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "big-o-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const sizes = {
  id: "a berisi n elemen dan b berisi m elemen. n dan m tidak saling bergantung. includes bisa memeriksa seluruh array. Pilih Big O waktu yang paling ketat untuk worst case.",
  en: "a has n elements and b has m elements. n and m do not depend on each other. includes may check the whole array. Pick the tightest worst case time Big O.",
};
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const bigO2: Question[] = [
  {
    ...base,
    id: "big-o-2-add-multiply",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 5, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 5, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Loop pertama berdiri sendiri dan memberi n. Loop bersarang memberi n x n. Keduanya berurutan, jadi dijumlahkan: n² + n, yaitu O(n²). Kesalahan umum adalah mengalikan ketiga loop menjadi n³.",
      en: "The first loop stands alone and gives n. The nested loops give n x n. They run in sequence, so they add up: n² + n, which is O(n²). A common mistake is to multiply all three loops into n³.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    console.log("load", i);
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      console.log("pair", i, j);
    }
  }
}`,
      call: "work(n)",
      n: 5,
      formula: "n^2+n",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "big-o-2-two-inputs",
    prompt: {
      id: "a berisi n elemen dan b berisi m elemen. n dan m tidak saling bergantung. Pilih Big O waktu yang paling ketat untuk tiap fungsi.",
      en: "a has n elements and b has m elements. n and m do not depend on each other. Pick the tightest time Big O for each function.",
    },
    code: `function inSequence(a: number[], b: number[]): void {
  for (const x of a) console.log(x);
  for (const y of b) console.log(y);
}

function nested(a: number[], b: number[]): void {
  for (const x of a) {
    for (const y of b) console.log(x, y);
  }
}`,
    choices: [
      { prompt: { id: "inSequence", en: "inSequence" }, options: options("O(n)", "O(n + m)", "O(n · m)", "O(n²)") },
      { prompt: { id: "nested", en: "nested" }, options: options("O(n²)", "O(n + m)", "O(n · m)", "O(m)") },
    ],
    explanation: {
      id: "Loop yang berurutan dijumlahkan menjadi O(n + m). Loop bersarang dikalikan menjadi O(n · m). Menulis O(n²) berarti menganggap m sama dengan n, padahal keduanya bisa sangat berbeda.",
      en: "Loops in sequence add up to O(n + m). Nested loops multiply to O(n · m). Writing O(n²) assumes m equals n, while the two can be very different.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "big-o-2-hidden-includes",
    prompt: sizes,
    code: `function countShared(a: number[], b: number[]): number {
  let shared = 0;
  for (const x of a) {
    if (b.includes(x)) shared++;
  }
  return shared;
}`,
    choices: [{ prompt: { id: "Big O", en: "Big O" }, options: options("O(n)", "O(n + m)", "O(m)", "O(n · m)") }],
    explanation: {
      id: "Hanya ada satu loop yang terlihat, tetapi includes adalah loop tersembunyi atas b. Untuk setiap dari n elemen, sampai m elemen diperiksa, jadi O(n · m).",
      en: "Only one loop is visible, but includes is a hidden loop over b. For each of the n elements, up to m elements are checked, so it is O(n · m).",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "big-o-2-hidden-slice",
    prompt: {
      id: "slice(0, end) membuat array baru berisi salinan elemen dari index 0 sampai sebelum end. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "slice(0, end) makes a new array with copies of the elements from index 0 up to, not including, end. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setiap slice menyalin i + 1 elemen, jadi total salinan adalah 1, 3, 6, lalu 10. Satu baris di dalam loop bisa bekerja sebanyak n elemen, sehingga total kerjanya O(n²), bukan O(n).",
      en: "Each slice copies i + 1 elements, so the total copied is 1, 3, 6 and then 10. One line inside a loop can handle up to n elements, so the total work is O(n²), not O(n).",
    },
    task: {
      type: "trace",
      code: `const items = [5, 8, 2, 9];
let copied = 0;
for (let i = 0; i < items.length; i++) {
  const part = items.slice(0, i + 1);
  copied += part.length;
}`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["i", "copied"] },
        { line: 5, visit: 3, variables: ["part", "copied"] },
        { line: 5, visit: 4, variables: ["i", "copied"] },
      ],
    },
  },
  {
    ...base,
    id: "big-o-2-small-input",
    prompt: predict,
    explanation: {
      id: "linear melakukan 2n + 100 langkah dan quadratic n² langkah. Di n = 5 yang kuadratik jauh lebih sedikit: 25 melawan 110. Di n = 20 urutannya terbalik. Big O yang lebih rendah menang untuk n besar, belum tentu untuk n kecil.",
      en: "linear does 2n + 100 steps and quadratic does n². At n = 5 the quadratic one does far fewer: 25 against 110. At n = 20 the order flips. A lower Big O wins for large n, not necessarily for small n.",
    },
    task: {
      type: "output",
      code: `function linear(n: number): number {
  return 2 * n + 100;
}
function quadratic(n: number): number {
  return n * n;
}
console.log(linear(5), quadratic(5));
console.log(linear(20), quadratic(20));`,
    },
  },
  {
    ...base,
    id: "big-o-2-combined",
    prompt: sizes,
    code: `function score(a: number[], b: number[]): number {
  let total = 0;
  for (const x of a) {
    for (let k = 0; k < 100; k++) total += x;
  }
  for (const y of b) {
    if (b.includes(y * 2)) total++;
  }
  return total;
}`,
    choices: [
      { prompt: { id: "Big O", en: "Big O" }, options: options("O(n + m)", "O(n + m²)", "O(n · m²)", "O(n · m)") },
    ],
    explanation: {
      id: "Bagian pertama melakukan 100n langkah, yaitu O(n). Bagian kedua memanggil includes atas b sebanyak m kali, yaitu O(m²). Keduanya berurutan sehingga dijumlahkan, dan tidak ada yang bisa dibuang karena n dan m tidak saling bergantung.",
      en: "The first part does 100n steps, which is O(n). The second part calls includes on b m times, which is O(m²). They run in sequence so they add up, and neither can be dropped because n and m are independent.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "big-o-2-two-sizes-output",
    prompt: predict,
    ...varying(
      [500, 3],
      (int) => [int(200, 900), int(2, 5)],
      ([n, m]) => ({
        explanation: {
          id: `Tiap baris berisi n + m, n x m, lalu n x n. Di baris pertama, n x m = ${n * m} jauh lebih kecil daripada n² = ${n * n}. Di baris kedua ukurannya ditukar: n + m dan n x m tetap sama, tetapi n² tinggal ${m * m}. Jadi O(n · m) tidak boleh diganti O(n²).`,
          en: `Each line holds n + m, n x m and then n x n. On the first output line, n x m = ${n * m} is far smaller than n² = ${n * n}. On the second the sizes are swapped: n + m and n x m stay the same, but n² is only ${m * m}. So O(n · m) must not be replaced by O(n²).`,
        },
        task: {
          type: "output",
          code: `function report(n: number, m: number): void {
  console.log(n + m, n * m, n * n);
}
report(${n}, ${m});
report(${m}, ${n});`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "big-o-2-count-checks",
    prompt: predict,
    ...varying(
      [2, 1, 3],
      (int) => [int(1, 5), int(0, 3), int(0, 3)],
      ([start, i, j]) => {
        const b = [start, start + 3, start + 6, start + 9];
        return {
          explanation: {
            id: `contains berhenti begitu nilainya ketemu. ${b[i]} ketemu pada perbandingan ke-${i + 1}. 0 tidak ada, jadi keempat elemen diperiksa dan checks menjadi ${i + 5}. ${b[j]} menambah ${j + 1} lagi, menjadi ${i + j + 6}. Untuk n target dan m elemen di b, worst case-nya O(n · m), yaitu saat tidak ada target yang ada di b.`,
            en: `contains stops as soon as the value is found. ${b[i]} is found at comparison number ${i + 1}. 0 is missing, so all four elements are checked and checks becomes ${i + 5}. ${b[j]} adds ${j + 1} more, giving ${i + j + 6}. With n targets and m elements in b, the worst case is O(n · m), when none of the targets is in b.`,
          },
          task: {
            type: "output",
            code: `let checks = 0;
function contains(items: number[], target: number): boolean {
  for (const item of items) {
    checks++;
    if (item === target) return true;
  }
  return false;
}
const b = [${b.join(", ")}];
for (const x of [${b[i]}, 0, ${b[j]}]) {
  const found = contains(b, x);
  console.log(found, checks);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "big-o-2-growing-includes",
    prompt: {
      id: "seen.push(x) menambahkan x di akhir array seen. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "seen.push(x) adds x at the end of the array seen. Fill in the variables right after the given line has run. Write an array like [1, 2].",
    },
    ...varying(
      [2, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `work menjumlahkan panjang seen sebelum tiap pencarian, yaitu batas atas perbandingan includes. Jadi work menjadi 0, lalu 1, 3, dan 5. ${a} yang kedua tidak ditambahkan lagi. Biaya includes mengikuti panjang array yang dicari. Kalau semua nilai berbeda, seen terus memanjang dan total kerjanya O(n²).`,
          en: `work adds up the length of seen before each search, which is the most comparisons includes can make. So work becomes 0, then 1, 3 and 5. The second ${a} is not added again. The cost of includes follows the length of the array being searched. If all values differ, seen keeps growing and the total work is O(n²).`,
        },
        task: {
          type: "trace",
          code: `const items = [${a}, ${b}, ${a}, ${c}];
const seen: number[] = [];
let work = 0;
for (const x of items) {
  work += seen.length;
  if (!seen.includes(x)) seen.push(x);
}
console.log(work);`,
          checkpoints: [
            { line: 6, visit: 2, variables: ["seen", "work"] },
            { line: 5, visit: 3, variables: ["x", "work"] },
            { line: 6, visit: 4, variables: ["seen", "work"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "big-o-2-hidden-call",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 4, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 4, what is the exact formula, and how does it grow?",
    },
    ...varying(
      [2],
      (int) => [int(1, 30)],
      ([tail]) => ({
        explanation: {
          id: `work hanya terlihat punya satu loop atas n, tetapi setiap panggilan pairs(n) mencetak n x n baris. Loop di work mengalikannya menjadi n³, lalu loop terakhir menambah ${tail}. Totalnya n³ + ${tail}, yaitu ${64 + tail} untuk n = 4: O(n³).`,
          en: `work seems to have only one loop over n, but each call to pairs(n) prints n x n lines. The loop in work multiplies that into n³, and the last loop adds ${tail}. The total is n³ + ${tail}, which is ${64 + tail} for n = 4: O(n³).`,
        },
        task: {
          type: "complexity",
          code: `function pairs(n: number): void {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) console.log(i, j);
  }
}
function work(n: number): void {
  for (let r = 0; r < n; r++) pairs(n);
  for (let k = 0; k < ${tail}; k++) console.log("end", k);
}`,
          call: "work(n)",
          n: 4,
          formula: `n^3+${tail}`,
          growth: "cubic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "big-o-2-slower-term",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 8, what is the exact formula, and how does it grow?",
    },
    ...varying(
      [5],
      (int) => [int(2, 30)],
      ([tail]) => ({
        explanation: {
          id: `Bagian pertama memberi n x floor(log n), bagian kedua n², dan loop terakhir ${tail}. Untuk n = 8 hasilnya 24 + 64 + ${tail} = ${88 + tail}. Suku n² tumbuh paling cepat, jadi n log n dan ${tail} dibuang: O(n²).`,
          en: `The first part gives n x floor(log n), the second n², and the last loop ${tail}. For n = 8 that is 24 + 64 + ${tail} = ${88 + tail}. The n² term grows fastest, so n log n and ${tail} are dropped: O(n²).`,
        },
        task: {
          type: "complexity",
          code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    for (let size = n; size > 1; size = Math.floor(size / 2)) console.log(size);
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) console.log(i, j);
  }
  for (let k = 0; k < ${tail}; k++) console.log("end", k);
}`,
          call: "work(n)",
          n: 8,
          formula: `n*floor(log n)+n^2+${tail}`,
          growth: "quadratic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "big-o-2-two-inner-loops",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 7, what is the exact formula, and how does it grow?",
    },
    ...varying(
      [3],
      (int) => [int(1, 30)],
      ([tail]) => ({
        explanation: {
          id: `Di dalam loop luar ada dua loop yang berurutan, jadi dijumlahkan dulu: n + n = 2n. Baru dikalikan n putaran luar: 2n². Ditambah ${tail}, hasilnya ${98 + tail} untuk n = 7. Itu O(n²), bukan O(n³), karena kedua loop dalam tidak saling bersarang.`,
          en: `Inside the outer loop there are two loops in sequence, so add them first: n + n = 2n. Then multiply by the n outer turns: 2n². Adding ${tail} gives ${98 + tail} for n = 7. That is O(n²), not O(n³), because the two inner loops are not nested in each other.`,
        },
        task: {
          type: "complexity",
          code: `function work(n: number): void {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) console.log("left", i, j);
    for (let k = 0; k < n; k++) console.log("right", i, k);
  }
  for (let t = 0; t < ${tail}; t++) console.log("end", t);
}`,
          call: "work(n)",
          n: 7,
          formula: `2n^2+${tail}`,
          growth: "quadratic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "big-o-2-fixed-size",
    prompt: {
      id: "a berisi n elemen. includes bisa memeriksa seluruh array. Pilih Big O waktu yang paling ketat untuk worst case tiap fungsi.",
      en: "a has n elements. includes may check the whole array. Pick the tightest worst case time Big O for each function.",
    },
    code: `function small(a: number[]): void {
  for (const x of a) {
    if ([1, 2, 3].includes(x)) console.log(x);
  }
}

function digits(a: number[]): void {
  for (let k = 0; k < 10; k++) {
    if (a.includes(k)) console.log(k);
  }
}

function opposites(a: number[]): void {
  for (const x of a) {
    if (a.includes(-x)) console.log(x);
  }
}`,
    choices: ["small", "digits", "opposites"].map((name) => ({
      prompt: { id: name, en: name },
      options: options("O(1)", "O(n)", "O(n²)"),
    })),
    explanation: {
      id: "Biaya includes mengikuti array yang dicari. Di small array itu selalu 3 elemen, jadi totalnya O(n). Di digits, includes mencari di a tetapi hanya 10 kali: 10n, yaitu O(n). Di opposites, includes atas a berjalan n kali: O(n²).",
      en: "The cost of includes follows the array being searched. In small that array always has 3 elements, so the total is O(n). In digits, includes searches a but only 10 times: 10n, which is O(n). In opposites, includes on a runs n times: O(n²).",
    },
    task: { type: "choice", answers: [1, 1, 2] },
  },
  {
    ...base,
    id: "big-o-2-move-out",
    prompt: {
      id: "a berisi n elemen dan b berisi m elemen. n dan m tidak saling bergantung. b.slice() menyalin seluruh b. Pilih Big O waktu yang paling ketat untuk tiap fungsi. Anggap satu console.log() berbiaya O(1).",
      en: "a has n elements and b has m elements. n and m do not depend on each other. b.slice() copies all of b. Pick the tightest time Big O for each function. Treat one console.log() as O(1).",
    },
    code: `function inside(a: number[], b: number[]): void {
  for (const x of a) {
    const copy = b.slice();
    console.log(x, copy.length);
  }
}

function before(a: number[], b: number[]): void {
  const copy = b.slice();
  for (const x of a) {
    console.log(x, copy.length);
  }
}`,
    choices: ["inside", "before"].map((name) => ({
      prompt: { id: name, en: name },
      options: options("O(n)", "O(n + m)", "O(n · m)", "O(m)"),
    })),
    explanation: {
      id: "Kedua fungsi mencetak hal yang sama. Di inside, b disalin ulang pada setiap putaran, jadi n kali m: O(n · m). Di before, b disalin sekali lalu a dilewati, jadi O(n + m). Memindahkan baris mahal ke luar loop mengubah perkalian menjadi penjumlahan.",
      en: "Both functions print the same things. In inside, b is copied again in every turn, so n times m: O(n · m). In before, b is copied once and then a is walked, so O(n + m). Moving the costly line out of the loop turns a product into a sum.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "big-o-2-pair-sum",
    prompt: {
      id: "Tulis pairSum(a, b) yang mengembalikan jumlah x * y untuk setiap x di a dan setiap y di b. Jika salah satu array kosong, kembalikan 0. Usahakan waktunya O(n + m), bukan O(n · m). Petunjuk: (1 + 2) * (3 + 4) sama dengan jumlah keempat hasil kalinya.",
      en: "Write pairSum(a, b), which returns the sum of x * y for every x in a and every y in b. If either array is empty, return 0. Aim for O(n + m) time, not O(n · m). Hint: (1 + 2) * (3 + 4) equals the sum of all four products.",
    },
    starter: `function pairSum(a: number[], b: number[]): number {

}`,
    solution: `function pairSum(a: number[], b: number[]): number {
  let sumA = 0;
  for (const x of a) sumA += x;
  let sumB = 0;
  for (const y of b) sumB += y;
  return sumA * sumB;
}`,
    explanation: {
      id: "Setiap x dikalikan dengan semua y, jadi hasilnya sama dengan jumlah a dikali jumlah b. Dua loop berurutan cukup: O(n + m). Loop bersarang juga benar hasilnya, tetapi O(n · m).",
      en: "Every x is multiplied with every y, so the result equals the sum of a times the sum of b. Two loops in sequence are enough: O(n + m). Nested loops also give the right result, but cost O(n · m).",
    },
    task: {
      type: "code",
      tests: [
        { call: "pairSum([1, 2], [3, 4])", expected: "21" },
        { call: "pairSum([5], [2, 2, 2])", expected: "30" },
        { call: "pairSum([], [1, 2])", expected: "0", hidden: true },
        { call: "pairSum([-1, 1], [7, 8])", expected: "0", hidden: true },
        { call: "pairSum([2, 3], [-4])", expected: "-20", hidden: true },
      ],
    },
  },
];

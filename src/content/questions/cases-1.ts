import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "cases-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const search = `function find(items: number[], target: number): number {
  for (let i = 0; i < items.length; i++) {
    if (items[i] === target) return i;
  }
  return -1;
}`;

export const cases1: Question[] = [
  {
    ...base,
    id: "cases-1-best-worst",
    prompt: {
      id: "items berisi n angka berbeda, dan n besar. Satu perbandingan adalah satu kali items[i] === target dijalankan. Berapa perbandingan pada best case dan worst case?",
      en: "items holds n different numbers, and n is large. One comparison is one run of items[i] === target. How many comparisons happen in the best case and in the worst case?",
    },
    code: search,
    choices: [
      { prompt: { id: "Best case", en: "Best case" }, options: options("0", "1", "n / 2", "n") },
      { prompt: { id: "Worst case", en: "Worst case" }, options: options("1", "n / 2", "n", "n²") },
    ],
    explanation: {
      id: "Best case terjadi saat target ada di index 0, jadi cukup 1 perbandingan. Worst case terjadi saat target ada di posisi terakhir atau tidak ada, jadi n perbandingan. Keduanya memakai ukuran input n yang sama, hanya isinya yang berbeda.",
      en: "The best case is when the target is at index 0, so 1 comparison is enough. The worst case is when the target is last or absent, so n comparisons. Both use the same input size n, only the contents differ.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "cases-1-steps",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "7 ada di depan sehingga hanya perlu 1 langkah. 4 ada di posisi terakhir dan 5 tidak ada, jadi keduanya 4 langkah. Target yang tidak ada tetap membuat seluruh array diperiksa.",
      en: "7 is at the front, so it takes 1 step. 4 is last and 5 is absent, so both take 4 steps. A missing target still makes the whole array get checked.",
    },
    task: {
      type: "output",
      code: `function steps(items: number[], target: number): number {
  let count = 0;
  for (const item of items) {
    count++;
    if (item === target) break;
  }
  return count;
}
const items = [7, 3, 9, 4];
console.log(steps(items, 7));
console.log(steps(items, 4));
console.log(steps(items, 5));`,
    },
  },
  {
    ...base,
    id: "cases-1-not-small-n",
    prompt: {
      id: "Linear search mencari target dari depan di array berisi n elemen. Mana deskripsi best case yang benar?",
      en: "A linear search looks for a target from the front of an array with n elements. Which describes the best case correctly?",
    },
    choices: [
      {
        prompt: { id: "Best case", en: "Best case" },
        options: [
          { id: "Array hanya berisi 1 elemen", en: "The array has only 1 element" },
          { id: "Array kosong", en: "The array is empty" },
          {
            id: "Untuk n berapa pun, target ada di elemen pertama",
            en: "For any n, the target is the first element",
          },
          { id: "Komputernya paling cepat", en: "The computer is the fastest one" },
        ],
      },
    ],
    explanation: {
      id: "Best, average, dan worst case membandingkan input yang ukurannya sama. Kita tidak boleh memilih n kecil. Pertanyaannya: untuk n tertentu, isi input mana yang membuat kerja paling sedikit.",
      en: "Best, average and worst case compare inputs of the same size. We may not pick a small n. The question is: for a given n, which contents cause the least work.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "cases-1-trace-search",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Perbandingan dihitung sebelum dicek, dan loop berhenti begitu 8 ditemukan di index 2. Jadi ada 3 perbandingan, bukan 5. 8 yang kedua tidak pernah diperiksa.",
      en: "Each comparison is counted before the check, and the loop stops as soon as 8 is found at index 2. So there are 3 comparisons, not 5. The second 8 is never checked.",
    },
    task: {
      type: "trace",
      code: `const items = [6, 1, 8, 2, 8];
let checks = 0;
let found = -1;
for (let i = 0; i < items.length; i++) {
  checks++;
  if (items[i] === 8) {
    found = i;
    break;
  }
}
console.log(found, checks);`,
      checkpoints: [
        { line: 5, visit: 2, variables: ["i", "checks", "found"] },
        { line: 7, visit: 1, variables: ["i", "checks", "found"] },
        { line: 11, visit: 1, variables: ["checks", "found"] },
      ],
    },
  },
  {
    ...base,
    id: "cases-1-worst-pairs",
    prompt: {
      id: "Semua angka di items berbeda, jadi ini worst case untuk hasDuplicate. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "All numbers in items are different, so this is the worst case for hasDuplicate. Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Tanpa angka kembar, return true tidak pernah tercapai, jadi setiap pasangan diperiksa sekali. Jumlahnya (n - 1) + (n - 2) + ... + 0 = n(n - 1) / 2, yaitu 15 untuk n = 6, dan tumbuh kuadratik.",
      en: "Without equal numbers, return true is never reached, so every pair is checked once. The count is (n - 1) + (n - 2) + ... + 0 = n(n - 1) / 2, which is 15 for n = 6, and it grows quadratically.",
    },
    task: {
      type: "complexity",
      code: `function hasDuplicate(items: number[]): boolean {
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      console.log("compare", i, j);
      if (items[i] === items[j]) return true;
    }
  }
  return false;
}
function work(n: number): void {
  const items: number[] = [];
  for (let k = 0; k < n; k++) items.push(k);
  hasDuplicate(items);
}`,
      call: "work(n)",
      n: 6,
      formula: "n(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "cases-1-average",
    prompt: {
      id: "Linear search dijalankan pada 7 angka berbeda. Anggap target pasti ada, dan setiap posisi sama mungkinnya. Jawab kedua pertanyaan.",
      en: "A linear search runs on 7 different numbers. Assume the target is always present and every position is equally likely. Answer both questions.",
    },
    code: search,
    choices: [
      {
        prompt: { id: "Rata-rata banyaknya perbandingan", en: "Average number of comparisons" },
        options: options("3", "3.5", "4", "7"),
      },
      {
        prompt: { id: "Pernyataan yang benar", en: "The true statement" },
        options: [
          { id: "Big O selalu berarti worst case", en: "Big O always means the worst case" },
          {
            id: "Big O bisa dipakai untuk menggambarkan best, average, maupun worst case",
            en: "Big O can describe the best, the average or the worst case",
          },
          { id: "Best case selalu ditulis O(1)", en: "The best case is always written O(1)" },
        ],
      },
    ],
    explanation: {
      id: "Rata-ratanya (1 + 2 + 3 + 4 + 5 + 6 + 7) / 7 = 4, dan angka ini hanya berlaku dengan asumsi tadi. Case menentukan input mana yang dibahas, sedangkan Big O adalah batas pertumbuhan yang bisa dipasang pada case mana pun.",
      en: "The average is (1 + 2 + 3 + 4 + 5 + 6 + 7) / 7 = 4, and it only holds under that assumption. The case says which inputs we discuss, while Big O is a growth bound that can be put on any case.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "cases-1-frequent-target",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [5, 3],
      (int) => [int(4, 8), int(2, 7)],
      ([size, often]) => {
        const items = Array.from({ length: size }, (_, i) => 10 + 3 * i);
        const first = items[0];
        const last = items[size - 1];
        const front = [...Array<number>(often).fill(first), last];
        const back = [...Array<number>(often).fill(last), first];
        return {
          explanation: {
            id: `Kedua baris output berasal dari ${often + 1} pencarian pada data yang sama. Saat target depan sering dicari, totalnya ${often} x 1 + ${size} = ${often + size}. Saat target belakang sering dicari, totalnya ${often} x ${size} + 1 = ${often * size + 1}. Rata-rata bergantung pada target mana yang sering muncul, bukan hanya pada datanya.`,
            en: `Both output lines come from ${often + 1} searches on the same data. When the front target is asked for often, the total is ${often} x 1 + ${size} = ${often + size}. When the back target is asked for often, it is ${often} x ${size} + 1 = ${often * size + 1}. The average depends on which targets show up often, not only on the data.`,
          },
          task: {
            type: "output",
            code: `function comparisons(items: number[], target: number): number {
  for (let i = 0; i < items.length; i++) {
    if (items[i] === target) return i + 1;
  }
  return items.length;
}
function total(items: number[], targets: number[]): number {
  let sum = 0;
  for (const target of targets) sum += comparisons(items, target);
  return sum;
}
const items = [${items.join(", ")}];
console.log(total(items, [${front.join(", ")}]));
console.log(total(items, [${back.join(", ")}]));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "cases-1-sorted-is-worst",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [6, 3, 4],
      (int) => [int(5, 7), int(2, 3), int(1, 20)],
      ([size, at, low]) => {
        const sorted = Array.from({ length: size }, (_, i) => low + 2 * i);
        const swapped = (p: number) => sorted.map((x, i) => (i === p - 1 ? sorted[p] : i === p ? sorted[p - 1] : x));
        return {
          explanation: {
            id: `Loop berhenti pada pasangan pertama yang urutannya salah. Output pertama ${size - 1}: data sudah urut, break tidak pernah jalan, jadi ini worst case. Output kedua 1: pasangan pertama sudah salah, ini best case. Output ketiga ${at}: pasangan yang salah ada di perbandingan ke-${at}.`,
            en: `The loop stops at the first pair in the wrong order. The first output is ${size - 1}: the data is already sorted, break never runs, so this is the worst case. The second output is 1: the first pair is already wrong, the best case. The third output is ${at}: the wrong pair is at comparison number ${at}.`,
          },
          task: {
            type: "output",
            code: `function check(items: number[]): number {
  let checks = 0;
  for (let i = 1; i < items.length; i++) {
    checks++;
    if (items[i] < items[i - 1]) break;
  }
  return checks;
}
console.log(check([${sorted.join(", ")}]));
console.log(check([${swapped(1).join(", ")}]));
console.log(check([${swapped(at).join(", ")}]));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "cases-1-max-updates",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 6, 3, 9],
      (int) => [int(1, 3), int(5, 7), int(2, 4), int(8, 12)],
      ([a, b, c, d]) => {
        return {
          explanation: {
            id: `Untuk mencari nilai terbesar, semua elemen harus dilihat, jadi checks selalu 3 untuk 4 elemen. updates bergantung pada urutan: di sini 2, karena ${c} tidak lebih besar dari ${b}. Data menurun memberi 0 update, data menaik memberi 3. Apakah best dan worst case berbeda, itu tergantung apa yang kamu hitung.`,
            en: `To find the largest value every element has to be seen, so checks is always 3 for 4 elements. updates depends on the order: here it is 2, because ${c} is not greater than ${b}. Falling data gives 0 updates, rising data gives 3. Whether the best and worst case differ depends on what you count.`,
          },
          task: {
            type: "trace",
            code: `const items = [${a}, ${b}, ${c}, ${d}];
let best = items[0];
let checks = 0;
let updates = 0;
for (let i = 1; i < items.length; i++) {
  checks++;
  if (items[i] > best) {
    best = items[i];
    updates++;
  }
}
console.log(best, checks, updates);`,
            checkpoints: [
              { line: 9, visit: 1, variables: ["best", "checks", "updates"] },
              { line: 6, visit: 2, variables: ["best", "checks", "updates"] },
              { line: 9, visit: 2, variables: ["best", "checks", "updates"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "cases-1-mirror-check",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [4, 7, 2, 5, 12],
      (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9), int(10, 20)],
      ([a, b, c, d, other]) => {
        const list = [a, b, c, d, d, c, other, a].join(", ");
        return {
          explanation: {
            id: `Program membandingkan elemen dari kedua ujung. Pasangan pertama sama. Pasangan kedua ${b} dan ${other} berbeda, jadi same menjadi false dan break berjalan saat checks = 2. Data 8 elemen ini punya 4 pasangan, tetapi 2 sisanya tidak diperiksa. Worst case terjadi saat semua pasangan sama.`,
            en: `The program compares elements from both ends. The first pair is equal. The second pair, ${b} and ${other}, differs, so same becomes false and break runs when checks = 2. This data of 8 elements has 4 pairs, but the other 2 are never checked. The worst case is when all pairs are equal.`,
          },
          task: {
            type: "trace",
            code: `const items = [${list}];
let checks = 0;
let same = true;
for (let i = 0; i < items.length / 2; i++) {
  checks++;
  if (items[i] !== items[items.length - 1 - i]) {
    same = false;
    break;
  }
}
console.log(same, checks);`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["i", "checks", "same"] },
              { line: 7, visit: 1, variables: ["i", "checks", "same"] },
              { line: 11, visit: 1, variables: ["checks", "same"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "cases-1-best-nested",
    prompt: {
      id: "items selalu diawali dua angka 0. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 200, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "items always starts with two zeros. Count only the console.log() calls when work(n) is called once. How many are there for n = 200, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Pasangan pertama sudah sama, jadi hasDuplicate mencetak satu baris compare lalu return true. Ditambah baris found, jumlahnya selalu 2, yaitu O(1), berapa pun n. Ini best case. Loop bersarang tidak membuat setiap case kuadratik. Loop di work tidak mencetak apa pun.",
      en: "The first pair is already equal, so hasDuplicate prints one compare line and returns true. With the found line the count is always 2, which is O(1), whatever n is. This is the best case. Nested loops do not make every case quadratic. The loop in work prints nothing.",
    },
    task: {
      type: "complexity",
      code: `function hasDuplicate(items: number[]): boolean {
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      console.log("compare", i, j);
      if (items[i] === items[j]) return true;
    }
  }
  return false;
}
function work(n: number): void {
  const items = [0];
  for (let k = 0; k < n; k++) items.push(k);
  console.log("found", hasDuplicate(items));
}`,
      call: "work(n)",
      n: 200,
      formula: "2",
      growth: "constant",
    },
  },
  {
    ...base,
    id: "cases-1-every-target",
    prompt: {
      id: "work(n) mencari setiap angka dari 0 sampai n - 1 tepat satu kali. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "work(n) searches for each number from 0 to n - 1 exactly once. Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Target di index 0 butuh 1 cek, di index 1 butuh 2, dan seterusnya. Totalnya 1 + 2 + ... + n = n(n + 1) / 2, yaitu 21 untuk n = 6: kuadratik untuk n pencarian. Dibagi n, rata-rata satu pencarian adalah (n + 1) / 2, yang tetap linear.",
      en: "A target at index 0 needs 1 check, at index 1 it needs 2, and so on. The total is 1 + 2 + ... + n = n(n + 1) / 2, which is 21 for n = 6: quadratic for n searches. Divided by n, one search takes (n + 1) / 2 on average, which is still linear.",
    },
    task: {
      type: "complexity",
      code: `function find(items: number[], target: number): number {
  for (let i = 0; i < items.length; i++) {
    console.log("check", i);
    if (items[i] === target) return i;
  }
  return -1;
}
function work(n: number): void {
  const items: number[] = [];
  for (let k = 0; k < n; k++) items.push(k);
  for (let target = 0; target < n; target++) find(items, target);
}`,
      call: "work(n)",
      n: 6,
      formula: "n(n+1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "cases-1-which-differ",
    prompt: {
      id: "items berisi n angka. Yang dihitung adalah banyaknya putaran loop. Untuk tiap fungsi, apakah best case dan worst case berbeda, untuk n yang sama dan besar?",
      en: "items holds n numbers. What is counted is the number of loop turns. For each function, do the best case and the worst case differ, for the same large n?",
    },
    code: `function total(items: number[]): number {
  let sum = 0;
  for (const x of items) sum += x;
  return sum;
}

function has(items: number[], target: number): boolean {
  for (const x of items) {
    if (x === target) return true;
  }
  return false;
}

function countOf(items: number[], target: number): number {
  let count = 0;
  for (const x of items) {
    if (x === target) count++;
  }
  return count;
}`,
    choices: ["total", "has", "countOf"].map((name) => ({
      prompt: { id: name, en: name },
      options: [
        { id: "Berbeda", en: "They differ" },
        { id: "Sama", en: "They are the same" },
      ],
    })),
    explanation: {
      id: "total dan countOf tidak punya return atau break di dalam loop, jadi selalu n putaran apa pun isinya. countOf punya if, tetapi if itu tidak menghentikan loop. Hanya has yang bisa berhenti lebih awal: 1 putaran di best case, n di worst case.",
      en: "total and countOf have no return or break inside the loop, so they always take n turns, whatever the contents. countOf has an if, but that if does not stop the loop. Only has can stop early: 1 turn in the best case, n in the worst case.",
    },
    task: { type: "choice", answers: [1, 0, 1] },
  },
  {
    ...base,
    id: "cases-1-half-missing",
    prompt: {
      id: "Linear search dijalankan pada 10 angka berbeda. Setengah dari pencarian mencari target yang ada, dengan setiap posisi sama mungkinnya. Setengah lagi mencari target yang tidak ada. Jawab kedua pertanyaan.",
      en: "A linear search runs on 10 different numbers. Half of the searches look for a target that is present, every position being equally likely. The other half look for a missing target. Answer both questions.",
    },
    choices: [
      {
        prompt: { id: "Rata-rata banyaknya perbandingan", en: "Average number of comparisons" },
        options: [
          { id: "5", en: "5" },
          { id: "5.5", en: "5.5" },
          { id: "7.75", en: "7.75" },
          { id: "10", en: "10" },
        ],
      },
      {
        prompt: { id: "Jika target yang tidak ada makin sering, rata-ratanya", en: "If missing targets become more frequent, the average" },
        options: [
          { id: "Tetap sama", en: "Stays the same" },
          { id: "Naik mendekati 10", en: "Rises towards 10" },
          { id: "Turun mendekati 1", en: "Falls towards 1" },
        ],
      },
    ],
    explanation: {
      id: "Target yang ada rata-rata butuh (10 + 1) / 2 = 5.5 perbandingan. Target yang tidak ada selalu butuh 10. Karena masing-masing setengah, rata-ratanya (5.5 + 10) / 2 = 7.75. Makin sering target tidak ada, makin besar bobot angka 10.",
      en: "A present target takes (10 + 1) / 2 = 5.5 comparisons on average. A missing one always takes 10. As each is half, the average is (5.5 + 10) / 2 = 7.75. The more often the target is missing, the more weight 10 gets.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "cases-1-count-comparisons",
    prompt: {
      id: "Tulis comparisons(items, target) yang mengembalikan berapa elemen yang dibandingkan linear search dari depan sebelum berhenti. Pencarian berhenti pada kecocokan pertama. Jika target tidak ada, semua elemen dibandingkan. Untuk items kosong, kembalikan 0.",
      en: "Write comparisons(items, target), which returns how many elements a linear search from the front compares before it stops. The search stops at the first match. If target is missing, every element is compared. For empty items, return 0.",
    },
    starter: `function comparisons(items: number[], target: number): number {

}`,
    solution: `function comparisons(items: number[], target: number): number {
  let count = 0;
  for (const item of items) {
    count++;
    if (item === target) break;
  }
  return count;
}`,
    explanation: {
      id: "Hitung dulu, baru cek apakah cocok, supaya elemen yang cocok ikut terhitung. Hasilnya 1 di best case dan sama dengan panjang data di worst case. Kesalahan umum adalah mengembalikan index, yang kurang 1.",
      en: "Count first and then check for a match, so the matching element is counted too. The result is 1 in the best case and the length of the data in the worst case. A common mistake is to return the index, which is 1 too small.",
    },
    task: {
      type: "code",
      tests: [
        { call: "comparisons([4, 9, 2, 7], 2)", expected: "3" },
        { call: "comparisons([5, 1, 8], 6)", expected: "3" },
        { call: "comparisons([], 3)", expected: "0", hidden: true },
        { call: "comparisons([3, 3, 3, 3], 3)", expected: "1", hidden: true },
        { call: "comparisons([1, 2, 3, 4, 5], 5)", expected: "5", hidden: true },
      ],
    },
  },
];

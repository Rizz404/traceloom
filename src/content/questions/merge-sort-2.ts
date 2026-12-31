import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "merge-sort-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const merge = `function merge(a: number[], b: number[]): number[] {
  const out: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) out.push(a[i++]);
    else out.push(b[j++]);
  }
  while (i < a.length) out.push(a[i++]);
  while (j < b.length) out.push(b[j++]);
  return out;
}`;

export const mergeSort2: Question[] = [
  {
    ...base,
    id: "merge-sort-2-split-order",
    prompt: {
      id: "slice(a, b) menyalin elemen dari index a sampai sebelum b. Tulis semua output program, satu baris per console.log().",
      en: "slice(a, b) copies the elements from index a up to, not including, b. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Setiap pemanggilan mencetak bagiannya dulu, lalu menyelesaikan seluruh sisi kiri sebelum mulai sisi kanan. Jadi 5 dan 2 dicetak sebelum 8 1. Kesalahan umum adalah mencetak level demi level.",
      en: "Each call prints its own part first, then finishes the whole left side before starting the right side. So 5 and 2 are printed before 8 1. A common mistake is to print level by level.",
    },
    task: {
      type: "output",
      code: `function split(items: number[]): void {
  console.log(items.join(" "));
  if (items.length <= 1) return;
  const mid = Math.floor(items.length / 2);
  split(items.slice(0, mid));
  split(items.slice(mid));
}
split([5, 2, 8, 1]);`,
    },
  },
  {
    ...base,
    id: "merge-sort-2-halves",
    prompt: {
      id: "Merge sort membagi [5, 3, 9, 1, 7] dengan mid = Math.floor(length / 2). Bagian kiri adalah index 0 sampai sebelum mid, sisanya bagian kanan. Jawab kedua pertanyaan.",
      en: "Merge sort splits [5, 3, 9, 1, 7] with mid = Math.floor(length / 2). The left part is index 0 up to, not including, mid, and the rest is the right part. Answer both questions.",
    },
    choices: [
      {
        prompt: { id: "Dua bagian pertama", en: "The first two parts" },
        options: options("[5, 3, 9] | [1, 7]", "[5, 3] | [9, 1, 7]", "[1, 3] | [5, 7, 9]"),
      },
      {
        prompt: { id: "Dua array yang digabung pada merge terakhir", en: "The two arrays joined by the last merge" },
        options: options("[3, 5] | [1, 7, 9]", "[5, 3] | [9, 1, 7]", "[1, 3] | [5, 7, 9]"),
      },
    ],
    explanation: {
      id: "mid = 2, jadi kiri berisi 2 elemen dan kanan 3 elemen. Sebelum merge terakhir, masing-masing bagian sudah diurutkan sendiri, tanpa bertukar elemen dengan bagian lain.",
      en: "mid = 2, so the left part has 2 elements and the right has 3. Before the last merge each part has been sorted on its own, without swapping elements with the other part.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "merge-sort-2-write",
    prompt: {
      id: "merge(a, b) sudah jadi dan menggabungkan dua array terurut. Lengkapi mergeSort(items) agar mengembalikan array baru yang terurut naik, memakai rekursi dan merge. Array boleh kosong, berisi duplikat, atau angka negatif.",
      en: "merge(a, b) is ready and joins two sorted arrays. Complete mergeSort(items) so that it returns a new ascending array, using recursion and merge. The array may be empty or contain duplicates or negative numbers.",
    },
    starter: `${merge}

function mergeSort(items: number[]): number[] {
  return items;
}`,
    solution: `${merge}

function mergeSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  return merge(mergeSort(items.slice(0, mid)), mergeSort(items.slice(mid)));
}`,
    explanation: {
      id: "Base case adalah array berisi 0 atau 1 elemen, karena sudah terurut. Selain itu, urutkan kedua setengah lalu gabungkan. Base case yang hanya memeriksa length === 1 tidak pernah berhenti untuk array kosong.",
      en: "The base case is an array with 0 or 1 element, because it is already sorted. Otherwise sort both halves and merge them. A base case that only checks length === 1 never stops for an empty array.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mergeSort([5, 2, 4, 1])", expected: "[1, 2, 4, 5]" },
        { call: "mergeSort([3, 1, 2])", expected: "[1, 2, 3]" },
        { call: "mergeSort([])", expected: "[]", hidden: true },
        { call: "mergeSort([7])", expected: "[7]", hidden: true },
        { call: "mergeSort([2, -1, 2, 10, -1])", expected: "[-1, -1, 2, 2, 10]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-2-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Baris itu berjalan di beberapa pemanggilan, dihitung sesuai urutan selesainya.",
      en: "Fill in the variables right after the given line has run. The line runs in several calls, counted in the order they reach it.",
    },
    explanation: {
      id: "Merge pertama terjadi pada pasangan kiri [4, 1], lalu pasangan kanan [3, 2], dan merge seluruh array paling akhir. Saat baris itu berjalan, left dan right sudah terurut.",
      en: "The first merge happens on the left pair [4, 1], then on the right pair [3, 2], and the merge of the whole array comes last. When that line runs, left and right are already sorted.",
    },
    task: {
      type: "trace",
      code: `${merge}

function mergeSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, mid));
  const right = mergeSort(items.slice(mid));
  const result = merge(left, right);
  return result;
}
mergeSort([4, 1, 3, 2]);`,
      checkpoints: [
        { line: 20, visit: 1, variables: ["left", "right", "result"] },
        { line: 20, visit: 2, variables: ["result"] },
        { line: 20, visit: 3, variables: ["left", "right", "result"] },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-2-merge-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once. How many are there for n = 8, what is the exact formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap log mewakili satu merge, dan setiap merge menyatukan dua bagian menjadi satu. Dari n bagian berisi satu elemen dibutuhkan n - 1 merge. Ini jumlah merge, bukan total kerjanya: total elemen yang digabung tumbuh n log n.",
      en: "Each log stands for one merge, and each merge turns two parts into one. Going from n one-element parts takes n - 1 merges. This is the number of merges, not their total work: the total elements merged grows as n log n.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  if (n <= 1) return;
  const mid = Math.floor(n / 2);
  work(mid);
  work(n - mid);
  console.log("merge", n);
}`,
      call: "work(n)",
      n: 8,
      formula: "n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "merge-sort-2-cost",
    prompt: {
      id: "Merge sort ini membuat salinan dengan slice dan array baru di setiap merge. Untuk n elemen, pilih batas paling ketat. Memori tambahan mencakup salinan, array hasil, dan call stack yang ada pada saat yang sama, tidak termasuk input.",
      en: "This merge sort makes copies with slice and a new array in every merge. For n elements, pick the tightest bound. Extra memory includes the copies, result arrays and call stack that exist at the same time, not the input.",
    },
    choices: [
      { prompt: { id: "Waktu worst case", en: "Worst case time" }, options: options("O(n)", "O(n log n)", "O(n²)") },
      { prompt: { id: "Waktu untuk input yang sudah terurut", en: "Time for already sorted input" }, options: options("O(n)", "O(n log n)", "O(n²)") },
      { prompt: { id: "Memori tambahan", en: "Extra memory" }, options: options("O(1)", "O(n)", "O(n²)") },
    ],
    explanation: {
      id: "Ada sekitar log n level dan tiap level memproses n elemen, apa pun urutan inputnya. Array yang dipakai di satu jalur rekursi berukuran n, n/2, n/4, dan seterusnya, sehingga totalnya tetap O(n).",
      en: "There are about log n levels and each level handles n elements, whatever the input order is. The arrays held along one recursion path have sizes n, n/2, n/4 and so on, so the total stays O(n).",
    },
    task: { type: "choice", answers: [1, 1, 1] },
  },
  {
    ...base,
    id: "merge-sort-2-merge-order",
    prompt: {
      id: "Program ini mencetak hasil setiap merge. Tulis semua output program, satu baris per console.log().",
      en: "This program prints the result of every merge. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [9, 2, 11, 6, 4],
      (int) => [int(8, 9), int(1, 2), int(10, 12), int(5, 7), int(3, 4)],
      ([p, q, r, s, t]) => ({
        explanation: {
          id: `mid = 2, jadi kiri [${p}, ${q}] selesai dulu. Kanan [${r}, ${s}, ${t}] dibagi menjadi [${r}] dan [${s}, ${t}], sehingga ${s} dan ${t} digabung sebelum ${r} ikut. Merge seluruh array terjadi paling akhir.`,
          en: `mid = 2, so the left side [${p}, ${q}] is finished first. The right side [${r}, ${s}, ${t}] splits into [${r}] and [${s}, ${t}], so ${s} and ${t} are merged before ${r} joins them. The merge of the whole array comes last.`,
        },
        task: {
          type: "output",
          code: `${merge}

function mergeSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  const result = merge(mergeSort(items.slice(0, mid)), mergeSort(items.slice(mid)));
  console.log(result.join(" "));
  return result;
}
mergeSort([${p}, ${q}, ${r}, ${s}, ${t}]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "merge-sort-2-ignored-return",
    prompt: {
      id: "Perhatikan apa yang dilakukan dengan nilai kembalian mergeSort. Tulis semua output program, satu baris per console.log().",
      en: "Look at what happens to the return value of mergeSort. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [8, 2, 5, 11],
      (int) => [int(7, 9), int(1, 3), int(4, 6), int(10, 12)],
      ([p, q, r, s]) => ({
        explanation: {
          id: `mergeSort mengembalikan array baru dan tidak mengubah items. Pemanggilan pertama membuang hasilnya, jadi baris output pertama masih ${p} ${q} ${r} ${s}. Hasil urut harus disimpan, seperti pada sorted.`,
          en: `mergeSort returns a new array and does not change items. The first call throws its result away, so the first output line is still ${p} ${q} ${r} ${s}. The sorted result has to be stored, as with sorted.`,
        },
        task: {
          type: "output",
          code: `${merge}

function mergeSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  return merge(mergeSort(items.slice(0, mid)), mergeSort(items.slice(mid)));
}
const items = [${p}, ${q}, ${r}, ${s}];
mergeSort(items);
console.log(items.join(" "));
const sorted = mergeSort(items);
console.log(sorted.join(" "));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "merge-sort-2-sizes",
    prompt: {
      id: "sizes mencatat panjang hasil setiap merge. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "sizes records the length of the result of every merge. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [15, 3, 44, 36, 22],
      (int) => [int(11, 19), int(1, 9), int(41, 49), int(31, 39), int(21, 29)],
      ([p, q, r, s, t]) => ({
        explanation: {
          id: "Panjang hasil merge adalah 2, 2, 3, lalu 5. Jumlahnya 12, jauh lebih dari 5, karena setiap elemen ikut digabung lagi di tiap level. Itu sebabnya total kerjanya n log n, bukan n.",
          en: "The merge results have lengths 2, 2, 3 and then 5. The total is 12, far more than 5, because every element is merged again on each level. That is why the total work is n log n, not n.",
        },
        task: {
          type: "trace",
          code: `${merge}

const sizes: number[] = [];
function mergeSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  const result = merge(mergeSort(items.slice(0, mid)), mergeSort(items.slice(mid)));
  sizes.push(result.length);
  return result;
}
mergeSort([${p}, ${q}, ${r}, ${s}, ${t}]);`,
          checkpoints: [
            { line: 19, visit: 2, variables: ["result", "sizes"] },
            { line: 19, visit: 3, variables: ["result", "sizes"] },
            { line: 19, visit: 4, variables: ["result", "sizes"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "merge-sort-2-call-stack",
    prompt: {
      id: "waiting menyimpan panjang array dari setiap pemanggilan yang belum selesai: diisi saat masuk, dibuang saat selesai. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "waiting holds the array length of every call that is not finished yet: added on entry, removed on exit. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "Pemanggil menunggu di stack sampai yang dipanggil selesai. Pada kunjungan ke-5, seluruh sisi kiri sudah selesai dan dibuang, jadi hanya 5 dan 3 yang ada. Isi terdalam muncul di sisi kanan, dengan 4 pemanggilan sekaligus.",
      en: "A caller waits on the stack until the called one finishes. At visit 5 the whole left side is done and removed, so only 5 and 3 are there. The deepest point is on the right side, with 4 calls at once.",
    },
    task: {
      type: "trace",
      code: `${merge}

const waiting: number[] = [];
function mergeSort(items: number[]): number[] {
  waiting.push(items.length);
  let result = items;
  if (items.length > 1) {
    const mid = Math.floor(items.length / 2);
    result = merge(mergeSort(items.slice(0, mid)), mergeSort(items.slice(mid)));
  }
  waiting.pop();
  return result;
}
mergeSort([6, 4, 9, 2, 7]);`,
      checkpoints: [
        { line: 16, visit: 3, variables: ["waiting"] },
        { line: 16, visit: 5, variables: ["waiting"] },
        { line: 16, visit: 8, variables: ["waiting"] },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-2-base-zero",
    prompt: {
      id: "Base case di kode ini hanya memeriksa array kosong. Apa yang terjadi saat mergeSort([3, 1]) dipanggil? Anggap merge sudah benar.",
      en: "The base case in this code only checks for an empty array. What happens when mergeSort([3, 1]) is called? Assume merge is correct.",
    },
    code: `function mergeSort(items: number[]): number[] {
  if (items.length === 0) return items;
  const mid = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, mid));
  const right = mergeSort(items.slice(mid));
  return merge(left, right);
}`,
    choices: [
      {
        prompt: { id: "Yang terjadi", en: "What happens" },
        options: [
          { id: "Mengembalikan [1, 3]", en: "It returns [1, 3]" },
          { id: "Mengembalikan [3, 1] tanpa perubahan", en: "It returns [3, 1] unchanged" },
          {
            id: "Pemanggilan tidak berhenti sampai stack overflow",
            en: "The calls never stop until the stack overflows",
          },
          { id: "Mengembalikan array kosong", en: "It returns an empty array" },
        ],
      },
    ],
    explanation: {
      id: "Untuk satu elemen, mid = 0. Bagian kiri kosong, tetapi bagian kanan adalah array satu elemen yang sama lagi. Masalahnya tidak mengecil, sehingga rekursi tidak pernah selesai. Base case harus mencakup panjang 1.",
      en: "For one element, mid = 0. The left part is empty, but the right part is the same one-element array again. The problem does not shrink, so the recursion never ends. The base case must include length 1.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "merge-sort-2-call-count",
    prompt: {
      id: "work(n) membagi seperti merge sort dan mencetak sekali di awal setiap pemanggilan. Hitung hanya pemanggilan console.log(). Berapa jumlahnya untuk n = 6, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
      en: "work(n) splits like merge sort and prints once at the start of every call. Count only the console.log() calls. How many are there for n = 6, what is the exact formula for n ≥ 1, and how does it grow?",
    },
    explanation: {
      id: "Ada n pemanggilan base case, satu per elemen, ditambah n - 1 pemanggilan yang membagi. Totalnya 2n - 1. Kesalahan umum adalah lupa menghitung base case.",
      en: "There are n base case calls, one per element, plus n - 1 calls that split. The total is 2n - 1. A common mistake is to forget the base cases.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  console.log("sort", n);
  if (n <= 1) return;
  const mid = Math.floor(n / 2);
  work(mid);
  work(n - mid);
}`,
      call: "work(n)",
      n: 6,
      formula: "2n-1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "merge-sort-2-descending",
    prompt: {
      id: "Tulis sortDescending(items) yang mengembalikan array baru terurut menurun dengan merge sort, tanpa mengubah items. Kamu juga perlu menulis langkah merge-nya sendiri. Array boleh kosong, berisi duplikat, atau angka negatif.",
      en: "Write sortDescending(items), which returns a new array in descending order using merge sort, without changing items. You also write the merge step yourself. The array may be empty or contain duplicates or negative numbers.",
    },
    starter: `function sortDescending(items: number[]): number[] {
  return items;
}`,
    solution: `function sortDescending(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  const a = sortDescending(items.slice(0, mid));
  const b = sortDescending(items.slice(mid));
  const out: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] >= b[j]) out.push(a[i++]);
    else out.push(b[j++]);
  }
  while (i < a.length) out.push(a[i++]);
  while (j < b.length) out.push(b[j++]);
  return out;
}`,
    explanation: {
      id: "Pembagiannya sama. Hanya perbandingan di merge yang dibalik: elemen terdepan yang lebih besar diambil dulu. Kedua setengah juga harus sudah menurun, dan rekursi menjaminnya.",
      en: "The splitting is the same. Only the comparison in the merge is turned around: the larger front element is taken first. Both halves must be descending too, and the recursion makes sure of that.",
    },
    task: {
      type: "code",
      tests: [
        { call: "sortDescending([2, 8, 5, 1])", expected: "[8, 5, 2, 1]" },
        { call: "sortDescending([3, 9, 4])", expected: "[9, 4, 3]" },
        { call: "sortDescending([])", expected: "[]", hidden: true },
        { call: "sortDescending([6])", expected: "[6]", hidden: true },
        { call: "sortDescending([-1, 4, -1, 12, 4])", expected: "[12, 4, 4, -1, -1]", hidden: true },
        { call: "((a) => [sortDescending(a), a])([1, 2])", expected: "[[2, 1], [1, 2]]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-2-fix-lost-element",
    prompt: {
      id: "mergeSort(items) harus mengembalikan array baru terurut naik berisi semua elemen. Array boleh kosong atau berisi duplikat. merge sudah benar, tetapi elemen hilang. Perbaiki mergeSort.",
      en: "mergeSort(items) must return a new ascending array with all elements. The array may be empty or contain duplicates. merge is correct, but elements get lost. Fix mergeSort.",
    },
    starter: `${merge}

function mergeSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, mid));
  const right = mergeSort(items.slice(mid + 1));
  return merge(left, right);
}`,
    solution: `${merge}

function mergeSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, mid));
  const right = mergeSort(items.slice(mid));
  return merge(left, right);
}`,
    explanation: {
      id: "slice(0, mid) berhenti sebelum index mid, jadi bagian kanan harus mulai dari mid. Dengan mid + 1, elemen di mid tidak masuk ke bagian mana pun. Itu terjadi di setiap level rekursi.",
      en: "slice(0, mid) stops before index mid, so the right part has to start at mid. With mid + 1, the element at mid is in neither part. This happens on every level of the recursion.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mergeSort([4, 1, 3, 2])", expected: "[1, 2, 3, 4]" },
        { call: "mergeSort([9, 5])", expected: "[5, 9]" },
        { call: "mergeSort([])", expected: "[]", hidden: true },
        { call: "mergeSort([7])", expected: "[7]", hidden: true },
        { call: "mergeSort([2, 2, 1, 2, 1])", expected: "[1, 1, 2, 2, 2]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "merge-sort-2-levels",
    prompt: {
      id: "Merge sort mengurutkan 16 elemen. Sebuah level berisi semua merge yang menghasilkan bagian berukuran sama.",
      en: "Merge sort sorts 16 elements. One level holds all merges that produce parts of the same size.",
    },
    choices: [
      { prompt: { id: "Banyak level merge", en: "Number of merge levels" }, options: options("4", "8", "15") },
      {
        prompt: {
          id: "Elemen yang ditulis semua merge pada satu level",
          en: "Elements written by all merges on one level",
        },
        options: options("2", "8", "16"),
      },
    ],
    explanation: {
      id: "Ukuran bagian naik 2, 4, 8, 16, jadi ada 4 level. Di tiap level setiap elemen ditulis tepat sekali, yaitu 16. Totalnya 4 × 16 = 64, sesuai n log n. Angka 15 adalah banyaknya merge, bukan level.",
      en: "The part sizes grow 2, 4, 8, 16, so there are 4 levels. On each level every element is written exactly once, which is 16. The total is 4 × 16 = 64, matching n log n. 15 is the number of merges, not of levels.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
];

import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "heap-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
/** A ready min-heap. `before(a, b)` says that `a` leaves first. */
const heap = `class Heap<T> {
  items: T[] = [];
  constructor(private before: (a: T, b: T) => boolean) {}
  size(): number { return this.items.length; }
  peek(): T { return this.items[0]; }
  push(value: T): void {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (!this.before(value, items[parent])) break;
      items[i] = items[parent];
      i = parent;
    }
    items[i] = value;
  }
  pop(): T {
    const items = this.items;
    const top = items[0];
    const last = items[items.length - 1];
    items.pop();
    let i = 0;
    while (2 * i + 1 < items.length) {
      let child = 2 * i + 1;
      if (child + 1 < items.length && this.before(items[child + 1], items[child])) child++;
      if (!this.before(items[child], last)) break;
      items[i] = items[child];
      i = child;
    }
    if (items.length > 0) items[i] = last;
    return top;
  }
}`;
const helper = {
  id: "Class Heap sudah tersedia: new Heap(before), push, pop, peek, size. before(a, b) bernilai true jika a harus keluar lebih dulu.",
  en: "The Heap class is ready: new Heap(before), push, pop, peek, size. before(a, b) is true when a must leave first.",
};

export const heap2: Question[] = [
  {
    ...base,
    id: "heap-2-which-heap",
    prompt: {
      id: "Kamu ingin menyimpan k angka terbesar dari aliran n angka, dengan k jauh lebih kecil daripada n. Heap-nya tidak boleh berisi lebih dari k angka setelah tiap angka diproses. Pilih jawaban terbaik.",
      en: "You want to keep the k largest numbers from a stream of n numbers, with k much smaller than n. The heap may hold no more than k numbers after each number is processed. Pick the best answers.",
    },
    choices: [
      { prompt: { id: "Jenis heap", en: "Kind of heap" }, options: options("max-heap", "min-heap") },
      {
        prompt: { id: "Total waktu worst case", en: "Total worst case time" },
        options: options("O(n log k)", "O(k log n)", "O(log k)"),
      },
    ],
    explanation: {
      id: "Yang perlu dibuang adalah angka terkecil di antara yang disimpan, dan min-heap menaruhnya di root. Setiap angka paling banyak memicu satu push dan satu pop pada heap berukuran k, jadi O(n log k).",
      en: "The one to throw away is the smallest of the kept numbers, and a min-heap keeps it at the root. Each number causes at most one push and one pop on a heap of size k, so O(n log k).",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "heap-2-top-two",
    prompt: {
      id: `${helper.id} Program ini menyimpan dua angka terbesar. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
      en: `${helper.en} This program keeps the two largest numbers. Fill in the variables right after the given line has run.`,
    },
    explanation: {
      id: "Setelah setiap putaran, heap berisi paling banyak dua angka terbesar sejauh ini, dan items[0] adalah yang lebih kecil. Setelah 5, 1, 8 isinya 5 dan 8. Angka 3 langsung terbuang, lalu 9 mengusir 5.",
      en: "After every turn the heap holds at most the two largest numbers so far, and items[0] is the smaller one. After 5, 1, 8 it holds 5 and 8. The 3 is thrown out at once, then 9 pushes out 5.",
    },
    task: {
      type: "trace",
      code: `${heap}
const top = new Heap<number>((a, b) => a < b);
for (const x of [5, 1, 8, 3, 9]) {
  top.push(x);
  if (top.size() > 2) top.pop();
  const smallest = top.items[0];
}`,
      checkpoints: [
        { line: 38, visit: 1, variables: ["x", "smallest"] },
        { line: 38, visit: 3, variables: ["x", "smallest"] },
        { line: 38, visit: 4, variables: ["x", "smallest"] },
        { line: 38, visit: 5, variables: ["x", "smallest"] },
      ],
    },
  },
  {
    ...base,
    id: "heap-2-k-largest",
    prompt: {
      id: `${helper.id} Lengkapi kLargest(nums, k) yang mengembalikan k angka terbesar, diurutkan dari terbesar. Duplikat dihitung terpisah. Jika k lebih besar daripada panjang nums, kembalikan semua angka. Jika k = 0, kembalikan array kosong.`,
      en: `${helper.en} Complete kLargest(nums, k), which returns the k largest numbers, ordered from the largest. Duplicates count separately. If k is larger than the length of nums, return all numbers. If k = 0, return an empty array.`,
    },
    starter: `${heap}

function kLargest(nums: number[], k: number): number[] {
  return [];
}`,
    solution: `${heap}

function kLargest(nums: number[], k: number): number[] {
  const top = new Heap<number>((a, b) => a < b);
  for (const x of nums) {
    top.push(x);
    if (top.size() > k) top.pop();
  }
  const result: number[] = [];
  while (top.size() > 0) result.push(top.pop());
  return result.reverse();
}`,
    explanation: {
      id: "Masukkan setiap angka ke min-heap dan buang root begitu ukurannya melebihi k. Sisanya adalah k terbesar. pop memberi dari yang terkecil, jadi hasilnya perlu dibalik.",
      en: "Push every number into a min-heap and drop the root once the size exceeds k. What remains are the k largest. pop gives them from the smallest, so the result must be reversed.",
    },
    task: {
      type: "code",
      tests: [
        { call: "kLargest([4, 9, 1, 7], 2)", expected: "[9, 7]" },
        { call: "kLargest([3, 3, 2], 2)", expected: "[3, 3]" },
        { call: "kLargest([], 3)", expected: "[]", hidden: true },
        { call: "kLargest([5, 1], 0)", expected: "[]", hidden: true },
        { call: "kLargest([-8, -2, -5], 10)", expected: "[-2, -5, -8]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "heap-2-jobs",
    prompt: {
      id: `${helper.id} Tulis semua output program, satu baris per console.log().`,
      en: `${helper.en} Write everything the program prints, one line per console.log().`,
    },
    explanation: {
      id: "Angka prioritas kecil keluar lebih dulu, dan seri diputuskan oleh urutan datang. mail keluar lebih dulu, lalu log masuk dengan prioritas 1 dan mendahului backup serta report.",
      en: "A smaller priority number leaves first, and ties are broken by arrival order. mail leaves first, then log arrives with priority 1 and goes ahead of backup and report.",
    },
    task: {
      type: "output",
      code: `${heap}
type Job = { name: string; priority: number; order: number };
const jobs = new Heap<Job>((a, b) =>
  a.priority < b.priority || (a.priority === b.priority && a.order < b.order));
jobs.push({ name: "backup", priority: 3, order: 1 });
jobs.push({ name: "mail", priority: 1, order: 2 });
jobs.push({ name: "report", priority: 3, order: 3 });
console.log(jobs.pop().name);
jobs.push({ name: "log", priority: 1, order: 4 });
while (jobs.size() > 0) console.log(jobs.pop().name);`,
    },
  },
  {
    ...base,
    id: "heap-2-merge-cost",
    prompt: {
      id: `${helper.id} Menggabungkan dua file berbiaya jumlah ukurannya, dan hasilnya adalah file baru sebesar itu. Lengkapi mergeCost(sizes) yang mengembalikan total biaya minimum untuk menggabungkan semua file menjadi satu. Ukuran bernilai positif. Untuk nol atau satu file, biayanya 0.`,
      en: `${helper.en} Merging two files costs the sum of their sizes, and the result is a new file of that size. Complete mergeCost(sizes), which returns the minimum total cost to merge all files into one. Sizes are positive. With zero or one file, the cost is 0.`,
    },
    starter: `${heap}

function mergeCost(sizes: number[]): number {
  return 0;
}`,
    solution: `${heap}

function mergeCost(sizes: number[]): number {
  const files = new Heap<number>((a, b) => a < b);
  for (const size of sizes) files.push(size);
  let total = 0;
  while (files.size() > 1) {
    const merged = files.pop() + files.pop();
    total += merged;
    files.push(merged);
  }
  return total;
}`,
    explanation: {
      id: "Selalu gabungkan dua file terkecil yang ada saat itu, termasuk file hasil gabungan. Mengurutkan sekali di awal lalu menggabungkan dari kiri salah, karena file hasil bisa lebih besar daripada file yang tersisa.",
      en: "Always merge the two smallest files that exist at that moment, merged files included. Sorting once and merging from the left is wrong, because a merged file can be larger than the files still waiting.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mergeCost([1, 2, 3, 4])", expected: "19" },
        { call: "mergeCost([10, 20])", expected: "30" },
        { call: "mergeCost([])", expected: "0", hidden: true },
        { call: "mergeCost([9])", expected: "0", hidden: true },
        { call: "mergeCost([5, 5, 5, 5])", expected: "40", hidden: true },
        { call: "mergeCost([8, 1, 6, 2, 7])", expected: "51", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "heap-2-costs",
    prompt: {
      id: "Priority queue berisi n elemen. Bandingkan dua cara menyimpannya: array tanpa urutan (push di akhir, cari minimum dengan memeriksa semua) dan min-heap. Pilih biaya worst case mengambil dan membuang minimum.",
      en: "A priority queue holds n elements. Compare two ways to store it: an unordered array (push at the end, find the minimum by checking everything) and a min-heap. Pick the worst case cost of taking out the minimum.",
    },
    choices: [
      { prompt: { id: "Array tanpa urutan", en: "Unordered array" }, options: options("O(1)", "O(log n)", "O(n)") },
      { prompt: { id: "Min-heap", en: "Min-heap" }, options: options("O(1)", "O(log n)", "O(n)") },
    ],
    explanation: {
      id: "Array tanpa urutan harus memeriksa semua elemen untuk menemukan minimum. Heap sudah tahu minimum ada di root, tetapi membuangnya butuh memperbaiki satu jalur setinggi log n. Melihat saja tanpa membuang baru O(1).",
      en: "An unordered array has to check every element to find the minimum. A heap already has it at the root, but removing it means repairing one path of height log n. Only peeking without removing is O(1).",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "heap-2-max-order",
    prompt: {
      id: `${helper.id} Tulis semua output program, satu baris per console.log().`,
      en: `${helper.en} Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [10, 2],
      (int) => [int(1, 20), int(1, 5)],
      ([a, p]) => ({
        explanation: {
          id: `a > b membuat max-heap. pop pertama memberi ${a + 2 * p}. Setelah itu ${a + 3 * p} masuk, sehingga pop kedua lebih besar daripada yang pertama. Heap hanya menjawab siapa yang terbesar di antara isi saat ini.`,
          en: `a > b makes a max-heap. The first pop gives ${a + 2 * p}. Then ${a + 3 * p} arrives, so the second pop is larger than the first. A heap only answers who is the largest among what it holds now.`,
        },
        task: {
          type: "output",
          code: `${heap}
const h = new Heap<number>((a, b) => a > b);
h.push(${a});
h.push(${a + 2 * p});
h.push(${a + p});
console.log(h.pop());
h.push(${a + 3 * p});
console.log(h.pop());
console.log(h.peek());`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "heap-2-cancel",
    prompt: {
      id: `${helper.id} Mengeluarkan angka dari tengah heap sulit, jadi angka yang batal hanya dicatat di cancelled. Tulis semua output program, satu baris per console.log().`,
      en: `${helper.en} Taking a number out of the middle of a heap is hard, so a cancelled number is only written down in cancelled. Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [3, 2],
      (int) => [int(1, 9), int(1, 5)],
      ([a, g]) => ({
        explanation: {
          id: `cancelled hanya diperiksa di dalam loop, jadi pop pertama tetap mencetak ${a} walaupun sudah batal. Melihat root tidak membuang apa pun, jadi ${a + g} muncul lagi di loop. ${a + 2 * g} baru dibuang saat di-pop dan tidak dicetak.`,
          en: `cancelled is only checked inside the loop, so the first pop still prints ${a} although it is cancelled. Looking at the root removes nothing, so ${a + g} appears again in the loop. ${a + 2 * g} is only thrown away when the loop pops it, and it is not printed.`,
        },
        task: {
          type: "output",
          code: `${heap}
const h = new Heap<number>((a, b) => a < b);
for (const x of [${a + 2 * g}, ${a}, ${a + g}, ${a + 3 * g}]) h.push(x);
const cancelled = new Set([${a}, ${a + 2 * g}]);
console.log(h.pop());
console.log(h.peek());
while (h.size() > 0) {
  const x = h.pop();
  if (!cancelled.has(x)) console.log(x);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "heap-2-closest-first",
    prompt: {
      id: `${helper.id} Tulis semua output program, satu baris per console.log().`,
      en: `${helper.en} Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [20, 2],
      (int) => [int(20, 40), int(1, 4)],
      ([t, g]) => ({
        explanation: {
          id: `Yang keluar lebih dulu adalah yang paling dekat ke ${t}, bukan yang terkecil. ${t - 2 * g} dan ${t + 2 * g} sama jauhnya, jadi aturan kedua a < b memilih ${t - 2 * g}, walaupun ${t + 2 * g} masuk lebih dulu.`,
          en: `The one closest to ${t} leaves first, not the smallest one. ${t - 2 * g} and ${t + 2 * g} are equally far, so the second rule a < b picks ${t - 2 * g}, although ${t + 2 * g} arrived earlier.`,
        },
        task: {
          type: "output",
          code: `${heap}
const far = (x: number) => Math.abs(x - ${t});
const h = new Heap<number>((a, b) =>
  far(a) < far(b) || (far(a) === far(b) && a < b));
for (const x of [${t + 3 * g}, ${t + 2 * g}, ${t - 2 * g}, ${t - g}]) h.push(x);
while (h.size() > 0) console.log(h.pop());`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "heap-2-smash",
    prompt: {
      id: `${helper.id} Program ini berulang kali mengadu dua batu terberat, dan sisanya dikembalikan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
      en: `${helper.en} This program keeps smashing the two heaviest stones together and puts back what is left. Fill in the variables right after the given line has run.`,
    },
    ...varying(
      [2, 2, 1, 14],
      (int) => [int(1, 3), int(1, 3), int(1, 3), int(13, 18)],
      ([f, extra, g, big]) => {
        const d = f + extra;
        const c = d + f + g;
        return {
          explanation: {
            id: `Putaran pertama mengambil ${big + d} dan ${big}, lalu mengembalikan ${d}. Putaran kedua mengambil ${c} dan sisa ${d} itu, bukan batu awal ${f}. Jadi hasil yang dikembalikan ikut bersaing di putaran berikutnya.`,
            en: `The first round takes ${big + d} and ${big} and puts back ${d}. The second round takes ${c} and that leftover ${d}, not the original stone ${f}. So what is put back competes in later rounds.`,
          },
          task: {
            type: "trace",
            code: `${heap}
const heap = new Heap<number>((a, b) => a > b);
for (const s of [${c}, ${big}, ${f}, ${big + d}]) heap.push(s);
while (heap.size() > 1) {
  const y = heap.pop();
  const x = heap.pop();
  if (y > x) heap.push(y - x);
  const count = heap.items.length;
}
console.log(heap.peek());`,
            checkpoints: [
              { line: 40, visit: 1, variables: ["y", "x", "count"] },
              { line: 40, visit: 2, variables: ["y", "x", "count"] },
              { line: 40, visit: 3, variables: ["y", "x", "count"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "heap-2-double-smallest",
    prompt: {
      id: `${helper.id} Tiga kali, program mengambil angka terkecil dan memasukkannya lagi dengan nilai dua kali lipat. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
      en: `${helper.en} Three times, the program takes the smallest number and puts it back doubled. Fill in the variables right after the given line has run.`,
    },
    ...varying(
      [4, 3, 2],
      (int) => [int(3, 7), int(1, 5), int(1, 5)],
      ([a, e, f]) => {
        const b = 2 * a + e;
        const c = 4 * a + f;
        return {
          explanation: {
            id: `${a} menjadi ${2 * a} dan masih yang terkecil, jadi diambil lagi dan menjadi ${4 * a}. Baru setelah itu ${b} menjadi yang terkecil. Angka yang dimasukkan lagi ditempatkan menurut nilai barunya.`,
            en: `${a} becomes ${2 * a} and is still the smallest, so it is taken again and becomes ${4 * a}. Only then is ${b} the smallest. A number that is put back is placed by its new value.`,
          },
          task: {
            type: "trace",
            code: `${heap}
const heap = new Heap<number>((a, b) => a < b);
for (const v of [${c}, ${a}, ${b}]) heap.push(v);
for (let i = 0; i < 3; i++) {
  const taken = heap.pop();
  heap.push(taken * 2);
  const smallest = heap.items[0];
}`,
            checkpoints: [
              { line: 39, visit: 1, variables: ["taken", "smallest"] },
              { line: 39, visit: 2, variables: ["taken", "smallest"] },
              { line: 39, visit: 3, variables: ["taken", "smallest"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "heap-2-tie-order",
    prompt: {
      id: "Heap tugas hanya membandingkan priority: a.priority < b.priority. Dimasukkan berurutan: write (2), email (2), call (1). Lalu semua di-pop. Jawab dua pertanyaan ini.",
      en: "A heap of jobs compares priority only: a.priority < b.priority. Pushed in this order: write (2), email (2), call (1). Then everything is popped. Answer these two questions.",
    },
    choices: [
      {
        prompt: { id: "Apa yang dijamin tentang urutan keluarnya?", en: "What is guaranteed about the order they leave?" },
        options: [
          { id: "call, write, email", en: "call, write, email" },
          {
            id: "call lebih dulu, urutan write dan email tidak dijamin",
            en: "call first, the order of write and email is not guaranteed",
          },
          { id: "call, email, write karena urutan abjad", en: "call, email, write by alphabetical order" },
        ],
      },
      {
        prompt: {
          id: "Apa yang membuat tugas dengan priority sama keluar sesuai urutan datang?",
          en: "What makes jobs with equal priority leave in arrival order?",
        },
        options: [
          { id: "Memanggil peek sebelum setiap pop", en: "Calling peek before every pop" },
          { id: "Mengganti < menjadi <=", en: "Changing < to <=" },
          { id: "Menyimpan nomor urut dan membandingkannya sebagai aturan kedua", en: "Storing a sequence number and comparing it as the second rule" },
        ],
      },
    ],
    explanation: {
      id: "Heap tidak mengingat siapa yang datang lebih dulu, dan nama tidak dibandingkan sama sekali. Urutan datang hanya terjaga kalau disimpan sebagai data dan ikut dibandingkan. <= tidak menambah informasi apa pun.",
      en: "A heap does not remember who came first, and names are not compared at all. Arrival order is only kept when it is stored as data and compared. <= adds no information.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "heap-2-when",
    prompt: {
      id: "Heap tidak selalu pilihan terbaik. Jawab dua pertanyaan ini.",
      en: "A heap is not always the best choice. Answer these two questions.",
    },
    choices: [
      {
        prompt: { id: "Tugas mana yang paling cocok memakai heap?", en: "Which task fits a heap best?" },
        options: [
          { id: "Memeriksa apakah sebuah nama ada di daftar tamu", en: "Checking whether a name is on a guest list" },
          {
            id: "Berulang kali melayani pasien paling genting sementara pasien baru terus datang",
            en: "Serving the most urgent patient again and again while new patients keep arriving",
          },
          { id: "Mencetak semua nilai sesuai urutan datangnya", en: "Printing all scores in the order they arrived" },
        ],
      },
      {
        prompt: {
          id: "n angka sudah lengkap dan tidak berubah. Kamu hanya perlu yang terkecil, satu kali. Mana yang paling murah?",
          en: "All n numbers are known and do not change. You need only the smallest, once. Which is cheapest?",
        },
        options: [
          { id: "Push satu per satu ke min-heap, lalu peek", en: "Push them one by one into a min-heap, then peek" },
          { id: "Urutkan semuanya, lalu ambil yang pertama", en: "Sort them all, then take the first" },
          { id: "Satu loop yang mengingat nilai terkecil", en: "One loop that remembers the smallest value" },
        ],
      },
    ],
    explanation: {
      id: "Heap berguna saat yang terdepan dibutuhkan berulang kali dan datanya terus berubah. Untuk satu minimum dari data tetap, satu loop cukup dengan O(n). Push satu per satu dan mengurutkan sama-sama O(n log n).",
      en: "A heap pays off when the front item is needed again and again while the data keeps changing. For one minimum of fixed data, one loop is enough at O(n). Pushing one by one and sorting both cost O(n log n).",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "heap-2-fix-kth",
    prompt: {
      id: `${helper.id} kthStream(nums, k) harus mengembalikan, untuk setiap angka, angka terbesar ke-k di antara angka sejauh ini, atau -1 jika belum ada k angka. Angka tidak negatif, k minimal 1, dan duplikat dihitung terpisah. Temukan dan perbaiki bug-nya.`,
      en: `${helper.en} kthStream(nums, k) should return, for every number, the k-th largest among the numbers so far, or -1 while there are fewer than k. Numbers are not negative, k is at least 1, and duplicates count separately. Find and fix the bug.`,
    },
    starter: `${heap}

function kthStream(nums: number[], k: number): number[] {
  const top = new Heap<number>((a, b) => a < b);
  const result: number[] = [];
  for (const x of nums) {
    if (top.size() === k) top.pop();
    top.push(x);
    result.push(top.size() === k ? top.peek() : -1);
  }
  return result;
}`,
    solution: `${heap}

function kthStream(nums: number[], k: number): number[] {
  const top = new Heap<number>((a, b) => a < b);
  const result: number[] = [];
  for (const x of nums) {
    top.push(x);
    if (top.size() > k) top.pop();
    result.push(top.size() === k ? top.peek() : -1);
  }
  return result;
}`,
    explanation: {
      id: "Kode awal membuang root sebelum melihat angka baru, jadi kandidat bagus hilang walaupun angka barunya lebih kecil. Push dulu, lalu pop jika ukurannya lebih dari k, sehingga yang terbuang selalu yang terkecil dari semua kandidat.",
      en: "The starting code drops the root before looking at the new number, so a good candidate is lost even when the new number is smaller. Push first, then pop when the size is more than k, so the one thrown out is always the smallest of all candidates.",
    },
    task: {
      type: "code",
      tests: [
        { call: "kthStream([4, 9, 1, 7], 2)", expected: "[-1, 4, 4, 7]" },
        { call: "kthStream([3, 8, 8, 2], 2)", expected: "[-1, 3, 8, 8]" },
        { call: "kthStream([], 3)", expected: "[]", hidden: true },
        { call: "kthStream([2, 6], 5)", expected: "[-1, -1]", hidden: true },
        { call: "kthStream([6, 2, 9], 1)", expected: "[6, 6, 9]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "heap-2-rooms",
    prompt: {
      id: `${helper.id} Setiap rapat ditulis [mulai, selesai] dengan mulai < selesai. Lengkapi minRooms(meetings) yang mengembalikan banyaknya ruang minimum agar tidak ada dua rapat berbarengan di satu ruang. Ruang bisa dipakai lagi tepat saat rapatnya selesai. Tanpa rapat, hasilnya 0. Jangan ubah meetings. Petunjuk: urutkan menurut waktu mulai, lalu simpan waktu selesai di heap.`,
      en: `${helper.en} Every meeting is written [start, end] with start < end. Complete minRooms(meetings), which returns the smallest number of rooms so that no two meetings overlap in one room. A room can be used again exactly when its meeting ends. With no meetings, the result is 0. Do not change meetings. Hint: sort by start time, then keep the end times in a heap.`,
    },
    starter: `${heap}

function minRooms(meetings: number[][]): number {
  return 0;
}`,
    solution: `${heap}

function minRooms(meetings: number[][]): number {
  const byStart = [...meetings].sort((a, b) => a[0] - b[0]);
  const ends = new Heap<number>((a, b) => a < b);
  for (const [start, end] of byStart) {
    if (ends.size() > 0 && ends.peek() <= start) ends.pop();
    ends.push(end);
  }
  return ends.size();
}`,
    explanation: {
      id: "Ruang yang paling cepat kosong ada di root. Jika sudah kosong saat rapat mulai, pakai lagi: pop lalu push waktu selesai baru. Jika belum, tidak ada ruang lain yang kosong, jadi tambah ruang. Ukuran heap adalah jumlah ruang.",
      en: "The room that becomes free first is at the root. If it is free when the meeting starts, reuse it: pop, then push the new end time. If not, no other room is free either, so add a room. The heap size is the number of rooms.",
    },
    task: {
      type: "code",
      tests: [
        { call: "minRooms([[0, 30], [5, 10], [15, 20]])", expected: "2" },
        { call: "minRooms([[1, 4], [4, 6]])", expected: "1" },
        { call: "minRooms([])", expected: "0", hidden: true },
        { call: "minRooms([[2, 9], [3, 8], [4, 7]])", expected: "3", hidden: true },
        { call: "minRooms([[10, 12], [1, 3], [2, 4]])", expected: "2", hidden: true },
        { call: "minRooms([[1, 10], [2, 3], [4, 5], [6, 7]])", expected: "2", hidden: true },
        { call: "minRooms([[4, 8], [1, 5], [0, 3], [6, 7]])", expected: "2", hidden: true },
      ],
    },
  },
];

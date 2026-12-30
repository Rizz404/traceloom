import type { Question } from "../types";

const base = { version: 1, level: "greedy-2" };

export const greedy2: Question[] = [
  {
    ...base,
    id: "greedy-2-start-or-end",
    prompt: {
      id: "Satu ruangan, dengan acara [mulai, selesai]: [1, 10], [2, 3], [4, 5], [6, 7]. Acara tidak boleh bertumpang tindih. Sebuah greedy mengurutkan acara lalu mengambil setiap acara yang mulai setelah atau tepat saat acara terpilih terakhir selesai. Berapa acara yang terpilih untuk tiap urutan?",
      en: "There is one room, with events [start, end]: [1, 10], [2, 3], [4, 5], [6, 7]. Events must not overlap. A greedy sorts the events and then takes each event that starts at or after the end of the last one taken. How many events are taken for each order?",
    },
    choices: [
      {
        prompt: { id: "Urut berdasarkan waktu mulai", en: "Sorted by start time" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Urut berdasarkan waktu selesai", en: "Sorted by end time" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "Urut waktu mulai mengambil [1, 10] dulu, yang menutup semua acara lain. Urut waktu selesai mengambil [2, 3], [4, 5], lalu [6, 7]. Selesai lebih cepat menyisakan ruang paling banyak.",
      en: "Sorting by start takes [1, 10] first, which blocks every other event. Sorting by end takes [2, 3], [4, 5] and then [6, 7]. Finishing early leaves the most room.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "greedy-2-picked",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Urutan menurut waktu selesai adalah [1, 3], [2, 4], [3, 6], [5, 7], [6, 8]. [2, 4] dan [5, 7] ditolak karena mulai sebelum end. [3, 6] diterima karena mulai tepat saat [1, 3] selesai.",
      en: "In order of end time the events are [1, 3], [2, 4], [3, 6], [5, 7], [6, 8]. [2, 4] and [5, 7] are rejected because they start before end. [3, 6] is accepted because it starts exactly when [1, 3] ends.",
    },
    task: {
      type: "output",
      code: `const events = [[5, 7], [1, 3], [6, 8], [2, 4], [3, 6]];
events.sort((a, b) => a[1] - b[1]);
let end = 0;
for (const [start, finish] of events) {
  if (start >= end) {
    console.log(start, finish);
    end = finish;
  }
}`,
    },
  },
  {
    ...base,
    id: "greedy-2-end-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Acara sudah urut menurut waktu selesai. [1, 2] diambil, [3, 5] diambil, [4, 6] ditolak, lalu [5, 9] diambil. end hanya berubah saat sebuah acara diambil.",
      en: "The events are already sorted by end time. [1, 2] is taken, [3, 5] is taken, [4, 6] is rejected, then [5, 9] is taken. end changes only when an event is taken.",
    },
    task: {
      type: "trace",
      code: `const events = [[1, 2], [3, 5], [4, 6], [5, 9]];
let end = 0;
let count = 0;
for (let i = 0; i < events.length; i++) {
  if (events[i][0] >= end) {
    end = events[i][1];
    count++;
  }
}
console.log(count);`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["i", "end", "count"] },
        { line: 7, visit: 3, variables: ["i", "end", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "greedy-2-proof",
    prompt: {
      id: "Tujuannya memilih sebanyak mungkin acara yang tidak bertumpang tindih. Acara yang bersentuhan di ujung dianggap tidak bertumpang tindih.",
      en: "The goal is to choose as many events as possible without overlap. Events that only touch at an end do not overlap.",
    },
    choices: [
      {
        prompt: {
          id: "Aturan pilih mana yang selalu memberi jumlah maksimum?",
          en: "Which rule for the next pick always gives the maximum?",
        },
        options: [
          { id: "Waktu mulai paling awal", en: "Earliest start" },
          { id: "Durasi paling pendek", en: "Shortest duration" },
          { id: "Waktu selesai paling awal", en: "Earliest end" },
          { id: "Durasi paling panjang", en: "Longest duration" },
        ],
      },
      {
        prompt: {
          id: "Ambil sebuah jawaban optimal. Acara pertamanya diganti dengan acara yang selesai paling awal. Kenapa hasilnya tetap sah dan sama besar?",
          en: "Take an optimal answer. Replace its first event with the event that ends earliest. Why is the result still valid and just as large?",
        },
        options: [
          {
            id: "Acara pengganti selesai tidak lebih lambat, jadi acara berikutnya tidak bentrok",
            en: "The new event ends no later, so the following events do not clash",
          },
          { id: "Acara pengganti selalu paling pendek", en: "The new event is always the shortest one" },
          { id: "Acara pengganti selalu mulai paling awal", en: "The new event always starts the earliest" },
        ],
      },
    ],
    explanation: {
      id: "Ini disebut exchange argument. Satu acara ditukar satu acara, jadi jumlahnya sama, dan akhir yang lebih awal tidak mungkin menimbulkan bentrok baru. Durasi pendek gagal pada [1, 5], [4, 7], [6, 10].",
      en: "This is called an exchange argument. One event is swapped for one event, so the count is the same, and an earlier end cannot create a new clash. Shortest duration fails on [1, 5], [4, 7], [6, 10].",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "greedy-2-chain-cost",
    prompt: {
      id: "work(n) membuat acara [i, i + 2] untuk i = 0 sampai n - 1, lalu menjalankan greedy. Hitung hanya pemanggilan console.log(): satu per acara yang diperiksa dan satu per acara yang diambil. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds the events [i, i + 2] for i = 0 to n - 1, then runs the greedy. Count only the console.log() calls: one per event checked and one per event taken. How many are there for n = 9, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Semua n acara diperiksa. Yang diambil mulai di 0, 2, 4, dan seterusnya, sebanyak floor((n + 1) / 2). Totalnya n + floor((n + 1) / 2), tumbuh linear setelah data terurut.",
      en: "All n events are checked. The ones taken start at 0, 2, 4 and so on, floor((n + 1) / 2) of them. The total is n + floor((n + 1) / 2), linear once the data is sorted.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const events: number[][] = [];
  for (let i = 0; i < n; i++) events.push([i, i + 2]);
  let end = 0;
  for (const [start, finish] of events) {
    console.log("check", start);
    if (start >= end) {
      console.log("take", start);
      end = finish;
    }
  }
}`,
      call: "work(n)",
      n: 9,
      formula: "n+floor((n+1)/2)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "greedy-2-fewest-checks",
    prompt: {
      id: "Setiap elemen shifts adalah [mulai, selesai] dari satu shift, dengan mulai ≤ selesai. Seorang pengawas datang pada beberapa waktu tertentu. Sebuah shift terperiksa jika ada kunjungan pada waktu t dengan mulai ≤ t ≤ selesai. Tulis fewestVisits(shifts) yang mengembalikan banyaknya kunjungan paling sedikit agar semua shift terperiksa. Array kosong menghasilkan 0.",
      en: "Every element of shifts is [start, end] of one shift, with start ≤ end. An inspector visits at certain times. A shift is checked if some visit happens at a time t with start ≤ t ≤ end. Write fewestVisits(shifts), which returns the smallest number of visits that checks every shift. An empty array gives 0.",
    },
    starter: `function fewestVisits(shifts: number[][]): number {

}`,
    solution: `function fewestVisits(shifts: number[][]): number {
  const sorted = [...shifts].sort((a, b) => a[1] - b[1]);
  let visits = 0;
  let last = 0;
  for (const [start, end] of sorted) {
    if (visits === 0 || start > last) {
      visits++;
      last = end;
    }
  }
  return visits;
}`,
    explanation: {
      id: "Urutkan menurut waktu selesai, lalu datang selambat mungkin, yaitu di akhir shift pertama yang belum terperiksa. Kunjungan itu mencakup shift lain sebanyak mungkin. Karena ujung termasuk, kunjungan baru hanya perlu jika start > last.",
      en: "Sort by end time, then visit as late as possible, at the end of the first unchecked shift. That visit covers as many other shifts as it can. Since the ends are included, a new visit is needed only if start > last.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestVisits([[1, 4], [2, 5], [6, 8]])", expected: "2" },
        { call: "fewestVisits([[1, 9], [2, 3], [5, 6]])", expected: "2" },
        { call: "fewestVisits([])", expected: "0", hidden: true },
        { call: "fewestVisits([[0, 0]])", expected: "1", hidden: true },
        { call: "fewestVisits([[1, 2], [2, 3], [1, 2]])", expected: "1", hidden: true },
        { call: "fewestVisits([[-5, -3], [-4, -1], [0, 2]])", expected: "2", hidden: true },
      ],
    },
  },
];

import type { Question } from "../types";

const base = { version: 1, level: "queue-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const queue1: Question[] = [
  {
    ...base,
    id: "queue-1-enqueue-dequeue",
    prompt: predict,
    explanation: {
      id: "push menambah di belakang dan shift mengambil dari depan. Jadi Ana keluar dulu, lalu Budi. Cici masih menunggu, sehingga panjangnya 1.",
      en: "push adds at the back and shift takes from the front. So Ana leaves first and then Budi. Cici is still waiting, so the length is 1.",
    },
    task: {
      type: "output",
      code: `const queue = [];
queue.push("Ana");
queue.push("Budi");
console.log(queue.shift());
queue.push("Cici");
console.log(queue.shift());
console.log(queue.length);`,
    },
  },
  {
    ...base,
    id: "queue-1-add-while-emptying",
    prompt: { id: "Urutan angka yang dicetak program ini?", en: "In which order does this program print the numbers?" },
    code: `const queue = [1, 2, 3];
while (queue.length > 0) {
  const x = queue.shift();
  console.log(x);
  if (x < 3) queue.push(x * 10);
}`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "1, 10, 2, 20, 3", en: "1, 10, 2, 20, 3" },
          { id: "1, 2, 3", en: "1, 2, 3" },
          { id: "3, 2, 20, 1, 10", en: "3, 2, 20, 1, 10" },
          { id: "1, 2, 3, 10, 20", en: "1, 2, 3, 10, 20" },
        ],
      },
    ],
    explanation: {
      id: "Elemen baru masuk di belakang, di belakang semua yang sudah menunggu. Kondisi queue.length > 0 diperiksa lagi setiap putaran, jadi 10 dan 20 ikut diproses setelah 3.",
      en: "A new element joins at the back, behind everything already waiting. The condition queue.length > 0 is checked again on every turn, so 10 and 20 are processed after 3.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "queue-1-trace-head",
    prompt: {
      id: "Queue ini memakai indeks head, bukan shift. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This queue uses a head index instead of shift. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "head maju, tetapi elemen lama tetap ada di array. Saat job 8 diproses, 4 ditambahkan di belakang, sehingga loop berjalan sekali lagi. total menjadi 5, 13, lalu 17.",
      en: "head moves forward, but old elements stay in the array. While job 8 is processed, 4 is added at the back, so the loop runs once more. total becomes 5, 13 and then 17.",
    },
    task: {
      type: "trace",
      code: `const queue = [5, 8];
let head = 0;
let total = 0;
while (head < queue.length) {
  const job = queue[head];
  head++;
  total += job;
  if (job > 6) queue.push(job - 4);
}
console.log(total);`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["head", "total", "queue"] },
        { line: 7, visit: 3, variables: ["head", "total", "queue"] },
      ],
    },
  },
  {
    ...base,
    id: "queue-1-round-robin",
    prompt: {
      id: "Tugas ke-i butuh work[i] giliran (minimal 1). Semua tugas antre sesuai indeks. Tugas terdepan memakai satu giliran; jika belum selesai, ia kembali ke belakang antrean. Lengkapi finishOrder(work) agar mengembalikan indeks tugas sesuai urutan selesainya. Jangan mengubah array work.",
      en: "Task i needs work[i] turns (at least 1). All tasks queue up in index order. The task at the front uses one turn, and if it is not done it goes to the back of the queue. Complete finishOrder(work) so it returns the task indexes in the order they finish. Do not change the array work.",
    },
    starter: `function finishOrder(work: number[]): number[] {

}`,
    solution: `function finishOrder(work: number[]): number[] {
  const left = work.slice();
  const queue: number[] = [];
  for (let i = 0; i < work.length; i++) queue.push(i);
  const done: number[] = [];
  let head = 0;
  while (head < queue.length) {
    const i = queue[head++];
    left[i]--;
    if (left[i] === 0) done.push(i);
    else queue.push(i);
  }
  return done;
}`,
    explanation: {
      id: "Masukkan indeks ke queue, lalu proses dari depan sambil mengurangi sisa gilirannya pada salinan. Tugas yang belum selesai di-enqueue lagi. shift juga benar, tetapi indeks head tidak perlu menggeser elemen.",
      en: "Put the indexes in a queue, then process from the front and lower the remaining turns on a copy. Unfinished tasks are enqueued again. shift also works, but a head index moves no elements.",
    },
    task: {
      type: "code",
      tests: [
        { call: "finishOrder([3, 1, 2])", expected: "[1, 2, 0]" },
        { call: "finishOrder([1, 1, 1])", expected: "[0, 1, 2]" },
        { call: "finishOrder([])", expected: "[]", hidden: true },
        { call: "finishOrder([4])", expected: "[0]", hidden: true },
        {
          call: "(() => { const w = [2, 1]; return [finishOrder(w), w]; })()",
          expected: "[[1, 0], [2, 1]]",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "queue-1-shift-cost",
    prompt: {
      id: "work(n) menulis sendiri isi shift: setiap dequeue menggeser elemen yang tersisa. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) spells out what shift does: each dequeue moves the remaining elements. Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Dequeue pertama menggeser n - 1 elemen, berikutnya n - 2, sampai 0. Jumlahnya n(n - 1) / 2, yaitu 15 untuk n = 6, dan tumbuh kuadratik. Itu sebabnya mengosongkan queue dengan cara ini mahal.",
      en: "The first dequeue moves n - 1 elements, the next n - 2, down to 0. The sum is n(n - 1) / 2, which is 15 for n = 6, and it grows quadratically. That is why emptying a queue this way is costly.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const queue = [];
  for (let i = 0; i < n; i++) queue.push(i);
  while (queue.length > 0) {
    for (let i = 1; i < queue.length; i++) {
      console.log("move");
      queue[i - 1] = queue[i];
    }
    queue.pop();
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "queue-1-grow-with-head",
    prompt: predict,
    explanation: {
      id: "Item pendek ditambah tanda seru lalu antre lagi di belakang, sehingga a dan b selalu bergantian. Karena tidak ada shift, queue.length tetap menghitung semua enam item yang pernah masuk.",
      en: "A short item gets an exclamation mark and queues again at the back, so a and b keep taking turns. Because nothing is shifted, queue.length still counts all six items that ever entered.",
    },
    task: {
      type: "output",
      code: `const queue = ["a", "b"];
let head = 0;
while (head < queue.length) {
  const item = queue[head];
  head++;
  console.log(item);
  if (item.length < 3) queue.push(item + "!");
}
console.log(head, queue.length);`,
    },
  },
];

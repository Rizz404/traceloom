import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "queue-1-queue-vs-stack",
    prompt: predict,
    ...varying(
      [2, 5, 8, 11],
      (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `shift mengambil dari depan, pop dari belakang. Baris output pertama adalah ${a} dan ${c}. Setelah ${d} masuk ke keduanya, queue memberi yang tertua berikutnya, ${b}, sedangkan stack memberi yang terbaru, ${d}.`,
          en: `shift takes from the front, pop from the back. The first output line is ${a} and ${c}. After ${d} goes into both, the queue gives the next oldest, ${b}, while the stack gives the newest, ${d}.`,
        },
        task: {
          type: "output",
          code: `const queue = [${a}, ${b}, ${c}];
const stack = [${a}, ${b}, ${c}];
console.log(queue.shift(), stack.pop());
queue.push(${d});
stack.push(${d});
console.log(queue.shift(), stack.pop());`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "queue-1-serve-events",
    prompt: {
      id: "0 berarti layani satu orang, angka lain berarti orang dengan nomor itu datang. Tulis semua output program, satu baris per console.log().",
      en: "0 means serve one person, any other number means the person with that number arrives. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [2, 4, 9],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `${a} datang lalu dilayani. Permintaan layani berikutnya menemukan queue kosong, jadi tercetak idle, dan permintaan itu tidak disimpan. ${b} dan ${c} datang, lalu ${b} dilayani karena datang lebih dulu. Satu orang masih menunggu.`,
          en: `${a} arrives and is served. The next serve request finds the queue empty, so idle is printed and that request is not kept. ${b} and ${c} arrive, then ${b} is served because it came first. One person is still waiting.`,
        },
        task: {
          type: "output",
          code: `const queue = [];
for (const event of [${a}, 0, 0, ${b}, ${c}, 0]) {
  if (event !== 0) {
    queue.push(event);
  } else if (queue.length > 0) {
    console.log("serve", queue.shift());
  } else {
    console.log("idle");
  }
}
console.log("waiting", queue.length);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "queue-1-rounds",
    prompt: predict,
    ...varying(
      [3, 1, 2],
      (int) => [int(3, 5), int(1, 2), int(2, 5)],
      ([a, b, c]) => ({
        explanation: {
          id: `size dibaca sebelum loop dalam, jadi satu putaran hanya memproses item yang sudah antre saat putaran dimulai. Item yang ditambahkan menunggu putaran berikutnya. Item bernilai x ikut dalam x putaran, sehingga ada ${Math.max(a, b, c)} putaran.`,
          en: `size is read before the inner loop, so one round handles only the items already waiting when it starts. Added items wait for the next round. An item with value x takes part in x rounds, so there are ${Math.max(a, b, c)} rounds.`,
        },
        task: {
          type: "output",
          code: `const queue = [${a}, ${b}, ${c}];
let round = 0;
while (queue.length > 0) {
  round++;
  const size = queue.length;
  for (let i = 0; i < size; i++) {
    const x = queue.shift();
    if (x > 1) queue.push(x - 1);
  }
  console.log(round, size);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "queue-1-trace-merge",
    prompt: {
      id: "Dua queue yang terurut digabung dengan selalu mengambil elemen depan yang lebih kecil. i dan j adalah indeks head. Isi nilainya setelah baris yang diminta selesai dijalankan.",
      en: "Two sorted queues are merged by always taking the smaller front element. i and j are head indexes. Fill them in right after the given line has run.",
    },
    ...varying(
      [2, 5, 7, 11],
      (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Setiap putaran hanya satu head yang maju. Urutan yang diambil ${a} (kiri), ${b} (kanan), lalu ${c} (kiri). Queue kiri habis sehingga loop berhenti, dan ${d} belum dipindahkan ke out.`,
          en: `Only one head moves on each turn. The values are taken in the order ${a} (left), ${b} (right), then ${c} (left). The left queue is empty, so the loop stops and ${d} has not been moved to out.`,
        },
        task: {
          type: "trace",
          code: `const left = [${a}, ${c}];
const right = [${b}, ${d}];
const out = [];
let i = 0;
let j = 0;
while (i < left.length && j < right.length) {
  if (left[i] < right[j]) {
    out.push(left[i]);
    i++;
  } else {
    out.push(right[j]);
    j++;
  }
  const last = out[out.length - 1];
}
console.log(out);`,
          checkpoints: [
            { line: 14, visit: 1, variables: ["i", "j", "last"] },
            { line: 14, visit: 2, variables: ["i", "j", "last"] },
            { line: 14, visit: 3, variables: ["i", "j", "last"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "queue-1-trace-pass-turn",
    prompt: {
      id: "Giliran dioper dua kali (yang depan pindah ke belakang), lalu yang berada di depan keluar. Isi nilai variabel setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "The turn is passed twice (the front one moves to the back), then whoever is in front leaves. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [1, 4, 7, 10],
      (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Dua kali oper membuat urutan menjadi ${c}, ${d}, ${a}, ${b}, lalu ${c} keluar. Putaran kedua mulai dari ${d}, bukan dari ${a}: urutannya ${b}, ${d}, ${a}, dan ${b} keluar. Putaran ketiga mengeluarkan ${d}.`,
          en: `Passing twice gives the order ${c}, ${d}, ${a}, ${b}, then ${c} leaves. The second round starts from ${d}, not from ${a}: the order becomes ${b}, ${d}, ${a}, and ${b} leaves. The third round removes ${d}.`,
        },
        task: {
          type: "trace",
          code: `const queue = [${a}, ${b}, ${c}, ${d}];
while (queue.length > 1) {
  for (let i = 0; i < 2; i++) queue.push(queue.shift());
  const out = queue.shift();
  console.log("out", out);
}`,
          checkpoints: [
            { line: 5, visit: 1, variables: ["out", "queue"] },
            { line: 5, visit: 2, variables: ["out", "queue"] },
            { line: 5, visit: 3, variables: ["out", "queue"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "queue-1-head-counts",
    prompt: {
      id: "Queue ini memakai indeks head. Tentukan tiga nilai setelah program selesai.",
      en: "This queue uses a head index. Work out three values after the program ends.",
    },
    code: `const queue = [4, 5];
let head = 0;
head++;
queue.push(6);
head++;
queue.push(7);`,
    choices: [
      {
        prompt: { id: "queue[head]", en: "queue[head]" },
        options: [
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "6", en: "6" },
          { id: "7", en: "7" },
        ],
      },
      {
        prompt: { id: "queue.length", en: "queue.length" },
        options: [
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "2", en: "2" },
        ],
      },
      {
        prompt: { id: "Banyaknya elemen yang masih menunggu", en: "Number of elements still waiting" },
        options: [
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Dua kali head++ melewati 4 dan 5, jadi elemen depan adalah 6. Array tidak pernah dipotong, sehingga panjangnya 4. Yang menunggu adalah length - head = 2.",
      en: "Two head++ steps pass 4 and 5, so the front element is 6. The array is never cut, so its length is 4. The number waiting is length - head = 2.",
    },
    task: { type: "choice", answers: [2, 0, 2] },
  },
  {
    ...base,
    id: "queue-1-two-stacks",
    prompt: {
      id: "Program ini membuat queue dari dua stack. Apa yang dicetak?",
      en: "This program builds a queue from two stacks. What does it print?",
    },
    code: `const inbox = [1, 2];
const outbox = [];
function take(): number {
  if (outbox.length === 0) {
    while (inbox.length > 0) outbox.push(inbox.pop());
  }
  return outbox.pop();
}
console.log(take());
inbox.push(3);
console.log(take());`,
    choices: [
      {
        prompt: { id: "Output, satu nilai per baris", en: "Output, one value per line" },
        options: [
          { id: "2, 1", en: "2, 1" },
          { id: "1, 3", en: "1, 3" },
          { id: "1, 2", en: "1, 2" },
          { id: "2, 3", en: "2, 3" },
        ],
      },
    ],
    explanation: {
      id: "Memindahkan inbox ke outbox membalik urutan, sehingga 1 ada di puncak. 3 masuk ke inbox dan harus menunggu, karena outbox masih berisi 2. Jadi urutannya 1, lalu 2: tetap first in, first out.",
      en: "Moving inbox into outbox reverses the order, so 1 is on top. 3 goes into inbox and has to wait, because outbox still holds 2. So the order is 1 and then 2: still first in, first out.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "queue-1-recent-counts",
    prompt: {
      id: "times berisi waktu permintaan yang terurut naik (boleh sama). Lengkapi recentCounts(times, window): untuk setiap waktu t, hitung berapa permintaan sampai saat itu (termasuk dirinya) yang waktunya minimal t - window. Kembalikan semua hitungan sebagai array. window minimal 0, dan times boleh kosong.",
      en: "times holds request times in ascending order (repeats allowed). Complete recentCounts(times, window): for every time t, count the requests so far (including itself) whose time is at least t - window. Return all counts as an array. window is at least 0, and times may be empty.",
    },
    starter: `function recentCounts(times: number[], window: number): number[] {
  return [];
}`,
    solution: `function recentCounts(times: number[], window: number): number[] {
  const queue: number[] = [];
  const counts: number[] = [];
  let head = 0;
  for (const t of times) {
    queue.push(t);
    while (queue[head] < t - window) head++;
    counts.push(queue.length - head);
  }
  return counts;
}`,
    explanation: {
      id: "Waktu yang datang lebih dulu juga kedaluwarsa lebih dulu, jadi cukup buang dari depan queue selama terlalu lama. Yang tersisa adalah jawabannya. Waktu tepat t - window masih dihitung.",
      en: "Times that arrive first also expire first, so it is enough to drop from the front while they are too old. What remains is the answer. A time of exactly t - window still counts.",
    },
    task: {
      type: "code",
      tests: [
        { call: "recentCounts([1, 2, 5, 6], 3)", expected: "[1, 2, 2, 2]" },
        { call: "recentCounts([10, 20, 30], 5)", expected: "[1, 1, 1]" },
        { call: "recentCounts([], 3)", expected: "[]", hidden: true },
        { call: "recentCounts([4, 4, 4], 0)", expected: "[1, 2, 3]", hidden: true },
        { call: "recentCounts([1, 4], 3)", expected: "[1, 2]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "queue-1-halving-bug",
    prompt: {
      id: "processOrder(jobs) memproses angka positif sebagai queue. Setiap angka yang diproses dicatat. Jika lebih dari 1, setengahnya (dibulatkan ke bawah) antre lagi di belakang. Fungsi mengembalikan catatan itu, dan jobs kosong menghasilkan array kosong. Kode ini salah. Temukan dan perbaiki.",
      en: "processOrder(jobs) handles positive numbers as a queue. Every number handled is recorded. If it is greater than 1, half of it (rounded down) queues again at the back. The function returns that record, and empty jobs give an empty array. This code is wrong. Find the bug and fix it.",
    },
    starter: `function processOrder(jobs: number[]): number[] {
  const queue = jobs.slice();
  const done: number[] = [];
  for (let i = 0; i < queue.length; i++) {
    const job = queue.shift();
    done.push(job);
    if (job > 1) queue.push(Math.floor(job / 2));
  }
  return done;
}`,
    solution: `function processOrder(jobs: number[]): number[] {
  const queue = jobs.slice();
  const done: number[] = [];
  while (queue.length > 0) {
    const job = queue.shift();
    done.push(job);
    if (job > 1) queue.push(Math.floor(job / 2));
  }
  return done;
}`,
    explanation: {
      id: "i naik sementara shift memendekkan queue, jadi loop berhenti saat masih ada yang menunggu. Untuk mengosongkan queue, pakai kondisi queue.length > 0.",
      en: "i goes up while shift makes the queue shorter, so the loop stops while items are still waiting. To empty a queue, use the condition queue.length > 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "processOrder([4, 1])", expected: "[4, 1, 2, 1]" },
        { call: "processOrder([1, 1, 1])", expected: "[1, 1, 1]" },
        { call: "processOrder([])", expected: "[]", hidden: true },
        { call: "processOrder([5])", expected: "[5, 2, 1]", hidden: true },
        { call: "processOrder([2, 3])", expected: "[2, 3, 1, 1]", hidden: true },
      ],
    },
  },
];

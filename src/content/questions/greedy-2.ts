import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "greedy-2-touching",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [4, 7, 9, 12],
      (int) => {
        const p = int(3, 6);
        const r = p + int(2, 4);
        const s = r + int(2, 4);
        return [p, r, s, s + int(3, 5)];
      },
      ([p, r, s, u]) => ({
        explanation: {
          id: `Kondisi > menolak acara yang mulai tepat saat acara terakhir selesai. [${p}, ${r}] mulai di ${p}, sama dengan end, jadi ditolak. end tetap ${p}, sehingga [${r}, ${s}] dan [${s + 1}, ${u}] diterima. Dengan >= keempat acara akan diterima.`,
          en: `The condition > rejects an event that starts exactly when the last one ends. [${p}, ${r}] starts at ${p}, equal to end, so it is rejected. end stays ${p}, so [${r}, ${s}] and [${s + 1}, ${u}] are taken. With >= all four events would be taken.`,
        },
        task: {
          type: "output",
          code: `const events = [[${r}, ${s}], [${s + 1}, ${u}], [1, ${p}], [${p}, ${r}]];
events.sort((a, b) => a[1] - b[1]);
let end = 0;
for (const [start, finish] of events) {
  if (start > end) {
    console.log(start, finish);
    end = finish;
  }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "greedy-2-end-always",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [4, 6, 8, 1],
      (int) => {
        const p = int(3, 6);
        const r = p + int(2, 3);
        return [p, r, r + int(1, 3), int(1, 3)];
      },
      ([p, r, s, gap]) => ({
        explanation: {
          id: `Program ini mengubah end juga saat acara ditolak. [${p - 1}, ${r}] ditolak tetapi menggeser end ke ${r}. Akibatnya [${r - 1}, ${s}] ikut ditolak, padahal acara itu mulai setelah [1, ${p}] selesai. end hanya boleh berubah saat acara diterima.`,
          en: `This program changes end even when an event is rejected. [${p - 1}, ${r}] is rejected but moves end to ${r}. So [${r - 1}, ${s}] is rejected as well, although it starts after [1, ${p}] has ended. end must change only when an event is taken.`,
        },
        task: {
          type: "output",
          code: `const events = [[${s + gap}, ${s + gap + 2}], [${p - 1}, ${r}], [1, ${p}], [${r - 1}, ${s}]];
events.sort((a, b) => a[1] - b[1]);
let end = 0;
for (const [start, finish] of events) {
  if (start >= end) {
    console.log(start, finish);
  }
  end = finish;
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "greedy-2-idle-gaps",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [1, 4, 2, 3],
      (int) => {
        const s = int(1, 3);
        return [s, s + int(2, 5), int(1, 3), int(1, 4)];
      },
      ([s, a, g, h]) => ({
        explanation: {
          id: `Yang dicetak adalah waktu kosong sebelum setiap acara yang diterima, dengan ruangan dihitung dari waktu 0. [${s}, ${a}] memberi ${s}. [${a - 1}, ${a + g + 1}] ditolak sehingga tidak mencetak apa pun. [${a + g}, ${a + g + 2}] memberi ${g}, dan acara terakhir memberi ${h}.`,
          en: `The program prints the idle time before every event it takes, with the room counted from time 0. [${s}, ${a}] gives ${s}. [${a - 1}, ${a + g + 1}] is rejected, so it prints nothing. [${a + g}, ${a + g + 2}] gives ${g}, and the last event gives ${h}.`,
        },
        task: {
          type: "output",
          code: `const events = [[${a + g}, ${a + g + 2}], [${s}, ${a}], [${a + g + 2 + h}, ${a + g + h + 5}], [${a - 1}, ${a + g + 1}]];
events.sort((a, b) => a[1] - b[1]);
let end = 0;
for (const [start, finish] of events) {
  if (start >= end) {
    console.log(start - end);
    end = finish;
  }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "greedy-2-shortest-trace",
    prompt: {
      id: "Program ini memilih acara yang paling pendek lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program picks the shortest event first. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "[6, 9] diambil pertama karena paling pendek, lalu [16, 20]. [1, 7] dan [8, 15] sama-sama bentrok dengan [6, 9], jadi count berhenti di 2. Padahal [1, 7], [8, 15], dan [16, 20] bisa diambil bertiga. Satu acara pendek di tengah menghalangi dua acara sekaligus.",
      en: "[6, 9] is taken first because it is the shortest, then [16, 20]. [1, 7] and [8, 15] both clash with [6, 9], so count stops at 2. Yet [1, 7], [8, 15] and [16, 20] can all be taken. One short event in the middle blocks two events at once.",
    },
    task: {
      type: "trace",
      code: `const events = [[1, 7], [16, 20], [8, 15], [6, 9]];
events.sort((a, b) => a[1] - a[0] - (b[1] - b[0]));
const taken: number[][] = [];
for (const [start, finish] of events) {
  let free = true;
  for (const [s, f] of taken) {
    if (start < f && s < finish) free = false;
  }
  if (free) taken.push([start, finish]);
  const count = taken.length;
  console.log(count);
}`,
      checkpoints: [
        { line: 10, visit: 2, variables: ["free", "count"] },
        { line: 10, visit: 3, variables: ["free", "count"] },
        { line: 10, visit: 4, variables: ["free", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "greedy-2-latest-start",
    prompt: {
      id: "Program ini bekerja mundur: acara yang mulai paling akhir diperiksa lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program works backwards: the event that starts last is checked first. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "[6, 8] diambil, jadi limit menjadi 6. [5, 9] selesai setelah limit dan ditolak. [3, 5] diambil, [1, 4] ditolak, lalu [0, 2] diambil. Ini cermin dari aturan selesai paling awal: memilih mulai paling akhir menyisakan waktu paling banyak di depannya.",
      en: "[6, 8] is taken, so limit becomes 6. [5, 9] ends after limit and is rejected. [3, 5] is taken, [1, 4] is rejected, then [0, 2] is taken. This mirrors the earliest end rule: taking the latest start leaves the most time before it.",
    },
    task: {
      type: "trace",
      code: `const events = [[3, 5], [0, 2], [6, 8], [1, 4], [5, 9]];
events.sort((a, b) => b[0] - a[0]);
let limit = 100;
let count = 0;
for (const [start, finish] of events) {
  if (finish <= limit) {
    limit = start;
    count++;
  }
  console.log(limit);
}`,
      checkpoints: [
        { line: 10, visit: 2, variables: ["limit", "count"] },
        { line: 10, visit: 3, variables: ["limit", "count"] },
        { line: 10, visit: 5, variables: ["limit", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "greedy-2-removals",
    prompt: {
      id: "Acara [mulai, selesai]: [1, 10], [2, 4], [4, 6], [5, 7], [7, 9]. Satu ruangan, dan acara yang hanya bersentuhan tidak bentrok. Berapa acara paling sedikit yang harus dibatalkan agar sisanya tidak bentrok?",
      en: "Events [start, end]: [1, 10], [2, 4], [4, 6], [5, 7], [7, 9]. There is one room, and events that only touch do not clash. What is the smallest number of events to cancel so that the rest do not clash?",
    },
    choices: [
      {
        prompt: { id: "Acara yang dibatalkan", en: "Events cancelled" },
        options: [
          { id: "3", en: "3" },
          { id: "2", en: "2" },
          { id: "1", en: "1" },
        ],
      },
    ],
    explanation: {
      id: "Membatalkan sesedikit mungkin sama dengan mempertahankan sebanyak mungkin. Aturan selesai paling awal mempertahankan [2, 4], [4, 6], [7, 9], yaitu 3 dari 5 acara. Jadi 2 dibatalkan.",
      en: "Cancelling as few as possible is the same as keeping as many as possible. The earliest end rule keeps [2, 4], [4, 6], [7, 9], which is 3 of 5 events. So 2 are cancelled.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "greedy-2-paid-events",
    prompt: {
      id: "Sekarang setiap acara punya bayaran, ditulis dalam kurung: [1, 4] (3), [4, 6] (4), [3, 9] (20). Acara yang hanya bersentuhan tidak bentrok. Tujuannya total bayaran terbesar di satu ruangan.",
      en: "Now every event has a payment, shown in parentheses: [1, 4] (3), [4, 6] (4), [3, 9] (20). Events that only touch do not clash. The goal is the largest total payment in one room.",
    },
    choices: [
      {
        prompt: { id: "Total dari aturan selesai paling awal", en: "Total from the earliest end rule" },
        options: [
          { id: "20", en: "20" },
          { id: "7", en: "7" },
          { id: "27", en: "27" },
        ],
      },
      {
        prompt: {
          id: "Langkah exchange argument mana yang gagal di sini?",
          en: "Which step of the exchange argument fails here?",
        },
        options: [
          { id: "Acara pengganti bisa bentrok dengan acara berikutnya", en: "The new event can clash with the following events" },
          { id: "Acara pengganti bisa dibayar lebih sedikit, jadi total turun", en: "The new event can pay less, so the total drops" },
          { id: "Acara tidak bisa diurutkan menurut waktu selesai", en: "The events cannot be sorted by end time" },
        ],
      },
    ],
    explanation: {
      id: "Aturan itu mengambil [1, 4] dan [4, 6] dengan total 7, padahal [3, 9] sendirian bernilai 20. Menukar acara tetap menjaga jumlah acara dan tidak membuat bentrok, tetapi tidak menjaga total bayaran.",
      en: "The rule takes [1, 4] and [4, 6] for a total of 7, while [3, 9] alone is worth 20. Swapping events keeps the number of events and creates no clash, but it does not keep the total payment.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "greedy-2-cover-road",
    prompt: {
      id: "Jalan dari titik 0 sampai target harus ditutup seluruhnya dengan terpal. Setiap elemen pieces adalah [mulai, selesai], bulat dari 0 sampai 1000 dengan mulai ≤ selesai, dan target juga dari 0 sampai 1000. Terpal boleh bertumpang tindih. Tulis fewestPieces(pieces, target) yang mengembalikan banyaknya terpal paling sedikit, atau -1 jika jalan tidak bisa ditutup. Jika target 0, hasilnya 0.",
      en: "The road from point 0 to target must be covered completely with tarps. Every element of pieces is [start, end], whole numbers from 0 to 1000 with start ≤ end, and target is also from 0 to 1000. Tarps may overlap. Write fewestPieces(pieces, target), which returns the smallest number of tarps, or -1 if the road cannot be covered. If target is 0, the result is 0.",
    },
    starter: `function fewestPieces(pieces: number[][], target: number): number {

}`,
    solution: `function fewestPieces(pieces: number[][], target: number): number {
  let reach = 0;
  let used = 0;
  while (reach < target) {
    let best = reach;
    for (const [start, end] of pieces) {
      if (start <= reach && end > best) best = end;
    }
    if (best === reach) return -1;
    reach = best;
    used++;
  }
  return used;
}`,
    explanation: {
      id: "Di antara semua terpal yang mulai tidak melewati titik yang sudah tertutup, ambil yang selesainya paling jauh. Terpal lain dalam kelompok itu tidak bisa memberi lebih. Jika tidak ada yang menambah jangkauan, ada celah. Memilih terpal terpanjang atau yang mulai paling awal bisa memakai terlalu banyak terpal.",
      en: "Among all tarps that start no later than the covered point, take the one that ends farthest. No other tarp of that group can give more. If none extends the reach, there is a gap. Picking the longest tarp or the earliest start can use too many tarps.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestPieces([[0, 4], [4, 8], [2, 7]], 8)", expected: "2" },
        { call: "fewestPieces([[0, 2], [3, 5]], 5)", expected: "-1" },
        { call: "fewestPieces([], 0)", expected: "0", hidden: true },
        { call: "fewestPieces([[0, 2], [0, 5], [5, 9]], 9)", expected: "2", hidden: true },
        { call: "fewestPieces([[1, 5]], 5)", expected: "-1", hidden: true },
        { call: "fewestPieces([[5, 7], [2, 9], [0, 3], [1, 5]], 9)", expected: "2", hidden: true },
        { call: "fewestPieces([[2, 9], [0, 5], [5, 10]], 10)", expected: "2", hidden: true },
        { call: "fewestPieces([[0, 4], [1, 8], [4, 9]], 9)", expected: "2", hidden: true },
        { call: "fewestPieces([[0, 4], [2, 5], [4, 9]], 9)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "greedy-2-two-rooms-bug",
    prompt: {
      id: "Sekarang ada dua ruangan. Setiap elemen events adalah [mulai, selesai], bulat dari 0 sampai 1000 dengan mulai < selesai. Acara yang hanya bersentuhan tidak bentrok. mostEvents(events) harus mengembalikan banyaknya acara paling banyak yang bisa diterima. Array kosong menghasilkan 0. Kode ini salah. Cari dan perbaiki.",
      en: "Now there are two rooms. Every element of events is [start, end], whole numbers from 0 to 1000 with start < end. Events that only touch do not clash. mostEvents(events) must return the largest number of events that can be accepted. An empty array gives 0. This code is wrong. Find and fix the bug.",
    },
    starter: `function mostEvents(events: number[][]): number {
  const sorted = [...events].sort((a, b) => a[1] - b[1]);
  let first = 0;
  let second = 0;
  let count = 0;
  for (const [start, end] of sorted) {
    if (start >= first) {
      first = end;
      count++;
    } else if (start >= second) {
      second = end;
      count++;
    }
  }
  return count;
}`,
    solution: `function mostEvents(events: number[][]): number {
  const sorted = [...events].sort((a, b) => a[1] - b[1]);
  let early = 0;
  let late = 0;
  let count = 0;
  for (const [start, end] of sorted) {
    if (start >= late) {
      late = end;
      count++;
    } else if (start >= early) {
      early = late;
      late = end;
      count++;
    }
  }
  return count;
}`,
    explanation: {
      id: "Urutan menurut waktu selesai sudah benar. Yang salah adalah pilihan ruangan. Jika kedua ruangan bisa dipakai, pilih yang baru saja kosong, yaitu yang waktu selesainya paling akhir. Ruangan yang sudah lama kosong disimpan untuk acara yang mulai lebih awal. Di solusi, late selalu tidak lebih kecil daripada early.",
      en: "Sorting by end time is right. The choice of room is wrong. If both rooms can be used, pick the one that became free last, the one with the latest end time. The room that has been free longer is kept for an event that starts earlier. In the solution late is never smaller than early.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mostEvents([[0, 3], [1, 4], [5, 6], [3, 7]])", expected: "4" },
        { call: "mostEvents([[0, 1], [1, 2], [2, 3]])", expected: "3" },
        { call: "mostEvents([])", expected: "0", hidden: true },
        { call: "mostEvents([[0, 9], [0, 9], [0, 9]])", expected: "2", hidden: true },
        { call: "mostEvents([[0, 10], [0, 10], [1, 2], [3, 4]])", expected: "3", hidden: true },
        { call: "mostEvents([[4, 6]])", expected: "1", hidden: true },
        { call: "mostEvents([[0, 5], [5, 8], [2, 9]])", expected: "3", hidden: true },
      ],
    },
  },
];

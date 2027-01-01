import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "pattern-recognition-1" };
const which = { id: "Pendekatan", en: "Approach" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const patternRecognition1: Question[] = [
  {
    ...base,
    id: "pattern-recognition-1-parcels",
    prompt: {
      id: "Berat paket sudah diurutkan naik. Cari apakah ada dua paket berbeda yang beratnya berjumlah tepat sama dengan kapasitas sebuah loker. Waktu harus O(n) dan memori tambahan O(1). Pendekatan mana yang cocok?",
      en: "Parcel weights are already sorted in ascending order. Find whether two different parcels add up to exactly the capacity of a locker. Time must be O(n) and extra memory O(1). Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Simpan berat yang sudah dilihat di hash set", en: "Store the weights seen so far in a hash set" },
          { id: "Dua pointer dari kedua ujung", en: "Two pointers from both ends" },
          { id: "Coba semua pasangan paket", en: "Try every pair of parcels" },
          { id: "Breadth-first search", en: "Breadth-first search" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah data sudah terurut, mencari pasangan, dan memori O(1). Dua pointer dari kedua ujung memenuhi semuanya. Hash set juga O(n), tetapi memakai memori O(n).",
      en: "The clues are sorted data, a search for a pair and O(1) memory. Two pointers from both ends meet all of them. A hash set is also O(n) but uses O(n) memory.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "pattern-recognition-1-doors",
    prompt: {
      id: "Sebuah museum punya banyak ruang yang dihubungkan pintu dua arah. Cari jumlah pintu paling sedikit yang harus dilewati dari pintu masuk ke ruang lukisan. Pendekatan mana yang cocok?",
      en: "A museum has many rooms connected by two-way doors. Find the smallest number of doors you must pass to get from the entrance to the painting room. Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Depth-first search, lalu pakai jalur pertama yang ditemukan", en: "Depth-first search, then take the first path found" },
          { id: "Binary search pada nomor ruang", en: "Binary search on the room numbers" },
          { id: "Breadth-first search dari pintu masuk", en: "Breadth-first search from the entrance" },
          { id: "Prefix sum atas daftar ruang", en: "Prefix sums over the list of rooms" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah langkah paling sedikit saat setiap langkah berbiaya sama. BFS menjelajah lapis demi lapis, jadi pertama kali sampai berarti jalur terpendek. Jalur pertama dari DFS bisa jauh lebih panjang.",
      en: "The clue is the fewest steps when every step costs the same. BFS explores layer by layer, so the first arrival is a shortest path. The first path DFS finds can be much longer.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "pattern-recognition-1-meet",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Karena array terurut, jumlah yang terlalu kecil diperbaiki dengan menaikkan left, dan yang terlalu besar dengan menurunkan right. Pasangan yang diperiksa adalah 1+12, 3+12, 3+10, lalu 4+10 yang berjumlah 14.",
      en: "Because the array is sorted, a sum that is too small is fixed by raising left, and one that is too large by lowering right. The pairs checked are 1+12, 3+12, 3+10, then 4+10, which adds up to 14.",
    },
    task: {
      type: "output",
      code: `const weights = [1, 3, 4, 8, 10, 12];
let left = 0;
let right = weights.length - 1;
while (left < right) {
  const sum = weights[left] + weights[right];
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
    id: "pattern-recognition-1-sales",
    prompt: {
      id: "Sebuah toko punya catatan untung rugi harian yang tidak berubah lagi. Angkanya bisa negatif. Akan ada ribuan pertanyaan berbentuk: berapa total dari hari a sampai hari b? Pendekatan mana yang cocok?",
      en: "A shop has a record of daily profit and loss that no longer changes. The numbers can be negative. There will be thousands of questions of the form: what is the total from day a to day b? Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Bangun prefix sum sekali, lalu kurangkan dua entry", en: "Build prefix sums once, then subtract two entries" },
          { id: "Sliding window berukuran tetap", en: "A fixed size sliding window" },
          { id: "Simpan semua angka di heap", en: "Keep all the numbers in a heap" },
          { id: "Union find atas hari-hari", en: "Union find over the days" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah data tetap, banyak pertanyaan, dan jumlah sebuah rentang. Prefix sum menjawab tiap pertanyaan dalam O(1), juga untuk angka negatif. Panjang rentangnya berbeda-beda, jadi satu window berukuran tetap tidak cukup.",
      en: "The clues are fixed data, many questions and the sum of a range. Prefix sums answer each question in O(1), negative numbers included. The range lengths differ, so one fixed size window is not enough.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "pattern-recognition-1-folders",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: 'Nama folder ditumpuk, dan ".." membuang yang paling akhir masuk. Itu petunjuk stack: yang terakhir masuk, pertama keluar. Setelah "docs" dibuang, "img" berada tepat di atas "home".',
      en: 'Folder names pile up, and ".." removes the one added last. That is the clue for a stack: last in, first out. After "docs" is removed, "img" sits right on top of "home".',
    },
    task: {
      type: "trace",
      code: `const steps = ["home", "docs", "..", "img", "..", ".."];
const path: string[] = [];
for (const step of steps) {
  if (step === "..") {
    path.pop();
  } else {
    path.push(step);
  }
}`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["path"] },
        { line: 5, visit: 1, variables: ["path"] },
        { line: 7, visit: 3, variables: ["path"] },
        { line: 5, visit: 3, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "pattern-recognition-1-first-repeat",
    prompt: {
      id: "Pengunjung memindai kartu satu per satu. Tulis firstRepeat(ids) yang mengembalikan id pertama yang dipindai untuk kedua kalinya, menurut posisi pemindaian kedua itu. Kalau tidak ada yang berulang, kembalikan undefined. Solusimu harus O(n) rata-rata. Membandingkan setiap pasangan akan melewati batas operasi pada input besar.",
      en: "Visitors scan their cards one by one. Write firstRepeat(ids), which returns the first id that is scanned a second time, judged by where that second scan happens. Return undefined when nothing repeats. Your solution must be O(n) on average. Comparing every pair will exceed the operation limit on large input.",
    },
    starter: `function firstRepeat(ids: number[]): number | undefined {
  return ids[0];
}`,
    solution: `function firstRepeat(ids: number[]): number | undefined {
  const seen = new Set<number>();
  for (const id of ids) {
    if (seen.has(id)) return id;
    seen.add(id);
  }
  return undefined;
}`,
    explanation: {
      id: 'Petunjuknya adalah pertanyaan "sudah pernah lihat ini?" di setiap langkah. Set menjawabnya dalam O(1) rata-rata, dan loop berhenti pada pengulangan pertama.',
      en: 'The clue is the question "have I seen this before?" at every step. A Set answers it in O(1) on average, and the loop stops at the first repeat.',
    },
    task: {
      type: "code",
      tests: [
        { call: "firstRepeat([4, 7, 4, 7])", expected: "4" },
        { call: "firstRepeat([1, 2, 3])", expected: "undefined" },
        { call: "firstRepeat([5, 8, 8, 5])", expected: "8", hidden: true },
        { call: "[firstRepeat([]), firstRepeat([9])]", expected: "[undefined, undefined]", hidden: true },
        { call: "firstRepeat([0, -1, 0])", expected: "0", hidden: true },
        { call: "firstRepeat(Array.from({ length: 8000 }, (_, i) => i))", expected: "undefined", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "pattern-recognition-1-sorted-positions",
    prompt: predict,
    ...varying(
      [11, 3, 24, 6],
      (int) => [int(9, 12), int(1, 4), int(22, 26), int(5, 8)],
      ([hi, lo, top, mid]) => ({
        explanation: {
          id: `1 dan 2 adalah posisi di salinan yang sudah diurutkan, yaitu nilai ${mid} dan ${hi}. Di prices, posisi itu berisi ${lo} dan ${top}, jadi baris output kedua ${lo + top}, bukan ${mid + hi}. Mengurutkan mengubah index. Kalau soal meminta posisi asli, simpan index bersama nilainya atau pakai map.`,
          en: `1 and 2 are positions in the sorted copy, where the values are ${mid} and ${hi}. In prices those positions hold ${lo} and ${top}, so the second output line is ${lo + top}, not ${mid + hi}. Sorting changes the indices. When a problem asks for the original positions, keep each index with its value or use a map.`,
        },
        task: {
          type: "output",
          code: `const prices = [${hi}, ${lo}, ${top}, ${mid}];
const sorted = [...prices].sort((a, b) => a - b);
const target = ${mid + hi};
let left = 0;
let right = sorted.length - 1;
while (sorted[left] + sorted[right] !== target) {
  if (sorted[left] + sorted[right] > target) right--;
  else left++;
}
console.log(left, right);
console.log(prices[left] + prices[right]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "pattern-recognition-1-playlist",
    prompt: predict,
    ...varying(
      [7, 2, 1, 3, 2, 1],
      (int) => [int(4, 9), int(1, 3), int(1, 3), int(1, 3), int(1, 3), int(1, 3)],
      ([f, p, q, r, s, t]) => {
        const songs = [f, p, q, r, r, s, t];
        const sizes = [2, 3, 4, 5, 6].map((i) => new Set(songs.slice(i - 2, i + 1)).size);
        return {
          explanation: {
            id: `Yang ditanya adalah 3 lagu berurutan yang terus bergeser: satu masuk, satu keluar. counts menyimpan jumlah tiap lagu di dalam jendela itu, jadi counts.size adalah banyaknya lagu berbeda. Saat i = 3, lagu ${f} keluar dan jumlahnya 0, jadi harus dihapus. Tanpa delete, baris output kedua menjadi ${sizes[1] + 1}, bukan ${sizes[1]}.`,
            en: `The question is about 3 songs in a row that keep moving: one comes in, one goes out. counts holds how often each song is inside that window, so counts.size is the number of different songs. At i = 3, song ${f} leaves and its count is 0, so it must be deleted. Without delete, the second output line would be ${sizes[1] + 1}, not ${sizes[1]}.`,
          },
          task: {
            type: "output",
            code: `const songs = [${songs.join(", ")}];
const counts = new Map<number, number>();
for (let i = 0; i < songs.length; i++) {
  counts.set(songs[i], (counts.get(songs[i]) ?? 0) + 1);
  if (i >= 3) {
    const old = songs[i - 3];
    counts.set(old, counts.get(old)! - 1);
    if (counts.get(old) === 0) counts.delete(old);
  }
  if (i >= 2) console.log(counts.size);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "pattern-recognition-1-vowel-ranges",
    prompt: predict,
    ...varying(
      [0, 0, 2, 2],
      (int) => [int(0, 1), int(0, 2), int(2, 3), int(0, 2)],
      ([l1, a, l2, b]) => {
        const word = "education";
        const r1 = [4, 6, 7][a];
        const r2 = [4, 6, 7][b];
        const count = (l: number, r: number) => [...word.slice(l, r + 1)].filter((c) => "aeiou".includes(c)).length;
        return {
          explanation: {
            id: `counts[i] adalah banyaknya huruf vokal sebelum index i, jadi panjangnya ${word.length + 1}. Vokal dari index ${l1} sampai ${r1} ada ${count(l1, r1)}, dan dari ${l2} sampai ${r2} ada ${count(l2, r2)}. Rumusnya memakai counts[to + 1]. Kalau memakai counts[to], huruf di index to tidak terhitung.`,
            en: `counts[i] is the number of vowels before index i, so its length is ${word.length + 1}. There are ${count(l1, r1)} vowels from index ${l1} to ${r1}, and ${count(l2, r2)} from ${l2} to ${r2}. The formula uses counts[to + 1]. With counts[to], the letter at index to would be left out.`,
          },
          task: {
            type: "output",
            code: `const word = "${word}";
const counts = [0];
for (const ch of word) {
  counts.push(counts[counts.length - 1] + ("aeiou".includes(ch) ? 1 : 0));
}
console.log(counts.length);
for (const [from, to] of [[${l1}, ${r1}], [${l2}, ${r2}]]) {
  console.log(counts[to + 1] - counts[from]);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "pattern-recognition-1-warmer",
    prompt: {
      id: "waiting menyimpan index hari yang belum menemukan hari yang lebih hangat. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "waiting holds the indices of days that have not found a warmer day yet. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [33, 7, 2, 5, 36],
      (int) => [int(31, 34), int(0, 9), int(0, 8), int(0, 7), int(35, 39)],
      ([a, x, y, z, e]) => {
        const second = y >= x ? y + 1 : y;
        let third = z;
        for (const used of [x, second].sort((m, n) => m - n)) if (third >= used) third++;
        const temps = [a, 20 + x, 20 + second, 20 + third, e];
        const stack = [0];
        const id: string[] = [];
        const en: string[] = [];
        for (let i = 1; i < temps.length; i++) {
          const gone: number[] = [];
          while (stack.length > 0 && temps[stack[stack.length - 1]] < temps[i]) gone.push(stack.pop()!);
          stack.push(i);
          id.push(`Suhu ${temps[i]} di index ${i} ${gone.length ? `mengeluarkan index ${gone.join(", lalu ")}` : "tidak mengeluarkan siapa pun"}.`);
          en.push(`The ${temps[i]} at index ${i} removes ${gone.length ? `index ${gone.join(", then ")}` : "nothing"}.`);
        }
        return {
          explanation: {
            id: `Hari yang paling akhir menunggu dijawab paling dulu, itu petunjuk stack. ${id.join(" ")}`,
            en: `The day that started waiting last is answered first, which is the clue for a stack. ${en.join(" ")}`,
          },
          task: {
            type: "trace",
            code: `const temps = [${temps.join(", ")}];
const wait = [0, 0, 0, 0, 0];
const waiting: number[] = [];
for (let i = 0; i < temps.length; i++) {
  while (waiting.length > 0 && temps[waiting[waiting.length - 1]] < temps[i]) {
    const day = waiting.pop()!;
    wait[day] = i - day;
  }
  waiting.push(i);
}`,
            checkpoints: [
              { line: 9, visit: 3, variables: ["waiting"] },
              { line: 9, visit: 4, variables: ["waiting", "wait"] },
              { line: 9, visit: 5, variables: ["waiting", "wait"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "pattern-recognition-1-guests",
    prompt: {
      id: "arrive berisi jam datang dan leave berisi jam pulang para tamu, masing-masing sudah diurutkan. Tamu yang pulang di jam t sudah tidak ada saat tamu lain datang di jam t. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "arrive holds the arrival times and leave the departure times of guests, each sorted. A guest leaving at time t is gone when another arrives at time t. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Yang ditanya adalah banyak tamu terbanyak pada satu saat. Karena kedua daftar terurut, cukup satu index out yang hanya maju. Sebelum tamu baru dihitung, semua yang sudah pulang dikurangi. Tamu pertama pulang tepat saat tamu ketiga datang, dan <= membuatnya sudah pulang. best tidak pernah turun, walaupun inside turun.",
      en: "The question is the largest number of guests at one moment. Because both lists are sorted, one index out that only moves forward is enough. Before a new guest is counted, everyone who already left is removed. The first guest leaves exactly when the third arrives, and <= counts them as gone. best never drops, even when inside does.",
    },
    task: {
      type: "trace",
      code: `const arrive = [1, 2, 4, 5, 9];
const leave = [4, 7, 8, 10, 11];
let inside = 0;
let best = 0;
let out = 0;
for (const time of arrive) {
  while (leave[out] <= time) {
    out++;
    inside--;
  }
  inside++;
  best = Math.max(best, inside);
}`,
      checkpoints: [
        { line: 12, visit: 3, variables: ["inside", "best", "out"] },
        { line: 12, visit: 4, variables: ["inside", "best", "out"] },
        { line: 12, visit: 5, variables: ["inside", "best", "out"] },
      ],
    },
  },
  {
    ...base,
    id: "pattern-recognition-1-print-jobs",
    prompt: {
      id: "Pekerjaan cetak terus berdatangan sepanjang hari. Setiap kali printer kosong, ia mengambil pekerjaan menunggu yang halamannya paling sedikit. Menambah dan mengambil pekerjaan masing-masing harus O(log n). Pendekatan mana yang cocok?",
      en: "Print jobs keep arriving all day. Whenever the printer is free, it takes the waiting job with the fewest pages. Adding a job and taking a job must each be O(log n). Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Queue: yang datang pertama dicetak pertama", en: "A queue: the first to arrive is printed first" },
          { id: "Urutkan semua pekerjaan sekali di pagi hari", en: "Sort all the jobs once in the morning" },
          { id: "Min heap menurut banyak halaman", en: "A min heap ordered by the number of pages" },
          { id: "Stack: yang datang terakhir dicetak pertama", en: "A stack: the last to arrive is printed first" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah berkali-kali mengambil yang terkecil sementara data baru terus masuk. Min heap melakukan keduanya dalam O(log n). Queue dan stack hanya memperhatikan urutan datang. Mengurutkan sekali tidak mencakup pekerjaan yang datang sesudahnya.",
      en: "The clue is taking the smallest again and again while new data keeps coming. A min heap does both in O(log n). A queue and a stack only look at arrival order. Sorting once does not cover jobs that arrive later.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "pattern-recognition-1-modules",
    prompt: {
      id: "Sebuah kursus punya banyak modul. Sebagian modul baru boleh diambil setelah modul tertentu selesai, dan tidak ada aturan yang melingkar. Cari satu urutan untuk menyelesaikan semua modul. Pendekatan mana yang selalu benar?",
      en: "A course has many modules. Some may only be taken after certain other modules are done, and no rules form a circle. Find one order to finish all modules. Which approach is always correct?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Urutkan modul menurut banyak prasyarat langsungnya", en: "Sort the modules by their number of direct prerequisites" },
          { id: "Topological sort pada graph prasyarat", en: "A topological sort of the prerequisite graph" },
          { id: "Breadth-first search dari modul nomor 1 saja", en: "A breadth-first search from module number 1 only" },
          { id: "Union find untuk menggabungkan modul yang berhubungan", en: "Union find to merge related modules" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah prasyarat dan urutan. Banyak prasyarat tidak cukup: pada A lalu B lalu C, B dan C sama-sama punya satu, sehingga C bisa terambil sebelum B. BFS dari satu modul melewatkan modul yang tidak terjangkau, dan union find membuang arah.",
      en: "The clues are prerequisites and an order. The number of prerequisites is not enough: with A then B then C, both B and C have one, so C could be taken before B. A search from one module misses unreachable ones, and union find loses the direction.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "pattern-recognition-1-nearest-stop",
    prompt: {
      id: "stops berisi posisi halte di satu jalan lurus, sudah diurutkan naik, minimal satu. homes berisi posisi rumah dalam urutan acak. Tulis nearestDistances(stops, homes) yang mengembalikan, untuk setiap rumah sesuai urutannya, jarak ke halte terdekat. homes boleh kosong. Masing-masing bisa berisi ribuan posisi, jadi memeriksa semua halte untuk setiap rumah akan melewati batas operasi.",
      en: "stops holds the positions of bus stops on one straight road, sorted in ascending order, at least one. homes holds house positions in any order. Write nearestDistances(stops, homes), which returns, for each house in its order, the distance to the nearest stop. homes may be empty. Each can hold thousands of positions, so checking every stop for every house will exceed the operation limit.",
    },
    starter: `function nearestDistances(stops: number[], homes: number[]): number[] {
  return [];
}`,
    solution: `function nearestDistances(stops: number[], homes: number[]): number[] {
  return homes.map((home) => {
    let low = 0;
    let high = stops.length - 1;
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      if (stops[mid] < home) low = mid + 1;
      else high = mid;
    }
    const distance = Math.abs(stops[low] - home);
    return low > 0 ? Math.min(distance, home - stops[low - 1]) : distance;
  });
}`,
    explanation: {
      id: "Petunjuknya adalah data terurut yang ditanya berkali-kali. Binary search mencari halte pertama yang posisinya tidak di kiri rumah. Halte terdekat adalah halte itu atau yang tepat sebelumnya. Lupa memeriksa yang sebelumnya adalah kesalahan paling umum.",
      en: "The clue is sorted data that is asked many times. Binary search finds the first stop that is not left of the house. The nearest stop is that one or the one just before it. Forgetting to check the one before is the most common mistake.",
    },
    task: {
      type: "code",
      tests: [
        { call: "nearestDistances([2, 9, 15], [10, 3, 1])", expected: "[1, 1, 1]" },
        { call: "nearestDistances([5], [5, 0, 100])", expected: "[0, 5, 95]" },
        { call: "nearestDistances([1, 10], [5, 6, 30])", expected: "[4, 4, 20]", hidden: true },
        { call: "nearestDistances([3, 8], [])", expected: "[]", hidden: true },
        { call: "nearestDistances(Array.from({ length: 2000 }, (_, i) => i * 2), Array.from({ length: 2000 }, () => 2001))", expected: "Array.from({ length: 2000 }, () => 1)", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "pattern-recognition-1-near-repeat",
    prompt: {
      id: "Mesin kasir mencatat nomor kartu setiap transaksi secara berurutan. Tulis nearRepeat(ids, k) yang mengembalikan true jika ada nomor yang sama di dua posisi yang jaraknya paling banyak k (k >= 0), selain itu false. Jarak posisi i dan j adalah j - i. ids dan k bisa sangat besar, jadi membandingkan setiap transaksi dengan k transaksi sebelumnya akan melewati batas operasi.",
      en: "A cash register logs the card number of every payment in order. Write nearRepeat(ids, k), which returns true when the same number is at two positions at most k apart (k >= 0), otherwise false. The distance between positions i and j is j - i. ids and k can be very large, so comparing each payment with the k before it will exceed the operation limit.",
    },
    starter: `function nearRepeat(ids: number[], k: number): boolean {
  return false;
}`,
    solution: `function nearRepeat(ids: number[], k: number): boolean {
  const last = new Map<number, number>();
  for (let i = 0; i < ids.length; i++) {
    const before = last.get(ids[i]);
    if (before !== undefined && i - before <= k) return true;
    last.set(ids[i], i);
  }
  return false;
}`,
    explanation: {
      id: 'Petunjuknya adalah "sudah pernah lihat ini, dan di mana?". Map dari nomor ke posisi terakhirnya cukup, karena posisi terakhir selalu yang paling dekat. Menyimpan hanya posisi pertama akan melewatkan pasangan yang dekat di belakang.',
      en: 'The clue is "have I seen this, and where?". A map from each number to its latest position is enough, because the latest one is always the closest. Keeping only the first position misses a close pair later on.',
    },
    task: {
      type: "code",
      tests: [
        { call: "nearRepeat([4, 7, 4], 2)", expected: "true" },
        { call: "nearRepeat([4, 7, 4], 1)", expected: "false" },
        { call: "nearRepeat([9, 1, 2, 9, 9], 1)", expected: "true", hidden: true },
        { call: "nearRepeat([1, 2, 3, 1, 2, 3], 2)", expected: "false", hidden: true },
        { call: "[nearRepeat([], 3), nearRepeat([5, 5], 0)]", expected: "[false, false]", hidden: true },
        { call: "nearRepeat(Array.from({ length: 8000 }, (_, i) => i), 8000)", expected: "false", hidden: true },
      ],
    },
  },
];

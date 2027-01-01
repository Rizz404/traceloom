import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "pattern-recognition-1" };
const which = { id: "Pendekatan", en: "Approach" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

const questions: Question[] = [
  {
    ...base,
    id: "python-pattern-recognition-1-parcels",
    prompt: {
      id: "Berat paket sudah diurutkan naik. Cari apakah ada dua paket berbeda yang beratnya berjumlah tepat sama dengan kapasitas sebuah loker. Waktu harus O(n) dan memori tambahan O(1). Pendekatan mana yang cocok?",
      en: "Parcel weights are already sorted in ascending order. Find whether two different parcels add up to exactly the capacity of a locker. Time must be O(n) and extra memory O(1). Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Simpan berat yang sudah dilihat di set", en: "Store the weights seen so far in a set" },
          { id: "Dua pointer dari kedua ujung", en: "Two pointers from both ends" },
          { id: "Coba semua pasangan paket", en: "Try every pair of parcels" },
          { id: "Breadth-first search", en: "Breadth-first search" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah data sudah terurut, mencari pasangan, dan memori O(1). Dua pointer dari kedua ujung memenuhi semuanya. Set juga O(n) rata-rata, tetapi memakai memori O(n).",
      en: "The clues are sorted data, a search for a pair and O(1) memory. Two pointers from both ends meet all of them. A set is also O(n) on average but uses O(n) memory.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-pattern-recognition-1-doors",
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
      id: "Petunjuknya adalah langkah paling sedikit saat setiap langkah berbiaya sama. BFS menjelajah lapis demi lapis dengan `deque` sebagai queue, jadi pertama kali sampai berarti jalur terpendek. Jalur pertama dari DFS bisa jauh lebih panjang.",
      en: "The clue is the fewest steps when every step costs the same. BFS explores layer by layer with a `deque` as its queue, so the first arrival is a shortest path. The first path DFS finds can be much longer.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-pattern-recognition-1-meet",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Karena list terurut, jumlah yang terlalu kecil diperbaiki dengan menaikkan `left`, dan yang terlalu besar dengan menurunkan `right`. Pasangan yang diperiksa adalah 2+13, 2+11, 2+7, 3+7, lalu 5+7 yang berjumlah 12.",
      en: "Because the list is sorted, a sum that is too small is fixed by raising `left`, and one that is too large by lowering `right`. The pairs checked are 2+13, 2+11, 2+7, 3+7, then 5+7, which adds up to 12.",
    },
    task: {
      type: "output",
      code: `weights = [2, 3, 5, 7, 11, 13]
left = 0
right = len(weights) - 1
while left < right:
    total = weights[left] + weights[right]
    print(total)
    if total == 12:
        break
    if total < 12:
        left += 1
    else:
        right -= 1
print(left, right)`,
    },
  },
  {
    ...base,
    id: "python-pattern-recognition-1-sales",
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
    id: "python-pattern-recognition-1-folders",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Nama folder ditumpuk, dan `\"..\"` membuang yang paling akhir masuk. Itu petunjuk stack: yang terakhir masuk, pertama keluar. Di Python, list sudah cukup sebagai stack dengan `append` dan `pop`.",
      en: "Folder names pile up, and `\"..\"` removes the one added last. That is the clue for a stack: last in, first out. In Python, a list is enough for a stack, with `append` and `pop`.",
    },
    task: {
      type: "trace",
      code: `steps = ["home", "music", "..", "photos", "..", ".."]
path = []
for step in steps:
    if step == "..":
        path.pop()
    else:
        path.append(step)`,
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
    id: "python-pattern-recognition-1-first-repeat",
    prompt: {
      id: "Pengunjung memindai kartu satu per satu. Tulis first_repeat(ids) yang mengembalikan id pertama yang dipindai untuk kedua kalinya, menurut posisi pemindaian kedua itu. Kalau tidak ada yang berulang, kembalikan None. Solusimu harus O(n) rata-rata. Membandingkan setiap pasangan akan melewati batas operasi pada input besar.",
      en: "Visitors scan their cards one by one. Write first_repeat(ids), which returns the first id that is scanned a second time, judged by where that second scan happens. Return None when nothing repeats. Your solution must be O(n) on average. Comparing every pair will exceed the operation limit on large input.",
    },
    starter: `def first_repeat(ids):
    return ids[0]`,
    solution: `def first_repeat(ids):
    seen = set()
    for card in ids:
        if card in seen:
            return card
        seen.add(card)
    return None`,
    explanation: {
      id: "Petunjuknya adalah pertanyaan \"sudah pernah lihat ini?\" di setiap langkah. Set menjawabnya dalam O(1) rata-rata, dan loop berhenti pada pengulangan pertama. Id bisa 0, jadi jangan memeriksa hasilnya dengan `if card`.",
      en: "The clue is the question \"have I seen this before?\" at every step. A set answers it in O(1) on average, and the loop stops at the first repeat. An id can be 0, so do not test the result with `if card`.",
    },
    task: {
      type: "code",
      tests: [
        { call: "first_repeat([4, 7, 4, 7])", expected: "4" },
        { call: "first_repeat([1, 2, 3])", expected: "None" },
        { call: "first_repeat([5, 8, 8, 5])", expected: "8", hidden: true },
        { call: "[first_repeat([]), first_repeat([9])]", expected: "[None, None]", hidden: true },
        { call: "first_repeat([0, -1, 0])", expected: "0", hidden: true },
        { call: "first_repeat(list(range(8000)))", expected: "None", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-pattern-recognition-1-sorted-positions",
    prompt: predict,
    ...varying(
      [10, 2, 23, 7],
      (int) => [int(9, 12), int(1, 4), int(22, 26), int(5, 8)],
      ([hi, lo, top, mid]) => ({
        explanation: {
          id: `1 dan 2 adalah posisi di \`ordered\`, yaitu nilai ${mid} dan ${hi}. Di \`prices\`, posisi itu berisi ${lo} dan ${top}, jadi baris output kedua ${lo + top}, bukan ${mid + hi}. \`sorted\` membuat list baru dengan index yang berbeda. Kalau soal meminta posisi asli, simpan index bersama nilainya atau pakai dict.`,
          en: `1 and 2 are positions in \`ordered\`, where the values are ${mid} and ${hi}. In \`prices\` those positions hold ${lo} and ${top}, so the second output line is ${lo + top}, not ${mid + hi}. \`sorted\` builds a new list with different indices. When a problem asks for the original positions, keep each index with its value or use a dict.`,
        },
        task: {
          type: "output",
          code: `prices = [${hi}, ${lo}, ${top}, ${mid}]
ordered = sorted(prices)
target = ${mid + hi}
left = 0
right = len(ordered) - 1
while ordered[left] + ordered[right] != target:
    if ordered[left] + ordered[right] > target:
        right -= 1
    else:
        left += 1
print(left, right)
print(prices[left] + prices[right])`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-pattern-recognition-1-playlist",
    prompt: predict,
    ...varying(
      [8, 1, 3, 2, 1, 2],
      (int) => [int(4, 9), int(1, 3), int(1, 3), int(1, 3), int(1, 3), int(1, 3)],
      ([f, p, q, r, s, t]) => {
        const songs = [f, p, q, r, r, s, t];
        const sizes = [2, 3, 4, 5, 6].map((i) => new Set(songs.slice(i - 2, i + 1)).size);
        return {
          explanation: {
            id: `Yang ditanya adalah 3 lagu berurutan yang terus bergeser: satu masuk, satu keluar. \`counts\` menyimpan jumlah tiap lagu di dalam jendela itu, jadi \`len(counts)\` adalah banyaknya lagu berbeda. Saat i = 3, lagu ${f} keluar dan jumlahnya 0, jadi harus dihapus. Tanpa \`del\`, baris output kedua menjadi ${sizes[1] + 1}, bukan ${sizes[1]}.`,
            en: `The question is about 3 songs in a row that keep moving: one comes in, one goes out. \`counts\` holds how often each song is inside that window, so \`len(counts)\` is the number of different songs. At i = 3, song ${f} leaves and its count is 0, so it must be deleted. Without \`del\`, the second output line would be ${sizes[1] + 1}, not ${sizes[1]}.`,
          },
          task: {
            type: "output",
            code: `songs = [${songs.join(", ")}]
counts = {}
for i in range(len(songs)):
    counts[songs[i]] = counts.get(songs[i], 0) + 1
    if i >= 3:
        old = songs[i - 3]
        counts[old] -= 1
        if counts[old] == 0:
            del counts[old]
    if i >= 2:
        print(len(counts))`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-pattern-recognition-1-vowel-ranges",
    prompt: predict,
    ...varying(
      [0, 1, 2, 0],
      (int) => [int(0, 1), int(0, 2), int(1, 2), int(0, 2)],
      ([l1, a, l2, b]) => {
        const word = "beautiful";
        const r1 = [3, 5, 7][a];
        const r2 = [3, 5, 7][b];
        const count = (l: number, r: number) => [...word.slice(l, r + 1)].filter((c) => "aeiou".includes(c)).length;
        return {
          explanation: {
            id: `\`counts[i]\` adalah banyaknya huruf vokal sebelum index i, jadi panjangnya ${word.length + 1}. Vokal dari index ${l1} sampai ${r1} ada ${count(l1, r1)}, dan dari ${l2} sampai ${r2} ada ${count(l2, r2)}. Rumusnya memakai \`counts[end + 1]\`. Kalau memakai \`counts[end]\`, huruf di index end tidak terhitung.`,
            en: `\`counts[i]\` is the number of vowels before index i, so its length is ${word.length + 1}. There are ${count(l1, r1)} vowels from index ${l1} to ${r1}, and ${count(l2, r2)} from ${l2} to ${r2}. The formula uses \`counts[end + 1]\`. With \`counts[end]\`, the letter at index end would be left out.`,
          },
          task: {
            type: "output",
            code: `word = "${word}"
counts = [0]
for ch in word:
    counts.append(counts[-1] + (1 if ch in "aeiou" else 0))
print(len(counts))
for start, end in [(${l1}, ${r1}), (${l2}, ${r2})]:
    print(counts[end + 1] - counts[start])`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-pattern-recognition-1-warmer",
    prompt: {
      id: "`waiting` menyimpan index hari yang belum menemukan hari yang lebih hangat. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
      en: "`waiting` holds the indices of days that have not found a warmer day yet. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
    },
    ...varying(
      [32, 6, 1, 3, 37],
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
            code: `temps = [${temps.join(", ")}]
wait = [0] * len(temps)
waiting = []
for i in range(len(temps)):
    while waiting and temps[waiting[-1]] < temps[i]:
        day = waiting.pop()
        wait[day] = i - day
    waiting.append(i)`,
            checkpoints: [
              { line: 8, visit: 3, variables: ["waiting"] },
              { line: 8, visit: 4, variables: ["waiting", "wait"] },
              { line: 8, visit: 5, variables: ["waiting", "wait"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-pattern-recognition-1-guests",
    prompt: {
      id: "`arrive` berisi jam datang dan `leave` berisi jam pulang para tamu, masing-masing sudah diurutkan. Tamu yang pulang di jam t sudah tidak ada saat tamu lain datang di jam t. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "`arrive` holds the arrival times and `leave` the departure times of guests, each sorted. A guest leaving at time t is gone when another arrives at time t. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Yang ditanya adalah banyak tamu terbanyak pada satu saat. Karena kedua list terurut, cukup satu index `out` yang hanya maju. Sebelum tamu baru dihitung, semua yang sudah pulang dikurangi. Tamu pertama pulang tepat saat tamu ketiga datang, dan `<=` membuatnya sudah pulang. `best` tidak pernah turun, walaupun `inside` turun.",
      en: "The question is the largest number of guests at one moment. Because both lists are sorted, one index `out` that only moves forward is enough. Before a new guest is counted, everyone who already left is removed. The first guest leaves exactly when the third arrives, and `<=` counts them as gone. `best` never drops, even when `inside` does.",
    },
    task: {
      type: "trace",
      code: `arrive = [2, 3, 6, 7, 12]
leave = [6, 9, 10, 13, 14]
inside = 0
best = 0
out = 0
for time in arrive:
    while leave[out] <= time:
        out += 1
        inside -= 1
    inside += 1
    best = max(best, inside)`,
      checkpoints: [
        { line: 11, visit: 3, variables: ["inside", "best", "out"] },
        { line: 11, visit: 4, variables: ["inside", "best", "out"] },
        { line: 11, visit: 5, variables: ["inside", "best", "out"] },
      ],
    },
  },
  {
    ...base,
    id: "python-pattern-recognition-1-print-jobs",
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
          { id: "Heap dengan `heapq` menurut banyak halaman", en: "A heap with `heapq` ordered by the number of pages" },
          { id: "Stack: yang datang terakhir dicetak pertama", en: "A stack: the last to arrive is printed first" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah berkali-kali mengambil yang terkecil sementara data baru terus masuk. `heappush` dan `heappop` sama-sama O(log n). Queue dan stack hanya memperhatikan urutan datang. Mengurutkan sekali tidak mencakup pekerjaan yang datang sesudahnya.",
      en: "The clue is taking the smallest again and again while new data keeps coming. `heappush` and `heappop` are both O(log n). A queue and a stack only look at arrival order. Sorting once does not cover jobs that arrive later.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-pattern-recognition-1-modules",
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
    id: "python-pattern-recognition-1-nearest-stop",
    prompt: {
      id: "`stops` berisi posisi halte di satu jalan lurus, sudah diurutkan naik, minimal satu. `homes` berisi posisi rumah dalam urutan acak. Tulis nearest_distances(stops, homes) yang mengembalikan, untuk setiap rumah sesuai urutannya, jarak ke halte terdekat. `homes` boleh kosong. Masing-masing bisa berisi ribuan posisi, jadi memeriksa semua halte untuk setiap rumah akan melewati batas operasi.",
      en: "`stops` holds the positions of bus stops on one straight road, sorted in ascending order, at least one. `homes` holds house positions in any order. Write nearest_distances(stops, homes), which returns, for each house in its order, the distance to the nearest stop. `homes` may be empty. Each can hold thousands of positions, so checking every stop for every house will exceed the operation limit.",
    },
    starter: `def nearest_distances(stops, homes):
    return []`,
    solution: `def nearest_distances(stops, homes):
    result = []
    for home in homes:
        low = 0
        high = len(stops) - 1
        while low < high:
            mid = (low + high) // 2
            if stops[mid] < home:
                low = mid + 1
            else:
                high = mid
        distance = abs(stops[low] - home)
        if low > 0:
            distance = min(distance, home - stops[low - 1])
        result.append(distance)
    return result`,
    explanation: {
      id: "Petunjuknya adalah data terurut yang ditanya berkali-kali. Binary search mencari halte pertama yang posisinya tidak di kiri rumah. Halte terdekat adalah halte itu atau yang tepat sebelumnya. Lupa memeriksa yang sebelumnya adalah kesalahan paling umum.",
      en: "The clue is sorted data that is asked many times. Binary search finds the first stop that is not left of the house. The nearest stop is that one or the one just before it. Forgetting to check the one before is the most common mistake.",
    },
    task: {
      type: "code",
      tests: [
        { call: "nearest_distances([2, 9, 15], [10, 3, 1])", expected: "[1, 1, 1]" },
        { call: "nearest_distances([5], [5, 0, 100])", expected: "[0, 5, 95]" },
        { call: "nearest_distances([1, 10], [5, 6, 30])", expected: "[4, 4, 20]", hidden: true },
        { call: "nearest_distances([3, 8], [])", expected: "[]", hidden: true },
        { call: "nearest_distances(list(range(0, 4000, 2)), [2001] * 2000)", expected: "[1] * 2000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-pattern-recognition-1-near-repeat",
    prompt: {
      id: "Mesin kasir mencatat nomor kartu setiap transaksi secara berurutan. Tulis near_repeat(ids, k) yang mengembalikan True jika ada nomor yang sama di dua posisi yang jaraknya paling banyak k (k >= 0), selain itu False. Jarak posisi i dan j adalah j - i. `ids` dan k bisa sangat besar, jadi membandingkan setiap transaksi dengan k transaksi sebelumnya akan melewati batas operasi.",
      en: "A cash register logs the card number of every payment in order. Write near_repeat(ids, k), which returns True when the same number is at two positions at most k apart (k >= 0), otherwise False. The distance between positions i and j is j - i. `ids` and k can be very large, so comparing each payment with the k before it will exceed the operation limit.",
    },
    starter: `def near_repeat(ids, k):
    return False`,
    solution: `def near_repeat(ids, k):
    last = {}
    for i, card in enumerate(ids):
        if card in last and i - last[card] <= k:
            return True
        last[card] = i
    return False`,
    explanation: {
      id: "Petunjuknya adalah \"sudah pernah lihat ini, dan di mana?\". Dict dari nomor ke posisi terakhirnya cukup, karena posisi terakhir selalu yang paling dekat. Menyimpan hanya posisi pertama akan melewatkan pasangan yang dekat di belakang.",
      en: "The clue is \"have I seen this, and where?\". A dict from each number to its latest position is enough, because the latest one is always the closest. Keeping only the first position misses a close pair later on.",
    },
    task: {
      type: "code",
      tests: [
        { call: "near_repeat([4, 7, 4], 2)", expected: "True" },
        { call: "near_repeat([4, 7, 4], 1)", expected: "False" },
        { call: "near_repeat([9, 1, 2, 9, 9], 1)", expected: "True", hidden: true },
        { call: "near_repeat([1, 2, 3, 1, 2, 3], 2)", expected: "False", hidden: true },
        { call: "[near_repeat([], 3), near_repeat([5, 5], 0)]", expected: "[False, False]", hidden: true },
        { call: "near_repeat(list(range(8000)), 8000)", expected: "False", hidden: true },
      ],
    },
  },
];

export const patternRecognition1: LevelContent = {
  lesson: {
    level: "pattern-recognition-1",
    sections: [
      {
        title: { id: "Membaca seperti detektif", en: "Reading like a detective" },
        body: {
          id: "Seorang dokter tidak menebak obat sebelum mendengar gejala. Demam, batuk, dan lamanya sakit mengarahkan ke beberapa kemungkinan saja. Soal pemrograman juga punya gejala.\n\nSebelum menulis kode, baca soalnya dan tandai petunjuk. Apa bentuk datanya: list, string, tree, atau graph? Apakah sudah terurut? Apa yang diminta: satu pasangan, rentang berurutan, jumlah terkecil, atau urutan? Berapa batas waktu dan memorinya?\n\nPetunjuk tidak memberi jawaban otomatis. Ia memberi kandidat yang harus kamu periksa.",
          en: "A doctor does not guess a medicine before hearing the symptoms. Fever, a cough and how long it has lasted point to only a few possibilities. Programming problems have symptoms too.\n\nBefore writing code, read the problem and mark the clues. What shape is the data: list, string, tree or graph? Is it already sorted? What is asked: one pair, a consecutive range, a smallest number or an order? What are the time and memory limits?\n\nA clue does not give the answer automatically. It gives a candidate that you have to check.",
        },
      },
      {
        title: { id: "Petunjuk dan kandidatnya", en: "Clues and their candidates" },
        body: {
          id: "Data terurut dan kamu mencari satu nilai: pikirkan binary search. Data terurut dan kamu mencari pasangan: pikirkan dua pointer.\n\nPertanyaan \"sudah pernah lihat ini?\" atau \"berapa kali muncul?\": pikirkan set atau dict.\n\nElemen berurutan dengan aturan tertentu: pikirkan sliding window. Banyak pertanyaan jumlah rentang pada data tetap: pikirkan prefix sum.\n\nYang terakhir masuk harus keluar dulu: stack, cukup dengan list. Yang pertama datang dilayani dulu: queue, pakai `collections.deque`. Langkah paling sedikit dengan biaya sama: breadth-first search. Berkali-kali mengambil yang terkecil: heap, pakai `heapq`.",
          en: "Sorted data and you look for one value: think of binary search. Sorted data and you look for a pair: think of two pointers.\n\nThe question \"have I seen this?\" or \"how often does it occur?\": think of a set or a dict.\n\nConsecutive elements with a rule: think of a sliding window. Many range sum questions on fixed data: think of prefix sums.\n\nThe last item in must come out first: a stack, a list is enough. The first to arrive is served first: a queue, use `collections.deque`. The fewest steps with equal cost: breadth-first search. Repeatedly taking the smallest: a heap, use `heapq`.",
        },
      },
      {
        title: { id: "Telusuri satu contoh", en: "Trace one example" },
        body: {
          id: "Soalnya: diberikan harga barang yang sudah terurut, cari dua barang dengan total tepat 13. Petunjuknya adalah terurut dan pasangan, jadi kita coba dua pointer.\n\nBaris 2 dan 3 menaruh `left` di awal dan `right` di akhir. Pasangan pertama 3 + 11 = 14, terlalu besar, jadi `right` turun. Pasangan 3 + 8 = 11 terlalu kecil, jadi `left` naik. Pasangan 5 + 8 = 13 cocok. Program mencetak 5 dan 8.",
          en: "The problem: given item prices that are already sorted, find two items with a total of exactly 13. The clues are sorted and pair, so we try two pointers.\n\nLines 2 and 3 put `left` at the start and `right` at the end. The first pair 3 + 11 = 14 is too large, so `right` goes down. The pair 3 + 8 = 11 is too small, so `left` goes up. The pair 5 + 8 = 13 matches. The program prints 5 and 8.",
        },
        code: `prices = [3, 5, 8, 11]
left = 0
right = len(prices) - 1
while left < right and prices[left] + prices[right] != 13:
    if prices[left] + prices[right] > 13:
        right -= 1
    else:
        left += 1
print(prices[left], prices[right])`,
      },
      {
        title: { id: "Jebakan dan daftar periksa", en: "Traps and checklist" },
        body: {
          id: "Jebakan pertama adalah memilih dari satu kata saja. Kata \"terpendek\" tidak selalu berarti breadth-first search. Kalau tiap langkah berbiaya berbeda, kamu butuh Dijkstra.\n\nJebakan kedua adalah melupakan syarat pola. Dua pointer pada pencarian pasangan butuh data terurut. Mengurutkan dulu boleh, tetapi itu menambah O(n log n) dan mengubah index.\n\nDaftar periksa: apa input dan outputnya, petunjuk apa yang ada, syarat apa yang dibutuhkan kandidat, dan apakah biayanya memenuhi batas.",
          en: "The first trap is choosing from a single word. The word \"shortest\" does not always mean breadth-first search. When steps have different costs, you need Dijkstra.\n\nThe second trap is forgetting what a pattern requires. Two pointers for a pair search needs sorted data. Sorting first is allowed, but it adds O(n log n) and changes the indices.\n\nChecklist: what are the input and output, which clues are there, what does the candidate require, and does its cost meet the limit.",
        },
      },
      {
        title: { id: "Latihan kecil", en: "A small drill" },
        body: {
          id: "Untuk melatih mata, ambil soal yang sudah pernah kamu selesaikan. Tutup solusinya, lalu tulis satu kalimat: petunjuk apa yang menunjuk ke pola itu. Setelah itu, ubah satu syarat soal dan tanyakan apakah pola yang sama masih berlaku.",
          en: "To train your eye, take a problem you have already solved. Cover the solution and write one sentence: which clue points to that pattern. Then change one condition of the problem and ask whether the same pattern still works.",
        },
      },
    ],
  },
  questions,
};

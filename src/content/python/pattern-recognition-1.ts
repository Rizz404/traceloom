import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "pattern-recognition-1" };
const which = { id: "Pendekatan", en: "Approach" };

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

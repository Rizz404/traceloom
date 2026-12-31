import type { LevelContent } from "../types";

const base = { version: 1, level: "heap-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const helper = {
  id: "heapq.heappush(heap, x) menambah x, heapq.heappop(heap) membuang dan mengembalikan yang terkecil, dan heap[0] adalah yang terkecil.",
  en: "heapq.heappush(heap, x) adds x, heapq.heappop(heap) removes and returns the smallest, and heap[0] is the smallest.",
};

export const heap2: LevelContent = {
  lesson: {
    level: "heap-2",
    sections: [
      {
        title: { id: "Priority queue dengan heapq", en: "A priority queue with heapq" },
        body: {
          id: "Queue biasa melayani yang datang lebih dulu. Priority queue melayani yang paling penting lebih dulu, seperti loket yang mendahulukan penumpang dengan jadwal paling dekat.\n\nPriority queue adalah perilaku: masukkan, lihat yang terdepan, ambil yang terdepan. Heap adalah cara umum untuk membuatnya, dengan push dan pop `O(log n)` dan melihat yang terdepan `O(1)`.\n\nDi Python, modul `heapq` memakai list biasa sebagai min-heap. `heappush` menambah, `heappop` mengambil yang terkecil, `heap[0]` melihatnya, dan `heapify` mengubah list menjadi heap dalam `O(n)`. Program ini mencetak 2 lalu 5.",
          en: "A normal queue serves whoever came first. A priority queue serves the most important one first, like a counter that puts the passenger with the nearest departure ahead.\n\nA priority queue is a behavior: insert, look at the front, take the front. A heap is the usual way to build it, with push and pop in `O(log n)` and a look at the front in `O(1)`.\n\nIn Python, the `heapq` module uses a plain list as a min-heap. `heappush` adds, `heappop` takes the smallest, `heap[0]` looks at it, and `heapify` turns a list into a heap in `O(n)`. This program prints 2 and then 5.",
        },
        code: `import heapq

waiting = [8, 5, 9]
heapq.heapify(waiting)
heapq.heappush(waiting, 2)
print(heapq.heappop(waiting))
print(waiting[0])`,
      },
      {
        title: { id: "Pola top K", en: "The top K pattern" },
        body: {
          id: "Untuk menyimpan k angka terbesar, pakai min-heap. Masukkan setiap angka. Begitu ukurannya lebih dari k, buang root, yaitu yang terkecil di antara kandidat.\n\nProgram ini memakai k = 2 untuk angka 6, 2, 9, 4. Isi heap setelah tiap putaran: `[6]`, lalu `[2, 6]`, lalu `[6, 9]`, lalu `[6, 9]`. Baris 8 membuang yang terkecil. Dua angka terbesar adalah 6 dan 9.\n\nPython juga punya `heapq.nlargest(k, nums)`. Pahami pola ini dulu, karena pola ini bekerja saat angka datang satu per satu.",
          en: "To keep the k largest numbers, use a min-heap. Push every number. Once the size is more than k, drop the root, which is the smallest of the candidates.\n\nThis program uses k = 2 for the numbers 6, 2, 9, 4. The heap after each turn is: `[6]`, then `[2, 6]`, then `[6, 9]`, then `[6, 9]`. Line 8 drops the smallest. The two largest numbers are 6 and 9.\n\nPython also has `heapq.nlargest(k, nums)`. Understand this pattern first, because it works when the numbers arrive one by one.",
        },
        code: `import heapq

top = []
k = 2
for x in [6, 2, 9, 4]:
    heapq.heappush(top, x)
    if len(top) > k:
        heapq.heappop(top)
    print(top)`,
      },
      {
        title: { id: "Max-heap, tuple, dan biaya", en: "Max-heap, tuples and cost" },
        body: {
          id: "Fungsi `heappush` dan `heappop` membuat min-heap. Untuk max-heap, cara umum yang jalan di semua versi Python adalah menyimpan angka negatifnya: masukkan `-x`, lalu balik lagi tandanya saat mengambil.\n\nUntuk data dengan prioritas, simpan tuple seperti `(priority, order, name)`. Tuple dibandingkan dari elemen pertama. Jika sama, elemen berikutnya yang dibandingkan. Heap tidak menjaga urutan datang sendiri, jadi nomor urut `order` yang melakukannya.\n\nTop K dengan heap berukuran k membutuhkan `O(n log k)` waktu dan `O(k)` memori tambahan. Mengurutkan semua angka dengan `sorted` butuh `O(n log n)`. Kalau k kecil, heap lebih hemat.",
          en: "The functions `heappush` and `heappop` make a min-heap. For a max-heap, the common way that works in every Python version is to store negated numbers: push `-x`, then flip the sign back when you take it out.\n\nFor data with priorities, store tuples such as `(priority, order, name)`. Tuples are compared by the first element. If those are equal, the next element is compared. A heap does not keep arrival order by itself, so the sequence number `order` does that.\n\nTop K with a heap of size k takes `O(n log k)` time and `O(k)` extra memory. Sorting all numbers with `sorted` takes `O(n log n)`. When k is small, the heap is cheaper.",
        },
        code: `import heapq

scores = [40, 90, 70]
heap = [-s for s in scores]
heapq.heapify(heap)
print(-heapq.heappop(heap))
print(-heap[0])`,
      },
      {
        title: { id: "Kapan memakai heap", en: "When to use a heap" },
        body: {
          id: "Petunjuknya: kamu berulang kali butuh yang terkecil atau terbesar, sementara data terus bertambah atau berubah. Contohnya penjadwalan, menggabungkan dua ukuran terkecil berulang kali, atau menyimpan k terbaik.\n\nKesalahan umum: memakai max-heap untuk k terbesar lalu menyimpan semuanya, lupa memeriksa apakah heap kosong sebelum `heappop`, dan menganggap list heap sudah terurut. Untuk hasil terurut, pop satu per satu.",
          en: "The clue: you repeatedly need the smallest or largest item while the data keeps growing or changing. Examples are scheduling, repeatedly combining the two smallest sizes, or keeping the best k.\n\nCommon mistakes: using a max-heap for the k largest and then keeping everything, forgetting to check for an empty heap before `heappop`, and assuming the heap list is sorted. For sorted results, pop one by one.",
        },
      },
      {
        title: { id: "Coba sendiri", en: "Try it yourself" },
        body: {
          id: "Bayangkan kamu ingin 2 angka terkecil, bukan terbesar. Aturannya dibalik: pakai max-heap berukuran 2, lalu buang root setiap kali isinya menjadi 3. Root sekarang adalah kandidat terburuk, yaitu yang paling besar.\n\nUntuk angka 6, 2, 9, 4, kandidatnya berturut-turut 6, lalu 2 dan 6, lalu tetap 2 dan 6, lalu 2 dan 4.",
          en: "Say you want the 2 smallest numbers instead of the largest. The rule flips: use a max-heap of size 2, and drop the root whenever it holds 3. The root is now the worst candidate, which is the largest one.\n\nFor the numbers 6, 2, 9, 4, the candidates are 6, then 2 and 6, then still 2 and 6, then 2 and 4.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-heap-2-which-heap",
      prompt: {
        id: "Kamu ingin menyimpan k angka terbesar dari aliran n angka, dengan k jauh lebih kecil daripada n. Heap-nya tidak boleh berisi lebih dari k angka setelah tiap angka diproses. Pilih jawaban terbaik.",
        en: "You want to keep the k largest numbers from a stream of n numbers, with k much smaller than n. The heap may hold no more than k numbers after each number is processed. Pick the best answers.",
      },
      choices: [
        { prompt: { id: "Jenis heap", en: "Kind of heap" }, options: options("max-heap", "min-heap") },
        { prompt: { id: "Total waktu worst case", en: "Total worst case time" }, options: options("O(n log k)", "O(k log n)", "O(log k)") },
      ],
      explanation: {
        id: "Yang perlu dibuang adalah angka terkecil di antara yang disimpan, dan min-heap menaruhnya di root. Setiap angka paling banyak memicu satu push dan satu pop pada heap berukuran k, jadi O(n log k).",
        en: "The one to throw away is the smallest of the kept numbers, and a min-heap keeps it at the root. Each number causes at most one push and one pop on a heap of size k, so O(n log k).",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-heap-2-top-two",
      prompt: {
        id: `${helper.id} Program ini menyimpan dua angka terbesar. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `${helper.en} This program keeps the two largest numbers. Fill in the variables right after the given line has run.`,
      },
      explanation: {
        id: "Setelah setiap putaran, heap berisi paling banyak dua angka terbesar sejauh ini, dan top[0] adalah yang lebih kecil. Setelah 4, 2, 7 isinya 4 dan 7. Angka 3 langsung terbuang, lalu 8 mengusir 4.",
        en: "After every turn the heap holds at most the two largest numbers so far, and top[0] is the smaller one. After 4, 2, 7 it holds 4 and 7. The 3 is thrown out at once, then 8 pushes out 4.",
      },
      task: {
        type: "trace",
        code: `import heapq
top = []
for x in [4, 2, 7, 3, 8]:
    heapq.heappush(top, x)
    if len(top) > 2:
        heapq.heappop(top)
    smallest = top[0]`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["x", "smallest"] },
          { line: 7, visit: 3, variables: ["x", "smallest"] },
          { line: 7, visit: 4, variables: ["x", "smallest"] },
          { line: 7, visit: 5, variables: ["x", "smallest"] },
        ],
      },
    },
    {
      ...base,
      id: "python-heap-2-k-largest",
      prompt: {
        id: `${helper.id} Lengkapi k_largest(nums, k) yang mengembalikan list berisi k angka terbesar, diurutkan dari terbesar. Duplikat dihitung terpisah. Jika k lebih besar daripada panjang nums, kembalikan semua angka. Jika k = 0, kembalikan list kosong. Jangan ubah nums.`,
        en: `${helper.en} Complete k_largest(nums, k), which returns a list of the k largest numbers, ordered from the largest. Duplicates count separately. If k is larger than the length of nums, return all numbers. If k = 0, return an empty list. Do not change nums.`,
      },
      starter: `import heapq

def k_largest(nums, k):
    return []`,
      solution: `import heapq

def k_largest(nums, k):
    top = []
    for x in nums:
        heapq.heappush(top, x)
        if len(top) > k:
            heapq.heappop(top)
    result = []
    while top:
        result.append(heapq.heappop(top))
    result.reverse()
    return result`,
      explanation: {
        id: "Masukkan setiap angka ke min-heap dan buang root begitu ukurannya melebihi k. Sisanya adalah k terbesar. heappop memberi dari yang terkecil, jadi hasilnya perlu dibalik.",
        en: "Push every number into a min-heap and drop the root once the size exceeds k. What remains are the k largest. heappop gives them from the smallest, so the result must be reversed.",
      },
      task: {
        type: "code",
        tests: [
          { call: "k_largest([6, 2, 9, 4], 2)", expected: "[9, 6]" },
          { call: "k_largest([5, 5, 1], 2)", expected: "[5, 5]" },
          { call: "k_largest([], 3)", expected: "[]", hidden: true },
          { call: "k_largest([7, 1], 0)", expected: "[]", hidden: true },
          { call: "k_largest([-9, -3, -6], 10)", expected: "[-3, -6, -9]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-heap-2-jobs",
      prompt: {
        id: `${helper.id} Setiap tugas adalah tuple (priority, order, name). Tulis semua output program.`,
        en: `${helper.en} Every job is a tuple (priority, order, name). Write everything the program prints.`,
      },
      explanation: {
        id: "Angka prioritas kecil keluar lebih dulu, dan seri diputuskan oleh nomor urut. email keluar lebih dulu, lalu alarm masuk dengan prioritas 2 dan mendahului print serta scan.",
        en: "A smaller priority number leaves first, and ties are broken by the sequence number. email leaves first, then alarm arrives with priority 2 and goes ahead of print and scan.",
      },
      task: {
        type: "output",
        code: `import heapq
jobs = []
heapq.heappush(jobs, (4, 1, "print"))
heapq.heappush(jobs, (2, 2, "email"))
heapq.heappush(jobs, (4, 3, "scan"))
print(heapq.heappop(jobs)[2])
heapq.heappush(jobs, (2, 4, "alarm"))
while jobs:
    print(heapq.heappop(jobs)[2])`,
      },
    },
    {
      ...base,
      id: "python-heap-2-merge-cost",
      prompt: {
        id: `${helper.id} Menggabungkan dua file berbiaya jumlah ukurannya, dan hasilnya adalah file baru sebesar itu. Lengkapi merge_cost(sizes) yang mengembalikan total biaya minimum untuk menggabungkan semua file menjadi satu. Ukuran bernilai positif. Untuk nol atau satu file, biayanya 0. Jangan ubah sizes.`,
        en: `${helper.en} Merging two files costs the sum of their sizes, and the result is a new file of that size. Complete merge_cost(sizes), which returns the minimum total cost to merge all files into one. Sizes are positive. With zero or one file, the cost is 0. Do not change sizes.`,
      },
      starter: `import heapq

def merge_cost(sizes):
    pass`,
      solution: `import heapq

def merge_cost(sizes):
    files = list(sizes)
    heapq.heapify(files)
    total = 0
    while len(files) > 1:
        merged = heapq.heappop(files) + heapq.heappop(files)
        total += merged
        heapq.heappush(files, merged)
    return total`,
      explanation: {
        id: "Selalu gabungkan dua file terkecil yang ada saat itu, termasuk file hasil gabungan. Mengurutkan sekali di awal lalu menggabungkan dari kiri salah, karena file hasil bisa lebih besar daripada file yang tersisa.",
        en: "Always merge the two smallest files that exist at that moment, merged files included. Sorting once and merging from the left is wrong, because a merged file can be larger than the files still waiting.",
      },
      task: {
        type: "code",
        tests: [
          { call: "merge_cost([2, 3, 4, 5])", expected: "28" },
          { call: "merge_cost([15, 25])", expected: "40" },
          { call: "merge_cost([])", expected: "0", hidden: true },
          { call: "merge_cost([9])", expected: "0", hidden: true },
          { call: "merge_cost([6, 6, 6, 6])", expected: "48", hidden: true },
          { call: "merge_cost([9, 1, 7, 2, 8])", expected: "57", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-heap-2-costs",
      prompt: {
        id: "Priority queue berisi n elemen. Bandingkan dua cara menyimpannya: list tanpa urutan (append di akhir, cari minimum dengan memeriksa semua) dan min-heap. Pilih biaya worst case mengambil dan membuang minimum.",
        en: "A priority queue holds n elements. Compare two ways to store it: an unordered list (append at the end, find the minimum by checking everything) and a min-heap. Pick the worst case cost of taking out the minimum.",
      },
      choices: [
        { prompt: { id: "List tanpa urutan", en: "Unordered list" }, options: options("O(1)", "O(log n)", "O(n)") },
        { prompt: { id: "Min-heap", en: "Min-heap" }, options: options("O(1)", "O(log n)", "O(n)") },
      ],
      explanation: {
        id: "List tanpa urutan harus memeriksa semua elemen untuk menemukan minimum, seperti min(items). Heap sudah tahu minimum ada di root, tetapi membuangnya butuh memperbaiki satu jalur setinggi log n. Melihat saja tanpa membuang baru O(1).",
        en: "An unordered list has to check every element to find the minimum, as min(items) does. A heap already has it at the root, but removing it means repairing one path of height log n. Only looking without removing is O(1).",
      },
      task: { type: "choice", answers: [2, 1] },
    },
  ],
};

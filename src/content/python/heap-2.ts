import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "python-heap-2-max-order",
      prompt: {
        id: "Program ini menyimpan angka negatif agar heapq bekerja sebagai max-heap. Tulis semua output program.",
        en: "This program stores negated numbers so that heapq works as a max-heap. Write everything the program prints.",
      },
      ...varying(
        [30, 4],
        (int) => [int(21, 40), int(1, 5)],
        ([a, p]) => ({
          explanation: {
            id: `heappop pertama memberi -${a + 2 * p}, dan tandanya dibalik menjadi ${a + 2 * p}. Setelah itu ${a + 3 * p} masuk, sehingga pop kedua lebih besar. Baris output terakhir adalah -${a + p}, karena heap[0] dicetak tanpa membalik tandanya.`,
            en: `The first heappop gives -${a + 2 * p}, and flipping the sign gives ${a + 2 * p}. Then ${a + 3 * p} arrives, so the second pop is larger. The last output line is -${a + p}, because heap[0] is printed without flipping the sign.`,
          },
          task: {
            type: "output",
            code: `import heapq
heap = []
heapq.heappush(heap, -${a})
heapq.heappush(heap, -${a + 2 * p})
heapq.heappush(heap, -${a + p})
print(-heapq.heappop(heap))
heapq.heappush(heap, -${a + 3 * p})
print(-heapq.heappop(heap))
print(heap[0])`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-heap-2-cancel",
      prompt: {
        id: `${helper.id} Mengeluarkan angka dari tengah heap sulit, jadi angka yang batal hanya dicatat di cancelled. Tulis semua output program.`,
        en: `${helper.en} Taking a number out of the middle of a heap is hard, so a cancelled number is only written down in cancelled. Write everything the program prints.`,
      },
      ...varying(
        [5, 3],
        (int) => [int(1, 9), int(1, 5)],
        ([a, g]) => ({
          explanation: {
            id: `cancelled hanya diperiksa di dalam loop, jadi pop pertama tetap mencetak ${a} walaupun sudah batal. Melihat root tidak membuang apa pun, jadi ${a + g} muncul lagi di loop. ${a + 2 * g} baru dibuang saat di-pop dan tidak dicetak.`,
            en: `cancelled is only checked inside the loop, so the first pop still prints ${a} although it is cancelled. Looking at the root removes nothing, so ${a + g} appears again in the loop. ${a + 2 * g} is only thrown away when the loop pops it, and it is not printed.`,
          },
          task: {
            type: "output",
            code: `import heapq
heap = []
for x in [${a + 2 * g}, ${a}, ${a + g}, ${a + 3 * g}]:
    heapq.heappush(heap, x)
cancelled = {${a}, ${a + 2 * g}}
print(heapq.heappop(heap))
print(heap[0])
while heap:
    x = heapq.heappop(heap)
    if x not in cancelled:
        print(x)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-heap-2-closest-first",
      prompt: {
        id: `${helper.id} Setiap isi heap adalah tuple (jarak, angka). Tulis semua output program.`,
        en: `${helper.en} Every item in the heap is a tuple (distance, number). Write everything the program prints.`,
      },
      ...varying(
        [50, 3],
        (int) => [int(20, 60), int(1, 4)],
        ([t, g]) => ({
          explanation: {
            id: `Yang keluar lebih dulu adalah jarak terkecil ke ${t}, bukan angka terkecil. ${t - 2 * g} dan ${t + 2 * g} punya jarak sama, jadi elemen kedua tuple yang dibandingkan dan ${t - 2 * g} keluar dulu, walaupun ${t + 2 * g} masuk lebih dulu.`,
            en: `The smallest distance to ${t} leaves first, not the smallest number. ${t - 2 * g} and ${t + 2 * g} have the same distance, so the second tuple element is compared and ${t - 2 * g} leaves first, although ${t + 2 * g} arrived earlier.`,
          },
          task: {
            type: "output",
            code: `import heapq
heap = []
for x in [${t + 3 * g}, ${t + 2 * g}, ${t - 2 * g}, ${t - g}]:
    heapq.heappush(heap, (abs(x - ${t}), x))
while heap:
    print(heapq.heappop(heap)[1])`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-heap-2-smash",
      prompt: {
        id: "Program ini berulang kali mengadu dua batu terberat, dan sisanya dikembalikan. Berat disimpan negatif agar heapq memberi yang terberat. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program keeps smashing the two heaviest stones together and puts back what is left. Weights are stored negated so that heapq gives the heaviest. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 3, 2, 15],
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
              code: `import heapq
heap = []
for s in [${c}, ${big}, ${f}, ${big + d}]:
    heapq.heappush(heap, -s)
while len(heap) > 1:
    y = -heapq.heappop(heap)
    x = -heapq.heappop(heap)
    if y > x:
        heapq.heappush(heap, -(y - x))
    count = len(heap)
print(-heap[0])`,
              checkpoints: [
                { line: 10, visit: 1, variables: ["y", "x", "count"] },
                { line: 10, visit: 2, variables: ["y", "x", "count"] },
                { line: 10, visit: 3, variables: ["y", "x", "count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-heap-2-double-smallest",
      prompt: {
        id: `${helper.id} Tiga kali, program mengambil angka terkecil dan memasukkannya lagi dengan nilai dua kali lipat. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `${helper.en} Three times, the program takes the smallest number and puts it back doubled. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [5, 3, 4],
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
              code: `import heapq
heap = [${c}, ${a}, ${b}]
heapq.heapify(heap)
for i in range(3):
    taken = heapq.heappop(heap)
    heapq.heappush(heap, taken * 2)
    smallest = heap[0]`,
              checkpoints: [
                { line: 7, visit: 1, variables: ["taken", "smallest"] },
                { line: 7, visit: 2, variables: ["taken", "smallest"] },
                { line: 7, visit: 3, variables: ["taken", "smallest"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-heap-2-tie-order",
      prompt: {
        id: "Heap tugas berisi tuple (priority, name). Dimasukkan berurutan: (2, \"write\"), (2, \"email\"), (1, \"call\"). Lalu semua di-pop. Jawab dua pertanyaan ini.",
        en: "A heap of jobs holds tuples (priority, name). Pushed in this order: (2, \"write\"), (2, \"email\"), (1, \"call\"). Then everything is popped. Answer these two questions.",
      },
      choices: [
        {
          prompt: { id: "Urutan keluarnya?", en: "In which order do they leave?" },
          options: [
            { id: "call, write, email", en: "call, write, email" },
            { id: "call, email, write", en: "call, email, write" },
            { id: "call dulu, sisanya tidak bisa ditentukan", en: "call first, the rest cannot be known" },
          ],
        },
        {
          prompt: {
            id: "Apa yang membuat tugas dengan priority sama keluar sesuai urutan datang?",
            en: "What makes jobs with equal priority leave in arrival order?",
          },
          options: [
            { id: "Menukar tuple menjadi (name, priority)", en: "Turning the tuple into (name, priority)" },
            { id: "Menambahkan nomor urut di akhir tuple, setelah name", en: "Adding a sequence number at the end of the tuple, after name" },
            { id: "Menambahkan nomor urut di antara priority dan name", en: "Adding a sequence number between priority and name" },
          ],
        },
      ],
      explanation: {
        id: "Priority sama, jadi elemen kedua tuple dibandingkan: \"email\" lebih kecil daripada \"write\" menurut abjad. Nomor urut harus ada sebelum name, karena elemen berikutnya hanya dibandingkan jika semua sebelumnya sama.",
        en: "The priorities are equal, so the second tuple element is compared: \"email\" is smaller than \"write\" alphabetically. The sequence number must come before name, because a later element is compared only when all earlier ones are equal.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-heap-2-when",
      prompt: {
        id: "Heap tidak selalu pilihan terbaik. Jawab dua pertanyaan ini.",
        en: "A heap is not always the best choice. Answer these two questions.",
      },
      choices: [
        {
          prompt: { id: "Tugas mana yang paling cocok memakai heap?", en: "Which task fits a heap best?" },
          options: [
            {
              id: "Berulang kali menjalankan tugas dengan tenggat terdekat sementara tugas baru terus ditambahkan",
              en: "Running the task with the nearest deadline again and again while new tasks keep being added",
            },
            { id: "Menghitung berapa kali setiap kata muncul", en: "Counting how often each word appears" },
            { id: "Membalik urutan sebuah list", en: "Reversing the order of a list" },
          ],
        },
        {
          prompt: {
            id: "n angka sudah lengkap dan tidak berubah. Kamu hanya perlu yang terkecil, satu kali. Mana yang paling murah?",
            en: "All n numbers are known and do not change. You need only the smallest, once. Which is cheapest?",
          },
          options: [
            { id: "heappush satu per satu, lalu baca heap[0]", en: "heappush them one by one, then read heap[0]" },
            { id: "min(nums), yang memeriksa setiap angka sekali", en: "min(nums), which checks every number once" },
            { id: "sorted(nums)[0]", en: "sorted(nums)[0]" },
          ],
        },
      ],
      explanation: {
        id: "Heap berguna saat yang terdepan dibutuhkan berulang kali dan datanya terus berubah. Untuk satu minimum dari data tetap, min(nums) cukup dengan O(n). heappush satu per satu dan sorted sama-sama O(n log n).",
        en: "A heap pays off when the front item is needed again and again while the data keeps changing. For one minimum of fixed data, min(nums) is enough at O(n). Pushing one by one and sorted both cost O(n log n).",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "python-heap-2-fix-kth",
      prompt: {
        id: `${helper.id} kth_stream(nums, k) harus mengembalikan, untuk setiap angka, angka terbesar ke-k di antara angka sejauh ini, atau -1 jika belum ada k angka. Angka tidak negatif, k minimal 1, dan duplikat dihitung terpisah. Temukan dan perbaiki bug-nya.`,
        en: `${helper.en} kth_stream(nums, k) should return, for every number, the k-th largest among the numbers so far, or -1 while there are fewer than k. Numbers are not negative, k is at least 1, and duplicates count separately. Find and fix the bug.`,
      },
      starter: `import heapq

def kth_stream(nums, k):
    top = []
    result = []
    for x in nums:
        if len(top) == k:
            heapq.heappop(top)
        heapq.heappush(top, x)
        result.append(top[0] if len(top) == k else -1)
    return result`,
      solution: `import heapq

def kth_stream(nums, k):
    top = []
    result = []
    for x in nums:
        heapq.heappush(top, x)
        if len(top) > k:
            heapq.heappop(top)
        result.append(top[0] if len(top) == k else -1)
    return result`,
      explanation: {
        id: "Kode awal membuang root sebelum melihat angka baru, jadi kandidat bagus hilang walaupun angka barunya lebih kecil. heappush dulu, lalu heappop jika ukurannya lebih dari k, sehingga yang terbuang selalu yang terkecil dari semua kandidat.",
        en: "The starting code drops the root before looking at the new number, so a good candidate is lost even when the new number is smaller. heappush first, then heappop when the size is more than k, so the one thrown out is always the smallest of all candidates.",
      },
      task: {
        type: "code",
        tests: [
          { call: "kth_stream([5, 8, 2, 6], 2)", expected: "[-1, 5, 5, 6]" },
          { call: "kth_stream([4, 7, 7, 1], 2)", expected: "[-1, 4, 7, 7]" },
          { call: "kth_stream([], 3)", expected: "[]", hidden: true },
          { call: "kth_stream([2, 6], 5)", expected: "[-1, -1]", hidden: true },
          { call: "kth_stream([6, 2, 9], 1)", expected: "[6, 6, 9]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-heap-2-rooms",
      prompt: {
        id: `${helper.id} Setiap rapat ditulis [mulai, selesai] dengan mulai < selesai. Lengkapi min_rooms(meetings) yang mengembalikan banyaknya ruang minimum agar tidak ada dua rapat berbarengan di satu ruang. Ruang bisa dipakai lagi tepat saat rapatnya selesai. Tanpa rapat, hasilnya 0. Jangan ubah meetings. Petunjuk: urutkan menurut waktu mulai, lalu simpan waktu selesai di heap.`,
        en: `${helper.en} Every meeting is written [start, end] with start < end. Complete min_rooms(meetings), which returns the smallest number of rooms so that no two meetings overlap in one room. A room can be used again exactly when its meeting ends. With no meetings, the result is 0. Do not change meetings. Hint: sort by start time, then keep the end times in a heap.`,
      },
      starter: `import heapq

def min_rooms(meetings):
    return 0`,
      solution: `import heapq

def min_rooms(meetings):
    ends = []
    for start, end in sorted(meetings):
        if ends and ends[0] <= start:
            heapq.heappop(ends)
        heapq.heappush(ends, end)
    return len(ends)`,
      explanation: {
        id: "Ruang yang paling cepat kosong ada di ends[0]. Jika sudah kosong saat rapat mulai, pakai lagi: pop lalu push waktu selesai baru. Jika belum, tidak ada ruang lain yang kosong, jadi tambah ruang. Ukuran heap adalah jumlah ruang.",
        en: "The room that becomes free first is at ends[0]. If it is free when the meeting starts, reuse it: pop, then push the new end time. If not, no other room is free either, so add a room. The heap size is the number of rooms.",
      },
      task: {
        type: "code",
        tests: [
          { call: "min_rooms([[0, 40], [5, 15], [20, 30]])", expected: "2" },
          { call: "min_rooms([[2, 5], [5, 8]])", expected: "1" },
          { call: "min_rooms([])", expected: "0", hidden: true },
          { call: "min_rooms([[2, 9], [3, 8], [4, 7]])", expected: "3", hidden: true },
          { call: "min_rooms([[10, 12], [1, 3], [2, 4]])", expected: "2", hidden: true },
          { call: "min_rooms([[1, 10], [2, 3], [4, 5], [6, 7]])", expected: "2", hidden: true },
          { call: "min_rooms([[5, 9], [2, 6], [1, 4], [7, 8]])", expected: "2", hidden: true },
        ],
      },
    },
  ],
};

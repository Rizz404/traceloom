import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "heap-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const popRules = {
  id: "Elemen terakhir dipindah ke root, lalu selama ia lebih besar daripada anak terkecilnya, tukar dengan anak itu. Jika kedua anak sama, pilih anak kiri.",
  en: "The last element moves to the root, then while it is larger than its smallest child, swap it with that child. If both children are equal, pick the left one.",
};

export const heap1: LevelContent = {
  lesson: {
    level: "heap-1",
    sections: [
      {
        title: { id: "Yang terkecil selalu di atas", en: "The smallest is always on top" },
        body: {
          id: "Di ruang gawat darurat, pasien paling genting dilayani lebih dulu. Petugas tidak perlu mengurutkan seluruh antrean. Ia hanya perlu selalu tahu siapa yang berikutnya.\n\nHeap dibuat untuk itu. Min-heap adalah binary tree yang diisi penuh dari kiri ke kanan, dengan satu aturan: parent tidak lebih besar daripada anaknya. Jadi nilai terkecil selalu ada di root.\n\nHeap tidak terurut seluruhnya. Dua anak dari node yang sama boleh berurutan apa saja. Max-heap sama, hanya aturannya dibalik.",
          en: "In an emergency room, the most urgent patient is treated first. The staff do not need to sort the whole queue. They only need to always know who is next.\n\nA heap is built for that. A min-heap is a binary tree filled from left to right, with one rule: a parent is not larger than its children. So the smallest value is always at the root.\n\nA heap is not fully sorted. The two children of a node can be in any order. A max-heap is the same with the rule flipped.",
        },
      },
      {
        title: { id: "Tree di dalam list", en: "A tree inside a list" },
        body: {
          id: "Karena tree-nya penuh dari kiri, ia bisa disimpan di list tanpa pointer. Untuk index `i`, anak kiri ada di `2 * i + 1`, anak kanan di `2 * i + 2`, dan parent di `(i - 1) // 2`.\n\nContoh `[3, 6, 4, 8]`: root 3 punya anak 6 dan 4, lalu 6 punya anak 8.\n\nProgram ini mencetak setiap node beserta parent-nya. Outputnya `6 3`, `4 3`, dan `8 6`.",
          en: "Because the tree is filled from the left, it fits in a list without pointers. For index `i`, the left child is at `2 * i + 1`, the right child at `2 * i + 2`, and the parent at `(i - 1) // 2`.\n\nTake `[3, 6, 4, 8]`: the root 3 has children 6 and 4, and 6 has the child 8.\n\nThis program prints each node with its parent. The output is `6 3`, `4 3`, and `8 6`.",
        },
        code: `heap = [3, 6, 4, 8]
for i in range(1, len(heap)):
    parent = (i - 1) // 2
    print(heap[i], heap[parent])`,
      },
      {
        title: { id: "Push dan pop", en: "Push and pop" },
        body: {
          id: "Push: taruh elemen baru di akhir, lalu selama ia lebih kecil daripada parent, tukar. Ini disebut sift up.\n\nPop: simpan root, pindahkan elemen terakhir ke root, lalu selama ia lebih besar daripada anak terkecilnya, tukar dengan anak itu. Ini sift down.\n\nProgram ini memasukkan 2 ke `[3, 6, 4, 8]`. Angka 2 mulai di index 4, naik ke index 1, lalu ke index 0. Hasilnya `[2, 3, 4, 8, 6]`. Python punya modul `heapq` untuk pekerjaan ini. Di level ini kamu menulisnya sendiri dulu agar paham cara kerjanya.",
          en: "Push: put the new element at the end, then while it is smaller than its parent, swap. This is called sift up.\n\nPop: save the root, move the last element to the root, then while it is larger than its smallest child, swap with that child. This is sift down.\n\nThis program pushes 2 into `[3, 6, 4, 8]`. The 2 starts at index 4, climbs to index 1, then to index 0. The result is `[2, 3, 4, 8, 6]`. Python has the `heapq` module for this job. At this level you write it yourself first, to understand how it works.",
        },
        code: `heap = [3, 6, 4, 8]
heap.append(2)
i = len(heap) - 1
while i > 0:
    p = (i - 1) // 2
    if heap[p] <= heap[i]:
        break
    heap[i], heap[p] = heap[p], heap[i]
    i = p
print(heap)`,
      },
      {
        title: { id: "Biaya dan checklist", en: "Cost and checklist" },
        body: {
          id: "Tinggi heap sekitar `log n`, dan push maupun pop hanya berjalan di satu jalur. Keduanya `O(log n)`. Melihat root `O(1)`. Mencari nilai sembarang tetap `O(n)`.\n\nHati-hati dengan `pop(0)` pada list. Itu menggeser semua elemen dan biayanya `O(n)`. Karena itu heap memindahkan elemen terakhir ke root, lalu memakai `pop()` di akhir.\n\nKesalahan umum: menganggap list heap terurut, salah rumus index, dan saat sift down memilih anak yang lebih besar. Periksa juga apakah anak kanan benar-benar ada, dan tangani heap kosong.",
          en: "The height of a heap is about `log n`, and both push and pop walk only one path. Both are `O(log n)`. Reading the root is `O(1)`. Searching for an arbitrary value is still `O(n)`.\n\nBe careful with `pop(0)` on a list. It shifts every element and costs `O(n)`. That is why a heap moves the last element to the root and uses `pop()` at the end.\n\nCommon mistakes: assuming the heap list is sorted, using the wrong index formulas, and picking the larger child during sift down. Also check that the right child really exists, and handle the empty heap.",
        },
      },
      {
        title: { id: "Coba di kertas", en: "Try it on paper" },
        body: {
          id: "Ambil min-heap `[2, 4, 3, 9]` lalu lakukan pop. Root 2 disimpan, dan 9 pindah ke root sehingga list menjadi `[9, 4, 3]`. Anak terkecil dari 9 adalah 3, jadi keduanya ditukar. Hasil akhirnya `[3, 4, 9]` dan nilai yang dikembalikan 2.\n\nGambar tree-nya di samping list. Dengan begitu kamu cepat melihat apakah setiap parent masih tidak lebih besar daripada anaknya.",
          en: "Take the min-heap `[2, 4, 3, 9]` and pop it. The root 2 is saved, and 9 moves to the root, so the list becomes `[9, 4, 3]`. The smallest child of 9 is 3, so the two are swapped. The final list is `[3, 4, 9]` and the returned value is 2.\n\nDraw the tree next to the list. This lets you see quickly whether every parent is still not larger than its children.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-heap-1-property",
      prompt: {
        id: "Min-heap disimpan dalam list dengan index mulai 0. Anak node i ada di 2i + 1 dan 2i + 2. Jawab kedua pertanyaan.",
        en: "A min-heap is stored in a list with indexes starting at 0. The children of node i are at 2i + 1 and 2i + 2. Answer both questions.",
      },
      choices: [
        { prompt: { id: "List mana yang merupakan min-heap?", en: "Which list is a min-heap?" }, options: options("[2, 7, 4, 6, 9]", "[2, 4, 3, 9, 5]", "[3, 2, 4, 5, 6]") },
        { prompt: { id: "Index parent dari index 8", en: "Index of the parent of index 8" }, options: options("3", "4", "5") },
      ],
      explanation: {
        id: "Di [2, 4, 3, 9, 5] setiap parent tidak lebih besar daripada anaknya, walaupun list-nya tidak terurut. Parent index i adalah (i - 1) // 2, jadi untuk 8 hasilnya 3.",
        en: "In [2, 4, 3, 9, 5] no parent is larger than its children, although the list is not sorted. The parent of index i is (i - 1) // 2, which gives 3 for 8.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-heap-1-sift-up",
      prompt: {
        id: "Angka 2 dimasukkan ke min-heap. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "The number 2 is inserted into a min-heap. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "2 mulai di index 5, naik ke index 2, lalu ke root. Setiap tukar hanya melibatkan node dan parent-nya, jadi elemen di cabang lain tidak bergerak.",
        en: "The 2 starts at index 5, climbs to index 2, then to the root. Each swap involves only a node and its parent, so elements on other branches do not move.",
      },
      task: {
        type: "trace",
        code: `heap = [3, 6, 5, 9, 7]
heap.append(2)
i = len(heap) - 1
while i > 0:
    parent = (i - 1) // 2
    if heap[parent] <= heap[i]:
        break
    heap[i], heap[parent] = heap[parent], heap[i]
    i = parent`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["i", "heap"] },
          { line: 9, visit: 1, variables: ["i", "heap"] },
          { line: 9, visit: 2, variables: ["i", "heap"] },
        ],
      },
    },
    {
      ...base,
      id: "python-heap-1-check",
      prompt: {
        id: "Lengkapi is_min_heap(a) yang mengembalikan True jika list a memenuhi aturan min-heap: setiap elemen tidak lebih besar daripada anak-anaknya di index 2i + 1 dan 2i + 2. Nilai sama diperbolehkan. List boleh kosong atau berisi angka negatif.",
        en: "Complete is_min_heap(a), which returns True when the list a follows the min-heap rule: no element is larger than its children at indexes 2i + 1 and 2i + 2. Equal values are allowed. The list may be empty or contain negative numbers.",
      },
      starter: `def is_min_heap(a):
    return False`,
      solution: `def is_min_heap(a):
    for i in range(1, len(a)):
        if a[(i - 1) // 2] > a[i]:
            return False
    return True`,
      explanation: {
        id: "Lebih mudah memeriksa setiap anak terhadap parent-nya, karena setiap index mulai 1 punya tepat satu parent. Memeriksa apakah list terurut itu salah: banyak heap yang tidak terurut.",
        en: "It is easiest to check every child against its parent, because each index from 1 has exactly one parent. Checking that the list is sorted is wrong: many heaps are not sorted.",
      },
      task: {
        type: "code",
        tests: [
          { call: "is_min_heap([2, 5, 3, 8])", expected: "True" },
          { call: "is_min_heap([4, 1, 2])", expected: "False" },
          { call: "is_min_heap([])", expected: "True", hidden: true },
          { call: "is_min_heap([7, 7, 7])", expected: "True", hidden: true },
          { call: "is_min_heap([-5, -2, -4, 0, -1])", expected: "True", hidden: true },
          { call: "is_min_heap([1, 2, 3, 4, 5, 6, 2])", expected: "False", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-heap-1-pop-output",
      prompt: {
        id: `Program ini membuang nilai terkecil dari min-heap. ${popRules.id} Tulis semua output program.`,
        en: `This program removes the smallest value from a min-heap. ${popRules.en} Write everything the program prints.`,
      },
      explanation: {
        id: "Root 2 keluar dan 7 pindah ke root. 7 ditukar dengan 3, lalu dengan 6. Elemen terakhir yang naik ke root bukan elemen terkecil berikutnya, jadi ia harus turun.",
        en: "The root 2 leaves and 7 moves to the root. The 7 swaps with 3, then with 6. The last element that moves to the root is not the next smallest, so it has to sink.",
      },
      task: {
        type: "output",
        code: `heap = [2, 5, 3, 8, 9, 6, 7]
print(heap[0])
last = heap.pop()
heap[0] = last
i = 0
while 2 * i + 1 < len(heap):
    child = 2 * i + 1
    if child + 1 < len(heap) and heap[child + 1] < heap[child]:
        child += 1
    if heap[i] <= heap[child]:
        break
    heap[i], heap[child] = heap[child], heap[i]
    i = child
print(heap)`,
      },
    },
    {
      ...base,
      id: "python-heap-1-height",
      prompt: {
        id: "Elemen baru di index n - 1 lebih kecil daripada semua elemen lain, jadi naik sampai root. Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 32, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "A new element at index n - 1 is smaller than all others, so it climbs to the root. Count only the print() calls when work(n) is called once. How many are there for n = 32, what is the exact formula, and how does it grow?",
      },
      explanation: {
        id: "Setiap langkah naik satu level, dan index n - 1 berada di level floor(log n). Untuk n = 32 jalurnya 31, 15, 7, 3, 1, jadi 5 print. Itu sebabnya push berharga O(log n).",
        en: "Each step climbs one level, and index n - 1 is on level floor(log n). For n = 32 the path is 31, 15, 7, 3, 1, so 5 prints. That is why push costs O(log n).",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    i = n - 1
    while i > 0:
        print(i)
        i = (i - 1) // 2`,
        call: "work(n)",
        n: 32,
        formula: "floor(log n)",
        growth: "logarithmic",
      },
    },
    {
      ...base,
      id: "python-heap-1-pop",
      prompt: {
        id: `Lengkapi pop_min(heap) untuk min-heap dalam list, tanpa modul heapq. Function ini membuang dan mengembalikan nilai terkecil, lalu memperbaiki heap di tempat. ${popRules.id} Untuk heap kosong, kembalikan None dan biarkan list kosong.`,
        en: `Complete pop_min(heap) for a min-heap stored in a list, without the heapq module. It removes and returns the smallest value, then repairs the heap in place. ${popRules.en} For an empty heap, return None and leave the list empty.`,
      },
      starter: `def pop_min(heap):
    pass`,
      solution: `def pop_min(heap):
    if not heap:
        return None
    last = heap.pop()
    if not heap:
        return last
    top = heap[0]
    heap[0] = last
    i = 0
    while 2 * i + 1 < len(heap):
        child = 2 * i + 1
        if child + 1 < len(heap) and heap[child + 1] < heap[child]:
            child += 1
        if heap[i] <= heap[child]:
            break
        heap[i], heap[child] = heap[child], heap[i]
        i = child
    return top`,
      explanation: {
        id: "Heap kosong dan heap berisi satu elemen perlu ditangani lebih dulu. Jika tidak, simpan root, pindahkan elemen terakhir ke atas, lalu turunkan ke anak terkecil. Menukar dengan anak yang lebih besar merusak aturan heap.",
        en: "Handle the empty heap and the one element heap first. Otherwise save the root, move the last element to the top, then sink it toward the smallest child. Swapping with the larger child breaks the heap rule.",
      },
      task: {
        type: "code",
        tests: [
          { call: "(lambda h: [pop_min(h), h])([1, 3, 2])", expected: "[1, [2, 3]]" },
          { call: "(lambda h: [pop_min(h), h])([3, 5, 4, 9, 6])", expected: "[3, [4, 5, 6, 9]]" },
          { call: "(lambda h: [pop_min(h), h])([])", expected: "[None, []]", hidden: true },
          { call: "(lambda h: [pop_min(h), h])([6])", expected: "[6, []]", hidden: true },
          { call: "(lambda h: [pop_min(h), h])([-4, 1, 1, 6, 7, 8])", expected: "[-4, [1, 6, 1, 8, 7]]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-heap-1-children",
      prompt: {
        id: "Program ini mencetak anak dari beberapa node. Tulis semua output program.",
        en: "This program prints the children of some nodes. Write everything the program prints.",
      },
      ...varying(
        [5, 3],
        (int) => [int(1, 9), int(3, 6)],
        ([a, d]) => ({
          explanation: {
            id: `Anak index i ada di 2i + 1 dan 2i + 2, asalkan index itu masih di dalam list. Index 1 punya dua anak, index 2 hanya punya anak di index 5, dan index 3 tidak punya anak. Jadi baris output terakhir berisi ${a + d + 2} dan list kosong.`,
            en: `The children of index i are at 2i + 1 and 2i + 2, as long as that index is inside the list. Index 1 has two children, index 2 only has a child at index 5, and index 3 has none. So the last output line holds ${a + d + 2} and an empty list.`,
          },
          task: {
            type: "output",
            code: `heap = [${a}, ${a + d}, ${a + 1}, ${a + d + 2}, ${a + d + 3}, ${a + 4}]
for i in [1, 2, 3]:
    kids = []
    for c in [2 * i + 1, 2 * i + 2]:
        if c < len(heap):
            kids.append(heap[c])
    print(heap[i], kids)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-heap-1-levels",
      prompt: {
        id: "Program ini mencetak heap per level tree, satu baris per level. Tulis semua output program.",
        en: "This program prints a heap level by level, one line per tree level. Write everything the program prints.",
      },
      ...varying(
        [6, 3],
        (int) => [int(1, 20), int(1, 4)],
        ([a, d]) => ({
          explanation: {
            id: `Level berisi 1, 2, lalu 4 node, berurutan di list. Level terakhir hanya terisi 3 node karena list habis, dan slicing tidak error. Di level itu ${a + d + 5} ditulis sebelum ${a + 3}, karena heap tidak mengurutkan isi satu level.`,
            en: `The levels hold 1, 2, then 4 nodes, one after another in the list. The last level has only 3 nodes because the list ends, and slicing does not fail. In that level ${a + d + 5} comes before ${a + 3}, because a heap does not sort a level.`,
          },
          task: {
            type: "output",
            code: `heap = [${a}, ${a + 2}, ${a + 1}, ${a + d + 5}, ${a + 3}, ${a + 4}]
start = 0
width = 1
while start < len(heap):
    print(heap[start:start + width])
    start += width
    width *= 2`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-heap-1-positions",
      prompt: {
        id: "Sebuah min-heap berisi 10 angka berbeda di index 0 sampai 9. Kamu hanya tahu bahwa aturan min-heap dipenuhi. Di mana dua angka ini bisa berada?",
        en: "A min-heap holds 10 different numbers at indexes 0 to 9. You only know that the min-heap rule holds. Where can these two numbers be?",
      },
      choices: [
        {
          prompt: { id: "Angka terbesar", en: "The largest number" },
          options: [
            { id: "Pasti di index 9", en: "Always at index 9" },
            { id: "Di salah satu index 5 sampai 9", en: "At one of the indexes 5 to 9" },
            { id: "Di salah satu index 7 sampai 9", en: "At one of the indexes 7 to 9" },
          ],
        },
        {
          prompt: { id: "Angka terkecil kedua", en: "The second smallest number" },
          options: [
            { id: "Di index 1 atau 2", en: "At index 1 or 2" },
            { id: "Pasti di index 1", en: "Always at index 1" },
            { id: "Di index mana saja selain 0", en: "At any index except 0" },
          ],
        },
      ],
      explanation: {
        id: "Angka terbesar tidak boleh punya anak, jadi ia salah satu leaf: index 5 sampai 9, karena index 4 masih punya anak di index 9. Angka terkecil kedua hanya bisa punya root sebagai parent, jadi ia di index 1 atau 2.",
        en: "The largest number cannot have a child, so it is one of the leaves: indexes 5 to 9, since index 4 still has a child at index 9. The second smallest number can only have the root as its parent, so it is at index 1 or 2.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-heap-1-skip-branch",
      prompt: {
        id: "Program ini menjumlahkan angka di min-heap yang lebih kecil daripada limit, dan juga menghitung berapa elemen yang dibacanya. Tulis semua output program.",
        en: "This program adds up the numbers in a min-heap that are smaller than limit, and also counts how many elements it reads. Write everything the program prints.",
      },
      ...varying(
        [4, 3, 3],
        (int) => [int(1, 9), int(1, 4), int(2, 6)],
        ([a, g, k]) => {
          const limit = a + k * g;
          const total = k > 3 ? 3 * a + 5 * g : k > 2 ? 2 * a + 2 * g : a;
          const reads = k > 2 ? 5 : 3;
          return {
            explanation: {
              id: `Jika sebuah node tidak lebih kecil daripada ${limit}, semua di bawahnya juga tidak, jadi cabang itu dilewati. ${a + 6 * g} dibaca tetapi kedua anaknya tidak. Jumlahnya: ${total}. Elemen yang dibaca: ${reads} dari 7.`,
              en: `If a node is not smaller than ${limit}, nothing below it is either, so that branch is skipped. ${a + 6 * g} is read but its two children are not. The sum is ${total}. Elements read: ${reads} of 7.`,
            },
            task: {
              type: "output",
              code: `heap = [${a}, ${a + 6 * g}, ${a + 2 * g}, ${a + 8 * g}, ${a + 9 * g}, ${a + 3 * g}, ${a + 7 * g}]
reads = 0
def count(i, limit):
    global reads
    if i >= len(heap):
        return 0
    reads += 1
    if heap[i] >= limit:
        return 0
    return heap[i] + count(2 * i + 1, limit) + count(2 * i + 2, limit)
print(count(0, ${limit}))
print(reads)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-heap-1-build",
      prompt: {
        id: "Heap dibangun dari list kosong dengan memasukkan angka satu per satu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "A heap is built from an empty list by inserting numbers one at a time. Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      ...varying(
        [2, 2],
        (int) => [int(1, 9), int(1, 4)],
        ([a, g]) => ({
          explanation: {
            id: `Setiap angka baru hanya naik lewat jalur parent-nya sendiri. ${a} naik dua level sampai root. ${a + 6 * g} tetap di index 4 karena parent-nya ${a + 2 * g} lebih kecil, sehingga list akhirnya tidak terurut.`,
            en: `Each new number only climbs along its own path of parents. ${a} climbs two levels to the root. ${a + 6 * g} stays at index 4 because its parent ${a + 2 * g} is smaller, so the final list is not sorted.`,
          },
          task: {
            type: "trace",
            code: `heap = []
pushed = 0
for x in [${a + 2 * g}, ${a + 7 * g}, ${a + 4 * g}, ${a}, ${a + 6 * g}]:
    heap.append(x)
    i = len(heap) - 1
    while i > 0:
        p = (i - 1) // 2
        if heap[p] <= heap[i]:
            break
        heap[i], heap[p] = heap[p], heap[i]
        i = p
    pushed += 1`,
            checkpoints: [
              { line: 12, visit: 3, variables: ["heap"] },
              { line: 12, visit: 4, variables: ["heap"] },
              { line: 12, visit: 5, variables: ["heap"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-heap-1-remove-middle",
      prompt: {
        id: "Program ini membuang elemen di index 3, bukan root. Elemen terakhir dipindah ke lubang itu, lalu posisinya diperbaiki. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "This program removes the element at index 3, not the root. The last element moves into that hole, then its position is repaired. Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      ...varying(
        [6, 3],
        (int) => [int(1, 20), int(1, 3)],
        ([a, g]) => ({
          explanation: {
            id: `${a + 3 * g} datang dari cabang kanan ke bawah ${a + 10 * g}. Ia lebih kecil daripada parent barunya, jadi harus naik, bukan turun. Di index 1 parent-nya ${a}, sehingga berhenti. Kalau hanya menjalankan sift down, aturan heap tetap rusak.`,
            en: `${a + 3 * g} comes from the right branch to a place under ${a + 10 * g}. It is smaller than its new parent, so it must move up, not down. At index 1 the parent is ${a}, so it stops. Running only sift down would leave the heap rule broken.`,
          },
          task: {
            type: "trace",
            code: `heap = [${a}, ${a + 10 * g}, ${a + g}, ${a + 11 * g}, ${a + 12 * g}, ${a + 2 * g}, ${a + 3 * g}]
k = 3
heap[k] = heap[-1]
heap.pop()
i = k
while i > 0:
    p = (i - 1) // 2
    if heap[p] <= heap[i]:
        break
    heap[i], heap[p] = heap[p], heap[i]
    i = p
print(heap)`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["heap"] },
              { line: 11, visit: 1, variables: ["i", "heap"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-heap-1-why-last",
      prompt: {
        id: "Sebuah min-heap berisi n angka disimpan dalam list. Jawab dua pertanyaan ini.",
        en: "A min-heap of n numbers is stored in a list. Answer these two questions.",
      },
      choices: [
        {
          prompt: {
            id: "Biaya worst case memeriksa apakah suatu angka ada di heap",
            en: "Worst case cost of checking whether some number is in the heap",
          },
          options: options("O(n)", "O(log n)", "O(1)"),
        },
        {
          prompt: { id: "Mengapa pop tidak memakai heap.pop(0) untuk membuang root?", en: "Why does pop not use heap.pop(0) to remove the root?" },
          options: [
            { id: "Karena pop(0) membuang elemen terakhir", en: "Because pop(0) removes the last element" },
            { id: "Karena pop(0) hanya bisa dipakai pada list terurut", en: "Because pop(0) only works on a sorted list" },
            {
              id: "Karena semua elemen bergeser, sehingga hubungan parent dan anak rusak",
              en: "Because every element shifts, which breaks the parent and child links",
            },
          ],
        },
      ],
      explanation: {
        id: "Aturan heap tidak memberi tahu cabang mana berisi suatu angka, jadi pencarian bisa memeriksa semua elemen. pop(0) menggeser semua elemen satu index ke depan, biayanya O(n), dan posisi parent serta anak tidak lagi cocok.",
        en: "The heap rule does not say which branch holds a number, so a search may check every element. pop(0) shifts every element one index forward, costs O(n), and the parent and child positions no longer match.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "python-heap-1-push-max",
      prompt: {
        id: "Lengkapi push_max(heap, value) untuk max-heap dalam list, yaitu parent tidak lebih kecil daripada anaknya. Tanpa modul heapq. Masukkan value, perbaiki heap, lalu kembalikan list-nya. Heap boleh kosong, angka boleh negatif, dan angka yang sama dengan parent tidak ditukar.",
        en: "Complete push_max(heap, value) for a max-heap in a list, where a parent is not smaller than its children. Do not use the heapq module. Insert value, repair the heap, then return the list. The heap may be empty, numbers may be negative, and a number equal to its parent is not swapped.",
      },
      starter: `def push_max(heap, value):
    return heap`,
      solution: `def push_max(heap, value):
    heap.append(value)
    i = len(heap) - 1
    while i > 0:
        p = (i - 1) // 2
        if heap[p] >= heap[i]:
            break
        heap[i], heap[p] = heap[p], heap[i]
        i = p
    return heap`,
      explanation: {
        id: "Sift up-nya sama, hanya perbandingannya dibalik: tukar selama node lebih besar daripada parent. Berhenti begitu parent tidak lebih kecil.",
        en: "The sift up is the same with the comparison flipped: swap while the node is larger than its parent. Stop as soon as the parent is not smaller.",
      },
      task: {
        type: "code",
        tests: [
          { call: "push_max([8, 4, 6], 7)", expected: "[8, 7, 6, 4]" },
          { call: "push_max([5, 3], 12)", expected: "[12, 3, 5]" },
          { call: "push_max([], 4)", expected: "[4]", hidden: true },
          { call: "push_max([2, 2], 2)", expected: "[2, 2, 2]", hidden: true },
          { call: "push_max([-3, -8], -1)", expected: "[-1, -8, -3]", hidden: true },
          { call: "push_max([30, 25, 28, 3, 9, 11], 35)", expected: "[35, 25, 30, 3, 9, 11, 28]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-heap-1-fix-decrease",
      prompt: {
        id: "decrease_at(heap, i, value) harus mengganti angka di index i pada min-heap dengan value yang lebih kecil atau sama, menaikkannya sampai aturan heap terpenuhi, lalu mengembalikan list. i selalu index yang ada, dan angka yang sama dengan parent tidak ditukar. Temukan dan perbaiki bug-nya.",
        en: "decrease_at(heap, i, value) should replace the number at index i of a min-heap with a value that is smaller or equal, move it up until the heap rule holds, then return the list. i is always an existing index, and a number equal to its parent is not swapped. Find and fix the bug.",
      },
      starter: `def decrease_at(heap, i, value):
    heap[i] = value
    while i > 0:
        p = i // 2
        if heap[p] <= heap[i]:
            break
        heap[i], heap[p] = heap[p], heap[i]
        i = p
    return heap`,
      solution: `def decrease_at(heap, i, value):
    heap[i] = value
    while i > 0:
        p = (i - 1) // 2
        if heap[p] <= heap[i]:
            break
        heap[i], heap[p] = heap[p], heap[i]
        i = p
    return heap`,
      explanation: {
        id: "Parent index i adalah (i - 1) // 2. Rumus i // 2 kebetulan benar untuk index ganjil, tetapi untuk index genap menunjuk node yang salah, misalnya index 2 menunjuk sibling-nya di index 1.",
        en: "The parent of index i is (i - 1) // 2. The formula i // 2 happens to be right for odd indexes, but for even indexes it points at the wrong node: index 2 points at its sibling at index 1.",
      },
      task: {
        type: "code",
        tests: [
          { call: "decrease_at([2, 6, 9], 2, 4)", expected: "[2, 6, 4]" },
          { call: "decrease_at([3, 5, 7, 9, 8], 4, 1)", expected: "[1, 3, 7, 9, 5]" },
          { call: "decrease_at([5], 0, 2)", expected: "[2]", hidden: true },
          { call: "decrease_at([1, 4, 2], 1, 0)", expected: "[0, 1, 2]", hidden: true },
          { call: "decrease_at([3, 8, 5], 2, 3)", expected: "[3, 8, 3]", hidden: true },
          { call: "decrease_at([-2, 0, 4, 3, 5, 9, 8], 6, -5)", expected: "[-5, 0, -2, 3, 5, 9, 4]", hidden: true },
        ],
      },
    },
  ],
};

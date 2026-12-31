import type { LevelContent } from "../types";

const base = { version: 1, level: "heap-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const popRules = {
  id: "Elemen terakhir dipindah ke root, lalu selama ia lebih besar daripada anak terkecilnya, tukar dengan anak itu. Jika kedua anak sama, pilih anak kiri.",
  en: "The last element moves to the root, then while it is larger than its smallest child, swap it with that child. If both children are equal, pick the left one.",
};
const popHelper = `// Dipakai oleh test, jangan diubah. Used by the tests, do not change.
String popThenShow(List<Integer> values) {
    var heap = new ArrayList<>(values);
    Integer top = popMin(heap);
    return top + " " + heap;
}`;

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
        title: { id: "Tree di dalam array", en: "A tree inside an array" },
        body: {
          id: "Karena tree-nya penuh dari kiri, ia bisa disimpan di array tanpa pointer. Untuk index `i`, anak kiri ada di `2 * i + 1`, anak kanan di `2 * i + 2`, dan parent di `(i - 1) / 2`. Pembagian `int` membuang pecahan.\n\nContoh `{3, 6, 4, 8}`: root 3 punya anak 6 dan 4, lalu 6 punya anak 8.\n\nProgram ini mencetak setiap node beserta parent-nya. Outputnya `6 3`, `4 3`, dan `8 6`.",
          en: "Because the tree is filled from the left, it fits in an array without pointers. For index `i`, the left child is at `2 * i + 1`, the right child at `2 * i + 2`, and the parent at `(i - 1) / 2`. `int` division drops the fraction.\n\nTake `{3, 6, 4, 8}`: the root 3 has children 6 and 4, and 6 has the child 8.\n\nThis program prints each node with its parent. The output is `6 3`, `4 3`, and `8 6`.",
        },
        code: `void main() {
    int[] heap = {3, 6, 4, 8};
    for (int i = 1; i < heap.length; i++) {
        int parent = (i - 1) / 2;
        IO.println(heap[i] + " " + heap[parent]);
    }
}`,
      },
      {
        title: { id: "Push dan pop", en: "Push and pop" },
        body: {
          id: "Push: taruh elemen baru di akhir, lalu selama ia lebih kecil daripada parent, tukar. Ini disebut sift up.\n\nPop: simpan root, pindahkan elemen terakhir ke root, lalu selama ia lebih besar daripada anak terkecilnya, tukar dengan anak itu. Ini sift down.\n\nHeap bisa bertambah panjang, jadi program ini memakai `ArrayList`. `Collections.swap(heap, i, p)` menukar dua elemennya. Program memasukkan 2 ke `[3, 6, 4, 8]`. Angka 2 mulai di index 4, naik ke index 1, lalu ke index 0. Hasilnya `[2, 3, 4, 8, 6]`. Java punya class `PriorityQueue` untuk pekerjaan ini. Di level ini kamu menulisnya sendiri dulu agar paham cara kerjanya.",
          en: "Push: put the new element at the end, then while it is smaller than its parent, swap. This is called sift up.\n\nPop: save the root, move the last element to the root, then while it is larger than its smallest child, swap with that child. This is sift down.\n\nA heap can grow, so this program uses an `ArrayList`. `Collections.swap(heap, i, p)` swaps two of its elements. The program pushes 2 into `[3, 6, 4, 8]`. The 2 starts at index 4, climbs to index 1, then to index 0. The result is `[2, 3, 4, 8, 6]`. Java has the `PriorityQueue` class for this job. At this level you write it yourself first, to understand how it works.",
        },
        code: `void main() {
    var heap = new ArrayList<>(List.of(3, 6, 4, 8));
    heap.add(2);
    int i = heap.size() - 1;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap.get(p) <= heap.get(i)) {
            break;
        }
        Collections.swap(heap, i, p);
        i = p;
    }
    IO.println(heap);
}`,
      },
      {
        title: { id: "Biaya dan checklist", en: "Cost and checklist" },
        body: {
          id: "Tinggi heap sekitar `log n`, dan push maupun pop hanya berjalan di satu jalur. Keduanya `O(log n)`. Melihat root `O(1)`. Mencari nilai sembarang tetap `O(n)`.\n\nHati-hati dengan `remove(0)` pada `ArrayList`. Itu menggeser semua elemen dan biayanya `O(n)`. Karena itu heap memindahkan elemen terakhir ke root, lalu memakai `remove(size() - 1)` di akhir.\n\nKesalahan umum: menganggap isi heap terurut, salah rumus index, dan saat sift down memilih anak yang lebih besar. Periksa juga apakah anak kanan benar-benar ada, dan tangani heap kosong.",
          en: "The height of a heap is about `log n`, and both push and pop walk only one path. Both are `O(log n)`. Reading the root is `O(1)`. Searching for an arbitrary value is still `O(n)`.\n\nBe careful with `remove(0)` on an `ArrayList`. It shifts every element and costs `O(n)`. That is why a heap moves the last element to the root and uses `remove(size() - 1)` at the end.\n\nCommon mistakes: assuming the heap is sorted, using the wrong index formulas, and picking the larger child during sift down. Also check that the right child really exists, and handle the empty heap.",
        },
      },
      {
        title: { id: "Coba di kertas", en: "Try it on paper" },
        body: {
          id: "Ambil min-heap `[2, 4, 3, 9]` lalu lakukan pop. Root 2 disimpan, dan 9 pindah ke root sehingga isinya menjadi `[9, 4, 3]`. Anak terkecil dari 9 adalah 3, jadi keduanya ditukar. Hasil akhirnya `[3, 4, 9]` dan nilai yang dikembalikan 2.\n\nGambar tree-nya di samping array. Dengan begitu kamu cepat melihat apakah setiap parent masih tidak lebih besar daripada anaknya.",
          en: "Take the min-heap `[2, 4, 3, 9]` and pop it. The root 2 is saved, and 9 moves to the root, so the contents become `[9, 4, 3]`. The smallest child of 9 is 3, so the two are swapped. The final contents are `[3, 4, 9]` and the returned value is 2.\n\nDraw the tree next to the array. This lets you see quickly whether every parent is still not larger than its children.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-heap-1-property",
      prompt: {
        id: "Min-heap disimpan dalam array dengan index mulai 0. Anak node i ada di 2i + 1 dan 2i + 2. Jawab kedua pertanyaan.",
        en: "A min-heap is stored in an array with indexes starting at 0. The children of node i are at 2i + 1 and 2i + 2. Answer both questions.",
      },
      choices: [
        { prompt: { id: "Array mana yang merupakan min-heap?", en: "Which array is a min-heap?" }, options: options("{2, 7, 4, 6, 9}", "{2, 4, 3, 9, 5}", "{3, 2, 4, 5, 6}") },
        { prompt: { id: "Index parent dari index 8", en: "Index of the parent of index 8" }, options: options("3", "4", "5") },
      ],
      explanation: {
        id: "Di {2, 4, 3, 9, 5} setiap parent tidak lebih besar daripada anaknya, walaupun array-nya tidak terurut. Parent index i adalah (i - 1) / 2 dengan pembagian int, jadi untuk 8 hasilnya 3.",
        en: "In {2, 4, 3, 9, 5} no parent is larger than its children, although the array is not sorted. The parent of index i is (i - 1) / 2 with int division, which gives 3 for 8.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-heap-1-sift-up",
      prompt: {
        id: "Angka 2 dimasukkan ke min-heap. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "The number 2 is inserted into a min-heap. Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      explanation: {
        id: "2 mulai di index 5, naik ke index 2, lalu ke root. Setiap tukar hanya melibatkan node dan parent-nya, jadi elemen di cabang lain tidak bergerak.",
        en: "The 2 starts at index 5, climbs to index 2, then to the root. Each swap involves only a node and its parent, so elements on other branches do not move.",
      },
      task: {
        type: "trace",
        code: `void main() {
    var heap = new ArrayList<>(List.of(3, 6, 5, 9, 7));
    heap.add(2);
    int i = heap.size() - 1;
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap.get(parent) <= heap.get(i)) {
            break;
        }
        Collections.swap(heap, i, parent);
        i = parent;
    }
}`,
        checkpoints: [
          { line: 4, visit: 1, variables: ["i", "heap"] },
          { line: 11, visit: 1, variables: ["i", "heap"] },
          { line: 11, visit: 2, variables: ["i", "heap"] },
        ],
      },
    },
    {
      ...base,
      id: "java-heap-1-check",
      prompt: {
        id: "Lengkapi isMinHeap(a) yang mengembalikan true jika array a memenuhi aturan min-heap: setiap elemen tidak lebih besar daripada anak-anaknya di index 2i + 1 dan 2i + 2. Nilai sama diperbolehkan. Array boleh kosong atau berisi angka negatif.",
        en: "Complete isMinHeap(a), which returns true when the array a follows the min-heap rule: no element is larger than its children at indexes 2i + 1 and 2i + 2. Equal values are allowed. The array may be empty or contain negative numbers.",
      },
      starter: `boolean isMinHeap(int[] a) {
    return false;
}`,
      solution: `boolean isMinHeap(int[] a) {
    for (int i = 1; i < a.length; i++) {
        if (a[(i - 1) / 2] > a[i]) {
            return false;
        }
    }
    return true;
}`,
      explanation: {
        id: "Lebih mudah memeriksa setiap anak terhadap parent-nya, karena setiap index mulai 1 punya tepat satu parent. Memeriksa apakah array terurut itu salah: banyak heap yang tidak terurut.",
        en: "It is easiest to check every child against its parent, because each index from 1 has exactly one parent. Checking that the array is sorted is wrong: many heaps are not sorted.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isMinHeap(new int[]{2, 5, 3, 8})", expected: "true" },
          { call: "isMinHeap(new int[]{4, 1, 2})", expected: "false" },
          { call: "isMinHeap(new int[]{})", expected: "true", hidden: true },
          { call: "isMinHeap(new int[]{7, 7, 7})", expected: "true", hidden: true },
          { call: "isMinHeap(new int[]{-5, -2, -4, 0, -1})", expected: "true", hidden: true },
          { call: "isMinHeap(new int[]{1, 2, 3, 4, 5, 6, 2})", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-heap-1-pop-output",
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
        code: `void main() {
    var heap = new ArrayList<>(List.of(2, 5, 3, 8, 9, 6, 7));
    IO.println(heap.get(0));
    int last = heap.remove(heap.size() - 1);
    heap.set(0, last);
    int i = 0;
    while (2 * i + 1 < heap.size()) {
        int child = 2 * i + 1;
        if (child + 1 < heap.size() && heap.get(child + 1) < heap.get(child)) {
            child++;
        }
        if (heap.get(i) <= heap.get(child)) {
            break;
        }
        Collections.swap(heap, i, child);
        i = child;
    }
    IO.println(heap);
}`,
      },
    },
    {
      ...base,
      id: "java-heap-1-height",
      prompt: {
        id: "Elemen baru di index n - 1 lebih kecil daripada semua elemen lain, jadi naik sampai root. Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 32, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "A new element at index n - 1 is smaller than all others, so it climbs to the root. Count only the IO.println() calls when work(n) is called once. How many are there for n = 32, what is the exact formula, and how does it grow?",
      },
      explanation: {
        id: "Setiap langkah naik satu level, dan index n - 1 berada di level floor(log n). Untuk n = 32 jalurnya 31, 15, 7, 3, 1, jadi 5 pemanggilan. Itu sebabnya push berharga O(log n).",
        en: "Each step climbs one level, and index n - 1 is on level floor(log n). For n = 32 the path is 31, 15, 7, 3, 1, so 5 calls. That is why push costs O(log n).",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int i = n - 1;
    while (i > 0) {
        IO.println(i);
        i = (i - 1) / 2;
    }
}`,
        call: "work(n)",
        n: 32,
        formula: "floor(log n)",
        growth: "logarithmic",
      },
    },
    {
      ...base,
      id: "java-heap-1-pop",
      prompt: {
        id: `Lengkapi popMin(heap) untuk min-heap dalam ArrayList, tanpa PriorityQueue. Method ini membuang dan mengembalikan nilai terkecil, lalu memperbaiki heap di tempat. ${popRules.id} Untuk heap kosong, kembalikan null dan biarkan list kosong. popThenShow dipakai oleh test: ia memanggil popMin lalu menggabungkan hasil dan isi heap.`,
        en: `Complete popMin(heap) for a min-heap stored in an ArrayList, without PriorityQueue. It removes and returns the smallest value, then repairs the heap in place. ${popRules.en} For an empty heap, return null and leave the list empty. The tests use popThenShow: it calls popMin and joins the result with the contents of the heap.`,
      },
      starter: `Integer popMin(ArrayList<Integer> heap) {
    return null;
}

${popHelper}`,
      solution: `Integer popMin(ArrayList<Integer> heap) {
    if (heap.isEmpty()) {
        return null;
    }
    Integer last = heap.remove(heap.size() - 1);
    if (heap.isEmpty()) {
        return last;
    }
    Integer top = heap.get(0);
    heap.set(0, last);
    int i = 0;
    while (2 * i + 1 < heap.size()) {
        int child = 2 * i + 1;
        if (child + 1 < heap.size() && heap.get(child + 1) < heap.get(child)) {
            child++;
        }
        if (heap.get(i) <= heap.get(child)) {
            break;
        }
        Collections.swap(heap, i, child);
        i = child;
    }
    return top;
}

${popHelper}`,
      explanation: {
        id: "Heap kosong dan heap berisi satu elemen perlu ditangani lebih dulu. Jika tidak, simpan root, pindahkan elemen terakhir ke atas, lalu turunkan ke anak terkecil. Menukar dengan anak yang lebih besar merusak aturan heap.",
        en: "Handle the empty heap and the one element heap first. Otherwise save the root, move the last element to the top, then sink it toward the smallest child. Swapping with the larger child breaks the heap rule.",
      },
      task: {
        type: "code",
        tests: [
          { call: "popThenShow(List.of(1, 3, 2))", expected: '"1 [2, 3]"' },
          { call: "popThenShow(List.of(3, 5, 4, 9, 6))", expected: '"3 [4, 5, 6, 9]"' },
          { call: "popThenShow(List.of())", expected: '"null []"', hidden: true },
          { call: "popThenShow(List.of(6))", expected: '"6 []"', hidden: true },
          { call: "popThenShow(List.of(-4, 1, 1, 6, 7, 8))", expected: '"-4 [1, 6, 1, 8, 7]"', hidden: true },
        ],
      },
    },
  ],
};

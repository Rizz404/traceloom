import type { LevelContent } from "../types";

const base = { version: 1, level: "heap-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const helper = {
  id: "PriorityQueue: add(x) menambah x, poll() membuang dan mengembalikan yang terdepan, dan peek() melihatnya. Tanpa Comparator, yang terdepan adalah yang terkecil.",
  en: "PriorityQueue: add(x) adds x, poll() removes and returns the front, and peek() looks at it. Without a Comparator, the front is the smallest.",
};

export const heap2: LevelContent = {
  lesson: {
    level: "heap-2",
    sections: [
      {
        title: { id: "Priority queue di Java", en: "A priority queue in Java" },
        body: {
          id: "Queue biasa melayani yang datang lebih dulu. Priority queue melayani yang paling penting lebih dulu, seperti loket yang mendahulukan penumpang dengan jadwal paling dekat.\n\nPriority queue adalah perilaku: masukkan, lihat yang terdepan, ambil yang terdepan. Heap adalah cara umum untuk membuatnya, dengan push dan pop `O(log n)` dan melihat yang terdepan `O(1)`.\n\nDi Java, class `PriorityQueue` adalah min-heap secara default. `add` menambah, `poll` mengambil yang terkecil, dan `peek` melihatnya. `new PriorityQueue<>(list)` membuat heap dari list dalam `O(n)`. Program ini mencetak 2 lalu 5.",
          en: "A normal queue serves whoever came first. A priority queue serves the most important one first, like a counter that puts the passenger with the nearest departure ahead.\n\nA priority queue is a behavior: insert, look at the front, take the front. A heap is the usual way to build it, with push and pop in `O(log n)` and a look at the front in `O(1)`.\n\nIn Java, the `PriorityQueue` class is a min-heap by default. `add` adds, `poll` takes the smallest, and `peek` looks at it. `new PriorityQueue<>(list)` builds a heap from a list in `O(n)`. This program prints 2 and then 5.",
        },
        code: `void main() {
    var waiting = new PriorityQueue<>(List.of(8, 5, 9));
    waiting.add(2);
    IO.println(waiting.poll());
    IO.println(waiting.peek());
}`,
      },
      {
        title: { id: "Pola top K", en: "The top K pattern" },
        body: {
          id: "Untuk menyimpan k angka terbesar, pakai min-heap. Masukkan setiap angka. Begitu ukurannya lebih dari k, buang root, yaitu yang terkecil di antara kandidat.\n\nProgram ini memakai k = 2 untuk angka 6, 2, 9, 4. Isi heap setelah tiap putaran: 6, lalu 2 dan 6, lalu 6 dan 9, lalu tetap 6 dan 9. Baris 7 membuang yang terkecil. Yang dicetak adalah root: 6, 2, 6, 6.\n\nJangan mengandalkan urutan saat mencetak atau melakukan loop langsung pada `PriorityQueue`. Urutannya tidak dijamin terurut. Hanya `peek` dan `poll` yang pasti memberi yang terdepan.",
          en: "To keep the k largest numbers, use a min-heap. Push every number. Once the size is more than k, drop the root, which is the smallest of the candidates.\n\nThis program uses k = 2 for the numbers 6, 2, 9, 4. The heap after each turn holds: 6, then 2 and 6, then 6 and 9, then still 6 and 9. Line 7 drops the smallest. What gets printed is the root: 6, 2, 6, 6.\n\nDo not rely on the order when you print or loop over a `PriorityQueue` directly. That order is not promised to be sorted. Only `peek` and `poll` are sure to give the front.",
        },
        code: `void main() {
    var top = new PriorityQueue<Integer>();
    int k = 2;
    for (int x : new int[]{6, 2, 9, 4}) {
        top.add(x);
        if (top.size() > k) {
            top.poll();
        }
        IO.println(top.peek());
    }
}`,
      },
      {
        title: { id: "Max-heap, record, dan biaya", en: "Max-heap, records and cost" },
        body: {
          id: "Untuk max-heap, berikan `Comparator.reverseOrder()` saat membuat `PriorityQueue`. Sekarang `poll` mengambil yang terbesar.\n\nUntuk data dengan prioritas, simpan `record` dan berikan `Comparator`, misalnya `Comparator.comparingInt(Job::priority).thenComparingInt(Job::order)`. Jika prioritas sama, `order` yang menentukan. Heap tidak menjaga urutan datang sendiri, jadi nomor urut itu yang melakukannya.\n\nTop K dengan heap berukuran k membutuhkan `O(n log k)` waktu dan `O(k)` memori tambahan. Mengurutkan semua angka butuh `O(n log n)`. Kalau k kecil, heap lebih hemat.",
          en: "For a max-heap, pass `Comparator.reverseOrder()` when you create the `PriorityQueue`. Now `poll` takes the largest.\n\nFor data with priorities, store a `record` and pass a `Comparator`, such as `Comparator.comparingInt(Job::priority).thenComparingInt(Job::order)`. If the priorities are equal, `order` decides. A heap does not keep arrival order by itself, so that sequence number does it.\n\nTop K with a heap of size k takes `O(n log k)` time and `O(k)` extra memory. Sorting all numbers takes `O(n log n)`. When k is small, the heap is cheaper.",
        },
        code: `void main() {
    PriorityQueue<Integer> heap = new PriorityQueue<>(Comparator.reverseOrder());
    heap.add(40);
    heap.add(90);
    heap.add(70);
    IO.println(heap.poll());
    IO.println(heap.peek());
}`,
      },
      {
        title: { id: "Kapan memakai heap", en: "When to use a heap" },
        body: {
          id: "Petunjuknya: kamu berulang kali butuh yang terkecil atau terbesar, sementara data terus bertambah atau berubah. Contohnya penjadwalan, menggabungkan dua ukuran terkecil berulang kali, atau menyimpan k terbaik.\n\nKesalahan umum: memakai max-heap untuk k terbesar lalu menyimpan semuanya, lupa bahwa `poll` dan `peek` memberi `null` saat heap kosong, dan menganggap isi heap sudah terurut. Untuk hasil terurut, `poll` satu per satu.",
          en: "The clue: you repeatedly need the smallest or largest item while the data keeps growing or changing. Examples are scheduling, repeatedly combining the two smallest sizes, or keeping the best k.\n\nCommon mistakes: using a max-heap for the k largest and then keeping everything, forgetting that `poll` and `peek` give `null` on an empty heap, and assuming the contents are sorted. For sorted results, `poll` one by one.",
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
      id: "java-heap-2-which-heap",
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
      id: "java-heap-2-top-two",
      prompt: {
        id: `${helper.id} Program ini menyimpan dua angka terbesar. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `${helper.en} This program keeps the two largest numbers. Fill in the variables right after the given line has run.`,
      },
      explanation: {
        id: "Setelah setiap putaran, heap berisi paling banyak dua angka terbesar sejauh ini, dan peek() memberi yang lebih kecil. Setelah 4, 2, 7 isinya 4 dan 7. Angka 3 langsung terbuang, lalu 8 mengusir 4.",
        en: "After every turn the heap holds at most the two largest numbers so far, and peek() gives the smaller one. After 4, 2, 7 it holds 4 and 7. The 3 is thrown out at once, then 8 pushes out 4.",
      },
      task: {
        type: "trace",
        code: `void main() {
    var top = new PriorityQueue<Integer>();
    for (int x : new int[]{4, 2, 7, 3, 8}) {
        top.add(x);
        if (top.size() > 2) {
            top.poll();
        }
        int smallest = top.peek();
    }
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["x", "smallest"] },
          { line: 8, visit: 3, variables: ["x", "smallest"] },
          { line: 8, visit: 4, variables: ["x", "smallest"] },
          { line: 8, visit: 5, variables: ["x", "smallest"] },
        ],
      },
    },
    {
      ...base,
      id: "java-heap-2-k-largest",
      prompt: {
        id: `${helper.id} Lengkapi kLargest(nums, k) yang mengembalikan list berisi k angka terbesar, diurutkan dari terbesar. Duplikat dihitung terpisah. k tidak negatif. Jika k lebih besar daripada panjang nums, kembalikan semua angka. Jika k = 0, kembalikan list kosong. Jangan ubah nums.`,
        en: `${helper.en} Complete kLargest(nums, k), which returns a list of the k largest numbers, ordered from the largest. Duplicates count separately. k is not negative. If k is larger than the length of nums, return all numbers. If k = 0, return an empty list. Do not change nums.`,
      },
      starter: `List<Integer> kLargest(int[] nums, int k) {
    return List.of();
}`,
      solution: `List<Integer> kLargest(int[] nums, int k) {
    var top = new PriorityQueue<Integer>();
    for (int x : nums) {
        top.add(x);
        if (top.size() > k) {
            top.poll();
        }
    }
    var result = new ArrayList<Integer>();
    while (!top.isEmpty()) {
        result.add(top.poll());
    }
    Collections.reverse(result);
    return result;
}`,
      explanation: {
        id: "Masukkan setiap angka ke min-heap dan buang root begitu ukurannya melebihi k. Sisanya adalah k terbesar. poll memberi dari yang terkecil, jadi hasilnya perlu dibalik.",
        en: "Push every number into a min-heap and drop the root once the size exceeds k. What remains are the k largest. poll gives them from the smallest, so the result must be reversed.",
      },
      task: {
        type: "code",
        tests: [
          { call: "kLargest(new int[]{6, 2, 9, 4}, 2)", expected: "List.of(9, 6)" },
          { call: "kLargest(new int[]{5, 5, 1}, 2)", expected: "List.of(5, 5)" },
          { call: "kLargest(new int[]{}, 3)", expected: "List.of()", hidden: true },
          { call: "kLargest(new int[]{7, 1}, 0)", expected: "List.of()", hidden: true },
          { call: "kLargest(new int[]{-9, -3, -6}, 10)", expected: "List.of(-3, -6, -9)", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-heap-2-jobs",
      prompt: {
        id: `${helper.id} Comparator di program ini membandingkan priority, lalu order. Tulis semua output program.`,
        en: `${helper.en} The Comparator in this program compares priority, then order. Write everything the program prints.`,
      },
      explanation: {
        id: "Angka prioritas kecil keluar lebih dulu, dan seri diputuskan oleh nomor urut. email keluar lebih dulu, lalu alarm masuk dengan prioritas 2 dan mendahului print serta scan.",
        en: "A smaller priority number leaves first, and ties are broken by the sequence number. email leaves first, then alarm arrives with priority 2 and goes ahead of print and scan.",
      },
      task: {
        type: "output",
        code: `record Job(int priority, int order, String name) {}

void main() {
    var jobs = new PriorityQueue<Job>(
        Comparator.comparingInt(Job::priority).thenComparingInt(Job::order));
    jobs.add(new Job(4, 1, "print"));
    jobs.add(new Job(2, 2, "email"));
    jobs.add(new Job(4, 3, "scan"));
    IO.println(jobs.poll().name());
    jobs.add(new Job(2, 4, "alarm"));
    while (!jobs.isEmpty()) {
        IO.println(jobs.poll().name());
    }
}`,
      },
    },
    {
      ...base,
      id: "java-heap-2-merge-cost",
      prompt: {
        id: `${helper.id} Menggabungkan dua file berbiaya jumlah ukurannya, dan hasilnya adalah file baru sebesar itu. Lengkapi mergeCost(sizes) yang mengembalikan total biaya minimum untuk menggabungkan semua file menjadi satu. Ukuran bernilai positif, dan total biayanya muat dalam int. Untuk nol atau satu file, biayanya 0. Jangan ubah sizes.`,
        en: `${helper.en} Merging two files costs the sum of their sizes, and the result is a new file of that size. Complete mergeCost(sizes), which returns the minimum total cost to merge all files into one. Sizes are positive, and the total cost fits in an int. With zero or one file, the cost is 0. Do not change sizes.`,
      },
      starter: `int mergeCost(int[] sizes) {
    return 0;
}`,
      solution: `int mergeCost(int[] sizes) {
    var files = new PriorityQueue<Integer>();
    for (int size : sizes) {
        files.add(size);
    }
    int total = 0;
    while (files.size() > 1) {
        int merged = files.poll() + files.poll();
        total += merged;
        files.add(merged);
    }
    return total;
}`,
      explanation: {
        id: "Selalu gabungkan dua file terkecil yang ada saat itu, termasuk file hasil gabungan. Mengurutkan sekali di awal lalu menggabungkan dari kiri salah, karena file hasil bisa lebih besar daripada file yang tersisa.",
        en: "Always merge the two smallest files that exist at that moment, merged files included. Sorting once and merging from the left is wrong, because a merged file can be larger than the files still waiting.",
      },
      task: {
        type: "code",
        tests: [
          { call: "mergeCost(new int[]{2, 3, 4, 5})", expected: "28" },
          { call: "mergeCost(new int[]{15, 25})", expected: "40" },
          { call: "mergeCost(new int[]{})", expected: "0", hidden: true },
          { call: "mergeCost(new int[]{9})", expected: "0", hidden: true },
          { call: "mergeCost(new int[]{6, 6, 6, 6})", expected: "48", hidden: true },
          { call: "mergeCost(new int[]{9, 1, 7, 2, 8})", expected: "57", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-heap-2-costs",
      prompt: {
        id: "Priority queue berisi n elemen. Bandingkan dua cara menyimpannya: ArrayList tanpa urutan (add di akhir, cari minimum dengan memeriksa semua) dan min-heap. Pilih biaya worst case mengambil dan membuang minimum.",
        en: "A priority queue holds n elements. Compare two ways to store it: an unordered ArrayList (add at the end, find the minimum by checking everything) and a min-heap. Pick the worst case cost of taking out the minimum.",
      },
      choices: [
        { prompt: { id: "ArrayList tanpa urutan", en: "Unordered ArrayList" }, options: options("O(1)", "O(log n)", "O(n)") },
        { prompt: { id: "Min-heap", en: "Min-heap" }, options: options("O(1)", "O(log n)", "O(n)") },
      ],
      explanation: {
        id: "List tanpa urutan harus memeriksa semua elemen untuk menemukan minimum, seperti Collections.min(items). Heap sudah tahu minimum ada di root, tetapi membuangnya butuh memperbaiki satu jalur setinggi log n. Melihat saja tanpa membuang baru O(1).",
        en: "An unordered list has to check every element to find the minimum, as Collections.min(items) does. A heap already has it at the root, but removing it means repairing one path of height log n. Only looking without removing is O(1).",
      },
      task: { type: "choice", answers: [2, 1] },
    },
  ],
};

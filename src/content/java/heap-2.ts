import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-heap-2-max-order",
      prompt: {
        id: `${helper.id} Comparator.reverseOrder() membalik urutannya. Tulis semua output program.`,
        en: `${helper.en} Comparator.reverseOrder() flips the order. Write everything the program prints.`,
      },
      ...varying(
        [50, 3],
        (int) => [int(41, 60), int(1, 5)],
        ([a, p]) => ({
          explanation: {
            id: `Ini max-heap. poll pertama memberi ${a + 2 * p}. Setelah itu ${a + 3 * p} masuk, sehingga poll kedua lebih besar daripada yang pertama. Heap hanya menjawab siapa yang terbesar di antara isi saat ini.`,
            en: `This is a max-heap. The first poll gives ${a + 2 * p}. Then ${a + 3 * p} arrives, so the second poll is larger than the first. A heap only answers who is the largest among what it holds now.`,
          },
          task: {
            type: "output",
            code: `void main() {
    var heap = new PriorityQueue<Integer>(Comparator.reverseOrder());
    heap.add(${a});
    heap.add(${a + 2 * p});
    heap.add(${a + p});
    IO.println(heap.poll());
    heap.add(${a + 3 * p});
    IO.println(heap.poll());
    IO.println(heap.peek());
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-heap-2-cancel",
      prompt: {
        id: `${helper.id} Mengeluarkan angka dari tengah heap sulit, jadi angka yang batal hanya dicatat di cancelled. Tulis semua output program.`,
        en: `${helper.en} Taking a number out of the middle of a heap is hard, so a cancelled number is only written down in cancelled. Write everything the program prints.`,
      },
      ...varying(
        [2, 3],
        (int) => [int(1, 9), int(1, 5)],
        ([a, g]) => ({
          explanation: {
            id: `cancelled hanya diperiksa di dalam loop, jadi pop pertama tetap mencetak ${a} walaupun sudah batal. Melihat root tidak membuang apa pun, jadi ${a + g} muncul lagi di loop. ${a + 2 * g} baru dibuang saat di-poll dan tidak dicetak.`,
            en: `cancelled is only checked inside the loop, so the first pop still prints ${a} although it is cancelled. Looking at the root removes nothing, so ${a + g} appears again in the loop. ${a + 2 * g} is only thrown away when the loop polls it, and it is not printed.`,
          },
          task: {
            type: "output",
            code: `void main() {
    var heap = new PriorityQueue<Integer>();
    for (int x : new int[]{${a + 2 * g}, ${a}, ${a + g}, ${a + 3 * g}}) {
        heap.add(x);
    }
    var cancelled = Set.of(${a}, ${a + 2 * g});
    IO.println(heap.poll());
    IO.println(heap.peek());
    while (!heap.isEmpty()) {
        int x = heap.poll();
        if (!cancelled.contains(x)) {
            IO.println(x);
        }
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-heap-2-closest-first",
      prompt: {
        id: `${helper.id} Comparator di sini membandingkan jarak ke target, lalu angkanya. Hasil negatif berarti x keluar lebih dulu. Tulis semua output program.`,
        en: `${helper.en} The Comparator here compares the distance to the target, then the number. A negative result means x leaves first. Write everything the program prints.`,
      },
      ...varying(
        [30, 4],
        (int) => [int(20, 60), int(1, 4)],
        ([t, g]) => ({
          explanation: {
            id: `Yang keluar lebih dulu adalah yang paling dekat ke ${t}, bukan yang terkecil. ${t - 2 * g} dan ${t + 2 * g} sama jauhnya, jadi aturan kedua x - y memilih ${t - 2 * g}, walaupun ${t + 2 * g} masuk lebih dulu.`,
            en: `The one closest to ${t} leaves first, not the smallest one. ${t - 2 * g} and ${t + 2 * g} are equally far, so the second rule x - y picks ${t - 2 * g}, although ${t + 2 * g} arrived earlier.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int target = ${t};
    var heap = new PriorityQueue<Integer>((x, y) -> {
        int dx = Math.abs(x - target);
        int dy = Math.abs(y - target);
        return dx != dy ? dx - dy : x - y;
    });
    for (int x : new int[]{${t + 3 * g}, ${t + 2 * g}, ${t - 2 * g}, ${t - g}}) {
        heap.add(x);
    }
    while (!heap.isEmpty()) {
        IO.println(heap.poll());
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-heap-2-smash",
      prompt: {
        id: `${helper.id} Program ini memakai max-heap dan berulang kali mengadu dua batu terberat, dan sisanya dikembalikan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `${helper.en} This program uses a max-heap, keeps smashing the two heaviest stones together and puts back what is left. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [3, 1, 1, 16],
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
              code: `void main() {
    var heap = new PriorityQueue<Integer>(Comparator.reverseOrder());
    for (int s : new int[]{${c}, ${big}, ${f}, ${big + d}}) {
        heap.add(s);
    }
    while (heap.size() > 1) {
        int y = heap.poll();
        int x = heap.poll();
        if (y > x) {
            heap.add(y - x);
        }
        int count = heap.size();
    }
    IO.println(heap.peek());
}`,
              checkpoints: [
                { line: 12, visit: 1, variables: ["y", "x", "count"] },
                { line: 12, visit: 2, variables: ["y", "x", "count"] },
                { line: 12, visit: 3, variables: ["y", "x", "count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-heap-2-double-smallest",
      prompt: {
        id: `${helper.id} Tiga kali, program mengambil angka terkecil dan memasukkannya lagi dengan nilai dua kali lipat. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `${helper.en} Three times, the program takes the smallest number and puts it back doubled. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [6, 5, 1],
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
              code: `void main() {
    var heap = new PriorityQueue<>(List.of(${c}, ${a}, ${b}));
    for (int i = 0; i < 3; i++) {
        int taken = heap.poll();
        heap.add(taken * 2);
        int smallest = heap.peek();
    }
}`,
              checkpoints: [
                { line: 6, visit: 1, variables: ["taken", "smallest"] },
                { line: 6, visit: 2, variables: ["taken", "smallest"] },
                { line: 6, visit: 3, variables: ["taken", "smallest"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-heap-2-tie-order",
      prompt: {
        id: "PriorityQueue tugas hanya membandingkan priority: Comparator.comparingInt(Job::priority). Ditambahkan berurutan: write (2), email (2), call (1). Lalu semua di-poll. Jawab dua pertanyaan ini.",
        en: "A PriorityQueue of jobs compares priority only: Comparator.comparingInt(Job::priority). Added in this order: write (2), email (2), call (1). Then everything is polled. Answer these two questions.",
      },
      choices: [
        {
          prompt: { id: "Apa yang dijamin tentang urutan keluarnya?", en: "What is guaranteed about the order they leave?" },
          options: [
            { id: "call, email, write karena urutan abjad", en: "call, email, write by alphabetical order" },
            { id: "call, write, email", en: "call, write, email" },
            {
              id: "call lebih dulu, urutan write dan email tidak dijamin",
              en: "call first, the order of write and email is not guaranteed",
            },
          ],
        },
        {
          prompt: {
            id: "Apa yang membuat tugas dengan priority sama keluar sesuai urutan datang?",
            en: "What makes jobs with equal priority leave in arrival order?",
          },
          options: [
            { id: "Menyimpan nomor urut dan menambahkan thenComparingInt untuknya", en: "Storing a sequence number and adding thenComparingInt for it" },
            { id: "Memanggil peek sebelum setiap poll", en: "Calling peek before every poll" },
            { id: "Membuat PriorityQueue dengan Comparator.reverseOrder()", en: "Creating the PriorityQueue with Comparator.reverseOrder()" },
          ],
        },
      ],
      explanation: {
        id: "Heap tidak mengingat siapa yang datang lebih dulu, dan nama tidak dibandingkan sama sekali. Urutan datang hanya terjaga kalau disimpan sebagai data dan ikut dibandingkan.",
        en: "A heap does not remember who came first, and names are not compared at all. Arrival order is only kept when it is stored as data and compared.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-heap-2-when",
      prompt: {
        id: "Heap tidak selalu pilihan terbaik. Jawab dua pertanyaan ini.",
        en: "A heap is not always the best choice. Answer these two questions.",
      },
      choices: [
        {
          prompt: { id: "Tugas mana yang paling cocok memakai heap?", en: "Which task fits a heap best?" },
          options: [
            { id: "Mencari nilai ujian milik satu siswa berdasarkan namanya", en: "Looking up one student's score by name" },
            { id: "Menyimpan riwayat halaman untuk tombol kembali", en: "Keeping the page history for a back button" },
            {
              id: "Berulang kali menangani tiket paling penting sementara tiket baru terus masuk",
              en: "Handling the most important ticket again and again while new tickets keep coming in",
            },
          ],
        },
        {
          prompt: {
            id: "n angka sudah lengkap dan tidak berubah. Kamu hanya perlu yang terkecil, satu kali. Mana yang paling murah?",
            en: "All n numbers are known and do not change. You need only the smallest, once. Which is cheapest?",
          },
          options: [
            { id: "Collections.min(list), yang memeriksa setiap angka sekali", en: "Collections.min(list), which checks every number once" },
            { id: "add satu per satu ke PriorityQueue, lalu peek", en: "add them one by one to a PriorityQueue, then peek" },
            { id: "Urutkan list, lalu ambil elemen pertama", en: "Sort the list, then take the first element" },
          ],
        },
      ],
      explanation: {
        id: "Heap berguna saat yang terdepan dibutuhkan berulang kali dan datanya terus berubah. Untuk satu minimum dari data tetap, Collections.min cukup dengan O(n). add satu per satu dan mengurutkan sama-sama O(n log n).",
        en: "A heap pays off when the front item is needed again and again while the data keeps changing. For one minimum of fixed data, Collections.min is enough at O(n). Adding one by one and sorting both cost O(n log n).",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-heap-2-fix-kth",
      prompt: {
        id: `${helper.id} kthStream(nums, k) harus mengembalikan, untuk setiap angka, angka terbesar ke-k di antara angka sejauh ini, atau -1 jika belum ada k angka. Angka tidak negatif, k minimal 1, dan duplikat dihitung terpisah. Temukan dan perbaiki bug-nya.`,
        en: `${helper.en} kthStream(nums, k) should return, for every number, the k-th largest among the numbers so far, or -1 while there are fewer than k. Numbers are not negative, k is at least 1, and duplicates count separately. Find and fix the bug.`,
      },
      starter: `List<Integer> kthStream(int[] nums, int k) {
    var top = new PriorityQueue<Integer>();
    var result = new ArrayList<Integer>();
    for (int x : nums) {
        if (top.size() == k) {
            top.poll();
        }
        top.add(x);
        result.add(top.size() == k ? top.peek() : -1);
    }
    return result;
}`,
      solution: `List<Integer> kthStream(int[] nums, int k) {
    var top = new PriorityQueue<Integer>();
    var result = new ArrayList<Integer>();
    for (int x : nums) {
        top.add(x);
        if (top.size() > k) {
            top.poll();
        }
        result.add(top.size() == k ? top.peek() : -1);
    }
    return result;
}`,
      explanation: {
        id: "Kode awal membuang root sebelum melihat angka baru, jadi kandidat bagus hilang walaupun angka barunya lebih kecil. add dulu, lalu poll jika ukurannya lebih dari k, sehingga yang terbuang selalu yang terkecil dari semua kandidat.",
        en: "The starting code drops the root before looking at the new number, so a good candidate is lost even when the new number is smaller. add first, then poll when the size is more than k, so the one thrown out is always the smallest of all candidates.",
      },
      task: {
        type: "code",
        tests: [
          { call: "kthStream(new int[]{5, 8, 2, 6}, 2)", expected: "List.of(-1, 5, 5, 6)" },
          { call: "kthStream(new int[]{4, 7, 7, 1}, 2)", expected: "List.of(-1, 4, 7, 7)" },
          { call: "kthStream(new int[]{}, 3)", expected: "List.of()", hidden: true },
          { call: "kthStream(new int[]{2, 6}, 5)", expected: "List.of(-1, -1)", hidden: true },
          { call: "kthStream(new int[]{6, 2, 9}, 1)", expected: "List.of(6, 6, 9)", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-heap-2-rooms",
      prompt: {
        id: `${helper.id} Setiap rapat ditulis {mulai, selesai} dengan mulai < selesai. Lengkapi minRooms(meetings) yang mengembalikan banyaknya ruang minimum agar tidak ada dua rapat berbarengan di satu ruang. Ruang bisa dipakai lagi tepat saat rapatnya selesai. Tanpa rapat, hasilnya 0. Jangan ubah meetings. Petunjuk: salin dengan meetings.clone(), urutkan salinannya menurut waktu mulai dengan Arrays.sort(salinan, (a, b) -> a[0] - b[0]), lalu simpan waktu selesai di heap.`,
        en: `${helper.en} Every meeting is written {start, end} with start < end. Complete minRooms(meetings), which returns the smallest number of rooms so that no two meetings overlap in one room. A room can be used again exactly when its meeting ends. With no meetings, the result is 0. Do not change meetings. Hint: copy with meetings.clone(), sort the copy by start time with Arrays.sort(copy, (a, b) -> a[0] - b[0]), then keep the end times in a heap.`,
      },
      starter: `int minRooms(int[][] meetings) {
    return 0;
}`,
      solution: `int minRooms(int[][] meetings) {
    int[][] byStart = meetings.clone();
    Arrays.sort(byStart, (a, b) -> a[0] - b[0]);
    var ends = new PriorityQueue<Integer>();
    for (int[] meeting : byStart) {
        if (!ends.isEmpty() && ends.peek() <= meeting[0]) {
            ends.poll();
        }
        ends.add(meeting[1]);
    }
    return ends.size();
}`,
      explanation: {
        id: "Ruang yang paling cepat kosong ada di peek(). Jika sudah kosong saat rapat mulai, pakai lagi: poll lalu add waktu selesai baru. Jika belum, tidak ada ruang lain yang kosong, jadi tambah ruang. Ukuran heap adalah jumlah ruang.",
        en: "The room that becomes free first is at peek(). If it is free when the meeting starts, reuse it: poll, then add the new end time. If not, no other room is free either, so add a room. The heap size is the number of rooms.",
      },
      task: {
        type: "code",
        tests: [
          { call: "minRooms(new int[][]{{0, 40}, {5, 15}, {20, 30}})", expected: "2" },
          { call: "minRooms(new int[][]{{2, 5}, {5, 8}})", expected: "1" },
          { call: "minRooms(new int[][]{})", expected: "0", hidden: true },
          { call: "minRooms(new int[][]{{2, 9}, {3, 8}, {4, 7}})", expected: "3", hidden: true },
          { call: "minRooms(new int[][]{{10, 12}, {1, 3}, {2, 4}})", expected: "2", hidden: true },
          { call: "minRooms(new int[][]{{1, 10}, {2, 3}, {4, 5}, {6, 7}})", expected: "2", hidden: true },
          { call: "minRooms(new int[][]{{6, 10}, {3, 7}, {2, 5}, {8, 9}})", expected: "2", hidden: true },
        ],
      },
    },
  ],
};

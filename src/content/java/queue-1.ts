import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "queue-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

const helper = `String check(int[] work) {
    List<Integer> order = finishOrder(work);
    return order + " " + Arrays.toString(work);
}
`;

export const queue1: LevelContent = {
  lesson: {
    level: "queue-1",
    sections: [
      {
        title: { id: "Antrean di kasir", en: "A line at the counter" },
        body: {
          id: "Bayangkan antrean di kasir. Orang baru berdiri di belakang, dan yang dilayani adalah yang paling depan. Siapa datang lebih dulu, dilayani lebih dulu.\n\nItulah queue, dengan aturan first in, first out atau FIFO. Menambah di belakang disebut enqueue. Mengambil dari depan disebut dequeue. Bedakan dengan stack, yang mengambil elemen paling baru.",
          en: "Picture a line at a shop counter. A new person stands at the back, and the one at the front is served. Whoever came first is served first.\n\nThat is a queue, with the rule first in, first out, or FIFO. Adding at the back is called enqueue. Taking from the front is called dequeue. Compare it with a stack, which takes the newest element.",
        },
      },
      {
        title: { id: "Queue dengan ArrayDeque", en: "A queue with ArrayDeque" },
        body: {
          id: "Di Java, pakai `ArrayDeque`, sebuah deretan yang bisa diubah dari kedua ujungnya. `offer` menambah di belakang (enqueue) dan `poll` mengambil dari depan (dequeue). Keduanya biasanya O(1). Pada queue kosong, `poll` mengembalikan `null`.\n\n`ArrayList` juga bisa, dengan `remove(0)`. Tetapi setelah index 0 pergi, semua elemen lain harus turun satu index, sehingga biayanya O(n) per dequeue. Mengosongkan n elemen dengan cara itu memakai sekitar n²/2 pergeseran.\n\nDi program ini, baris 5 mencetak `A`, baris 6 mencetak `[B]`, baris 7 mencetak `B`, dan baris 8 mencetak `null`.",
          en: "In Java, use an `ArrayDeque`, a row that can be changed at both ends. `offer` adds at the back (enqueue) and `poll` takes from the front (dequeue). Both are usually O(1). On an empty queue, `poll` returns `null`.\n\nAn `ArrayList` also works, with `remove(0)`. But once index 0 is gone, every other element has to move down one index, so it costs O(n) per dequeue. Emptying n elements that way takes about n²/2 moves.\n\nIn this program, line 5 prints `A`, line 6 prints `[B]`, line 7 prints `B`, and line 8 prints `null`.",
        },
        code: `void main() {
    Deque<String> queue = new ArrayDeque<>();
    queue.offer("A");
    queue.offer("B");
    IO.println(queue.poll());
    IO.println(queue);
    IO.println(queue.poll());
    IO.println(queue.poll());
}`,
      },
      {
        title: { id: "Index head", en: "A head index" },
        body: {
          id: "Cara lain dengan list: daripada menggeser elemen, geser penunjuknya. Variabel `head` menyimpan index elemen terdepan. Dequeue berarti membaca `queue.get(head)` lalu `head++`. Biayanya O(1).\n\nQueue kosong saat `head` sama dengan `queue.size()`. Elemen lama tetap ada di list. Untuk program yang pendek, ini tidak masalah. `List.of` membuat list yang isinya tidak bisa diubah, yang cukup di sini.\n\nDi program ini, baris 6 mencetak `7` lalu `9`, dan baris 9 mencetak `2 2`.\n\nKesalahan yang sering terjadi adalah menulis `while (!queue.isEmpty())` sebagai kondisi. Dengan index head, list tidak pernah mengecil, jadi loop akhirnya membaca di luar list. Banyaknya elemen yang masih menunggu adalah `queue.size() - head`.",
          en: "Another way with a list: instead of moving the elements, move the pointer. The variable `head` keeps the index of the front element. Dequeue means reading `queue.get(head)` and then `head++`. It costs O(1).\n\nThe queue is empty when `head` equals `queue.size()`. Old elements stay in the list. For a short program that is fine. `List.of` makes a list whose contents cannot be changed, which is enough here.\n\nIn this program, line 6 prints `7` and then `9`, and line 9 prints `2 2`.\n\nA common mistake is writing `while (!queue.isEmpty())` as the condition. With a head index the list never gets shorter, so the loop ends up reading past the list. The number of elements still waiting is `queue.size() - head`.",
        },
        code: `void main() {
    List<Integer> queue = List.of(7, 9);
    int head = 0;
    while (head < queue.size()) {
        int item = queue.get(head);
        IO.println(item);
        head++;
    }
    IO.println(head + " " + queue.size());
}`,
      },
      {
        title: { id: "Menambah saat diproses", en: "Adding while processing" },
        body: {
          id: "Saat memproses queue, kamu boleh menambah pekerjaan baru. Pekerjaan itu masuk di belakang dan menunggu gilirannya.\n\nTrace program ini. Queue berisi `A` dan `B`. `A` diproses dan menambah `C`, jadi urutan tunggunya `B`, `C`. Lalu `B` diproses, baru `C`. Outputnya `A`, `B`, `C`.\n\nPastikan penambahan punya batas. Jika setiap item selalu menambah item baru, loop tidak pernah selesai.",
          en: "While you process a queue, you may add new work. That work joins at the back and waits for its turn.\n\nTrace this program. The queue holds `A` and `B`. `A` is processed and adds `C`, so the waiting order is `B`, `C`. Then `B` is processed, and only then `C`. The output is `A`, `B`, `C`.\n\nMake sure the adding has a limit. If every item always adds a new one, the loop never ends.",
        },
        code: `void main() {
    Deque<String> queue = new ArrayDeque<>(List.of("A", "B"));
    while (!queue.isEmpty()) {
        String task = queue.poll();
        IO.println(task);
        if (task.equals("A")) queue.offer("C");
    }
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Pakai queue saat urutan kedatangan harus dijaga. Saat trace, tulis antrean dari depan ke belakang, coret dari depan, dan tambahkan di belakang.\n\nContoh pemakaiannya adalah antrean cetak di printer, atau pesanan di dapur yang dikerjakan sesuai urutan masuk. Kesalahan yang sering terjadi adalah memakai `push` dan `pop`, yang bekerja sebagai stack, sehingga pesanan terbaru malah dikerjakan dulu.",
          en: "Use a queue when the order of arrival must be kept. When you trace, write the line from front to back, cross off at the front and add at the back.\n\nExamples are the job list of a printer, or orders in a kitchen that are cooked in the order they arrive. A common mistake is using `push` and `pop`, which work as a stack, so the newest order gets handled first.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-queue-1-enqueue-dequeue",
      prompt: predict,
      explanation: {
        id: "`offer` menambah di belakang dan `poll` mengambil dari depan. Jadi Dewi keluar dulu, lalu Eko. Fajar masih menunggu, sehingga `size()` bernilai 1.",
        en: "`offer` adds at the back and `poll` takes from the front. So Dewi leaves first and then Eko. Fajar is still waiting, so `size()` is 1.",
      },
      task: {
        type: "output",
        code: `void main() {
    Deque<String> queue = new ArrayDeque<>();
    queue.offer("Dewi");
    queue.offer("Eko");
    IO.println(queue.poll());
    queue.offer("Fajar");
    IO.println(queue.poll());
    IO.println(queue.size());
}`,
      },
    },
    {
      ...base,
      id: "java-queue-1-add-while-emptying",
      prompt: { id: "Urutan angka yang dicetak program ini?", en: "In which order does this program print the numbers?" },
      code: `void main() {
    Deque<Integer> queue = new ArrayDeque<>(List.of(2, 3, 4));
    while (!queue.isEmpty()) {
        int x = queue.poll();
        IO.println(x);
        if (x < 4) queue.offer(x * 10);
    }
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "2, 20, 3, 30, 4", en: "2, 20, 3, 30, 4" },
            { id: "2, 3, 4", en: "2, 3, 4" },
            { id: "4, 3, 30, 2, 20", en: "4, 3, 30, 2, 20" },
            { id: "2, 3, 4, 20, 30", en: "2, 3, 4, 20, 30" },
          ],
        },
      ],
      explanation: {
        id: "Elemen baru masuk di belakang, di belakang semua yang sudah menunggu. Kondisi `!queue.isEmpty()` diperiksa lagi setiap putaran, jadi 20 dan 30 ikut diproses setelah 4.",
        en: "A new element joins at the back, behind everything already waiting. The condition `!queue.isEmpty()` is checked again on every turn, so 20 and 30 are processed after 4.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-queue-1-trace-head",
      prompt: {
        id: "Queue ini memakai index `head`, bukan menghapus elemen. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This queue uses a `head` index instead of removing elements. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "`head` maju, tetapi elemen lama tetap ada di list. Saat job 9 diproses, 4 ditambahkan di belakang, sehingga loop berjalan sekali lagi. `total` menjadi 6, 15, lalu 19.",
        en: "`head` moves forward, but old elements stay in the list. While job 9 is processed, 4 is added at the back, so the loop runs once more. `total` becomes 6, 15 and then 19.",
      },
      task: {
        type: "trace",
        code: `void main() {
    List<Integer> queue = new ArrayList<>(List.of(6, 9));
    int head = 0;
    int total = 0;
    while (head < queue.size()) {
        int job = queue.get(head);
        head++;
        total += job;
        if (job > 7) queue.add(job - 5);
    }
    IO.println(total);
}`,
        checkpoints: [
          { line: 8, visit: 2, variables: ["head", "total", "queue"] },
          { line: 8, visit: 3, variables: ["head", "total", "queue"] },
        ],
      },
    },
    {
      ...base,
      id: "java-queue-1-round-robin",
      prompt: {
        id: "Tugas ke-i butuh `work[i]` giliran (minimal 1). Semua tugas antre sesuai index. Tugas terdepan memakai satu giliran; jika belum selesai, ia kembali ke belakang antrean. Lengkapi `finishOrder(work)` agar mengembalikan index tugas sesuai urutan selesainya. Jangan mengubah array `work`. `check` hanya untuk tes.",
        en: "Task i needs `work[i]` turns (at least 1). All tasks queue up in index order. The task at the front uses one turn, and if it is not done it goes to the back of the queue. Complete `finishOrder(work)` so it returns the task indexes in the order they finish. Do not change the array `work`. `check` is only for the tests.",
      },
      starter: `${helper}
List<Integer> finishOrder(int[] work) {
    return new ArrayList<>();
}`,
      solution: `${helper}
List<Integer> finishOrder(int[] work) {
    int[] left = work.clone();
    Deque<Integer> queue = new ArrayDeque<>();
    for (int i = 0; i < work.length; i++) {
        queue.offer(i);
    }
    List<Integer> done = new ArrayList<>();
    while (!queue.isEmpty()) {
        int i = queue.poll();
        left[i]--;
        if (left[i] == 0) {
            done.add(i);
        } else {
            queue.offer(i);
        }
    }
    return done;
}`,
      explanation: {
        id: "Masukkan index ke queue, lalu proses dari depan sambil mengurangi sisa gilirannya pada salinan. Tugas yang belum selesai di-enqueue lagi. Menulis `int[] left = work` tidak membuat salinan, sehingga array milik pemanggil ikut berubah.",
        en: "Put the indexes in a queue, then process from the front and lower the remaining turns on a copy. Unfinished tasks are enqueued again. Writing `int[] left = work` makes no copy, so the caller's array would change too.",
      },
      task: {
        type: "code",
        tests: [
          { call: "finishOrder(new int[]{3, 1, 2})", expected: "List.of(1, 2, 0)" },
          { call: "finishOrder(new int[]{1, 1, 1})", expected: "List.of(0, 1, 2)" },
          { call: "finishOrder(new int[]{})", expected: "List.of()", hidden: true },
          { call: "finishOrder(new int[]{4})", expected: "List.of(0)", hidden: true },
          { call: "check(new int[]{2, 1})", expected: `"[1, 0] [2, 1]"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-queue-1-pop-front-cost",
      prompt: {
        id: "`work(n)` menulis sendiri apa yang dilakukan `remove(0)` pada `ArrayList`: setiap dequeue menggeser elemen yang tersisa. Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "`work(n)` spells out what `remove(0)` does on an `ArrayList`: each dequeue moves the remaining elements. Count only the `IO.println()` calls when `work(n)` is called once. How many are there for n = 6, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Dequeue pertama menggeser n - 1 elemen, berikutnya n - 2, sampai 0. Jumlahnya n(n - 1) / 2, yaitu 15 untuk n = 6, dan tumbuh kuadratik. Itu sebabnya mengosongkan queue dengan cara ini mahal.",
        en: "The first dequeue moves n - 1 elements, the next n - 2, down to 0. The sum is n(n - 1) / 2, which is 15 for n = 6, and it grows quadratically. That is why emptying a queue this way is costly.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    List<Integer> queue = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        queue.add(i);
    }
    while (!queue.isEmpty()) {
        for (int i = 1; i < queue.size(); i++) {
            IO.println("move");
            queue.set(i - 1, queue.get(i));
        }
        queue.remove(queue.size() - 1);
    }
}`,
        call: "work(n)",
        n: 6,
        formula: "n*(n-1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-queue-1-grow-with-head",
      prompt: predict,
      explanation: {
        id: "Item yang pendek ditambah tanda tanya lalu antre lagi di belakang, sehingga x dan y selalu bergantian. Karena tidak ada yang dihapus, `size()` tetap menghitung semua enam item yang pernah masuk.",
        en: "A short item gets a question mark and queues again at the back, so x and y keep taking turns. Because nothing is removed, `size()` still counts all six items that ever entered.",
      },
      task: {
        type: "output",
        code: `void main() {
    List<String> queue = new ArrayList<>(List.of("x", "y"));
    int head = 0;
    while (head < queue.size()) {
        String item = queue.get(head);
        head++;
        IO.println(item);
        if (item.length() < 3) queue.add(item + "?");
    }
    IO.println(head + " " + queue.size());
}`,
      },
    },
    {
      ...base,
      id: "java-queue-1-queue-vs-stack",
      prompt: predict,
      ...varying(
        [1, 6, 7, 12],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `\`poll\` mengambil dari depan queue, \`pop\` mengambil yang paling baru di stack. Baris output pertama adalah ${a} dan ${c}. Setelah ${d} masuk ke keduanya, queue memberi yang tertua berikutnya, ${b}, sedangkan stack memberi yang terbaru, ${d}.`,
            en: `\`poll\` takes from the front of the queue, \`pop\` takes the newest one of the stack. The first output line is ${a} and ${c}. After ${d} goes into both, the queue gives the next oldest, ${b}, while the stack gives the newest, ${d}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    Deque<Integer> queue = new ArrayDeque<>();
    Deque<Integer> stack = new ArrayDeque<>();
    for (int x : new int[]{${a}, ${b}, ${c}}) {
        queue.offer(x);
        stack.push(x);
    }
    IO.println(queue.poll() + " " + stack.pop());
    queue.offer(${d});
    stack.push(${d});
    IO.println(queue.poll() + " " + stack.pop());
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-queue-1-serve-events",
      prompt: {
        id: "0 berarti layani satu orang, angka lain berarti orang dengan nomor itu datang. Tulis semua output program, satu baris per IO.println().",
        en: "0 means serve one person, any other number means the person with that number arrives. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [1, 6, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `${a} datang lalu dilayani. Permintaan layani berikutnya menemukan queue kosong, jadi tercetak idle, dan permintaan itu tidak disimpan. ${b} dan ${c} datang, lalu ${b} dilayani karena datang lebih dulu. Satu orang masih menunggu.`,
            en: `${a} arrives and is served. The next serve request finds the queue empty, so idle is printed and that request is not kept. ${b} and ${c} arrive, then ${b} is served because it came first. One person is still waiting.`,
          },
          task: {
            type: "output",
            code: `void main() {
    Deque<Integer> queue = new ArrayDeque<>();
    for (int event : new int[]{${a}, 0, 0, ${b}, ${c}, 0}) {
        if (event != 0) {
            queue.offer(event);
        } else if (!queue.isEmpty()) {
            IO.println("serve " + queue.poll());
        } else {
            IO.println("idle");
        }
    }
    IO.println("waiting " + queue.size());
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-queue-1-rounds",
      prompt: predict,
      ...varying(
        [3, 2, 4],
        (int) => [int(3, 5), int(1, 2), int(2, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`size\` dibaca sebelum loop dalam, jadi satu putaran hanya memproses item yang sudah antre saat putaran dimulai. Item yang ditambahkan menunggu putaran berikutnya. Item bernilai x ikut dalam x putaran, sehingga ada ${Math.max(a, b, c)} putaran.`,
            en: `\`size\` is read before the inner loop, so one round handles only the items already waiting when it starts. Added items wait for the next round. An item with value x takes part in x rounds, so there are ${Math.max(a, b, c)} rounds.`,
          },
          task: {
            type: "output",
            code: `void main() {
    Deque<Integer> queue = new ArrayDeque<>(List.of(${a}, ${b}, ${c}));
    int round = 0;
    while (!queue.isEmpty()) {
        round++;
        int size = queue.size();
        for (int i = 0; i < size; i++) {
            int x = queue.poll();
            if (x > 1) queue.offer(x - 1);
        }
        IO.println(round + " " + size);
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-queue-1-trace-merge",
      prompt: {
        id: "Dua queue yang terurut digabung dengan selalu mengambil elemen depan yang lebih kecil. `i` dan `j` adalah index head. Isi nilainya setelah baris yang diminta selesai dijalankan.",
        en: "Two sorted queues are merged by always taking the smaller front element. `i` and `j` are head indexes. Fill them in right after the given line has run.",
      },
      ...varying(
        [3, 5, 9, 10],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Setiap putaran hanya satu head yang maju. Urutan yang diambil ${a} (kiri), ${b} (kanan), lalu ${c} (kiri). Queue kiri habis sehingga loop berhenti, dan ${d} belum dipindahkan ke \`out\`.`,
            en: `Only one head moves on each turn. The values are taken in the order ${a} (left), ${b} (right), then ${c} (left). The left queue is empty, so the loop stops and ${d} has not been moved to \`out\`.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    List<Integer> left = List.of(${a}, ${c});
    List<Integer> right = List.of(${b}, ${d});
    List<Integer> out = new ArrayList<>();
    int i = 0;
    int j = 0;
    while (i < left.size() && j < right.size()) {
        if (left.get(i) < right.get(j)) {
            out.add(left.get(i));
            i++;
        } else {
            out.add(right.get(j));
            j++;
        }
        int last = out.get(out.size() - 1);
    }
    IO.println(out);
}`,
            checkpoints: [
              { line: 15, visit: 1, variables: ["i", "j", "last"] },
              { line: 15, visit: 2, variables: ["i", "j", "last"] },
              { line: 15, visit: 3, variables: ["i", "j", "last"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-queue-1-trace-pass-turn",
      prompt: {
        id: "Giliran dioper dua kali (yang depan pindah ke belakang), lalu yang berada di depan keluar. Isi nilai variabel setelah baris yang diminta selesai dijalankan. Tulis queue dari depan ke belakang, seperti `[1, 2, 3]`.",
        en: "The turn is passed twice (the front one moves to the back), then whoever is in front leaves. Fill in the variables right after the given line has run. Write the queue from front to back, like `[1, 2, 3]`.",
      },
      ...varying(
        [3, 6, 9, 12],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Dua kali oper membuat urutan menjadi ${c}, ${d}, ${a}, ${b}, lalu ${c} keluar. Putaran kedua mulai dari ${d}, bukan dari ${a}: urutannya ${b}, ${d}, ${a}, dan ${b} keluar. Putaran ketiga mengeluarkan ${d}.`,
            en: `Passing twice gives the order ${c}, ${d}, ${a}, ${b}, then ${c} leaves. The second round starts from ${d}, not from ${a}: the order becomes ${b}, ${d}, ${a}, and ${b} leaves. The third round removes ${d}.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    Deque<Integer> queue = new ArrayDeque<>(List.of(${a}, ${b}, ${c}, ${d}));
    while (queue.size() > 1) {
        for (int i = 0; i < 2; i++) {
            queue.offer(queue.poll());
        }
        int out = queue.poll();
        IO.println("out " + out);
    }
}`,
            checkpoints: [
              { line: 8, visit: 1, variables: ["out", "queue"] },
              { line: 8, visit: 2, variables: ["out", "queue"] },
              { line: 8, visit: 3, variables: ["out", "queue"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-queue-1-head-counts",
      prompt: {
        id: "Queue ini memakai index `head`. Tentukan tiga nilai setelah program selesai.",
        en: "This queue uses a `head` index. Work out three values after the program ends.",
      },
      code: `void main() {
    List<Integer> queue = new ArrayList<>(List.of(2, 4));
    int head = 0;
    head++;
    queue.add(8);
    head++;
    queue.add(16);
}`,
      choices: [
        {
          prompt: { id: "`queue.get(head)`", en: "`queue.get(head)`" },
          options: [
            { id: "2", en: "2" },
            { id: "4", en: "4" },
            { id: "8", en: "8" },
            { id: "16", en: "16" },
          ],
        },
        {
          prompt: { id: "`queue.size()`", en: "`queue.size()`" },
          options: [
            { id: "4", en: "4" },
            { id: "3", en: "3" },
            { id: "2", en: "2" },
          ],
        },
        {
          prompt: { id: "Banyaknya elemen yang masih menunggu", en: "Number of elements still waiting" },
          options: [
            { id: "4", en: "4" },
            { id: "3", en: "3" },
            { id: "2", en: "2" },
          ],
        },
      ],
      explanation: {
        id: "Dua kali `head++` melewati 2 dan 4, jadi elemen depan adalah 8. List tidak pernah dipotong, sehingga `size()` bernilai 4. Yang menunggu adalah `queue.size() - head`, yaitu 2.",
        en: "Two `head++` steps pass 2 and 4, so the front element is 8. The list is never cut, so `size()` is 4. The number waiting is `queue.size() - head`, which is 2.",
      },
      task: { type: "choice", answers: [2, 0, 2] },
    },
    {
      ...base,
      id: "java-queue-1-two-stacks",
      prompt: {
        id: "Program ini membuat queue dari dua stack. Apa yang dicetak?",
        en: "This program builds a queue from two stacks. What does it print?",
      },
      code: `int take(Deque<Integer> inbox, Deque<Integer> outbox) {
    if (outbox.isEmpty()) {
        while (!inbox.isEmpty()) {
            outbox.push(inbox.pop());
        }
    }
    return outbox.pop();
}

void main() {
    Deque<Integer> inbox = new ArrayDeque<>();
    Deque<Integer> outbox = new ArrayDeque<>();
    inbox.push(1);
    inbox.push(2);
    IO.println(take(inbox, outbox));
    inbox.push(3);
    IO.println(take(inbox, outbox));
}`,
      choices: [
        {
          prompt: { id: "Output, satu nilai per baris", en: "Output, one value per line" },
          options: [
            { id: "2, 1", en: "2, 1" },
            { id: "1, 3", en: "1, 3" },
            { id: "1, 2", en: "1, 2" },
            { id: "2, 3", en: "2, 3" },
          ],
        },
      ],
      explanation: {
        id: "Memindahkan `inbox` ke `outbox` membalik urutan, sehingga 1 ada di puncak. 3 masuk ke `inbox` dan harus menunggu, karena `outbox` masih berisi 2. Jadi urutannya 1, lalu 2: tetap first in, first out.",
        en: "Moving `inbox` into `outbox` reverses the order, so 1 is on top. 3 goes into `inbox` and has to wait, because `outbox` still holds 2. So the order is 1 and then 2: still first in, first out.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-queue-1-recent-counts",
      prompt: {
        id: "`times` berisi waktu permintaan yang terurut naik (boleh sama). Lengkapi `recentCounts(times, window)`: untuk setiap waktu `t`, hitung berapa permintaan sampai saat itu (termasuk dirinya) yang waktunya minimal `t - window`. Kembalikan semua hitungan sebagai list. `window` minimal 0, dan `times` boleh kosong. `peek` melihat elemen depan queue.",
        en: "`times` holds request times in ascending order (repeats allowed). Complete `recentCounts(times, window)`: for every time `t`, count the requests so far (including itself) whose time is at least `t - window`. Return all counts as a list. `window` is at least 0, and `times` may be empty. `peek` looks at the front of the queue.",
      },
      starter: `List<Integer> recentCounts(int[] times, int window) {
    return new ArrayList<>();
}`,
      solution: `List<Integer> recentCounts(int[] times, int window) {
    Deque<Integer> queue = new ArrayDeque<>();
    List<Integer> counts = new ArrayList<>();
    for (int t : times) {
        queue.offer(t);
        while (queue.peek() < t - window) {
            queue.poll();
        }
        counts.add(queue.size());
    }
    return counts;
}`,
      explanation: {
        id: "Waktu yang datang lebih dulu juga kedaluwarsa lebih dulu, jadi cukup buang dari depan queue selama terlalu lama. `size()` yang tersisa adalah jawabannya. Waktu tepat `t - window` masih dihitung.",
        en: "Times that arrive first also expire first, so it is enough to drop from the front while they are too old. The remaining `size()` is the answer. A time of exactly `t - window` still counts.",
      },
      task: {
        type: "code",
        tests: [
          { call: "recentCounts(new int[]{1, 2, 5, 6}, 3)", expected: "List.of(1, 2, 2, 2)" },
          { call: "recentCounts(new int[]{10, 20, 30}, 5)", expected: "List.of(1, 1, 1)" },
          { call: "recentCounts(new int[]{}, 3)", expected: "List.of()", hidden: true },
          { call: "recentCounts(new int[]{4, 4, 4}, 0)", expected: "List.of(1, 2, 3)", hidden: true },
          { call: "recentCounts(new int[]{1, 4}, 3)", expected: "List.of(1, 2)", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-queue-1-halving-bug",
      prompt: {
        id: "`processOrder(jobs)` memproses angka positif sebagai queue. Setiap angka yang diproses dicatat. Jika lebih dari 1, setengahnya (dibulatkan ke bawah) antre lagi di belakang. Method mengembalikan catatan itu, dan `jobs` kosong menghasilkan list kosong. Kode ini salah. Temukan dan perbaiki.",
        en: "`processOrder(jobs)` handles positive numbers as a queue. Every number handled is recorded. If it is greater than 1, half of it (rounded down) queues again at the back. The method returns that record, and empty `jobs` give an empty list. This code is wrong. Find the bug and fix it.",
      },
      starter: `List<Integer> processOrder(int[] jobs) {
    Deque<Integer> queue = new ArrayDeque<>();
    for (int job : jobs) {
        queue.offer(job);
    }
    List<Integer> done = new ArrayList<>();
    for (int i = 0; i < queue.size(); i++) {
        int job = queue.poll();
        done.add(job);
        if (job > 1) queue.offer(job / 2);
    }
    return done;
}`,
      solution: `List<Integer> processOrder(int[] jobs) {
    Deque<Integer> queue = new ArrayDeque<>();
    for (int job : jobs) {
        queue.offer(job);
    }
    List<Integer> done = new ArrayList<>();
    while (!queue.isEmpty()) {
        int job = queue.poll();
        done.add(job);
        if (job > 1) queue.offer(job / 2);
    }
    return done;
}`,
      explanation: {
        id: "`i` naik sementara `poll` memendekkan queue, jadi loop berhenti saat masih ada yang menunggu. Untuk mengosongkan queue, pakai kondisi `!queue.isEmpty()`.",
        en: "`i` goes up while `poll` makes the queue shorter, so the loop stops while items are still waiting. To empty a queue, use the condition `!queue.isEmpty()`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "processOrder(new int[]{4, 1})", expected: "List.of(4, 1, 2, 1)" },
          { call: "processOrder(new int[]{1, 1, 1})", expected: "List.of(1, 1, 1)" },
          { call: "processOrder(new int[]{})", expected: "List.of()", hidden: true },
          { call: "processOrder(new int[]{5})", expected: "List.of(5, 2, 1)", hidden: true },
          { call: "processOrder(new int[]{2, 3})", expected: "List.of(2, 3, 1, 1)", hidden: true },
        ],
      },
    },
  ],
};

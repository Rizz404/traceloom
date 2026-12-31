import type { LevelContent } from "../types";

const base = { version: 1, level: "queue-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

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
        title: { id: "Queue dengan deque", en: "A queue with deque" },
        body: {
          id: "Di Python, pakai `deque` dari modul `collections`. `append` untuk enqueue dan `popleft` untuk dequeue. Keduanya O(1). Pada queue kosong, `popleft` menimbulkan `IndexError`.\n\nList biasa juga bisa, dengan `pop(0)`. Tetapi setelah index 0 pergi, semua elemen lain harus turun satu index, sehingga biayanya O(n) per dequeue. Mengosongkan n elemen dengan `pop(0)` memakai sekitar n²/2 pergeseran.\n\nDi program ini, baris 5 mencetak `A`, baris 6 mencetak `['B']`, baris 7 mencetak `B`, dan baris 8 mencetak `0`.",
          en: "In Python, use `deque` from the `collections` module. `append` enqueues and `popleft` dequeues. Both are O(1). On an empty queue, `popleft` raises `IndexError`.\n\nA plain list also works, with `pop(0)`. But once index 0 is gone, every other element has to move down one index, so it costs O(n) per dequeue. Emptying n elements with `pop(0)` takes about n²/2 moves.\n\nIn this program, line 5 prints `A`, line 6 prints `['B']`, line 7 prints `B`, and line 8 prints `0`.",
        },
        code: `from collections import deque
queue = deque()
queue.append("A")
queue.append("B")
print(queue.popleft())
print(list(queue))
print(queue.popleft())
print(len(queue))`,
      },
      {
        title: { id: "Index head", en: "A head index" },
        body: {
          id: "Cara lain dengan list: daripada menggeser elemen, geser penunjuknya. Variabel `head` menyimpan index elemen terdepan. Dequeue berarti membaca `queue[head]` lalu `head += 1`. Biayanya O(1).\n\nQueue kosong saat `head` sama dengan `len(queue)`. Elemen lama tetap ada di list. Untuk program yang pendek, ini tidak masalah.\n\nDi program ini, baris 6 mencetak `7` lalu `9`, dan baris 7 mencetak `2 2`.\n\nKesalahan yang sering terjadi adalah menulis `while queue:` sebagai kondisi. Dengan index head, list tidak pernah mengecil, jadi loop akhirnya membaca di luar list. Banyaknya elemen yang masih menunggu adalah `len(queue) - head`.",
          en: "Another way with a list: instead of moving the elements, move the pointer. The variable `head` keeps the index of the front element. Dequeue means reading `queue[head]` and then `head += 1`. It costs O(1).\n\nThe queue is empty when `head` equals `len(queue)`. Old elements stay in the list. For a short program that is fine.\n\nIn this program, line 6 prints `7` and then `9`, and line 7 prints `2 2`.\n\nA common mistake is writing `while queue:` as the condition. With a head index the list never gets shorter, so the loop ends up reading past the list. The number of elements still waiting is `len(queue) - head`.",
        },
        code: `queue = [7, 9]
head = 0
while head < len(queue):
    item = queue[head]
    head += 1
    print(item)
print(head, len(queue))`,
      },
      {
        title: { id: "Menambah saat diproses", en: "Adding while processing" },
        body: {
          id: "Saat memproses queue, kamu boleh menambah pekerjaan baru. Pekerjaan itu masuk di belakang dan menunggu gilirannya.\n\nTrace program ini. Queue berisi `A` dan `B`. `A` diproses dan menambah `C`, jadi urutan tunggunya `B`, `C`. Lalu `B` diproses, baru `C`. Outputnya `A`, `B`, `C`.\n\nPastikan penambahan punya batas. Jika setiap item selalu menambah item baru, loop tidak pernah selesai.",
          en: "While you process a queue, you may add new work. That work joins at the back and waits for its turn.\n\nTrace this program. The queue holds `A` and `B`. `A` is processed and adds `C`, so the waiting order is `B`, `C`. Then `B` is processed, and only then `C`. The output is `A`, `B`, `C`.\n\nMake sure the adding has a limit. If every item always adds a new one, the loop never ends.",
        },
        code: `from collections import deque
queue = deque(["A", "B"])
while queue:
    task = queue.popleft()
    print(task)
    if task == "A":
        queue.append("C")`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Pakai queue saat urutan kedatangan harus dijaga. Saat trace, tulis antrean dari depan ke belakang, coret dari depan, dan tambahkan di belakang.\n\nContoh pemakaiannya adalah antrean cetak di printer, atau pesanan di dapur yang dikerjakan sesuai urutan masuk. Kesalahan yang sering terjadi adalah memakai `pop`, sehingga pesanan terbaru malah dikerjakan dulu.",
          en: "Use a queue when the order of arrival must be kept. When you trace, write the line from front to back, cross off at the front and add at the back.\n\nExamples are the job list of a printer, or orders in a kitchen that are cooked in the order they arrive. A common mistake is using `pop`, so the newest order gets handled first.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-queue-1-enqueue-dequeue",
      prompt: predict,
      explanation: {
        id: "`append` menambah di belakang dan `popleft` mengambil dari depan. Jadi Dewi keluar dulu, lalu Eko. Fajar masih menunggu, sehingga panjangnya 1.",
        en: "`append` adds at the back and `popleft` takes from the front. So Dewi leaves first and then Eko. Fajar is still waiting, so the length is 1.",
      },
      task: {
        type: "output",
        code: `from collections import deque
queue = deque()
queue.append("Dewi")
queue.append("Eko")
print(queue.popleft())
queue.append("Fajar")
print(queue.popleft())
print(len(queue))`,
      },
    },
    {
      ...base,
      id: "python-queue-1-add-while-emptying",
      prompt: { id: "Urutan angka yang dicetak program ini?", en: "In which order does this program print the numbers?" },
      code: `from collections import deque
queue = deque([2, 3, 4])
while queue:
    x = queue.popleft()
    print(x)
    if x < 4:
        queue.append(x * 10)`,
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
        id: "Elemen baru masuk di belakang, di belakang semua yang sudah menunggu. Kondisi `while queue` diperiksa lagi setiap putaran, jadi 20 dan 30 ikut diproses setelah 4.",
        en: "A new element joins at the back, behind everything already waiting. The condition `while queue` is checked again on every turn, so 20 and 30 are processed after 4.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-queue-1-trace-head",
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
        code: `queue = [6, 9]
head = 0
total = 0
while head < len(queue):
    job = queue[head]
    head += 1
    total += job
    if job > 7:
        queue.append(job - 5)
print(total)`,
        checkpoints: [
          { line: 7, visit: 2, variables: ["head", "total", "queue"] },
          { line: 7, visit: 3, variables: ["head", "total", "queue"] },
        ],
      },
    },
    {
      ...base,
      id: "python-queue-1-round-robin",
      prompt: {
        id: "Tugas ke-i butuh `work[i]` giliran (minimal 1). Semua tugas antre sesuai index. Tugas terdepan memakai satu giliran; jika belum selesai, ia kembali ke belakang antrean. Lengkapi `finish_order(work)` agar mengembalikan index tugas sesuai urutan selesainya. Jangan mengubah list `work`.",
        en: "Task i needs `work[i]` turns (at least 1). All tasks queue up in index order. The task at the front uses one turn, and if it is not done it goes to the back of the queue. Complete `finish_order(work)` so it returns the task indexes in the order they finish. Do not change the list `work`.",
      },
      starter: `def finish_order(work):
    pass`,
      solution: `from collections import deque

def finish_order(work):
    left = work.copy()
    queue = deque(range(len(work)))
    done = []
    while queue:
        i = queue.popleft()
        left[i] -= 1
        if left[i] == 0:
            done.append(i)
        else:
            queue.append(i)
    return done`,
      explanation: {
        id: "Masukkan index ke queue, lalu proses dari depan sambil mengurangi sisa gilirannya pada salinan. Tugas yang belum selesai di-enqueue lagi. Menulis `left = work` tidak membuat salinan, sehingga list milik pemanggil ikut berubah.",
        en: "Put the indexes in a queue, then process from the front and lower the remaining turns on a copy. Unfinished tasks are enqueued again. Writing `left = work` makes no copy, so the caller's list would change too.",
      },
      task: {
        type: "code",
        tests: [
          { call: "finish_order([3, 1, 2])", expected: "[1, 2, 0]" },
          { call: "finish_order([1, 1, 1])", expected: "[0, 1, 2]" },
          { call: "finish_order([])", expected: "[]", hidden: true },
          { call: "finish_order([4])", expected: "[0]", hidden: true },
          { call: "(lambda w: [finish_order(w), w])([2, 1])", expected: "[[1, 0], [2, 1]]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-queue-1-pop-front-cost",
      prompt: {
        id: "`work(n)` menulis sendiri apa yang dilakukan `pop(0)`: setiap dequeue menggeser elemen yang tersisa. Hitung hanya pemanggilan `print()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "`work(n)` spells out what `pop(0)` does: each dequeue moves the remaining elements. Count only the `print()` calls when `work(n)` is called once. How many are there for n = 6, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Dequeue pertama menggeser n - 1 elemen, berikutnya n - 2, sampai 0. Jumlahnya n(n - 1) / 2, yaitu 15 untuk n = 6, dan tumbuh kuadratik. Itu sebabnya mengosongkan queue dengan cara ini mahal.",
        en: "The first dequeue moves n - 1 elements, the next n - 2, down to 0. The sum is n(n - 1) / 2, which is 15 for n = 6, and it grows quadratically. That is why emptying a queue this way is costly.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    queue = []
    for i in range(n):
        queue.append(i)
    while queue:
        for i in range(1, len(queue)):
            print("move")
            queue[i - 1] = queue[i]
        queue.pop()`,
        call: "work(n)",
        n: 6,
        formula: "n*(n-1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "python-queue-1-grow-with-head",
      prompt: predict,
      explanation: {
        id: "Item yang pendek ditambah tanda tanya lalu antre lagi di belakang, sehingga x dan y selalu bergantian. Karena tidak ada yang dihapus, `len(queue)` tetap menghitung semua enam item yang pernah masuk.",
        en: "A short item gets a question mark and queues again at the back, so x and y keep taking turns. Because nothing is removed, `len(queue)` still counts all six items that ever entered.",
      },
      task: {
        type: "output",
        code: `queue = ["x", "y"]
head = 0
while head < len(queue):
    item = queue[head]
    head += 1
    print(item)
    if len(item) < 3:
        queue.append(item + "?")
print(head, len(queue))`,
      },
    },
  ],
};

import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "greedy-2" };

const questions: Question[] = [
  {
    ...base,
    id: "python-greedy-2-start-or-end",
    prompt: {
      id: "Satu ruangan, dengan acara [mulai, selesai]: [1, 12], [2, 4], [5, 6], [7, 9]. Acara tidak boleh bertumpang tindih. Sebuah greedy mengurutkan acara lalu mengambil setiap acara yang mulai setelah atau tepat saat acara terpilih terakhir selesai. Berapa acara yang terpilih untuk tiap urutan?",
      en: "There is one room, with events [start, end]: [1, 12], [2, 4], [5, 6], [7, 9]. Events must not overlap. A greedy sorts the events and then takes each event that starts at or after the end of the last one taken. How many events are taken for each order?",
    },
    choices: [
      {
        prompt: { id: "Urut berdasarkan waktu mulai", en: "Sorted by start time" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: { id: "Urut berdasarkan waktu selesai", en: "Sorted by end time" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "Urut waktu mulai mengambil [1, 12] dulu, yang menutup semua acara lain. Urut waktu selesai mengambil [2, 4], [5, 6], lalu [7, 9]. Selesai lebih cepat menyisakan ruang paling banyak.",
      en: "Sorting by start takes [1, 12] first, which blocks every other event. Sorting by end takes [2, 4], [5, 6] and then [7, 9]. Finishing early leaves the most room.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "python-greedy-2-picked",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Urutan menurut waktu selesai adalah (2, 4), (3, 5), (4, 7), (6, 9), (7, 10). (3, 5) dan (6, 9) ditolak karena mulai sebelum `end`. (4, 7) diterima karena mulai tepat saat (2, 4) selesai.",
      en: "In order of end time the events are (2, 4), (3, 5), (4, 7), (6, 9), (7, 10). (3, 5) and (6, 9) are rejected because they start before `end`. (4, 7) is accepted because it starts exactly when (2, 4) ends.",
    },
    task: {
      type: "output",
      code: `events = [(6, 9), (2, 4), (7, 10), (3, 5), (4, 7)]
end = 0
for start, finish in sorted(events, key=lambda event: event[1]):
    if start >= end:
        print(start, finish)
        end = finish`,
    },
  },
  {
    ...base,
    id: "python-greedy-2-end-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Acara sudah urut menurut waktu selesai. (1, 3) diambil, (4, 6) diambil, (5, 7) ditolak, lalu (6, 10) diambil. `end` hanya berubah saat sebuah acara diambil. `enumerate` memberi index `i` mulai dari 0.",
      en: "The events are already sorted by end time. (1, 3) is taken, (4, 6) is taken, (5, 7) is rejected, then (6, 10) is taken. `end` changes only when an event is taken. `enumerate` gives the index `i` starting at 0.",
    },
    task: {
      type: "trace",
      code: `events = [(1, 3), (4, 6), (5, 7), (6, 10)]
end = 0
count = 0
for i, (start, finish) in enumerate(events):
    if start >= end:
        end = finish
        count += 1
print(count)`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["i", "end", "count"] },
        { line: 7, visit: 3, variables: ["i", "end", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "python-greedy-2-proof",
    prompt: {
      id: "Tujuannya memilih sebanyak mungkin acara yang tidak bertumpang tindih. Acara yang bersentuhan di ujung dianggap tidak bertumpang tindih.",
      en: "The goal is to choose as many events as possible without overlap. Events that only touch at an end do not overlap.",
    },
    choices: [
      {
        prompt: {
          id: "Aturan pilih mana yang selalu memberi jumlah maksimum?",
          en: "Which rule for the next pick always gives the maximum?",
        },
        options: [
          { id: "Waktu mulai paling awal", en: "Earliest start" },
          { id: "Durasi paling pendek", en: "Shortest duration" },
          { id: "Waktu selesai paling awal", en: "Earliest end" },
          { id: "Durasi paling panjang", en: "Longest duration" },
        ],
      },
      {
        prompt: {
          id: "Ambil sebuah jawaban optimal. Acara pertamanya diganti dengan acara yang selesai paling awal. Kenapa hasilnya tetap sah dan sama besar?",
          en: "Take an optimal answer. Replace its first event with the event that ends earliest. Why is the result still valid and just as large?",
        },
        options: [
          {
            id: "Acara pengganti selesai tidak lebih lambat, jadi acara berikutnya tidak bentrok",
            en: "The new event ends no later, so the following events do not clash",
          },
          { id: "Acara pengganti selalu paling pendek", en: "The new event is always the shortest one" },
          { id: "Acara pengganti selalu mulai paling awal", en: "The new event always starts the earliest" },
        ],
      },
    ],
    explanation: {
      id: "Ini disebut exchange argument. Satu acara ditukar satu acara, jadi jumlahnya sama, dan akhir yang lebih awal tidak mungkin menimbulkan bentrok baru. Durasi pendek gagal pada [1, 6], [5, 8], [7, 12].",
      en: "This is called an exchange argument. One event is swapped for one event, so the count is the same, and an earlier end cannot create a new clash. Shortest duration fails on [1, 6], [5, 8], [7, 12].",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "python-greedy-2-chain-cost",
    prompt: {
      id: "work(n) membuat acara (i, i + 3) untuk i = 0 sampai n - 1, lalu menjalankan greedy. Hitung hanya pemanggilan print(): satu per acara yang diperiksa dan satu per acara yang diambil. Berapa jumlahnya untuk n = 10, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds the events (i, i + 3) for i = 0 to n - 1, then runs the greedy. Count only the print() calls: one per event checked and one per event taken. How many are there for n = 10, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Semua n acara diperiksa. Yang diambil mulai di 0, 3, 6, dan seterusnya, sebanyak floor((n + 2) / 3). Totalnya n + floor((n + 2) / 3), tumbuh linear karena data sudah terurut.",
      en: "All n events are checked. The ones taken start at 0, 3, 6 and so on, floor((n + 2) / 3) of them. The total is n + floor((n + 2) / 3), linear because the data is already sorted.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    events = [(i, i + 3) for i in range(n)]
    end = 0
    for start, finish in events:
        print("check", start)
        if start >= end:
            print("take", start)
            end = finish`,
      call: "work(n)",
      n: 10,
      formula: "n+floor((n+2)/3)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "python-greedy-2-fewest-checks",
    prompt: {
      id: "Setiap elemen shifts adalah [mulai, selesai] dari satu shift, dengan mulai ≤ selesai. Waktu berupa bilangan bulat dan bisa negatif. Seorang pengawas datang pada beberapa waktu tertentu. Sebuah shift terperiksa jika ada kunjungan pada waktu t dengan mulai ≤ t ≤ selesai. Tulis fewest_visits(shifts) yang mengembalikan banyaknya kunjungan paling sedikit agar semua shift terperiksa. List kosong menghasilkan 0.",
      en: "Every element of shifts is [start, end] of one shift, with start ≤ end. Times are whole numbers and can be negative. An inspector visits at certain times. A shift is checked if some visit happens at a time t with start ≤ t ≤ end. Write fewest_visits(shifts), which returns the smallest number of visits that checks every shift. An empty list gives 0.",
    },
    starter: `def fewest_visits(shifts):
    pass`,
    solution: `def fewest_visits(shifts):
    visits = 0
    last = None
    for start, end in sorted(shifts, key=lambda shift: shift[1]):
        if last is None or start > last:
            visits += 1
            last = end
    return visits`,
    explanation: {
      id: "Urutkan menurut waktu selesai, lalu datang selambat mungkin, yaitu di akhir shift pertama yang belum terperiksa. Kunjungan itu mencakup shift lain sebanyak mungkin. Karena ujung termasuk, kunjungan baru hanya perlu jika `start > last`. Nilai awal `last` adalah `None`, bukan 0, karena waktu bisa negatif.",
      en: "Sort by end time, then visit as late as possible, at the end of the first unchecked shift. That visit covers as many other shifts as it can. Since the ends are included, a new visit is needed only if `start > last`. `last` starts as `None`, not 0, because times can be negative.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewest_visits([[1, 4], [2, 5], [6, 8]])", expected: "2" },
        { call: "fewest_visits([[1, 9], [2, 3], [5, 6]])", expected: "2" },
        { call: "fewest_visits([])", expected: "0", hidden: true },
        { call: "fewest_visits([[0, 0]])", expected: "1", hidden: true },
        { call: "fewest_visits([[1, 2], [2, 3], [1, 2]])", expected: "1", hidden: true },
        { call: "fewest_visits([[-5, -3], [-4, -1], [0, 2]])", expected: "2", hidden: true },
      ],
    },
  },
];

export const greedy2: LevelContent = {
  lesson: {
    level: "greedy-2",
    sections: [
      {
        title: { id: "Menjadwalkan satu ruangan", en: "Scheduling one room" },
        body: {
          id: "Bayangkan satu ruang rapat dan banyak permintaan. Setiap acara punya waktu mulai dan selesai. Kamu ingin menerima acara sebanyak mungkin tanpa bentrok.\n\nPilihan yang menggoda adalah acara yang mulai paling awal, atau yang paling pendek. Keduanya bisa gagal. Acara yang mulai awal bisa berlangsung seharian. Acara pendek bisa duduk tepat di tengah dua acara lain.\n\nAturan yang benar: ambil acara yang selesai paling awal. Ruangan kosong secepat mungkin, sehingga pilihan berikutnya paling banyak.",
          en: "Picture one meeting room and many requests. Every event has a start and an end time. You want to accept as many events as possible without a clash.\n\nTempting choices are the event that starts first or the shortest one. Both can fail. An event that starts early may last all day. A short event may sit right across two others.\n\nThe rule that works: take the event that ends first. The room is free as early as possible, so you keep the most choices.",
        },
      },
      {
        title: { id: "Contoh trace", en: "Worked trace" },
        body: {
          id: "Baris 2 mengurutkan acara menurut waktu selesai: `(3, 5)`, `(2, 7)`, `(5, 8)`, `(9, 10)`. `key=lambda event: event[1]` berarti yang dibandingkan adalah elemen kedua.\n\nVariabel `end` menyimpan waktu selesai acara terakhir yang diterima. `(3, 5)` diterima, jadi `end` menjadi 5. `(2, 7)` mulai sebelum 5 dan ditolak. `(5, 8)` mulai tepat di 5 dan diterima. `(9, 10)` juga diterima.\n\nBaris 10 mencetak `3`. Di sini acara yang hanya bersentuhan dianggap tidak bentrok, karena itu yang ditolak hanya `start < end`.",
          en: "Line 2 sorts the events by end time: `(3, 5)`, `(2, 7)`, `(5, 8)`, `(9, 10)`. `key=lambda event: event[1]` means the second element is compared.\n\nThe variable `end` holds the end time of the last accepted event. `(3, 5)` is accepted, so `end` becomes 5. `(2, 7)` starts before 5 and is rejected. `(5, 8)` starts exactly at 5 and is accepted. `(9, 10)` is accepted too.\n\nLine 10 prints `3`. Here events that only touch do not clash, which is why only `start < end` is rejected.",
        },
        code: `events = [(2, 7), (9, 10), (3, 5), (5, 8)]
events.sort(key=lambda event: event[1])
end = 0
count = 0
for start, finish in events:
    if start < end:
        continue
    end = finish
    count += 1
print(count)`,
      },
      {
        title: { id: "Kenapa aturan ini benar", en: "Why this rule is right" },
        body: {
          id: "Ambil jawaban optimal apa saja. Lihat acara pertamanya. Ganti dengan acara yang selesai paling awal dari semua acara.\n\nPengganti itu selesai tidak lebih lambat, jadi acara-acara setelahnya tetap tidak bentrok. Jumlahnya juga sama. Artinya selalu ada jawaban optimal yang dimulai dengan pilihan greedy.\n\nSetelah itu, sisa acara membentuk masalah yang sama dengan ukuran lebih kecil, dan alasan yang sama berlaku lagi. Cara berpikir ini disebut exchange argument.",
          en: "Take any optimal answer. Look at its first event. Replace it with the event that ends first among all events.\n\nThe replacement ends no later, so the events after it still do not clash. The count is also the same. So there is always an optimal answer that begins with the greedy choice.\n\nAfter that, the remaining events form the same problem at a smaller size, and the same reason applies again. This way of thinking is called an exchange argument.",
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Perhatikan urutan: waktu selesai, bukan waktu mulai. Tanpa `key`, `sort()` membandingkan elemen pertama dulu, yaitu waktu mulai. Tentukan apakah ujung yang bersentuhan dihitung bentrok, lalu pilih `>` atau `>=` sesuai aturan itu. Perbarui `end` hanya saat acara diterima.\n\nPengurutan memakan O(n log n), dan satu kali lewat memakan O(n). Pola yang sama dipakai untuk memilih titik waktu paling sedikit yang menyentuh semua interval: urutkan menurut akhir, lalu letakkan titik di akhir interval yang belum tersentuh.\n\nSaat menelusuri dengan tangan, tulis acara yang sudah diurutkan dalam satu kolom. Di sampingnya, catat nilai `end` sebelum setiap pemeriksaan, lalu tandai diterima atau ditolak.",
          en: "Mind the order: end time, not start time. Without `key`, `sort()` compares the first element first, which is the start time. Decide whether touching ends count as a clash, then choose `>` or `>=` to match. Update `end` only when an event is accepted.\n\nSorting takes O(n log n) and the single pass takes O(n). The same pattern picks the fewest time points that touch every interval: sort by end, then place a point at the end of an interval that is not touched yet.\n\nWhen you trace by hand, write the sorted events in one column. Next to it, note the value of `end` before every check, then mark accepted or rejected.",
        },
      },
    ],
  },
  questions,
};

import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "python-greedy-2-touching",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    ...varying(
      [5, 8, 10, 13],
      (int) => {
        const p = int(3, 6);
        const r = p + int(2, 4);
        const s = r + int(2, 4);
        return [p, r, s, s + int(3, 5)];
      },
      ([p, r, s, u]) => ({
        explanation: {
          id: `Kondisi \`>\` menolak acara yang mulai tepat saat acara terakhir selesai. (${p}, ${r}) mulai di ${p}, sama dengan \`end\`, jadi ditolak. \`end\` tetap ${p}, sehingga (${r}, ${s}) dan (${s + 1}, ${u}) diterima. Dengan \`>=\` keempat acara akan diterima.`,
          en: `The condition \`>\` rejects an event that starts exactly when the last one ends. (${p}, ${r}) starts at ${p}, equal to \`end\`, so it is rejected. \`end\` stays ${p}, so (${r}, ${s}) and (${s + 1}, ${u}) are taken. With \`>=\` all four events would be taken.`,
        },
        task: {
          type: "output",
          code: `events = [(${r}, ${s}), (${s + 1}, ${u}), (1, ${p}), (${p}, ${r})]
end = 0
for start, finish in sorted(events, key=lambda event: event[1]):
    if start > end:
        print(start, finish)
        end = finish`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-greedy-2-end-always",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    ...varying(
      [5, 7, 9, 1],
      (int) => {
        const p = int(3, 6);
        const r = p + int(2, 3);
        return [p, r, r + int(1, 3), int(1, 3)];
      },
      ([p, r, s, gap]) => ({
        explanation: {
          id: `Program ini mengubah \`end\` juga saat acara ditolak. (${p - 1}, ${r}) ditolak tetapi menggeser \`end\` ke ${r}. Akibatnya (${r - 1}, ${s}) ikut ditolak, padahal acara itu mulai setelah (1, ${p}) selesai. \`end\` hanya boleh berubah saat acara diterima.`,
          en: `This program changes \`end\` even when an event is rejected. (${p - 1}, ${r}) is rejected but moves \`end\` to ${r}. So (${r - 1}, ${s}) is rejected as well, although it starts after (1, ${p}) has ended. \`end\` must change only when an event is taken.`,
        },
        task: {
          type: "output",
          code: `events = [(${s + gap}, ${s + gap + 2}), (${p - 1}, ${r}), (1, ${p}), (${r - 1}, ${s})]
end = 0
for start, finish in sorted(events, key=lambda event: event[1]):
    if start >= end:
        print(start, finish)
    end = finish`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-greedy-2-idle-gaps",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    ...varying(
      [2, 5, 2, 3],
      (int) => {
        const s = int(1, 3);
        return [s, s + int(2, 5), int(1, 3), int(1, 4)];
      },
      ([s, a, g, h]) => ({
        explanation: {
          id: `Yang dicetak adalah waktu kosong sebelum setiap acara yang diterima, dengan ruangan dihitung dari waktu 0. (${s}, ${a}) memberi ${s}. (${a - 1}, ${a + g + 1}) ditolak sehingga tidak mencetak apa pun. (${a + g}, ${a + g + 2}) memberi ${g}, dan acara terakhir memberi ${h}.`,
          en: `The program prints the idle time before every event it takes, with the room counted from time 0. (${s}, ${a}) gives ${s}. (${a - 1}, ${a + g + 1}) is rejected, so it prints nothing. (${a + g}, ${a + g + 2}) gives ${g}, and the last event gives ${h}.`,
        },
        task: {
          type: "output",
          code: `events = [(${a + g}, ${a + g + 2}), (${s}, ${a}), (${a + g + 2 + h}, ${a + g + h + 5}), (${a - 1}, ${a + g + 1})]
end = 0
for start, finish in sorted(events, key=lambda event: event[1]):
    if start >= end:
        print(start - end)
        end = finish`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-greedy-2-shortest-trace",
    prompt: {
      id: "Program ini memilih acara yang paling pendek lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program picks the shortest event first. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "(7, 10) diambil pertama karena paling pendek, lalu (18, 22). (2, 8) dan (9, 16) sama-sama bentrok dengan (7, 10), jadi count berhenti di 2. Padahal (2, 8), (9, 16), dan (18, 22) bisa diambil bertiga. Satu acara pendek di tengah menghalangi dua acara sekaligus.",
      en: "(7, 10) is taken first because it is the shortest, then (18, 22). (2, 8) and (9, 16) both clash with (7, 10), so count stops at 2. Yet (2, 8), (9, 16) and (18, 22) can all be taken. One short event in the middle blocks two events at once.",
    },
    task: {
      type: "trace",
      code: `events = [(2, 8), (18, 22), (9, 16), (7, 10)]
events.sort(key=lambda event: event[1] - event[0])
taken = []
for start, finish in events:
    free = True
    for s, f in taken:
        if start < f and s < finish:
            free = False
    if free:
        taken.append((start, finish))
    count = len(taken)
    print(count)`,
      checkpoints: [
        { line: 11, visit: 2, variables: ["free", "count"] },
        { line: 11, visit: 3, variables: ["free", "count"] },
        { line: 11, visit: 4, variables: ["free", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "python-greedy-2-latest-start",
    prompt: {
      id: "Program ini bekerja mundur: acara yang mulai paling akhir diperiksa lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program works backwards: the event that starts last is checked first. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "(8, 11) diambil, jadi limit menjadi 8. (7, 12) selesai setelah limit dan ditolak. (4, 6) diambil, (2, 5) ditolak, lalu (1, 3) diambil. Ini cermin dari aturan selesai paling awal: memilih mulai paling akhir menyisakan waktu paling banyak di depannya.",
      en: "(8, 11) is taken, so limit becomes 8. (7, 12) ends after limit and is rejected. (4, 6) is taken, (2, 5) is rejected, then (1, 3) is taken. This mirrors the earliest end rule: taking the latest start leaves the most time before it.",
    },
    task: {
      type: "trace",
      code: `events = [(4, 6), (1, 3), (8, 11), (2, 5), (7, 12)]
limit = 100
count = 0
for start, finish in sorted(events, reverse=True):
    if finish <= limit:
        limit = start
        count += 1
    print(limit)`,
      checkpoints: [
        { line: 8, visit: 2, variables: ["limit", "count"] },
        { line: 8, visit: 3, variables: ["limit", "count"] },
        { line: 8, visit: 5, variables: ["limit", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "python-greedy-2-removals",
    prompt: {
      id: "Acara [mulai, selesai]: [1, 12], [2, 5], [4, 8], [5, 7], [9, 11], [10, 13]. Satu ruangan, dan acara yang hanya bersentuhan tidak bentrok. Berapa acara paling sedikit yang harus dibatalkan agar sisanya tidak bentrok?",
      en: "Events [start, end]: [1, 12], [2, 5], [4, 8], [5, 7], [9, 11], [10, 13]. There is one room, and events that only touch do not clash. What is the smallest number of events to cancel so that the rest do not clash?",
    },
    choices: [
      {
        prompt: { id: "Acara yang dibatalkan", en: "Events cancelled" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "Membatalkan sesedikit mungkin sama dengan mempertahankan sebanyak mungkin. Aturan selesai paling awal mempertahankan [2, 5], [5, 7], [9, 11], yaitu 3 dari 6 acara. Jadi 3 dibatalkan.",
      en: "Cancelling as few as possible is the same as keeping as many as possible. The earliest end rule keeps [2, 5], [5, 7], [9, 11], which is 3 of 6 events. So 3 are cancelled.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-greedy-2-paid-events",
    prompt: {
      id: "Sekarang setiap acara punya bayaran, ditulis dalam kurung: [1, 3] (2), [3, 5] (5), [2, 8] (18). Acara yang hanya bersentuhan tidak bentrok. Tujuannya total bayaran terbesar di satu ruangan.",
      en: "Now every event has a payment, shown in parentheses: [1, 3] (2), [3, 5] (5), [2, 8] (18). Events that only touch do not clash. The goal is the largest total payment in one room.",
    },
    choices: [
      {
        prompt: { id: "Total dari aturan selesai paling awal", en: "Total from the earliest end rule" },
        options: [
          { id: "18", en: "18" },
          { id: "7", en: "7" },
          { id: "25", en: "25" },
        ],
      },
      {
        prompt: {
          id: "Langkah exchange argument mana yang gagal di sini?",
          en: "Which step of the exchange argument fails here?",
        },
        options: [
          { id: "Acara pengganti bisa bentrok dengan acara berikutnya", en: "The new event can clash with the following events" },
          { id: "Acara pengganti bisa dibayar lebih sedikit, jadi total turun", en: "The new event can pay less, so the total drops" },
          { id: "Acara tidak bisa diurutkan menurut waktu selesai", en: "The events cannot be sorted by end time" },
        ],
      },
    ],
    explanation: {
      id: "Aturan itu mengambil [1, 3] dan [3, 5] dengan total 7, padahal [2, 8] sendirian bernilai 18. Menukar acara tetap menjaga jumlah acara dan tidak membuat bentrok, tetapi tidak menjaga total bayaran.",
      en: "The rule takes [1, 3] and [3, 5] for a total of 7, while [2, 8] alone is worth 18. Swapping events keeps the number of events and creates no clash, but it does not keep the total payment.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "python-greedy-2-cover-road",
    prompt: {
      id: "Jalan dari titik 0 sampai target harus ditutup seluruhnya dengan terpal. Setiap elemen pieces adalah [mulai, selesai], bulat dari 0 sampai 1000 dengan mulai ≤ selesai, dan target juga dari 0 sampai 1000. Terpal boleh bertumpang tindih. Tulis fewest_pieces(pieces, target) yang mengembalikan banyaknya terpal paling sedikit, atau -1 jika jalan tidak bisa ditutup. Jika target 0, hasilnya 0.",
      en: "The road from point 0 to target must be covered completely with tarps. Every element of pieces is [start, end], whole numbers from 0 to 1000 with start ≤ end, and target is also from 0 to 1000. Tarps may overlap. Write fewest_pieces(pieces, target), which returns the smallest number of tarps, or -1 if the road cannot be covered. If target is 0, the result is 0.",
    },
    starter: `def fewest_pieces(pieces, target):
    pass`,
    solution: `def fewest_pieces(pieces, target):
    reach = 0
    used = 0
    while reach < target:
        best = reach
        for start, end in pieces:
            if start <= reach and end > best:
                best = end
        if best == reach:
            return -1
        reach = best
        used += 1
    return used`,
    explanation: {
      id: "Di antara semua terpal yang mulai tidak melewati titik yang sudah tertutup, ambil yang selesainya paling jauh. Terpal lain dalam kelompok itu tidak bisa memberi lebih. Jika tidak ada yang menambah jangkauan, ada celah. Memilih terpal terpanjang atau yang mulai paling awal bisa memakai terlalu banyak terpal.",
      en: "Among all tarps that start no later than the covered point, take the one that ends farthest. No other tarp of that group can give more. If none extends the reach, there is a gap. Picking the longest tarp or the earliest start can use too many tarps.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewest_pieces([[0, 4], [4, 8], [2, 7]], 8)", expected: "2" },
        { call: "fewest_pieces([[0, 2], [3, 5]], 5)", expected: "-1" },
        { call: "fewest_pieces([], 0)", expected: "0", hidden: true },
        { call: "fewest_pieces([[0, 2], [0, 5], [5, 9]], 9)", expected: "2", hidden: true },
        { call: "fewest_pieces([[1, 5]], 5)", expected: "-1", hidden: true },
        { call: "fewest_pieces([[5, 7], [2, 9], [0, 3], [1, 5]], 9)", expected: "2", hidden: true },
        { call: "fewest_pieces([[2, 9], [0, 5], [5, 10]], 10)", expected: "2", hidden: true },
        { call: "fewest_pieces([[0, 4], [1, 8], [4, 9]], 9)", expected: "2", hidden: true },
        { call: "fewest_pieces([[0, 4], [2, 5], [4, 9]], 9)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-greedy-2-two-rooms-bug",
    prompt: {
      id: "Sekarang ada dua ruangan. Setiap elemen events adalah [mulai, selesai], bulat dari 0 sampai 1000 dengan mulai < selesai. Acara yang hanya bersentuhan tidak bentrok. most_events(events) harus mengembalikan banyaknya acara paling banyak yang bisa diterima. List kosong menghasilkan 0. Kode ini salah. Cari dan perbaiki.",
      en: "Now there are two rooms. Every element of events is [start, end], whole numbers from 0 to 1000 with start < end. Events that only touch do not clash. most_events(events) must return the largest number of events that can be accepted. An empty list gives 0. This code is wrong. Find and fix the bug.",
    },
    starter: `def most_events(events):
    first = 0
    second = 0
    count = 0
    for start, end in sorted(events, key=lambda event: event[1]):
        if start >= first:
            first = end
            count += 1
        elif start >= second:
            second = end
            count += 1
    return count`,
    solution: `def most_events(events):
    early = 0
    late = 0
    count = 0
    for start, end in sorted(events, key=lambda event: event[1]):
        if start >= late:
            late = end
            count += 1
        elif start >= early:
            early = late
            late = end
            count += 1
    return count`,
    explanation: {
      id: "Urutan menurut waktu selesai sudah benar. Yang salah adalah pilihan ruangan. Jika kedua ruangan bisa dipakai, pilih yang baru saja kosong, yaitu yang waktu selesainya paling akhir. Ruangan yang sudah lama kosong disimpan untuk acara yang mulai lebih awal. Di solusi, late selalu tidak lebih kecil daripada early.",
      en: "Sorting by end time is right. The choice of room is wrong. If both rooms can be used, pick the one that became free last, the one with the latest end time. The room that has been free longer is kept for an event that starts earlier. In the solution late is never smaller than early.",
    },
    task: {
      type: "code",
      tests: [
        { call: "most_events([[0, 3], [1, 4], [5, 6], [3, 7]])", expected: "4" },
        { call: "most_events([[0, 1], [1, 2], [2, 3]])", expected: "3" },
        { call: "most_events([])", expected: "0", hidden: true },
        { call: "most_events([[0, 9], [0, 9], [0, 9]])", expected: "2", hidden: true },
        { call: "most_events([[0, 10], [0, 10], [1, 2], [3, 4]])", expected: "3", hidden: true },
        { call: "most_events([[4, 6]])", expected: "1", hidden: true },
        { call: "most_events([[0, 5], [5, 8], [2, 9]])", expected: "3", hidden: true },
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

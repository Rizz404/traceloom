import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "greedy-2" };
const counts = [
  { id: "1", en: "1" },
  { id: "2", en: "2" },
  { id: "3", en: "3" },
  { id: "4", en: "4" },
];

const questions: Question[] = [
  {
    ...base,
    id: "java-greedy-2-start-or-end",
    prompt: {
      id: "Satu ruangan, dengan acara [mulai, selesai]: [1, 15], [2, 5], [6, 8], [9, 11]. Acara tidak boleh bertumpang tindih. Sebuah greedy mengurutkan acara lalu mengambil setiap acara yang mulai setelah atau tepat saat acara terpilih terakhir selesai. Berapa acara yang terpilih untuk tiap urutan?",
      en: "There is one room, with events [start, end]: [1, 15], [2, 5], [6, 8], [9, 11]. Events must not overlap. A greedy sorts the events and then takes each event that starts at or after the end of the last one taken. How many events are taken for each order?",
    },
    choices: [
      { prompt: { id: "Urut berdasarkan waktu mulai", en: "Sorted by start time" }, options: counts },
      { prompt: { id: "Urut berdasarkan waktu selesai", en: "Sorted by end time" }, options: counts },
    ],
    explanation: {
      id: "Urut waktu mulai mengambil [1, 15] dulu, yang menutup semua acara lain. Urut waktu selesai mengambil [2, 5], [6, 8], lalu [9, 11]. Selesai lebih cepat menyisakan ruang paling banyak.",
      en: "Sorting by start takes [1, 15] first, which blocks every other event. Sorting by end takes [2, 5], [6, 8] and then [9, 11]. Finishing early leaves the most room.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "java-greedy-2-picked",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Urutan menurut waktu selesai adalah {3, 5}, {4, 6}, {5, 8}, {7, 10}, {8, 11}. {4, 6} dan {7, 10} ditolak karena mulai sebelum `end`. {5, 8} diterima karena mulai tepat saat {3, 5} selesai.",
      en: "In order of end time the events are {3, 5}, {4, 6}, {5, 8}, {7, 10}, {8, 11}. {4, 6} and {7, 10} are rejected because they start before `end`. {5, 8} is accepted because it starts exactly when {3, 5} ends.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[][] events = {{7, 10}, {3, 5}, {8, 11}, {4, 6}, {5, 8}};
    Arrays.sort(events, (a, b) -> Integer.compare(a[1], b[1]));
    int end = 0;
    for (int[] event : events) {
        if (event[0] >= end) {
            IO.println(event[0] + " " + event[1]);
            end = event[1];
        }
    }
}`,
    },
  },
  {
    ...base,
    id: "java-greedy-2-end-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Acara sudah urut menurut waktu selesai. {2, 4} diambil, {5, 7} diambil, {6, 8} ditolak, lalu {7, 11} diambil. `end` hanya berubah saat sebuah acara diambil.",
      en: "The events are already sorted by end time. {2, 4} is taken, {5, 7} is taken, {6, 8} is rejected, then {7, 11} is taken. `end` changes only when an event is taken.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] events = {{2, 4}, {5, 7}, {6, 8}, {7, 11}};
    int end = 0;
    int count = 0;
    for (int i = 0; i < events.length; i++) {
        if (events[i][0] >= end) {
            end = events[i][1];
            count++;
        }
    }
    IO.println(count);
}`,
      checkpoints: [
        { line: 8, visit: 2, variables: ["i", "end", "count"] },
        { line: 8, visit: 3, variables: ["i", "end", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "java-greedy-2-proof",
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
      id: "Ini disebut exchange argument. Satu acara ditukar satu acara, jadi jumlahnya sama, dan akhir yang lebih awal tidak mungkin menimbulkan bentrok baru. Durasi pendek gagal pada [1, 7], [6, 9], [8, 14].",
      en: "This is called an exchange argument. One event is swapped for one event, so the count is the same, and an earlier end cannot create a new clash. Shortest duration fails on [1, 7], [6, 9], [8, 14].",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "java-greedy-2-chain-cost",
    prompt: {
      id: "work(n) membuat acara {i, i + 4} untuk i = 0 sampai n - 1, lalu menjalankan greedy. Hitung hanya pemanggilan IO.println(): satu per acara yang diperiksa dan satu per acara yang diambil. Berapa jumlahnya untuk n = 11, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds the events {i, i + 4} for i = 0 to n - 1, then runs the greedy. Count only the IO.println() calls: one per event checked and one per event taken. How many are there for n = 11, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Semua n acara diperiksa. Yang diambil mulai di 0, 4, 8, dan seterusnya, sebanyak floor((n + 3) / 4). Totalnya n + floor((n + 3) / 4), tumbuh linear karena data sudah terurut.",
      en: "All n events are checked. The ones taken start at 0, 4, 8 and so on, floor((n + 3) / 4) of them. The total is n + floor((n + 3) / 4), linear because the data is already sorted.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    int[][] events = new int[n][];
    for (int i = 0; i < n; i++) events[i] = new int[]{i, i + 4};
    int end = 0;
    for (int[] event : events) {
        IO.println("check " + event[0]);
        if (event[0] >= end) {
            IO.println("take " + event[0]);
            end = event[1];
        }
    }
}`,
      call: "work(n)",
      n: 11,
      formula: "n+floor((n+3)/4)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "java-greedy-2-fewest-checks",
    prompt: {
      id: "Setiap elemen shifts adalah {mulai, selesai} dari satu shift, dengan mulai ≤ selesai. Waktu berupa bilangan bulat dari -1000 sampai 1000, dan ada paling banyak 100 shift. Seorang pengawas datang pada beberapa waktu tertentu. Sebuah shift terperiksa jika ada kunjungan pada waktu t dengan mulai ≤ t ≤ selesai. Tulis fewestVisits(shifts) yang mengembalikan banyaknya kunjungan paling sedikit agar semua shift terperiksa. Array kosong menghasilkan 0.",
      en: "Every element of shifts is {start, end} of one shift, with start ≤ end. Times are whole numbers from -1000 to 1000, and there are at most 100 shifts. An inspector visits at certain times. A shift is checked if some visit happens at a time t with start ≤ t ≤ end. Write fewestVisits(shifts), which returns the smallest number of visits that checks every shift. An empty array gives 0.",
    },
    starter: `int fewestVisits(int[][] shifts) {
    return 0;
}`,
    solution: `int fewestVisits(int[][] shifts) {
    int[][] sorted = shifts.clone();
    Arrays.sort(sorted, (a, b) -> Integer.compare(a[1], b[1]));
    int visits = 0;
    int last = 0;
    for (int[] shift : sorted) {
        if (visits == 0 || shift[0] > last) {
            visits++;
            last = shift[1];
        }
    }
    return visits;
}`,
    explanation: {
      id: "Urutkan menurut waktu selesai, lalu datang selambat mungkin, yaitu di akhir shift pertama yang belum terperiksa. Kunjungan itu mencakup shift lain sebanyak mungkin. Karena ujung termasuk, kunjungan baru hanya perlu jika `shift[0] > last`. Cek `visits == 0` diperlukan karena waktu bisa negatif, jadi nilai awal 0 untuk `last` tidak aman.",
      en: "Sort by end time, then visit as late as possible, at the end of the first unchecked shift. That visit covers as many other shifts as it can. Since the ends are included, a new visit is needed only if `shift[0] > last`. The `visits == 0` check is needed because times can be negative, so the initial 0 of `last` is not safe on its own.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestVisits(new int[][]{{1, 4}, {2, 5}, {6, 8}})", expected: "2" },
        { call: "fewestVisits(new int[][]{{1, 9}, {2, 3}, {5, 6}})", expected: "2" },
        { call: "fewestVisits(new int[][]{})", expected: "0", hidden: true },
        { call: "fewestVisits(new int[][]{{0, 0}})", expected: "1", hidden: true },
        { call: "fewestVisits(new int[][]{{1, 2}, {2, 3}, {1, 2}})", expected: "1", hidden: true },
        { call: "fewestVisits(new int[][]{{-5, -3}, {-4, -1}, {0, 2}})", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-greedy-2-touching",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    ...varying(
      [6, 9, 11, 14],
      (int) => {
        const p = int(3, 6);
        const r = p + int(2, 4);
        const s = r + int(2, 4);
        return [p, r, s, s + int(3, 5)];
      },
      ([p, r, s, u]) => ({
        explanation: {
          id: `Kondisi \`>\` menolak acara yang mulai tepat saat acara terakhir selesai. {${p}, ${r}} mulai di ${p}, sama dengan \`end\`, jadi ditolak. \`end\` tetap ${p}, sehingga {${r}, ${s}} dan {${s + 1}, ${u}} diterima. Dengan \`>=\` keempat acara akan diterima.`,
          en: `The condition \`>\` rejects an event that starts exactly when the last one ends. {${p}, ${r}} starts at ${p}, equal to \`end\`, so it is rejected. \`end\` stays ${p}, so {${r}, ${s}} and {${s + 1}, ${u}} are taken. With \`>=\` all four events would be taken.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int[][] events = {{${r}, ${s}}, {${s + 1}, ${u}}, {1, ${p}}, {${p}, ${r}}};
    Arrays.sort(events, (a, b) -> Integer.compare(a[1], b[1]));
    int end = 0;
    for (int[] event : events) {
        if (event[0] > end) {
            IO.println(event[0] + " " + event[1]);
            end = event[1];
        }
    }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-greedy-2-end-always",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    ...varying(
      [4, 7, 9, 1],
      (int) => {
        const p = int(3, 6);
        const r = p + int(2, 3);
        return [p, r, r + int(1, 3), int(1, 3)];
      },
      ([p, r, s, gap]) => ({
        explanation: {
          id: `Program ini mengubah \`end\` juga saat acara ditolak. {${p - 1}, ${r}} ditolak tetapi menggeser \`end\` ke ${r}. Akibatnya {${r - 1}, ${s}} ikut ditolak, padahal acara itu mulai setelah {1, ${p}} selesai. \`end\` hanya boleh berubah saat acara diterima.`,
          en: `This program changes \`end\` even when an event is rejected. {${p - 1}, ${r}} is rejected but moves \`end\` to ${r}. So {${r - 1}, ${s}} is rejected as well, although it starts after {1, ${p}} has ended. \`end\` must change only when an event is taken.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int[][] events = {{${s + gap}, ${s + gap + 2}}, {${p - 1}, ${r}}, {1, ${p}}, {${r - 1}, ${s}}};
    Arrays.sort(events, (a, b) -> Integer.compare(a[1], b[1]));
    int end = 0;
    for (int[] event : events) {
        if (event[0] >= end) {
            IO.println(event[0] + " " + event[1]);
        }
        end = event[1];
    }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-greedy-2-idle-gaps",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    ...varying(
      [3, 6, 2, 3],
      (int) => {
        const s = int(1, 3);
        return [s, s + int(2, 5), int(1, 3), int(1, 4)];
      },
      ([s, a, g, h]) => ({
        explanation: {
          id: `Yang dicetak adalah waktu kosong sebelum setiap acara yang diterima, dengan ruangan dihitung dari waktu 0. {${s}, ${a}} memberi ${s}. {${a - 1}, ${a + g + 1}} ditolak sehingga tidak mencetak apa pun. {${a + g}, ${a + g + 2}} memberi ${g}, dan acara terakhir memberi ${h}.`,
          en: `The program prints the idle time before every event it takes, with the room counted from time 0. {${s}, ${a}} gives ${s}. {${a - 1}, ${a + g + 1}} is rejected, so it prints nothing. {${a + g}, ${a + g + 2}} gives ${g}, and the last event gives ${h}.`,
        },
        task: {
          type: "output",
          code: `void main() {
    int[][] events = {{${a + g}, ${a + g + 2}}, {${s}, ${a}}, {${a + g + 2 + h}, ${a + g + h + 5}}, {${a - 1}, ${a + g + 1}}};
    Arrays.sort(events, (a, b) -> Integer.compare(a[1], b[1]));
    int end = 0;
    for (int[] event : events) {
        if (event[0] >= end) {
            IO.println(event[0] - end);
            end = event[1];
        }
    }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-greedy-2-shortest-trace",
    prompt: {
      id: "Program ini memilih acara yang paling pendek lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program picks the shortest event first. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "{5, 8} diambil pertama karena paling pendek, lalu {15, 19}. {1, 6} dan {7, 13} sama-sama bentrok dengan {5, 8}, jadi count berhenti di 2. Padahal {1, 6}, {7, 13}, dan {15, 19} bisa diambil bertiga. Satu acara pendek di tengah menghalangi dua acara sekaligus.",
      en: "{5, 8} is taken first because it is the shortest, then {15, 19}. {1, 6} and {7, 13} both clash with {5, 8}, so count stops at 2. Yet {1, 6}, {7, 13} and {15, 19} can all be taken. One short event in the middle blocks two events at once.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] events = {{1, 6}, {15, 19}, {7, 13}, {5, 8}};
    Arrays.sort(events, (a, b) -> Integer.compare(a[1] - a[0], b[1] - b[0]));
    List<int[]> taken = new ArrayList<>();
    for (int[] event : events) {
        boolean free = true;
        for (int[] other : taken) {
            if (event[0] < other[1] && other[0] < event[1]) free = false;
        }
        if (free) taken.add(event);
        int count = taken.size();
        IO.println(count);
    }
}`,
      checkpoints: [
        { line: 11, visit: 2, variables: ["free", "count"] },
        { line: 11, visit: 3, variables: ["free", "count"] },
        { line: 11, visit: 4, variables: ["free", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "java-greedy-2-latest-start",
    prompt: {
      id: "Program ini bekerja mundur: acara yang mulai paling akhir diperiksa lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program works backwards: the event that starts last is checked first. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "{9, 12} diambil, jadi limit menjadi 9. {8, 13} selesai setelah limit dan ditolak. {5, 7} diambil, {3, 6} ditolak, lalu {2, 4} diambil. Ini cermin dari aturan selesai paling awal: memilih mulai paling akhir menyisakan waktu paling banyak di depannya.",
      en: "{9, 12} is taken, so limit becomes 9. {8, 13} ends after limit and is rejected. {5, 7} is taken, {3, 6} is rejected, then {2, 4} is taken. This mirrors the earliest end rule: taking the latest start leaves the most time before it.",
    },
    task: {
      type: "trace",
      code: `void main() {
    int[][] events = {{5, 7}, {2, 4}, {9, 12}, {3, 6}, {8, 13}};
    Arrays.sort(events, (a, b) -> Integer.compare(b[0], a[0]));
    int limit = 100;
    int count = 0;
    for (int[] event : events) {
        if (event[1] <= limit) {
            limit = event[0];
            count++;
        }
        IO.println(limit);
    }
}`,
      checkpoints: [
        { line: 11, visit: 2, variables: ["limit", "count"] },
        { line: 11, visit: 3, variables: ["limit", "count"] },
        { line: 11, visit: 5, variables: ["limit", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "java-greedy-2-removals",
    prompt: {
      id: "Acara [mulai, selesai]: [1, 3], [2, 6], [3, 8], [9, 12], [7, 10]. Satu ruangan, dan acara yang hanya bersentuhan tidak bentrok. Berapa acara paling sedikit yang harus dibatalkan agar sisanya tidak bentrok?",
      en: "Events [start, end]: [1, 3], [2, 6], [3, 8], [9, 12], [7, 10]. There is one room, and events that only touch do not clash. What is the smallest number of events to cancel so that the rest do not clash?",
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
      id: "Membatalkan sesedikit mungkin sama dengan mempertahankan sebanyak mungkin. Aturan selesai paling awal mempertahankan [1, 3], [3, 8], [9, 12], yaitu 3 dari 5 acara. Jadi 2 dibatalkan.",
      en: "Cancelling as few as possible is the same as keeping as many as possible. The earliest end rule keeps [1, 3], [3, 8], [9, 12], which is 3 of 5 events. So 2 are cancelled.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "java-greedy-2-paid-events",
    prompt: {
      id: "Sekarang setiap acara punya bayaran, ditulis dalam kurung: [2, 5] (4), [5, 7] (2), [4, 10] (15). Acara yang hanya bersentuhan tidak bentrok. Tujuannya total bayaran terbesar di satu ruangan.",
      en: "Now every event has a payment, shown in parentheses: [2, 5] (4), [5, 7] (2), [4, 10] (15). Events that only touch do not clash. The goal is the largest total payment in one room.",
    },
    choices: [
      {
        prompt: { id: "Total dari aturan selesai paling awal", en: "Total from the earliest end rule" },
        options: [
          { id: "15", en: "15" },
          { id: "6", en: "6" },
          { id: "21", en: "21" },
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
      id: "Aturan itu mengambil [2, 5] dan [5, 7] dengan total 6, padahal [4, 10] sendirian bernilai 15. Menukar acara tetap menjaga jumlah acara dan tidak membuat bentrok, tetapi tidak menjaga total bayaran.",
      en: "The rule takes [2, 5] and [5, 7] for a total of 6, while [4, 10] alone is worth 15. Swapping events keeps the number of events and creates no clash, but it does not keep the total payment.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "java-greedy-2-cover-road",
    prompt: {
      id: "Jalan dari titik 0 sampai target harus ditutup seluruhnya dengan terpal. Setiap elemen pieces adalah [mulai, selesai], bulat dari 0 sampai 1000 dengan mulai ≤ selesai, dan target juga dari 0 sampai 1000. Ada paling banyak 100 elemen. Terpal boleh bertumpang tindih. Tulis fewestPieces(pieces, target) yang mengembalikan banyaknya terpal paling sedikit, atau -1 jika jalan tidak bisa ditutup. Jika target 0, hasilnya 0.",
      en: "The road from point 0 to target must be covered completely with tarps. Every element of pieces is [start, end], whole numbers from 0 to 1000 with start ≤ end, and target is also from 0 to 1000. There are at most 100 elements. Tarps may overlap. Write fewestPieces(pieces, target), which returns the smallest number of tarps, or -1 if the road cannot be covered. If target is 0, the result is 0.",
    },
    starter: `int fewestPieces(int[][] pieces, int target) {
    return 0;
}`,
    solution: `int fewestPieces(int[][] pieces, int target) {
    int reach = 0;
    int used = 0;
    while (reach < target) {
        int best = reach;
        for (int[] piece : pieces) {
            if (piece[0] <= reach && piece[1] > best) best = piece[1];
        }
        if (best == reach) return -1;
        reach = best;
        used++;
    }
    return used;
}`,
    explanation: {
      id: "Di antara semua terpal yang mulai tidak melewati titik yang sudah tertutup, ambil yang selesainya paling jauh. Terpal lain dalam kelompok itu tidak bisa memberi lebih. Jika tidak ada yang menambah jangkauan, ada celah. Memilih terpal terpanjang atau yang mulai paling awal bisa memakai terlalu banyak terpal.",
      en: "Among all tarps that start no later than the covered point, take the one that ends farthest. No other tarp of that group can give more. If none extends the reach, there is a gap. Picking the longest tarp or the earliest start can use too many tarps.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestPieces(new int[][]{{0, 4}, {4, 8}, {2, 7}}, 8)", expected: "2" },
        { call: "fewestPieces(new int[][]{{0, 2}, {3, 5}}, 5)", expected: "-1" },
        { call: "fewestPieces(new int[][]{}, 0)", expected: "0", hidden: true },
        { call: "fewestPieces(new int[][]{{0, 2}, {0, 5}, {5, 9}}, 9)", expected: "2", hidden: true },
        { call: "fewestPieces(new int[][]{{1, 5}}, 5)", expected: "-1", hidden: true },
        { call: "fewestPieces(new int[][]{{5, 7}, {2, 9}, {0, 3}, {1, 5}}, 9)", expected: "2", hidden: true },
        { call: "fewestPieces(new int[][]{{2, 9}, {0, 5}, {5, 10}}, 10)", expected: "2", hidden: true },
        { call: "fewestPieces(new int[][]{{0, 4}, {1, 8}, {4, 9}}, 9)", expected: "2", hidden: true },
        { call: "fewestPieces(new int[][]{{0, 4}, {2, 5}, {4, 9}}, 9)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-greedy-2-two-rooms-bug",
    prompt: {
      id: "Sekarang ada dua ruangan. Setiap elemen events adalah [mulai, selesai], bulat dari 0 sampai 1000 dengan mulai < selesai. Ada paling banyak 100 elemen. Acara yang hanya bersentuhan tidak bentrok. mostEvents(events) harus mengembalikan banyaknya acara paling banyak yang bisa diterima. Array kosong menghasilkan 0. Kode ini salah. Cari dan perbaiki.",
      en: "Now there are two rooms. Every element of events is [start, end], whole numbers from 0 to 1000 with start < end. There are at most 100 elements. Events that only touch do not clash. mostEvents(events) must return the largest number of events that can be accepted. An empty array gives 0. This code is wrong. Find and fix the bug.",
    },
    starter: `int mostEvents(int[][] events) {
    int[][] sorted = events.clone();
    Arrays.sort(sorted, (a, b) -> Integer.compare(a[1], b[1]));
    int first = 0;
    int second = 0;
    int count = 0;
    for (int[] event : sorted) {
        if (event[0] >= first) {
            first = event[1];
            count++;
        } else if (event[0] >= second) {
            second = event[1];
            count++;
        }
    }
    return count;
}`,
    solution: `int mostEvents(int[][] events) {
    int[][] sorted = events.clone();
    Arrays.sort(sorted, (a, b) -> Integer.compare(a[1], b[1]));
    int early = 0;
    int late = 0;
    int count = 0;
    for (int[] event : sorted) {
        if (event[0] >= late) {
            late = event[1];
            count++;
        } else if (event[0] >= early) {
            early = late;
            late = event[1];
            count++;
        }
    }
    return count;
}`,
    explanation: {
      id: "Urutan menurut waktu selesai sudah benar. Yang salah adalah pilihan ruangan. Jika kedua ruangan bisa dipakai, pilih yang baru saja kosong, yaitu yang waktu selesainya paling akhir. Ruangan yang sudah lama kosong disimpan untuk acara yang mulai lebih awal. Di solusi, late selalu tidak lebih kecil daripada early.",
      en: "Sorting by end time is right. The choice of room is wrong. If both rooms can be used, pick the one that became free last, the one with the latest end time. The room that has been free longer is kept for an event that starts earlier. In the solution late is never smaller than early.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mostEvents(new int[][]{{0, 3}, {1, 4}, {5, 6}, {3, 7}})", expected: "4" },
        { call: "mostEvents(new int[][]{{0, 1}, {1, 2}, {2, 3}})", expected: "3" },
        { call: "mostEvents(new int[][]{})", expected: "0", hidden: true },
        { call: "mostEvents(new int[][]{{0, 9}, {0, 9}, {0, 9}})", expected: "2", hidden: true },
        { call: "mostEvents(new int[][]{{0, 10}, {0, 10}, {1, 2}, {3, 4}})", expected: "3", hidden: true },
        { call: "mostEvents(new int[][]{{4, 6}})", expected: "1", hidden: true },
        { call: "mostEvents(new int[][]{{0, 5}, {5, 8}, {2, 9}})", expected: "3", hidden: true },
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
          id: "Baris 3 mengurutkan acara menurut waktu selesai: `{4, 6}`, `{3, 8}`, `{6, 9}`, `{10, 12}`. Comparator membandingkan elemen kedua, `a[1]` dan `b[1]`.\n\nVariabel `end` menyimpan waktu selesai acara terakhir yang diterima. `{4, 6}` diterima, jadi `end` menjadi 6. `{3, 8}` mulai sebelum 6 dan ditolak. `{6, 9}` mulai tepat di 6 dan diterima. `{10, 12}` juga diterima.\n\nBaris 11 mencetak `3`. Di sini acara yang hanya bersentuhan dianggap tidak bentrok, karena itu yang ditolak hanya `event[0] < end`.",
          en: "Line 3 sorts the events by end time: `{4, 6}`, `{3, 8}`, `{6, 9}`, `{10, 12}`. The comparator compares the second elements, `a[1]` and `b[1]`.\n\nThe variable `end` holds the end time of the last accepted event. `{4, 6}` is accepted, so `end` becomes 6. `{3, 8}` starts before 6 and is rejected. `{6, 9}` starts exactly at 6 and is accepted. `{10, 12}` is accepted too.\n\nLine 11 prints `3`. Here events that only touch do not clash, which is why only `event[0] < end` is rejected.",
        },
        code: `void main() {
    int[][] events = {{3, 8}, {10, 12}, {4, 6}, {6, 9}};
    Arrays.sort(events, (a, b) -> Integer.compare(a[1], b[1]));
    int end = 0;
    int count = 0;
    for (int[] event : events) {
        if (event[0] < end) continue;
        end = event[1];
        count++;
    }
    IO.println(count);
}`,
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
          id: "Perhatikan urutan: waktu selesai, bukan waktu mulai. Di comparator, pakai `Integer.compare(a[1], b[1])`. Menulis `a[1] - b[1]` bisa overflow jika angkanya sangat besar dan sangat kecil. Tentukan apakah ujung yang bersentuhan dihitung bentrok, lalu pilih `>` atau `>=` sesuai aturan itu. Perbarui `end` hanya saat acara diterima.\n\nPengurutan memakan O(n log n), dan satu kali lewat memakan O(n). Pola yang sama dipakai untuk memilih titik waktu paling sedikit yang menyentuh semua interval: urutkan menurut akhir, lalu letakkan titik di akhir interval yang belum tersentuh.\n\nSaat menelusuri dengan tangan, tulis acara yang sudah diurutkan dalam satu kolom. Di sampingnya, catat nilai `end` sebelum setiap pemeriksaan, lalu tandai diterima atau ditolak.",
          en: "Mind the order: end time, not start time. In the comparator, use `Integer.compare(a[1], b[1])`. Writing `a[1] - b[1]` can overflow when the numbers are very large and very small. Decide whether touching ends count as a clash, then choose `>` or `>=` to match. Update `end` only when an event is accepted.\n\nSorting takes O(n log n) and the single pass takes O(n). The same pattern picks the fewest time points that touch every interval: sort by end, then place a point at the end of an interval that is not touched yet.\n\nWhen you trace by hand, write the sorted events in one column. Next to it, note the value of `end` before every check, then mark accepted or rejected.",
        },
      },
    ],
  },
  questions,
};

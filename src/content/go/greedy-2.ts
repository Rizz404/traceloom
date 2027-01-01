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
    id: "go-greedy-2-start-or-end",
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
    id: "go-greedy-2-picked",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Urutan menurut waktu selesai adalah {3, 5}, {4, 6}, {5, 8}, {7, 10}, {8, 11}. {4, 6} dan {7, 10} ditolak karena mulai sebelum `end`. {5, 8} diterima karena mulai tepat saat {3, 5} selesai.",
      en: "In order of end time the events are {3, 5}, {4, 6}, {5, 8}, {7, 10}, {8, 11}. {4, 6} and {7, 10} are rejected because they start before `end`. {5, 8} is accepted because it starts exactly when {3, 5} ends.",
    },
    task: {
      type: "output",
      code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	events := [][]int{{7, 10}, {3, 5}, {8, 11}, {4, 6}, {5, 8}}
	sort.Slice(events, func(i, j int) bool {
		return events[i][1] < events[j][1]
	})
	end := 0
	for _, event := range events {
		if event[0] >= end {
			fmt.Println(event[0], event[1])
			end = event[1]
		}
	}
}`,
    },
  },
  {
    ...base,
    id: "go-greedy-2-end-trace",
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
      code: `package main

import "fmt"

func main() {
	events := [][]int{{2, 4}, {5, 7}, {6, 8}, {7, 11}}
	end := 0
	count := 0
	for i := 0; i < len(events); i++ {
		if events[i][0] >= end {
			end = events[i][1]
			count++
		}
	}
	fmt.Println(count)
}`,
      checkpoints: [
        { line: 12, visit: 2, variables: ["i", "end", "count"] },
        { line: 12, visit: 3, variables: ["i", "end", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "go-greedy-2-proof",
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
    id: "go-greedy-2-chain-cost",
    prompt: {
      id: "work(n) membuat acara {i, i + 4} untuk i = 0 sampai n - 1, lalu menjalankan greedy. Hitung hanya pemanggilan fmt.Println(): satu per acara yang diperiksa dan satu per acara yang diambil. Berapa jumlahnya untuk n = 11, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds the events {i, i + 4} for i = 0 to n - 1, then runs the greedy. Count only the fmt.Println() calls: one per event checked and one per event taken. How many are there for n = 11, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Semua n acara diperiksa. Yang diambil mulai di 0, 4, 8, dan seterusnya, sebanyak floor((n + 3) / 4). Totalnya n + floor((n + 3) / 4), tumbuh linear karena data sudah terurut.",
      en: "All n events are checked. The ones taken start at 0, 4, 8 and so on, floor((n + 3) / 4) of them. The total is n + floor((n + 3) / 4), linear because the data is already sorted.",
    },
    task: {
      type: "complexity",
      code: `func work(n int) {
	events := make([][2]int, n)
	for i := range events {
		events[i] = [2]int{i, i + 4}
	}
	end := 0
	for _, event := range events {
		fmt.Println("check", event[0])
		if event[0] >= end {
			fmt.Println("take", event[0])
			end = event[1]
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
    id: "go-greedy-2-fewest-checks",
    prompt: {
      id: "Setiap elemen shifts adalah {mulai, selesai} dari satu shift, dengan mulai ≤ selesai. Waktu berupa bilangan bulat dari -1000 sampai 1000, dan ada paling banyak 100 shift. Seorang pengawas datang pada beberapa waktu tertentu. Sebuah shift terperiksa jika ada kunjungan pada waktu t dengan mulai ≤ t ≤ selesai. Tulis fewestVisits(shifts) yang mengembalikan banyaknya kunjungan paling sedikit agar semua shift terperiksa. Slice kosong menghasilkan 0. Package `sort` dan `slices` bisa dipakai tanpa import.",
      en: "Every element of shifts is {start, end} of one shift, with start ≤ end. Times are whole numbers from -1000 to 1000, and there are at most 100 shifts. An inspector visits at certain times. A shift is checked if some visit happens at a time t with start ≤ t ≤ end. Write fewestVisits(shifts), which returns the smallest number of visits that checks every shift. An empty slice gives 0. The `sort` and `slices` packages work without an import.",
    },
    starter: `func fewestVisits(shifts [][]int) int {
	return 0
}`,
    solution: `func fewestVisits(shifts [][]int) int {
	sorted := slices.Clone(shifts)
	sort.Slice(sorted, func(i, j int) bool {
		return sorted[i][1] < sorted[j][1]
	})
	visits := 0
	last := 0
	for _, shift := range sorted {
		if visits == 0 || shift[0] > last {
			visits++
			last = shift[1]
		}
	}
	return visits
}`,
    explanation: {
      id: "Urutkan menurut waktu selesai, lalu datang selambat mungkin, yaitu di akhir shift pertama yang belum terperiksa. Kunjungan itu mencakup shift lain sebanyak mungkin. Karena ujung termasuk, kunjungan baru hanya perlu jika `shift[0] > last`. Cek `visits == 0` diperlukan karena waktu bisa negatif, jadi nilai awal 0 untuk `last` tidak aman.",
      en: "Sort by end time, then visit as late as possible, at the end of the first unchecked shift. That visit covers as many other shifts as it can. Since the ends are included, a new visit is needed only if `shift[0] > last`. The `visits == 0` check is needed because times can be negative, so the initial 0 of `last` is not safe on its own.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestVisits([][]int{{1, 4}, {2, 5}, {6, 8}})", expected: "2" },
        { call: "fewestVisits([][]int{{1, 9}, {2, 3}, {5, 6}})", expected: "2" },
        { call: "fewestVisits([][]int{})", expected: "0", hidden: true },
        { call: "fewestVisits([][]int{{0, 0}})", expected: "1", hidden: true },
        { call: "fewestVisits([][]int{{1, 2}, {2, 3}, {1, 2}})", expected: "1", hidden: true },
        { call: "fewestVisits([][]int{{-5, -3}, {-4, -1}, {0, 2}})", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-greedy-2-touching",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [7, 10, 12, 15],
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
          code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	events := [][]int{{${r}, ${s}}, {${s + 1}, ${u}}, {1, ${p}}, {${p}, ${r}}}
	sort.Slice(events, func(i, j int) bool {
		return events[i][1] < events[j][1]
	})
	end := 0
	for _, event := range events {
		if event[0] > end {
			fmt.Println(event[0], event[1])
			end = event[1]
		}
	}
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-greedy-2-end-always",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [5, 8, 10, 1],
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
          code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	events := [][]int{{${s + gap}, ${s + gap + 2}}, {${p - 1}, ${r}}, {1, ${p}}, {${r - 1}, ${s}}}
	sort.Slice(events, func(i, j int) bool {
		return events[i][1] < events[j][1]
	})
	end := 0
	for _, event := range events {
		if event[0] >= end {
			fmt.Println(event[0], event[1])
		}
		end = event[1]
	}
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-greedy-2-idle-gaps",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    ...varying(
      [1, 7, 2, 3],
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
          code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	events := [][]int{{${a + g}, ${a + g + 2}}, {${s}, ${a}}, {${a + g + 2 + h}, ${a + g + h + 5}}, {${a - 1}, ${a + g + 1}}}
	sort.Slice(events, func(i, j int) bool {
		return events[i][1] < events[j][1]
	})
	end := 0
	for _, event := range events {
		if event[0] >= end {
			fmt.Println(event[0] - end)
			end = event[1]
		}
	}
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-greedy-2-shortest-trace",
    prompt: {
      id: "Program ini memilih acara yang paling pendek lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program picks the shortest event first. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "{8, 11} diambil pertama karena paling pendek, lalu {20, 24}. {3, 9} dan {10, 17} sama-sama bentrok dengan {8, 11}, jadi count berhenti di 2. Padahal {3, 9}, {10, 17}, dan {20, 24} bisa diambil bertiga. Satu acara pendek di tengah menghalangi dua acara sekaligus.",
      en: "{8, 11} is taken first because it is the shortest, then {20, 24}. {3, 9} and {10, 17} both clash with {8, 11}, so count stops at 2. Yet {3, 9}, {10, 17} and {20, 24} can all be taken. One short event in the middle blocks two events at once.",
    },
    task: {
      type: "trace",
      code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	events := [][]int{{3, 9}, {20, 24}, {10, 17}, {8, 11}}
	sort.Slice(events, func(i, j int) bool {
		return events[i][1]-events[i][0] < events[j][1]-events[j][0]
	})
	taken := [][]int{}
	for _, event := range events {
		free := true
		for _, other := range taken {
			if event[0] < other[1] && other[0] < event[1] {
				free = false
			}
		}
		if free {
			taken = append(taken, event)
		}
		count := len(taken)
		fmt.Println(count)
	}
}`,
      checkpoints: [
        { line: 24, visit: 2, variables: ["free", "count"] },
        { line: 24, visit: 3, variables: ["free", "count"] },
        { line: 24, visit: 4, variables: ["free", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "go-greedy-2-latest-start",
    prompt: {
      id: "Program ini bekerja mundur: acara yang mulai paling akhir diperiksa lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program works backwards: the event that starts last is checked first. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "{10, 14} diambil, jadi limit menjadi 10. {9, 15} selesai setelah limit dan ditolak. {6, 9} diambil, {4, 7} ditolak, lalu {2, 3} diambil. Ini cermin dari aturan selesai paling awal: memilih mulai paling akhir menyisakan waktu paling banyak di depannya.",
      en: "{10, 14} is taken, so limit becomes 10. {9, 15} ends after limit and is rejected. {6, 9} is taken, {4, 7} is rejected, then {2, 3} is taken. This mirrors the earliest end rule: taking the latest start leaves the most time before it.",
    },
    task: {
      type: "trace",
      code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	events := [][]int{{6, 9}, {2, 3}, {10, 14}, {4, 7}, {9, 15}}
	sort.Slice(events, func(i, j int) bool {
		return events[i][0] > events[j][0]
	})
	limit := 100
	count := 0
	for _, event := range events {
		if event[1] <= limit {
			limit = event[0]
			count++
		}
		fmt.Println(limit)
	}
}`,
      checkpoints: [
        { line: 20, visit: 2, variables: ["limit", "count"] },
        { line: 20, visit: 3, variables: ["limit", "count"] },
        { line: 20, visit: 5, variables: ["limit", "count"] },
      ],
    },
  },
  {
    ...base,
    id: "go-greedy-2-removals",
    prompt: {
      id: "Acara [mulai, selesai]: [1, 4], [3, 6], [4, 8], [7, 9], [2, 11], [8, 12]. Satu ruangan, dan acara yang hanya bersentuhan tidak bentrok. Berapa acara paling sedikit yang harus dibatalkan agar sisanya tidak bentrok?",
      en: "Events [start, end]: [1, 4], [3, 6], [4, 8], [7, 9], [2, 11], [8, 12]. There is one room, and events that only touch do not clash. What is the smallest number of events to cancel so that the rest do not clash?",
    },
    choices: [
      {
        prompt: { id: "Acara yang dibatalkan", en: "Events cancelled" },
        options: [
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Membatalkan sesedikit mungkin sama dengan mempertahankan sebanyak mungkin. Aturan selesai paling awal mempertahankan [1, 4], [4, 8], [8, 12], yaitu 3 dari 6 acara. Jadi 3 dibatalkan.",
      en: "Cancelling as few as possible is the same as keeping as many as possible. The earliest end rule keeps [1, 4], [4, 8], [8, 12], which is 3 of 6 events. So 3 are cancelled.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "go-greedy-2-paid-events",
    prompt: {
      id: "Sekarang setiap acara punya bayaran, ditulis dalam kurung: [1, 5] (5), [5, 8] (3), [4, 9] (12). Acara yang hanya bersentuhan tidak bentrok. Tujuannya total bayaran terbesar di satu ruangan.",
      en: "Now every event has a payment, shown in parentheses: [1, 5] (5), [5, 8] (3), [4, 9] (12). Events that only touch do not clash. The goal is the largest total payment in one room.",
    },
    choices: [
      {
        prompt: { id: "Total dari aturan selesai paling awal", en: "Total from the earliest end rule" },
        options: [
          { id: "12", en: "12" },
          { id: "8", en: "8" },
          { id: "20", en: "20" },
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
      id: "Aturan itu mengambil [1, 5] dan [5, 8] dengan total 8, padahal [4, 9] sendirian bernilai 12. Menukar acara tetap menjaga jumlah acara dan tidak membuat bentrok, tetapi tidak menjaga total bayaran.",
      en: "The rule takes [1, 5] and [5, 8] for a total of 8, while [4, 9] alone is worth 12. Swapping events keeps the number of events and creates no clash, but it does not keep the total payment.",
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "go-greedy-2-cover-road",
    prompt: {
      id: "Jalan dari titik 0 sampai target harus ditutup seluruhnya dengan terpal. Setiap elemen pieces adalah [mulai, selesai], bulat dari 0 sampai 1000 dengan mulai ≤ selesai, dan target juga dari 0 sampai 1000. Ada paling banyak 100 elemen. Terpal boleh bertumpang tindih. Tulis fewestPieces(pieces, target) yang mengembalikan banyaknya terpal paling sedikit, atau -1 jika jalan tidak bisa ditutup. Jika target 0, hasilnya 0.",
      en: "The road from point 0 to target must be covered completely with tarps. Every element of pieces is [start, end], whole numbers from 0 to 1000 with start ≤ end, and target is also from 0 to 1000. There are at most 100 elements. Tarps may overlap. Write fewestPieces(pieces, target), which returns the smallest number of tarps, or -1 if the road cannot be covered. If target is 0, the result is 0.",
    },
    starter: `func fewestPieces(pieces [][]int, target int) int {
	return 0
}`,
    solution: `func fewestPieces(pieces [][]int, target int) int {
	reach := 0
	used := 0
	for reach < target {
		best := reach
		for _, piece := range pieces {
			if piece[0] <= reach && piece[1] > best {
				best = piece[1]
			}
		}
		if best == reach {
			return -1
		}
		reach = best
		used++
	}
	return used
}`,
    explanation: {
      id: "Di antara semua terpal yang mulai tidak melewati titik yang sudah tertutup, ambil yang selesainya paling jauh. Terpal lain dalam kelompok itu tidak bisa memberi lebih. Jika tidak ada yang menambah jangkauan, ada celah. Memilih terpal terpanjang atau yang mulai paling awal bisa memakai terlalu banyak terpal.",
      en: "Among all tarps that start no later than the covered point, take the one that ends farthest. No other tarp of that group can give more. If none extends the reach, there is a gap. Picking the longest tarp or the earliest start can use too many tarps.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestPieces([][]int{{0, 4}, {4, 8}, {2, 7}}, 8)", expected: "2" },
        { call: "fewestPieces([][]int{{0, 2}, {3, 5}}, 5)", expected: "-1" },
        { call: "fewestPieces([][]int{}, 0)", expected: "0", hidden: true },
        { call: "fewestPieces([][]int{{0, 2}, {0, 5}, {5, 9}}, 9)", expected: "2", hidden: true },
        { call: "fewestPieces([][]int{{1, 5}}, 5)", expected: "-1", hidden: true },
        { call: "fewestPieces([][]int{{5, 7}, {2, 9}, {0, 3}, {1, 5}}, 9)", expected: "2", hidden: true },
        { call: "fewestPieces([][]int{{2, 9}, {0, 5}, {5, 10}}, 10)", expected: "2", hidden: true },
        { call: "fewestPieces([][]int{{0, 4}, {1, 8}, {4, 9}}, 9)", expected: "2", hidden: true },
        { call: "fewestPieces([][]int{{0, 4}, {2, 5}, {4, 9}}, 9)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-greedy-2-two-rooms-bug",
    prompt: {
      id: "Sekarang ada dua ruangan. Setiap elemen events adalah [mulai, selesai], bulat dari 0 sampai 1000 dengan mulai < selesai. Ada paling banyak 100 elemen. Acara yang hanya bersentuhan tidak bentrok. mostEvents(events) harus mengembalikan banyaknya acara paling banyak yang bisa diterima. Slice kosong menghasilkan 0. Package `sort` dan `slices` bisa dipakai tanpa import. Kode ini salah. Cari dan perbaiki.",
      en: "Now there are two rooms. Every element of events is [start, end], whole numbers from 0 to 1000 with start < end. There are at most 100 elements. Events that only touch do not clash. mostEvents(events) must return the largest number of events that can be accepted. An empty slice gives 0. The `sort` and `slices` packages work without an import. This code is wrong. Find and fix the bug.",
    },
    starter: `func mostEvents(events [][]int) int {
	sorted := slices.Clone(events)
	sort.Slice(sorted, func(i, j int) bool {
		return sorted[i][1] < sorted[j][1]
	})
	first := 0
	second := 0
	count := 0
	for _, event := range sorted {
		if event[0] >= first {
			first = event[1]
			count++
		} else if event[0] >= second {
			second = event[1]
			count++
		}
	}
	return count
}`,
    solution: `func mostEvents(events [][]int) int {
	sorted := slices.Clone(events)
	sort.Slice(sorted, func(i, j int) bool {
		return sorted[i][1] < sorted[j][1]
	})
	early := 0
	late := 0
	count := 0
	for _, event := range sorted {
		if event[0] >= late {
			late = event[1]
			count++
		} else if event[0] >= early {
			early = late
			late = event[1]
			count++
		}
	}
	return count
}`,
    explanation: {
      id: "Urutan menurut waktu selesai sudah benar. Yang salah adalah pilihan ruangan. Jika kedua ruangan bisa dipakai, pilih yang baru saja kosong, yaitu yang waktu selesainya paling akhir. Ruangan yang sudah lama kosong disimpan untuk acara yang mulai lebih awal. Di solusi, late selalu tidak lebih kecil daripada early.",
      en: "Sorting by end time is right. The choice of room is wrong. If both rooms can be used, pick the one that became free last, the one with the latest end time. The room that has been free longer is kept for an event that starts earlier. In the solution late is never smaller than early.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mostEvents([][]int{{0, 3}, {1, 4}, {5, 6}, {3, 7}})", expected: "4" },
        { call: "mostEvents([][]int{{0, 1}, {1, 2}, {2, 3}})", expected: "3" },
        { call: "mostEvents([][]int{})", expected: "0", hidden: true },
        { call: "mostEvents([][]int{{0, 9}, {0, 9}, {0, 9}})", expected: "2", hidden: true },
        { call: "mostEvents([][]int{{0, 10}, {0, 10}, {1, 2}, {3, 4}})", expected: "3", hidden: true },
        { call: "mostEvents([][]int{{4, 6}})", expected: "1", hidden: true },
        { call: "mostEvents([][]int{{0, 5}, {5, 8}, {2, 9}})", expected: "3", hidden: true },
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
          id: "Baris 10 mengurutkan acara menurut waktu selesai: `{4, 6}`, `{3, 8}`, `{6, 9}`, `{10, 12}`. Function di `sort.Slice` membandingkan elemen kedua, `events[i][1]` dan `events[j][1]`.\n\nVariabel `end` menyimpan waktu selesai acara terakhir yang diterima. `{4, 6}` diterima, jadi `end` menjadi 6. `{3, 8}` mulai sebelum 6 dan ditolak. `{6, 9}` mulai tepat di 6 dan diterima. `{10, 12}` juga diterima.\n\nBaris 22 mencetak `3`. Di sini acara yang hanya bersentuhan dianggap tidak bentrok, karena itu yang ditolak hanya `event[0] < end`.",
          en: "Line 10 sorts the events by end time: `{4, 6}`, `{3, 8}`, `{6, 9}`, `{10, 12}`. The function given to `sort.Slice` compares the second elements, `events[i][1]` and `events[j][1]`.\n\nThe variable `end` holds the end time of the last accepted event. `{4, 6}` is accepted, so `end` becomes 6. `{3, 8}` starts before 6 and is rejected. `{6, 9}` starts exactly at 6 and is accepted. `{10, 12}` is accepted too.\n\nLine 22 prints `3`. Here events that only touch do not clash, which is why only `event[0] < end` is rejected.",
        },
        code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	events := [][]int{{3, 8}, {10, 12}, {4, 6}, {6, 9}}
	sort.Slice(events, func(i, j int) bool {
		return events[i][1] < events[j][1]
	})
	end := 0
	count := 0
	for _, event := range events {
		if event[0] < end {
			continue
		}
		end = event[1]
		count++
	}
	fmt.Println(count)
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
          id: "Perhatikan urutan: waktu selesai, bukan waktu mulai. Di function `sort.Slice`, bandingkan dengan `<`, karena hasilnya harus `bool`. Ingat juga bahwa `sort.Slice` mengubah urutan slice aslinya. Tentukan apakah ujung yang bersentuhan dihitung bentrok, lalu pilih `>` atau `>=` sesuai aturan itu. Perbarui `end` hanya saat acara diterima.\n\nPengurutan memakan O(n log n), dan satu kali lewat memakan O(n). Pola yang sama dipakai untuk memilih titik waktu paling sedikit yang menyentuh semua interval: urutkan menurut akhir, lalu letakkan titik di akhir interval yang belum tersentuh.\n\nSaat menelusuri dengan tangan, tulis acara yang sudah diurutkan dalam satu kolom. Di sampingnya, catat nilai `end` sebelum setiap pemeriksaan, lalu tandai diterima atau ditolak.",
          en: "Mind the order: end time, not start time. In the `sort.Slice` function, compare with `<`, because the result must be a `bool`. Also remember that `sort.Slice` changes the order of the original slice. Decide whether touching ends count as a clash, then choose `>` or `>=` to match. Update `end` only when an event is accepted.\n\nSorting takes O(n log n) and the single pass takes O(n). The same pattern picks the fewest time points that touch every interval: sort by end, then place a point at the end of an interval that is not touched yet.\n\nWhen you trace by hand, write the sorted events in one column. Next to it, note the value of `end` before every check, then mark accepted or rejected.",
        },
      },
    ],
  },
  questions,
};

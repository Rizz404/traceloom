import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "space-complexity-1" };
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};
const slots = {
  id: "Setiap fmt.Println() menandai satu angka yang dimasukkan ke slice dan tetap disimpan. Hitung pemanggilan fmt.Println() saat work(n) dipanggil sekali.",
  en: "Every fmt.Println() marks one number that is put into a slice and kept. Count the fmt.Println() calls when work(n) is called once.",
};
const extra = {
  id: "Memori tambahan adalah memori yang dibuat function selain input. Output yang dibuat function ikut dihitung.",
  en: "Extra memory is the memory the function creates besides its input. Output that the function creates counts too.",
};
const growth = [
  { id: "Konstan", en: "Constant" },
  { id: "Linear (sebanding dengan n)", en: "Linear (in proportion to n)" },
  { id: "Kuadratik (sebanding dengan n²)", en: "Quadratic (in proportion to n²)" },
];

export const spaceComplexity1: LevelContent = {
  lesson: {
    level: "space-complexity-1",
    sections: [
      {
        title: { id: "Memori juga punya biaya", en: "Memory has a cost too" },
        body: {
          id: "Bayangkan kamu memasak. Bahan yang dibawakan tamu adalah input. Meja kerja, mangkuk, dan wadah yang kamu ambil sendiri adalah memori tambahan. Kita ingin tahu berapa banyak wadah yang dibutuhkan saat bahannya semakin banyak.\n\nSpace complexity membahas bagaimana pemakaian memori tumbuh saat ukuran input `n` membesar. Di level ini kita menghitung memori tambahan, yaitu yang dibuat program selain input. Output yang dibuat function juga kita hitung.\n\nKita tidak menghitung byte. Kita menghitung slot: satu variabel angka adalah satu slot, dan setiap elemen array atau slice adalah satu slot.",
          en: "Imagine you are cooking. The ingredients your guests bring are the input. The table, bowls and containers you take out yourself are the extra memory. We want to know how many containers you need when there are more ingredients.\n\nSpace complexity is about how memory use grows as the input size `n` gets bigger. At this level we count extra memory, which is what the program creates besides the input. Output that a function creates counts too.\n\nWe do not count bytes. We count slots: one number variable is one slot, and every element of an array or slice is one slot.",
        },
      },
      {
        title: { id: "Konstan dan linear", en: "Constant and linear" },
        body: {
          id: "Di program ini `total` di baris 7 dan `i` di baris 8 tetap dua variabel, berapa pun `n`. Nilainya berubah, tetapi jumlah slotnya tidak. Itu memori konstan.\n\nSlice `squares` berbeda. Slice adalah daftar yang bisa bertambah panjang. Baris 14 menambahkan satu elemen di setiap putaran dengan `append`, yang menaruh nilai di akhir slice. Untuk `n` = 4, isinya menjadi `[1 4 9 16]`. Untuk `n` = 1000, isinya 1000 elemen. Memorinya linear.\n\nKalau kamu hanya butuh totalnya, slice itu tidak perlu dibuat. Jumlahkan saja langsung di `total`, dan memorinya kembali konstan.",
          en: "In this program `total` on line 7 and `i` on line 8 stay two variables, whatever `n` is. Their values change, but the number of slots does not. That is constant memory.\n\nThe slice `squares` is different. A slice is a list that can grow. Line 14 adds one element on every turn with `append`, which puts a value at the end of the slice. For `n` = 4 it becomes `[1 4 9 16]`. For `n` = 1000 it holds 1000 elements. Its memory is linear.\n\nIf you only need the total, you do not need that slice. Add straight into `total`, and the memory is constant again.",
        },
        code: `package main

import "fmt"

func main() {
	n := 4
	total := 0
	for i := 1; i <= n; i++ {
		total += i * i
	}
	fmt.Println(total)
	squares := []int{}
	for i := 1; i <= n; i++ {
		squares = append(squares, i*i)
	}
	fmt.Println(squares)
}`,
      },
      {
        title: { id: "Grid tumbuh kuadratik", en: "A grid grows quadratically" },
        body: {
          id: "Slice bisa berisi slice lain. `make([]int, n)` membuat slice berisi `n` angka 0. Program ini membuat `n` baris dengan `make`, dan setiap baris berisi `n` angka. Untuk `n` = 3 ada 9 angka. Untuk `n` = 100 ada 10000 angka. Memorinya sebanding dengan `n²`.\n\nIni terjadi karena semua baris tetap disimpan di `grid`. Kalau setiap baris dibuat sendiri lalu dibuang setelah dipakai, hanya satu baris yang dibutuhkan pada satu waktu, dan memorinya linear.",
          en: "A slice can hold other slices. `make([]int, n)` creates a slice of `n` zeros. This program makes `n` rows with `make`, and every row holds `n` numbers. For `n` = 3 there are 9 numbers. For `n` = 100 there are 10000 numbers. The memory is in proportion to `n²`.\n\nThis happens because every row stays stored in `grid`. If each row were made on its own and thrown away after use, only one row would be needed at a time, and the memory would be linear.",
        },
        code: `package main

import "fmt"

func main() {
	n := 3
	grid := make([][]int, n)
	for r := 0; r < n; r++ {
		grid[r] = make([]int, n)
		for c := 0; c < n; c++ {
			grid[r][c] = r + c
		}
	}
	fmt.Println(grid)
}`,
      },
      {
        title: { id: "Puncak, bukan total", en: "Peak, not total" },
        body: {
          id: "Yang penting adalah memori terbanyak yang dibutuhkan pada saat yang sama. Ini disebut memori puncak. Total semua yang pernah dibuat bukan ukurannya.\n\nMisalnya sebuah loop berjalan `n` kali, dan setiap putaran membuat slice berisi 5 angka yang tidak disimpan lagi setelah putaran selesai. Secara total dibuat `5n` slot, tetapi yang dibutuhkan bersamaan tidak bertambah saat `n` membesar. Slice lama boleh dibersihkan oleh Go. Memori puncaknya konstan.\n\nSama seperti piring: satu piring yang dicuci lalu dipakai lagi cukup untuk banyak porsi.",
          en: "What matters is the most memory needed at the same moment. This is called peak memory. The total of everything ever created is not the measure.\n\nSay a loop runs `n` times, and every turn makes a slice of 5 numbers that is no longer kept after the turn ends. In total `5n` slots are created, but the number needed at the same time does not grow with `n`. Go is free to clean up the old slices. The peak memory is constant.\n\nIt is like plates: one plate that you wash and use again is enough for many servings.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Pertama, tentukan apa inputnya dan apa `n`. Kedua, cari semua yang dibuat program, termasuk salinan dari `slices.Clone(xs)`. Potongan seperti `xs[1:]`, yaitu semua elemen kecuali yang pertama, tidak menyalin apa pun: ia memakai array yang sama. Ketiga, tanyakan apakah jumlah slotnya bergantung pada `n`. Keempat, cek apakah semuanya hidup bersamaan.\n\nKesalahan yang sering terjadi: menganggap satu nama slice berarti satu slot, ikut menghitung input sebagai memori tambahan, dan menyamakan memori dengan waktu. Loop yang panjang bisa saja hanya memakai memori konstan.",
          en: "First, decide what the input is and what `n` is. Second, find everything the program creates, including copies made by `slices.Clone(xs)`. A slice expression such as `xs[1:]`, everything except the first element, copies nothing: it uses the same array. Third, ask whether the number of slots depends on `n`. Fourth, check whether all of it is alive at the same time.\n\nCommon mistakes: thinking that one slice name means one slot, counting the input as extra memory, and treating memory like time. A long loop can still use only constant memory.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-space-complexity-1-total",
      prompt: { id: `n adalah panjang xs. ${extra.id}`, en: `n is the length of xs. ${extra.en}` },
      code: `package main

func total(xs []int) int {
	result := 0
	for _, x := range xs {
		result += x
	}
	return result
}

func main() {}`,
      choices: [{ prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" }, options: growth }],
      explanation: {
        id: "Function ini hanya membuat result dan x, berapa pun panjang xs. Jadi memori tambahannya konstan. Waktunya linear, tetapi waktu dan memori adalah dua hal yang berbeda.",
        en: "The function only creates result and x, however long xs is. So its extra memory is constant. Its time is linear, but time and memory are two different things.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-space-complexity-1-threes",
      prompt: {
        id: "append menambahkan satu nilai di akhir slice. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "append adds one value to the end of a slice. Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      explanation: {
        id: "Setiap kelipatan 3 menambah satu slot ke threes, sedangkan i tetap satu variabel yang nilainya diganti. Semakin besar n, semakin panjang slice-nya.",
        en: "Every multiple of 3 adds one slot to threes, while i stays a single variable whose value is replaced. The bigger n is, the longer the slice gets.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	n := 10
	threes := []int{}
	for i := 1; i <= n; i++ {
		if i%3 == 0 {
			threes = append(threes, i)
		}
	}
	fmt.Println(len(threes))
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["i", "threes"] },
          { line: 10, visit: 2, variables: ["i", "threes"] },
          { line: 10, visit: 3, variables: ["i", "threes"] },
        ],
      },
    },
    {
      ...base,
      id: "go-space-complexity-1-tripled",
      prompt: { id: `n adalah panjang xs. ${extra.id}`, en: `n is the length of xs. ${extra.en}` },
      code: `package main

func tripled(xs []int) []int {
	result := make([]int, len(xs))
	for i, x := range xs {
		result[i] = x * 3
	}
	return result
}

func main() {}`,
      choices: [{ prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" }, options: [growth[2], growth[0], growth[1]] }],
      explanation: {
        id: "result punya satu slot untuk setiap elemen xs, jadi memorinya linear. Satu nama variabel tidak berarti memorinya konstan. Yang dihitung adalah isi slice-nya.",
        en: "result has one slot for every element of xs, so the memory is linear. One variable name does not mean constant memory. What counts is what the slice holds.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-space-complexity-1-peak",
      prompt: {
        id: "Tulis semua output program. box = box[:len(box)-1] membuang nilai terakhir dengan memendekkan slice. max(a, b) memberi angka yang lebih besar.",
        en: "Write everything the program prints. box = box[:len(box)-1] drops the last value by making the slice shorter. max(a, b) gives the larger number.",
      },
      explanation: {
        id: "Slice terisi sampai 4 nilai, lalu tiga nilai dibuang, lalu satu nilai ditambahkan. Panjang akhirnya 2, tetapi puncaknya 4. Total 5 nilai yang pernah ditambahkan bukan memori puncak, karena nilai yang sudah dibuang tidak dibutuhkan bersamaan.",
        en: "The slice fills up to 4 values, then three values are dropped, then one is added. The final length is 2, but the peak is 4. The 5 values added in total are not the peak memory, because dropped values are not needed at the same time.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

var box = []int{}
var peak = 0

func add(x int) {
	box = append(box, x)
	peak = max(peak, len(box))
}

func main() {
	add(1)
	add(2)
	add(3)
	add(4)
	box = box[:len(box)-1]
	box = box[:len(box)-1]
	box = box[:len(box)-1]
	add(5)
	fmt.Println(len(box))
	fmt.Println(peak)
}`,
      },
    },
    {
      ...base,
      id: "go-space-complexity-1-grid",
      prompt: { id: `n adalah angka input. ${extra.id}`, en: `n is the input number. ${extra.en}` },
      code: `package main

func grid(n int) [][]int {
	rows := make([][]int, n)
	for i := range rows {
		rows[i] = make([]int, n)
	}
	return rows
}

func main() {}`,
      choices: [
        {
          prompt: { id: "Jumlah angka 0 yang tersimpan saat n = 6", en: "Number of zeros stored when n = 6" },
          options: [
            { id: "36", en: "36" },
            { id: "6", en: "6" },
            { id: "12", en: "12" },
          ],
        },
        { prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" }, options: growth },
      ],
      explanation: {
        id: "Ada n baris dan setiap baris punya n slot, jadi n x n = 36 angka saat n = 6. Semua baris tetap tersimpan di rows, jadi semua slot itu hidup bersamaan. Karena itu memorinya kuadratik.",
        en: "There are n rows and every row has n slots, so n x n = 36 numbers when n = 6. All rows stay stored in rows, so all those slots are alive together. That is why the memory is quadratic.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "go-space-complexity-1-peak-size",
      prompt: {
        id: "changes berisi perubahan banyaknya kotak di gudang: angka positif berarti kotak masuk, negatif berarti keluar. Gudang mulai kosong. Tulis peakSize(changes) yang mengembalikan jumlah kotak terbanyak yang pernah ada bersamaan. Jika changes kosong, kembalikan 0. Jumlah kotak tidak pernah negatif dan muat dalam int. Gunakan beberapa variabel saja, tanpa slice baru.",
        en: "changes holds the changes in the number of boxes in a warehouse: a positive number means boxes come in, a negative one means boxes leave. The warehouse starts empty. Write peakSize(changes), which returns the largest number of boxes present at the same time. If changes is empty, return 0. The number of boxes never goes below zero and fits in an int. Use only a few variables, without a new slice.",
      },
      starter: `func peakSize(changes []int) int {
	return 0
}`,
      solution: `func peakSize(changes []int) int {
	size, peak := 0, 0
	for _, change := range changes {
		size += change
		peak = max(peak, size)
	}
	return peak
}`,
      explanation: {
        id: "Simpan jumlah saat ini dan puncaknya, lalu perbarui puncak setelah setiap perubahan. Menjumlahkan semua angka positif memberi total yang pernah masuk, bukan puncaknya. Beberapa variabel cukup, jadi memori tambahannya konstan.",
        en: "Keep the current size and the peak, and update the peak after every change. Adding all positive numbers gives the total that ever came in, not the peak. A few variables are enough, so the extra memory is constant.",
      },
      task: {
        type: "code",
        tests: [
          { call: "peakSize([]int{4, 3, -5, 2})", expected: "7" },
          { call: "peakSize([]int{3, -3, 5})", expected: "5" },
          { call: "peakSize([]int{})", expected: "0", hidden: true },
          { call: "peakSize([]int{6, -6, 6, -6})", expected: "6", hidden: true },
          { call: "peakSize([]int{2, 2, 2})", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-space-complexity-1-stairs",
      prompt: {
        id: `${slots.id} Berapa jumlahnya untuk n = 5, apa rumusnya, dan bagaimana memorinya tumbuh?`,
        en: `${slots.en} How many are there for n = 5, what is the formula, and how does the memory grow?`,
      },
      explanation: {
        id: "Baris ke-r menyimpan r angka, jadi totalnya 1 + 2 + ... + n = n(n+1)/2, yaitu 15 untuk n = 5. Semua baris disimpan di rows. Memorinya kuadratik walaupun bentuknya segitiga, bukan persegi.",
        en: "Row r stores r numbers, so the total is 1 + 2 + ... + n = n(n+1)/2, which is 15 for n = 5. All rows are kept in rows. The memory is quadratic even though the shape is a triangle, not a square.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	rows := [][]int{}
	for r := 1; r <= n; r++ {
		row := []int{}
		for c := 0; c < r; c++ {
			row = append(row, c)
			fmt.Println("slot")
		}
		rows = append(rows, row)
	}
}`,
        call: "work(n)",
        n: 5,
        formula: "n(n+1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "go-space-complexity-1-narrow",
      prompt: {
        id: `${slots.id} Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana memorinya tumbuh?`,
        en: `${slots.en} How many are there for n = 8, what is the formula, and how does the memory grow?`,
      },
      ...varying(
        [5, 2],
        (int) => [int(2, 6), int(1, 5)],
        ([width, extraSlots]) => ({
          explanation: {
            id: `Setiap baris hanya menyimpan ${width} angka, berapa pun n, jadi ${width}n. Slice header selalu berisi ${extraSlots}. Totalnya ${width * 8 + extraSlots} untuk n = 8. Slice di dalam slice tidak otomatis kuadratik.`,
            en: `Every row stores only ${width} numbers, whatever n is, so ${width}n. The header slice always holds ${extraSlots}. The total is ${width * 8 + extraSlots} for n = 8. A slice inside a slice is not automatically quadratic.`,
          },
          task: {
            type: "complexity",
            code: `func work(n int) {
	header := make([]int, ${extraSlots})
	for h := range header {
		header[h] = h
		fmt.Println("slot")
	}
	rows := make([][]int, n)
	for r := 0; r < n; r++ {
		rows[r] = make([]int, ${width})
		for c := 0; c < ${width}; c++ {
			rows[r][c] = c
			fmt.Println("slot")
		}
	}
}`,
            call: "work(n)",
            n: 8,
            formula: `${width}n+${extraSlots}`,
            growth: "linear",
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-space-complexity-1-temporary",
      prompt: predict,
      ...varying(
        [9, 4],
        (int) => [int(5, 12), int(3, 7)],
        ([turns, size]) => ({
          explanation: {
            id: `Setiap putaran membuat slice temp baru berisi ${size} angka, lalu slice itu tidak disimpan lagi. Total slot yang dibuat ${turns} x ${size} = ${turns * size}, tetapi yang dibutuhkan bersamaan hanya ${size}. Memori puncak tidak bertambah saat putarannya makin banyak.`,
            en: `Every turn makes a new temp slice of ${size} numbers, and that slice is not kept afterwards. ${turns} x ${size} = ${turns * size} slots are created in total, but only ${size} are needed at the same time. The peak memory does not grow with more turns.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	created := 0
	peak := 0
	for t := 0; t < ${turns}; t++ {
		temp := make([]int, ${size})
		created += len(temp)
		peak = max(peak, len(temp))
	}
	fmt.Println(created)
	fmt.Println(peak)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-space-complexity-1-recent",
      prompt: {
        id: "recent = recent[1:] membuang nilai pertama dari slice. Tulis semua output program.",
        en: "recent = recent[1:] drops the first value of the slice. Write everything the program prints.",
      },
      ...varying(
        [9, 5],
        (int) => [int(5, 12), int(2, 6)],
        ([n, m]) => ({
          explanation: {
            id: `Setiap kali panjangnya menjadi 4, nilai terlama dibuang. Di akhir tersisa tiga nilai terbaru: ${(n - 2) * m}, ${(n - 1) * m}, ${n * m}. Berapa pun n, slice tidak pernah lebih panjang dari 4, jadi memori yang dibutuhkan konstan.`,
            en: `Every time the length becomes 4, the oldest value is dropped. At the end the three newest values are left: ${(n - 2) * m}, ${(n - 1) * m}, ${n * m}. Whatever n is, the slice is never longer than 4, so the memory needed is constant.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	recent := []int{}
	for i := 1; i <= ${n}; i++ {
		recent = append(recent, i*${m})
		if len(recent) > 3 {
			recent = recent[1:]
		}
	}
	fmt.Println(len(recent))
	fmt.Println(recent)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-space-complexity-1-two-per-turn",
      prompt: {
        id: "append menambahkan satu nilai di akhir slice. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "append adds one value to the end of a slice. Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      ...varying(
        [4, 3],
        (int) => [int(1, 9), int(2, 6)],
        ([a, m]) => ({
          explanation: {
            id: `Setiap putaran menambah dua slot: ${a} lalu ${a * m} di putaran pertama. Setelah 3 putaran ada 6 slot. Secara umum 2n slot, tetap linear walaupun ada dua append.`,
            en: `Every turn adds two slots: ${a} and then ${a * m} in the first turn. After 3 turns there are 6 slots. In general that is 2n slots, still linear although there are two appends.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	data := []int{}
	for i := ${a}; i < ${a + 3}; i++ {
		data = append(data, i)
		data = append(data, i*${m})
	}
	fmt.Println(len(data))
}`,
            checkpoints: [
              { line: 9, visit: 1, variables: ["data"] },
              { line: 9, visit: 2, variables: ["data"] },
              { line: 9, visit: 3, variables: ["data"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-space-complexity-1-last-row",
      prompt: { id: `n adalah angka input. ${extra.id}`, en: `n is the input number. ${extra.en}` },
      code: `package main

func lastRow(n int) []int {
	row := []int{}
	for r := 0; r < n; r++ {
		row = make([]int, n)
		for c := 0; c < n; c++ {
			row[c] = r + c
		}
	}
	return row
}

func main() {}`,
      choices: [
        {
          prompt: { id: "Banyaknya slot slice yang dibuat seluruhnya saat n = 8", en: "Slice slots created in total when n = 8" },
          options: [
            { id: "16", en: "16" },
            { id: "64", en: "64" },
            { id: "8", en: "8" },
          ],
        },
        { prompt: { id: "Pertumbuhan memori puncak", en: "Growth of the peak memory" }, options: [growth[2], growth[0], growth[1]] },
      ],
      explanation: {
        id: "make dipanggil 8 kali dengan 8 slot, jadi 64 slot dibuat. Tetapi row hanya menunjuk slice terbaru, dan slice lama boleh dibersihkan. Memori puncaknya linear, sementara waktunya kuadratik.",
        en: "make is called 8 times with 8 slots, so 64 slots are created. But row only points to the newest slice, and the old ones may be cleaned up. The peak memory is linear, while the time is quadratic.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-space-complexity-1-copy-or-loop",
      prompt: {
        id: `n adalah panjang xs. slices.Clone(xs) membuat salinan seluruh slice. ${extra.id}`,
        en: `n is the length of xs. slices.Clone(xs) makes a copy of the whole slice. ${extra.en}`,
      },
      code: `package main

import "slices"

func first(xs []int) int {
	copied := slices.Clone(xs)
	copied = append(copied, 0)
	return copied[0]
}

func pairs(xs []int) int {
	count := 0
	for i := 0; i < len(xs); i++ {
		for j := 0; j < len(xs); j++ {
			count++
		}
	}
	return count
}

func main() {}`,
      choices: [
        { prompt: { id: "Memori tambahan first(xs)", en: "Extra memory of first(xs)" }, options: growth },
        { prompt: { id: "Memori tambahan pairs(xs)", en: "Extra memory of pairs(xs)" }, options: growth },
      ],
      explanation: {
        id: "first tidak punya loop, tetapi slices.Clone menyalin n elemen, jadi memorinya linear. pairs berputar n² kali, tetapi hanya menyimpan count, i, dan j, jadi memorinya konstan. Banyaknya loop tidak menentukan memori.",
        en: "first has no loop, but slices.Clone copies n elements, so its memory is linear. pairs takes n² turns but only keeps count, i and j, so its memory is constant. The number of loops does not decide the memory.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-space-complexity-1-row-totals",
      prompt: {
        id: "Sebuah grid punya rows baris dan cols kolom, keduanya antara 0 dan 100. Nilai sel di baris r kolom c (mulai dari 0) adalah r + 2*c. Tulis rowTotals(rows, cols) yang mengembalikan slice berisi jumlah setiap baris. Jangan simpan grid-nya. Jika rows 0, kembalikan slice kosong. Jika cols 0, setiap jumlah adalah 0.",
        en: "A grid has rows rows and cols columns, both between 0 and 100. The value of the cell in row r, column c (starting at 0) is r + 2*c. Write rowTotals(rows, cols), which returns a slice with the total of every row. Do not store the grid. If rows is 0, return an empty slice. If cols is 0, every total is 0.",
      },
      starter: `func rowTotals(rows int, cols int) []int {
	return nil
}`,
      solution: `func rowTotals(rows int, cols int) []int {
	totals := make([]int, rows)
	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			totals[r] += r + 2*c
		}
	}
	return totals
}`,
      explanation: {
        id: "Setiap sel langsung ditambahkan ke jumlah barisnya, lalu dilupakan. Yang disimpan hanya satu angka per baris, jadi memorinya sebanding dengan rows, bukan rows x cols.",
        en: "Every cell is added straight into the total of its row and then forgotten. Only one number per row is kept, so the memory is in proportion to rows, not rows x cols.",
      },
      task: {
        type: "code",
        tests: [
          { call: "rowTotals(2, 3)", expected: "[]int{6, 9}" },
          { call: "rowTotals(3, 1)", expected: "[]int{0, 1, 2}" },
          { call: "rowTotals(0, 4)", expected: "[]int{}", hidden: true },
          { call: "rowTotals(3, 0)", expected: "[]int{0, 0, 0}", hidden: true },
          { call: "rowTotals(1, 5)", expected: "[]int{20}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-space-complexity-1-fix-grid",
      prompt: {
        id: "makeGrid(rows, cols) harus mengembalikan rows baris berisi cols angka, dengan sel di baris r kolom c bernilai r * c. rows dan cols antara 0 dan 100. Kode ini salah. Perbaiki.",
        en: "makeGrid(rows, cols) must return rows rows of cols numbers, where the cell in row r, column c is r * c. rows and cols are between 0 and 100. This code is wrong. Fix it.",
      },
      starter: `func makeGrid(rows int, cols int) [][]int {
	grid := make([][]int, rows)
	row := make([]int, cols)
	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			row[c] = r * c
		}
		grid[r] = row
	}
	return grid
}`,
      solution: `func makeGrid(rows int, cols int) [][]int {
	grid := make([][]int, rows)
	for r := 0; r < rows; r++ {
		row := make([]int, cols)
		for c := 0; c < cols; c++ {
			row[c] = r * c
		}
		grid[r] = row
	}
	return grid
}`,
      explanation: {
        id: "Hanya ada satu slice row, dan semua posisi di grid memakai array yang sama, sehingga semua baris menampilkan isi terakhir. row harus dibuat di dalam loop luar. Grid yang benar memakai rows x cols slot.",
        en: "There is only one row slice, and every position of grid uses that same array, so all rows show its last content. row must be created inside the outer loop. A correct grid uses rows x cols slots.",
      },
      task: {
        type: "code",
        tests: [
          { call: "makeGrid(2, 3)", expected: "[][]int{{0, 0, 0}, {0, 1, 2}}" },
          { call: "makeGrid(3, 2)", expected: "[][]int{{0, 0}, {0, 1}, {0, 2}}" },
          { call: "makeGrid(0, 3)", expected: "[][]int{}", hidden: true },
          { call: "makeGrid(3, 0)", expected: "[][]int{{}, {}, {}}", hidden: true },
          { call: "makeGrid(1, 2)", expected: "[][]int{{0, 0}}", hidden: true },
        ],
      },
    },
  ],
};

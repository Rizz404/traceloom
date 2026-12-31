import type { LevelContent } from "../types";

const base = { version: 1, level: "space-complexity-1" };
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
  ],
};

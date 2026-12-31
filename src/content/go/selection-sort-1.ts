import type { LevelContent } from "../types";

const base = { version: 1, level: "selection-sort-1" };

export const selectionSort1: LevelContent = {
  lesson: {
    level: "selection-sort-1",
    sections: [
      {
        title: { id: "Pilih yang terkecil", en: "Pick the smallest" },
        body: {
          id: `Bayangkan kamu menyusun kartu angka di meja. Kamu memindai semua kartu, mengambil yang paling kecil, lalu menaruhnya di posisi pertama. Setelah itu kamu mencari yang terkecil dari sisanya untuk posisi kedua, dan seterusnya.

Itulah selection sort. Slice terbagi dua: bagian kiri sudah final, bagian kanan belum terurut. Setiap putaran menambah satu elemen ke bagian kiri.

Setelah \`n - 1\` putaran, elemen terakhir otomatis berada di tempat yang benar.`,
          en: `Picture number cards on a table. You scan all cards, take the smallest one and put it in the first position. Then you look for the smallest of the rest for the second position, and so on.

That is selection sort. The slice has two parts: the left part is final, the right part is unsorted. Each round adds one element to the left part.

After \`n - 1\` rounds, the last element is in the right place by itself.`,
        },
      },
      {
        title: { id: "Mencari index terkecil", en: "Finding the smallest index" },
        body: {
          id: `Yang disimpan adalah index, bukan nilai, karena kita butuh posisinya untuk swap. Mulai dengan \`smallest\` sama dengan posisi awal, lalu periksa elemen lain satu per satu. Jangan beri nama \`min\`, karena itu nama function bawaan Go.

Di sini \`smallest\` mulai dari 0. Pada \`j\` = 1, 3 lebih kecil dari 7, jadi \`smallest\` menjadi 1. Pada \`j\` = 2, 5 tidak lebih kecil dari 3. Output program adalah \`1 3\`.`,
          en: `We store the index, not the value, because we need the position to swap. Start with \`smallest\` equal to the first position, then check the other elements one by one. Do not call it \`min\`, because that is the name of a built-in Go function.

Here \`smallest\` starts at 0. At \`j\` = 1, 3 is smaller than 7, so \`smallest\` becomes 1. At \`j\` = 2, 5 is not smaller than 3. The program prints \`1 3\`.`,
        },
        code: `package main

import "fmt"

func main() {
	a := []int{7, 3, 5}
	smallest := 0
	for j := 1; j < len(a); j++ {
		if a[j] < a[smallest] {
			smallest = j
		}
	}
	fmt.Println(smallest, a[smallest])
}`,
      },
      {
        title: { id: "Contoh trace", en: "Worked trace" },
        body: {
          id: `Program di bawah mencetak slice setelah setiap putaran.

Putaran \`i = 0\`: nilai terkecil adalah 1 di index 2. Ditukar dengan 5, hasilnya \`[1 4 5 3]\`.

Putaran \`i = 1\`: nilai terkecil dari sisa adalah 3 di index 3. Ditukar dengan 4, hasilnya \`[1 3 5 4]\`.

Putaran \`i = 2\`: 4 lebih kecil dari 5, lalu keduanya ditukar menjadi \`[1 3 4 5]\`.`,
          en: `The program below prints the slice after every round.

Round \`i = 0\`: the smallest value is 1 at index 2. Swapped with 5, it gives \`[1 4 5 3]\`.

Round \`i = 1\`: the smallest of the rest is 3 at index 3. Swapped with 4, it gives \`[1 3 5 4]\`.

Round \`i = 2\`: 4 is smaller than 5, and swapping them gives \`[1 3 4 5]\`.`,
        },
        code: `package main

import "fmt"

func main() {
	a := []int{5, 4, 1, 3}
	for i := 0; i < len(a)-1; i++ {
		smallest := i
		for j := i + 1; j < len(a); j++ {
			if a[j] < a[smallest] {
				smallest = j
			}
		}
		a[i], a[smallest] = a[smallest], a[i]
		fmt.Println(a)
	}
}`,
      },
      {
        title: { id: "Biaya dan stabilitas", en: "Cost and stability" },
        body: {
          id: `Jumlah perbandingannya selalu \`n(n - 1) / 2\`, apa pun susunan inputnya. Jadi waktunya O(n²), bahkan untuk slice yang sudah terurut. Keunggulannya, swap paling banyak \`n - 1\` kali. Memori tambahannya O(1).

Selection sort dengan swap tidak stable. Swap bisa melempar sebuah elemen melewati elemen lain yang nilainya sama, sehingga urutan asli keduanya terbalik.`,
          en: `The number of comparisons is always \`n(n - 1) / 2\`, whatever the input order. So the time is O(n²), even for a sorted slice. Its strength is that there are at most \`n - 1\` swaps. The extra memory is O(1).

Selection sort with swaps is not stable. A swap can throw an element past another element with the same value, so their original order is reversed.`,
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: `Cari minimum, tukar, geser batas. Kesalahan umum: menyimpan nilai terkecil tanpa index, memulai \`smallest\` selalu dari 0, atau menukar di dalam inner loop sebelum pencarian selesai.

Saat menelusuri, gambar garis pemisah di antara bagian final dan bagian yang belum terurut. Untuk setiap putaran, catat tiga hal: posisi awal \`i\`, index \`smallest\` setelah inner loop selesai, dan isi slice setelah swap. Kalau \`smallest\` sama dengan \`i\`, swap tetap dijalankan, tetapi isi slice tidak berubah.`,
          en: `Find the minimum, swap, move the border. Common mistakes: storing the smallest value without its index, always starting \`smallest\` at 0, or swapping inside the inner loop before the search is over.

When you trace, draw a line between the final part and the unsorted part. For every round, note three things: the start position \`i\`, the index \`smallest\` after the inner loop ends, and the slice after the swap. If \`smallest\` equals \`i\`, the swap still runs, but the slice does not change.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-selection-sort-1-min-index",
      prompt: {
        id: "Tulis semua output program, satu baris per fmt.Println().",
        en: "Write everything the program prints, one line per fmt.Println().",
      },
      explanation: {
        id: "Setiap putaran mencetak i dan index nilai terkecil di bagian yang belum terurut, lalu menukarnya. Pada putaran terakhir, nilai terkecil sudah ada di index 2. Ingat bahwa slice berubah setelah setiap swap, jadi cari minimum di slice yang baru.",
        en: "Each round prints i and the index of the smallest value in the unsorted part, then swaps it. In the last round, the smallest value is already at index 2. Remember that the slice changes after every swap, so search the new slice.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	a := []int{31, 12, 18, 45}
	for i := 0; i < len(a)-1; i++ {
		smallest := i
		for j := i + 1; j < len(a); j++ {
			if a[j] < a[smallest] {
				smallest = j
			}
		}
		fmt.Println(i, smallest)
		a[i], a[smallest] = a[smallest], a[i]
	}
	fmt.Println(a)
}`,
      },
    },
    {
      ...base,
      id: "go-selection-sort-1-two-rounds",
      prompt: {
        id: "Selection sort menaik menukar nilai terkecil yang belum terurut dengan elemen pertama bagian itu. Apa isi []int{6, 4, 5, 2, 3} setelah tepat dua putaran?",
        en: "An ascending selection sort swaps the smallest unsorted value with the first element of that part. What does []int{6, 4, 5, 2, 3} hold after exactly two rounds?",
      },
      choices: [
        {
          prompt: { id: "Isi slice", en: "Slice contents" },
          options: [
            { id: "2, 3, 4, 5, 6", en: "2, 3, 4, 5, 6" },
            { id: "4, 5, 2, 3, 6", en: "4, 5, 2, 3, 6" },
            { id: "2, 3, 6, 4, 5", en: "2, 3, 6, 4, 5" },
            { id: "2, 3, 5, 6, 4", en: "2, 3, 5, 6, 4" },
          ],
        },
      ],
      explanation: {
        id: "Putaran pertama menukar 6 dan 2: 2, 4, 5, 6, 3. Putaran kedua menukar 4 dan 3: 2, 3, 5, 6, 4. Selection sort menukar, bukan menggeser elemen lain.",
        en: "The first round swaps 6 and 2: 2, 4, 5, 6, 3. The second round swaps 4 and 3: 2, 3, 5, 6, 4. Selection sort swaps, it does not shift the other elements.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-selection-sort-1-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      explanation: {
        id: "smallest menyimpan index, bukan nilai. Ia pindah ke 1 saat menemukan 5, lalu ke 3 saat menemukan 3. Slice baru berubah setelah pencarian selesai.",
        en: "smallest stores an index, not a value. It moves to 1 when 5 is found, then to 3 when 3 is found. The slice changes only after the search is over.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	a := []int{8, 5, 9, 3}
	smallest := 0
	for j := 1; j < len(a); j++ {
		if a[j] < a[smallest] {
			smallest = j
		}
	}
	a[0], a[smallest] = a[smallest], a[0]
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["j", "smallest"] },
          { line: 8, visit: 2, variables: ["j", "smallest"] },
          { line: 11, visit: 1, variables: ["a"] },
        ],
      },
    },
    {
      ...base,
      id: "go-selection-sort-1-comparisons",
      prompt: {
        id: "Input work(n) sudah terurut menaik. Hitung hanya pemanggilan fmt.Println(), yaitu satu per perbandingan. Berapa jumlahnya untuk n = 7, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "The input in work(n) is already sorted in ascending order. Count only the fmt.Println() calls, one per comparison. How many are there for n = 7, what is the formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Putaran pertama membuat n - 1 perbandingan, berikutnya n - 2, sampai 1. Jumlahnya n(n - 1) / 2. Selection sort tidak bisa berhenti lebih awal, karena ia harus memeriksa semua sisa elemen untuk yakin mana yang terkecil.",
        en: "The first round makes n - 1 comparisons, the next n - 2, down to 1. The total is n(n - 1) / 2. Selection sort cannot stop early, because it has to check all remaining elements to be sure which is smallest.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	a := make([]int, n)
	for i := range n {
		a[i] = i
	}
	for i := 0; i < len(a)-1; i++ {
		smallest := i
		for j := i + 1; j < len(a); j++ {
			fmt.Println("compare", j)
			if a[j] < a[smallest] {
				smallest = j
			}
		}
		a[i], a[smallest] = a[smallest], a[i]
	}
}`,
        call: "work(n)",
        n: 7,
        formula: "n*(n-1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "go-selection-sort-1-stability",
      prompt: {
        id: "Tiga kartu diurutkan menaik berdasarkan angkanya saja: 5A, 5B, 2C. Selection sort memilih angka terkecil yang pertama ditemukan (memakai <), lalu menukarnya dengan posisi pertama yang belum terurut. Apa urutan akhirnya?",
        en: "Three cards are sorted in ascending order by their number only: 5A, 5B, 2C. Selection sort picks the first smallest number it finds (using <), then swaps it with the first unsorted position. What is the final order?",
      },
      choices: [
        {
          prompt: { id: "Urutan akhir", en: "Final order" },
          options: [
            { id: "2C, 5A, 5B", en: "2C, 5A, 5B" },
            { id: "2C, 5B, 5A", en: "2C, 5B, 5A" },
            { id: "5A, 5B, 2C", en: "5A, 5B, 2C" },
          ],
        },
      ],
      explanation: {
        id: "Putaran pertama menukar 5A dengan 2C, sehingga 5A melompat ke belakang 5B. Putaran kedua tidak mengubah apa pun, karena 5A tidak lebih kecil dari 5B. Karena itu selection sort versi ini tidak stable.",
        en: "The first round swaps 5A with 2C, so 5A jumps behind 5B. The second round changes nothing, because 5A is not smaller than 5B. That is why this selection sort is not stable.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-selection-sort-1-step",
      prompt: {
        id: "Tulis selectionStep(values, start), dengan start ≥ 0. Cari nilai terkecil dari index start sampai akhir, lalu tukar dengan values[start], langsung pada slice itu. Kembalikan index tempat nilai itu ditemukan sebelum swap. Jika ada beberapa yang sama kecil, pakai yang pertama. Jika start ≥ len(values), kembalikan -1 dan jangan ubah slice.",
        en: "Write selectionStep(values, start), with start ≥ 0. Find the smallest value from index start to the end, then swap it with values[start] on the slice itself. Return the index where that value was found before the swap. If several are equally small, use the first one. If start ≥ len(values), return -1 and leave the slice unchanged.",
      },
      starter: `func selectionStep(values []int, start int) int {
	return 0
}`,
      solution: `func selectionStep(values []int, start int) int {
	if start >= len(values) {
		return -1
	}
	smallest := start
	for j := start + 1; j < len(values); j++ {
		if values[j] < values[smallest] {
			smallest = j
		}
	}
	values[start], values[smallest] = values[smallest], values[start]
	return smallest
}`,
      explanation: {
        id: "Mulai dengan smallest = start, bukan 0, supaya bagian yang sudah terurut tidak disentuh. Memakai < membuat yang pertama di antara nilai sama tetap terpilih.",
        en: "Start with smallest = start, not 0, so the sorted part is not touched. Using < keeps the first of equal values selected.",
      },
      task: {
        type: "code",
        tests: [
          { call: "func() string { a := []int{6, 2, 4}; n := selectionStep(a, 0); return fmt.Sprint(n, a) }()", expected: `"1 [2 6 4]"` },
          { call: "func() string { a := []int{1, 3, 8, 7}; n := selectionStep(a, 2); return fmt.Sprint(n, a) }()", expected: `"3 [1 3 7 8]"` },
          { call: "func() string { a := []int{}; n := selectionStep(a, 0); return fmt.Sprint(n, a) }()", expected: `"-1 []"`, hidden: true },
          { call: "func() string { a := []int{4}; n := selectionStep(a, 0); return fmt.Sprint(n, a) }()", expected: `"0 [4]"`, hidden: true },
          { call: "func() string { a := []int{1, 7, 2, 2}; n := selectionStep(a, 1); return fmt.Sprint(n, a) }()", expected: `"2 [1 2 7 2]"`, hidden: true },
          { call: "func() string { a := []int{0, -3, -3}; n := selectionStep(a, 0); return fmt.Sprint(n, a) }()", expected: `"1 [-3 0 -3]"`, hidden: true },
        ],
      },
    },
  ],
};

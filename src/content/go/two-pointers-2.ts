import type { LevelContent } from "../types";

const base = { version: 1, level: "two-pointers-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};

const check = `// Only for the tests: the length and the first elements.
func check(values []int) string {
	n := removeDuplicates(values)
	return fmt.Sprint(n, values[:n])
}
`;

export const twoPointers2: LevelContent = {
  lesson: {
    level: "two-pointers-2",
    sections: [
      {
        title: { id: "Pembaca dan penulis", en: "A reader and a writer" },
        body: {
          id: "Bayangkan dua orang merapikan rak buku. Orang pertama memeriksa setiap buku dari kiri ke kanan. Orang kedua berdiri di slot kosong berikutnya dan hanya menerima buku yang mau disimpan.\n\nKeduanya berjalan ke arah yang sama. Di kode, mereka menjadi dua index. `read` memeriksa setiap elemen. `write` menunjuk tempat untuk elemen berikutnya yang disimpan.\n\nDengan cara ini kamu bisa menyaring slice di tempat, tanpa membuat slice baru.",
          en: "Picture two people tidying a bookshelf. The first checks every book from left to right. The second stands at the next free slot and only takes books that are worth keeping.\n\nBoth walk in the same direction. In code, they become two indexes. `read` checks every element. `write` points at the place for the next element you keep.\n\nThis way you can filter a slice in place, without building a new one.",
        },
      },
      {
        title: { id: "Contoh trace: menyaring di tempat", en: "Worked trace: filtering in place" },
        body: {
          id: "Program ini menyimpan angka genap. Pada `read` = 0, 7 ganjil, jadi `write` tetap 0. Pada `read` = 1, 2 genap, ditulis ke index 0, dan `write` menjadi 1.\n\nPada `read` = 2, 9 ganjil. Pada `read` = 3, 8 genap dan ditulis ke index 1, sehingga `write` menjadi 2.\n\nBaris 14 mencetak `[2 8 9 8]`: dua elemen pertama adalah hasilnya, sisanya nilai lama. Baris 15 mencetak `a[:write]`, yaitu `[2 8]`. Potongan itu tidak menyalin apa pun. Ia memakai array yang sama dengan `a`.",
          en: "This program keeps the even numbers. At `read` = 0, 7 is odd, so `write` stays 0. At `read` = 1, 2 is even, is written to index 0, and `write` becomes 1.\n\nAt `read` = 2, 9 is odd. At `read` = 3, 8 is even and is written to index 1, so `write` becomes 2.\n\nLine 14 prints `[2 8 9 8]`: the first two elements are the result, the rest are old values. Line 15 prints `a[:write]`, which is `[2 8]`. That reslice copies nothing. It uses the same array as `a`.",
        },
        code: `package main

import "fmt"

func main() {
	a := []int{7, 2, 9, 8}
	write := 0
	for read := range len(a) {
		if a[read]%2 == 0 {
			a[write] = a[read]
			write++
		}
	}
	fmt.Println(a)
	fmt.Println(a[:write])
}`,
      },
      {
        title: { id: "Duplikat di slice terurut", en: "Duplicates in a sorted slice" },
        body: {
          id: "Di slice terurut, nilai yang sama selalu bersebelahan. Jadi kita cukup membandingkan elemen yang dibaca dengan nilai unik terakhir.\n\nPointer `slow` menunjuk nilai unik terakhir, dan `fast` mencari nilai yang berbeda. Kalau ketemu, `slow` maju satu lalu nilai itu ditulis di sana. Hasil program ini `3`.",
          en: "In a sorted slice, equal values are always next to each other. So we only compare the element being read with the last unique value.\n\nThe pointer `slow` points at the last unique value, and `fast` looks for a different one. When it finds one, `slow` moves one step and the value is written there. This program prints `3`.",
        },
        code: `package main

import "fmt"

func main() {
	a := []int{2, 2, 5, 9, 9}
	slow := 0
	for fast := 1; fast < len(a); fast++ {
		if a[fast] != a[slow] {
			slow++
			a[slow] = a[fast]
		}
	}
	fmt.Println(slow + 1)
}`,
      },
      {
        title: { id: "Kenapa aman dan cepat", en: "Why it is safe and fast" },
        body: {
          id: "`write` tidak pernah mendahului `read`, jadi elemen yang belum dibaca tidak tertimpa. Setiap elemen dibaca sekali, sehingga waktunya O(n) dan memori tambahannya O(1).\n\nBandingkan dengan `append(a[:i], a[i+1:]...)` untuk setiap elemen yang dibuang. Setiap penghapusan itu menggeser sisa slice, sehingga totalnya bisa O(n²).",
          en: "`write` never gets ahead of `read`, so an element that has not been read is never overwritten. Every element is read once, so the time is O(n) and the extra memory is O(1).\n\nCompare that with `append(a[:i], a[i+1:]...)` for every element you remove. Each such delete shifts the rest of the slice, so the total can be O(n²).",
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Jangan lupa bahwa menimpa elemen tidak mengubah panjang slice. Cek slice kosong sebelum memakai pola `slow`, karena `slow + 1` akan memberi 1. Dan tentukan arti setiap pointer sebelum menulis loop.\n\nSaat menelusuri, buat tabel dengan kolom `read`, `write`, dan isi slice. Tambah satu baris untuk setiap putaran, termasuk putaran yang tidak menyimpan apa pun. Di akhir, hanya bagian sebelum `write` yang merupakan hasil. Pada pola `slow`, bagian hasil berakhir di index `slow` itu sendiri, jadi panjangnya satu lebih besar.",
          en: "Do not forget that overwriting elements does not change the length of a slice. Check for an empty slice before using the `slow` pattern, because `slow + 1` would give 1. And decide what each pointer means before you write the loop.\n\nWhen you trace, make a table with columns for `read`, `write` and the slice. Add one row for every round, including rounds that keep nothing. At the end, only the part before `write` is the result. In the `slow` pattern, the result ends at index `slow` itself, so its length is one larger.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-two-pointers-2-leftover",
      prompt: predict,
      explanation: {
        id: "`write` hanya maju saat elemen disimpan, jadi ia berhenti di 2. Program menimpa bagian depan dengan 4 dan 6, tetapi panjang slice tetap 4. Sisa lama di index 2 dan 3 masih ada.",
        en: "`write` only moves when an element is kept, so it ends at 2. The program overwrites the front with 4 and 6, but the length of the slice stays 4. The old values at indexes 2 and 3 are still there.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	a := []int{0, 4, 0, 6}
	write := 0
	for read := range len(a) {
		if a[read] != 0 {
			a[write] = a[read]
			write++
		}
	}
	fmt.Println(write)
	fmt.Println(a)
}`,
      },
    },
    {
      ...base,
      id: "go-two-pointers-2-unique-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      explanation: {
        id: "`slow` menunjuk nilai unik terakhir, `fast` mencari nilai baru. Saat `fast` menemukan nilai berbeda, `slow` maju dulu, baru nilai itu ditulis. Banyaknya nilai unik adalah `slow + 1`.",
        en: "`slow` points at the last unique value, `fast` looks for a new one. When `fast` finds a different value, `slow` moves first and then the value is written. The number of unique values is `slow + 1`.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	a := []int{2, 2, 3, 5, 5}
	slow := 0
	for fast := 1; fast < len(a); fast++ {
		if a[fast] != a[slow] {
			slow++
			a[slow] = a[fast]
		}
	}
	fmt.Println(slow + 1)
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["fast", "slow", "a"] },
          { line: 11, visit: 2, variables: ["fast", "slow", "a"] },
          { line: 14, visit: 1, variables: ["slow"] },
        ],
      },
    },
    {
      ...base,
      id: "go-two-pointers-2-invariant",
      prompt: {
        id: "Loop ini menyimpan angka positif di bagian depan slice `a`. Pernyataan mana yang selalu benar di awal setiap putaran, untuk slice apa pun?",
        en: "This loop keeps the positive numbers at the front of the slice `a`. Which statement is always true at the start of every round, for any slice?",
      },
      code: `package main

func main() {
	a := []int{-1, 3, 0, 5}
	write := 0
	for read := range len(a) {
		if a[read] > 0 {
			a[write] = a[read]
			write++
		}
	}
}`,
      choices: [
        {
          prompt: { id: "Pernyataan", en: "Statement" },
          options: [
            { id: "`write == read`", en: "`write == read`" },
            { id: "`write > read`", en: "`write > read`" },
            { id: "`write+read == len(a)`", en: "`write+read == len(a)`" },
            { id: "`write <= read`", en: "`write <= read`" },
          ],
        },
      ],
      explanation: {
        id: "`read` maju setiap putaran, sedangkan `write` maju paling banyak sekali per putaran. Jadi `write` tidak pernah mendahului `read`. Karena itu menimpa `a[write]` tidak menghilangkan elemen yang belum dibaca.",
        en: "`read` moves every round, while `write` moves at most once per round. So `write` never gets ahead of `read`. That is why overwriting `a[write]` never loses an element that has not been read.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-two-pointers-2-count",
      prompt: {
        id: "Hitung hanya pemanggilan `fmt.Println()` saat `work(n)` dipanggil sekali: satu per elemen yang dibaca dan satu per elemen yang disimpan. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `fmt.Println()` calls when `work(n)` is called once: one per element read and one per element kept. How many are there for n = 9, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Setiap elemen dibaca sekali, jadi ada n output. Nilai `i % 2` bergantian 0 dan 1, sehingga floor(n / 2) elemen disimpan. Totalnya n + floor(n / 2), tetap linear walaupun ada dua pointer.",
        en: "Every element is read once, so there are n lines of output. The values `i % 2` alternate between 0 and 1, so floor(n / 2) elements are kept. The total is n + floor(n / 2), still linear even with two pointers.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	a := make([]int, n)
	for i := range n {
		a[i] = i % 2
	}
	write := 0
	for read := range len(a) {
		fmt.Println("read", read)
		if a[read] != 0 {
			fmt.Println("keep", write)
			a[write] = a[read]
			write++
		}
	}
}`,
        call: "work(n)",
        n: 9,
        formula: "n+floor(n/2)",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "go-two-pointers-2-shrink",
      prompt: predict,
      explanation: {
        id: "Elemen selain 5 dipindah ke depan, lalu function mengembalikan `a[:write]`, yaitu `[2 7]`. `a`, `result`, dan `nums` memakai array yang sama. Jadi penimpaan itu juga terlihat lewat `nums`, yang panjangnya tetap 5.",
        en: "The elements other than 5 move to the front, then the function returns `a[:write]`, which is `[2 7]`. `a`, `result` and `nums` use the same array. So the overwrites are visible through `nums` too, whose length is still 5.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func removeValue(a []int, target int) []int {
	write := 0
	for read := range len(a) {
		if a[read] != target {
			a[write] = a[read]
			write++
		}
	}
	return a[:write]
}

func main() {
	nums := []int{5, 2, 5, 7, 5}
	result := removeValue(nums, 5)
	fmt.Println(result)
	fmt.Println(nums)
}`,
      },
    },
    {
      ...base,
      id: "go-two-pointers-2-dedupe",
      prompt: {
        id: "`values` terurut menaik. Tulis `removeDuplicates(values []int) int` yang menaruh setiap nilai unik, dengan urutan tetap, di bagian depan slice itu sendiri, lalu mengembalikan banyaknya nilai unik. Isi setelah bagian itu bebas. Slice kosong menghasilkan 0. Waktunya harus O(n). `check` hanya untuk tes, dan package `fmt` dipakai tanpa import.",
        en: "`values` is sorted in ascending order. Write `removeDuplicates(values []int) int`, which puts every unique value, in the same order, at the front of the slice itself, then returns how many unique values there are. What comes after that part does not matter. An empty slice gives 0. It must run in O(n) time. `check` is only for the tests, and the package `fmt` is used without an import.",
      },
      starter: `${check}
func removeDuplicates(values []int) int {
	return 0
}`,
      solution: `${check}
func removeDuplicates(values []int) int {
	if len(values) == 0 {
		return 0
	}
	slow := 0
	for fast := 1; fast < len(values); fast++ {
		if values[fast] != values[slow] {
			slow++
			values[slow] = values[fast]
		}
	}
	return slow + 1
}`,
      explanation: {
        id: "Karena terurut, nilai kembar selalu bersebelahan, jadi cukup membandingkan dengan nilai unik terakhir. Menggeser seluruh sisa slice untuk setiap duplikat bisa menjadi O(n²).",
        en: "Because the slice is sorted, equal values are next to each other, so comparing with the last unique value is enough. Shifting the whole rest of the slice for every duplicate can become O(n²).",
      },
      task: {
        type: "code",
        tests: [
          { call: "check([]int{1, 1, 2})", expected: '"2 [1 2]"' },
          { call: "check([]int{1, 2, 3})", expected: '"3 [1 2 3]"' },
          { call: "check([]int{})", expected: '"0 []"', hidden: true },
          { call: "check([]int{4})", expected: '"1 [4]"', hidden: true },
          { call: "check([]int{-3, -3, -3, 0, 0})", expected: '"2 [-3 0]"', hidden: true },
          { call: "removeDuplicates(make([]int, 8000))", expected: "1", hidden: true },
          {
            call: "removeDuplicates(func() []int { xs := make([]int, 8000); for i := range xs { xs[i] = i }; return xs }())",
            expected: "8000",
            hidden: true,
          },
        ],
      },
    },
  ],
};

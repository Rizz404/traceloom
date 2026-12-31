import type { LevelContent } from "../types";

const base = { version: 1, level: "merge-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const mergeSort1: LevelContent = {
  lesson: {
    level: "merge-sort-1",
    sections: [
      {
        title: { id: "Dua antrean yang sudah rapi", en: "Two tidy queues" },
        body: {
          id: `Bayangkan dua antrean anak yang masing-masing sudah berbaris dari yang terpendek. Kamu ingin membuat satu barisan. Kamu tidak perlu mengacak semuanya. Cukup lihat anak paling depan di tiap antrean, ambil yang lebih pendek, lalu ulangi.

Itulah merge: menggabungkan dua slice terurut menjadi satu slice terurut. Syaratnya penting. Kedua input harus sudah terurut. Kalau tidak, elemen terdepan belum tentu yang terkecil, dan hasilnya bisa salah.

Merge adalah bagian utama dari merge sort, yang kamu pelajari di level berikutnya.`,
          en: `Picture two queues of children, each already lined up from shortest to tallest. You want a single line. You do not need to reshuffle everyone. Just look at the child at the front of each queue, take the shorter one, and repeat.

That is a merge: joining two sorted slices into one sorted slice. The condition matters. Both inputs must already be sorted. Otherwise the front element may not be the smallest one, and the result can be wrong.

Merge is the main part of merge sort, which you learn in the next level.`,
        },
      },
      {
        title: { id: "Dua penunjuk dan satu hasil", en: "Two pointers and one result" },
        body: {
          id: `\`make([]int, 0, n)\` membuat slice kosong yang sudah punya tempat untuk \`n\` elemen. \`append\` menambahkan nilai di ujungnya. Index \`i\` menunjuk elemen berikutnya di \`a\`, dan \`j\` di \`b\`.

Selama keduanya masih punya elemen, bandingkan \`a[i]\` dengan \`b[j]\`. Tambahkan yang lebih kecil ke \`result\`, lalu naikkan index sisi itu saja. Kalau sama, ambil dari \`a\`. Aturan ini membuat urutan asli nilai yang sama tetap terjaga, atau disebut stable.

Ikuti program ini. Baris 12 mengambil 3, lalu baris 15 mengambil 4 dan 5. Sesudahnya \`b\` habis dan loop berhenti, dengan \`result\` berisi \`[3 4 5]\`. Baris 19 menyalin sisa \`a\`, yaitu 8 dan 10. \`a[i:]\` adalah bagian dari index \`i\` sampai akhir, dan \`...\` menambahkan isinya satu per satu.`,
          en: `\`make([]int, 0, n)\` makes an empty slice that already has room for \`n\` elements. \`append\` adds values at its end. Index \`i\` points at the next element of \`a\`, and \`j\` at the next one of \`b\`.

While both still have elements, compare \`a[i]\` with \`b[j]\`. Append the smaller one to \`result\`, then raise only the index of that side. If they are equal, take from \`a\`. This rule keeps equal values in their original order, which is called stable.

Follow this program. Line 12 takes 3, then line 15 takes 4 and 5. After that \`b\` is used up and the loop stops, with \`result\` equal to \`[3 4 5]\`. Line 19 copies the rest of \`a\`, which is 8 and 10. \`a[i:]\` is the part from index \`i\` to the end, and \`...\` appends its values one by one.`,
        },
        code: `package main

import "fmt"

func main() {
	a := []int{3, 8, 10}
	b := []int{4, 5}
	result := make([]int, 0, len(a)+len(b))
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		if a[i] <= b[j] {
			result = append(result, a[i])
			i++
		} else {
			result = append(result, b[j])
			j++
		}
	}
	result = append(result, a[i:]...)
	result = append(result, b[j:]...)
	fmt.Println(result)
}`,
      },
      {
        title: { id: "Berapa biayanya", en: "What it costs" },
        body: {
          id: `Misalkan \`a\` berisi \`n\` elemen dan \`b\` berisi \`m\` elemen. Setiap elemen masuk ke \`result\` tepat satu kali. Jadi waktunya \`O(n + m)\`.

Perbandingan paling banyak \`n + m - 1\` jika keduanya tidak kosong. Kalau semua elemen \`a\` lebih kecil, cukup \`n\` perbandingan, lalu sisanya disalin.

\`result\` adalah memori tambahan sebesar \`O(n + m)\`. Bagian \`a[i:]\` sendiri tidak menyalin apa pun.`,
          en: `Say \`a\` has \`n\` elements and \`b\` has \`m\`. Every element goes into \`result\` exactly once. So the time is \`O(n + m)\`.

There are at most \`n + m - 1\` comparisons when both are non-empty. If every element of \`a\` is smaller, only \`n\` comparisons are needed, and the rest is copied.

\`result\` is extra memory of size \`O(n + m)\`. The part \`a[i:]\` itself copies nothing.`,
        },
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: `Kesalahan yang sering: lupa menyalin sisa, menaikkan \`i\` dan \`j\` sekaligus, dan membaca \`a[i]\` setelah \`a\` habis. Membaca di luar slice membuat program panic dengan pesan \`index out of range\`.

Checklist: kedua input terurut, loop utama memakai \`&&\`, sisa kedua slice disalin, lalu uji dengan slice kosong dan duplikat.`,
          en: `Frequent mistakes: forgetting to copy the leftover, raising \`i\` and \`j\` together, and reading \`a[i]\` after \`a\` is used up. Reading outside a slice makes the program panic with \`index out of range\`.

Checklist: both inputs are sorted, the main loop uses \`&&\`, the leftover of both slices is copied, then test with empty slices and duplicates.`,
        },
      },
      {
        title: { id: "Coba di kepalamu", en: "Try it in your head" },
        body: {
          id: `Sebelum lanjut, coba merge \`[2 7]\` dengan \`[3 4 9]\` di kertas. Tulis \`i\`, \`j\`, dan \`result\` setiap putaran. Urutan yang diambil adalah 2, 3, 4, lalu 7. Setelah itu \`a\` habis, jadi loop utama berhenti dan 9 disalin sebagai sisa. Kalau jawabanmu berbeda, cek index mana yang kamu naikkan.`,
          en: `Before moving on, try merging \`[2 7]\` with \`[3 4 9]\` on paper. Write \`i\`, \`j\` and \`result\` on every turn. The values are taken in the order 2, 3, 4, then 7. After that \`a\` is used up, so the main loop stops and 9 is copied as the leftover. If your answer differs, check which index you raised.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-merge-sort-1-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      explanation: {
        id: "Setiap putaran hanya membandingkan elemen terdepan yang belum diambil, lalu hanya index sisi yang diambil yang naik. Urutan yang diambil adalah 1, 2, 4, lalu loop berhenti karena b habis. Kesalahan umum adalah menaikkan i dan j sekaligus.",
        en: "Each turn compares only the first untaken element of each side, and only the index of the side that was taken moves. The values are taken in the order 1, 2, 4, and then the loop stops because b is used up. A common mistake is to raise both i and j at once.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	a := []int{1, 6, 9}
	b := []int{2, 4}
	result := []int{}
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		if a[i] <= b[j] {
			result = append(result, a[i])
			i++
		} else {
			result = append(result, b[j])
			j++
		}
	}
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["result", "i", "j"] },
          { line: 14, visit: 1, variables: ["result", "i", "j"] },
          { line: 14, visit: 2, variables: ["result", "i", "j"] },
        ],
      },
    },
    {
      ...base,
      id: "go-merge-sort-1-leftover",
      prompt: {
        id: "a = []int{2, 5, 7, 8} dan b = []int{3, 4} sudah terurut naik. Loop merge berjalan selama kedua slice masih punya elemen yang belum diambil. Saat loop itu selesai, apa isi result dan elemen mana yang belum diambil?",
        en: "a = []int{2, 5, 7, 8} and b = []int{3, 4} are sorted in ascending order. The merge loop runs while both slices still have untaken elements. When that loop ends, what is in result and which elements are still untaken?",
      },
      choices: [
        { prompt: { id: "Isi result", en: "Content of result" }, options: options("[2 3 4 5]", "[2 3 4]", "[2 3 4 5 7 8]") },
        { prompt: { id: "Belum diambil", en: "Still untaken" }, options: options("[8]", "[7 8]", "[5 7 8]") },
      ],
      explanation: {
        id: "Yang diambil berturut-turut 2, 3, 4, lalu b habis sehingga loop berhenti sebelum 5 diambil. Sisa 5, 7, 8 sudah terurut, jadi cukup disalin ke belakang result.",
        en: "The values taken are 2, 3, 4, then b is used up, so the loop stops before 5 is taken. The leftover 5, 7, 8 is already sorted, so it is simply copied to the end of result.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-merge-sort-1-fix-leftover",
      prompt: {
        id: "merge(a, b) menerima dua slice int yang terurut naik dan mengembalikan satu slice baru terurut naik berisi semua elemen keduanya, termasuk duplikat. Salah satu atau keduanya boleh kosong. Jangan ubah a dan b. Kode ini kehilangan sebagian elemen. Perbaiki.",
        en: "merge(a, b) takes two int slices sorted in ascending order and returns one new ascending slice with all elements of both, duplicates included. Either or both may be empty. Do not change a or b. This code loses some elements. Fix it.",
      },
      starter: `func merge(a, b []int) []int {
	result := []int{}
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		if a[i] <= b[j] {
			result = append(result, a[i])
			i++
		} else {
			result = append(result, b[j])
			j++
		}
	}
	return result
}`,
      solution: `func merge(a, b []int) []int {
	result := []int{}
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		if a[i] <= b[j] {
			result = append(result, a[i])
			i++
		} else {
			result = append(result, b[j])
			j++
		}
	}
	result = append(result, a[i:]...)
	result = append(result, b[j:]...)
	return result
}`,
      explanation: {
        id: "Loop berhenti begitu satu slice habis, sehingga sisa slice yang lain belum disalin. Tambahkan sisa a[i:] dan b[j:] ke result. Sisa dari slice yang sudah habis kosong, jadi hanya salah satunya yang menambah elemen.",
        en: "The loop stops as soon as one slice is used up, so the rest of the other one is not copied. Append the leftovers a[i:] and b[j:] to result. The leftover of a used up slice is empty, so only one of them adds elements.",
      },
      task: {
        type: "code",
        tests: [
          { call: "merge([]int{2, 6}, []int{3, 8})", expected: "[]int{2, 3, 6, 8}" },
          { call: "merge([]int{5, 7}, []int{4})", expected: "[]int{4, 5, 7}" },
          { call: "len(merge([]int{}, []int{}))", expected: "0", hidden: true },
          { call: "merge([]int{}, []int{-3, 1})", expected: "[]int{-3, 1}", hidden: true },
          { call: "merge([]int{4, 4}, []int{4})", expected: "[]int{4, 4, 4}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-merge-sort-1-count",
      prompt: {
        id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 6, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "a berisi angka genap dan b berisi angka ganjil, jadi pengambilan bergantian. Loop berhenti saat a habis dan b masih punya satu elemen. Itu berarti 2n - 1 perbandingan, dan pertumbuhannya linear.",
        en: "a holds even numbers and b holds odd numbers, so the takes alternate. The loop stops when a is used up and b still has one element. That is 2n - 1 comparisons, which grows linearly.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	a := make([]int, n)
	b := make([]int, n)
	for k := range n {
		a[k] = 2 * k
		b[k] = 2*k + 1
	}
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		fmt.Println("compare", a[i], b[j])
		if a[i] <= b[j] {
			i++
		} else {
			j++
		}
	}
}`,
        call: "work(n)",
        n: 6,
        formula: "2n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "go-merge-sort-1-ties",
      prompt: {
        id: "Tulis semua output program, satu baris per fmt.Println().",
        en: "Write everything the program prints, one line per fmt.Println().",
      },
      explanation: {
        id: "Karena perbandingannya <=, nilai yang sama diambil dari a lebih dulu. Ini membuat merge stable. Setelah a habis, sisa b dari index j dicetak oleh loop terakhir.",
        en: "Because the comparison is <=, equal values are taken from a first. This makes the merge stable. After a is used up, the last loop prints the rest of b from index j.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	a := []int{2, 7}
	b := []int{2, 7, 9}
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		if a[i] <= b[j] {
			fmt.Println("a", a[i])
			i++
		} else {
			fmt.Println("b", b[j])
			j++
		}
	}
	for _, x := range b[j:] {
		fmt.Println("rest", x)
	}
}`,
      },
    },
    {
      ...base,
      id: "go-merge-sort-1-union",
      prompt: {
        id: "a dan b terurut naik dan masing-masing boleh berisi duplikat atau kosong. Lengkapi union(a, b) agar mengembalikan slice baru terurut naik berisi setiap nilai dari a atau b tepat satu kali, tanpa mengubah a dan b.",
        en: "a and b are sorted in ascending order, and each may contain duplicates or be empty. Complete union(a, b) so that it returns a new ascending slice with every value from a or b exactly once, without changing a or b.",
      },
      starter: `func union(a, b []int) []int {
	result := []int{}
	return result
}`,
      solution: `func union(a, b []int) []int {
	result := []int{}
	i, j := 0, 0
	for i < len(a) || j < len(b) {
		var value int
		if j >= len(b) || (i < len(a) && a[i] <= b[j]) {
			value = a[i]
			i++
		} else {
			value = b[j]
			j++
		}
		if len(result) == 0 || value != result[len(result)-1] {
			result = append(result, value)
		}
	}
	return result
}`,
      explanation: {
        id: "Merge seperti biasa menghasilkan nilai dalam urutan naik, jadi duplikat selalu bersebelahan. Cukup bandingkan nilai yang diambil dengan nilai terakhir di result, setelah memastikan result tidak kosong. Jangan lupa duplikat di dalam satu slice dan sisa setelah satu slice habis.",
        en: "A normal merge yields values in ascending order, so duplicates are always next to each other. Just compare the taken value with the last value in result, after making sure result is not empty. Do not forget duplicates inside one slice and the leftover after one slice is used up.",
      },
      task: {
        type: "code",
        tests: [
          { call: "union([]int{2, 4, 6}, []int{4, 5})", expected: "[]int{2, 4, 5, 6}" },
          { call: "union([]int{1, 3}, []int{4})", expected: "[]int{1, 3, 4}" },
          { call: "len(union([]int{}, []int{}))", expected: "0", hidden: true },
          { call: "union([]int{5, 5, 5}, []int{})", expected: "[]int{5}", hidden: true },
          { call: "union([]int{-4, 1, 1}, []int{-4, -2, 8, 8})", expected: "[]int{-4, -2, 1, 8}", hidden: true },
        ],
      },
    },
  ],
};

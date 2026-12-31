import type { LevelContent } from "../types";

const base = { version: 1, level: "combination-permutation-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};

export const combinationPermutation2: LevelContent = {
  lesson: {
    level: "combination-permutation-2",
    sections: [
      {
        title: { id: "Antrean foto", en: "Lining up for a photo" },
        body: {
          id: "Tiga teman berdiri berjajar untuk foto. Ana di kiri dan Budi di tengah berbeda dengan Budi di kiri dan Ana di tengah. Pada permutation, urutan penting.\n\nUntuk posisi pertama ada 3 pilihan, posisi kedua 2, dan posisi ketiga 1. Totalnya 3 × 2 × 1 = 6, ditulis 3!. Jumlah ini tumbuh sangat cepat: 10! sudah lebih dari tiga juta.\n\nDalam backtracking, setiap level mengisi satu posisi dengan elemen yang belum terpakai, lalu membebaskannya lagi.\n\nBandingkan dengan combination. Di sana, `ab` dan `ba` adalah pilihan yang sama, sehingga hanya dihitung sekali. Di permutation keduanya berbeda dan harus muncul. Itu sebabnya kita tidak memakai `start`: setiap posisi boleh mengambil elemen mana pun yang masih bebas.\n\nHasil baru dicatat saat semua posisi terisi. Itulah base case. Urutan keluarnya mengikuti urutan elemen di input, karena loop selalu mencoba dari kiri.",
          en: "Three friends line up for a photo. Ana on the left with Budi in the middle differs from Budi on the left with Ana in the middle. In a permutation, order matters.\n\nThe first position has 3 options, the second 2 and the third 1. That makes 3 × 2 × 1 = 6, written 3!. The number grows very fast: 10! is already over three million.\n\nIn backtracking, each level fills one position with an element that is not in use, then frees it again.\n\nCompare this with combinations. There, `ab` and `ba` are the same pick and are counted once. In permutations they differ and both must appear. That is why there is no `start`: each position may take any element that is still free.\n\nA result is recorded only when every position is filled. That is the base case. The output order follows the input order, because the loop always tries from the left.",
        },
      },
      {
        title: { id: "Menandai yang sudah dipakai", en: "Marking what is used" },
        body: {
          id: "Slice `used` mencatat posisi elemen yang sedang dipakai. `make([]bool, 2)` awalnya berisi `false` semua. Baris 11 sampai 13 melewati elemen yang terpakai, baris 14 menandai, baris 16 membebaskan.\n\nJejak program di bawah: ambil a, lalu b, cetak `ab`. b dibebaskan, a dibebaskan. Ambil b, lalu a, cetak `ba`.\n\nBerbeda dari combination, loop selalu mulai dari 0, karena elemen di sebelah kiri boleh muncul belakangan.",
          en: "The `used` slice records which positions are in use. `make([]bool, 2)` starts with all `false`. Lines 11 to 13 skip a used element, line 14 marks it and line 16 frees it.\n\nTrace of the program below: take a, then b, print `ab`. b is freed, then a. Take b, then a, print `ba`.\n\nUnlike combinations, the loop always starts at 0, because an element from the left may appear later.",
        },
        code: `package main

import "fmt"

func build(items string, used []bool, text string) {
	if len(text) == len(items) {
		fmt.Println(text)
		return
	}
	for i := range len(items) {
		if used[i] {
			continue
		}
		used[i] = true
		build(items, used, text+items[i:i+1])
		used[i] = false
	}
}

func main() {
	build("ab", make([]bool, 2), "")
}`,
      },
      {
        title: { id: "Elemen kembar", en: "Equal elements" },
        body: {
          id: "Untuk `aab`, cara di atas menghasilkan setiap teks dua kali, karena kedua a dianggap berbeda.\n\nSalah satu perbaikan: urutkan dulu agar yang kembar bersebelahan. Lalu lewati elemen jika sama dengan tetangga kirinya dan tetangga itu belum dipakai. Akibatnya, elemen kembar selalu diambil dari kiri ke kanan.\n\nDi program bawah, sebuah map dipakai di tiap level sebagai cara lain: satu huruf hanya dicoba sekali di posisi yang sama. Hasilnya `aab`, `aba`, `baa`.",
          en: "For `aab`, the method above produces every text twice, because the two a letters are treated as different.\n\nOne fix: sort first so equal elements are neighbors. Then skip an element when it equals its left neighbor and that neighbor is not in use. Equal elements are then always taken from left to right.\n\nThe program below shows another way, a map on each level: each letter is tried only once at the same position. It prints `aab`, `aba` and `baa`.",
        },
        code: `package main

import "fmt"

func build(text, rest string) {
	if rest == "" {
		fmt.Println(text)
	}
	tried := map[byte]bool{}
	for i := range len(rest) {
		if tried[rest[i]] {
			continue
		}
		tried[rest[i]] = true
		build(text+rest[i:i+1], rest[:i]+rest[i+1:])
	}
}

func main() {
	build("", "aab")
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Urutan penting berarti permutation. Tandai yang dipakai, dan batalkan tandanya setelah recursion.\n\nKalau ada nilai kembar, cegah cabang ganda sejak awal. Itu lebih hemat daripada membentuk semuanya lalu membuang duplikat.\n\nSelalu uji dengan input kecil, karena n! membesar jauh lebih cepat daripada 2^n untuk n yang besar.",
          en: "If order matters, it is a permutation. Mark what you use and remove the mark after the recursion.\n\nWith equal values, stop the duplicate branches from the start. That is cheaper than building everything and then removing repeats.\n\nAlways test with small inputs, because n! grows far faster than 2^n for large n.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-combination-permutation-2-order",
      prompt: predict,
      explanation: {
        id: "Posisi pertama mencoba p, q, lalu r. Untuk tiap pilihan, posisi berikutnya memakai huruf yang belum terpakai sesuai urutan aslinya. Ada 3 × 2 × 1 = 6 hasil.",
        en: "The first position tries p, q and then r. For each choice, the next positions use the unused letters in their original order. There are 3 × 2 × 1 = 6 results.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func build(used map[string]bool, text string) {
	if len(text) == 3 {
		fmt.Println(text)
		return
	}
	for _, ch := range []string{"p", "q", "r"} {
		if used[ch] {
			continue
		}
		used[ch] = true
		build(used, text+ch)
		delete(used, ch)
	}
}

func main() {
	build(map[string]bool{}, "")
}`,
      },
    },
    {
      ...base,
      id: "go-combination-permutation-2-count",
      prompt: {
        id: "Hitung susunan yang berbeda. Semua huruf dipakai tepat sekali.",
        en: "Count the different arrangements. Every letter is used exactly once.",
      },
      choices: [
        {
          prompt: { id: "Huruf a, b, c, d, e", en: "Letters a, b, c, d, e" },
          options: [
            { id: "25", en: "25" },
            { id: "120", en: "120" },
            { id: "15", en: "15" },
          ],
        },
        {
          prompt: { id: "Huruf a, a, b, b", en: "Letters a, a, b, b" },
          options: [
            { id: "24", en: "24" },
            { id: "12", en: "12" },
            { id: "6", en: "6" },
          ],
        },
      ],
      explanation: {
        id: "Lima huruf berbeda memberi 5 × 4 × 3 × 2 × 1 = 120 susunan. Untuk a, a, b, b, dua huruf a bisa ditukar dan dua huruf b bisa ditukar tanpa mengubah teks, jadi 24 / (2 × 2) = 6.",
        en: "Five different letters give 5 × 4 × 3 × 2 × 1 = 120 arrangements. For a, a, b, b the two a letters can trade places, and so can the two b letters, without changing the text, so 24 / (2 × 2) = 6.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-combination-permutation-2-swap-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "Fill in the variables right after the given line has run. Write slices like [1 2 3].",
      },
      explanation: {
        id: "Posisi `k` diisi dengan menukar `a[k]` dan `a[i]`. Saat kembali, pertukaran yang sama dilakukan lagi sehingga slice pulih. Permutasi yang selesai berurutan [4 5 6], [4 6 5], lalu [5 4 6].",
        en: "Position `k` is filled by swapping `a[k]` and `a[i]`. On the way back the same swap runs again, which restores the slice. The finished permutations come as [4 5 6], [4 6 5] and then [5 4 6].",
      },
      task: {
        type: "trace",
        code: `package main

var a = []int{4, 5, 6}
var done int

func permute(k int) {
	if k == len(a) {
		done++
		return
	}
	for i := k; i < len(a); i++ {
		a[k], a[i] = a[i], a[k]
		permute(k + 1)
		a[k], a[i] = a[i], a[k]
	}
}

func main() {
	permute(0)
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["a", "done"] },
          { line: 8, visit: 2, variables: ["a", "done"] },
          { line: 8, visit: 3, variables: ["a", "done"] },
        ],
      },
    },
    {
      ...base,
      id: "go-combination-permutation-2-skip-duplicates",
      prompt: predict,
      explanation: {
        id: "Slice sudah terurut, jadi angka kembar bersebelahan. Aturan lewati membuat 3 kedua hanya dipakai setelah 3 pertama terpakai. Hasilnya hanya tiga susunan yang berbeda. `fmt.Sprint` mengubah angka menjadi teks.",
        en: "The slice is sorted, so equal numbers sit next to each other. The skip rule lets the second 3 be used only after the first 3 is in use. Only the three different arrangements come out. `fmt.Sprint` turns a number into text.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func build(a []int, used []bool, text string) {
	if len(text) == len(a) {
		fmt.Println(text)
		return
	}
	for i := range len(a) {
		if used[i] {
			continue
		}
		if i > 0 && a[i] == a[i-1] && !used[i-1] {
			continue
		}
		used[i] = true
		build(a, used, text+fmt.Sprint(a[i]))
		used[i] = false
	}
}

func main() {
	build([]int{3, 3, 7}, make([]bool, 3), "")
}`,
      },
    },
    {
      ...base,
      id: "go-combination-permutation-2-ordered-pairs",
      prompt: {
        id: "Hitung hanya pemanggilan `fmt.Println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `fmt.Println()` calls when `work(n)` is called once. How many are there for n = 8, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Ini mencetak pasangan berurutan dari dua elemen berbeda. Ada n pilihan pertama dan n - 1 pilihan kedua, jadi n^2 - n. Suku n^2 mendominasi, sehingga kuadratik.",
        en: "This prints the ordered pairs of two different elements. There are n first choices and n - 1 second choices, so n^2 - n. The n^2 term dominates, so it is quadratic.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	for i := range n {
		for j := range n {
			if i != j {
				fmt.Println(i, j)
			}
		}
	}
}`,
        call: "work(n)",
        n: 8,
        formula: "n^2 - n",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "go-combination-permutation-2-unique",
      prompt: {
        id: "`arrangements(text string) []string` harus mengembalikan semua susunan berbeda dari karakter `text`, masing-masing sekali, dalam urutan menaik. `text` hanya berisi huruf kecil, paling banyak 6, boleh berulang, dan boleh kosong (hasilnya berisi satu string kosong). Kamu boleh menambah function bantu. Package `slices` dan `strings` dipakai tanpa import.",
        en: "`arrangements(text string) []string` must return every different arrangement of the characters of `text`, each once, in ascending order. `text` holds only lowercase letters, at most 6, may repeat them, and may be empty (the result holds one empty string). You may add helper functions. The packages `slices` and `strings` are used without an import.",
      },
      starter: `func arrangements(text string) []string {
	return []string{text}
}`,
      solution: `func arrangements(text string) []string {
	a := strings.Split(text, "")
	slices.Sort(a)
	used := make([]bool, len(a))
	result := []string{}
	var build func(current string)
	build = func(current string) {
		if len(current) == len(a) {
			result = append(result, current)
			return
		}
		for i := range len(a) {
			if used[i] {
				continue
			}
			if i > 0 && a[i] == a[i-1] && !used[i-1] {
				continue
			}
			used[i] = true
			build(current + a[i])
			used[i] = false
		}
	}
	build("")
	return result
}`,
      explanation: {
        id: "Pecah teks menjadi huruf dengan `strings.Split` lalu urutkan dengan `slices.Sort`, sehingga hasil keluar menaik dan huruf kembar bersebelahan. Lewati huruf kembar jika kembarannya di kiri belum dipakai. Tanpa aturan itu, teks seperti aab menghasilkan susunan ganda.",
        en: "Split the text into letters with `strings.Split` and sort them with `slices.Sort`, so results come out in ascending order and equal letters are neighbors. Skip a letter when its twin on the left is not in use. Without that rule a text like aab gives repeated arrangements.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'arrangements("ba")', expected: '[]string{"ab", "ba"}' },
          { call: 'arrangements("aab")', expected: '[]string{"aab", "aba", "baa"}' },
          { call: 'arrangements("")', expected: '[]string{""}', hidden: true },
          { call: 'arrangements("zzz")', expected: '[]string{"zzz"}', hidden: true },
          { call: 'arrangements("cab")', expected: '[]string{"abc", "acb", "bac", "bca", "cab", "cba"}', hidden: true },
        ],
      },
    },
  ],
};

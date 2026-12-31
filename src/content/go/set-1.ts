import type { LevelContent } from "../types";

const base = { version: 1, level: "set-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const set1: LevelContent = {
  lesson: {
    level: "set-1",
    sections: [
      {
        title: { id: "Set seperti daftar tamu", en: "A set is like a guest list" },
        body: {
          id: "Daftar tamu di pintu pesta hanya mencatat setiap nama sekali. Kalau orang yang sama datang lagi, daftarnya tidak bertambah. Penjaga cukup menjawab: nama ini ada atau tidak?\n\nGo tidak punya type set bawaan. Yang dipakai adalah map, yaitu kumpulan pasangan key dan value. `map[string]bool` menyimpan string sebagai key dan `true` sebagai tandanya. Buat dengan `make`. Map yang hanya dideklarasikan bernilai `nil`, dan menulis ke sana menimbulkan panic.\n\n`guests[name] = true` menambah, `delete(guests, name)` menghapus, dan `len(guests)` memberi banyaknya nilai. Membaca key yang tidak ada memberi `false`, jadi `guests[name]` langsung menjawab apakah nama itu ada.",
          en: "The guest list at a party door records each name only once. If the same person arrives again, the list does not grow. The guard only answers: is this name on it or not?\n\nGo has no built-in set type. You use a map, a collection of key and value pairs. `map[string]bool` stores strings as keys with `true` as the mark. Create it with `make`. A map that is only declared is `nil`, and writing to it raises a panic.\n\n`guests[name] = true` adds, `delete(guests, name)` removes, and `len(guests)` gives the number of values. Reading a missing key gives `false`, so `guests[name]` directly answers whether the name is there.",
        },
        code: `package main

import "fmt"

func main() {
	guests := make(map[string]bool)
	guests["Ana"] = true
	guests["Budi"] = true
	guests["Ana"] = true
	fmt.Println(len(guests))
	fmt.Println(guests["Ana"])
	delete(guests, "Ana")
	fmt.Println(guests["Ana"], len(guests))
}`,
      },
      {
        title: { id: "Duplikat dan urutan", en: "Duplicates and order" },
        body: {
          id: "Map tidak punya urutan. Loop `for key := range m` bisa memberi urutan yang berbeda setiap kali program dijalankan.\n\nKalau urutan kemunculan pertama penting, simpan hasilnya di slice: map hanya dipakai untuk mencatat apa yang sudah dilihat. Kalau kamu ingin urutan dari kecil ke besar, pakai `slices.Sort` pada slice itu.\n\nPada program di bawah, baris 18 mencetak `[5 2 9]`, baris 20 mencetak `[2 5 9]`, dan baris 21 membuktikan bahwa `items` masih berisi lima nilai.",
          en: "A map has no order. The loop `for key := range m` can give a different order every time the program runs.\n\nWhen the order of first appearance matters, keep the result in a slice: the map only records what has been seen. When you want small to large, call `slices.Sort` on that slice.\n\nIn the program below, line 18 prints `[5 2 9]`, line 20 prints `[2 5 9]`, and line 21 shows that `items` still holds five values.",
        },
        code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	items := []int{5, 2, 5, 9, 2}
	seen := make(map[int]bool)
	unique := []int{}
	for _, x := range items {
		if !seen[x] {
			seen[x] = true
			unique = append(unique, x)
		}
	}
	fmt.Println(unique)
	slices.Sort(unique)
	fmt.Println(unique)
	fmt.Println(len(items))
}`,
      },
      {
        title: { id: "Mencari nilai yang sudah dilihat", en: "Finding values you have seen" },
        body: {
          id: "Untuk tahu apakah sebuah nilai ada di slice, kamu harus memeriksa elemen satu per satu. Makin panjang slice, makin banyak pemeriksaan. Map menemukan key lewat hash, yaitu angka yang dihitung dari key itu, tanpa menyisir semuanya, sehingga rata-rata waktunya hampir sama walau isinya banyak.\n\nPola yang sering dipakai: selama meloop, cek dulu `seen[x]`, lalu tandai. Temuan pertama yang sudah ada adalah nilai berulang pertama.\n\nJejaki programnya. `k` ditandai, lalu `o`, lalu `d`. Saat `o` muncul lagi, baris 9 mencetak `o` dan `break` menghentikan loop.",
          en: "To find out whether a value is in a slice, you have to check the elements one by one. The longer the slice, the more checks. A map finds a key by its hash, a number computed from the key, without scanning everything, so on average it takes about the same time even with many values.\n\nA common pattern: while looping, check `seen[x]` first, then mark it. The first value that is already there is the first repeated value.\n\nTrace the program. `k` is marked, then `o`, then `d`. When `o` appears again, line 9 prints `o` and `break` stops the loop.",
        },
        code: `package main

import "fmt"

func main() {
	seen := make(map[rune]bool)
	for _, ch := range "kodok" {
		if seen[ch] {
			fmt.Println(string(ch))
			break
		}
		seen[ch] = true
	}
}`,
      },
      {
        title: { id: "Apa yang dianggap sama", en: "What counts as the same" },
        body: {
          id: "Angka dan string dibandingkan dari isinya. `struct` adalah type buatanmu yang menggabungkan beberapa field, misalnya `Point` dengan `x` dan `y`. Dua struct dengan isi sama adalah key yang sama.\n\n`&Point{1, 2}` membuat sebuah struct dan memberi pointer, yaitu alamatnya. Pointer dibandingkan dari alamatnya, bukan isinya. Slice dan map tidak boleh menjadi key.\n\nKadang kamu melihat `map[Point]struct{}`. `struct{}` adalah type tanpa isi, dan `struct{}{}` adalah satu-satunya nilainya. Bentuk `_, ok := m[key]` memberi tahu apakah key itu ada. Pada program di bawah, baris 14 mencetak `true`, baris 19 mencetak `true`, dan baris 20 mencetak `false`.",
          en: "Numbers and strings are compared by content. A `struct` is your own type that groups several fields, for example `Point` with `x` and `y`. Two structs with the same content are the same key.\n\n`&Point{1, 2}` creates a struct and gives a pointer, which is its address. Pointers are compared by address, not by content. Slices and maps cannot be keys.\n\nYou may also see `map[Point]struct{}`. `struct{}` is a type with no content, and `struct{}{}` is its only value. The form `_, ok := m[key]` tells whether the key exists. In the program below, line 14 prints `true`, line 19 prints `true`, and line 20 prints `false`.",
        },
        code: `package main

import "fmt"

type Point struct {
	x int
	y int
}

func main() {
	points := make(map[Point]struct{})
	points[Point{1, 2}] = struct{}{}
	_, ok := points[Point{1, 2}]
	fmt.Println(ok)

	first := &Point{1, 2}
	marked := make(map[*Point]bool)
	marked[first] = true
	fmt.Println(marked[first])
	fmt.Println(marked[&Point{1, 2}])
}`,
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-set-1-add-delete",
      prompt: {
        id: "`_, ok := m[key]` membuat `ok` bernilai `true` kalau key itu ada. Tulis semua output program, satu baris per fmt.Println().",
        en: "`_, ok := m[key]` makes `ok` equal to `true` when the key exists. Write everything the program prints, one line per fmt.Println().",
      },
      explanation: {
        id: "Menandai `\"red\"` lagi tidak menambah apa pun, jadi panjangnya 2. Membaca key yang tidak ada memberi `false` tanpa menambahkannya. `delete` pada key yang tidak ada tidak melakukan apa-apa. Sisanya hanya blue.",
        en: "Marking `\"red\"` again adds nothing, so the length is 2. Reading a missing key gives `false` without adding it. `delete` on a missing key does nothing. Only blue is left.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	colors := make(map[string]bool)
	colors["red"] = true
	colors["blue"] = true
	colors["red"] = true
	fmt.Println(len(colors))
	fmt.Println(colors["green"])
	delete(colors, "red")
	delete(colors, "green")
	fmt.Println(colors["red"], len(colors))
	_, ok := colors["blue"]
	fmt.Println(ok)
}`,
      },
    },
    {
      ...base,
      id: "go-set-1-sorted",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	seen := make(map[int]bool)
	for _, x := range []int{3, 1, 3, 2, 1} {
		seen[x] = true
	}
	keys := []int{}
	for x := range seen {
		keys = append(keys, x)
	}
	slices.Sort(keys)
	fmt.Println(len(seen), keys)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "5 [1 1 2 3 3]", en: "5 [1 1 2 3 3]" },
            { id: "3 [3 1 2]", en: "3 [3 1 2]" },
            { id: "3 [1 2 3]", en: "3 [1 2 3]" },
            { id: "4 [1 2 3 3]", en: "4 [1 2 3 3]" },
          ],
        },
      ],
      explanation: {
        id: "Map menyimpan tiap key sekali, jadi panjangnya 3. Urutan saat meloop map tidak pasti, tetapi `slices.Sort` mengurutkan `keys` dari kecil ke besar.",
        en: "A map keeps each key once, so its length is 3. The order of looping over a map is not fixed, but `slices.Sort` puts `keys` in order from small to large.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-set-1-first-repeat",
      prompt: fill,
      explanation: {
        id: "Sebelum menandai, loop memeriksa apakah nilainya sudah pernah dilihat. Nilai 8 muncul lagi pada putaran ketiga, jadi `repeat = 8` dan `break` berjalan. Nilai 5 yang juga berulang tidak pernah dicapai.",
        en: "Before marking, the loop checks whether the value was seen already. 8 shows up again on the third pass, so `repeat = 8` and `break` runs. The repeated 5 is never reached.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	numbers := []int{8, 5, 8, 5}
	seen := make(map[int]bool)
	repeat := -1
	for _, x := range numbers {
		if seen[x] {
			repeat = x
			break
		}
		seen[x] = true
	}
	size := len(seen)
	fmt.Println(repeat, size)
}`,
        checkpoints: [
          { line: 14, visit: 1, variables: ["x", "repeat"] },
          { line: 11, visit: 1, variables: ["x", "repeat"] },
          { line: 16, visit: 1, variables: ["repeat", "size"] },
        ],
      },
    },
    {
      ...base,
      id: "go-set-1-identity",
      prompt: {
        id: "`struct` menggabungkan beberapa field. `&Point{1, 1}` membuat struct baru dan memberi pointer (alamatnya), dan `*a` adalah struct yang ditunjuk `a`. Tulis semua output program, satu baris per fmt.Println().",
        en: "A `struct` groups several fields. `&Point{1, 1}` creates a new struct and gives a pointer (its address), and `*a` is the struct that `a` points to. Write everything the program prints, one line per fmt.Println().",
      },
      explanation: {
        id: "`boxes` memakai pointer sebagai key, jadi yang dibandingkan alamatnya. `a` dan `b` adalah dua alamat, sedangkan `c` sama dengan `a`. `&Point{1, 1}` yang baru punya alamat lain. `values` memakai struct sebagai key, dibandingkan dari isinya, sehingga hanya tersimpan sekali.",
        en: "`boxes` uses pointers as keys, so addresses are compared. `a` and `b` are two addresses, while `c` equals `a`. A new `&Point{1, 1}` has another address. `values` uses structs as keys, compared by content, so only one is stored.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

type Point struct {
	x int
	y int
}

func main() {
	a := &Point{1, 1}
	b := &Point{1, 1}
	c := a
	boxes := make(map[*Point]bool)
	boxes[a] = true
	boxes[b] = true
	boxes[c] = true
	fmt.Println(len(boxes))
	fmt.Println(boxes[c])
	fmt.Println(boxes[&Point{1, 1}])
	values := make(map[Point]bool)
	values[*a] = true
	values[*b] = true
	fmt.Println(len(values))
}`,
      },
    },
    {
      ...base,
      id: "go-set-1-has-cost",
      prompt: {
        id: "Hitung hanya pemanggilan `fmt.Println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `fmt.Println()` calls when `work(n)` is called once. How many are there for n = 6, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Loop pertama mencetak sekali per putaran, walaupun map hanya pernah berisi 0, 1, dan 2. Loop kedua berjalan `n` kali dan mencetak sekali per putaran, apa pun nilai `seen[i]`. Totalnya 2n, linear.",
        en: "The first loop prints once per pass, although the map only ever holds 0, 1 and 2. The second loop runs `n` times and prints once per pass, whatever `seen[i]` is. The total is 2n, linear.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	seen := make(map[int]bool)
	for i := range n {
		seen[i%3] = true
		fmt.Println("add", i)
	}
	for i := range n {
		fmt.Println(seen[i])
	}
}`,
        call: "work(n)",
        n: 6,
        formula: "2n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "go-set-1-unique",
      prompt: {
        id: "`unique(xs)` harus mengembalikan slice baru berisi nilai `xs` tanpa duplikat, sesuai urutan kemunculan pertama. `xs` boleh kosong dan tidak boleh diubah.",
        en: "`unique(xs)` must return a new slice with the values of `xs` without duplicates, in the order of first appearance. `xs` may be empty and must not be changed.",
      },
      starter: `func unique(xs []int) []int {
	return xs
}`,
      solution: `func unique(xs []int) []int {
	seen := make(map[int]bool)
	result := []int{}
	for _, x := range xs {
		if !seen[x] {
			seen[x] = true
			result = append(result, x)
		}
	}
	return result
}`,
      explanation: {
        id: "Map mencatat nilai yang sudah dilihat, dan slice `result` menjaga urutannya. Mengumpulkan key dengan meloop map memang membuang duplikat, tetapi urutannya tidak pasti.",
        en: "The map records the values already seen, and the slice `result` keeps the order. Collecting the keys by looping over the map does remove duplicates, but the order is not fixed.",
      },
      task: {
        type: "code",
        tests: [
          { call: "unique([]int{2, 1, 2, 3, 1})", expected: "[]int{2, 1, 3}" },
          { call: "unique([]int{5, 5, 5})", expected: "[]int{5}" },
          { call: "unique([]int{})", expected: "[]int{}", hidden: true },
          { call: "unique([]int{9, 4, 7, 4, 9})", expected: "[]int{9, 4, 7}", hidden: true },
          { call: "func() []int { xs := []int{1, 1, 2}; unique(xs); return xs }()", expected: "[]int{1, 1, 2}", hidden: true },
        ],
      },
    },
  ],
};

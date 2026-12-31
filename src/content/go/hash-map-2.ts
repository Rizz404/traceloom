import type { LevelContent } from "../types";

const base = { version: 1, level: "hash-map-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const hashMap2: LevelContent = {
  lesson: {
    level: "hash-map-2",
    sections: [
      {
        title: { id: "Turus di kertas", en: "Tally marks on paper" },
        body: {
          id: "Saat menghitung suara ketua kelas, kamu menulis setiap nama sekali, lalu menambah satu garis tiap kali nama itu disebut. Di program, nama adalah key dan jumlah garis adalah value.\n\nPolanya satu baris: `counts[name]++`. Kalau key belum ada, map memberi 0, lalu ditambah 1 dan disimpan.\n\nKarena map tidak punya urutan, program di bawah mencatat setiap nama baru di slice `names`, lalu mengurutkannya dengan `slices.Sort` sebelum mencetak. Hasilnya `ani 3` lalu `budi 1`.",
          en: "When you count votes for a class president, you write each name once and add a mark every time the name is called. In a program, the name is the key and the number of marks is the value.\n\nThe pattern is one line: `counts[name]++`. When the key is missing, the map gives 0, then 1 is added and stored.\n\nBecause a map has no order, the program below records every new name in the slice `names`, then sorts it with `slices.Sort` before printing. The result is `ani 3` and then `budi 1`.",
        },
        code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	counts := make(map[string]int)
	names := []string{}
	for _, name := range []string{"budi", "ani", "ani", "ani"} {
		if counts[name] == 0 {
			names = append(names, name)
		}
		counts[name]++
	}
	slices.Sort(names)
	for _, name := range names {
		fmt.Println(name, counts[name])
	}
}`,
      },
      {
        title: { id: "Mengelompokkan", en: "Grouping" },
        body: {
          id: "Untuk mengelompokkan, value-nya berupa slice. Tentukan dulu key kelompoknya, misalnya huruf pertama sebuah kata, yaitu `word[:1]`.\n\nKalau kelompok itu belum ada, map memberi slice `nil`, dan `append` pada slice `nil` langsung bekerja. Jadi satu baris cukup: `groups[key] = append(groups[key], word)`. Hasil `append` harus disimpan kembali ke map.\n\n`len(groups[key]) == 0` berarti kelompok itu baru. Saat itu key-nya dicatat di `keys`, supaya bisa dicetak sesuai urutan dibuat.",
          en: "To group items, the value is a slice. First decide the group key, for example the first letter of a word, `word[:1]`.\n\nWhen the group does not exist yet, the map gives a `nil` slice, and `append` works on a `nil` slice right away. So one line is enough: `groups[key] = append(groups[key], word)`. The result of `append` must be stored back into the map.\n\n`len(groups[key]) == 0` means the group is new. Its key is then recorded in `keys`, so the groups can be printed in the order they were created.",
        },
        code: `package main

import "fmt"

func main() {
	groups := make(map[string][]string)
	keys := []string{}
	for _, word := range []string{"apple", "bean", "apricot"} {
		key := word[:1]
		if len(groups[key]) == 0 {
			keys = append(keys, key)
		}
		groups[key] = append(groups[key], word)
	}
	for _, key := range keys {
		fmt.Println(key, groups[key])
	}
}`,
      },
      {
        title: { id: "Mencari yang terbanyak", en: "Finding the most frequent" },
        body: {
          id: "Setelah semua dihitung, cari pemenangnya sambil menyimpan pemenang sementara dan jumlah terbaik. Ganti keduanya kalau kamu menemukan jumlah yang lebih besar.\n\nPerhatikan kasus seri. Dengan `>`, yang diperiksa lebih dulu tetap menang. Dengan `>=`, yang diperiksa belakangan mengambil alih. Tentukan aturan seri yang kamu mau sebelum menulis kondisinya.\n\nJangan menentukan pemenang dengan meloop map, karena urutannya tidak pasti dan hasil seri bisa berubah. Loop slice asalnya, atau slice berisi key yang urutannya kamu tentukan.",
          en: "After everything is counted, look for the winner while keeping the current winner and the best count. Replace both when you find a larger count.\n\nWatch for ties. With `>` the one checked first keeps winning. With `>=` a later one takes over. Decide which tie rule you want before you write the condition.\n\nDo not pick a winner by looping over the map, because its order is not fixed and a tie could change. Loop over the original slice, or over a slice of keys whose order you decide.",
        },
      },
      {
        title: { id: "Pasangan dalam satu kali jalan", en: "Pairs in one pass" },
        body: {
          id: "Cari dua angka yang jumlahnya 9. Dua loop bersarang mencoba semua pasangan, yaitu O(n^2). Dengan map, cukup satu loop: simpan setiap angka beserta index-nya.\n\nDi setiap putaran, hitung pasangan yang dibutuhkan, yaitu `9 - n`. `if j, ok := seen[need]; ok` mengambil dua nilai lalu langsung memeriksa `ok`. Kalau pasangannya sudah tersimpan, jawabannya ketemu. Lalu simpan angka sekarang.\n\nUrutan ini penting: periksa dulu, baru simpan. Kalau dibalik, sebuah angka bisa berpasangan dengan dirinya sendiri. Di contoh, baru pada index 2 pasangan 7 ditemukan di index 1. Karena lookup O(1) rata-rata, seluruh loop menjadi O(n) rata-rata.",
          en: "Find two numbers that add up to 9. Two nested loops try every pair, which is O(n^2). With a map, one loop is enough: store each number with its index.\n\nIn every turn, compute the partner you need, `9 - n`. `if j, ok := seen[need]; ok` takes two values and then checks `ok` at once. If the partner is already stored, you have the answer. Then store the current number.\n\nThe order matters: check first, then store. The other way around, a number could pair with itself. In the example, only at index 2 is the partner 7 found at index 1. Because lookup is O(1) on average, the whole loop is O(n) on average.",
        },
        code: `package main

import "fmt"

func main() {
	nums := []int{4, 7, 2}
	seen := make(map[int]int)
	for i, n := range nums {
		need := 9 - n
		if j, ok := seen[need]; ok {
			fmt.Println(j, i)
		}
		seen[n] = i
	}
}`,
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Sebelum menulis kode, jawab tiga hal. Apa key-nya? Apa value-nya: jumlah, slice, atau index? Apa yang terjadi saat key belum ada?",
          en: "Before writing code, answer three things. What is the key? What is the value: a count, a slice or an index? What happens when the key is missing?",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-hash-map-2-letters",
      prompt: predict,
      explanation: {
        id: "`order` mencatat huruf saat pertama kali muncul, yaitu c, o, a. `counts[ch]++` mulai dari 0 untuk huruf baru. Loop kedua membaca slice itu, sehingga urutannya bukan abjad dan bukan menurut jumlah.",
        en: "`order` records a letter when it first appears: c, o, a. `counts[ch]++` starts from 0 for a new letter. The second loop reads that slice, so the order is not alphabetical and not sorted by count.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	counts := make(map[rune]int)
	order := []rune{}
	for _, ch := range "cocoa" {
		if counts[ch] == 0 {
			order = append(order, ch)
		}
		counts[ch]++
	}
	for _, ch := range order {
		fmt.Println(string(ch), counts[ch])
	}
}`,
      },
    },
    {
      ...base,
      id: "go-hash-map-2-group",
      prompt: fill,
      explanation: {
        id: "Key kelompok adalah panjang kata. `\"on\"` membuat kelompok 2, `\"cat\"` membuat kelompok 3, lalu `\"up\"` masuk ke kelompok 2 yang sudah ada. Jumlah kelompok tidak bertambah saat key sudah ada.",
        en: "The group key is the word length. `\"on\"` creates group 2, `\"cat\"` creates group 3, and `\"up\"` joins the existing group 2. The number of groups does not grow when the key already exists.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	groups := make(map[int][]string)
	total := 0
	last := []string{}
	for _, word := range []string{"on", "cat", "up"} {
		key := len(word)
		groups[key] = append(groups[key], word)
		last = groups[key]
		total = len(groups)
	}
	fmt.Println(last, total)
}`,
        checkpoints: [
          { line: 13, visit: 1, variables: ["last", "total"] },
          { line: 13, visit: 2, variables: ["last", "total"] },
          { line: 13, visit: 3, variables: ["last", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-hash-map-2-tie",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	votes := map[string]int{"red": 4, "blue": 6, "green": 6}
	winner := ""
	best := 0
	for _, color := range []string{"red", "blue", "green"} {
		if votes[color] >= best {
			winner = color
			best = votes[color]
		}
	}
	fmt.Println(winner, best)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "green 6", en: "green 6" },
            { id: "red 4", en: "red 4" },
            { id: "blue 6", en: "blue 6" },
            { id: "blue green 6", en: "blue green 6" },
          ],
        },
      ],
      explanation: {
        id: "Loop memeriksa warna sesuai urutan slice. Kondisinya memakai `>=`, jadi nilai yang sama ikut menggantikan pemenang. green datang setelah blue dengan jumlah 6, sehingga green menang. Dengan `>`, pemenangnya adalah blue.",
        en: "The loop checks the colors in the order of the slice. The condition uses `>=`, so an equal count also replaces the winner. green comes after blue with a count of 6, so green wins. With `>` blue would win.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-hash-map-2-pair",
      prompt: predict,
      explanation: {
        id: "Program memeriksa dulu apakah pasangan `10 - n` sudah tersimpan, baru menyimpan angka beserta index-nya. Pada index 2, angka 8 menemukan 2 di index 0. Pada index 3, angka 5 belum menemukan 5 lain. Pada index 4, angka 5 menemukan 5 di index 3. Angka 5 hanya satu key, jadi `len` akhirnya 4.",
        en: "The program first checks whether the partner `10 - n` is already stored, and only then stores the number with its index. At index 2, the number 8 finds 2 from index 0. At index 3, the number 5 finds no other 5 yet. At index 4, the number 5 finds the 5 from index 3. The number 5 is one key only, so the final `len` is 4.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	nums := []int{2, 6, 8, 5, 5}
	seen := make(map[int]int)
	for i, n := range nums {
		if j, ok := seen[10-n]; ok {
			fmt.Println(j, i)
		}
		seen[n] = i
	}
	fmt.Println(len(seen))
}`,
      },
    },
    {
      ...base,
      id: "go-hash-map-2-most-frequent",
      prompt: {
        id: "Lengkapi `mostFrequent(words)`. Kembalikan kata yang paling sering muncul. Kalau ada beberapa kata dengan jumlah yang sama, kembalikan kata yang pertama kali muncul di `words`. Untuk slice kosong, kembalikan `\"\"`. Setiap kata tidak kosong.",
        en: "Complete `mostFrequent(words)`. Return the word that appears most often. When several words have the same count, return the one that appears first in `words`. For an empty slice, return `\"\"`. No word is empty.",
      },
      starter: `func mostFrequent(words []string) string {
	return words[0]
}`,
      solution: `func mostFrequent(words []string) string {
	counts := make(map[string]int)
	for _, word := range words {
		counts[word]++
	}
	winner := ""
	best := 0
	for _, word := range words {
		if counts[word] > best {
			winner = word
			best = counts[word]
		}
	}
	return winner
}`,
      explanation: {
        id: "Hitung dulu semua kata, lalu loop `words` lagi, bukan map. Dengan begitu kata diperiksa sesuai urutan kemunculannya, dan `>` mempertahankan kata yang lebih awal saat seri.",
        en: "Count every word first, then loop over `words` again, not over the map. That way words are checked in the order they appear, and `>` keeps the earlier word on a tie.",
      },
      task: {
        type: "code",
        tests: [
          { call: `mostFrequent([]string{"a", "b", "b"})`, expected: `"b"` },
          { call: `mostFrequent([]string{"x", "y", "x", "z"})`, expected: `"x"` },
          { call: `mostFrequent([]string{"b", "a", "a", "b"})`, expected: `"b"`, hidden: true },
          { call: "mostFrequent([]string{})", expected: `""`, hidden: true },
          { call: `mostFrequent([]string{"c", "d", "d", "e", "e"})`, expected: `"d"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-hash-map-2-pair-indices",
      prompt: {
        id: "Tulis `pairIndices(nums, target)`. Kembalikan slice `{i, j}` dengan `i < j` dan `nums[i] + nums[j]` sama dengan `target`. Kalau ada beberapa pasangan, pilih yang `j`-nya paling kecil. Kalau nilai pasangannya muncul beberapa kali sebelum `j`, pakai index yang paling akhir. Kalau tidak ada pasangan, kembalikan slice kosong. Usahakan cukup satu loop.",
        en: "Write `pairIndices(nums, target)`. Return the slice `{i, j}` with `i < j` and `nums[i] + nums[j]` equal to `target`. When there are several pairs, pick the one with the smallest `j`. When the partner value appears more than once before `j`, use its latest index. When there is no pair, return an empty slice. Try to use a single loop.",
      },
      starter: `func pairIndices(nums []int, target int) []int {
	return nil
}`,
      solution: `func pairIndices(nums []int, target int) []int {
	seen := make(map[int]int)
	for j, n := range nums {
		if i, ok := seen[target-n]; ok {
			return []int{i, j}
		}
		seen[n] = j
	}
	return []int{}
}`,
      explanation: {
        id: "Simpan nilai dan index-nya sambil berjalan, lalu cari `target - n` sebelum menyimpan nilai sekarang. Dengan begitu satu elemen tidak dipakai dua kali. Periksa keberadaan key dengan comma-ok, karena index 0 sama dengan hasil untuk key yang tidak ada.",
        en: "Store each value with its index as you go, and look up `target - n` before storing the current value. That way one element is never used twice. Test for the key with comma-ok, because index 0 looks the same as the result for a missing key.",
      },
      task: {
        type: "code",
        tests: [
          { call: "pairIndices([]int{2, 7, 11}, 9)", expected: "[]int{0, 1}" },
          { call: "pairIndices([]int{1, 5, 3, 4}, 7)", expected: "[]int{2, 3}" },
          { call: "pairIndices([]int{3, 1}, 6)", expected: "[]int{}", hidden: true },
          { call: "pairIndices([]int{4, 4, 4}, 8)", expected: "[]int{0, 1}", hidden: true },
          { call: "pairIndices([]int{2, 2, 5}, 7)", expected: "[]int{1, 2}", hidden: true },
        ],
      },
    },
  ],
};

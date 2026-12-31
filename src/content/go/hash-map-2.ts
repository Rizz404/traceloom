import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "go-hash-map-2-only-repeated",
      prompt: predict,
      ...varying(
        [28, 12, 37],
        (int) => [int(21, 29), int(11, 19), int(31, 39)],
        ([a, b, c]) => ({
          explanation: {
            id: `Hitungannya: ${a} muncul 2 kali, ${b} 3 kali, ${c} sekali. \`order\` menyimpan urutan pertama kali muncul, dan hanya hitungan lebih dari 1 yang dicetak. Jadi ${a} lebih dulu walaupun ${b} lebih sering dan lebih kecil.`,
            en: `The counts are: ${a} appears 2 times, ${b} 3 times, ${c} once. \`order\` keeps the order of first appearance, and only counts above 1 are printed. So ${a} comes first even though ${b} is more frequent and smaller.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	counts := make(map[int]int)
	order := []int{}
	for _, n := range []int{${a}, ${b}, ${c}, ${b}, ${a}, ${b}} {
		if counts[n] == 0 {
			order = append(order, n)
		}
		counts[n]++
	}
	for _, n := range order {
		if counts[n] > 1 {
			fmt.Println(n, counts[n])
		}
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-2-second-time",
      prompt: predict,
      ...varying(
        [19, 24, 31],
        (int) => [int(11, 19), int(21, 29), int(31, 39)],
        ([a, b, c]) => ({
          explanation: {
            id: `Sebuah angka dicetak hanya saat hitungannya tepat 2, yaitu kemunculan keduanya. Kemunculan ketiga ${a} tidak mencetak lagi, dan ${c} hanya muncul sekali.`,
            en: `A number is printed only when its count is exactly 2, on its second appearance. The third ${a} prints nothing again, and ${c} appears only once.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	counts := make(map[int]int)
	for _, n := range []int{${a}, ${b}, ${a}, ${a}, ${b}, ${c}} {
		counts[n]++
		if counts[n] == 2 {
			fmt.Println(n)
		}
	}
	fmt.Println(len(counts))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-2-first-unique",
      prompt: predict,
      ...varying(
        [11, 27, 39, 44],
        (int) => [int(11, 19), int(21, 29), int(31, 39), int(41, 49)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Loop pertama menghitung semua angka. Loop kedua membaca slice asli dari depan: ${a} dan ${b} punya hitungan 2, lalu ${c} punya hitungan 1. \`break\` berhenti di sana, jadi ${d} tidak dicetak.`,
            en: `The first loop counts every number. The second loop reads the original slice from the front: ${a} and ${b} have count 2, then ${c} has count 1. \`break\` stops there, so ${d} is not printed.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	nums := []int{${a}, ${b}, ${a}, ${c}, ${b}, ${d}}
	counts := make(map[int]int)
	for _, n := range nums {
		counts[n]++
	}
	for _, n := range nums {
		if counts[n] == 1 {
			fmt.Println(n)
			break
		}
	}
	fmt.Println(len(counts))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-2-store-first",
      prompt: {
        id: "Program ini menyimpan dulu, baru memeriksa. Apa output-nya?",
        en: "This program stores first and checks afterwards. What does it print?",
      },
      code: `package main

import "fmt"

func main() {
	nums := []int{4, 1, 7}
	seen := make(map[int]int)
	for i, n := range nums {
		seen[n] = i
		if j, ok := seen[8-n]; ok {
			fmt.Println(j, i)
		}
	}
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "hanya 1 2", en: "only 1 2" },
            { id: "0 0 lalu 1 2", en: "0 0 then 1 2" },
            { id: "hanya 0 0", en: "only 0 0" },
            { id: "tidak ada output", en: "no output" },
          ],
        },
      ],
      explanation: {
        id: "Di index 0, angka 4 sudah tersimpan saat program mencari 8 - 4 = 4, jadi ia berpasangan dengan dirinya sendiri dan tercetak 0 0. Di index 2, angka 7 menemukan 1 di index 1.",
        en: "At index 0, the number 4 is already stored when the program looks for 8 - 4 = 4, so it pairs with itself and prints 0 0. At index 2, the number 7 finds 1 at index 1.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-hash-map-2-totals",
      prompt: fill,
      ...varying(
        [9, 23, 2],
        (int) => [int(2, 9), int(21, 29), int(2, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Value di sini adalah total uang, bukan jumlah kemunculan. ana mulai dengan ${a}, budi ${b}, lalu belanja kedua ana menambah ${c} menjadi ${a + c}. Jumlah orang tetap 2.`,
            en: `The value here is a total amount, not a number of appearances. ana starts with ${a}, budi with ${b}, then the second purchase of ana adds ${c} to make ${a + c}. The number of people stays 2.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	names := []string{"ana", "budi", "ana"}
	amounts := []int{${a}, ${b}, ${c}}
	totals := make(map[string]int)
	last := 0
	people := 0
	for i, name := range names {
		totals[name] += amounts[i]
		last = totals[name]
		people = len(totals)
	}
	fmt.Println(last, people)
}`,
            checkpoints: [
              { line: 14, visit: 1, variables: ["last", "people"] },
              { line: 14, visit: 2, variables: ["last", "people"] },
              { line: 14, visit: 3, variables: ["last", "people"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-2-lost-append",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	groups := make(map[int][]string)
	for _, word := range []string{"on", "cat", "up"} {
		group := groups[len(word)]
		group = append(group, word)
	}
	fmt.Println(len(groups), len(groups[2]))
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "2 2", en: "2 2" },
            { id: "2 0", en: "2 0" },
            { id: "0 0", en: "0 0" },
            { id: "3 2", en: "3 2" },
          ],
        },
      ],
      explanation: {
        id: "`append` membuat hasil baru yang hanya disimpan di `group`. Tidak ada yang ditulis kembali ke `groups`, jadi map tetap kosong. Perbaikannya: `groups[len(word)] = group`.",
        en: "The result of `append` is kept only in `group`. Nothing is written back to `groups`, so the map stays empty. The fix is `groups[len(word)] = group`.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-hash-map-2-use-up",
      prompt: fill,
      ...varying(
        [9, 11, 25],
        (int) => [int(1, 9), int(11, 19), int(21, 29)],
        ([a, b, c]) => ({
          explanation: {
            id: `Awalnya ${a} berjumlah 2, ${b} 1, dan ${c} 1. Mengambil ${a} menyisakan 1. Mengambil ${c} dan ${b} menyisakan 0, sehingga key-nya dihapus. Akhirnya hanya ${a} yang tersisa di map.`,
            en: `At first ${a} has 2, ${b} 1 and ${c} 1. Taking ${a} leaves 1. Taking ${c} and ${b} leaves 0, so those keys are deleted. In the end only ${a} is left in the map.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	counts := make(map[int]int)
	for _, x := range []int{${a}, ${b}, ${a}, ${c}} {
		counts[x]++
	}
	left := 0
	size := 0
	for _, x := range []int{${a}, ${c}, ${b}} {
		counts[x]--
		left = counts[x]
		if left == 0 {
			delete(counts, x)
		}
		size = len(counts)
	}
	fmt.Println(left, size)
}`,
            checkpoints: [
              { line: 18, visit: 1, variables: ["left", "size"] },
              { line: 18, visit: 2, variables: ["left", "size"] },
              { line: 18, visit: 3, variables: ["left", "size"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-2-best-score",
      prompt: {
        id: "Perbaiki `bestScores(names, scores)`. `scores[i]` adalah skor milik `names[i]`, dan kedua slice sama panjang. Kembalikan map dari nama ke skor tertingginya. Skor bisa negatif. Untuk slice kosong, kembalikan map kosong.",
        en: "Fix `bestScores(names, scores)`. `scores[i]` is a score of `names[i]`, and both slices have the same length. Return a map from each name to its highest score. Scores may be negative. For empty slices, return an empty map.",
      },
      starter: `func bestScores(names []string, scores []int) map[string]int {
	best := make(map[string]int)
	for i, name := range names {
		if scores[i] > best[name] {
			best[name] = scores[i]
		}
	}
	return best
}`,
      solution: `func bestScores(names []string, scores []int) map[string]int {
	best := make(map[string]int)
	for i, name := range names {
		current, ok := best[name]
		if !ok || scores[i] > current {
			best[name] = scores[i]
		}
	}
	return best
}`,
      explanation: {
        id: "Key yang belum ada memberi 0, sehingga skor negatif atau 0 tidak pernah disimpan. Pakai comma-ok: untuk key baru, simpan skor itu apa adanya.",
        en: "A missing key gives 0, so a negative score or 0 is never stored. Use comma-ok: for a new key, store the score as it is.",
      },
      task: {
        type: "code",
        tests: [
          { call: `bestScores([]string{"a", "b", "a"}, []int{3, 5, 9})`, expected: `map[string]int{"a": 9, "b": 5}` },
          { call: `bestScores([]string{"a", "a"}, []int{-7, -2})`, expected: `map[string]int{"a": -2}` },
          { call: "bestScores([]string{}, []int{})", expected: "map[string]int{}", hidden: true },
          { call: `bestScores([]string{"x", "x"}, []int{8, 1})`, expected: `map[string]int{"x": 8}`, hidden: true },
          { call: `bestScores([]string{"a", "b"}, []int{0, -4})`, expected: `map[string]int{"a": 0, "b": -4}`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-hash-map-2-count-pairs",
      prompt: {
        id: "Tulis `countPairs(nums, target)`. Kembalikan banyaknya pasangan index `i < j` dengan `nums[i] + nums[j]` sama dengan `target`. Nilai yang sama di index berbeda dihitung sebagai pasangan berbeda. Kalau tidak ada pasangan, kembalikan 0. Usahakan cukup satu loop.",
        en: "Write `countPairs(nums, target)`. Return the number of index pairs `i < j` with `nums[i] + nums[j]` equal to `target`. Equal values at different indexes make different pairs. When there is no pair, return 0. Try to use a single loop.",
      },
      starter: `func countPairs(nums []int, target int) int {
	return 0
}`,
      solution: `func countPairs(nums []int, target int) int {
	counts := make(map[int]int)
	total := 0
	for _, x := range nums {
		total += counts[target-x]
		counts[x]++
	}
	return total
}`,
      explanation: {
        id: "Simpan berapa kali tiap nilai sudah lewat. Angka sekarang berpasangan dengan semua kemunculan sebelumnya dari `target - x`, jadi tambahkan jumlahnya. Menyimpan hanya ada atau tidaknya akan menghitung terlalu sedikit.",
        en: "Keep how many times each value has passed. The current number pairs with every earlier appearance of `target - x`, so add that count. Storing only whether it was there counts too few.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countPairs([]int{1, 3, 1, 3}, 4)", expected: "4" },
          { call: "countPairs([]int{1, 2, 3}, 4)", expected: "1" },
          { call: "countPairs([]int{}, 4)", expected: "0", hidden: true },
          { call: "countPairs([]int{2, 2, 2}, 4)", expected: "3", hidden: true },
          { call: "countPairs([]int{5}, 10)", expected: "0", hidden: true },
        ],
      },
    },
  ],
};

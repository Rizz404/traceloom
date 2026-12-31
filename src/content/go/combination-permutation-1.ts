import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "combination-permutation-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const combinationPermutation1: LevelContent = {
  lesson: {
    level: "combination-permutation-1",
    sections: [
      {
        title: { id: "Memilih topping", en: "Picking toppings" },
        body: {
          id: "Kamu memesan es krim dengan tiga topping yang tersedia. Boleh tanpa topping, satu, dua, atau semuanya. Setiap pilihan itu adalah subset.\n\nKeju lalu cokelat sama saja dengan cokelat lalu keju. Pada combination, urutan tidak penting. Combination adalah subset dengan ukuran tertentu, misalnya tepat dua topping.\n\nTiap elemen punya dua kemungkinan, diambil atau tidak. Jadi n elemen punya 2^n subset. Untuk 3 elemen ada 8.\n\nAngka itu muncul dari perkalian: 2 pilihan untuk topping pertama, dikali 2 untuk yang kedua, dikali 2 untuk yang ketiga. Menambah satu topping baru membuat jumlah subset berlipat dua, karena setiap subset lama bisa muncul dengan atau tanpa topping baru itu.\n\nSubset kosong juga dihitung. Memesan tanpa topping tetap merupakan satu pilihan yang sah. Lupa menghitungnya membuat jawabanmu kurang satu. Untuk memeriksa hasil programmu, hitung jumlah subset yang tercetak lalu bandingkan dengan 2^n.",
          en: "You order ice cream with three toppings on offer. You may take none, one, two or all. Each such pick is a subset.\n\nCheese then chocolate is the same as chocolate then cheese. In a combination, order does not matter. A combination is a subset of a set size, for example exactly two toppings.\n\nEach element has two options, taken or not. So n elements have 2^n subsets. For 3 elements there are 8.\n\nThe number comes from multiplying: 2 options for the first topping, times 2 for the second, times 2 for the third. Adding one new topping doubles the number of subsets, because every old subset can appear with or without it.\n\nThe empty subset counts too. Ordering no topping is still a valid choice. Forgetting it leaves your answer one short. To check your program, count the printed subsets and compare the number with 2^n.",
        },
      },
      {
        title: { id: "Ambil atau lewati", en: "Take or skip" },
        body: {
          id: "Cara paling langsung adalah memutuskan satu elemen per level. Cabang pertama mengambilnya, cabang kedua melewatinya.\n\nProgram di bawah memakai teks `ab`. `items[i:i+1]` adalah string satu huruf. Jejaknya: ambil a, ambil b, cetak `[ab]`. Lewati b, cetak `[a]`. Kembali, lewati a, ambil b, cetak `[b]`. Terakhir lewati keduanya, cetak `[]`.\n\nHanya ujung pohon yang mencetak, sehingga setiap subset muncul tepat sekali.",
          en: "The most direct way decides one element per level. The first branch takes it and the second skips it.\n\nThe program below uses the text `ab`. `items[i:i+1]` is a one letter string. The trace: take a, take b, print `[ab]`. Skip b, print `[a]`. Go back, skip a, take b, print `[b]`. Finally skip both and print `[]`.\n\nOnly the ends of the tree print, so every subset appears exactly once.",
        },
        code: `package main

import "fmt"

func choose(items string, i int, picked string) {
	if i == len(items) {
		fmt.Println("[" + picked + "]")
		return
	}
	choose(items, i+1, picked+items[i:i+1])
	choose(items, i+1, picked)
}

func main() {
	choose("ab", 0, "")
}`,
      },
      {
        title: { id: "Combination dengan start", en: "Combinations with start" },
        body: {
          id: "Untuk memilih tepat k elemen, loop mulai dari `start`, dan pemanggilan berikutnya memakai `i+1`. Artinya pilihan berikutnya selalu di sebelah kanan. Itu sebabnya `ba` tidak muncul setelah `ab`.\n\nProgram di bawah memilih 2 dari `abc` dan mencetak `ab`, `ac`, `bc`.\n\nKalau baris 11 memakai `i`, huruf yang sama boleh diulang. Kalau loop selalu mulai dari 0, urutan yang berbeda ikut dihitung.",
          en: "To pick exactly k elements, the loop begins at `start` and the next call gets `i+1`. So the next pick is always to the right. That is why `ba` never appears after `ab`.\n\nThe program below picks 2 from `abc` and prints `ab`, `ac` and `bc`.\n\nIf line 11 passed `i`, the same letter could repeat. If the loop always began at 0, different orders would be counted too.",
        },
        code: `package main

import "fmt"

func choose(items string, start int, text string) {
	if len(text) == 2 {
		fmt.Println(text)
		return
	}
	for i := start; i < len(items); i++ {
		choose(items, i+1, text+items[i:i+1])
	}
}

func main() {
	choose("abc", 0, "")
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tanyakan dua hal: apakah urutan penting, dan bolehkah satu elemen dipakai berulang?\n\nUntuk semua subset, pikirkan ambil atau lewati. Untuk ukuran k, pakai `start` dan berhenti saat panjangnya k. Kalau pilihannya disimpan dalam slice, simpan salinannya.\n\nJumlah subset berlipat dua setiap tambah satu elemen, jadi cara ini hanya praktis untuk input kecil.",
          en: "Ask two things: does order matter, and may one element be used again?\n\nFor all subsets, think take or skip. For size k, use `start` and stop when the length is k. When the picks live in a slice, store a copy of it.\n\nThe number of subsets doubles with each extra element, so this is practical only for small inputs.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-combination-permutation-1-subset-order",
      prompt: {
        id: "Tulis semua output program, satu baris per `fmt.Println()`.",
        en: "Write everything the program prints, one line per `fmt.Println()`.",
      },
      explanation: {
        id: "Setiap pemanggilan mencetak subset saat ini sebelum menambah elemen. Recursion menyelesaikan semua subset yang diawali 4 dulu, baru pindah ke 5 lalu 6. Subset kosong tercetak pertama sebagai `[]`.",
        en: "Every call prints the current subset before adding elements. The recursion finishes all subsets that start with 4 first, then moves to 5 and 6. The empty subset prints first as `[]`.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func walk(items, path []int, start int) {
	fmt.Println(path)
	for i := start; i < len(items); i++ {
		path = append(path, items[i])
		walk(items, path, i+1)
		path = path[:len(path)-1]
	}
}

func main() {
	walk([]int{4, 5, 6}, []int{}, 0)
}`,
      },
    },
    {
      ...base,
      id: "go-combination-permutation-1-count",
      prompt: {
        id: "Ada 5 buah berbeda. Urutan pemilihan tidak penting.",
        en: "There are 5 different fruits. The order of picking does not matter.",
      },
      choices: [
        {
          prompt: { id: "Banyaknya semua subset, termasuk yang kosong", en: "Number of all subsets, including the empty one" },
          options: [
            { id: "10", en: "10" },
            { id: "32", en: "32" },
            { id: "120", en: "120" },
          ],
        },
        {
          prompt: { id: "Banyaknya cara memilih tepat 2 buah", en: "Number of ways to pick exactly 2 fruits" },
          options: [
            { id: "10", en: "10" },
            { id: "20", en: "20" },
            { id: "25", en: "25" },
          ],
        },
      ],
      explanation: {
        id: "Tiap buah punya dua pilihan, ambil atau tidak, jadi 2^5 = 32 subset. Untuk dua buah ada 5 × 4 = 20 urutan, dibagi 2 karena urutan tidak penting, hasilnya 10.",
        en: "Each fruit has two options, take it or not, so there are 2^5 = 32 subsets. For two fruits there are 5 × 4 = 20 ordered picks, divided by 2 because order does not matter, which gives 10.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-combination-permutation-1-pair-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "Fill in the variables right after the given line has run. Write slices like [1 2].",
      },
      explanation: {
        id: "Parameter `start` membuat pilihan berikutnya selalu berada di kanan pilihan sebelumnya. Pasangan yang terbentuk adalah [2 4], [2 8], lalu [4 8]. Pasangan seperti [8 4] tidak pernah muncul.",
        en: "The `start` parameter keeps the next pick to the right of the previous one. The pairs formed are [2 4], [2 8] and then [4 8]. A pair like [8 4] never appears.",
      },
      task: {
        type: "trace",
        code: `package main

var items = []int{2, 4, 8}
var path []int
var count int

func walk(start int) {
	if len(path) == 2 {
		count++
		return
	}
	for i := start; i < len(items); i++ {
		path = append(path, items[i])
		walk(i + 1)
		path = path[:len(path)-1]
	}
}

func main() {
	walk(0)
}`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["path", "count"] },
          { line: 9, visit: 2, variables: ["path", "count"] },
          { line: 9, visit: 3, variables: ["path", "count"] },
        ],
      },
    },
    {
      ...base,
      id: "go-combination-permutation-1-subset-logs",
      prompt: {
        id: "Hitung hanya pemanggilan `fmt.Println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `fmt.Println()` calls when `work(n)` is called once. How many are there for n = 7, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Setiap level bercabang dua: ambil atau lewati. Setelah n level ada 2^n ujung, dan hanya ujung yang mencetak. Menambah satu elemen menggandakan jumlahnya, jadi eksponensial.",
        en: "Every level splits in two: take or skip. After n levels there are 2^n ends, and only the ends print. One more element doubles the count, so it is exponential.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	choose(n, 0, 0)
}

func choose(n, i, size int) {
	if i == n {
		fmt.Println(size)
		return
	}
	choose(n, i+1, size+1)
	choose(n, i+1, size)
}`,
        call: "work(n)",
        n: 7,
        formula: "2^n",
        growth: "exponential",
      },
    },
    {
      ...base,
      id: "go-combination-permutation-1-reuse",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import (
	"fmt"
	"strings"
)

var result []string

func choose(start int, text string) {
	if len(text) == 2 {
		result = append(result, text)
		return
	}
	for i := start; i < 3; i++ {
		choose(i, text+"xyz"[i:i+1])
	}
}

func main() {
	choose(0, "")
	fmt.Println(strings.Join(result, " "))
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "xy xz yz", en: "xy xz yz" },
            { id: "xx xy xz yx yy yz zx zy zz", en: "xx xy xz yx yy yz zx zy zz" },
            { id: "xy xz yx yz zx zy", en: "xy xz yx yz zx zy" },
            { id: "xx xy xz yy yz zz", en: "xx xy xz yy yz zz" },
          ],
        },
      ],
      explanation: {
        id: "Pemanggilan memakai `i`, bukan `i+1`, sehingga huruf yang sama boleh dipilih lagi. `start` tetap mencegah mundur ke huruf sebelumnya, jadi `yx` tidak muncul.",
        en: "The call passes `i`, not `i+1`, so the same letter may be picked again. `start` still prevents going back to an earlier letter, so `yx` does not appear.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-combination-permutation-1-combine",
      prompt: {
        id: "`combine(n, k int) [][]int` harus mengembalikan semua cara memilih `k` angka berbeda dari 1 sampai `n`. Tiap kombinasi berurutan menaik, dan daftar kombinasinya juga berurutan menaik dibandingkan dari angka pertama. `n` dan `k` dari 0 sampai 12. Untuk `k` = 0 hasilnya berisi satu slice kosong, dan untuk `k > n` hasilnya kosong. Kamu boleh menambah function bantu. Tes mencetak hasilnya dengan `fmt.Sprint`.",
        en: "`combine(n, k int) [][]int` must return every way to pick `k` different numbers from 1 to `n`. Each combination is in ascending order, and the combinations are also in ascending order, compared from the first number. `n` and `k` are from 0 to 12. For `k` = 0 the result holds one empty slice, and for `k > n` it is empty. You may add helper functions. The tests print the result with `fmt.Sprint`.",
      },
      starter: `func combine(n, k int) [][]int {
	return nil
}`,
      solution: `func combine(n, k int) [][]int {
	result := [][]int{}
	path := []int{}
	var walk func(start int)
	walk = func(start int) {
		if len(path) == k {
			result = append(result, append([]int{}, path...))
			return
		}
		for x := start; x <= n; x++ {
			path = append(path, x)
			walk(x + 1)
			path = path[:len(path)-1]
		}
	}
	walk(1)
	return result
}`,
      explanation: {
        id: "Pilih angka `x`, lalu hanya pertimbangkan angka yang lebih besar. Saat `path` berisi `k` angka, simpan salinannya dengan `append([]int{}, path...)`. Tanpa salinan, hasil yang sudah disimpan bisa tertimpa oleh pilihan berikutnya.",
        en: "Pick a number `x`, then only consider larger numbers. When `path` holds `k` numbers, store a copy with `append([]int{}, path...)`. Without a copy, stored results can be overwritten by later choices.",
      },
      task: {
        type: "code",
        tests: [
          { call: "fmt.Sprint(combine(4, 2))", expected: '"[[1 2] [1 3] [1 4] [2 3] [2 4] [3 4]]"' },
          { call: "fmt.Sprint(combine(3, 3))", expected: '"[[1 2 3]]"' },
          { call: "fmt.Sprint(combine(0, 0))", expected: '"[[]]"', hidden: true },
          { call: "fmt.Sprint(combine(2, 3))", expected: '"[]"', hidden: true },
          { call: "fmt.Sprint(combine(3, 1))", expected: '"[[1] [2] [3]]"', hidden: true },
          {
            call: "fmt.Sprint(combine(5, 4))",
            expected: '"[[1 2 3 4] [1 2 3 5] [1 2 4 5] [1 3 4 5] [2 3 4 5]]"',
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-combination-permutation-1-skip-first",
      prompt: predict,
      ...varying(
        [2, 5, 11],
        (int) => [int(1, 3), int(4, 6), int(10, 14)],
        ([x, y, z]) => ({
          explanation: {
            id: `Di sini cabang lewati dipanggil lebih dulu. Jadi subset kosong (total 0) tercetak pertama dan subset penuh (total ${x + y + z}) terakhir. Keputusan untuk elemen terakhir paling cepat berubah, sehingga ${z} muncul sebelum ${y}.`,
            en: `Here the skip branch is called first. So the empty subset (total 0) prints first and the full one (total ${x + y + z}) last. The decision for the last element changes fastest, so ${z} shows up before ${y}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func choose(items []int, i, total int) {
	if i == len(items) {
		fmt.Println(total)
		return
	}
	choose(items, i+1, total)
	choose(items, i+1, total+items[i])
}

func main() {
	choose([]int{${x}, ${y}, ${z}}, 0, 0)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-combination-permutation-1-first-count",
      prompt: predict,
      ...varying(
        [12, 5, 3],
        (int) => [int(4, 40), int(4, 6), int(2, 3)],
        ([p, length, k]) => {
          const items = [p, p + 3, p + 5, p + 9, p + 10, p + 15].slice(0, length);
          const ways = (right: number) => (k === 2 ? right : (right * (right - 1)) / 2);
          return {
            explanation: {
              id: `Tiap baris menghitung kombinasi ${k} angka yang angka pertamanya adalah angka itu. Sisanya hanya boleh diambil dari sebelah kanan. Jadi ${items[0]} mendapat ${ways(length - 1)} dan ${items[1]} mendapat ${ways(length - 2)}. ${k === 2 ? "Angka terakhir tidak punya angka di kanannya" : "Dua angka terakhir tidak punya cukup angka di kanannya"}, jadi hasilnya 0.`,
              en: `Each line counts the combinations of ${k} numbers whose first number is that one. The rest may only come from the right. So ${items[0]} gets ${ways(length - 1)} and ${items[1]} gets ${ways(length - 2)}. ${k === 2 ? "The last number has no number to its right" : "The last two numbers do not have enough numbers to their right"}, so the result is 0.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

var items = []int{${items.join(", ")}}

func count(start, size int) int {
	if size == ${k} {
		return 1
	}
	total := 0
	for i := start; i < len(items); i++ {
		total += count(i+1, size+1)
	}
	return total
}

func main() {
	for i := range len(items) {
		fmt.Println(items[i], count(i+1, 1))
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-combination-permutation-1-no-copy",
      prompt: {
        id: predict.id + " `make([]int, 0, 3)` membuat slice kosong dengan tempat untuk 3 angka, jadi `append` di program ini selalu menulis ke tempat yang sama.",
        en: predict.en + " `make([]int, 0, 3)` makes an empty slice with room for 3 numbers, so `append` in this program always writes into the same storage.",
      },
      ...varying(
        [1, 2, 3],
        (int) => [int(1, 3), int(4, 6), int(7, 30)],
        ([a, b, c]) => ({
          explanation: {
            id: `Yang disimpan bukan salinan, tetapi slice yang menunjuk ke tempat yang sama dengan \`path\`. Pilihan berikutnya menimpa isinya. Yang terakhir ditulis di posisi 1 adalah ${c}, lalu di posisi 0 juga ${c} saat pilihan pertama ${c} dicoba. Jadi ketiga hasil menampilkan [${c} ${c}]. Simpan salinannya dengan \`append([]int{}, path...)\`.`,
            en: `What is stored is not a copy but a slice that points to the same storage as \`path\`. Later choices overwrite it. The last value written at position 1 is ${c}, and then position 0 also gets ${c} when ${c} is tried as the first pick. So all three results show [${c} ${c}]. Store a copy with \`append([]int{}, path...)\`.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

var items = []int{${a}, ${b}, ${c}}
var path = make([]int, 0, 3)
var result [][]int

func walk(start int) {
	if len(path) == 2 {
		result = append(result, path)
		return
	}
	for i := start; i < len(items); i++ {
		path = append(path, items[i])
		walk(i + 1)
		path = path[:len(path)-1]
	}
}

func main() {
	walk(0)
	fmt.Println(len(result))
	fmt.Println(result)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-combination-permutation-1-leaf-trace",
      prompt: {
        id: fill.id + " Tulis slice seperti [1 2].",
        en: fill.en + " Write slices like [1 2].",
      },
      ...varying(
        [3, 5, 9],
        (int) => {
          const a = int(1, 9);
          const b = a + int(1, 5);
          return [a, b, b + int(1, 5)];
        },
        ([a, b, c]) => ({
          explanation: {
            id: `Cabang ambil selalu lebih dulu. Ujung ke-1 berisi ketiga angka, ujung ke-2 [${a} ${b}], ke-3 [${a} ${c}], ke-4 [${a}], ke-5 [${b} ${c}], dan ke-6 [${b}]. Setelah pop, elemen itu tidak ikut lagi di cabang lewati.`,
            en: `The take branch always comes first. End 1 holds all three numbers, end 2 [${a} ${b}], end 3 [${a} ${c}], end 4 [${a}], end 5 [${b} ${c}] and end 6 [${b}]. After the pop, that element is no longer part of the skip branch.`,
          },
          task: {
            type: "trace",
            code: `package main

var items = []int{${a}, ${b}, ${c}}
var path []int
var total int

func walk(i int) {
	if i == len(items) {
		total++
		return
	}
	path = append(path, items[i])
	walk(i + 1)
	path = path[:len(path)-1]
	walk(i + 1)
}

func main() {
	walk(0)
}`,
            checkpoints: [
              { line: 9, visit: 2, variables: ["path", "total"] },
              { line: 9, visit: 4, variables: ["path", "total"] },
              { line: 9, visit: 6, variables: ["path", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-combination-permutation-1-undo-trace",
      prompt: {
        id: fill.id + " Tulis slice seperti [1 2].",
        en: fill.en + " Write slices like [1 2].",
      },
      ...varying(
        [4, 6, 7],
        (int) => {
          const a = int(1, 9);
          const b = a + int(1, 5);
          return [a, b, b + int(1, 5)];
        },
        ([a, b, c]) => ({
          explanation: {
            id: `Tiap pemanggilan punya \`start\` dan \`i\` sendiri. Pop kedua terjadi di pemanggilan dengan \`start\` 1. Pop ketiga terjadi di pemanggilan pertama, setelah semua pasangan berawalan ${a} selesai. Pop keempat ada di pemanggilan dengan \`start\` 2, dan ${b} masih ada di \`path\`.`,
            en: `Every call has its own \`start\` and \`i\`. The second pop happens in the call with \`start\` 1. The third pop happens in the first call, after all pairs beginning with ${a} are done. The fourth is in the call with \`start\` 2, and ${b} is still in \`path\`.`,
          },
          task: {
            type: "trace",
            code: `package main

var items = []int{${a}, ${b}, ${c}}
var path []int

func walk(start int) {
	if len(path) == 2 {
		return
	}
	for i := start; i < len(items); i++ {
		path = append(path, items[i])
		walk(i + 1)
		path = path[:len(path)-1]
	}
}

func main() {
	walk(0)
}`,
            checkpoints: [
              { line: 13, visit: 2, variables: ["start", "i", "path"] },
              { line: 13, visit: 3, variables: ["start", "i", "path"] },
              { line: 13, visit: 4, variables: ["start", "i", "path"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-combination-permutation-1-call-count",
      prompt: {
        id: "Kedua function menjelajahi semua subset dari 4 elemen. Hitung berapa kali masing-masing dipanggil, termasuk pemanggilan pertama.",
        en: "Both functions walk through all subsets of 4 elements. Count how often each one is called, including the first call.",
      },
      code: `package main

func byStart(start int) {
	for i := start; i < 4; i++ {
		byStart(i + 1)
	}
}

func takeOrSkip(i int) {
	if i == 4 {
		return
	}
	takeOrSkip(i + 1)
	takeOrSkip(i + 1)
}

func main() {
	byStart(0)
	takeOrSkip(0)
}`,
      choices: [
        {
          prompt: { id: "`byStart`", en: "`byStart`" },
          options: [
            { id: "4", en: "4" },
            { id: "16", en: "16" },
            { id: "31", en: "31" },
          ],
        },
        {
          prompt: { id: "`takeOrSkip`", en: "`takeOrSkip`" },
          options: [
            { id: "31", en: "31" },
            { id: "16", en: "16" },
            { id: "30", en: "30" },
          ],
        },
      ],
      explanation: {
        id: "Di `byStart`, setiap pemanggilan sudah mewakili satu subset, jadi ada 2^4 = 16 pemanggilan. Di `takeOrSkip`, hanya ujung pohon yang mewakili subset. Ditambah simpul di atasnya, jumlahnya 2^5 - 1 = 31.",
        en: "In `byStart` every call already stands for one subset, so there are 2^4 = 16 calls. In `takeOrSkip` only the ends of the tree stand for subsets. With the nodes above them there are 2^5 - 1 = 31.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-combination-permutation-1-required-item",
      prompt: { id: "Urutan pemilihan tidak penting.", en: "The order of picking does not matter." },
      choices: [
        {
          prompt: {
            id: "Ada 7 topping. Banyaknya subset yang pasti memuat keju",
            en: "There are 7 toppings. Number of subsets that do contain cheese",
          },
          options: [
            { id: "127", en: "127" },
            { id: "7", en: "7" },
            { id: "64", en: "64" },
          ],
        },
        {
          prompt: { id: "Banyaknya cara memilih 7 dari 9 buku", en: "Number of ways to pick 7 out of 9 books" },
          options: [
            { id: "63", en: "63" },
            { id: "36", en: "36" },
            { id: "181440", en: "181440" },
          ],
        },
      ],
      explanation: {
        id: "Keju sudah pasti diambil, jadi yang diputuskan tinggal 6 topping lain: 2^6 = 64. Memilih 7 buku yang diambil sama dengan memilih 2 buku yang ditinggal, yaitu 9 × 8 / 2 = 36.",
        en: "Cheese is taken for sure, so only the other 6 toppings are left to decide: 2^6 = 64. Picking the 7 books to take is the same as picking the 2 books to leave, which is 9 × 8 / 2 = 36.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "go-combination-permutation-1-subset-sums",
      prompt: {
        id: "`subsetSums(nums []int) []int` harus mengembalikan slice berisi total dari setiap subset (dipilih per posisi), diurutkan menaik. Total yang sama ditulis sebanyak kemunculannya. Subset kosong totalnya 0. Angka boleh negatif, dan input boleh kosong. Angkanya paling banyak 10. Package `slices` dipakai tanpa import, dan `slices.Sort` mengurutkan slice.",
        en: "`subsetSums(nums []int) []int` must return the slice with the total of every subset (picked by position), sorted ascending. A total that occurs more than once is listed that often. The empty subset has total 0. Numbers may be negative, and the input may be empty. There are at most 10 numbers. The package `slices` is used without an import, and `slices.Sort` sorts a slice.",
      },
      starter: `func subsetSums(nums []int) []int {
	return nil
}`,
      solution: `func subsetSums(nums []int) []int {
	result := []int{}
	var walk func(i, total int)
	walk = func(i, total int) {
		if i == len(nums) {
			result = append(result, total)
			return
		}
		walk(i+1, total+nums[i])
		walk(i+1, total)
	}
	walk(0, 0)
	slices.Sort(result)
	return result
}`,
      explanation: {
        id: "Putuskan ambil atau lewati untuk tiap angka sambil membawa totalnya, lalu simpan total itu di ujung pohon. Semua `2^n` subset tercatat, termasuk yang kosong. Urutkan sekali di akhir.",
        en: "Decide take or skip for each number while carrying the total, and store the total at the end of the tree. All `2^n` subsets are recorded, including the empty one. Sort once at the end.",
      },
      task: {
        type: "code",
        tests: [
          { call: "subsetSums([]int{1, 2})", expected: "[]int{0, 1, 2, 3}" },
          { call: "subsetSums([]int{4, 1, 6})", expected: "[]int{0, 1, 4, 5, 6, 7, 10, 11}" },
          { call: "subsetSums([]int{})", expected: "[]int{0}", hidden: true },
          { call: "subsetSums([]int{5, 5})", expected: "[]int{0, 5, 5, 10}", hidden: true },
          { call: "subsetSums([]int{-3, 2})", expected: "[]int{-3, -1, 0, 2}", hidden: true },
          { call: "subsetSums([]int{10, 2, 30})", expected: "[]int{0, 2, 10, 12, 30, 32, 40, 42}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-combination-permutation-1-team-bug",
      prompt: {
        id: "`teams(letters string, k int) []string` harus mengembalikan slice berisi semua tim berukuran `k` dari huruf-huruf `letters` (semuanya berbeda), tiap tim sekali. Huruf dalam tim mengikuti urutan di `letters`, dan tim diurutkan menurut posisi huruf pertamanya, lalu berikutnya. `k` ≥ 0. Untuk `k` = 0 hasilnya berisi satu string kosong, dan kalau `k` lebih besar dari panjang `letters` hasilnya kosong. Huruf-hurufnya paling banyak 8. Cari dan perbaiki bug-nya.",
        en: "`teams(letters string, k int) []string` must return the slice with every team of size `k` from the letters of `letters` (all different), each team once. Letters in a team follow their order in `letters`, and teams are ordered by the position of their first letter, then the next. `k` ≥ 0. For `k` = 0 the result holds one empty string, and if `k` is larger than the length of `letters` it is empty. There are at most 8 letters. Find and fix the bug.",
      },
      starter: `func teams(letters string, k int) []string {
	result := []string{}
	var walk func(start int, text string)
	walk = func(start int, text string) {
		if len(text) == k {
			result = append(result, text)
			return
		}
		for i := start; i < len(letters); i++ {
			walk(start+1, text+letters[i:i+1])
		}
	}
	walk(0, "")
	return result
}`,
      solution: `func teams(letters string, k int) []string {
	result := []string{}
	var walk func(start int, text string)
	walk = func(start int, text string) {
		if len(text) == k {
			result = append(result, text)
			return
		}
		for i := start; i < len(letters); i++ {
			walk(i+1, text+letters[i:i+1])
		}
	}
	walk(0, "")
	return result
}`,
      explanation: {
        id: "Pemanggilan berikutnya harus mulai setelah huruf yang baru dipilih, yaitu `i + 1`. Dengan `start + 1`, posisi yang sudah lewat bisa dipilih lagi, sehingga muncul huruf kembar dan tim ganda.",
        en: "The next call must start after the letter just picked, which is `i + 1`. With `start + 1`, positions already passed can be picked again, so repeated letters and repeated teams appear.",
      },
      task: {
        type: "code",
        tests: [
          { call: "teams(\"abc\", 2)", expected: "[]string{\"ab\", \"ac\", \"bc\"}" },
          { call: "teams(\"wxyz\", 2)", expected: "[]string{\"wx\", \"wy\", \"wz\", \"xy\", \"xz\", \"yz\"}" },
          { call: "teams(\"abcd\", 3)", expected: "[]string{\"abc\", \"abd\", \"acd\", \"bcd\"}", hidden: true },
          { call: "teams(\"ab\", 0)", expected: "[]string{\"\"}", hidden: true },
          { call: "teams(\"ab\", 3)", expected: "[]string{}", hidden: true },
          { call: "teams(\"\", 0)", expected: "[]string{\"\"}", hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";

const base = { version: 1, level: "prefix-sum-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const prefixSum2: LevelContent = {
  lesson: {
    level: "prefix-sum-2",
    sections: [
      {
        title: { id: "Mencari selisih yang pas", en: "Looking for the right difference" },
        body: {
          id: "Kamu mencatat total tabungan setiap hari. Hari ini totalnya 50. Kamu ingin tahu sejak kapan tabunganmu bertambah tepat 20. Jawabannya: cari hari saat totalnya 30.\n\nItu inti prefix sum dengan hash map, yaitu `map` di Go. Jumlah sebuah subarray adalah total sekarang dikurangi total lama. Supaya hasilnya `k`, total lama harus sama dengan `total - k`.\n\nDaripada memeriksa semua total lama satu per satu, simpan mereka di `map`. Pencarian di `map` O(1) rata-rata.",
          en: "You write down your total savings every day. Today the total is 50. You want to know since when you have saved exactly 20. The answer: find a day when the total was 30.\n\nThat is the core of prefix sum with a hash map, which is a `map` in Go. The sum of a subarray is the current total minus an earlier total. For the result to be `k`, the earlier total must equal `total - k`.\n\nInstead of checking every earlier total one by one, store them in a `map`. A `map` lookup is O(1) on average.",
        },
      },
      {
        title: { id: "Apa yang disimpan", en: "What to store" },
        body: {
          id: "Kalau soal meminta banyaknya subarray, simpan berapa kali tiap total muncul. Mulai dengan `map[int]int{0: 1}`, karena sebelum elemen pertama totalnya 0. Membaca key yang tidak ada memberi zero value, yaitu 0.\n\nKalau soal meminta subarray terpanjang, simpan index pertama tiap total. Mulai dengan total 0 di index -1. Di sini 0 adalah index yang sah, jadi pakai comma-ok: `start, ok := first[x]`. `ok` bernilai `true` hanya jika key itu ada.\n\nUrutan di setiap putaran: tambahkan elemen ke `total`, cari `total - k`, baru catat `total`.",
          en: "When the problem asks how many subarrays, store how often each total appeared. Start with `map[int]int{0: 1}`, because the total before the first element is 0. Reading a missing key gives the zero value, which is 0.\n\nWhen it asks for the longest subarray, store the first index of each total. Start with total 0 at index -1. Here 0 is a real index, so use comma-ok: `start, ok := first[x]`. `ok` is `true` only when the key exists.\n\nThe order in every turn: add the element to `total`, look up `total - k`, then record `total`.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Program ini menghitung subarray berjumlah 7. Pada putaran pertama `total` = 3 dan tidak ada total -4, jadi `count` tetap 0.\n\nPada putaran kedua `total` = 7. Total 0 ada sekali, jadi `count` = 1. Itu subarray `{3, 4}`.\n\nPada putaran ketiga `total` = 5 dan total -2 tidak ada. Pada putaran keempat `total` = 14. Total 7 ada sekali, jadi `count` = 2. Itu subarray `{-2, 9}`. Program mencetak 2.",
          en: "This program counts subarrays with sum 7. In the first turn `total` = 3 and there is no total -4, so `count` stays 0.\n\nIn the second turn `total` = 7. Total 0 was seen once, so `count` = 1. That is the subarray `{3, 4}`.\n\nIn the third turn `total` = 5 and there is no total -2. In the fourth turn `total` = 14. Total 7 was seen once, so `count` = 2. That is the subarray `{-2, 9}`. The program prints 2.",
        },
        code: `package main

import "fmt"

func main() {
	nums := []int{3, 4, -2, 9}
	seen := map[int]int{0: 1}
	total := 0
	count := 0
	for _, x := range nums {
		total += x
		count += seen[total-7]
		seen[total]++
	}
	fmt.Println(count)
}`,
      },
      {
        title: { id: "Kenapa tidak pakai sliding window", en: "Why not a sliding window" },
        body: {
          id: "Sliding window menganggap jumlah naik saat window membesar dan turun saat mengecil. Angka negatif merusak anggapan itu. Prefix sum dengan `map` tidak butuh anggapan tersebut, jadi bekerja untuk angka positif, nol, dan negatif.\n\nHarganya memori tambahan O(n) untuk `map`. Waktunya O(n) rata-rata, sedangkan mencoba semua awal dan akhir butuh O(n^2).",
          en: "A sliding window assumes the sum grows when the window grows and drops when it shrinks. Negative numbers break that assumption. Prefix sum with a `map` does not need it, so it works with positive, zero and negative numbers.\n\nThe price is O(n) extra memory for the `map`. The time is O(n) on average, while trying every start and end takes O(n^2).",
        },
      },
      {
        title: { id: "Kesalahan dan daftar periksa", en: "Mistakes and checklist" },
        body: {
          id: "Kesalahan yang sering: lupa entry awal untuk total 0, mencatat `total` sebelum mencari, dan memakai `map[int]bool` saat seharusnya menghitung kemunculan. Kesalahan lain: menulis ke `map` yang masih `nil`, misalnya dari `var seen map[int]int`. Itu membuat panic.\n\nTanyakan: aku butuh jumlah, panjang, atau hanya ada atau tidak? Jawaban itu menentukan value di `map`. Lalu telusuri contoh kecil dengan tangan.",
          en: "Common mistakes: forgetting the starting entry for total 0, recording `total` before looking up, and using a `map[int]bool` when occurrences must be counted. Another one is writing to a `nil` map, such as one from `var seen map[int]int`. That panics.\n\nAsk: do I need a count, a length or just yes or no? That answer decides the value in the `map`. Then trace a small example by hand.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-prefix-sum-2-count-trace",
      prompt: fill,
      explanation: {
        id: "Di setiap putaran, `count` bertambah sebanyak kemunculan `total - 4` yang sudah tersimpan, baru total saat ini dicatat. Pada elemen kedua `total` = 4 dan 0 sudah ada sekali. Pada elemen keempat `total` = 8, dan 4 sudah tercatat dua kali, jadi `count` naik 2.",
        en: "In each turn, `count` grows by how many times `total - 4` is already stored, and only then is the current total recorded. At the second element `total` = 4 and 0 is stored once. At the fourth element `total` = 8, and 4 has been recorded twice, so `count` rises by 2.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	nums := []int{1, 3, 0, 4}
	seen := map[int]int{0: 1}
	total := 0
	count := 0
	for _, x := range nums {
		total += x
		count += seen[total-4]
		seen[total]++
	}
}`,
        checkpoints: [
          { line: 10, visit: 2, variables: ["total", "count"] },
          { line: 10, visit: 3, variables: ["total", "count"] },
          { line: 10, visit: 4, variables: ["total", "count"] },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-zero",
      prompt: {
        id: "Untuk menghitung subarray dengan jumlah `k`, kenapa `seen` diawali dengan `map[int]int{0: 1}`?",
        en: "When counting subarrays with sum `k`, why does `seen` start as `map[int]int{0: 1}`?",
      },
      choices: [
        {
          prompt: { id: "Alasan", en: "Reason" },
          options: [
            { id: "Agar subarray yang mulai dari index 0 ikut terhitung", en: "So subarrays starting at index 0 are counted" },
            { id: "Agar subarray kosong dihitung sebagai jawaban", en: "So the empty subarray is counted as an answer" },
            { id: "Karena membaca `map` kosong membuat panic", en: "Because reading an empty `map` panics" },
            { id: "Agar angka negatif bisa ditangani", en: "So negative numbers can be handled" },
          ],
        },
      ],
      explanation: {
        id: "Sebelum elemen pertama, running total adalah 0. Saat `total` sama dengan `k`, pencarian `total - k` = 0 harus menemukan titik itu. Tanpa entry awal, subarray dari index 0 terlewat. Membaca `map` kosong sendiri aman.",
        en: "Before the first element the running total is 0. When `total` equals `k`, the lookup of `total - k` = 0 has to find that point. Without the starting entry, subarrays from index 0 are missed. Reading an empty `map` is safe by itself.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-prefix-sum-2-zero-sum",
      prompt: predict,
      explanation: {
        id: "Kalau running total yang sama muncul lagi, elemen di antara keduanya berjumlah 0. `first` hanya menyimpan index pertama. Total 4 muncul di index 0 dan 2, sedangkan total 0 pada awalnya disimpan di index -1 dan muncul lagi di index 3 dan 5.",
        en: "When the same running total appears again, the elements in between add up to 0. `first` keeps only the first index. Total 4 appears at indexes 0 and 2, while total 0 is stored at index -1 from the start and appears again at indexes 3 and 5.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	nums := []int{4, 2, -2, -4, 3, -3}
	first := map[int]int{0: -1}
	total := 0
	for i, x := range nums {
		total += x
		if start, ok := first[total]; ok {
			fmt.Println(start+1, i)
		} else {
			first[total] = i
		}
	}
}`,
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-longest-trace",
      prompt: fill,
      explanation: {
        id: "Index hanya disimpan saat `total` belum pernah ada, sehingga jaraknya sepanjang mungkin. Pada `i` = 2, `total` = 4 dan `total - 4` = 0 ada di index -1, jadi panjangnya 3. Pada `i` = 3 panjangnya hanya 2. Pada `i` = 4, `total` = 4 lagi, jadi panjangnya 5.",
        en: "An index is stored only when `total` is new, so the distance is as long as possible. At `i` = 2, `total` = 4 and `total - 4` = 0 sits at index -1, so the length is 3. At `i` = 3 the length is only 2. At `i` = 4, `total` = 4 again, so the length is 5.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	nums := []int{-1, 2, 3, 1, -1}
	first := map[int]int{0: -1}
	total := 0
	best := 0
	for i, x := range nums {
		total += x
		if start, ok := first[total-4]; ok {
			best = max(best, i-start)
		}
		if _, ok := first[total]; !ok {
			first[total] = i
		}
	}
	_ = best
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["total", "best"] },
          { line: 11, visit: 2, variables: ["total", "best"] },
          { line: 11, visit: 3, variables: ["total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-count",
      prompt: {
        id: "Tulis `countSubarrays(nums []int, k int) int` yang mengembalikan banyaknya subarray berurutan dan tidak kosong yang jumlahnya tepat `k`. Angka boleh negatif atau 0, dan semua total muat di `int`. Panjang `nums` paling banyak 8000. Solusimu harus O(n) rata-rata. Mencoba semua pasangan awal dan akhir akan melewati batas operasi pada input besar.",
        en: "Write `countSubarrays(nums []int, k int) int`, which returns how many non-empty consecutive subarrays add up to exactly `k`. Numbers may be negative or 0, and every total fits in an `int`. `nums` has at most 8000 elements. Your solution must be O(n) on average. Trying every pair of start and end will exceed the operation limit on large input.",
      },
      starter: `func countSubarrays(nums []int, k int) int {
	return 0
}`,
      solution: `func countSubarrays(nums []int, k int) int {
	seen := map[int]int{0: 1}
	total := 0
	count := 0
	for _, x := range nums {
		total += x
		count += seen[total-k]
		seen[total]++
	}
	return count
}`,
      explanation: {
        id: "Subarray berjumlah `k` ada setiap kali running total lama sama dengan `total - k`. Simpan berapa kali tiap total muncul, bukan hanya ada atau tidak. Cari dulu, baru catat, supaya subarray kosong tidak terhitung saat `k` = 0.",
        en: "A subarray with sum `k` exists for every earlier running total equal to `total - k`. Store how often each total appeared, not just whether it did. Look up first and record afterwards, so the empty subarray is not counted when `k` = 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countSubarrays([]int{1, 1, 1}, 2)", expected: "2" },
          { call: "countSubarrays([]int{3, 4}, 9)", expected: "0" },
          { call: "countSubarrays([]int{}, 0)", expected: "0", hidden: true },
          { call: "countSubarrays([]int{5}, 5)", expected: "1", hidden: true },
          { call: "countSubarrays([]int{0, 0, 0}, 0)", expected: "6", hidden: true },
          { call: "countSubarrays([]int{1, -1, 1, -1}, -1)", expected: "3", hidden: true },
          {
            call: "countSubarrays(func() []int { a := make([]int, 8000); for i := range a { a[i] = 1 }; return a }(), 4000)",
            expected: "4001",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-balanced",
      prompt: {
        id: "`bits` hanya berisi 0 dan 1. Tulis `longestBalanced(bits []int) int` yang mengembalikan panjang subarray berurutan terpanjang dengan jumlah 0 dan 1 yang sama. Kalau tidak ada, kembalikan 0.",
        en: "`bits` holds only 0 and 1. Write `longestBalanced(bits []int) int`, which returns the length of the longest consecutive subarray with as many 0s as 1s. Return 0 when there is none.",
      },
      starter: `func longestBalanced(bits []int) int {
	return 0
}`,
      solution: `func longestBalanced(bits []int) int {
	first := map[int]int{0: -1}
	total := 0
	best := 0
	for i, bit := range bits {
		if bit == 1 {
			total++
		} else {
			total--
		}
		if start, ok := first[total]; ok {
			best = max(best, i-start)
		} else {
			first[total] = i
		}
	}
	return best
}`,
      explanation: {
        id: "Anggap 0 sebagai -1. Subarray seimbang berarti jumlahnya 0, yaitu running total yang sama muncul dua kali. Simpan index pertama tiap total, dan mulai dengan total 0 di index -1.",
        en: "Treat 0 as -1. A balanced subarray then adds up to 0, meaning the same running total appears twice. Store the first index of each total, and start with total 0 at index -1.",
      },
      task: {
        type: "code",
        tests: [
          { call: "longestBalanced([]int{0, 1, 1})", expected: "2" },
          { call: "longestBalanced([]int{1, 0, 0, 1})", expected: "4" },
          { call: "longestBalanced([]int{})", expected: "0", hidden: true },
          { call: "longestBalanced([]int{0, 0, 0})", expected: "0", hidden: true },
          { call: "longestBalanced([]int{1, 1, 0, 0, 1, 1, 1})", expected: "4", hidden: true },
          { call: "longestBalanced([]int{0, 0, 1, 0, 1, 1})", expected: "6", hidden: true },
        ],
      },
    },
  ],
};

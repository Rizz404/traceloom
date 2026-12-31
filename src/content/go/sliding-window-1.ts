import type { LevelContent } from "../types";

const base = { version: 1, level: "sliding-window-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};

const checkMax = `// Only for the tests: both results as text.
func check(nums []int, k int) string {
	best, ok := maxSum(nums, k)
	return fmt.Sprint(best, ok)
}
`;

export const slidingWindow1: LevelContent = {
  lesson: {
    level: "sliding-window-1",
    sections: [
      {
        title: { id: "Jendela yang bergeser", en: "A window that slides" },
        body: {
          id: "Bayangkan kamu duduk di kereta dan melihat deretan rumah lewat jendela. Saat kereta maju, satu rumah baru muncul di depan dan satu rumah lama hilang di belakang. Rumah di tengah tetap terlihat.\n\nSliding window memakai ide yang sama untuk subarray, yaitu elemen yang berurutan di dalam slice. Pada fixed window, ukurannya selalu `k`. Contoh pertanyaannya: berapa jumlah terbesar dari 3 angka berurutan?\n\nCara polos menjumlahkan ulang setiap window dari awal. Untuk `n` elemen ada `n - k + 1` window, dan tiap window butuh `k` langkah. Totalnya bisa sebesar O(n * k).",
          en: "Picture yourself on a train, watching a row of houses through the window. As the train moves, one new house appears in front and one old house disappears behind. The houses in the middle stay visible.\n\nA sliding window uses the same idea for subarrays, which are consecutive elements of a slice. In a fixed window the size is always `k`. An example question: what is the largest sum of 3 consecutive numbers?\n\nThe plain way adds up every window from scratch. For `n` elements there are `n - k + 1` windows, and each one takes `k` steps. The total can be as large as O(n * k).",
        },
      },
      {
        title: { id: "Cukup dua operasi", en: "Only two operations" },
        body: {
          id: "Dua window yang bersebelahan hampir sama. Bedanya hanya satu elemen yang masuk dan satu elemen yang keluar.\n\nJadi hitung jumlah window pertama sekali. Untuk setiap geseran, tambahkan `nums[right]` dan kurangi `nums[right-k]`. Di sini `right` adalah index ujung kanan yang baru.\n\nWindow pertama butuh `k` langkah, lalu setiap geseran butuh waktu tetap. Totalnya O(n), berapa pun `k`. Memori tambahannya O(1), karena kita hanya menyimpan jumlah dan jawaban terbaik.",
          en: "Two neighboring windows are almost the same. The only difference is one element coming in and one going out.\n\nSo compute the sum of the first window once. For every slide, add `nums[right]` and subtract `nums[right-k]`. Here `right` is the index of the new right end.\n\nThe first window takes `k` steps, and every slide takes constant time. The total is O(n), whatever `k` is. The extra memory is O(1), because we store only the sum and the best answer.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Pada program ini `k` bernilai 2. Baris 7 mengisi `total` dengan window pertama, yaitu 4 + 1 = 5. Baris 8 menyalinnya ke `best`.\n\nSaat `right` bernilai 2, baris 10 menambahkan 5 dan mengurangi 4, jadi `total` menjadi 6. Saat `right` bernilai 3, masuk 2 dan keluar 1, jadi `total` menjadi 7. Saat `right` bernilai 4, masuk 6 dan keluar 5, jadi `total` menjadi 8.\n\nBaris 11 menyimpan jumlah terbesar dengan function bawaan `max`. Program mencetak 8.",
          en: "In this program `k` is 2. Line 7 fills `total` with the first window, 4 + 1 = 5. Line 8 copies it into `best`.\n\nWhen `right` is 2, line 10 adds 5 and subtracts 4, so `total` becomes 6. When `right` is 3, 2 comes in and 1 goes out, so `total` becomes 7. When `right` is 4, 6 comes in and 5 goes out, so `total` becomes 8.\n\nLine 11 keeps the largest sum with the built-in function `max`. The program prints 8.",
        },
        code: `package main

import "fmt"

func main() {
	nums := []int{4, 1, 5, 2, 6}
	total := nums[0] + nums[1]
	best := total
	for right := 2; right < len(nums); right++ {
		total += nums[right] - nums[right-2]
		best = max(best, total)
	}
	fmt.Println(best)
}`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Pertama, salah mengambil elemen yang keluar. Yang keluar adalah index `right - k`, bukan `right - k + 1`. Kalau indexnya menjadi negatif atau terlalu besar, program berhenti dengan panic `index out of range`.\n\nKedua, memulai `best` dari 0. Kalau semua angka negatif, 0 lebih besar dari semua window, padahal tidak ada window berjumlah 0. Mulai dari jumlah window pertama.\n\nKetiga, lupa kasus `k` lebih besar dari panjang slice. Di situ tidak ada window sama sekali. Di Go, function biasanya mengembalikan dua nilai, `(hasil, ok)`, dan `ok` bernilai `false` saat tidak ada jawaban.",
          en: "First, taking the wrong leaving element. The one that leaves is at index `right - k`, not `right - k + 1`. If an index becomes negative or too large, the program stops with an `index out of range` panic.\n\nSecond, starting `best` at 0. When all numbers are negative, 0 beats every window, yet no window adds up to 0. Start from the sum of the first window.\n\nThird, forgetting the case where `k` is larger than the slice. There is no window at all. In Go, a function usually returns two values, `(result, ok)`, and `ok` is `false` when there is no answer.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Pakai fixed window saat soal menyebut ukuran yang tetap dan elemen yang berurutan. Hitung window pertama, geser dengan satu masuk dan satu keluar, lalu perbarui jawaban setelah window berukuran `k`.\n\nTipe `int` punya batas. Di komputer 64-bit batasnya sangat besar, tetapi kalau terlewati nilainya berputar tanpa error.",
          en: "Use a fixed window when the problem gives a set size and consecutive elements. Compute the first window, slide with one in and one out, and update the answer once the window has size `k`.\n\nThe type `int` has a limit. On a 64-bit computer it is very large, but going past it wraps around with no error.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-sliding-window-1-slide-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Window awal berisi 5, 1, 6 dengan jumlah 12. Setiap geseran menambah elemen baru di kanan dan mengurangi elemen yang keluar di kiri. `best` hanya berubah kalau `total` lebih besar, jadi ia bisa tetap saat `total` turun.",
        en: "The first window holds 5, 1, 6 with sum 12. Each slide adds the new element on the right and subtracts the one leaving on the left. `best` changes only when `total` is larger, so it can stay while `total` drops.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	nums := []int{5, 1, 6, 2, 9, 3}
	k := 3
	total := 0
	for i := range k {
		total += nums[i]
	}
	best := total
	for right := k; right < len(nums); right++ {
		total += nums[right] - nums[right-k]
		best = max(best, total)
	}
	_ = best
}`,
        checkpoints: [
          { line: 13, visit: 1, variables: ["total", "best"] },
          { line: 13, visit: 2, variables: ["total", "best"] },
          { line: 13, visit: 3, variables: ["total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "go-sliding-window-1-leaving",
      prompt: {
        id: "Sebuah window berukuran `k` digeser sehingga ujung kanan barunya ada di index `right` (`right >= k`). Index elemen mana yang keluar dari window?",
        en: "A window of size `k` slides so that its new right end is at index `right` (`right >= k`). Which index leaves the window?",
      },
      choices: [
        {
          prompt: { id: "Index yang keluar", en: "Leaving index" },
          options: [
            { id: "`right - k + 1`", en: "`right - k + 1`" },
            { id: "`right - 1`", en: "`right - 1`" },
            { id: "`right - k`", en: "`right - k`" },
            { id: "`k - 1`", en: "`k - 1`" },
          ],
        },
      ],
      explanation: {
        id: "Window baru berisi index `right - k + 1` sampai `right`, yaitu tepat `k` elemen. Elemen tepat sebelum awal window itu, yaitu `right - k`, baru saja keluar. `right - k + 1` adalah elemen pertama yang masih di dalam.",
        en: "The new window holds indexes `right - k + 1` through `right`, exactly `k` elements. The one just before that start, `right - k`, has just left. `right - k + 1` is the first element still inside.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-sliding-window-1-vowels",
      prompt: predict,
      explanation: {
        id: "`text[i]` adalah satu byte, dan `strings.IndexByte` memberi -1 jika byte itu tidak ada di `vowels`. Window berukuran 3 pertama selesai saat `i` bernilai 2, jadi output pertama terjadi di sana. Setelah itu huruf yang keluar dikurangi sebelum dicetak. Teks 6 huruf punya 6 - 3 + 1 = 4 window.",
        en: "`text[i]` is one byte, and `strings.IndexByte` gives -1 when that byte is not in `vowels`. The first window of size 3 is complete when `i` is 2, so the first output happens there. From then on the leaving letter is subtracted before printing. A text of 6 letters has 6 - 3 + 1 = 4 windows.",
      },
      task: {
        type: "output",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	text := "kelapa"
	vowels := "aiueo"
	count := 0
	for i := range len(text) {
		if strings.IndexByte(vowels, text[i]) >= 0 {
			count++
		}
		if i >= 3 && strings.IndexByte(vowels, text[i-3]) >= 0 {
			count--
		}
		if i >= 2 {
			fmt.Println(i-2, count)
		}
	}
}`,
      },
    },
    {
      ...base,
      id: "go-sliding-window-1-wrong-leaver",
      prompt: predict,
      explanation: {
        id: "Kode ini punya bug: yang dikurangi `nums[right-k+1]`, padahal seharusnya `nums[right-k]`. Pada `right` = 2, `total` = 6 + 6 - 2 = 10, lalu pada `right` = 3 menjadi 10 + 1 - 6 = 5. Jumlah window yang benar adalah 8 dan 7.",
        en: "This code has a bug: it subtracts `nums[right-k+1]` but should subtract `nums[right-k]`. At `right` = 2, `total` = 6 + 6 - 2 = 10, and at `right` = 3 it becomes 10 + 1 - 6 = 5. The correct window sums are 8 and 7.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	nums := []int{4, 2, 6, 1}
	k := 2
	total := nums[0] + nums[1]
	fmt.Println(total)
	for right := k; right < len(nums); right++ {
		total += nums[right] - nums[right-k+1]
		fmt.Println(total)
	}
}`,
      },
    },
    {
      ...base,
      id: "go-sliding-window-1-max-sum",
      prompt: {
        id: "Tulis `maxSum(nums []int, k int) (int, bool)` yang mengembalikan jumlah terbesar dari `k` elemen yang berurutan, lalu `true`. `k` >= 1. Angka boleh negatif, dan semua jumlah muat di `int`. Kalau `k` lebih besar dari panjang `nums`, kembalikan `0, false`. Solusimu harus O(n). Menghitung ulang setiap window akan melewati batas operasi pada input besar. `check` hanya untuk tes, dan package `fmt` dipakai tanpa import.",
        en: "Write `maxSum(nums []int, k int) (int, bool)`, which returns the largest sum of `k` consecutive elements, then `true`. `k` >= 1. Numbers may be negative, and every sum fits in an `int`. When `k` is larger than the length of `nums`, return `0, false`. Your solution must be O(n). Recomputing every window will exceed the operation limit on large input. `check` is only for the tests, and the package `fmt` is used without an import.",
      },
      starter: `${checkMax}
func maxSum(nums []int, k int) (int, bool) {
	return 0, false
}`,
      solution: `${checkMax}
func maxSum(nums []int, k int) (int, bool) {
	if k > len(nums) {
		return 0, false
	}
	total := 0
	for i := range k {
		total += nums[i]
	}
	best := total
	for right := k; right < len(nums); right++ {
		total += nums[right] - nums[right-k]
		best = max(best, total)
	}
	return best, true
}`,
      explanation: {
        id: "Hitung window pertama sekali, lalu perbarui dengan satu penambahan dan satu pengurangan. Mulai `best` dari window pertama, bukan 0, supaya slice yang semuanya negatif tetap benar.",
        en: "Compute the first window once, then update it with one addition and one subtraction. Start `best` from the first window, not 0, so an all-negative slice is still right.",
      },
      task: {
        type: "code",
        tests: [
          { call: "check([]int{2, 1, 5, 1, 3}, 2)", expected: '"6 true"' },
          { call: "check([]int{4, 4, 4}, 3)", expected: '"12 true"' },
          { call: "check([]int{-5, -2, -9}, 2)", expected: '"-7 true"', hidden: true },
          { call: "check([]int{7}, 1)", expected: '"7 true"', hidden: true },
          { call: "check([]int{}, 1)", expected: '"0 false"', hidden: true },
          { call: "check([]int{1, 2}, 3)", expected: '"0 false"', hidden: true },
          { call: "check(make([]int, 10000), 5000)", expected: '"0 true"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-sliding-window-1-count-windows",
      prompt: {
        id: "Tulis `countAbove(nums []int, k int, limit int) int` yang mengembalikan banyaknya window berukuran `k` (`k` >= 1) dengan jumlah lebih besar dari `limit`. Jumlah yang sama dengan `limit` tidak dihitung. Jumlah setiap window muat di `int`. Kalau tidak ada window berukuran `k`, hasilnya 0.",
        en: "Write `countAbove(nums []int, k int, limit int) int`, which returns how many windows of size `k` (`k` >= 1) have a sum greater than `limit`. A sum equal to `limit` does not count. Every window sum fits in an `int`. When there is no window of size `k`, the result is 0.",
      },
      starter: `func countAbove(nums []int, k int, limit int) int {
	return 0
}`,
      solution: `func countAbove(nums []int, k int, limit int) int {
	total := 0
	count := 0
	for right := range len(nums) {
		total += nums[right]
		if right >= k {
			total -= nums[right-k]
		}
		if right >= k-1 && total > limit {
			count++
		}
	}
	return count
}`,
      explanation: {
        id: "Satu loop cukup: tambah elemen kanan, buang elemen kiri setelah window penuh, lalu periksa hanya window yang sudah berukuran `k`. Memeriksa window yang belum penuh bisa membuat hitungannya salah.",
        en: "One loop is enough: add the right element, drop the left one once the window is full, then check only windows of size `k`. Checking windows that are not full yet can give a wrong count.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countAbove([]int{1, 4, 2, 6}, 2, 5)", expected: "2" },
          { call: "countAbove([]int{5, 5, 5}, 1, 4)", expected: "3" },
          { call: "countAbove([]int{}, 2, 0)", expected: "0", hidden: true },
          { call: "countAbove([]int{9}, 2, 0)", expected: "0", hidden: true },
          { call: "countAbove([]int{9, 0, 0}, 2, 5)", expected: "1", hidden: true },
          { call: "countAbove([]int{-3, -1, -2}, 2, -4)", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

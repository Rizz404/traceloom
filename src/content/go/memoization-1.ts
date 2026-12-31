import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "memoization-1" };

const questions: Question[] = [
  {
    ...base,
    id: "go-memoization-1-compute-once",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "`compute` hanya dicetak saat hasil n belum ada di `memo`, yaitu untuk 6, 5, 4, 3, dan 2. Pencetakan terjadi sebelum panggilan rekursif, jadi urutannya dari 6 turun ke 2. Panggilan `fib(6)` kedua langsung mengambil hasil tersimpan.",
      en: "`compute` is printed only when the result for n is not in `memo` yet, which is for 6, 5, 4, 3 and 2. The print runs before the recursive calls, so the order goes from 6 down to 2. The second `fib(6)` takes the stored result right away.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

var memo = map[int]int{}

func fib(n int) int {
	if n < 2 {
		return n
	}
	if value, ok := memo[n]; ok {
		return value
	}
	fmt.Println("compute", n)
	value := fib(n-1) + fib(n-2)
	memo[n] = value
	return value
}

func main() {
	fmt.Println(fib(6))
	fmt.Println(fib(6))
}`,
    },
  },
  {
    ...base,
    id: "go-memoization-1-zero-result",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `package main

import "fmt"

var work = 0
var memo = map[int]int{}

func parity(n int) int {
	if memo[n] != 0 {
		return memo[n]
	}
	work++
	memo[n] = n % 2
	return n % 2
}

func main() {
	parity(8)
	parity(8)
	parity(8)
	parity(9)
	parity(9)
	fmt.Println(work)
}`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "Hasil `parity(8)` adalah 0, sama dengan zero value map yang dipakai sebagai tanda \"belum ada\". Jadi 8 dihitung tiga kali, sedangkan 9 dihitung sekali. Periksa dengan comma-ok, `value, ok := memo[n]`.",
      en: "The result of `parity(8)` is 0, the same as the zero value of the map, used here to mean \"not stored\". So 8 is computed three times while 9 is computed once. Check with comma-ok, `value, ok := memo[n]`.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "go-memoization-1-tiles",
    prompt: {
      id: "Sebuah baris sepanjang n diisi penuh dengan ubin sepanjang 1 atau 3. waysToFill(n) harus mengembalikan banyaknya susunan berbeda (urutan penting) sebagai int, dengan 0 ≤ n ≤ 60. Untuk n = 0 hasilnya 1. Waktunya harus O(n). Kode ini benar untuk n kecil tetapi terlalu lambat untuk n besar.",
      en: "A row of length n is filled completely with tiles of length 1 or 3. waysToFill(n) must return the number of different arrangements (order matters) as an int, with 0 ≤ n ≤ 60. For n = 0 the result is 1. It must run in O(n). This code is correct for small n but too slow for large n.",
    },
    starter: `func waysToFill(n int) int {
	if n < 0 {
		return 0
	}
	if n == 0 {
		return 1
	}
	return waysToFill(n-1) + waysToFill(n-3)
}`,
    solution: `func waysToFill(n int) int {
	return fill(n, map[int]int{})
}

func fill(left int, memo map[int]int) int {
	if left < 0 {
		return 0
	}
	if left == 0 {
		return 1
	}
	if value, ok := memo[left]; ok {
		return value
	}
	memo[left] = fill(left-1, memo) + fill(left-3, memo)
	return memo[left]
}`,
    explanation: {
      id: "Ubin pertama panjangnya 1 atau 3, lalu sisanya adalah soal yang sama dengan panjang lebih kecil. Simpan hasil tiap panjang. Cek dengan comma-ok, `value, ok := memo[left]`, sehingga hasil apa pun yang tersimpan dikenali. `int` 64 bit cukup untuk n = 60.",
      en: "The first tile has length 1 or 3, and the rest is the same problem with a shorter length. Store the result of each length. Check with comma-ok, `value, ok := memo[left]`, so any stored result is recognized. A 64 bit `int` is enough for n = 60.",
    },
    task: {
      type: "code",
      tests: [
        { call: "waysToFill(4)", expected: "3" },
        { call: "waysToFill(6)", expected: "6" },
        { call: "waysToFill(0)", expected: "1", hidden: true },
        { call: "waysToFill(2)", expected: "1", hidden: true },
        { call: "waysToFill(60) > 2147483647", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-memoization-1-hits",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Hasil disimpan dari n terkecil ke terbesar: 2, 3, 4, 5, 6, 7. `ways(2)` diminta lagi oleh `ways(4)`, `ways(3)` oleh `ways(5)`, dan seterusnya, sehingga `hits` naik saat itu. Kasus dasar tidak dihitung sebagai hit.",
      en: "Results are stored from the smallest n upward: 2, 3, 4, 5, 6, 7. `ways(2)` is asked again by `ways(4)`, `ways(3)` by `ways(5)`, and so on, and that is when `hits` goes up. Base cases do not count as hits.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

var memo = map[int]int{}
var hits = 0

func ways(n int) int {
	if n <= 1 {
		return 1
	}
	if value, ok := memo[n]; ok {
		hits++
		return value
	}
	value := ways(n-1) + ways(n-2)
	memo[n] = value
	return value
}

func main() {
	result := ways(7)
	fmt.Println(result)
}`,
      checkpoints: [
        { line: 17, visit: 1, variables: ["n", "value", "hits"] },
        { line: 17, visit: 3, variables: ["n", "value", "hits"] },
        { line: 17, visit: 6, variables: ["n", "value", "hits"] },
      ],
    },
  },
  {
    ...base,
    id: "go-memoization-1-call-count",
    prompt: {
      id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "`visit(k-1, done)` lebih dulu menghitung semua nilai kecil, sehingga `visit(k-2, done)` langsung berhenti setelah satu `fmt.Println`. Setiap tambahan 1 pada n menambah dua panggilan. Totalnya 2n - 1, linear, bukan eksponensial.",
      en: "`visit(k-1, done)` runs first and computes all the smaller values, so `visit(k-2, done)` stops after one `fmt.Println`. Each extra 1 in n adds two calls. The total is 2n - 1, linear and not exponential.",
    },
    task: {
      type: "complexity",
      code: `func visit(k int, done map[int]bool) {
	fmt.Println(k)
	if k <= 1 || done[k] {
		return
	}
	visit(k-1, done)
	visit(k-2, done)
	done[k] = true
}

func work(n int) {
	visit(n, map[int]bool{})
}`,
      call: "work(n)",
      n: 8,
      formula: "2n - 1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "go-memoization-1-reach",
    prompt: {
      id: "canReach(target, sizes) harus mengembalikan true jika target bisa dibentuk dengan menjumlahkan angka dari sizes, dan setiap angka boleh dipakai berkali-kali. 0 ≤ target ≤ 140, sizes berisi paling banyak 10 angka bulat positif, dan boleh kosong. target 0 selalu bisa. Kode ini benar tetapi terlalu lambat: tiap nilai sisa harus dihitung paling banyak sekali.",
      en: "canReach(target, sizes) must return true when target can be made by adding numbers from sizes, and each number may be used many times. 0 ≤ target ≤ 140, sizes holds at most 10 positive integers, and may be empty. A target of 0 is always possible. This code is correct but too slow: each remaining value must be computed at most once.",
    },
    starter: `func canReach(target int, sizes []int) bool {
	if target == 0 {
		return true
	}
	for _, size := range sizes {
		if size <= target && canReach(target-size, sizes) {
			return true
		}
	}
	return false
}`,
    solution: `func canReach(target int, sizes []int) bool {
	return reach(target, sizes, map[int]bool{})
}

func reach(left int, sizes []int, memo map[int]bool) bool {
	if left == 0 {
		return true
	}
	if found, ok := memo[left]; ok {
		return found
	}
	found := false
	for _, size := range sizes {
		if size <= left && reach(left-size, sizes, memo) {
			found = true
			break
		}
	}
	memo[left] = found
	return found
}`,
    explanation: {
      id: "Jawaban hanya bergantung pada sisa nilai, jadi sisa itulah key memo. Hasil `false` juga harus disimpan, karena cabang yang gagal adalah yang paling sering diulang. Map baru dibuat di setiap panggilan `canReach`, sehingga hasil untuk `sizes` lain tidak ikut terpakai.",
      en: "The answer depends only on the remaining value, so that value is the memo key. A `false` result must be stored too, because failing branches are the ones repeated most. A new map is made on every call of `canReach`, so results for other `sizes` are never reused.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canReach(7, []int{3, 4})", expected: "true" },
        { call: "canReach(5, []int{3, 4})", expected: "false" },
        { call: "canReach(0, []int{5})", expected: "true", hidden: true },
        { call: "canReach(4, []int{})", expected: "false", hidden: true },
        { call: "canReach(140, []int{6, 9, 3})", expected: "false", hidden: true },
      ],
    },
  },
];

export const memoization1: LevelContent = {
  lesson: {
    level: "memoization-1",
    sections: [
      {
        title: { id: "Catatan kecil di meja", en: "A note on the desk" },
        body: {
          id: "Seseorang bertanya berapa 37 x 48. Kamu menghitungnya, lalu menulis jawabannya di selembar catatan. Saat pertanyaan yang sama datang lagi, kamu cukup membaca catatan itu.\n\nMemoization adalah kebiasaan yang sama untuk function. Sebelum menghitung, function memeriksa apakah jawaban untuk input ini sudah tersimpan. Jika sudah, ia mengembalikannya. Jika belum, ia menghitung, menyimpan, lalu mengembalikan.\n\nTeknik ini berguna saat dua syarat terpenuhi. Pertama, input yang sama diminta berulang kali. Kedua, hasil function hanya bergantung pada input itu. Jika hasilnya juga bergantung pada hal lain yang berubah, catatan lama bisa salah.\n\nMemoization tidak mengubah jawaban function. Ia hanya menghindari pekerjaan yang sudah pernah dilakukan. Karena itu, tulis dulu versi rekursif yang benar, uji dengan input kecil, baru tambahkan memo.",
          en: "Someone asks what 37 x 48 is. You work it out and write the answer on a note. When the same question comes again, you just read the note.\n\nMemoization is the same habit for functions. Before computing, the function checks whether the answer for this input is already stored. If it is, it returns it. If not, it computes, stores and returns.\n\nThis helps when two conditions hold. First, the same input is asked for again and again. Second, the result depends only on that input. If it also depends on something else that changes, the old note can be wrong.\n\nMemoization does not change what a function answers. It only skips work that was already done. So write a correct recursive version first, test it on small inputs, and only then add the memo.",
        },
      },
      {
        title: { id: "Langkah demi langkah", en: "Step by step" },
        body: {
          id: "Biasanya memo adalah `map` dari input ke hasil. Urutannya: kasus dasar, lihat memo, hitung, simpan.\n\nProgram di bawah menghitung cara menaiki n anak tangga dengan langkah 1 atau 2. Baris 8 sampai 10 adalah kasus dasar. Baris 11 sampai 13 memakai hasil lama. Baris 14 menghitung dan menyimpan.\n\nJejaknya untuk `climb(7)`: rekursi turun dulu sampai 1. Hasil tersimpan berurutan untuk 2, 3, 4, 5, 6, lalu 7, bernilai 2, 3, 5, 8, 13, dan 21. Saat cabang kedua meminta nilai yang sudah ada, baris 12 langsung menjawab.",
          en: "The memo is usually a `map` from input to result. The order is: base case, check the memo, compute, store.\n\nThe program below counts the ways to climb n stairs with steps of 1 or 2. Lines 8 to 10 are the base case. Lines 11 to 13 reuse an old result. Line 14 computes and stores.\n\nThe trace for `climb(7)`: the recursion first goes down to 1. Results are then stored for 2, 3, 4, 5, 6 and 7 in that order, with values 2, 3, 5, 8, 13 and 21. When a second branch asks for a value that exists, line 12 answers at once.",
        },
        code: `package main

import "fmt"

var memo = map[int]int{}

func climb(n int) int {
	if n <= 1 {
		return 1
	}
	if value, ok := memo[n]; ok {
		return value
	}
	memo[n] = climb(n-1) + climb(n-2)
	return memo[n]
}

func main() {
	fmt.Println(climb(7))
	fmt.Println(climb(60))
}`,
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Memakai nilai biasa sebagai tanda \"belum ada\" salah jika nilai itu bisa menjadi hasil. Membaca key yang tidak ada memberi zero value, jadi `memo[n] != 0` gagal saat jawabannya 0, dan `memo[n]` bertipe `bool` gagal saat jawabannya `false`. Pakai comma-ok: `value, ok := memo[n]`.\n\nJebakan lain adalah memo di level package yang dipakai bersama oleh semua panggilan. Kalau hasil juga bergantung pada argumen lain, catatan dari panggilan lama ikut terpakai. Buat map baru di function pembungkus, lalu kirim sebagai parameter. Buat dengan `map[int]int{}` atau `make`, karena menulis ke map `nil` menyebabkan panic.\n\nKey harus memuat semua yang memengaruhi hasil. Jika function bergantung pada baris dan kolom, pakai key array `[2]int{r, c}`.",
          en: "Using an ordinary value to mean \"not stored\" is wrong when that value can be a result. Reading a missing key gives the zero value, so `memo[n] != 0` fails when the answer is 0, and a `bool` read as `memo[n]` fails when the answer is `false`. Use comma-ok: `value, ok := memo[n]`.\n\nAnother trap is a package level memo shared by all calls. If the result also depends on other arguments, notes from an old call get reused. Create a new map in an outer function and pass it as a parameter. Create it with `map[int]int{}` or `make`, because writing to a `nil` map panics.\n\nThe key must include everything that affects the result. If the function depends on a row and a column, use the array key `[2]int{r, c}`.",
        },
      },
      {
        title: { id: "Berapa biayanya", en: "What it costs" },
        body: {
          id: "Tanpa memo, function tangga di atas tumbuh eksponensial. Dengan memo, tiap n dihitung sekali, sehingga waktunya O(n).\n\nCara memperkirakannya: banyaknya input berbeda dikali pekerjaan untuk satu input. Harganya memori untuk semua hasil tersimpan, ditambah kedalaman rekursi. Rekursi yang terlalu dalam tetap bisa membuat program berhenti karena stack overflow.\n\nHasil rekursi sering cepat membesar. `int` di komputer 64 bit bisa menampung sampai sekitar 9 x 10^18. Lewat dari itu, nilainya berputar tanpa error.",
          en: "Without a memo, the stair function above grows exponentially. With it, each n is computed once, so the time is O(n).\n\nTo estimate it: the number of different inputs times the work for one input. The price is memory for all stored results, plus the recursion depth. Recursion that is too deep can still stop the program with a stack overflow.\n\nResults of recursion often grow fast. On a 64 bit computer an `int` holds up to about 9 x 10^18. Past that, the value wraps around without an error.",
        },
      },
    ],
  },
  questions,
};

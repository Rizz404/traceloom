import type { LevelContent } from "../types";

const base = { version: 1, level: "prefix-sum-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};

export const prefixSum1: LevelContent = {
  lesson: {
    level: "prefix-sum-1",
    sections: [
      {
        title: { id: "Penunjuk jarak di jalan", en: "Distance markers on a road" },
        body: {
          id: "Di jalan tol ada papan kilometer. Untuk tahu jarak dari kilometer 12 ke kilometer 30, kamu tidak mengukur ulang jalannya. Kamu cukup mengurangkan: 30 - 12 = 18.\n\nPrefix sum membuat papan seperti itu untuk slice. Setiap entry menyimpan running total, yaitu jumlah semua elemen sampai titik tertentu. Setelah itu, jumlah bagian mana pun didapat dari satu pengurangan.\n\nIni berguna saat ada banyak pertanyaan tentang jumlah rentang pada slice yang sama dan slice itu tidak berubah.",
          en: "A highway has kilometer markers. To learn the distance from kilometer 12 to kilometer 30, you do not measure the road again. You just subtract: 30 - 12 = 18.\n\nA prefix sum builds such markers for a slice. Each entry stores a running total, the sum of all elements up to a point. After that, the sum of any part takes one subtraction.\n\nThis helps when there are many range sum questions about the same slice and the slice does not change.",
        },
      },
      {
        title: { id: "Membangun dengan 0 di depan", en: "Building with a leading 0" },
        body: {
          id: "Buat `prefix := make([]int, len(nums)+1)`. Slice baru dari `make` berisi 0, jadi `prefix[0]` sudah 0. Lalu untuk setiap index `i`, isi `prefix[i+1] = prefix[i] + nums[i]`.\n\nArtinya `prefix[i]` adalah jumlah `i` elemen pertama. Jumlah dari index `l` sampai `r`, keduanya termasuk, adalah `prefix[r+1] - prefix[l]`.\n\nAngka 0 di depan membuat rumus itu juga berlaku saat `l` bernilai 0, tanpa kasus khusus.",
          en: "Create `prefix := make([]int, len(nums)+1)`. A new slice from `make` holds zeros, so `prefix[0]` is already 0. Then for every index `i`, set `prefix[i+1] = prefix[i] + nums[i]`.\n\nSo `prefix[i]` is the sum of the first `i` elements. The sum from index `l` to `r`, both included, is `prefix[r+1] - prefix[l]`.\n\nThe leading 0 makes the formula work when `l` is 0 too, with no special case.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Baris 8 sampai 10 mengisi `prefix`. Dari `[0 0 0 0 0]`, ia menjadi `[0 2 0 0 0]`, lalu `[0 2 7 0 0]`, `[0 2 7 8 0]`, dan `[0 2 7 8 12]`. `for i, x := range nums` memberi index dan nilainya sekaligus.\n\nBaris 11 menanyakan index 1 sampai 2, yaitu `prefix[3] - prefix[1]` = 8 - 2 = 6. Cocok dengan 5 + 1.\n\nBaris 12 menanyakan seluruh slice, yaitu `prefix[4] - prefix[0]` = 12.",
          en: "Lines 8 to 10 fill `prefix`. From `[0 0 0 0 0]` it becomes `[0 2 0 0 0]`, then `[0 2 7 0 0]`, `[0 2 7 8 0]` and `[0 2 7 8 12]`. `for i, x := range nums` gives the index and the value together.\n\nLine 11 asks for indexes 1 to 2, which is `prefix[3] - prefix[1]` = 8 - 2 = 6. That matches 5 + 1.\n\nLine 12 asks for the whole slice, `prefix[4] - prefix[0]` = 12.",
        },
        code: `package main

import "fmt"

func main() {
	nums := []int{2, 5, 1, 4}
	prefix := make([]int, len(nums)+1)
	for i, x := range nums {
		prefix[i+1] = prefix[i] + x
	}
	fmt.Println(prefix[3] - prefix[1])
	fmt.Println(prefix[4] - prefix[0])
}`,
      },
      {
        title: { id: "Biaya dan pilihan", en: "Cost and choices" },
        body: {
          id: "Membangun `prefix` butuh O(n) waktu dan O(n) memori tambahan. Setiap pertanyaan lalu O(1). Untuk `q` pertanyaan totalnya O(n + q). Tanpa prefix, menjumlahkan ulang dengan loop untuk setiap pertanyaan bisa mencapai O(n * q).\n\nKalau kamu hanya butuh total yang sedang berjalan, misalnya memantau saldo, satu variabel sudah cukup dan memorinya O(1). Slice prefix diperlukan saat total lama dibaca lagi.\n\nKalau isi `nums` diubah, `prefix` menjadi usang dan harus dibangun ulang.",
          en: "Building `prefix` takes O(n) time and O(n) extra memory. Each query is then O(1). For `q` queries the total is O(n + q). Without prefix, adding up again with a loop for every query can reach O(n * q).\n\nIf you only need the current total, for example to watch a balance, one variable is enough and the memory is O(1). The prefix slice is needed when old totals are read again.\n\nIf `nums` changes, `prefix` is out of date and must be rebuilt.",
        },
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Menulis `prefix[r] - prefix[l]` membuat `nums[r]` tertinggal. Lupa 0 di depan menggeser semua index. Tanpa 0 itu, `prefix[l-1]` saat `l` = 0 menjadi `prefix[-1]`, dan program berhenti dengan panic `index out of range`.\n\nUji rumusmu pada rentang satu elemen, rentang dari index 0, dan seluruh slice. Ketiga kasus ini cepat dihitung dengan tangan.",
          en: "Writing `prefix[r] - prefix[l]` leaves out `nums[r]`. Forgetting the leading 0 shifts every index. Without that 0, `prefix[l-1]` with `l` = 0 becomes `prefix[-1]`, and the program stops with an `index out of range` panic.\n\nTest your formula on a one element range, a range from index 0 and the whole slice. These three cases are quick to add by hand.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-prefix-sum-1-build",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      explanation: {
        id: "`prefix` dimulai dengan semua 0. Setiap putaran mengisi satu posisi, `prefix[i+1]`, dengan total elemen sampai index `i`. Posisi setelahnya masih 0. Angka negatif membuat totalnya turun.",
        en: "`prefix` starts with all zeros. Each turn fills one position, `prefix[i+1]`, with the total of the elements up to index `i`. The positions after it are still 0. A negative number makes the total go down.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	nums := []int{6, -3, 2, 5}
	prefix := make([]int, len(nums)+1)
	for i := range len(nums) {
		prefix[i+1] = prefix[i] + nums[i]
	}
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["prefix"] },
          { line: 7, visit: 2, variables: ["prefix"] },
          { line: 7, visit: 4, variables: ["prefix"] },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-1-formula",
      prompt: {
        id: "`prefix[0] = 0` dan `prefix[i+1] = prefix[i] + nums[i]`. Rumus mana yang memberi jumlah `nums` dari index `l` sampai `r`, keduanya termasuk (`0 <= l <= r < len(nums)`)?",
        en: "`prefix[0] = 0` and `prefix[i+1] = prefix[i] + nums[i]`. Which formula gives the sum of `nums` from index `l` to `r`, both included (`0 <= l <= r < len(nums)`)?",
      },
      choices: [
        {
          prompt: { id: "Rumus", en: "Formula" },
          options: [
            { id: "`prefix[r] - prefix[l]`", en: "`prefix[r] - prefix[l]`" },
            { id: "`prefix[r+1] - prefix[l]`", en: "`prefix[r+1] - prefix[l]`" },
            { id: "`prefix[r] - prefix[l-1]`", en: "`prefix[r] - prefix[l-1]`" },
            { id: "`prefix[r+1] - prefix[l+1]`", en: "`prefix[r+1] - prefix[l+1]`" },
          ],
        },
      ],
      explanation: {
        id: "`prefix[r+1]` adalah jumlah index 0 sampai `r`, dan `prefix[l]` adalah jumlah semua elemen sebelum `l`. Selisihnya tepat index `l` sampai `r`. `prefix[r] - prefix[l]` melewatkan `nums[r]`.",
        en: "`prefix[r+1]` is the sum of indexes 0 to `r`, and `prefix[l]` is the sum of everything before `l`. The difference is exactly indexes `l` to `r`. `prefix[r] - prefix[l]` leaves out `nums[r]`.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-prefix-sum-1-count",
      prompt: {
        id: "Hitung hanya pemanggilan `fmt.Println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `fmt.Println()` calls when `work(n)` is called once. How many are there for n = 7, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Loop pertama mengisi `prefix` dengan n output, lalu loop kedua menjawab n pertanyaan dengan satu output masing-masing. Totalnya 2n, linear. Tanpa prefix, menjawab setiap pertanyaan dengan loop akan menambah kerja sampai kuadratik.",
        en: "The first loop fills `prefix` with n lines of output, and the second answers n queries with one line each. The total is 2n, linear. Without prefix, answering each query with a loop would push the work to quadratic.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	prefix := make([]int, n+1)
	for i := range n {
		prefix[i+1] = prefix[i] + i
		fmt.Println("build", i)
	}
	for r := range n {
		fmt.Println("query", prefix[r+1]-prefix[0])
	}
}`,
        call: "work(n)",
        n: 7,
        formula: "2n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "go-prefix-sum-1-balance",
      prompt: predict,
      explanation: {
        id: "`left` adalah jumlah sebelum index `i`, dan `right` adalah total dikurangi `left` dan `x`. Keduanya sama hanya di index 2, yaitu 6 dan 6. `left` baru ditambah setelah pemeriksaan. `_` membuang index yang tidak dipakai.",
        en: "`left` is the sum before index `i`, and `right` is the total minus `left` and `x`. They are equal only at index 2, where both are 6. `left` is increased only after the check. `_` throws away the unused index.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	nums := []int{2, 4, 6, 3, 3}
	total := 0
	for _, x := range nums {
		total += x
	}
	left := 0
	for i, x := range nums {
		right := total - left - x
		if left == right {
			fmt.Println("balance", i, left)
		}
		left += x
	}
	fmt.Println(left)
}`,
      },
    },
    {
      ...base,
      id: "go-prefix-sum-1-range-sums",
      prompt: {
        id: "Tulis `rangeSums(nums []int, queries [][]int) []int`. Setiap query adalah `{l, r}` dengan `0 <= l <= r < len(nums)`, dan hasilnya adalah jumlah `nums` dari `l` sampai `r`, keduanya termasuk. Kembalikan hasilnya sesuai urutan query. Semua jumlah muat di `int`. Solusimu harus O(n + q), dengan q banyaknya query. Menjumlahkan ulang setiap query akan melewati batas operasi pada input besar.",
        en: "Write `rangeSums(nums []int, queries [][]int) []int`. Each query is `{l, r}` with `0 <= l <= r < len(nums)`, and its result is the sum of `nums` from `l` to `r`, both included. Return the results in query order. Every sum fits in an `int`. Your solution must be O(n + q), where q is the number of queries. Adding up every query again will exceed the operation limit on large input.",
      },
      starter: `func rangeSums(nums []int, queries [][]int) []int {
	return nil
}`,
      solution: `func rangeSums(nums []int, queries [][]int) []int {
	prefix := make([]int, len(nums)+1)
	for i, x := range nums {
		prefix[i+1] = prefix[i] + x
	}
	result := make([]int, len(queries))
	for i, q := range queries {
		result[i] = prefix[q[1]+1] - prefix[q[0]]
	}
	return result
}`,
      explanation: {
        id: "Bangun `prefix` sekali, lalu setiap query hanya satu pengurangan. Pakai `prefix[r+1]` supaya `nums[r]` ikut terhitung.",
        en: "Build `prefix` once, then each query is a single subtraction. Use `prefix[r+1]` so that `nums[r]` is included.",
      },
      task: {
        type: "code",
        tests: [
          { call: "rangeSums([]int{2, 4, 6}, [][]int{{0, 1}, {1, 2}})", expected: "[]int{6, 10}" },
          { call: "rangeSums([]int{5, 1}, [][]int{{0, 1}})", expected: "[]int{6}" },
          { call: "len(rangeSums([]int{}, [][]int{}))", expected: "0", hidden: true },
          { call: "rangeSums([]int{7}, [][]int{{0, 0}})", expected: "[]int{7}", hidden: true },
          { call: "rangeSums([]int{-3, 3, -3}, [][]int{{0, 2}, {1, 1}, {1, 1}})", expected: "[]int{-3, 3, 3}", hidden: true },
          {
            call: "rangeSums(func() []int { a := make([]int, 8000); for i := range a { a[i] = 1 }; return a }(), func() [][]int { q := make([][]int, 5000); for i := range q { q[i] = []int{0, 7999} }; return q }())[4999]",
            expected: "8000",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-1-first-negative",
      prompt: {
        id: "Sebuah saldo mulai dari `start`, lalu setiap elemen `changes` ditambahkan berurutan. Tulis `firstNegative(start int, changes []int) (int, bool)` yang mengembalikan index perubahan pertama yang membuat saldo di bawah 0, lalu `true`. Saldo tepat 0 tidak dihitung. Kalau tidak pernah, kembalikan `0, false`. `start` >= 0, dan saldo selalu muat di `int`. `check` hanya untuk tes, dan package `fmt` dipakai tanpa import.",
        en: "A balance begins at `start`, then each element of `changes` is added in order. Write `firstNegative(start int, changes []int) (int, bool)`, which returns the index of the first change that makes the balance drop below 0, then `true`. A balance of exactly 0 does not count. Return `0, false` when it never happens. `start` >= 0, and the balance always fits in an `int`. `check` is only for the tests, and the package `fmt` is used without an import.",
      },
      starter: `// Only for the tests: both results as text.
func check(start int, changes []int) string {
	index, ok := firstNegative(start, changes)
	return fmt.Sprint(index, ok)
}

func firstNegative(start int, changes []int) (int, bool) {
	return 0, false
}`,
      solution: `// Only for the tests: both results as text.
func check(start int, changes []int) string {
	index, ok := firstNegative(start, changes)
	return fmt.Sprint(index, ok)
}

func firstNegative(start int, changes []int) (int, bool) {
	balance := start
	for i, change := range changes {
		balance += change
		if balance < 0 {
			return i, true
		}
	}
	return 0, false
}`,
      explanation: {
        id: "Saldo adalah running total yang dimulai dari `start`. Cukup satu variabel, karena kita tidak perlu membaca total lama. Periksa setelah menambahkan, dan pakai `< 0`, bukan `<= 0`. Nilai `false` membedakan \"tidak pernah\" dari index 0.",
        en: "The balance is a running total that starts at `start`. One variable is enough because old totals are never read again. Check after adding, and use `< 0`, not `<= 0`. The `false` value keeps \"never\" apart from index 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "check(5, []int{-2, -4, 10})", expected: '"1 true"' },
          { call: "check(1, []int{2, 3})", expected: '"0 false"' },
          { call: "check(0, []int{})", expected: '"0 false"', hidden: true },
          { call: "check(3, []int{-3})", expected: '"0 false"', hidden: true },
          { call: "check(0, []int{-1})", expected: '"0 true"', hidden: true },
          { call: "check(2, []int{-2, 5, -5, -1})", expected: '"3 true"', hidden: true },
        ],
      },
    },
  ],
};

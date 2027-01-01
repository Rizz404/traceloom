import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "memoization-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

/** The inputs that split stores, in the order it stores them. */
const stored = (n: number): number[] => {
  const order: number[] = [];
  const go = (k: number) => {
    if (k < 2 || order.includes(k)) return;
    go(Math.floor(k / 2));
    go(Math.floor(k / 3));
    order.push(k);
  };
  go(n);
  return order;
};
const chainSum = (n: number): number => (n === 1 ? 1 : n + chainSum(n % 2 === 0 ? n / 2 : n - 1));
const chainLength = (n: number): number => (n === 1 ? 0 : 1 + chainLength(n % 2 === 0 ? n / 2 : n - 1));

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
  {
    ...base,
    id: "go-memoization-1-halving",
    prompt: predict,
    ...varying(
      36,
      (int) => int(12, 40),
      (n) => {
        const order = stored(n);
        return {
          explanation: {
            id: `Sebuah baris baru dicetak setelah hasilnya disimpan, jadi input dicetak setelah input yang dibutuhkannya: ${order.join(", ")}. ${Math.floor(n / 6)} dibutuhkan oleh ${Math.floor(n / 2)} dan oleh ${Math.floor(n / 3)}, tetapi dihitung sekali. Hanya ${order.length} input yang disimpan, bukan semua angka dari 2 sampai ${n}.`,
            en: `A line is printed only after its result is stored, so an input appears after the inputs it needs: ${order.join(", ")}. ${Math.floor(n / 6)} is needed by ${Math.floor(n / 2)} and by ${Math.floor(n / 3)}, but it is computed once. Only ${order.length} inputs are stored, not every number from 2 to ${n}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

var memo = map[int]int{}

func split(n int) int {
	if n < 2 {
		return 1
	}
	if value, ok := memo[n]; ok {
		return value
	}
	value := split(n/2) + split(n/3)
	memo[n] = value
	fmt.Println(n, value)
	return value
}

func main() {
	split(${n})
	fmt.Println("stored", len(memo))
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "go-memoization-1-local-memo",
    prompt: {
      id: "work menghitung berapa kali fib benar-benar melakukan penjumlahan. Jawab dua hal tentang program ini.",
      en: "work counts how many times fib really does the addition. Answer two things about this program.",
    },
    code: `package main

import "fmt"

var work = 0

func fib(n int) int {
	memo := map[int]int{}
	if n < 2 {
		return n
	}
	if value, ok := memo[n]; ok {
		return value
	}
	work++
	memo[n] = fib(n-1) + fib(n-2)
	return memo[n]
}

func main() {
	fib(8)
	fmt.Println(work)
}`,
    choices: [
      { prompt: { id: "Output program ini", en: "Output of this program" }, options: options("7", "33", "8") },
      {
        prompt: {
          id: "Output jika deklarasi memo dipindahkan ke luar fib, menjadi var di level package",
          en: "Output if memo moves outside fib and becomes a package level var",
        },
        options: options("7", "33", "8"),
      },
    ],
    explanation: {
      id: "Map yang dibuat di dalam `fib` selalu baru dan kosong, jadi tidak ada hasil yang dipakai ulang. Penjumlahan terjadi 33 kali, sama seperti tanpa memo. Dengan satu map di luar, n = 8 sampai 2 masing-masing dihitung sekali, yaitu 7 kali.",
      en: "A map created inside `fib` is always new and empty, so no result is reused. The addition happens 33 times, the same as without a memo. With one map outside, n = 8 down to 2 are each computed once, so 7 times.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "go-memoization-1-shared-chain",
    prompt: {
      id: "Tiga panggilan di main memakai memo yang sama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Three calls in main use the same memo. Fill in the variables right after the given line has run.",
    },
    ...varying(
      14,
      (int) => int(5, 40),
      (k) => {
        const first = chainSum(2 * k);
        return {
          explanation: {
            id: `\`walk(${2 * k})\` belum punya catatan, jadi seluruh rantainya dihitung: hasilnya ${first} dengan ${chainLength(2 * k)} hitungan. \`walk(${2 * k + 1})\` hanya menghitung dirinya sendiri, karena ${2 * k} sudah tersimpan: ${2 * k + 1} + ${first}. \`walk(${4 * k + 2})\` juga hanya satu hitungan baru, karena ${2 * k + 1} sudah tersimpan.`,
            en: `\`walk(${2 * k})\` has no notes yet, so its whole chain is computed: the result is ${first} with ${chainLength(2 * k)} computations. \`walk(${2 * k + 1})\` computes only itself, because ${2 * k} is stored: ${2 * k + 1} + ${first}. \`walk(${4 * k + 2})\` is also just one new computation, because ${2 * k + 1} is stored.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

var memo = map[int]int{}
var computed = 0

func walk(n int) int {
	if n == 1 {
		return 1
	}
	if value, ok := memo[n]; ok {
		return value
	}
	computed++
	next := n - 1
	if n%2 == 0 {
		next = n / 2
	}
	memo[n] = n + walk(next)
	return memo[n]
}

func main() {
	first := walk(${2 * k})
	fmt.Println(first)
	second := walk(${2 * k + 1})
	fmt.Println(second)
	third := walk(${4 * k + 2})
	fmt.Println(third)
}`,
            checkpoints: [
              { line: 26, visit: 1, variables: ["first", "computed"] },
              { line: 28, visit: 1, variables: ["second", "computed"] },
              { line: 30, visit: 1, variables: ["third", "computed"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "go-memoization-1-missing-key-part",
    prompt: {
      id: "best mengembalikan bayaran terbesar mulai hari day. Kamu hanya boleh bekerja jika rested true, yaitu kemarin libur. Program ini salah karena key memo-nya. fmt.Sprint mengubah nilai-nilai yang diberikan menjadi satu string.",
      en: "best returns the largest pay from day on. You may work only when rested is true, which means you took yesterday off. This program is wrong because of its memo key. fmt.Sprint turns the given values into one string.",
    },
    code: `package main

import "fmt"

var pay = []int{3, 8, 2, 7}
var memo = map[string]int{}

func best(day int, rested bool) int {
	if day == len(pay) {
		return 0
	}
	key := fmt.Sprint(day)
	if value, ok := memo[key]; ok {
		return value
	}
	value := best(day+1, true)
	if rested {
		value = max(value, pay[day]+best(day+1, false))
	}
	memo[key] = value
	return value
}

func main() {
	fmt.Println(best(0, true))
}`,
    choices: [
      {
        prompt: { id: "Key mana yang benar?", en: "Which key is right?" },
        options: options("fmt.Sprint(rested)", "fmt.Sprint(pay[day])", "fmt.Sprint(day, rested)", "fmt.Sprint(day, pay[day])"),
      },
      {
        prompt: { id: "Kenapa slice pay tidak perlu ada di key?", en: "Why does the slice pay not have to be in the key?" },
        options: [
          { id: "pay tidak pernah berubah selama pemanggilan", en: "pay never changes during the calls" },
          { id: "Map sudah mengingat isi pay sendiri", en: "The map already remembers what is in pay" },
          { id: "Slice tidak pernah memengaruhi hasil function", en: "A slice never affects the result of a function" },
        ],
      },
    ],
    explanation: {
      id: "Hasil bergantung pada `day` dan `rested`, jadi keduanya harus ada di key. Dengan key `day` saja, panggilan dengan `rested` false mengambil jawaban milik `rested` true, dan program mencetak 20, bukan 15. `pay[day]` tidak membantu, karena ditentukan oleh `day`. `pay` sama di semua panggilan.",
      en: "The result depends on `day` and `rested`, so both must be in the key. With only `day`, a call with `rested` false takes the answer that belongs to `rested` true, and the program prints 20 instead of 15. `pay[day]` does not help, because `day` already decides it. `pay` is the same in every call.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "go-memoization-1-stale-note",
    prompt: predict,
    ...varying(
      [5, 9, 2, 1],
      (int) => [int(2, 5), int(6, 9), int(2, 4), int(1, 2)],
      ([a, b, m, k]) => ({
        explanation: {
          id: `Baris output pertama adalah ${m} x ${a} = ${a * m}. \`step\` lalu menjadi ${b}, tetapi \`total(${m})\` mengambil catatan lama, jadi tetap ${a * m}. \`total(${m + k})\` menghitung hanya bagian di atas ${m} dengan \`step\` baru: ${a * m} + ${k} x ${b} = ${a * m + b * k}. Hasil function ini bergantung pada \`step\`, bukan hanya pada \`n\`.`,
          en: `The first output line is ${m} x ${a} = ${a * m}. \`step\` then becomes ${b}, but \`total(${m})\` takes the old note, so it is still ${a * m}. \`total(${m + k})\` computes only the part above ${m} with the new \`step\`: ${a * m} + ${k} x ${b} = ${a * m + b * k}. The result of this function depends on \`step\`, not only on \`n\`.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

var step = ${a}
var memo = map[int]int{}

func total(n int) int {
	if n == 0 {
		return 0
	}
	if value, ok := memo[n]; ok {
		return value
	}
	memo[n] = total(n-1) + step
	return memo[n]
}

func main() {
	fmt.Println(total(${m}))
	step = ${b}
	fmt.Println(total(${m}))
	fmt.Println(total(${m + k}))
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-memoization-1-two-keys-cost",
    prompt: {
      id: "work(n) menjalankan visit pada n baris dan beberapa kolom. Hitung hanya pemanggilan fmt.Println(), yaitu satu per pemanggilan visit. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya terhadap n?",
      en: "work(n) runs visit on n rows and a few columns. Count only the fmt.Println() calls, one per call of visit. How many are there for the n in the call, what is the formula, and how does it grow with n?",
    },
    ...varying(
      [5, 6],
      (int) => [int(2, 5), int(5, 12)],
      ([m, n]) => ({
        explanation: {
          id: `Jumlah kolom selalu ${m}, jadi pasangan (r, c) yang dihitung hanya ${m} x n. Setiap pasangan memanggil \`visit\` dua kali, ditambah satu panggilan pertama: ${2 * m}n + 1. Dua parameter tidak otomatis berarti kuadratik, karena hanya satu yang tumbuh bersama n.`,
          en: `The number of columns is always ${m}, so only ${m} x n pairs (r, c) are computed. Each pair calls \`visit\` twice, plus one first call: ${2 * m}n + 1. Two parameters do not automatically mean quadratic, because only one of them grows with n.`,
        },
        task: {
          type: "complexity",
          code: `func visit(r, c int, memo map[[2]int]int) int {
	fmt.Println(r, c)
	if r == 0 || c == 0 {
		return 1
	}
	key := [2]int{r, c}
	if value, ok := memo[key]; ok {
		return value
	}
	memo[key] = visit(r-1, c, memo) + visit(r, c-1, memo)
	return memo[key]
}

func work(n int) {
	visit(n, ${m}, map[[2]int]int{})
}`,
          call: "work(n)",
          n,
          formula: `${2 * m}*n+1`,
          growth: "linear",
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-memoization-1-loop-per-input",
    prompt: {
      id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for the n in the call, what is the formula, and how does it grow?",
    },
    ...varying(
      14,
      (int) => int(6, 26),
      (n) => ({
        explanation: {
          id: `Setiap k dari 1 sampai ${n} dihitung sekali, tetapi satu hitungan menjalankan loop sebanyak k putaran. Jumlahnya 1 + 2 + ... + n = n(n + 1) / 2, yaitu ${(n * (n + 1)) / 2}. Memo tidak membuat semuanya O(n): kalikan banyaknya input dengan pekerjaan per input.`,
          en: `Every k from 1 to ${n} is computed once, but one computation runs a loop of k rounds. The total is 1 + 2 + ... + n = n(n + 1) / 2, which is ${(n * (n + 1)) / 2}. A memo does not make everything O(n): multiply the number of inputs by the work per input.`,
        },
        task: {
          type: "complexity",
          code: `func visit(k int, memo map[int]int) int {
	if value, ok := memo[k]; ok {
		return value
	}
	total := 1
	for j := range k {
		fmt.Println(k, j)
		total += visit(j, memo)
	}
	memo[k] = total
	return total
}

func work(n int) {
	visit(n, map[int]int{})
}`,
          call: "work(n)",
          n,
          formula: "n*(n+1)/2",
          growth: "quadratic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-memoization-1-count-routes",
    prompt: {
      id: "graph[u] berisi node yang bisa dicapai langsung dari node u. Edge selalu dari nomor kecil ke nomor besar, jadi tidak ada cycle. Ada 1 sampai 41 node, dan goal adalah salah satunya. Tulis countPaths(graph, goal) yang mengembalikan banyaknya jalur berbeda dari node 0 ke goal. Jika goal adalah 0, hasilnya 1. Jika goal tidak bisa dicapai, hasilnya 0. Hasilnya selalu kurang dari 1000000000. Setiap node harus dihitung paling banyak sekali.",
      en: "graph[u] holds the nodes you can reach directly from node u. Edges always go from a smaller number to a larger one, so there is no cycle. There are 1 to 41 nodes, and goal is one of them. Write countPaths(graph, goal), which returns the number of different paths from node 0 to goal. If goal is 0, the result is 1. If goal cannot be reached, the result is 0. The result is always below 1000000000. Every node must be computed at most once.",
    },
    starter: `func countPaths(graph [][]int, goal int) int {
	return 0
}`,
    solution: `func countPaths(graph [][]int, goal int) int {
	return count(0, graph, goal, map[int]int{})
}

func count(u int, graph [][]int, goal int, memo map[int]int) int {
	if u == goal {
		return 1
	}
	if value, ok := memo[u]; ok {
		return value
	}
	total := 0
	for _, v := range graph[u] {
		total += count(v, graph, goal, memo)
	}
	memo[u] = total
	return total
}`,
    explanation: {
      id: "Banyaknya jalur dari `u` ke `goal` adalah jumlah jalur dari setiap node tujuan `u`. Hasil itu hanya bergantung pada `u`, jadi `u` menjadi key. Jangan pakai `seen` seperti DFS biasa: node yang dicapai lagi tetap menyumbang semua jalurnya. Node buntu punya 0 jalur, dan 0 juga harus disimpan, jadi periksa dengan comma-ok, bukan dengan `memo[u] != 0`.",
      en: "The number of paths from `u` to `goal` is the sum over every node `u` leads to. That result depends only on `u`, so `u` is the key. Do not use `seen` as in a plain DFS: a node reached again still adds all its paths. A dead end has 0 paths, and 0 must be stored too, so check with comma-ok, not with `memo[u] != 0`.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countPaths([][]int{{1, 2}, {3}, {3}, {}}, 3)", expected: "2" },
        { call: "countPaths([][]int{{1, 2, 3}, {2, 3}, {3}, {}}, 3)", expected: "4" },
        { call: "countPaths([][]int{{}}, 0)", expected: "1", hidden: true },
        { call: "countPaths([][]int{{1}, {}, {3}, {}}, 3)", expected: "0", hidden: true },
        { call: "countPaths([][]int{{1, 2}, {2, 3}, {3}, {}}, 2)", expected: "2", hidden: true },
        {
          call: "countPaths(func() [][]int { g := make([][]int, 40); for i := range g { for v := i + 1; v <= i+2 && v < 40; v++ { g[i] = append(g[i], v) } }; return g }(), 39)",
          expected: "102334155",
          hidden: true,
        },
        {
          call: "countPaths(func() [][]int { g := make([][]int, 41); for i := 1; i < 40; i++ { for v := i + 1; v <= i+2 && v < 40; v++ { g[i] = append(g[i], v) } }; g[0] = []int{1, 2, 40}; return g }(), 40)",
          expected: "1",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "go-memoization-1-shared-memo-bug",
    prompt: {
      id: "fewestCoins(amount, coins) harus mengembalikan banyaknya koin paling sedikit untuk membentuk amount, atau -1 jika tidak bisa. Setiap koin boleh dipakai berkali-kali. 0 ≤ amount ≤ 300, coins berisi paling banyak 5 angka bulat positif, dan boleh kosong. amount 0 butuh 0 koin. Dalam satu pemanggilan, tiap sisa nilai dihitung paling banyak sekali. Kode ini salah jika dipanggil lebih dari sekali. Perbaiki.",
      en: "fewestCoins(amount, coins) must return the smallest number of coins that make amount, or -1 if that is impossible. Each coin may be used many times. 0 ≤ amount ≤ 300, coins holds at most 5 positive integers and may be empty. An amount of 0 needs 0 coins. Within one call, each remaining value is computed at most once. This code is wrong when it is called more than once. Fix it.",
    },
    starter: `var memo = map[int]int{}

func fewestCoins(amount int, coins []int) int {
	if amount == 0 {
		return 0
	}
	if value, ok := memo[amount]; ok {
		return value
	}
	best := -1
	for _, coin := range coins {
		if coin > amount {
			continue
		}
		rest := fewestCoins(amount-coin, coins)
		if rest != -1 && (best == -1 || rest+1 < best) {
			best = rest + 1
		}
	}
	memo[amount] = best
	return best
}`,
    solution: `func fewestCoins(amount int, coins []int) int {
	return count(amount, coins, map[int]int{})
}

func count(left int, coins []int, memo map[int]int) int {
	if left == 0 {
		return 0
	}
	if value, ok := memo[left]; ok {
		return value
	}
	best := -1
	for _, coin := range coins {
		if coin > left {
			continue
		}
		rest := count(left-coin, coins, memo)
		if rest != -1 && (best == -1 || rest+1 < best) {
			best = rest + 1
		}
	}
	memo[left] = best
	return best
}`,
    explanation: {
      id: "Hasil bergantung pada sisa nilai dan pada `coins`. Map di level package dipakai bersama oleh semua pemanggilan, padahal key-nya hanya sisa nilai. Buat map baru di setiap pemanggilan `fewestCoins`, lalu kirim sebagai parameter ke function rekursif.",
      en: "The result depends on the remaining value and on `coins`. The package level map is shared by all calls, while its key is only the remaining value. Create a new map on every call of `fewestCoins` and pass it as a parameter to the recursive function.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestCoins(14, []int{8, 7, 1})", expected: "2" },
        { call: "[]int{fewestCoins(10, []int{1}), fewestCoins(10, []int{5})}", expected: "[]int{10, 2}" },
        { call: "fewestCoins(11, []int{6, 9})", expected: "-1", hidden: true },
        { call: "[]int{fewestCoins(0, []int{}), fewestCoins(2, []int{})}", expected: "[]int{0, -1}", hidden: true },
        { call: "[]int{fewestCoins(16, []int{1, 8}), fewestCoins(16, []int{1, 5})}", expected: "[]int{2, 4}", hidden: true },
        { call: "fewestCoins(300, []int{1, 2})", expected: "150", hidden: true },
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

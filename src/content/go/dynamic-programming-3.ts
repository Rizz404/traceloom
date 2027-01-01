import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dynamic-programming-3" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

const questions: Question[] = [
  {
    ...base,
    id: "go-dynamic-programming-3-knapsack-trace",
    prompt: {
      id: "Setiap barang hanya boleh diambil sekali. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [0 1 2].",
      en: "Each item may be taken only once. Fill in the variables right after the given line has run. Write slices like [0 1 2].",
    },
    explanation: {
      id: "`c` berjalan turun, sehingga `best[c - weights[i]]` masih nilai sebelum barang ini dipakai. Barang pertama mengisi 6 mulai kapasitas 2. Barang kedua mengubah kapasitas 5 menjadi 6 + 7 = 13, dan kapasitas 3 menjadi 7.",
      en: "`c` goes downward, so `best[c - weights[i]]` still holds the value from before this item. The first item fills 6 from capacity 2 up. The second item turns capacity 5 into 6 + 7 = 13, and capacity 3 into 7.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	weights := []int{2, 3}
	values := []int{6, 7}
	best := make([]int, 6)
	for i := 0; i < 2; i++ {
		for c := 5; c >= weights[i]; c-- {
			best[c] = max(best[c], best[c-weights[i]]+values[i])
		}
	}
	fmt.Println(best)
}`,
      checkpoints: [
        { line: 11, visit: 4, variables: ["c", "best"] },
        { line: 11, visit: 5, variables: ["c", "best"] },
        { line: 11, visit: 7, variables: ["c", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-direction",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Saat `c` naik, `up[3]` yang baru diisi dipakai lagi oleh `up[6]`, jadi satu barang terambil dua kali. Saat `c` turun, `down[c - 3]` masih nilai lama, jadi barang hanya terambil sekali.",
      en: "When `c` goes up, the freshly filled `up[3]` is used again by `up[6]`, so one item is taken twice. When `c` goes down, `down[c - 3]` is still the old value, so the item is taken only once.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	up := make([]int, 7)
	for c := 3; c <= 6; c++ {
		up[c] = max(up[c], up[c-3]+5)
	}
	down := make([]int, 7)
	for c := 6; c >= 3; c-- {
		down[c] = max(down[c], down[c-3]+5)
	}
	fmt.Println(up)
	fmt.Println(down)
}`,
    },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-common",
    prompt: {
      id: "dp[i][j] adalah panjang common subsequence terpanjang dari i karakter pertama teks A dan j karakter pertama teks B. Subsequence boleh melompati karakter tetapi urutannya tetap.",
      en: "dp[i][j] is the length of the longest common subsequence of the first i characters of text A and the first j characters of text B. A subsequence may skip characters but keeps their order.",
    },
    choices: [
      {
        prompt: { id: "Panjangnya untuk \"planet\" dan \"plant\"", en: "The length for \"planet\" and \"plant\"" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "6", en: "6" },
        ],
      },
      {
        prompt: {
          id: "dp[i][j] saat karakter terakhir keduanya berbeda",
          en: "dp[i][j] when the two last characters differ",
        },
        options: [
          { id: "max(dp[i-1][j], dp[i][j-1])", en: "max(dp[i-1][j], dp[i][j-1])" },
          { id: "dp[i - 1][j - 1] + 1", en: "dp[i - 1][j - 1] + 1" },
          { id: "0", en: "0" },
        ],
      },
    ],
    explanation: {
      id: "Subsequence terpanjangnya \"plant\": p, l, a, n, lalu t, dengan e di \"planet\" dilompati. Panjangnya 5. Jika karakter terakhir berbeda, salah satunya tidak dipakai, jadi ambil yang terbaik dari dua pilihan itu. Nilai 0 hanya berlaku untuk substring yang harus bersambung.",
      en: "The longest subsequence is \"plant\": p, l, a, n, then t, skipping the e of \"planet\". Its length is 5. When the last characters differ, one of them is unused, so take the better of those two options. A value of 0 applies only to substrings, which must be contiguous.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-fewest-coins",
    prompt: {
      id: "fewestCoins(coins, amount) harus mengembalikan jumlah koin paling sedikit yang totalnya tepat amount, atau -1 jika tidak bisa. Setiap jenis koin boleh dipakai berkali-kali. Ada paling banyak 10 jenis koin dengan nilai dari 1 sampai 1000, coins boleh kosong, dan 0 ≤ amount ≤ 300. Package `math` dan `slices` bisa dipakai tanpa import. Waktunya harus O(amount x jumlah jenis koin).",
      en: "fewestCoins(coins, amount) must return the smallest number of coins that add up to exactly amount, or -1 when impossible. Each coin value may be used many times. There are at most 10 coin values from 1 to 1000, coins may be empty, and 0 ≤ amount ≤ 300. The `math` and `slices` packages work without an import. It must run in O(amount x number of coin values).",
    },
    starter: `func fewestCoins(coins []int, amount int) int {
	sorted := slices.Clone(coins)
	slices.Sort(sorted)
	left := amount
	used := 0
	for i := len(sorted) - 1; i >= 0; i-- {
		used += left / sorted[i]
		left %= sorted[i]
	}
	if left != 0 {
		return -1
	}
	return used
}`,
    solution: `func fewestCoins(coins []int, amount int) int {
	dp := make([]int, amount+1)
	for total := 1; total <= amount; total++ {
		dp[total] = math.MaxInt
		for _, coin := range coins {
			if coin <= total && dp[total-coin] != math.MaxInt {
				dp[total] = min(dp[total], dp[total-coin]+1)
			}
		}
	}
	if dp[amount] == math.MaxInt {
		return -1
	}
	return dp[amount]
}`,
    explanation: {
      id: "Cara greedy, yaitu mengambil koin terbesar lebih dulu, bisa salah, misalnya 6 dari 4, 3, 1. `dp[total]` mencoba setiap koin sebagai koin terakhir dan mengambil yang paling hemat. Total yang mustahil bernilai `math.MaxInt`. Lewati nilai itu sebelum menambah 1, karena menambah 1 ke variabel berisi `math.MaxInt` berputar menjadi angka negatif.",
      en: "Greedily taking the largest coin first can be wrong, for example 6 from 4, 3, 1. `dp[total]` tries every coin as the last one and keeps the cheapest. An impossible total holds `math.MaxInt`. Skip that value before adding 1, because adding 1 to a variable that holds `math.MaxInt` wraps to a negative number.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestCoins([]int{1, 3, 4}, 6)", expected: "2" },
        { call: "fewestCoins([]int{5}, 3)", expected: "-1" },
        { call: "fewestCoins([]int{2}, 0)", expected: "0", hidden: true },
        { call: "fewestCoins([]int{}, 4)", expected: "-1", hidden: true },
        { call: "fewestCoins([]int{7, 10, 1}, 14)", expected: "2", hidden: true },
        { call: "fewestCoins([]int{2, 5, 9}, 300)", expected: "35", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-knapsack-cost",
    prompt: {
      id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada n barang, dan tiap barang memeriksa 3n kapasitas. Totalnya 3n^2. Biaya knapsack bergantung pada jumlah barang kali kapasitas, dan di sini kapasitas ikut tumbuh bersama n.",
      en: "There are n items and each one checks 3n capacities. The total is 3n^2. Knapsack cost is items times capacity, and here the capacity grows with n.",
    },
    task: {
      type: "complexity",
      code: `func work(n int) {
	best := make([]int, 3*n+1)
	for item := 0; item < n; item++ {
		for c := 3 * n; c >= 1; c-- {
			fmt.Println(item, c)
			best[c] = max(best[c], best[c-1]+1)
		}
	}
}`,
      call: "work(n)",
      n: 7,
      formula: "3n^2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-increasing",
    version: 2,
    prompt: {
      id: "longestRise(xs) harus mengembalikan panjang subsequence terpanjang yang naik tegas (setiap nilai lebih besar dari sebelumnya). Elemennya tidak perlu bersebelahan. xs boleh kosong dan paling panjang 200. Waktunya harus O(n²) atau lebih baik.",
      en: "longestRise(xs) must return the length of the longest strictly increasing subsequence (each value larger than the one before). The elements need not be adjacent. xs may be empty and has at most 200 elements. It must run in O(n²) or better.",
    },
    starter: `func longestRise(xs []int) int {
	best := 0
	run := 0
	for i := range xs {
		if i > 0 && xs[i] > xs[i-1] {
			run++
		} else {
			run = 1
		}
		best = max(best, run)
	}
	return best
}`,
    solution: `func longestRise(xs []int) int {
	dp := make([]int, len(xs))
	best := 0
	for i := range xs {
		dp[i] = 1
		for j := range i {
			if xs[j] < xs[i] {
				dp[i] = max(dp[i], dp[j]+1)
			}
		}
		best = max(best, dp[i])
	}
	return best
}`,
    explanation: {
      id: "`dp[i]` adalah panjang terbaik yang berakhir di `xs[i]`. Ia melanjutkan yang terbaik dari semua elemen sebelumnya yang lebih kecil. Kode awal hanya menghitung deretan yang bersebelahan. `best` yang mulai dari 0 menangani slice kosong.",
      en: "`dp[i]` is the best length ending at `xs[i]`. It extends the best one among all smaller earlier elements. The starting code only counts adjacent runs. A `best` that starts at 0 handles an empty slice.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestRise([]int{3, 1, 4, 2, 5})", expected: "3" },
        { call: "longestRise([]int{5, 4, 3})", expected: "1" },
        { call: "longestRise([]int{})", expected: "0", hidden: true },
        { call: "longestRise([]int{2, 2, 2})", expected: "1", hidden: true },
        { call: "longestRise([]int{-5, -1, -3, 0})", expected: "3", hidden: true },
        { call: "longestRise([]int{10, 1, 2, 3})", expected: "3", hidden: true },
        { call: "longestRise(func() []int { xs := make([]int, 40); for i := range xs { xs[i] = i }; return xs }())", expected: "40", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-zero-start",
    prompt: {
      id: "Program ini seharusnya mencetak jumlah koin paling sedikit untuk membentuk 17 dari koin 3 dan 7. Tiap koin boleh dipakai berkali-kali.",
      en: "This program should print the fewest coins that make 17 from coins of 3 and 7. Each coin may be used many times.",
    },
    code: `package main

import "fmt"

func main() {
	coins := []int{3, 7}
	amount := 17
	dp := make([]int, amount+1)
	for total := 1; total <= amount; total++ {
		for _, coin := range coins {
			if coin <= total {
				dp[total] = min(dp[total], dp[total-coin]+1)
			}
		}
	}
	fmt.Println(dp[amount])
}`,
    choices: [
      {
        prompt: { id: "Apa yang dicetak?", en: "What does it print?" },
        options: [
          { id: "0", en: "0" },
          { id: "1", en: "1" },
          { id: "3", en: "3" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang benar", en: "The right fix" },
        options: [
          { id: "jalankan total dari amount turun ke 1", en: "run total from amount down to 1" },
          { id: "isi sel 1 sampai amount dengan amount + 1", en: "fill cells 1 to amount with amount + 1" },
          { id: "isi dp[0] dengan 1", en: "set dp[0] to 1" },
        ],
      },
    ],
    explanation: {
      id: "Semua sel mulai dari 0, dan 0 selalu lebih kecil daripada \`dp[total - coin] + 1\`, jadi tidak ada sel yang berubah. Untuk minimum, sel yang belum punya jawaban harus mulai dari nilai besar. \`amount + 1\` cukup besar, karena jawaban yang sah paling banyak memakai amount koin. Setelah diperbaiki hasilnya 3 (7 + 7 + 3).",
      en: "Every cell starts at 0, and 0 is always smaller than \`dp[total - coin] + 1\`, so no cell ever changes. For a minimum, a cell without an answer must start at a large value. \`amount + 1\` is large enough, because a real answer uses at most amount coins. After the fix the result is 3 (7 + 7 + 3).",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-exact-fill",
    prompt: predict,
    ...varying(
      [5, 8],
      (int) => {
        const a = int(2, 9);
        return [a, a + int(1, 9)];
      },
      ([a, b]) => ({
        explanation: {
          id: `\`atMost[c]\` boleh menyisakan ruang kosong, sedangkan \`exact[c]\` hanya untuk berat yang pas c. Tanda -1 berarti mustahil dan tidak boleh disambung. Dengan berat 3 dan 5, hanya 0, 3, 5, dan 8 yang bisa pas. Maka \`exact[9]\` tetap -1 walaupun \`atMost[9]\` bernilai ${a + b}.`,
          en: `\`atMost[c]\` may leave empty space, while \`exact[c]\` is only for a weight of exactly c. The mark -1 means impossible and must not be extended. With weights 3 and 5, only 0, 3, 5 and 8 can be filled exactly. So \`exact[9]\` stays -1 even though \`atMost[9]\` is ${a + b}.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	items := [][]int{{3, ${a}}, {5, ${b}}}
	atMost := make([]int, 10)
	exact := []int{0, -1, -1, -1, -1, -1, -1, -1, -1, -1}
	for _, item := range items {
		w, v := item[0], item[1]
		for c := 9; c >= w; c-- {
			atMost[c] = max(atMost[c], atMost[c-w]+v)
			if exact[c-w] >= 0 {
				exact[c] = max(exact[c], exact[c-w]+v)
			}
		}
	}
	fmt.Println(atMost)
	fmt.Println(exact)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-dynamic-programming-3-orders",
    prompt: predict,
    ...varying(
      [2, 5, 7],
      (int) => {
        const x = int(2, 3);
        return [x, int(x + 1, 5), int(5, 9)];
      },
      ([x, y, total]) => {
        const combos = [1];
        for (let t = 1; t <= total; t++) combos[t] = 0;
        const orders = [...combos];
        for (const coin of [1, x, y]) for (let t = coin; t <= total; t++) combos[t] += combos[t - coin];
        for (let t = 1; t <= total; t++) for (const coin of [1, x, y]) if (coin <= t) orders[t] += orders[t - coin];
        return {
          explanation: {
            id: `Jika koin ada di loop luar, semua pemakaian satu koin selesai sebelum koin berikutnya, sehingga tiap campuran dihitung sekali: ${combos[total]}. Jika total ada di loop luar, setiap koin boleh jadi koin terakhir, sehingga 1 lalu ${x} dan ${x} lalu 1 dihitung terpisah: ${orders[total]}.`,
            en: `With the coins in the outer loop, one coin is finished before the next one starts, so each mix is counted once: ${combos[total]}. With the total in the outer loop, any coin may be the last one, so 1 then ${x} and ${x} then 1 are counted separately: ${orders[total]}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	coins := []int{1, ${x}, ${y}}
	first := make([]int, ${total + 1})
	second := make([]int, ${total + 1})
	first[0], second[0] = 1, 1
	for _, coin := range coins {
		for t := coin; t <= ${total}; t++ {
			first[t] += first[t-coin]
		}
	}
	for t := 1; t <= ${total}; t++ {
		for _, coin := range coins {
			if coin <= t {
				second[t] += second[t-coin]
			}
		}
	}
	fmt.Println(first[${total}])
	fmt.Println(second[${total}])
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "go-dynamic-programming-3-common-trace",
    prompt: {
      id: "dp[i][j] adalah panjang common subsequence terpanjang dari i karakter pertama a dan j karakter pertama b. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis tabel seperti [[0 0] [0 1]].",
      en: "dp[i][j] is the length of the longest common subsequence of the first i characters of a and the first j of b. Fill in the variables right after the given line has run. Write tables like [[0 0] [0 1]].",
    },
    explanation: {
      id: "Saat karakternya sama, sel mengambil diagonal kiri atas lalu tambah 1. Saat berbeda, sel menyalin yang lebih besar dari atas atau kiri. Baris tabel akhirnya 0 0 0 0, lalu 0 0 0 1, lalu 0 1 1 1, lalu 0 1 2 2.",
      en: "When the characters match, a cell takes the upper left diagonal plus 1. When they differ, it copies the larger of above and left. The final rows are 0 0 0 0, then 0 0 0 1, then 0 1 1 1, then 0 1 2 2.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	a, b := "cab", "abc"
	dp := [][]int{{0, 0, 0, 0}, {0, 0, 0, 0}, {0, 0, 0, 0}, {0, 0, 0, 0}}
	for i := 1; i <= 3; i++ {
		for j := 1; j <= 3; j++ {
			best := max(dp[i-1][j], dp[i][j-1])
			if a[i-1] == b[j-1] {
				best = dp[i-1][j-1] + 1
			}
			dp[i][j] = best
		}
	}
	fmt.Println(dp[3][3])
}`,
      checkpoints: [
        { line: 14, visit: 3, variables: ["i", "j", "dp"] },
        { line: 14, visit: 4, variables: ["i", "j", "dp"] },
        { line: 14, visit: 8, variables: ["i", "j", "dp"] },
      ],
    },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-which-items",
    prompt: predict,
    ...varying(
      [6, 7, 9],
      (int) => {
        const a = int(3, 6);
        const b = a + int(1, 3);
        return [a, b, b + int(1, a - 1)];
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Baris \`rows[i]\` berisi nilai terbaik memakai i barang pertama. Jika \`rows[i][left]\` berbeda dari baris di atasnya, barang i - 1 pasti diambil, lalu \`left\` berkurang sebesar beratnya. Di sini barang 0 dan 1 bernilai ${a + b}, lebih besar daripada barang 2 yang bernilai ${c}, jadi barang 2 dilewati walaupun nilainya paling besar sendirian.`,
          en: `Row \`rows[i]\` holds the best values using the first i items. If \`rows[i][left]\` differs from the row above, item i - 1 must have been taken, and \`left\` shrinks by its weight. Here items 0 and 1 are worth ${a + b}, more than the ${c} of item 2, so item 2 is skipped although it has the largest value on its own.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

func main() {
	weights := []int{2, 5, 6}
	values := []int{${a}, ${b}, ${c}}
	rows := [][]int{make([]int, 8)}
	for i := 0; i < 3; i++ {
		row := make([]int, 8)
		copy(row, rows[i])
		for cap := weights[i]; cap <= 7; cap++ {
			row[cap] = max(row[cap], rows[i][cap-weights[i]]+values[i])
		}
		rows = append(rows, row)
	}
	left := 7
	for i := 3; i >= 1; i-- {
		if rows[i][left] != rows[i-1][left] {
			fmt.Println(i - 1)
			left -= weights[i-1]
		}
	}
	fmt.Println(rows[3][7])
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-dynamic-programming-3-two-limits",
    prompt: {
      id: "Knapsack biasa (tiap barang sekali) mendapat aturan baru: setiap barang punya berat dan volume, dan tas punya batas berat W serta batas volume V. Ada n barang.",
      en: "A normal knapsack (each item once) gets a new rule: every item has a weight and a volume, and the bag has a weight limit W and a volume limit V. There are n items.",
    },
    choices: [
      {
        prompt: { id: "State yang cukup (setelah memproses beberapa barang)", en: "A state that is enough (after some items are processed)" },
        options: [
          { id: "best[w] saja, karena berat paling penting", en: "best[w] only, because weight matters most" },
          { id: "best[w + v]: jumlah berat dan volume", en: "best[w + v]: weight and volume added together" },
          { id: "best[w][v]: batas berat dan batas volume", en: "best[w][v]: weight limit and volume limit" },
        ],
      },
      {
        prompt: { id: "Waktu untuk mengisi tabel itu", en: "Time to fill that table" },
        options: [
          { id: "O(n × W × V)", en: "O(n × W × V)" },
          { id: "O(n × (W + V))", en: "O(n × (W + V))" },
          { id: "O(W × V)", en: "O(W × V)" },
        ],
      },
    ],
    explanation: {
      id: "Sisa ruang ditentukan oleh dua angka yang tidak bisa saling menggantikan. Sisa berat 5 dan volume 1 berbeda dari sisa berat 1 dan volume 5, padahal jumlahnya sama. Tiap barang memperbarui sekitar W × V sel, sehingga totalnya O(n × W × V).",
      en: "The room left is set by two numbers that cannot replace each other. Weight 5 and volume 1 left is not the same as weight 1 and volume 5 left, although the sums are equal. Each item updates about W × V cells, so the total is O(n × W × V).",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-count-picks",
    prompt: {
      id: "ways[j] adalah banyaknya cara memilih j huruf pertama target, sesuai urutan, dari huruf word yang sudah dibaca. word[i] adalah byte di indeks i, satu huruf untuk teks ASCII. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 0 0].",
      en: "ways[j] is the number of ways to pick the first j letters of target, in order, from the letters of word read so far. word[i] is the byte at index i, one letter for ASCII text. Fill in the variables right after the given line has run. Write slices like [1 0 0].",
    },
    explanation: {
      id: "Saat huruf cocok, cara yang memakainya ditambahkan ke cara yang melewatinya: `ways[j] += ways[j-1]`. Loop `j` turun agar satu huruf tidak dipakai dua kali. Setelah tiga huruf e, `ways` menjadi [1 3 3]: ada 3 pasangan.",
      en: "When a letter matches, the ways that use it are added to the ways that skip it: `ways[j] += ways[j-1]`. The loop over `j` goes down so one letter is not used twice. After three letters e, `ways` is [1 3 3]: there are 3 pairs.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	word, target := "eerie", "ee"
	ways := []int{1, 0, 0}
	for i := 0; i < len(word); i++ {
		for j := 2; j >= 1; j-- {
			if word[i] == target[j-1] {
				ways[j] += ways[j-1]
			}
		}
	}
	fmt.Println(ways)
}`,
      checkpoints: [
        { line: 11, visit: 4, variables: ["i", "j", "ways"] },
        { line: 11, visit: 5, variables: ["i", "j", "ways"] },
        { line: 11, visit: 6, variables: ["i", "j", "ways"] },
      ],
    },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-equal-split",
    prompt: {
      id: "canSplit(nums) harus mengembalikan true jika semua angka bisa dibagi ke dua kelompok dengan total yang sama, setiap angka masuk tepat satu kelompok. Slice kosong hasilnya true. Ada paling banyak 50 angka bulat dari 1 sampai 50. Waktunya harus O(banyak angka × total).",
      en: "canSplit(nums) must return true when all numbers can be divided into two groups with the same total, each number going into exactly one group. An empty slice gives true. There are at most 50 whole numbers from 1 to 50. It must run in O(count of numbers × total).",
    },
    starter: `func canSplit(nums []int) bool {
	return false
}`,
    solution: `func canSplit(nums []int) bool {
	total := 0
	for _, x := range nums {
		total += x
	}
	if total%2 != 0 {
		return false
	}
	half := total / 2
	can := make([]bool, half+1)
	can[0] = true
	for _, x := range nums {
		for s := half; s >= x; s-- {
			if can[s-x] {
				can[s] = true
			}
		}
	}
	return can[half]
}`,
    explanation: {
      id: "Total harus genap, lalu cukup cari satu kelompok bertotal setengahnya. `can[s]` berarti total s bisa dibuat, dan `s` berjalan turun agar tiap angka dipakai sekali. Membagi angka dari yang terbesar ke kelompok yang lebih ringan bisa gagal.",
      en: "The total must be even, and then one group with half of it is enough. `can[s]` means the total s can be made, and `s` goes downward so each number is used once. Handing out numbers from the largest to the lighter group can fail.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canSplit([]int{1, 5, 11, 5})", expected: "true" },
        { call: "canSplit([]int{3, 3, 2, 2, 2})", expected: "true" },
        { call: "canSplit([]int{1, 2, 5})", expected: "false" },
        { call: "canSplit([]int{})", expected: "true", hidden: true },
        { call: "canSplit([]int{7})", expected: "false", hidden: true },
        { call: "canSplit([]int{5, 4, 4, 3, 2, 2})", expected: "true", hidden: true },
        { call: "canSplit(func() []int { xs := make([]int, 41); for i := range xs { xs[i] = 2 }; return xs }())", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-dynamic-programming-3-rod",
    prompt: {
      id: "Sebatang logam sepanjang length dipotong menjadi potongan bulat. prices[i] adalah harga potongan sepanjang i + 1, dan satu panjang boleh dijual berkali-kali. bestPrice(prices, length) harus mengembalikan total harga terbesar. prices punya 1 sampai 10 harga dari 0 sampai 1000, dan 0 ≤ length ≤ 60. Untuk length 0 hasilnya 0. Waktunya harus O(length × banyak harga). Kode awal salah untuk sebagian input. Perbaiki.",
      en: "A metal rod of the given length is cut into whole pieces. prices[i] is the price of a piece of length i + 1, and one length may be sold many times. bestPrice(prices, length) must return the largest total price. prices has 1 to 10 prices from 0 to 1000, and 0 ≤ length ≤ 60. For length 0 the result is 0. It must run in O(length × number of prices). The starting code is wrong for some inputs. Fix it.",
    },
    starter: `func bestPrice(prices []int, length int) int {
	left := length
	total := 0
	for left > 0 {
		pick := 1
		for size := 2; size <= len(prices) && size <= left; size++ {
			if prices[size-1]*pick > prices[pick-1]*size {
				pick = size
			}
		}
		total += prices[pick-1]
		left -= pick
	}
	return total
}`,
    solution: `func bestPrice(prices []int, length int) int {
	best := make([]int, length+1)
	for n := 1; n <= length; n++ {
		for size := 1; size <= len(prices) && size <= n; size++ {
			best[n] = max(best[n], best[n-size]+prices[size-1])
		}
	}
	return best[length]
}`,
    explanation: {
      id: "Kode awal greedy: ia selalu memotong ukuran dengan harga per panjang tertinggi, lalu sisanya bisa bernilai rendah. `best[n]` mencoba setiap ukuran sebagai potongan terakhir dan menambahkan `best[n-size]`. Karena ukuran boleh berulang, tiap panjang boleh memakai semua ukuran.",
      en: "The starting code is greedy: it always cuts the size with the highest price per length, and the rest may then be worth little. `best[n]` tries every size as the last piece and adds `best[n-size]`. Sizes may repeat, so every length may use all of them.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestPrice([]int{1, 5, 8, 9}, 4)", expected: "10" },
        { call: "bestPrice([]int{2, 5}, 4)", expected: "10" },
        { call: "bestPrice([]int{1}, 0)", expected: "0", hidden: true },
        { call: "bestPrice([]int{4}, 3)", expected: "12", hidden: true },
        { call: "bestPrice([]int{1, 10, 16}, 4)", expected: "20", hidden: true },
        { call: "bestPrice([]int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, 60)", expected: "60", hidden: true },
      ],
    },
  },
];

export const dynamicProgramming3: LevelContent = {
  lesson: {
    level: "dynamic-programming-3",
    sections: [
      {
        title: { id: "Ambil atau lewati", en: "Take it or leave it" },
        body: {
          id: "Kamu mengemas tas dengan batas berat. Untuk setiap barang ada dua pilihan: bawa, lalu kapasitas berkurang, atau tinggalkan, lalu kapasitas tetap.\n\nMencoba semua kombinasi butuh sekitar 2^n langkah. Dynamic programming menyimpan hasil terbaik untuk setiap kapasitas, sehingga kombinasi yang berujung pada keadaan sama tidak dihitung ulang.\n\nPola ambil atau lewati muncul juga pada dua teks: pakai karakter ini, atau lewati.\n\nGreedy sering menggoda di sini, misalnya selalu mengambil barang dengan nilai per berat tertinggi. Cara itu bisa menyisakan ruang kosong yang terbuang. Dynamic programming membandingkan kedua pilihan untuk setiap keadaan, sehingga tidak perlu menebak di awal.\n\nJawaban setiap keadaan adalah yang terbaik dari pilihan-pilihannya.",
          en: "You pack a bag with a weight limit. Each item has two options: carry it, and the capacity shrinks, or leave it, and the capacity stays.\n\nTrying every combination takes about 2^n steps. Dynamic programming stores the best result for each capacity, so combinations that lead to the same situation are not computed again.\n\nThe take-or-skip pattern also appears with two texts: use this character, or skip it.\n\nGreedy is tempting here, for example always taking the item with the highest value per weight. That can leave wasted empty space. Dynamic programming compares both options for every situation, so there is no need to guess early.\n\nThe answer for each situation is the best of its options.",
        },
      },
      {
        title: { id: "Knapsack dengan satu slice", en: "Knapsack with one slice" },
        body: {
          id: "State: `best[c]` adalah nilai terbesar dengan kapasitas c, memakai barang yang sudah diproses.\n\nTransition untuk satu barang: bandingkan `best[c]` (lewati) dengan `best[c - weight] + value` (ambil).\n\nArah loop sangat penting. Jika setiap barang hanya boleh sekali, jalankan c dari besar ke kecil, agar nilai yang dibaca belum memakai barang ini. Jika barang boleh berulang, jalankan dari kecil ke besar.\n\nProgram di bawah punya barang (berat 2, nilai 5) dan (berat 3, nilai 8). Setelah barang pertama, tabelnya 0 0 5 5 5 5. Barang kedua mengubahnya menjadi 0 0 5 8 8 13.",
          en: "State: `best[c]` is the largest value with capacity c, using the items processed so far.\n\nTransition for one item: compare `best[c]` (skip) with `best[c - weight] + value` (take).\n\nThe loop direction matters a lot. If each item may be used once, run c from high to low, so the value you read does not use this item yet. If items may repeat, run from low to high.\n\nThe program below has items (weight 2, value 5) and (weight 3, value 8). After the first item the table is 0 0 5 5 5 5. The second turns it into 0 0 5 8 8 13.",
        },
        code: `package main

import "fmt"

func main() {
	items := [][]int{{2, 5}, {3, 8}}
	best := make([]int, 6)
	for _, item := range items {
		weight, value := item[0], item[1]
		for c := 5; c >= weight; c-- {
			best[c] = max(best[c], best[c-weight]+value)
		}
		fmt.Println(best)
	}
}`,
      },
      {
        title: { id: "Subsequence pada dua teks", en: "Subsequences of two texts" },
        body: {
          id: "Subsequence mengambil karakter sesuai urutan, boleh melompat. Substring harus bersambung.\n\nUntuk common subsequence terpanjang, `dp[i][j]` melihat i karakter pertama teks A dan j karakter pertama teks B. Jika karakter terakhirnya sama, yaitu `a[i-1] == b[j-1]` untuk teks ASCII, hasilnya `dp[i - 1][j - 1] + 1`. Jika berbeda, ambil yang lebih besar dari `dp[i - 1][j]` dan `dp[i][j - 1]`.\n\nBaris 0 dan kolom 0 bernilai 0, karena teks kosong tidak punya kesamaan. Sel dari `make` sudah berisi 0. Buat satu `make` untuk setiap baris.",
          en: "A subsequence takes characters in order and may skip. A substring must be contiguous.\n\nFor the longest common subsequence, `dp[i][j]` looks at the first i characters of text A and the first j of text B. If their last characters match, that is `a[i-1] == b[j-1]` for ASCII text, the result is `dp[i - 1][j - 1] + 1`. If not, take the larger of `dp[i - 1][j]` and `dp[i][j - 1]`.\n\nRow 0 and column 0 are 0, because an empty text shares nothing. Cells made by `make` already hold 0. Use one `make` for each row.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tulis dulu pilihan di satu langkah, lalu state yang cukup untuk membedakan keadaan.\n\nCek apakah sesuatu boleh dipakai ulang, karena itu menentukan arah loop. Untuk mencari minimum, tandai state yang mustahil dengan `math.MaxInt`, bukan 0, dan jangan tambahkan apa pun ke nilai itu.\n\nBiaya knapsack adalah jumlah barang kali kapasitas. Kapasitas yang sangat besar membuat tabelnya mahal walaupun barangnya sedikit.",
          en: "First write down the choices in one step, then a state that is enough to tell situations apart.\n\nCheck whether something may be reused, because that decides the loop direction. When looking for a minimum, mark impossible states with `math.MaxInt`, not 0, and never add anything to that value.\n\nKnapsack cost is the number of items times the capacity. A very large capacity makes the table expensive even with few items.",
        },
      },
    ],
  },
  questions,
};

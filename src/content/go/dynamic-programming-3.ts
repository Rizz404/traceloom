import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "dynamic-programming-3" };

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
        { call: "longestRise(func() []int { xs := make([]int, 40); for i := range xs { xs[i] = i }; return xs }())", expected: "40", hidden: true },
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

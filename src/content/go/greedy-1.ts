import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "greedy-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

const questions: Question[] = [
  {
    ...base,
    id: "go-greedy-1-coins",
    prompt: predict,
    explanation: {
      id: "Greedy mengambil koin terbesar sebanyak mungkin, lalu pindah ke koin berikutnya. 94 = 3x25 + 1x10 + 1x5 + 4x1. `rest / coin` adalah pembagian integer, jadi sisanya dibuang. Ingat bahwa `rest` berkurang setelah setiap jenis koin.",
      en: "Greedy takes as many of the largest coin as it can, then moves to the next coin. 94 = 3x25 + 1x10 + 1x5 + 4x1. `rest / coin` is integer division, so the remainder is dropped. Remember that `rest` goes down after each coin type.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	rest := 94
	for _, coin := range []int{25, 10, 5, 1} {
		count := rest / coin
		fmt.Println(coin, "x", count)
		rest -= count * coin
	}
}`,
    },
  },
  {
    ...base,
    id: "go-greedy-1-counterexample",
    prompt: {
      id: "Koin yang tersedia bernilai 7, 5, dan 1, masing-masing tanpa batas. Untuk jumlah 10, greedy selalu mengambil koin terbesar yang masih muat. Berapa koin yang dipakai greedy, dan berapa koin paling sedikit yang mungkin?",
      en: "The coins are worth 7, 5 and 1, each without limit. For the amount 10, greedy always takes the largest coin that still fits. How many coins does greedy use, and what is the fewest possible?",
    },
    choices: [
      {
        prompt: { id: "Greedy dan paling sedikit", en: "Greedy and fewest" },
        options: [
          { id: "Greedy 2, paling sedikit 2", en: "Greedy 2, fewest 2" },
          { id: "Greedy 4, paling sedikit 4", en: "Greedy 4, fewest 4" },
          { id: "Greedy 4, paling sedikit 2", en: "Greedy 4, fewest 2" },
          { id: "Greedy 10, paling sedikit 2", en: "Greedy 10, fewest 2" },
        ],
      },
    ],
    explanation: {
      id: "Greedy mengambil 7, lalu 1 sebanyak tiga kali, jadi 4 koin. Padahal 5 + 5 hanya 2 koin. Pilihan yang terbaik saat ini tidak selalu menghasilkan jawaban terbaik secara keseluruhan.",
      en: "Greedy takes 7, then 1 three times, so 4 coins. But 5 + 5 is only 2 coins. The best choice right now does not always lead to the best answer overall.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "go-greedy-1-cheapest",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setelah `sort.Ints`, harga menjadi 3, 4, 7, 9. Tiga barang pertama menghabiskan 14, menyisakan 2. Barang berharga 9 tidak muat, dan `break` menghentikan loop.",
      en: "After `sort.Ints`, the prices are 3, 4, 7, 9. The first three items cost 14 and leave 2. The item priced 9 does not fit, and `break` ends the loop.",
    },
    task: {
      type: "trace",
      code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	prices := []int{7, 3, 9, 4}
	sort.Ints(prices)
	money := 16
	bought := 0
	for _, price := range prices {
		if price > money {
			break
		}
		money -= price
		bought++
	}
	fmt.Println(bought)
}`,
      checkpoints: [
        { line: 18, visit: 1, variables: ["price", "money", "bought"] },
        { line: 18, visit: 3, variables: ["price", "money", "bought"] },
      ],
    },
  },
  {
    ...base,
    id: "go-greedy-1-ratio-fails",
    prompt: predict,
    explanation: {
      id: "Barang A punya nilai per berat tertinggi, jadi diambil dulu. Sisa kapasitas 5 tidak cukup untuk B atau C. Total 56, padahal B + C bernilai 70, sehingga greedy gagal saat barang harus diambil utuh. Konversi `float64(...)` dibutuhkan agar pembagian tidak membuang pecahan.",
      en: "Item A has the highest value per weight, so it is taken first. The remaining capacity 5 is too small for B or C. The total is 56, while B + C are worth 70, so greedy fails when items must be taken whole. The `float64(...)` conversion is needed so the division keeps the fraction.",
    },
    task: {
      type: "output",
      code: `package main

import (
	"fmt"
	"sort"
)

type Item struct {
	name   string
	weight int
	value  int
}

func ratio(item Item) float64 {
	return float64(item.value) / float64(item.weight)
}

func main() {
	items := []Item{{"B", 7, 35}, {"A", 9, 56}, {"C", 7, 35}}
	sort.Slice(items, func(i, j int) bool {
		return ratio(items[i]) > ratio(items[j])
	})
	room := 14
	total := 0
	for _, item := range items {
		if item.weight > room {
			continue
		}
		fmt.Println(item.name)
		room -= item.weight
		total += item.value
	}
	fmt.Println(total, room)
}`,
    },
  },
  {
    ...base,
    id: "go-greedy-1-coin-cost",
    prompt: {
      id: "work(n) membayar jumlah n dengan koin 6 dan 1, koin terbesar dulu. Hitung hanya pemanggilan fmt.Println(), yaitu satu per koin. Berapa jumlahnya untuk n = 17, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) pays the amount n with coins 6 and 1, largest coin first. Count only the fmt.Println() calls, one per coin. How many are there for n = 17, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada floor(n / 6) koin 6 dan n - 6 x floor(n / 6) koin 1. Jumlahnya n - 5 x floor(n / 6). Nilainya naik turun, tetapi secara keseluruhan tumbuh linear, kira-kira n / 6.",
      en: "There are floor(n / 6) coins of 6 and n - 6 x floor(n / 6) coins of 1. The total is n - 5 x floor(n / 6). The value goes up and down, but overall it grows linearly, about n / 6.",
    },
    task: {
      type: "complexity",
      code: `func work(n int) {
	rest := n
	for _, coin := range []int{6, 1} {
		for rest >= coin {
			fmt.Println("coin", coin)
			rest -= coin
		}
	}
}`,
      call: "work(n)",
      n: 17,
      formula: "n-5*floor(n/6)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "go-greedy-1-fill-bag",
    version: 2,
    prompt: {
      id: "Sebuah tas memuat capacity kg. Setiap elemen goods adalah {hargaPerKg, kg}. Ada paling banyak 100 barang, dan semua angka, termasuk capacity, bulat dari 0 sampai 1000. Package `sort` dan `slices` bisa dipakai tanpa import. Kamu boleh mengambil sebagian dari sebuah barang, dalam kg bulat. Tulis bestValue(goods, capacity) yang mengembalikan nilai total terbesar yang bisa dibawa. Tas boleh tidak penuh.",
      en: "A bag holds capacity kg. Every element of goods is {pricePerKg, kg}. There are at most 100 items, and all numbers, including capacity, are whole numbers from 0 to 1000. The `sort` and `slices` packages work without an import. You may take part of an item, in whole kg. Write bestValue(goods, capacity), which returns the largest total value you can carry. The bag does not have to be full.",
    },
    starter: `func bestValue(goods [][]int, capacity int) int {
	return 0
}`,
    solution: `func bestValue(goods [][]int, capacity int) int {
	sorted := slices.Clone(goods)
	sort.Slice(sorted, func(i, j int) bool {
		return sorted[i][0] > sorted[j][0]
	})
	room := capacity
	total := 0
	for _, item := range sorted {
		take := min(item[1], room)
		total += take * item[0]
		room -= take
	}
	return total
}`,
    explanation: {
      id: "Ambil harga per kg tertinggi lebih dulu. Karena barang boleh dipecah, menukar 1 kg murah dengan 1 kg mahal tidak pernah merugikan, jadi greedy di sini benar. `sort.Slice` mengubah slice yang diurutkan, jadi `slices.Clone` membuat salinan dulu agar urutan `goods` milik pemanggil tetap.",
      en: "Take the highest price per kg first. Because items can be split, swapping 1 kg of a cheap one for 1 kg of an expensive one never hurts, so greedy is correct here. `sort.Slice` changes the slice it sorts, so `slices.Clone` makes a copy first and the caller's `goods` keeps its order.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestValue([][]int{{2, 5}, {9, 3}, {4, 4}}, 6)", expected: "39" },
        { call: "bestValue([][]int{{3, 2}}, 10)", expected: "6" },
        { call: "bestValue([][]int{}, 5)", expected: "0", hidden: true },
        { call: "bestValue([][]int{{9, 4}}, 0)", expected: "0", hidden: true },
        { call: "bestValue([][]int{{5, 2}, {5, 2}, {1, 9}}, 5)", expected: "21", hidden: true },
        { call: "bestValue([][]int{{1, 1}, {10, 0}, {6, 8}}, 3)", expected: "18", hidden: true },
        { call: "bestValue([][]int{{2, 20}, {10, 1}}, 1)", expected: "10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-greedy-1-skip-and-continue",
    prompt: predict,
    ...varying(
      [24, 18, 7, 3, 1],
      (int) => [int(20, 24), int(15, 18), int(7, 9), int(2, 3), int(0, 1)],
      ([big, mid, small, tiny, extra]) => ({
        explanation: {
          id: `\`sort.Ints\` mengurutkan dari yang termurah, jadi loop berjalan mundur untuk memeriksa yang termahal dulu. ${big} muat, ${mid} tidak muat karena sisa uang hanya ${small + tiny + extra}, lalu \`continue\` melompatinya. Loop tidak berhenti, jadi ${small} dan ${tiny} masih dibeli.`,
          en: `\`sort.Ints\` orders from the cheapest, so the loop runs backwards to check the most expensive first. ${big} fits, ${mid} does not because only ${small + tiny + extra} is left, so \`continue\` skips it. The loop does not stop, so ${small} and ${tiny} are still bought.`,
        },
        task: {
          type: "output",
          code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	prices := []int{${big}, ${small}, ${mid}, ${tiny}}
	sort.Ints(prices)
	money := ${big + small + tiny + extra}
	for i := len(prices) - 1; i >= 0; i-- {
		if prices[i] > money {
			continue
		}
		money -= prices[i]
		fmt.Println(prices[i])
	}
	fmt.Println("left", money)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-greedy-1-largest-number",
    prompt: predict,
    ...varying(
      [5, 3, 2, 8],
      (int) => [int(5, 6), int(3, 4), int(1, 2), int(7, 9)],
      ([b, c, d, a]) => ({
        explanation: {
          id: `Setelah \`sort.Ints\` urutannya ${d}, ${c}, ${b}, ${a}, lalu loop membacanya dari belakang. Setiap putaran menggeser hasil satu tempat (dikali 10) lalu menambah digit. Digit terbesar ${a} menempati tempat ribuan, jadi hasil akhirnya ${a}${b}${c}${d}.`,
          en: `After \`sort.Ints\` the order is ${d}, ${c}, ${b}, ${a}, and the loop reads it from the end. Every round shifts the result one place (times 10) and adds a digit. The largest digit ${a} gets the thousands place, so the final result is ${a}${b}${c}${d}.`,
        },
        task: {
          type: "output",
          code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	digits := []int{${b}, ${c}, ${d}, ${a}}
	sort.Ints(digits)
	best := 0
	for i := len(digits) - 1; i >= 0; i-- {
		best = best*10 + digits[i]
		fmt.Println(best)
	}
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-greedy-1-limited-coins",
    prompt: predict,
    ...varying(
      [1, 3, 3, 1],
      (int) => [int(1, 3), int(2, 3), int(2, 3), int(1, 4)],
      ([x, y, z, extra]) => {
        const amount = 20 * x + 10 * y + 5 * z + extra;
        return {
          explanation: {
            id: `Jumlah koin 20 yang muat adalah ${Math.floor(amount / 20)}, tetapi stoknya hanya ${x}, jadi \`min\` memilih ${x}. Hal yang sama terjadi pada koin 10. Sisa ${extra} tidak bisa dibayar karena tidak ada koin yang lebih kecil dari 5.`,
            en: `${Math.floor(amount / 20)} coins of 20 would fit, but only ${x} are in stock, so \`min\` picks ${x}. The same happens with the 10. The remaining ${extra} cannot be paid because no coin is smaller than 5.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	coins := []int{20, 10, 5}
	stock := []int{${x}, ${y}, ${z}}
	rest := ${amount}
	for i, coin := range coins {
		used := min(rest/coin, stock[i])
		rest -= used * coin
		fmt.Println(coin, "x", used)
	}
	fmt.Println("left", rest)
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "go-greedy-1-flip-signs",
    prompt: {
      id: "Program ini harus membalik tanda tepat k kali agar jumlah elemen sebesar mungkin. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1, 2, 3].",
      en: "This program must flip a sign exactly k times so that the sum of the elements is as large as possible. Fill in the variables right after the given line has run. Write a slice like [1, 2, 3].",
    },
    ...varying(
      [2, 6, 11, 5],
      (int) => [int(1, 2), int(6, 9), int(10, 12), int(3, 5)],
      ([c, a, d, b]) => ({
        explanation: {
          id: `Dua angka paling negatif dibalik dulu karena tambahannya paling besar. Masih ada 1 balikan yang wajib dipakai. Setelah diurutkan lagi, angka terkecil adalah ${c}, jadi dialah yang dikorbankan menjadi -${c}.`,
          en: `The two most negative numbers are flipped first because they gain the most. One flip is still required. After sorting again the smallest number is ${c}, so that one is given up and becomes -${c}.`,
        },
        task: {
          type: "trace",
          code: `package main

import "slices"

func main() {
	nums := []int{-${a}, ${c}, -${b}, ${d}}
	slices.Sort(nums)
	k := 3
	for i := range nums {
		if k > 0 && nums[i] < 0 {
			nums[i] = -nums[i]
			k--
		}
	}
	slices.Sort(nums)
	if k%2 == 1 {
		nums[0] = -nums[0]
	}
}`,
          checkpoints: [
            { line: 12, visit: 2, variables: ["k", "nums"] },
            { line: 17, visit: 1, variables: ["k", "nums"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-greedy-1-cookies",
    prompt: {
      id: "Setiap anak mau satu kue yang ukurannya minimal sebesar angka di greed. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Every child wants one cookie at least as large as their number in greed. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Kue dicoba dari yang terkecil untuk anak yang permintaannya paling kecil. Kue 2 terlalu kecil. Kue 3 untuk anak yang minta 3 dan kue 6 untuk yang minta 6. Kue 8 terlalu kecil untuk yang minta 9, jadi anak itu mendapat kue 11. Dengan begitu kue besar tidak terbuang untuk anak yang mudah puas.",
      en: "Cookies are tried from the smallest for the child who asks the least. Cookie 2 is too small. Cookie 3 goes to the child who wants 3 and cookie 6 to the one who wants 6. Cookie 8 is too small for the one who wants 9, so that child gets cookie 11. This way large cookies are not wasted on children who are easy to please.",
    },
    task: {
      type: "trace",
      code: `package main

import (
	"fmt"
	"sort"
)

func main() {
	greed := []int{6, 9, 3}
	cookies := []int{8, 2, 11, 6, 3}
	sort.Ints(greed)
	sort.Ints(cookies)
	child := 0
	for _, size := range cookies {
		if child < len(greed) && size >= greed[child] {
			child++
		}
	}
	fmt.Println(child)
}`,
      checkpoints: [
        { line: 16, visit: 2, variables: ["size", "child"] },
        { line: 16, visit: 3, variables: ["size", "child"] },
      ],
    },
  },
  {
    ...base,
    id: "go-greedy-1-waiting-time",
    prompt: {
      id: "Satu mesin mengerjakan tiga tugas satu per satu, dengan durasi 10, 1, dan 5. Waktu tunggu sebuah tugas adalah lamanya sampai tugas itu mulai. Berapa total waktu tunggu jika dikerjakan sesuai urutan itu, dan berapa total paling kecil yang mungkin?",
      en: "One machine runs three tasks one by one, lasting 10, 1 and 5. The waiting time of a task is how long it takes until it starts. What is the total waiting time in that order, and what is the smallest total possible?",
    },
    choices: [
      {
        prompt: { id: "Sesuai urutan 10, 1, 5", en: "In the order 10, 1, 5" },
        options: [
          { id: "16", en: "16" },
          { id: "37", en: "37" },
          { id: "21", en: "21" },
        ],
      },
      {
        prompt: { id: "Total paling kecil", en: "Smallest total" },
        options: [
          { id: "16", en: "16" },
          { id: "7", en: "7" },
          { id: "23", en: "23" },
        ],
      },
    ],
    explanation: {
      id: "Urutan 10, 1, 5 memberi 0 + 10 + 11 = 21. Tugas terpendek dulu (1, 5, 10) memberi 0 + 1 + 6 = 7. Durasi tugas pertama ditunggu oleh semua tugas sesudahnya, jadi yang pendek harus di depan.",
      en: "The order 10, 1, 5 gives 0 + 10 + 11 = 21. Shortest first (1, 5, 10) gives 0 + 1 + 6 = 7. Every later task waits for the duration of the first one, so short tasks go first.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "go-greedy-1-which-key",
    prompt: {
      id: "Tas memuat 16 kg dan barang boleh diambil sebagian. X bernilai 80 (16 kg), Y bernilai 72 (8 kg), Z bernilai 56 (8 kg). Berapa nilai yang didapat oleh dua aturan greedy ini?",
      en: "A bag holds 16 kg and items may be taken in part. X is worth 80 (16 kg), Y is worth 72 (8 kg), Z is worth 56 (8 kg). What value do these two greedy rules get?",
    },
    choices: [
      {
        prompt: { id: "Nilai barang tertinggi dulu", en: "Highest item value first" },
        options: [
          { id: "80", en: "80" },
          { id: "128", en: "128" },
          { id: "152", en: "152" },
        ],
      },
      {
        prompt: { id: "Nilai per kg tertinggi dulu", en: "Highest value per kg first" },
        options: [
          { id: "208", en: "208" },
          { id: "80", en: "80" },
          { id: "128", en: "128" },
        ],
      },
    ],
    explanation: {
      id: "X bernilai paling besar, tetapi memenuhi tas dan hanya memberi 5 per kg. Aturan per kg mengambil Y (9 per kg) dan Z (7 per kg), jadi 128. Aturan greedy bergantung pada ukuran yang dipakai untuk mengurutkan.",
      en: "X is worth the most, but it fills the bag and gives only 5 per kg. The per kg rule takes Y (9 per kg) and Z (7 per kg), so 128. A greedy rule depends on the measure you sort by.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "go-greedy-1-boats",
    prompt: {
      id: "Setiap perahu memuat paling banyak 2 orang dengan total berat paling banyak limit. Ada paling banyak 100 orang, dan setiap berat di weights bulat dari 1 sampai limit, dengan limit paling besar 1000. Package `sort` dan `slices` bisa dipakai tanpa import. Tulis fewestBoats(weights, limit) yang mengembalikan banyaknya perahu paling sedikit untuk membawa semua orang. Slice kosong menghasilkan 0.",
      en: "Each boat carries at most 2 people with a total weight of at most limit. There are at most 100 people, and every weight in weights is a whole number from 1 to limit, with limit at most 1000. The `sort` and `slices` packages work without an import. Write fewestBoats(weights, limit), which returns the smallest number of boats that carries everyone. An empty slice gives 0.",
    },
    starter: `func fewestBoats(weights []int, limit int) int {
	return 0
}`,
    solution: `func fewestBoats(weights []int, limit int) int {
	sorted := slices.Clone(weights)
	sort.Ints(sorted)
	light, heavy := 0, len(sorted)-1
	boats := 0
	for light <= heavy {
		if light < heavy && sorted[light]+sorted[heavy] <= limit {
			light++
		}
		heavy--
		boats++
	}
	return boats
}`,
    explanation: {
      id: "Urutkan, lalu orang terberat selalu naik. Ajak orang paling ringan jika muat. Jika yang paling ringan saja tidak muat, tidak ada orang lain yang muat. Memasangkan orang yang bersebelahan setelah diurutkan sering membuang perahu.",
      en: "Sort, then the heaviest person always boards. Add the lightest person if they fit. If even the lightest does not fit, nobody else does. Pairing neighbors after sorting often wastes boats.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewestBoats([]int{2, 4, 6, 8}, 10)", expected: "2" },
        { call: "fewestBoats([]int{5, 9, 5, 7}, 9)", expected: "4" },
        { call: "fewestBoats([]int{}, 5)", expected: "0", hidden: true },
        { call: "fewestBoats([]int{7}, 7)", expected: "1", hidden: true },
        { call: "fewestBoats([]int{5, 5, 5}, 10)", expected: "2", hidden: true },
        { call: "fewestBoats([]int{6, 1, 6, 1, 6}, 7)", expected: "3", hidden: true },
        { call: "fewestBoats([]int{8, 4, 2, 6}, 10)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-greedy-1-pairing-bug",
    prompt: {
      id: "prices dan counts sama panjang (paling banyak 100), berisi angka bulat dari 0 sampai 1000. Setiap jumlah barang dipasangkan dengan tepat satu harga, dan bestTotal harus mengembalikan total harga × jumlah yang sebesar mungkin. Slice kosong menghasilkan 0. Package `sort` dan `slices` bisa dipakai tanpa import. Kode ini salah. Cari dan perbaiki.",
      en: "prices and counts have the same length (at most 100) and hold whole numbers from 0 to 1000. Every count is matched with exactly one price, and bestTotal must return the largest possible total of price × count. Empty slices give 0. The `sort` and `slices` packages work without an import. This code is wrong. Find and fix the bug.",
    },
    starter: `func bestTotal(prices []int, counts []int) int {
	p := slices.Clone(prices)
	c := slices.Clone(counts)
	sort.Ints(p)
	sort.Ints(c)
	total := 0
	for i := range p {
		total += p[i] * c[len(c)-1-i]
	}
	return total
}`,
    solution: `func bestTotal(prices []int, counts []int) int {
	p := slices.Clone(prices)
	c := slices.Clone(counts)
	sort.Ints(p)
	sort.Ints(c)
	total := 0
	for i := range p {
		total += p[i] * c[i]
	}
	return total
}`,
    explanation: {
      id: "Harga terbesar harus bertemu jumlah terbesar, jadi kedua slice dibaca ke arah yang sama. Kalau dua pasangan bersilangan, menukarnya tidak pernah mengurangi total. Itu exchange argument untuk aturan ini.",
      en: "The largest price must meet the largest count, so both slices are read in the same direction. If two pairs are crossed, swapping them never lowers the total. That is the exchange argument for this rule.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestTotal([]int{9, 4, 5}, []int{1, 3, 2})", expected: "41" },
        { call: "bestTotal([]int{5}, []int{5})", expected: "25" },
        { call: "bestTotal([]int{}, []int{})", expected: "0", hidden: true },
        { call: "bestTotal([]int{6, 6}, []int{0, 4})", expected: "24", hidden: true },
        { call: "bestTotal([]int{7, 1, 1}, []int{1, 7, 1})", expected: "51", hidden: true },
      ],
    },
  },
];

export const greedy1: LevelContent = {
  lesson: {
    level: "greedy-1",
    sections: [
      {
        title: { id: "Pilih yang terbaik sekarang", en: "Take the best for now" },
        body: {
          id: "Bayangkan kasir yang menyiapkan uang kembalian. Ia mengambil pecahan terbesar yang masih muat, lalu mengulanginya untuk sisanya. Ia tidak pernah kembali mengubah pilihan.\n\nItulah greedy. Di setiap langkah, algoritma mengambil pilihan yang terlihat paling baik saat ini, memperbarui sisa masalah, lalu lanjut.\n\nCirinya sederhana dan cepat. Biasanya data diurutkan dulu, lalu dilewati sekali. Totalnya O(n log n) karena pengurutan.",
          en: "Picture a cashier preparing change. They take the largest note or coin that still fits, then repeat for the rest. They never go back to change a choice.\n\nThat is greedy. At every step the algorithm takes the choice that looks best right now, updates what is left of the problem, and moves on.\n\nIt is simple and fast. Usually you sort the data first and then pass over it once. The total is O(n log n) because of the sorting.",
        },
      },
      {
        title: { id: "Contoh trace: kembalian", en: "Worked trace: change" },
        body: {
          id: "Program membayar 39 dengan koin 20, 10, 5, dan 1.\n\nKoin 20 muat sekali, sisa 19. Koin 10 muat sekali, sisa 9. Koin 5 muat sekali, sisa 4. Koin 1 dipakai empat kali, sisa 0.\n\nBaris 12 mencetak koin satu per satu, lalu baris 15 mencetak `7` sebagai jumlah koin.",
          en: "The program pays 39 with coins 20, 10, 5 and 1.\n\nThe 20 fits once, leaving 19. The 10 fits once, leaving 9. The 5 fits once, leaving 4. The 1 is used four times, leaving 0.\n\nLine 12 prints the coins one by one, then line 15 prints `7` as the number of coins.",
        },
        code: `package main

import "fmt"

func main() {
	rest := 39
	used := 0
	for _, coin := range []int{20, 10, 5, 1} {
		for rest >= coin {
			rest -= coin
			used++
			fmt.Println(coin)
		}
	}
	fmt.Println(used)
}`,
      },
      {
        title: { id: "Greedy tidak selalu benar", en: "Greedy is not always right" },
        body: {
          id: "Ganti koinnya menjadi 4, 3, dan 1, lalu bayar 6. Greedy mengambil 4, 1, 1. Jawaban terbaik adalah 3, 3. Satu contoh seperti ini sudah cukup untuk membuktikan sebuah aturan greedy salah.\n\nSebaliknya, mencoba beberapa contoh yang berhasil tidak membuktikan aturan itu benar. Kamu butuh alasan yang berlaku untuk semua input, biasanya dengan menunjukkan bahwa pilihan greedy bisa ditukar ke dalam jawaban optimal tanpa merugikan.\n\nBarang yang boleh dipecah cocok untuk greedy. Barang yang harus utuh sering tidak cocok, karena sisa ruang bisa terbuang.",
          en: "Change the coins to 4, 3 and 1, then pay 6. Greedy takes 4, 1, 1. The best answer is 3, 3. One example like this is enough to prove a greedy rule wrong.\n\nIn contrast, a few examples that work do not prove a rule right. You need a reason that holds for every input, usually by showing that the greedy choice can be swapped into an optimal answer without making it worse.\n\nItems that can be split suit greedy. Items that must stay whole often do not, because room can be left over.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tanyakan tiga hal sebelum memakai greedy. Apa yang dipilih di setiap langkah? Berdasarkan urutan apa? Kenapa pilihan itu tidak pernah merusak jawaban akhir? Coba cari contoh yang mematahkan aturanmu, terutama input kecil dengan nilai yang hampir sama. Kalau tidak bisa menjawab pertanyaan ketiga, mungkin kamu perlu cara lain yang memeriksa lebih banyak kemungkinan.\n\nContoh lain adalah membeli barang sebanyak mungkin dengan uang terbatas. Setiap barang dihitung satu, jadi yang termurah diambil lebih dulu. Begitu barang termurah berikutnya tidak muat, semua barang yang lebih mahal juga tidak muat, sehingga kamu boleh berhenti dengan `break`.\n\n`sort.Ints(data)` mengubah slice aslinya. Untuk urutan lain, pakai `sort.Slice` dengan function yang menjawab apakah elemen ke-`i` harus di depan elemen ke-`j`. Misalnya `data[i] > data[j]` mengurutkan dari yang terbesar.",
          en: "Ask three things before you use greedy. What do you pick at each step? By which order? Why does that pick never ruin the final answer? Try to find an example that breaks your rule, especially small inputs with values that are close together. If you cannot answer the third question, you may need another method that checks more possibilities.\n\nAnother example is buying as many items as possible with limited money. Every item counts as one, so the cheapest goes first. Once the next cheapest item does not fit, no more expensive item fits either, so you may stop with `break`.\n\n`sort.Ints(data)` changes the original slice. For another order, use `sort.Slice` with a function that says whether element `i` must come before element `j`. For example, `data[i] > data[j]` sorts from the largest.",
        },
      },
    ],
  },
  questions,
};

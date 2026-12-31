import type { LevelContent, Question } from "../types";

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

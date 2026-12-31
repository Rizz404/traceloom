import type { LevelContent } from "../types";

const base = { version: 1, level: "binary-search-1" };

export const binarySearch1: LevelContent = {
  lesson: {
    level: "binary-search-1",
    sections: [
      {
        title: { id: "Membuang separuh", en: "Throwing away half" },
        body: {
          id: `Bayangkan kamu menebak angka 1 sampai 100, dan setiap tebakan dijawab "terlalu kecil" atau "terlalu besar". Tebakan terbaik adalah di tengah, karena apa pun jawabannya, sekitar separuh kemungkinan hilang.

Binary search memakai ide itu pada slice yang sudah urut. Lihat elemen tengah. Kalau cocok, selesai. Kalau terlalu kecil, semua di kirinya juga tidak mungkin cocok, jadi buang. Kalau terlalu besar, buang sisi kanan.

Syaratnya satu: datanya harus urut. Pada slice acak, kamu tidak bisa menyimpulkan apa pun dari elemen tengah, dan hasilnya bisa salah.`,
          en: `Imagine you guess a number from 1 to 100, and every guess is answered with "too small" or "too large". The best guess is in the middle, because whatever the answer is, about half of the options disappear.

Binary search uses that idea on a sorted slice. Look at the middle element. If it matches, you are done. If it is too small, nothing on its left can match either, so drop it. If it is too large, drop the right side.

There is one condition: the data must be sorted. On a random slice you cannot conclude anything from the middle element, and the result can be wrong.`,
        },
      },
      {
        title: { id: "low, high, dan mid", en: "low, high and mid" },
        body: {
          id: `\`low\` dan \`high\` menandai rentang yang masih mungkin berisi target, keduanya termasuk. \`mid\` adalah tengahnya: \`low + (high-low)/2\`. Pembagian dua \`int\` membuang pecahannya, jadi di sini hasilnya dibulatkan ke bawah.

Kenapa bukan \`(low + high) / 2\`? Kalau \`low\` dan \`high\` sangat besar, \`low + high\` bisa melewati batas \`int\` lalu menjadi negatif. Ini disebut overflow. Jarang terjadi, tetapi \`high-low\` tidak pernah sebesar itu.

Loop berjalan selama \`low <= high\`. Saat keduanya sama, masih ada satu elemen yang harus diperiksa. Setelah \`mid\` ditolak, \`low\` menjadi \`mid + 1\` atau \`high\` menjadi \`mid - 1\`. Kalau \`low\` melewati \`high\`, rentangnya kosong dan target tidak ada.`,
          en: `\`low\` and \`high\` mark the range that may still hold the target, both included. \`mid\` is its middle: \`low + (high-low)/2\`. Dividing two \`int\` values drops the fraction, so here the result is rounded down.

Why not \`(low + high) / 2\`? If \`low\` and \`high\` are very large, \`low + high\` can pass the \`int\` limit and become negative. This is called overflow. It is rare, but \`high-low\` never gets that large.

The loop runs while \`low <= high\`. When the two are equal there is still one element to check. After \`mid\` is rejected, \`low\` becomes \`mid + 1\` or \`high\` becomes \`mid - 1\`. If \`low\` passes \`high\`, the range is empty and the target is missing.`,
        },
      },
      {
        title: { id: "Contoh langkah demi langkah", en: "A step by step example" },
        body: {
          id: `Kita mencari 25 di slice berisi tujuh angka. Awalnya \`low\` = 0 dan \`high\` = 6, jadi \`mid\` = 3. Nilai di sana 18, terlalu kecil, sehingga \`low\` menjadi 4.

Sekarang \`mid\` = 5 dengan nilai 39, terlalu besar, sehingga \`high\` menjadi 4. Lalu \`low\` dan \`high\` sama-sama 4, \`mid\` = 4, dan nilainya 25. Program mencetak 4 setelah tiga pemeriksaan. Linear search dari depan butuh lima.`,
          en: `We look for 25 in a slice of seven numbers. At first \`low\` = 0 and \`high\` = 6, so \`mid\` = 3. The value there is 18, too small, so \`low\` becomes 4.

Now \`mid\` = 5 with value 39, too large, so \`high\` becomes 4. Then \`low\` and \`high\` are both 4, \`mid\` = 4, and its value is 25. The program prints 4 after three checks. Linear search from the front needs five.`,
        },
        code: `package main

import "fmt"

func search(xs []int, target int) int {
	low, high := 0, len(xs)-1
	for low <= high {
		mid := low + (high-low)/2
		if xs[mid] == target {
			return mid
		}
		if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid - 1
		}
	}
	return -1
}

func main() {
	xs := []int{3, 7, 11, 18, 25, 39, 52}
	fmt.Println(search(xs, 25))
}`,
      },
      {
        title: { id: "Kenapa cepat", en: "Why it is fast" },
        body: {
          id: `Setiap putaran menyisakan paling banyak separuh rentang. Untuk 1000 elemen, paling banyak 10 putaran. Untuk sekitar satu juta elemen, paling banyak 20.

Jadi waktunya O(log n) pada worst case, dan O(1) kalau elemen tengah pertama langsung cocok. Versi dengan loop hanya memakai beberapa variabel, jadi memorinya O(1). Potongan seperti \`xs[mid+1:]\` tidak menyalin data, tetapi indeksnya mulai lagi dari 0. Memakai \`low\` dan \`high\` menjaga indeks aslinya.

Kalau data belum urut, mengurutkannya dulu juga butuh biaya. Untuk satu pencarian saja, linear search lebih murah.`,
          en: `Every turn keeps at most half of the range. For 1000 elements there are at most 10 turns. For about a million elements there are at most 20.

So the time is O(log n) in the worst case, and O(1) when the first middle element already matches. The loop version uses only a few variables, so its memory is O(1). A part such as \`xs[mid+1:]\` does not copy the data, but its indexes start at 0 again. Using \`low\` and \`high\` keeps the original indexes.

If the data is not sorted yet, sorting it first also has a cost. For a single search, linear search is cheaper.`,
        },
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: `Memakai \`low < high\` pada versi ini, sehingga elemen terakhir dalam rentang tidak diperiksa. Menulis \`low = mid\`, sehingga loop bisa macet. Memulai \`high\` dari \`len(xs)\` pada versi ini, sehingga bisa membaca di luar slice. Terbalik antara menggeser \`low\` dan \`high\`. Uji dengan slice kosong, satu elemen, target di ujung, dan target yang tidak ada.`,
          en: `Using \`low < high\` in this version, so the last element of the range is not checked. Writing \`low = mid\`, so the loop can get stuck. Starting \`high\` at \`len(xs)\` in this version, so it can read outside the slice. Mixing up which of \`low\` and \`high\` moves. Test with an empty slice, one element, a target at an end and a missing target.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-binary-search-1-bounds",
      prompt: {
        id: "xs urut naik. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "xs is sorted in ascending order. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Pertama mid = 3 bernilai 15, terlalu kecil, jadi low menjadi 4. Lalu mid = 5 bernilai 28, terlalu besar, jadi high menjadi 4. Terakhir mid = 4 cocok. Kesalahan yang sering terjadi adalah lupa bahwa mid dihitung ulang dari low dan high yang baru.",
        en: "First mid = 3 holds 15, which is too small, so low becomes 4. Then mid = 5 holds 28, too large, so high becomes 4. Last, mid = 4 matches. A common mistake is to forget that mid is computed again from the new low and high.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	xs := []int{2, 6, 11, 15, 20, 28, 41}
	target := 20
	low := 0
	high := len(xs) - 1
	found := -1
	for low <= high {
		mid := low + (high-low)/2
		if xs[mid] == target {
			found = mid
			break
		} else if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid - 1
		}
	}
	fmt.Println(found)
}`,
        checkpoints: [
          { line: 17, visit: 1, variables: ["mid", "low", "high"] },
          { line: 19, visit: 1, variables: ["mid", "low", "high"] },
          { line: 14, visit: 1, variables: ["mid", "found"] },
        ],
      },
    },
    {
      ...base,
      id: "go-binary-search-1-which-mids",
      prompt: {
        id: "Binary search mencari 5 di []int{1, 3, 5, 7, 9, 11, 13, 15, 17}. Mulai dengan low = 0 dan high = 8, mid = low + (high-low)/2, dan pencarian berhenti saat cocok.",
        en: "Binary search looks for 5 in []int{1, 3, 5, 7, 9, 11, 13, 15, 17}. It starts with low = 0 and high = 8, mid = low + (high-low)/2, and the search stops on a match.",
      },
      choices: [
        {
          prompt: { id: "Indeks mid yang diperiksa, berurutan", en: "The mid indexes checked, in order" },
          options: [
            { id: "0, 1, 2", en: "0, 1, 2" },
            { id: "4, 1, 2", en: "4, 1, 2" },
            { id: "4, 2", en: "4, 2" },
            { id: "4, 6, 7", en: "4, 6, 7" },
          ],
        },
      ],
      explanation: {
        id: "mid pertama 4 bernilai 9, terlalu besar, jadi high = 3. mid berikutnya 0 + 3/2 = 1 bernilai 3, terlalu kecil, jadi low = 2. Lalu mid = 2 + 1/2 = 2 bernilai 5. Jawaban 4, 2 muncul kalau pembulatannya ke atas, padahal pembagian int membuang pecahan.",
        en: "The first mid is 4, which holds 9, too large, so high = 3. The next mid is 0 + 3/2 = 1, which holds 3, too small, so low = 2. Then mid = 2 + 1/2 = 2, which holds 5. The answer 4, 2 comes from rounding up, but int division drops the fraction.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-binary-search-1-index-of",
      prompt: {
        id: "xs urut naik tanpa nilai ganda. Tulis indexOfSorted(xs, target) yang mengembalikan indeks target, atau -1 jika tidak ada. Jangan ubah xs. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
        en: "xs is sorted in ascending order with no repeated values. Write indexOfSorted(xs, target), which returns the index of target, or -1 if it is missing. Do not change xs. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
      },
      starter: `func indexOfSorted(xs []int, target int) int {
	return 0
}`,
      solution: `func indexOfSorted(xs []int, target int) int {
	low, high := 0, len(xs)-1
	for low <= high {
		mid := low + (high-low)/2
		if xs[mid] == target {
			return mid
		}
		if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid - 1
		}
	}
	return -1
}`,
      explanation: {
        id: "Rentang low sampai high selalu berisi satu-satunya tempat target mungkin berada. Kondisi low <= high penting, karena rentang berisi satu elemen masih harus diperiksa. mid + 1 dan mid - 1 memastikan rentangnya selalu menyusut.",
        en: "The range from low to high always holds the only places where target can be. The condition low <= high matters, because a range with one element still has to be checked. mid + 1 and mid - 1 make sure the range always shrinks.",
      },
      task: {
        type: "code",
        tests: [
          { call: "indexOfSorted([]int{2, 5, 8, 13}, 8)", expected: "2" },
          { call: "indexOfSorted([]int{2, 5, 8, 13}, 6)", expected: "-1" },
          { call: "indexOfSorted([]int{}, 3)", expected: "-1", hidden: true },
          { call: "indexOfSorted([]int{4}, 4)", expected: "0", hidden: true },
          { call: "indexOfSorted([]int{-8, -3, 0, 6}, -8)", expected: "0", hidden: true },
          {
            call: "func() int { xs := make([]int, 10000); for i := range xs { xs[i] = i * 2 }; total := 0; for q := range 600 { total += indexOfSorted(xs, 19998-q*2) }; return total }()",
            expected: "5819700",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-binary-search-1-steps",
      prompt: {
        id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 40, apa rumusnya, dan bagaimana pertumbuhannya? log berarti log basis 2, dan floor() membulatkan ke bawah.",
        en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 40, what is the formula, and how does it grow? log means base 2 log, and floor() rounds down.",
      },
      explanation: {
        id: "Target n lebih besar dari semua nilai, jadi setiap putaran membuang mid dan bagian kiri. Ukuran rentang menjadi n, lalu n / 2 tanpa pecahan, dan seterusnya sampai habis. Untuk n = 40: 40, 20, 10, 5, 2, 1, yaitu 6 baris atau floor(log n) + 1.",
        en: "The target n is larger than every value, so each turn drops mid and the left part. The range size goes n, then n / 2 without the fraction, and so on until nothing is left. For n = 40: 40, 20, 10, 5, 2, 1, so 6 lines or floor(log n) + 1.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	xs := make([]int, n)
	for i := range n {
		xs[i] = i
	}
	low, high := 0, n-1
	for low <= high {
		mid := low + (high-low)/2
		fmt.Println(mid)
		if xs[mid] < n {
			low = mid + 1
		} else {
			high = mid - 1
		}
	}
}`,
        call: "work(n)",
        n: 40,
        formula: "floor(log n)+1",
        growth: "logarithmic",
      },
    },
    {
      ...base,
      id: "go-binary-search-1-unsorted",
      prompt: {
        id: "Perhatikan bahwa xs tidak urut. Tulis semua output program, satu baris per fmt.Println().",
        en: "Note that xs is not sorted. Write everything the program prints, one line per fmt.Println().",
      },
      explanation: {
        id: "Untuk 8 dan 6, pencarian membuang separuh yang sebenarnya berisi target, jadi hasilnya false. Nilai 2 ditemukan hanya karena kebetulan berada di tengah. Binary search hanya bisa diandalkan pada data yang urut.",
        en: "For 8 and 6 the search throws away the half that really holds the target, so it returns false. The value 2 is found only because it happens to sit in the middle. Binary search is reliable only on sorted data.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func has(xs []int, target int) bool {
	low, high := 0, len(xs)-1
	for low <= high {
		mid := low + (high-low)/2
		if xs[mid] == target {
			return true
		}
		if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid - 1
		}
	}
	return false
}

func main() {
	xs := []int{6, 8, 2, 9, 4}
	fmt.Println(has(xs, 8))
	fmt.Println(has(xs, 6))
	fmt.Println(has(xs, 2))
}`,
      },
    },
    {
      ...base,
      id: "go-binary-search-1-descending",
      prompt: {
        id: "xs urut TURUN tanpa nilai ganda. Tulis indexInDescending(xs, target) yang mengembalikan indeks target, atau -1 jika tidak ada. Jangan ubah xs. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
        en: "xs is sorted in DESCENDING order with no repeated values. Write indexInDescending(xs, target), which returns the index of target, or -1 if it is missing. Do not change xs. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
      },
      starter: `func indexInDescending(xs []int, target int) int {
	return 0
}`,
      solution: `func indexInDescending(xs []int, target int) int {
	low, high := 0, len(xs)-1
	for low <= high {
		mid := low + (high-low)/2
		if xs[mid] == target {
			return mid
		}
		if xs[mid] > target {
			low = mid + 1
		} else {
			high = mid - 1
		}
	}
	return -1
}`,
      explanation: {
        id: "Pada urutan turun, nilai yang lebih kecil ada di kanan. Jadi jika xs[mid] lebih besar dari target, geser low ke kanan. Kesalahan yang sering terjadi adalah menyalin perbandingan dari versi urut naik.",
        en: "In descending order the smaller values are on the right. So when xs[mid] is larger than target, move low to the right. A common mistake is to copy the comparison from the ascending version.",
      },
      task: {
        type: "code",
        tests: [
          { call: "indexInDescending([]int{30, 17, 9, 4}, 9)", expected: "2" },
          { call: "indexInDescending([]int{30, 17, 9, 4}, 10)", expected: "-1" },
          { call: "indexInDescending([]int{}, 1)", expected: "-1", hidden: true },
          { call: "indexInDescending([]int{5}, 5)", expected: "0", hidden: true },
          { call: "indexInDescending([]int{6, 0, -7}, -7)", expected: "2", hidden: true },
          {
            call: "func() int { xs := make([]int, 10000); for i := range xs { xs[i] = 20000 - i*2 }; total := 0; for q := range 600 { total += indexInDescending(xs, 2+q*2) }; return total }()",
            expected: "5819700",
            hidden: true,
          },
        ],
      },
    },
  ],
};

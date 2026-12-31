import type { LevelContent } from "../types";

const base = { version: 1, level: "two-pointers-1" };

const hasPairCode = `func hasPair(xs []int, target int) bool {
	left := 0
	right := len(xs) - 1
	for left < right {
		pair := xs[left] + xs[right]
		if pair == target {
			return true
		}
		if pair < target {
			left++
		} else {
			right--
		}
	}
	return false
}`;

export const twoPointers1: LevelContent = {
  lesson: {
    level: "two-pointers-1",
    sections: [
      {
        title: { id: "Dua penunjuk dari ujung", en: "Two markers from the ends" },
        body: {
          id: "Bayangkan dua orang memeriksa rak buku, satu mulai dari kiri dan satu dari kanan. Mereka berjalan saling mendekat dan berhenti saat bertemu.\n\nDi program, \"pointer\" di sini hanyalah variabel `int` berisi index, bukan tipe pointer milik Go. `left` mulai dari 0 dan `right` dari `len(xs) - 1`. Setiap putaran, satu atau keduanya bergerak ke tengah. Loop `for left < right` berjalan selama `left` masih lebih kecil.\n\nKarena setiap putaran mempersempit jarak, paling banyak ada sekitar `n` putaran.",
          en: "Imagine two people checking a bookshelf, one starting from the left and one from the right. They walk toward each other and stop when they meet.\n\nIn a program, a \"pointer\" here is just an `int` variable that holds an index, not a Go pointer type. `left` starts at 0 and `right` at `len(xs) - 1`. Every turn, one or both move toward the middle. The loop `for left < right` runs while `left` is still smaller.\n\nSince every turn narrows the gap, there are at most about `n` turns.",
        },
      },
      {
        title: { id: "Membalik slice di tempat", en: "Reversing a slice in place" },
        body: {
          id: "Untuk membalik slice, tukar kedua ujung, lalu geser keduanya. Go bisa menukar dua nilai dalam satu baris: `xs[left], xs[right] = xs[right], xs[left]`. Sisi kanan dihitung dulu, jadi tidak ada nilai yang hilang.\n\nPada `{1, 2, 3, 4}`, putaran pertama menukar 1 dan 4. Putaran kedua menukar 2 dan 3. Lalu `left` = 2 dan `right` = 1, sehingga loop berhenti. Memori tambahannya O(1), karena tidak ada slice baru.",
          en: "To reverse a slice, swap the two ends and then move both. Go can swap two values in one line: `xs[left], xs[right] = xs[right], xs[left]`. The right side is evaluated first, so no value is lost.\n\nFor `{1, 2, 3, 4}` the first turn swaps 1 and 4. The second turn swaps 2 and 3. Then `left` = 2 and `right` = 1, so the loop stops. The extra memory is O(1), because there is no new slice.",
        },
        code: `package main

import "fmt"

func main() {
	xs := []int{1, 2, 3, 4}
	left := 0
	right := len(xs) - 1
	for left < right {
		xs[left], xs[right] = xs[right], xs[left]
		left++
		right--
	}
	fmt.Println(xs)
}`,
      },
      {
        title: { id: "Pasangan pada slice urut", en: "A pair in a sorted slice" },
        body: {
          id: "Kita mencari dua nilai berjumlah 10 di `{1, 3, 5, 7, 12}`. Mulai dengan 1 + 12 = 13. Terlalu besar. Pasangan lain dengan 12 pasti lebih besar lagi, jadi 12 dibuang dengan `right--`.\n\nLalu 1 + 7 = 8. Terlalu kecil. Pasangan lain dengan 1 pasti lebih kecil lagi, jadi 1 dibuang dengan `left++`. Lalu 3 + 7 = 10, ketemu.\n\nSetiap langkah membuang satu elemen dengan alasan yang pasti, jadi tidak ada pasangan yang terlewat. Waktunya O(n). Memeriksa semua pasangan butuh O(n²). Alasan ini hanya berlaku kalau slice urut naik.",
          en: "We look for two values that add up to 10 in `{1, 3, 5, 7, 12}`. Start with 1 + 12 = 13. Too large. Any other pair with 12 is larger still, so 12 is dropped with `right--`.\n\nThen 1 + 7 = 8. Too small. Any other pair with 1 is smaller still, so 1 is dropped with `left++`. Then 3 + 7 = 10, found.\n\nEvery step drops one element for a certain reason, so no pair is missed. The time is O(n). Checking all pairs takes O(n²). This reasoning holds only when the slice is sorted in ascending order.",
        },
        code: `package main

import "fmt"

func main() {
	xs := []int{1, 3, 5, 7, 12}
	left := 0
	right := len(xs) - 1
	for left < right {
		pair := xs[left] + xs[right]
		if pair == 10 {
			break
		}
		if pair < 10 {
			left++
		} else {
			right--
		}
	}
	fmt.Println(xs[left], xs[right])
}`,
      },
      {
        title: { id: "Kalau tidak ketemu", en: "When nothing is found" },
        body: {
          id: "Jika loop berhenti karena `left` bertemu `right`, tidak ada pasangan. Jangan membaca `xs[left]` dan `xs[right]` sebagai jawaban dalam kasus itu. Di dalam function, `return true` saat ketemu dan `return false` setelah loop.\n\nDua nilai yang sama boleh berpasangan asal posisinya berbeda, misalnya dua angka 5 untuk target 10.",
          en: "If the loop stops because `left` meets `right`, there is no pair. Do not read `xs[left]` and `xs[right]` as an answer in that case. Inside a function, `return true` when found and `return false` after the loop.\n\nTwo equal values may form a pair as long as their positions differ, such as two 5s for target 10.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Apakah datanya perlu urut? Pointer mana yang bergerak, dan mengapa? Apakah setiap putaran pasti menggeser pointer? Uji slice kosong, satu elemen, panjang genap, dan panjang ganjil. Pada slice kosong, `right` bernilai -1, sehingga loop tidak pernah berjalan.\n\nKalau kamu ragu, tulis nilai `left`, `right`, dan hasil perbandingan di setiap putaran. Dari tabel kecil itu kamu cepat melihat pointer yang lupa digeser.",
          en: "Does the data need to be sorted? Which pointer moves, and why? Does every turn surely move a pointer? Test an empty slice, one element, an even length and an odd length. For an empty slice `right` is -1, so the loop never runs.\n\nIf you are unsure, write down `left`, `right` and the result of the comparison on every turn. That small table quickly shows a pointer you forgot to move.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-two-pointers-1-reverse",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      explanation: {
        id: "Setiap putaran menukar dua ujung, lalu kedua pointer bergerak ke tengah. Setelah baris 10 pada putaran pertama, 5 dan 45 sudah bertukar. Saat `left` dan `right` sama-sama 2, loop selesai dan elemen tengah tetap di tempatnya.",
        en: "Every turn swaps the two ends and then both pointers move inward. After line 10 in the first turn, 5 and 45 have changed places. When `left` and `right` are both 2 the loop ends, and the middle element stays where it is.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	xs := []int{5, 15, 25, 35, 45}
	left := 0
	right := len(xs) - 1
	for left < right {
		xs[left], xs[right] = xs[right], xs[left]
		left++
		right--
	}
	fmt.Println(xs)
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["left", "right", "xs"] },
          { line: 12, visit: 1, variables: ["left", "right"] },
          { line: 10, visit: 2, variables: ["left", "right", "xs"] },
        ],
      },
    },
    {
      ...base,
      id: "go-two-pointers-1-which-moves",
      prompt: {
        id: "Slice urut naik `{1, 2, 5, 8, 12}`. Kita mencari dua elemen berbeda yang jumlahnya 10, dengan `left` mulai di awal dan `right` di akhir.",
        en: "Ascending slice `{1, 2, 5, 8, 12}`. We look for two different elements that add up to 10, with `left` at the start and `right` at the end.",
      },
      choices: [
        {
          prompt: { id: "Setelah memeriksa 1 + 12", en: "After checking 1 + 12" },
          options: [
            { id: "`left` maju", en: "`left` moves right" },
            { id: "`right` mundur", en: "`right` moves left" },
            { id: "Keduanya bergerak", en: "Both move" },
          ],
        },
        {
          prompt: { id: "Banyak jumlah yang dihitung sampai ketemu", en: "Sums computed until the pair is found" },
          options: [
            { id: "2", en: "2" },
            { id: "10", en: "10" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "13 terlalu besar, dan pasangan lain dengan 12 pasti lebih besar lagi, jadi 12 boleh dibuang dengan menggeser `right`. Urutan jumlahnya 13, 9, lalu 10, sehingga ada 3 jumlah.",
        en: "13 is too large, and any other pair with 12 is larger still, so 12 can be dropped by moving `right`. The sums are 13, 9 and then 10, so 3 sums.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-two-pointers-1-mirror",
      prompt: {
        id: "Tulis `isMirror(xs []int) bool` yang mengembalikan `true` jika slice `xs` terbaca sama dari depan dan dari belakang. Slice kosong dan slice satu elemen menghasilkan `true`. Jangan ubah `xs`.",
        en: "Write `isMirror(xs []int) bool`, which returns `true` when the slice `xs` reads the same from the front and from the back. An empty slice and a one element slice give `true`. Do not change `xs`.",
      },
      starter: `func isMirror(xs []int) bool {
	return false
}`,
      solution: `func isMirror(xs []int) bool {
	left := 0
	right := len(xs) - 1
	for left < right {
		if xs[left] != xs[right] {
			return false
		}
		left++
		right--
	}
	return true
}`,
      explanation: {
        id: "Bandingkan kedua ujung lalu bergerak ke tengah. Satu pasangan yang berbeda sudah cukup untuk `return false`, tetapi `true` baru boleh dikembalikan setelah semua pasangan diperiksa.",
        en: "Compare the two ends and move inward. One pair that differs is enough to `return false`, but `true` may only be returned after all pairs are checked.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isMirror([]int{1, 2, 1})", expected: "true" },
          { call: "isMirror([]int{1, 2, 3})", expected: "false" },
          { call: "isMirror([]int{})", expected: "true", hidden: true },
          { call: "isMirror([]int{7})", expected: "true", hidden: true },
          { call: "isMirror([]int{4, -1, -1, 4})", expected: "true", hidden: true },
          { call: "isMirror([]int{1, 2, 3, 1})", expected: "false", hidden: true },
          { call: "func() []int { xs := []int{1, 2}; isMirror(xs); return xs }()", expected: "[]int{1, 2}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-two-pointers-1-walk",
      prompt: {
        id: "Tulis semua output program, satu baris per `fmt.Println()`.",
        en: "Write everything the program prints, one line per `fmt.Println()`.",
      },
      explanation: {
        id: "3 + 15 = 18 terlalu besar, jadi `right` mundur. 3 + 10 = 13 dan 4 + 10 = 14 terlalu kecil, jadi `left` maju dua kali. 7 + 10 = 17 cocok, dan yang dicetak terakhir adalah index-nya, yaitu 2 dan 3, bukan nilainya.",
        en: "3 + 15 = 18 is too large, so `right` moves left. 3 + 10 = 13 and 4 + 10 = 14 are too small, so `left` moves right twice. 7 + 10 = 17 matches, and the last line prints the indexes, 2 and 3, not the values.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	xs := []int{3, 4, 7, 10, 15}
	left := 0
	right := len(xs) - 1
	for left < right {
		pair := xs[left] + xs[right]
		fmt.Println(pair)
		if pair == 17 {
			break
		}
		if pair < 17 {
			left++
		} else {
			right--
		}
	}
	fmt.Println(left, right)
}`,
      },
    },
    {
      ...base,
      id: "go-two-pointers-1-has-pair",
      prompt: {
        id: "`xs` urut naik. Tulis `hasPair(xs []int, target int) bool` yang mengembalikan `true` jika ada dua elemen pada posisi berbeda yang jumlahnya `target`, dan `false` jika tidak ada. Satu elemen tidak boleh dipakai dua kali. Jumlah dua elemen mana pun muat di `int`. Waktunya harus lebih baik dari O(n²): ada test dengan 10000 nilai.",
        en: "`xs` is sorted in ascending order. Write `hasPair(xs []int, target int) bool`, which returns `true` when two elements at different positions add up to `target`, and `false` otherwise. One element cannot be used twice. The sum of any two elements fits in an `int`. It must be faster than O(n²): one test has 10000 values.",
      },
      starter: `func hasPair(xs []int, target int) bool {
	return false
}`,
      solution: hasPairCode,
      explanation: {
        id: "Jumlah yang terlalu kecil hanya bisa dibesarkan dengan memajukan `left`, dan yang terlalu besar dikecilkan dengan memundurkan `right`. Setiap langkah membuang satu elemen, jadi waktunya O(n). Kondisi `left < right` mencegah satu elemen dipakai dua kali.",
        en: "A sum that is too small can only grow by moving `left`, and one that is too large shrinks by moving `right`. Every step drops one element, so the time is O(n). The condition `left < right` stops one element from being used twice.",
      },
      task: {
        type: "code",
        tests: [
          { call: "hasPair([]int{1, 4, 6, 10}, 10)", expected: "true" },
          { call: "hasPair([]int{1, 4, 6, 10}, 8)", expected: "false" },
          { call: "hasPair([]int{}, 0)", expected: "false", hidden: true },
          { call: "hasPair([]int{5}, 10)", expected: "false", hidden: true },
          { call: "hasPair([]int{3, 3}, 6)", expected: "true", hidden: true },
          { call: "hasPair([]int{-5, -2, 0, 4}, -7)", expected: "true", hidden: true },
          {
            call: "hasPair(func() []int { xs := make([]int, 10000); for i := range xs { xs[i] = i }; return xs }(), 19998)",
            expected: "false",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-two-pointers-1-unsorted",
      prompt: {
        id: "Function ini dirancang untuk slice urut naik, tetapi diberi `{9, 2, 6, 4}` dengan target 8.",
        en: "This function is designed for an ascending slice, but it gets `{9, 2, 6, 4}` with target 8.",
      },
      code: `package main

import "fmt"

${hasPairCode}

func main() {
	fmt.Println(hasPair([]int{9, 2, 6, 4}, 8))
}`,
      choices: [
        {
          prompt: { id: "Hasilnya", en: "The result" },
          options: [
            { id: "`false`, walaupun 2 + 6 = 8 ada", en: "`false`, although 2 + 6 = 8 exists" },
            { id: "`true`", en: "`true`" },
            { id: "Loop tidak pernah selesai", en: "The loop never ends" },
          ],
        },
      ],
      explanation: {
        id: "Semua jumlah dengan 9 terlalu besar, jadi `right` terus mundur sampai bertemu `left` di index 0. Elemen 9 tidak pernah dibuang. Alasan membuang elemen hanya berlaku kalau datanya urut.",
        en: "Every sum with 9 is too large, so `right` keeps moving until it meets `left` at index 0. The 9 is never dropped. The reason for dropping an element holds only when the data is sorted.",
      },
      task: { type: "choice", answers: [0] },
    },
  ],
};

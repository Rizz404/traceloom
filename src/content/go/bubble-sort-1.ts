import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bubble-sort-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const bubbleSort1: LevelContent = {
  lesson: {
    level: "bubble-sort-1",
    sections: [
      {
        title: { id: "Gelembung yang naik", en: "Rising bubbles" },
        body: {
          id: `Bayangkan beberapa orang berbaris dan ingin urut dari yang pendek ke yang tinggi. Aturannya sederhana: lihat dua orang yang bersebelahan. Kalau yang kiri lebih tinggi, mereka bertukar tempat. Lalu geser perhatianmu satu langkah ke kanan.

Setelah satu kali jalan sampai ujung, orang paling tinggi pasti sudah ada di paling kanan. Ia terbawa terus, seperti gelembung yang naik ke permukaan.

Satu kali jalan ini disebut pass. Bubble sort mengulang pass sampai slice terurut.`,
          en: `Picture a few people in a line who want to stand from shortest to tallest. The rule is simple: look at two neighbors. If the left one is taller, they swap places. Then move your attention one step to the right.

After one walk to the end, the tallest person is surely at the far right. They were carried along, like a bubble rising to the surface.

One such walk is called a pass. Bubble sort repeats passes until the slice is sorted.`,
        },
      },
      {
        title: { id: "Menukar dua nilai", en: "Swapping two values" },
        body: {
          id: `Kalau kamu menulis \`a[0] = a[1]\` lalu \`a[1] = a[0]\`, nilai lama di index 0 hilang dan kedua elemen menjadi sama.

Go bisa menukar dalam satu baris: \`a[0], a[1] = a[1], a[0]\`. Kedua nilai di kanan dibaca dulu, yaitu 4 dan 9. Baru keduanya disimpan ke kiri. Jadi tidak ada nilai yang hilang, dan baris 8 mencetak \`[4 9]\`.`,
          en: `If you write \`a[0] = a[1]\` and then \`a[1] = a[0]\`, the old value at index 0 is lost and both elements become the same.

Go can swap in one line: \`a[0], a[1] = a[1], a[0]\`. Both values on the right are read first, which gives 4 and 9. Only then are both stored on the left. So no value is lost, and line 8 prints \`[4 9]\`.`,
        },
        code: `package main

import "fmt"

func main() {
	a := []int{9, 4}
	a[0], a[1] = a[1], a[0]
	fmt.Println(a)
}`,
      },
      {
        title: { id: "Contoh trace dengan early exit", en: "Worked trace with early exit" },
        body: {
          id: `Variabel \`swapped\` mencatat apakah pass ini menukar sesuatu. Kalau tidak ada swap, semua pasangan sudah berurutan, jadi kita boleh berhenti. Ini disebut early exit.

Variabel \`end\` adalah index terakhir yang masih perlu dibandingkan. Ia berkurang setelah setiap pass karena ujung kanan sudah final.

Pass pertama: 6 dan 2 ditukar, lalu 6 dan 4 ditukar. Slice menjadi \`[2 4 6]\`. Pass kedua hanya membandingkan 2 dan 4, tidak ada swap. \`swapped\` tetap false, loop berhenti, dan baris 19 mencetak \`[2 4 6]\`.`,
          en: `The variable \`swapped\` records whether this pass swapped anything. If there was no swap, every pair is already in order, so we may stop. This is called early exit.

The variable \`end\` is the last index that still has to be compared. It goes down after every pass because the right end is final.

First pass: 6 and 2 swap, then 6 and 4 swap. The slice becomes \`[2 4 6]\`. The second pass only compares 2 and 4, with no swap. \`swapped\` stays false, the loop stops, and line 19 prints \`[2 4 6]\`.`,
        },
        code: `package main

import "fmt"

func main() {
	a := []int{6, 2, 4}
	end := len(a) - 1
	swapped := true
	for swapped {
		swapped = false
		for i := 0; i < end; i++ {
			if a[i] > a[i+1] {
				a[i], a[i+1] = a[i+1], a[i]
				swapped = true
			}
		}
		end--
	}
	fmt.Println(a)
}`,
      },
      {
        title: { id: "Biaya", en: "Cost" },
        body: {
          id: `Pada input terbalik, setiap pass hanya memfinalkan satu nilai lagi. Jumlah perbandingannya \`n - 1\`, lalu \`n - 2\`, sampai 1. Totalnya sekitar setengah dari n kuadrat, jadi O(n²).

Pada input yang sudah terurut, satu pass tanpa swap cukup. Itu O(n). Memori tambahannya O(1) karena slice diubah di tempat. Di program sehari-hari, pakai \`slices.Sort(a)\` yang jauh lebih cepat. Bubble sort dipelajari untuk memahami cara mengurutkan.`,
          en: `On reversed input, each pass makes only one more value final. The comparisons are \`n - 1\`, then \`n - 2\`, down to 1. The total is about half of n squared, so O(n²).

On sorted input, one pass with no swap is enough. That is O(n). The extra memory is O(1) because the slice is changed in place. In everyday programs, use \`slices.Sort(a)\`, which is much faster. You study bubble sort to understand how sorting works.`,
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: `Perhatikan tiga hal. Batas inner loop harus \`i < end\`, sehingga \`a[i+1]\` tidak pernah melewati ujung slice. \`swapped\` harus diatur ulang ke false di awal setiap pass. Bandingkan dengan \`>\`, bukan \`>=\`, supaya nilai yang sama tidak ditukar dan urutannya tetap.

Saat menelusuri dengan tangan, tulis isi slice setelah setiap swap, bukan hanya di akhir pass. Tandai juga bagian kanan yang sudah final. Dengan begitu kamu langsung tahu pasangan mana yang dibandingkan berikutnya. Di akhir setiap pass, cek nilai \`swapped\` sebelum memutuskan apakah loop masih berlanjut.`,
          en: `Watch three things. The inner loop limit must be \`i < end\`, so that \`a[i+1]\` never goes past the end of the slice. \`swapped\` must be reset to false at the start of every pass. Compare with \`>\`, not \`>=\`, so equal values are not swapped and keep their order.

When you trace by hand, write the slice after every swap, not only at the end of a pass. Also mark the right part that is already final. Then you know at once which pair is compared next. At the end of every pass, check \`swapped\` before you decide whether the loop goes on.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-bubble-sort-1-one-pass",
      prompt: predict,
      explanation: {
        id: "Loop ini hanya satu pass. Angka 6 terus ditukar ke kanan sampai di ujung, tetapi elemen lain belum tentu terurut: 5 masih di kiri 3. Kesalahan umum adalah mengira satu pass sudah mengurutkan semuanya.",
        en: "This loop is only one pass. The 6 keeps swapping to the right until it reaches the end, but the other elements are not sorted yet: 5 is still left of 3. The common mistake is to think one pass sorts everything.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	a := []int{6, 2, 5, 3}
	for i := 0; i < len(a)-1; i++ {
		if a[i] > a[i+1] {
			a[i], a[i+1] = a[i+1], a[i]
		}
	}
	fmt.Println(a)
}`,
      },
    },
    {
      ...base,
      id: "go-bubble-sort-1-two-passes",
      prompt: {
        id: "Bubble sort menaik membandingkan pasangan bersebelahan dari kiri ke kanan. Apa isi []int{8, 6, 4, 2} setelah tepat dua pass penuh?",
        en: "An ascending bubble sort compares neighbor pairs from left to right. What does []int{8, 6, 4, 2} hold after exactly two full passes?",
      },
      choices: [
        {
          prompt: { id: "Isi slice", en: "Slice contents" },
          options: [
            { id: "2, 4, 6, 8", en: "2, 4, 6, 8" },
            { id: "6, 4, 2, 8", en: "6, 4, 2, 8" },
            { id: "4, 2, 6, 8", en: "4, 2, 6, 8" },
            { id: "2, 4, 8, 6", en: "2, 4, 8, 6" },
          ],
        },
      ],
      explanation: {
        id: "Pass pertama membawa 8 ke ujung: 6, 4, 2, 8. Pass kedua membawa 6 ke posisi sebelum 8: 4, 2, 6, 8. Setiap pass menjamin satu nilai terbesar lagi berada di tempatnya.",
        en: "The first pass carries 8 to the end: 6, 4, 2, 8. The second pass carries 6 to the place before 8: 4, 2, 6, 8. Each pass guarantees that one more large value is in its final place.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-bubble-sort-1-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      explanation: {
        id: "Pass pertama melakukan dua swap, lalu end berkurang. Pass kedua tidak menukar apa pun, sehingga swapped tetap false dan loop berhenti. swapped diatur ulang menjadi false di awal setiap pass.",
        en: "The first pass makes two swaps, then end goes down. The second pass swaps nothing, so swapped stays false and the loop stops. swapped is reset to false at the start of every pass.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	a := []int{4, 1, 3}
	end := len(a) - 1
	swapped := true
	for swapped {
		swapped = false
		for i := 0; i < end; i++ {
			if a[i] > a[i+1] {
				a[i], a[i+1] = a[i+1], a[i]
				swapped = true
			}
		}
		end--
	}
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["i", "a"] },
          { line: 11, visit: 2, variables: ["i", "a"] },
          { line: 15, visit: 2, variables: ["end", "swapped"] },
        ],
      },
    },
    {
      ...base,
      id: "go-bubble-sort-1-sorted-cost",
      prompt: {
        id: "Input work(n) sudah terurut menaik. Hitung hanya pemanggilan fmt.Println(), yaitu satu per perbandingan. Berapa jumlahnya untuk n = 9, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "The input in work(n) is already sorted in ascending order. Count only the fmt.Println() calls, one per comparison. How many are there for n = 9, what is the formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Pass pertama membuat n - 1 perbandingan dan tidak menukar apa pun. swapped tetap false, jadi tidak ada pass kedua. Karena early exit, input terurut hanya butuh waktu linear, bukan kuadratik.",
        en: "The first pass makes n - 1 comparisons and swaps nothing. swapped stays false, so there is no second pass. Thanks to the early exit, sorted input takes linear time, not quadratic.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	a := make([]int, n)
	for i := range n {
		a[i] = i
	}
	end := len(a) - 1
	swapped := true
	for swapped {
		swapped = false
		for i := 0; i < end; i++ {
			fmt.Println("compare", i)
			if a[i] > a[i+1] {
				a[i], a[i+1] = a[i+1], a[i]
				swapped = true
			}
		}
		end--
	}
}`,
        call: "work(n)",
        n: 9,
        formula: "n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "go-bubble-sort-1-swap-count",
      prompt: predict,
      explanation: {
        id: "Pass 1 menukar (5, 2) dan (5, 4), pass 2 menukar (3, 2). Slice sudah terurut setelah pass 2, tetapi loop baru tahu setelah pass 3 tidak menukar apa pun. Pass terakhir itu sering terlupa.",
        en: "Pass 1 swaps (5, 2) and (5, 4), pass 2 swaps (3, 2). The slice is sorted after pass 2, but the loop only knows after pass 3 swaps nothing. That last pass is often forgotten.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	a := []int{3, 5, 2, 4}
	passes := 0
	swaps := 1
	for swaps > 0 {
		swaps = 0
		passes++
		for i := 0; i < len(a)-1; i++ {
			if a[i] > a[i+1] {
				a[i], a[i+1] = a[i+1], a[i]
				swaps++
			}
		}
		fmt.Println(passes, swaps)
	}
}`,
      },
    },
    {
      ...base,
      id: "go-bubble-sort-1-pass",
      prompt: {
        id: "Tulis bubblePass(values) yang menjalankan satu pass bubble sort menaik, dari kiri ke kanan, dan mengubah slice itu langsung. Tukar pasangan bersebelahan hanya jika yang kiri lebih besar. Kembalikan banyaknya swap. Untuk slice kosong atau satu elemen, kembalikan 0.",
        en: "Write bubblePass(values), which runs one pass of an ascending bubble sort, from left to right, and changes the slice itself. Swap a neighbor pair only if the left one is larger. Return the number of swaps. For an empty slice or a single element, return 0.",
      },
      starter: `func bubblePass(values []int) int {
	return 0
}`,
      solution: `func bubblePass(values []int) int {
	swaps := 0
	for i := 0; i < len(values)-1; i++ {
		if values[i] > values[i+1] {
			values[i], values[i+1] = values[i+1], values[i]
			swaps++
		}
	}
	return swaps
}`,
      explanation: {
        id: "Batasnya i < len(values)-1 karena setiap langkah membaca values[i+1]. Slice yang diterima function memakai data yang sama dengan milik pemanggil, jadi swap terlihat di luar. Nilai yang sama tidak perlu ditukar. Test memeriksa jumlah swap dan isi slice sesudahnya.",
        en: "The limit is i < len(values)-1 because every step reads values[i+1]. The slice the function gets uses the same data as the caller, so the swaps are visible outside. Equal values do not need a swap. The tests check the number of swaps and the slice afterwards.",
      },
      task: {
        type: "code",
        tests: [
          { call: "func() string { a := []int{5, 2, 4}; n := bubblePass(a); return fmt.Sprint(n, a) }()", expected: `"2 [2 4 5]"` },
          { call: "func() string { a := []int{2, 4, 6}; n := bubblePass(a); return fmt.Sprint(n, a) }()", expected: `"0 [2 4 6]"` },
          { call: "func() string { a := []int{}; n := bubblePass(a); return fmt.Sprint(n, a) }()", expected: `"0 []"`, hidden: true },
          { call: "func() string { a := []int{8}; n := bubblePass(a); return fmt.Sprint(n, a) }()", expected: `"0 [8]"`, hidden: true },
          { call: "func() string { a := []int{3, 3, 1}; n := bubblePass(a); return fmt.Sprint(n, a) }()", expected: `"1 [3 1 3]"`, hidden: true },
          { call: "func() string { a := []int{-2, -6, -4}; n := bubblePass(a); return fmt.Sprint(n, a) }()", expected: `"2 [-6 -4 -2]"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-bubble-sort-1-pairs",
      prompt: {
        id: "Program mencetak setiap pasangan tepat sebelum membandingkannya. Tulis semua output program, satu baris per fmt.Println().",
        en: "The program prints every pair right before comparing it. Write everything it prints, one line per fmt.Println().",
      },
      ...varying(
        [1, 4, 2, 3],
        (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
        ([w, gap1, gap2, gap3]) => {
          const x = w + gap1;
          const y = x + gap2;
          const z = y + gap3;
          return {
            explanation: {
              id: `Pasangan diambil dari isi slice saat itu, bukan isi awal. Setelah ${z} ditukar, ia ikut dibandingkan lagi di langkah berikutnya. Pass pertama punya 3 pasangan, lalu 2, lalu 1, karena end mengecil.`,
              en: `Each pair comes from the slice as it is at that moment, not as it started. After ${z} is swapped it is compared again in the next step. The first pass has 3 pairs, then 2, then 1, because end shrinks.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	a := []int{${x}, ${z}, ${w}, ${y}}
	for end := len(a) - 1; end > 0; end-- {
		for i := 0; i < end; i++ {
			fmt.Println(a[i], a[i+1])
			if a[i] > a[i+1] {
				a[i], a[i+1] = a[i+1], a[i]
			}
		}
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-bubble-sort-1-equal-swaps",
      prompt: {
        id: "Perhatikan bahwa pass ini memakai >=. Tulis semua output program, satu baris per fmt.Println().",
        en: "Note that this pass uses >=. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [1, 5, 2],
        (int) => [int(1, 9), int(1, 5), int(1, 5)],
        ([small, gap1, gap2]) => {
          const middle = small + gap1;
          const large = middle + gap2;
          return {
            explanation: {
              id: `Dengan >=, dua angka ${middle} yang sama juga ditukar. Isinya tidak berubah, tetapi swaps bertambah. Lalu ${middle} ditukar dengan ${small}, jadi totalnya 2. Dengan > hanya ada 1 swap.`,
              en: `With >=, the two equal ${middle} values are swapped too. The contents do not change, but swaps goes up. Then ${middle} swaps with ${small}, so the total is 2. With > there is only 1 swap.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	a := []int{${middle}, ${middle}, ${small}, ${large}}
	swaps := 0
	for i := 0; i < len(a)-1; i++ {
		if a[i] >= a[i+1] {
			a[i], a[i+1] = a[i+1], a[i]
			swaps++
		}
	}
	fmt.Println(swaps)
	fmt.Println(a)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-bubble-sort-1-descending",
      prompt: {
        id: "Perhatikan tanda < pada perbandingan. Tulis semua output program, satu baris per fmt.Println().",
        en: "Note the < in the comparison. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [1, 4, 2, 3],
        (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
        ([w, gap1, gap2, gap3]) => {
          const x = w + gap1;
          const y = x + gap2;
          const z = y + gap3;
          return {
            explanation: {
              id: `Dengan <, pasangan ditukar kalau yang kiri lebih kecil, jadi urutannya menurun. Yang terbawa ke ujung kanan sekarang nilai terkecil: ${w} di pass pertama, lalu ${x} di pass kedua.`,
              en: `With <, a pair is swapped when the left one is smaller, so the order is descending. The value carried to the right end is now the smallest: ${w} in the first pass, then ${x} in the second.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	a := []int{${x}, ${w}, ${z}, ${y}}
	for pass := 0; pass < 2; pass++ {
		for i := 0; i < len(a)-1; i++ {
			if a[i] < a[i+1] {
				a[i], a[i+1] = a[i+1], a[i]
			}
		}
		fmt.Println(a)
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-bubble-sort-1-names",
      prompt: {
        id: "Nama ikut ditukar bersama nilainya. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [x y].",
        en: "Each name is swapped together with its score. Fill in the variables right after the given line has run. Write a slice like [x y].",
      },
      ...varying(
        [2, 5],
        (int) => [int(1, 9), int(1, 5)],
        ([small, gap]) => {
          const big = small + gap;
          return {
            explanation: {
              id: `Joni dan Kiki sama-sama ${big}. Perbandingan > tidak menukar nilai yang sama, jadi Joni tetap di depan Kiki. Hanya Lala (${small}) yang melewati mereka satu per satu. Hasil akhirnya Lala, Joni, Kiki.`,
              en: `Joni and Kiki both have ${big}. The > comparison does not swap equal values, so Joni stays before Kiki. Only Lala (${small}) passes them one by one. The final order is Lala, Joni, Kiki.`,
            },
            task: {
              type: "trace",
              code: `package main

func main() {
	scores := []int{${big}, ${big}, ${small}}
	names := []string{"Joni", "Kiki", "Lala"}
	for end := len(scores) - 1; end > 0; end-- {
		for i := 0; i < end; i++ {
			if scores[i] > scores[i+1] {
				scores[i], scores[i+1] = scores[i+1], scores[i]
				names[i], names[i+1] = names[i+1], names[i]
			}
		}
	}
}`,
              checkpoints: [
                { line: 10, visit: 1, variables: ["scores", "names"] },
                { line: 10, visit: 2, variables: ["scores", "names"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-bubble-sort-1-mid-swap",
      prompt: {
        id: "Program ini menukar dengan variabel temp. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "This program swaps with a temp variable. Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      ...varying(
        [1, 3, 4],
        (int) => [int(1, 9), int(1, 5), int(1, 5)],
        ([small, gap1, gap2]) => {
          const middle = small + gap1;
          const large = middle + gap2;
          return {
            explanation: {
              id: `Setelah a[i] = a[i+1], nilai yang sama muncul dua kali dan ${large} hanya ada di temp. Baris berikutnya mengembalikannya ke slice. Tanpa temp atau swap satu baris, ${large} akan hilang.`,
              en: `After a[i] = a[i+1], the same value appears twice and ${large} lives only in temp. The next line puts it back into the slice. Without temp or a one-line swap, ${large} would be lost.`,
            },
            task: {
              type: "trace",
              code: `package main

func main() {
	a := []int{${large}, ${small}, ${middle}}
	for i := 0; i < len(a)-1; i++ {
		if a[i] > a[i+1] {
			temp := a[i]
			a[i] = a[i+1]
			a[i+1] = temp
		}
	}
}`,
              checkpoints: [
                { line: 8, visit: 1, variables: ["a", "temp"] },
                { line: 8, visit: 2, variables: ["a", "temp"] },
                { line: 9, visit: 2, variables: ["a"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-bubble-sort-1-most-passes",
      prompt: {
        id: "Bubble sort menaik berjalan dari kiri ke kanan. Slice mana yang butuh paling banyak pass yang berisi swap?",
        en: "An ascending bubble sort runs from left to right. Which slice needs the most passes that contain a swap?",
      },
      choices: [
        {
          prompt: { id: "Slice", en: "Slice" },
          options: [
            { id: "[5 6 7 4]", en: "[5 6 7 4]" },
            { id: "[7 4 5 6]", en: "[7 4 5 6]" },
            { id: "[5 4 7 6]", en: "[5 4 7 6]" },
            { id: "[4 6 5 7]", en: "[4 6 5 7]" },
          ],
        },
      ],
      explanation: {
        id: "Nilai besar bisa berjalan jauh ke kanan dalam satu pass, jadi [7 4 5 6] selesai dalam satu pass. Nilai kecil hanya maju satu langkah ke kiri per pass, sehingga 4 di ujung kanan [5 6 7 4] butuh 3 pass.",
        en: "A large value can travel far to the right in one pass, so [7 4 5 6] is done in one pass. A small value moves only one step left per pass, so the 4 at the right end of [5 6 7 4] needs 3 passes.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-bubble-sort-1-total-swaps",
      prompt: {
        id: "Berapa total swap yang dilakukan bubble sort menaik sampai slice terurut?",
        en: "How many swaps does an ascending bubble sort make in total until the slice is sorted?",
      },
      choices: [
        {
          prompt: { id: "Untuk [5 9 6 8 7]", en: "For [5 9 6 8 7]" },
          options: [
            { id: "2", en: "2" },
            { id: "10", en: "10" },
            { id: "4", en: "4" },
          ],
        },
        {
          prompt: { id: "Untuk [8 7 6 5 4 3 2 1]", en: "For [8 7 6 5 4 3 2 1]" },
          options: [
            { id: "7", en: "7" },
            { id: "28", en: "28" },
            { id: "8", en: "8" },
            { id: "56", en: "56" },
          ],
        },
      ],
      explanation: {
        id: "Setiap swap membetulkan tepat satu pasangan yang urutannya salah. [5 9 6 8 7] punya 4 pasangan seperti itu: (9, 6), (9, 8), (9, 7), (8, 7). Pada slice terbalik berisi 8 nilai, semua 28 pasangan salah urut.",
        en: "Every swap fixes exactly one pair that is in the wrong order. [5 9 6 8 7] has 4 such pairs: (9, 6), (9, 8), (9, 7), (8, 7). In a reversed slice of 8 values, all 28 pairs are in the wrong order.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "go-bubble-sort-1-count-passes",
      prompt: {
        id: "Tulis sortCountingPasses(values) yang mengurutkan slice itu menaik dengan bubble sort, langsung di tempat. Ulangi pass sampai satu pass tidak menukar apa pun, lalu kembalikan banyaknya pass, termasuk pass terakhir itu. Slice kosong atau satu elemen menghasilkan 1.",
        en: "Write sortCountingPasses(values), which sorts the slice in ascending order with bubble sort, in place. Repeat passes until one pass swaps nothing, then return the number of passes, including that last one. An empty slice or a single element gives 1.",
      },
      starter: `func sortCountingPasses(values []int) int {
	return 0
}`,
      solution: `func sortCountingPasses(values []int) int {
	passes := 0
	swapped := true
	for swapped {
		swapped = false
		passes++
		for i := 0; i < len(values)-1; i++ {
			if values[i] > values[i+1] {
				values[i], values[i+1] = values[i+1], values[i]
				swapped = true
			}
		}
	}
	return passes
}`,
      explanation: {
        id: "Atur swapped ke false dan tambah penghitung di awal setiap pass. Dengan begitu pass terakhir yang hanya memeriksa ikut terhitung.",
        en: "Set swapped to false and add to the counter at the start of every pass. That way the last pass, which only checks, is counted too.",
      },
      task: {
        type: "code",
        tests: [
          { call: "func() string { a := []int{9, 5, 7}; n := sortCountingPasses(a); return fmt.Sprint(n, a) }()", expected: `"2 [5 7 9]"` },
          { call: "func() string { a := []int{5, 7, 9}; n := sortCountingPasses(a); return fmt.Sprint(n, a) }()", expected: `"1 [5 7 9]"` },
          { call: "func() string { a := []int{}; n := sortCountingPasses(a); return fmt.Sprint(n, a) }()", expected: `"1 []"`, hidden: true },
          { call: "func() string { a := []int{6, 4, 2}; n := sortCountingPasses(a); return fmt.Sprint(n, a) }()", expected: `"3 [2 4 6]"`, hidden: true },
          { call: "func() string { a := []int{6, 7, 8, 3}; n := sortCountingPasses(a); return fmt.Sprint(n, a) }()", expected: `"4 [3 6 7 8]"`, hidden: true },
          { call: "func() string { a := []int{5, 5}; n := sortCountingPasses(a); return fmt.Sprint(n, a) }()", expected: `"1 [5 5]"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-bubble-sort-1-fix-flag",
      prompt: {
        id: "bubbleSort(values) seharusnya mengembalikan slice yang terurut menaik, tetapi untuk sebagian input hasilnya belum urut. Cari dan perbaiki bug-nya.",
        en: "bubbleSort(values) should return the slice sorted in ascending order, but for some inputs the result is not sorted. Find and fix the bug.",
      },
      starter: `func bubbleSort(values []int) []int {
	swapped := true
	for swapped {
		swapped = false
		for i := 0; i < len(values)-1; i++ {
			if values[i] > values[i+1] {
				values[i], values[i+1] = values[i+1], values[i]
				swapped = true
			} else {
				swapped = false
			}
		}
	}
	return values
}`,
      solution: `func bubbleSort(values []int) []int {
	swapped := true
	for swapped {
		swapped = false
		for i := 0; i < len(values)-1; i++ {
			if values[i] > values[i+1] {
				values[i], values[i+1] = values[i+1], values[i]
				swapped = true
			}
		}
	}
	return values
}`,
      explanation: {
        id: "Cabang else menghapus catatan swap yang terjadi lebih awal di pass yang sama. swapped hanya boleh diatur ke false sekali, di awal pass.",
        en: "The else branch erases the record of an earlier swap in the same pass. swapped may be set to false only once, at the start of the pass.",
      },
      task: {
        type: "code",
        tests: [
          { call: "bubbleSort([]int{7, 5, 3, 9})", expected: "[]int{3, 5, 7, 9}" },
          { call: "bubbleSort([]int{8, 2, 4})", expected: "[]int{2, 4, 8}" },
          { call: "bubbleSort([]int{})", expected: "[]int{}", hidden: true },
          { call: "bubbleSort([]int{8, 6, 4, 2, 10})", expected: "[]int{2, 4, 6, 8, 10}", hidden: true },
          { call: "bubbleSort([]int{5, 5, 1, 7})", expected: "[]int{1, 5, 5, 7}", hidden: true },
          { call: "bubbleSort([]int{3})", expected: "[]int{3}", hidden: true },
        ],
      },
    },
  ],
};

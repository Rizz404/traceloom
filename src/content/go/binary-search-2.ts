import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "binary-search-2" };

export const binarySearch2: LevelContent = {
  lesson: {
    level: "binary-search-2",
    sections: [
      {
        title: { id: "Mencari batas", en: "Searching for a boundary" },
        body: {
          id: `Bayangkan antrean yang berdiri urut dari pendek ke tinggi. Kamu tidak mencari satu orang tertentu. Kamu mencari orang pertama yang tingginya minimal 170 cm. Di kirinya semua lebih pendek, mulai dari dia semua cukup tinggi.

Binary search bisa mencari batas seperti itu. Pertanyaannya berubah dari "di mana target" menjadi "di indeks mana kondisinya pertama kali benar". Ini berguna saat ada nilai ganda, atau saat target tidak ada tetapi kamu ingin tahu tempat menyisipkannya.`,
          en: `Imagine a line of people standing from shortest to tallest. You are not looking for one certain person. You look for the first person who is at least 170 cm tall. Everyone to the left is shorter, and from that person on everyone is tall enough.

Binary search can find such a boundary. The question changes from "where is the target" to "at which index does the condition first become true". This helps with repeated values, or when the target is missing but you want to know where to insert it.`,
        },
      },
      {
        title: { id: "Pola setengah terbuka", en: "The half open pattern" },
        body: {
          id: `Di sini \`high\` dimulai dari \`len(xs)\`, karena jawabannya boleh satu setelah indeks terakhir. Loop berjalan selama \`low < high\`.

Kalau \`xs[mid] < target\`, maka \`mid\` pasti bukan jawaban, jadi \`low = mid + 1\`. Kalau tidak, \`mid\` mungkin jawabannya, jadi \`high = mid\`, tanpa dikurangi 1. Saat \`low\` sama dengan \`high\`, itulah jawabannya.

Untuk target 5 di program ini, \`mid\` = 3 bernilai 5, jadi \`high\` = 3. Lalu \`mid\` = 1 bernilai 5, jadi \`high\` = 1. Terakhir \`mid\` = 0 bernilai 2, jadi \`low\` = 1. Hasilnya 1.`,
          en: `Here \`high\` starts at \`len(xs)\`, because the answer may be one past the last index. The loop runs while \`low < high\`.

If \`xs[mid] < target\`, then \`mid\` is surely not the answer, so \`low = mid + 1\`. Otherwise \`mid\` may be the answer, so \`high = mid\`, without subtracting 1. When \`low\` equals \`high\`, that is the answer.

For target 5 in this program, \`mid\` = 3 holds 5, so \`high\` = 3. Then \`mid\` = 1 holds 5, so \`high\` = 1. Last, \`mid\` = 0 holds 2, so \`low\` = 1. The result is 1.`,
        },
        code: `package main

import "fmt"

func lowerBound(xs []int, target int) int {
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid
		}
	}
	return low
}

func main() {
	xs := []int{2, 5, 5, 5, 8, 13}
	fmt.Println(lowerBound(xs, 5))
	fmt.Println(lowerBound(xs, 20))
}`,
      },
      {
        title: { id: "Posisi sisip dan cek keberadaan", en: "Insert position and existence" },
        body: {
          id: `Hasil \`lowerBound\` adalah posisi sisip: menaruh target di sana menjaga urutan. Untuk 20, hasilnya 6, yaitu panjang slice.

Hasil itu belum berarti target ada. Periksa dulu bahwa indeksnya lebih kecil dari panjang slice, lalu bandingkan nilainya dengan target.

Mencari posisinya O(log n), tetapi benar-benar menyisipkan, misalnya dengan \`slices.Insert\`, tetap O(n), karena elemen setelahnya harus bergeser.`,
          en: `The result of \`lowerBound\` is the insert position: putting the target there keeps the order. For 20 the result is 6, the slice length.

That result does not yet mean the target exists. First check that the index is below the slice length, then compare the value with the target.

Finding the position is O(log n), but really inserting, for example with \`slices.Insert\`, is still O(n), because the elements after it must shift.`,
        },
      },
      {
        title: { id: "Batas kedua", en: "The second boundary" },
        body: {
          id: `Ganti \`<\` menjadi \`<=\`, dan kamu mendapat indeks pertama yang lebih besar dari target. Selisih kedua batas adalah banyaknya kemunculan.

Pada []int{2, 5, 5, 5, 8, 13}, batas pertama untuk 5 adalah 1 dan batas kedua 4, jadi 5 muncul 3 kali. Keduanya O(log n), berapa pun banyaknya nilai ganda. Go punya \`slices.BinarySearch\`, yang mengembalikan batas pertama dan sebuah bool yang menandakan target ada atau tidak. Tulis sendiri dulu supaya kamu paham cara kerjanya.`,
          en: `Change \`<\` to \`<=\` and you get the first index greater than the target. The difference between the two boundaries is the number of appearances.

In []int{2, 5, 5, 5, 8, 13} the first boundary for 5 is 1 and the second is 4, so 5 appears 3 times. Both are O(log n), however many repeated values there are. Go has \`slices.BinarySearch\`, which returns the first boundary and a bool that tells whether the target is there. Write it yourself first so you understand how it works.`,
        },
      },
      {
        title: { id: "Jangan campur pola", en: "Do not mix patterns" },
        body: {
          id: `Pola ini memakai \`low < high\` dan \`high = mid\`. Pola pencarian biasa memakai \`low <= high\` dan \`high = mid - 1\`. Mencampurnya bisa membuat loop macet atau melewatkan jawaban. Uji slice kosong, target lebih kecil dari semua nilai, lebih besar dari semua nilai, dan semua nilai sama.`,
          en: `This pattern uses \`low < high\` and \`high = mid\`. The plain search pattern uses \`low <= high\` and \`high = mid - 1\`. Mixing them can make the loop stick or skip the answer. Test an empty slice, a target below all values, above all values, and all values equal.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-binary-search-2-first-seven",
      prompt: {
        id: "xs urut naik dan punya nilai ganda. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "xs is sorted in ascending order and has repeated values. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Saat xs[mid] sama dengan 7, pencarian tidak berhenti. high digeser ke mid untuk mencari 7 yang lebih kiri. Loop selesai saat low dan high sama, yaitu di indeks 1.",
        en: "When xs[mid] equals 7 the search does not stop. high moves to mid to look for a 7 further left. The loop ends when low and high meet, at index 1.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	xs := []int{3, 7, 7, 7, 10, 12}
	target := 7
	low := 0
	high := len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid
		}
	}
	fmt.Println(low)
}`,
        checkpoints: [
          { line: 15, visit: 1, variables: ["mid", "low", "high"] },
          { line: 15, visit: 2, variables: ["mid", "low", "high"] },
          { line: 13, visit: 1, variables: ["mid", "low", "high"] },
        ],
      },
    },
    {
      ...base,
      id: "go-binary-search-2-insert-where",
      prompt: {
        id: "Posisi sisip adalah indeks pertama yang nilainya lebih besar atau sama dengan target, atau panjang slice jika tidak ada. Slice: []int{5, 15, 25, 35}, urut naik.",
        en: "The insert position is the first index whose value is greater than or equal to target, or the slice length if there is none. Slice: []int{5, 15, 25, 35}, ascending.",
      },
      choices: [
        {
          prompt: { id: "Posisi sisip untuk 10", en: "Insert position for 10" },
          options: [
            { id: "0", en: "0" },
            { id: "1", en: "1" },
            { id: "-1", en: "-1" },
          ],
        },
        {
          prompt: { id: "Posisi sisip untuk 40", en: "Insert position for 40" },
          options: [
            { id: "4", en: "4" },
            { id: "3", en: "3" },
            { id: "-1", en: "-1" },
          ],
        },
      ],
      explanation: {
        id: "10 disisipkan sebelum 15, yang ada di indeks 1. 40 lebih besar dari semua nilai, jadi posisinya 4, satu setelah indeks terakhir. Karena itu high dimulai dari len(xs), bukan len(xs) - 1.",
        en: "10 goes before 15, which is at index 1. 40 is larger than every value, so its position is 4, one past the last index. That is why high starts at len(xs), not at len(xs) - 1.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-binary-search-2-insert-position",
      prompt: {
        id: "xs urut naik dan boleh punya nilai ganda. Tulis insertPosition(xs, target) yang mengembalikan indeks pertama i dengan xs[i] >= target, atau len(xs) jika tidak ada. Jangan ubah xs. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
        en: "xs is sorted in ascending order and may have repeated values. Write insertPosition(xs, target), which returns the first index i with xs[i] >= target, or len(xs) if there is none. Do not change xs. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
      },
      starter: `func insertPosition(xs []int, target int) int {
	return 0
}`,
      solution: `func insertPosition(xs []int, target int) int {
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid
		}
	}
	return low
}`,
      explanation: {
        id: "Semua indeks sebelum low berisi nilai yang lebih kecil dari target, dan semua indeks mulai dari high tidak lebih kecil. Saat keduanya bertemu, itulah batasnya. Jangan langsung return saat menemukan nilai yang sama, karena mungkin ada yang lebih kiri.",
        en: "Every index before low holds a value smaller than target, and every index from high on does not. Where they meet is the boundary. Do not return as soon as you see an equal value, because there may be one further left.",
      },
      task: {
        type: "code",
        tests: [
          { call: "insertPosition([]int{2, 6, 6, 11}, 6)", expected: "1" },
          { call: "insertPosition([]int{2, 6, 6, 11}, 7)", expected: "3" },
          { call: "insertPosition([]int{}, 2)", expected: "0", hidden: true },
          { call: "insertPosition([]int{4}, 9)", expected: "1", hidden: true },
          { call: "insertPosition([]int{-6, -2}, -10)", expected: "0", hidden: true },
          {
            call: "func() int { xs := make([]int, 10000); for i := range xs { xs[i] = i * 2 }; total := 0; for q := range 600 { total += insertPosition(xs, 19999-q*2) }; return total }()",
            expected: "5820300",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-binary-search-2-upper",
      prompt: {
        id: "xs urut naik. Perhatikan tanda <= pada perbandingan. Tulis semua output program, satu baris per fmt.Println().",
        en: "xs is sorted in ascending order. Note the <= in the comparison. Write everything the program prints, one line per fmt.Println().",
      },
      explanation: {
        id: "Dengan <=, nilai yang sama dengan target juga dilewati. Hasilnya indeks pertama yang nilainya lebih besar dari target. Untuk 4 itu 4, untuk 1 itu 0, dan untuk 9 itu panjang slice, yaitu 5.",
        en: "With <=, values equal to target are skipped too. The result is the first index whose value is greater than target. For 4 that is 4, for 1 it is 0, and for 9 it is the slice length, 5.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func after(xs []int, target int) int {
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] <= target {
			low = mid + 1
		} else {
			high = mid
		}
	}
	return low
}

func main() {
	xs := []int{2, 4, 4, 4, 9}
	fmt.Println(after(xs, 4))
	fmt.Println(after(xs, 1))
	fmt.Println(after(xs, 9))
}`,
      },
    },
    {
      ...base,
      id: "go-binary-search-2-stuck",
      prompt: {
        id: "xs adalah []int{2, 5, 9} dan target 9. Apa yang terjadi saat first(xs, 9) dipanggil?",
        en: "xs is []int{2, 5, 9} and target is 9. What happens when first(xs, 9) is called?",
      },
      code: `package main

import "fmt"

func first(xs []int, target int) int {
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] < target {
			low = mid
		} else {
			high = mid
		}
	}
	return low
}

func main() {
	fmt.Println(first([]int{2, 5, 9}, 9))
}`,
      choices: [
        {
          prompt: { id: "Perilaku function", en: "Function behavior" },
          options: [
            { id: "Mengembalikan 2", en: "It returns 2" },
            { id: "Loop tidak pernah selesai", en: "The loop never ends" },
            { id: "Mengembalikan 3", en: "It returns 3" },
          ],
        },
      ],
      explanation: {
        id: "Setelah dua putaran, low = 1 dan high = 2, sehingga mid = 1. Karena 5 < 9, low diisi 1 lagi dan tidak ada yang berubah. Gunakan low = mid + 1, karena mid sudah pasti bukan jawabannya.",
        en: "After two turns low = 1 and high = 2, so mid = 1. Because 5 < 9, low is set to 1 again and nothing changes. Use low = mid + 1, since mid is surely not the answer.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-binary-search-2-count-equal",
      prompt: {
        id: "xs urut naik dan boleh punya banyak nilai ganda. Tulis countEqual(xs, target) yang mengembalikan berapa kali target muncul (0 jika tidak ada). Jangan ubah xs. Waktunya harus O(log n): test besar punya ribuan nilai sama, jadi menghitung satu per satu terlalu lambat.",
        en: "xs is sorted in ascending order and may have many repeated values. Write countEqual(xs, target), which returns how many times target appears (0 if never). Do not change xs. It must run in O(log n) time: a large test has thousands of equal values, so counting one by one is too slow.",
      },
      starter: `func countEqual(xs []int, target int) int {
	return 0
}`,
      solution: `func boundary(xs []int, target int, skipEqual bool) int {
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] < target || (skipEqual && xs[mid] == target) {
			low = mid + 1
		} else {
			high = mid
		}
	}
	return low
}

func countEqual(xs []int, target int) int {
	return boundary(xs, target, true) - boundary(xs, target, false)
}`,
      explanation: {
        id: "Cari dua batas: indeks pertama yang >= target dan indeks pertama yang > target. Selisihnya adalah jumlah kemunculan, dan menjadi 0 kalau target tidak ada. Menemukan satu target lalu menyebar ke kiri dan kanan bisa memakan n langkah.",
        en: "Find two boundaries: the first index >= target and the first index > target. Their difference is the number of appearances, and it is 0 when target is missing. Finding one target and then spreading left and right can take n steps.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countEqual([]int{2, 3, 3, 3, 8}, 3)", expected: "3" },
          { call: "countEqual([]int{2, 3, 8}, 4)", expected: "0" },
          { call: "countEqual([]int{}, 1)", expected: "0", hidden: true },
          { call: "countEqual([]int{6, 6, 6}, 6)", expected: "3", hidden: true },
          { call: "countEqual([]int{-5, -5, 1}, -5)", expected: "2", hidden: true },
          {
            call: "func() int { xs := make([]int, 10000); for i := range xs { if i < 5000 { xs[i] = 1 } else { xs[i] = 3 } }; total := 0; for q := range 600 { total += countEqual(xs, 1+q%2*2) }; return total }()",
            expected: "3000000",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-binary-search-2-exists",
      prompt: {
        id: "check() mencetak posisi sisip dan apakah target benar-benar ada. Tulis semua output program, satu baris per fmt.Println().",
        en: "check() prints the insert position and whether the target is really there. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [5, 2, 4, 2],
        (int) => [int(2, 9), int(2, 5), int(2, 5), int(1, 3)],
        ([a, up, more, past]) => {
          const b = a + up;
          const c = b + more;
          return {
            explanation: {
              id: `${b} ada, mulai di indeks 1. ${b + 1} tidak ada, dan posisi sisipnya 3, tempat ${c} berada. ${c + past} lebih besar dari semua nilai, jadi posisinya 4. Karena low < len(xs) diperiksa dulu, xs[4] tidak pernah dibaca, sehingga tidak ada panic.`,
              en: `${b} is there, starting at index 1. ${b + 1} is missing, and its insert position is 3, where ${c} sits. ${c + past} is larger than every value, so its position is 4. Because low < len(xs) is checked first, xs[4] is never read, so there is no panic.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func check(xs []int, target int) {
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid
		}
	}
	found := low < len(xs) && xs[low] == target
	fmt.Println(low, found)
}

func main() {
	xs := []int{${a}, ${b}, ${b}, ${c}}
	check(xs, ${b})
	check(xs, ${b + 1})
	check(xs, ${c + past})
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-binary-search-2-grow",
      prompt: {
        id: "Setiap nilai disisipkan di posisi sisipnya. slices.Insert(xs, low, v) mengembalikan slice dengan v tersisip di indeks low. Tulis semua output program, satu baris per fmt.Println().",
        en: "Every value is inserted at its insert position. slices.Insert(xs, low, v) returns the slice with v inserted at index low. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [4, 2, 8, 6],
        (int) => [int(4, 9), int(1, 3), int(1, 9), int(1, 9)],
        (picked) => {
          const values = picked.map((p, i) => p * 4 + i);
          const places = values.map((v, i) => values.slice(0, i).filter((w) => w < v).length);
          return {
            explanation: {
              id: `Posisi sisip sama dengan banyaknya nilai yang sudah ada dan lebih kecil. Untuk ${values.join(", ")} posisinya ${places.join(", ")}. Slice selalu tetap urut, jadi binary search boleh dipakai lagi pada nilai berikutnya.`,
              en: `The insert position equals how many values already there are smaller. For ${values.join(", ")} the positions are ${places.join(", ")}. The slice always stays sorted, so binary search works again for the next value.`,
            },
            task: {
              type: "output",
              code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	xs := []int{}
	for _, v := range []int{${values.join(", ")}} {
		low, high := 0, len(xs)
		for low < high {
			mid := low + (high-low)/2
			if xs[mid] < v {
				low = mid + 1
			} else {
				high = mid
			}
		}
		xs = slices.Insert(xs, low, v)
		fmt.Println(low)
	}
	fmt.Println(xs)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-binary-search-2-below",
      prompt: {
        id: "below() mencari nilai terbesar yang lebih kecil dari target. Tulis semua output program, satu baris per fmt.Println().",
        en: "below() looks for the largest value smaller than target. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [7, 4, 2, 6, 3],
        (int) => [int(3, 9), int(2, 6), int(2, 6), int(2, 6), int(2, 6)],
        ([start, a, b, c, d]) => {
          const xs = [a, b, c, d].reduce((list, gap) => [...list, list[list.length - 1] + gap], [start]);
          return {
            explanation: {
              id: `low berhenti di indeks pertama yang >= target, jadi jawabannya satu di kirinya. Untuk ${xs[2]} hasilnya ${xs[1]}, bukan ${xs[2]}, karena harus lebih kecil. Untuk ${xs[3] + 1} hasilnya ${xs[3]}. Untuk ${xs[0]} tidak ada yang lebih kecil, jadi -1.`,
              en: `low stops at the first index >= target, so the answer is one to its left. For ${xs[2]} the result is ${xs[1]}, not ${xs[2]}, because it must be smaller. For ${xs[3] + 1} it is ${xs[3]}. For ${xs[0]} nothing is smaller, so -1.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func below(xs []int, target int) int {
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid
		}
	}
	if low == 0 {
		return -1
	}
	return xs[low-1]
}

func main() {
	xs := []int{${xs.join(", ")}}
	fmt.Println(below(xs, ${xs[2]}))
	fmt.Println(below(xs, ${xs[3] + 1}))
	fmt.Println(below(xs, ${xs[0]}))
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-binary-search-2-falling",
      prompt: {
        id: "xs urut TURUN. Program mencari indeks pertama yang nilainya <= target. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "xs is sorted in DESCENDING order. The program looks for the first index whose value is <= target. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [5, 3, 4, 2, 3, 5, 2, 3, 0],
        (int) => [int(1, 9), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(0, 3), int(0, 1)],
        ([bottom, a, b, c, d, e, f, pick, extra]) => {
          const xs = [a, b, c, d, e, f].reduce((list, gap) => [list[0] + gap, ...list], [bottom]);
          const at = [1, 2, 4, 5][pick];
          const target = xs[at] + extra;
          return {
            explanation: {
              id: `Di urutan turun, nilai yang terlalu besar ada di kiri, jadi xs[mid] > target membuat low = mid + 1. Kalau tidak, mid mungkin jawabannya, jadi high = mid. Untuk target ${target} keduanya bertemu di indeks ${at}, yang berisi ${xs[at]}.`,
              en: `In descending order the values that are too large are on the left, so xs[mid] > target gives low = mid + 1. Otherwise mid may be the answer, so high = mid. For target ${target} the two meet at index ${at}, which holds ${xs[at]}.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

func main() {
	xs := []int{${xs.join(", ")}}
	target := ${target}
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] > target {
			low = mid + 1
		} else {
			high = mid
		}
	}
	fmt.Println(low)
}`,
              checkpoints: [
                { line: 10, visit: 2, variables: ["mid", "low", "high"] },
                { line: 10, visit: 3, variables: ["mid", "low", "high"] },
                { line: 17, visit: 1, variables: ["low"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-binary-search-2-first-bad",
      prompt: {
        id: "Versi 1 sampai n. Mulai dari firstBad, semua versi rusak. Program mencari versi rusak pertama tanpa slice. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Versions 1 to n. From firstBad on, every version is broken. The program finds the first broken version without a slice. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [80, 23],
        (int) => {
          const n = int(70, 90);
          return [n, int(2, n)];
        },
        ([n, firstBad]) => ({
          explanation: {
            id: `Kondisinya mid >= firstBad: false untuk versi bagus, true mulai dari versi ${firstBad}. Kalau true, mid masih mungkin jawabannya, jadi high = mid. Kalau false, low = mid + 1. Keduanya bertemu di ${firstBad}.`,
            en: `The condition is mid >= firstBad: false for good versions, true from version ${firstBad} on. When it is true, mid may still be the answer, so high = mid. When false, low = mid + 1. The two meet at ${firstBad}.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	n := ${n}
	firstBad := ${firstBad}
	low, high := 1, n
	for low < high {
		mid := low + (high-low)/2
		if mid >= firstBad {
			high = mid
		} else {
			low = mid + 1
		}
	}
	fmt.Println(low)
}`,
            checkpoints: [
              { line: 10, visit: 1, variables: ["mid", "low", "high"] },
              { line: 10, visit: 2, variables: ["mid", "low", "high"] },
              { line: 17, visit: 1, variables: ["low"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-binary-search-2-last-index",
      prompt: {
        id: "xs = []int{4, 8, 8, 8, 11}. lowerBound(xs, t) memberi indeks pertama yang >= t, dan after(xs, t) indeks pertama yang > t.",
        en: "xs = []int{4, 8, 8, 8, 11}. lowerBound(xs, t) gives the first index >= t, and after(xs, t) the first index > t.",
      },
      choices: [
        {
          prompt: { id: "Indeks terakhir nilai 8", en: "Last index of the value 8" },
          options: [
            { id: "after(xs, 8)", en: "after(xs, 8)" },
            { id: "lowerBound(xs, 8) + 1", en: "lowerBound(xs, 8) + 1" },
            { id: "lowerBound(xs, 8) - 1", en: "lowerBound(xs, 8) - 1" },
            { id: "after(xs, 8) - 1", en: "after(xs, 8) - 1" },
          ],
        },
        {
          prompt: { id: "Nilai after(xs, 6) - 1, padahal 6 tidak ada", en: "The value of after(xs, 6) - 1, although 6 is missing" },
          options: [
            { id: "-1", en: "-1" },
            { id: "1", en: "1" },
            { id: "0", en: "0" },
          ],
        },
      ],
      explanation: {
        id: "after(xs, 8) = 4, satu setelah 8 yang terakhir, jadi dikurangi 1. Untuk 6, after(xs, 6) = 1, sehingga hasilnya 0, indeks milik nilai 4. Karena itu kamu tetap harus memeriksa apakah nilai di indeks itu sama dengan target.",
        en: "after(xs, 8) = 4, one past the last 8, so subtract 1. For 6, after(xs, 6) = 1, so the result is 0, the index of the value 4. That is why you still have to check that the value at that index equals the target.",
      },
      task: { type: "choice", answers: [3, 2] },
    },
    {
      ...base,
      id: "go-binary-search-2-skips",
      prompt: {
        id: "Function ini seharusnya mengembalikan indeks pertama yang >= target. Ia menulis high = mid - 1. Apa hasil first([]int{4, 6, 9, 14, 17}, 9)?",
        en: "This function should return the first index >= target. It writes high = mid - 1. What is the result of first([]int{4, 6, 9, 14, 17}, 9)?",
      },
      code: `package main

import "fmt"

func first(xs []int, target int) int {
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] < target {
			low = mid + 1
		} else {
			high = mid - 1
		}
	}
	return low
}

func main() {
	fmt.Println(first([]int{4, 6, 9, 14, 17}, 9))
}`,
      choices: [
        {
          prompt: { id: "Hasil", en: "Result" },
          options: [
            { id: "Loop tidak pernah selesai", en: "The loop never ends" },
            { id: "2", en: "2" },
            { id: "1", en: "1" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "mid = 2 sudah bernilai 9, tetapi high = mid - 1 = 1 membuang jawabannya dari rentang. Setelah itu low menjadi 1 dan loop selesai. Di pola ini mid yang mungkin benar harus dipertahankan dengan high = mid.",
        en: "mid = 2 already holds 9, but high = mid - 1 = 1 throws the answer out of the range. Then low becomes 1 and the loop ends. In this pattern a mid that may be right has to be kept with high = mid.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-binary-search-2-in-range",
      prompt: {
        id: "xs urut naik dan boleh punya nilai ganda. Tulis countInRange(xs, minValue, maxValue) yang mengembalikan banyaknya elemen dari minValue sampai maxValue, keduanya termasuk. Jika minValue > maxValue, hasilnya 0. Jangan ubah xs. Waktunya harus O(log n): test besar memanggilnya berkali-kali.",
        en: "xs is sorted in ascending order and may have repeated values. Write countInRange(xs, minValue, maxValue), which returns how many elements lie from minValue to maxValue, both included. If minValue > maxValue, the result is 0. Do not change xs. It must run in O(log n) time: a large test calls it many times.",
      },
      starter: `func countInRange(xs []int, minValue int, maxValue int) int {
	return 0
}`,
      solution: `func boundary(xs []int, target int, skipEqual bool) int {
	low, high := 0, len(xs)
	for low < high {
		mid := low + (high-low)/2
		if xs[mid] < target || (skipEqual && xs[mid] == target) {
			low = mid + 1
		} else {
			high = mid
		}
	}
	return low
}

func countInRange(xs []int, minValue int, maxValue int) int {
	if minValue > maxValue {
		return 0
	}
	return boundary(xs, maxValue, true) - boundary(xs, minValue, false)
}`,
      explanation: {
        id: "Batas kiri adalah indeks pertama >= minValue, dan batas kanan indeks pertama > maxValue. Selisihnya adalah jumlah elemen di antaranya. Kedua nilai batas tidak perlu ada di xs.",
        en: "The left boundary is the first index >= minValue, and the right one is the first index > maxValue. Their difference is the number of elements between them. Neither limit value has to be in xs.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countInRange([]int{1, 6, 6, 9, 12}, 6, 9)", expected: "3" },
          { call: "countInRange([]int{1, 6, 6, 9, 12}, 7, 8)", expected: "0" },
          { call: "countInRange([]int{}, 1, 9)", expected: "0", hidden: true },
          { call: "countInRange([]int{3, 4, 9}, 9, 3)", expected: "0", hidden: true },
          { call: "countInRange([]int{3, 4, 9}, -2, 60)", expected: "3", hidden: true },
          {
            call: "func() int { xs := make([]int, 10000); for i := range xs { xs[i] = i }; total := 0; for q := range 600 { total += countInRange(xs, q, 9999-q) }; return total }()",
            expected: "5640600",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-binary-search-2-stairs",
      prompt: {
        id: "Tangga dengan k anak tangga memakai 1 + 2 + ... + k = k * (k + 1) / 2 balok. Tulis smallestSteps(n) yang mengembalikan k terkecil dengan balok minimal n, untuk 0 ≤ n ≤ 10000. Cari batasnya dengan binary search pada k.",
        en: "Stairs with k steps use 1 + 2 + ... + k = k * (k + 1) / 2 blocks. Write smallestSteps(n), which returns the smallest k that uses at least n blocks, for 0 ≤ n ≤ 10000. Find the boundary with binary search over k.",
      },
      starter: `func smallestSteps(n int) int {
	return 0
}`,
      solution: `func smallestSteps(n int) int {
	low, high := 0, n
	for low < high {
		mid := low + (high-low)/2
		if mid*(mid+1)/2 < n {
			low = mid + 1
		} else {
			high = mid
		}
	}
	return low
}`,
      explanation: {
        id: "Kondisi balok >= n bernilai false untuk k kecil, lalu true terus. Jadi ada satu batas yang bisa dicari tanpa slice. k = n selalu cukup, sehingga high = n aman.",
        en: "The condition blocks >= n is false for small k and then stays true. So there is one boundary that can be found without a slice. k = n is always enough, so high = n is safe.",
      },
      task: {
        type: "code",
        tests: [
          { call: "smallestSteps(21)", expected: "6" },
          { call: "smallestSteps(22)", expected: "7" },
          { call: "smallestSteps(0)", expected: "0", hidden: true },
          { call: "smallestSteps(1)", expected: "1", hidden: true },
          { call: "smallestSteps(2)", expected: "2", hidden: true },
          { call: "smallestSteps(10000)", expected: "141", hidden: true },
        ],
      },
    },
  ],
};

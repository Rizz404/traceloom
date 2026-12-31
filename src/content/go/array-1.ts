import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "array-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const array1: LevelContent = {
  lesson: {
    level: "array-1",
    sections: [
      {
        title: { id: "Deretan loker bernomor", en: "A row of numbered lockers" },
        body: {
          id: "Bayangkan deretan loker bernomor. Setiap loker menyimpan satu barang, dan kamu bisa langsung membuka loker nomor tertentu tanpa membuka yang lain.\n\nDi Go, deretan seperti itu ada dua jenis. Array punya panjang tetap yang menjadi bagian dari type-nya, misalnya `[3]string`. Slice, ditulis `[]string`, panjangnya bisa berubah dan paling sering dipakai. Semua elemennya punya type yang sama.\n\nSetiap posisi punya nomor yang disebut index. Index dimulai dari 0, bukan 1. `len(colors)` memberi banyaknya elemen, jadi index terakhir adalah `len(colors) - 1`. Membaca slice di luar jangkauan, misalnya `colors[3]` saat isinya tiga, menghentikan program dengan panic `index out of range`.",
          en: "Picture a row of numbered lockers. Each locker holds one thing, and you can open a certain locker directly without opening the others.\n\nGo has two kinds of such rows. An array has a fixed length that is part of its type, for example `[3]string`. A slice, written `[]string`, can change its length and is used most often. All its elements have the same type.\n\nEach position has a number called an index. Indexes start at 0, not 1. `len(colors)` gives the number of elements, so the last index is `len(colors) - 1`. Reading a slice out of range, such as `colors[3]` when it holds three, stops the program with an `index out of range` panic.",
        },
        code: `package main

import "fmt"

func main() {
	colors := []string{"red", "green", "blue"}
	fmt.Println(colors[0])
	fmt.Println(len(colors))
	fmt.Println(colors[len(colors)-1])
}`,
      },
      {
        title: { id: "Membuat, mengubah, dan menelusuri", en: "Creating, updating and traversing" },
        body: {
          id: "`make([]int, 3)` membuat slice dengan tiga elemen yang semuanya 0. Nilai awal ini disebut zero value.\n\nUntuk mengubah sebuah elemen, tulis index-nya di sisi kiri, misalnya `values[1] = 8`. Elemen lain tidak berubah. `fmt.Println(values)` mencetak isinya seperti `[0 8 0]`, tanpa koma.\n\nTraversal berarti mengunjungi elemen satu per satu. `for i, value := range values` memberi index dan nilainya. Jika index tidak dipakai, tulis `_` sebagai gantinya, karena variabel yang tidak dipakai membuat program gagal dikompilasi.",
          en: "`make([]int, 3)` creates a slice of three elements that are all 0. This starting value is called the zero value.\n\nTo change an element, put its index on the left side, for example `values[1] = 8`. The other elements do not change. `fmt.Println(values)` prints the contents like `[0 8 0]`, without commas.\n\nTraversal means visiting the elements one by one. `for i, value := range values` gives the index and the value. If you do not use the index, write `_` instead, because an unused variable stops the program from compiling.",
        },
        code: `package main

import "fmt"

func main() {
	values := make([]int, 3)
	values[1] = 8
	fmt.Println(values)
	for _, value := range values {
		fmt.Println(value)
	}
}`,
      },
      {
        title: { id: "Contoh trace: continue dan break", en: "Worked trace: continue and break" },
        body: {
          id: "`continue` melompat langsung ke putaran berikutnya. `break` mengakhiri loop. Posisi `fmt.Println` terhadap keduanya menentukan apakah baris itu berjalan.\n\nPada index 0, `n` bernilai 2. Baris 8 salah, baris 11 mencetak `start 2`, baris 12 salah, lalu baris 15 mencetak `end 2`.\n\nPada index 1, `n` bernilai 5. Baris 8 benar, jadi `continue` melewati sisa putaran. Pada index 2, `n` bernilai 9. Baris 11 mencetak `start 9` dulu, baru baris 13 menghentikan loop. Elemen terakhir tidak pernah dibaca, lalu baris 17 mencetak `done`.",
          en: "`continue` jumps straight to the next round. `break` ends the loop. Where an `fmt.Println` sits compared to these two decides whether it runs.\n\nAt index 0, `n` is 2. Line 8 is false, line 11 prints `start 2`, line 12 is false, then line 15 prints `end 2`.\n\nAt index 1, `n` is 5. Line 8 is true, so `continue` skips the rest of the round. At index 2, `n` is 9. Line 11 prints `start 9` first, and only then line 13 stops the loop. The last element is never read, then line 17 prints `done`.",
        },
        code: `package main

import "fmt"

func main() {
	values := []int{2, 5, 9, 4}
	for _, n := range values {
		if n == 5 {
			continue
		}
		fmt.Println("start", n)
		if n == 9 {
			break
		}
		fmt.Println("end", n)
	}
	fmt.Println("done")
}`,
      },
      {
        title: { id: "Biaya akses dan pencarian", en: "Cost of access and search" },
        body: {
          id: "Membaca `values[i]` adalah O(1). Komputer menghitung posisi elemen dari index, jadi slice berisi 10 atau satu juta elemen dibaca sama cepatnya.\n\nMencari sebuah nilai berbeda. Kamu harus memeriksa elemen satu per satu. Jika nilainya ada di akhir atau tidak ada sama sekali, semua `n` elemen diperiksa. Jadi kasus terburuknya O(n).",
          en: "Reading `values[i]` is O(1). The computer computes the position of an element from its index, so a slice with 10 or a million elements is read equally fast.\n\nSearching for a value is different. You have to check the elements one by one. If the value is at the end or not there at all, all `n` elements are checked. So the worst case is O(n).",
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: menganggap elemen pertama ada di index 1. Kedua: membaca `values[len(values)]`, yang selalu berada di luar jangkauan. Ketiga: tertukar antara index `i` dan nilai `values[i]`. `for i := range values` hanya memberi index, bukan nilai.\n\nSaat menelusuri loop, buat tabel berisi `i`, `values[i]`, dan variabel yang berubah. Tandai setiap `continue` dan `break`, lalu cek `fmt.Println` mana yang ada sebelum dan sesudahnya.",
          en: "First mistake: thinking the first element is at index 1. Second: reading `values[len(values)]`, which is always out of range. Third: mixing up the index `i` and the value `values[i]`. `for i := range values` gives only the index, not the value.\n\nWhen you trace a loop, make a table with `i`, `values[i]` and the variables that change. Mark every `continue` and `break`, then check which `fmt.Println` calls come before and after them.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-array-1-index-basics",
      prompt: predict,
      explanation: {
        id: "Index dimulai dari 0, jadi `fruits[1]` adalah banana dan `fruits[len(fruits)-1]` adalah elemen terakhir, kiwi. Mengganti `fruits[0]` tidak mengubah `len`. Slice `int` baru dari `make` berisi 0 di setiap posisi, bukan kosong. Kesalahan umum adalah menganggap index pertama itu 1.",
        en: "Indexes start at 0, so `fruits[1]` is banana and `fruits[len(fruits)-1]` is the last element, kiwi. Replacing `fruits[0]` does not change `len`. A new `int` slice from `make` holds 0 at every position, it is not empty. The common mistake is to think the first index is 1.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	fruits := []string{"apple", "banana", "cherry", "kiwi"}
	fmt.Println(fruits[1])
	fmt.Println(fruits[len(fruits)-1])
	fruits[0] = "mango"
	fmt.Println(fruits[0], len(fruits))
	counts := make([]int, 3)
	fmt.Println(counts[2])
}`,
      },
    },
    {
      ...base,
      id: "go-array-1-running-total",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      ...varying(
        [3, 2, 6],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Setiap putaran menimpa \`data[i]\` dengan jumlahnya dan elemen sebelumnya. Elemen sebelumnya sudah diperbarui, jadi putaran kedua memakai ${a + b}, bukan ${b}. Di situlah banyak orang salah hitung.`,
            en: `Each round overwrites \`data[i]\` with its sum with the element before it. That element was already updated, so the second round uses ${a + b}, not ${b}. This is where many people miscount.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	data := []int{${a}, ${b}, ${c}}
	for i := 1; i < len(data); i++ {
		data[i] = data[i] + data[i-1]
	}
	fmt.Println(data[2])
}`,
            checkpoints: [
              { line: 8, visit: 1, variables: ["i", "data"] },
              { line: 8, visit: 2, variables: ["i", "data"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-1-loop-control",
      prompt: predict,
      ...varying(
        [4, -2, 7, 9],
        (int) => [int(1, 3), int(-9, -1), int(4, 6), int(7, 9)],
        ([a, negative, b, last]) => ({
          explanation: {
            id: `Untuk ${negative}, \`continue\` melompati kedua \`fmt.Println\`. Untuk 0, baris see berjalan dulu karena ada sebelum \`break\`, tetapi baris ok tidak. Angka ${last} tidak pernah diperiksa, dan done tetap dicetak karena ada di luar loop.`,
            en: `For ${negative}, \`continue\` skips both \`fmt.Println\` calls. For 0, the see line runs first because it comes before \`break\`, but the ok line does not. The ${last} is never checked, and done is still printed because it is outside the loop.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	nums := []int{${a}, ${negative}, ${b}, 0, ${last}}
	for i, n := range nums {
		if n < 0 {
			continue
		}
		fmt.Println("see", n)
		if n == 0 {
			break
		}
		fmt.Println("ok", i)
	}
	fmt.Println("done")
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-1-backward",
      prompt: predict,
      explanation: {
        id: "Kondisi `i > 0` membuat loop berhenti sebelum index 0, jadi huruf p terlewat dan `word` berisi srq. Loop tidak mengubah slice, sehingga `fmt.Println(letters)` mencetak keempat elemen dalam urutan asal. Untuk ikut membaca index 0, kondisinya harus `i >= 0`.",
        en: "The condition `i > 0` stops the loop before index 0, so the letter p is missed and `word` is srq. The loop does not change the slice, so `fmt.Println(letters)` prints all four elements in their original order. To read index 0 too, the condition must be `i >= 0`.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	letters := []string{"p", "q", "r", "s"}
	word := ""
	for i := len(letters) - 1; i > 0; i-- {
		word += letters[i]
	}
	fmt.Println(word)
	fmt.Println(letters[len(letters)-1])
	fmt.Println(letters)
}`,
      },
    },
    {
      ...base,
      id: "go-array-1-cost",
      prompt: {
        id: "Sebuah slice berisi n angka acak. n bisa sangat besar. Pilih biaya waktu terburuk untuk tiap operasi.",
        en: "A slice holds n numbers in random order. n can be very large. Pick the worst-case time cost of each operation.",
      },
      choices: [
        {
          prompt: { id: "Membaca `values[n-1]`", en: "Reading `values[n-1]`" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
        {
          prompt: { id: "Mencari angka 7 dengan loop", en: "Searching for the number 7 with a loop" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
      ],
      explanation: {
        id: "Posisi sebuah index bisa dihitung langsung, jadi membaca elemen terakhir sama cepatnya dengan elemen pertama. Mencari nilai berarti memeriksa elemen satu per satu, dan pada kasus terburuk semua n elemen diperiksa.",
        en: "The position of an index can be computed directly, so reading the last element is as fast as reading the first. Searching for a value means checking elements one by one, and in the worst case all n are checked.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "go-array-1-last-position",
      prompt: {
        id: "Tulis `lastPosition(values, target)` yang mengembalikan index terakhir tempat `target` muncul di `values`, atau -1 jika tidak ada. Slice bisa kosong. Gunakan loop.",
        en: "Write `lastPosition(values, target)`, which returns the last index where `target` appears in `values`, or -1 if it does not appear. The slice may be empty. Use a loop.",
      },
      starter: `func lastPosition(values []int, target int) int {
	return 0
}`,
      solution: `func lastPosition(values []int, target int) int {
	for i := len(values) - 1; i >= 0; i-- {
		if values[i] == target {
			return i
		}
	}
	return -1
}`,
      explanation: {
        id: "Menelusuri dari belakang membuat temuan pertama otomatis menjadi index terakhir. Kondisinya harus `i >= 0` supaya index 0 ikut diperiksa, dan `return -1` harus berada di luar loop.",
        en: "Walking from the back makes the first hit the last index. The condition must be `i >= 0` so that index 0 is checked too, and `return -1` must be outside the loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "lastPosition([]int{5, 2, 5, 1}, 5)", expected: "2" },
          { call: "lastPosition([]int{1, 2, 3}, 9)", expected: "-1" },
          { call: "lastPosition([]int{}, 1)", expected: "-1", hidden: true },
          { call: "lastPosition([]int{8, 3}, 8)", expected: "0", hidden: true },
          { call: "lastPosition([]int{4, 4, 4}, 4)", expected: "2", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-array-1-picked-index",
      prompt: predict,
      ...varying(
        [27, 39, 64, 81, 0, 3],
        (int) => [int(10, 30), int(31, 50), int(51, 70), int(71, 99), int(0, 3), int(1, 3)],
        ([a, b, c, d, p, step]) => {
          const scores = [a, b, c, d];
          const q = (p + step) % 4;
          return {
            explanation: {
              id: `\`picks[0]\` berisi ${p}, jadi baris pertama output adalah \`scores[${p}]\`, yaitu ${scores[p]}. \`picks[1]\` berisi ${q}, jadi baris kedua adalah ${scores[q]}. Baris terakhir membaca \`picks[1]\` sendiri, sehingga yang tercetak ${q}, bukan elemen \`scores\`.`,
              en: `\`picks[0]\` holds ${p}, so the first output line is \`scores[${p}]\`, which is ${scores[p]}. \`picks[1]\` holds ${q}, so the second line is ${scores[q]}. The last line reads \`picks[1]\` itself, so it prints ${q}, not an element of \`scores\`.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	scores := []int{${a}, ${b}, ${c}, ${d}}
	picks := []int{${p}, ${q}}
	fmt.Println(scores[picks[0]])
	fmt.Println(scores[picks[1]])
	fmt.Println(picks[len(picks)-1])
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-array-1-loop-variable",
      prompt: predict,
      ...varying(
        [8, 4, 3],
        (int) => [int(2, 9), int(2, 9), int(2, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`n\` hanya menerima salinan nilai, jadi mengubah \`n\` tidak mengubah slice. Baris pertama output tetap \`[${a} ${b} ${c}]\`. Loop kedua menulis lewat \`nums[i]\`, sehingga setiap elemen benar-benar naik 1.`,
            en: `\`n\` only receives a copy of the value, so changing \`n\` does not change the slice. The first output line is still \`[${a} ${b} ${c}]\`. The second loop writes through \`nums[i]\`, so every element really goes up by 1.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	nums := []int{${a}, ${b}, ${c}}
	for _, n := range nums {
		n = n * 10
		_ = n
	}
	fmt.Println(nums)
	for i := range nums {
		nums[i] = nums[i] + 1
	}
	fmt.Println(nums)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-1-write-past-end",
      prompt: { id: "Kali ini program menulis ke index yang belum ada. Apa yang terjadi?", en: "This time the program writes to an index that does not exist yet. What happens?" },
      code: `package main

import "fmt"

func main() {
	seats := []int{5, 8}
	seats[0] = 3
	seats[2] = 1
	fmt.Println(len(seats))
}`,
      choices: [
        {
          prompt: { id: "Hasil", en: "Result" },
          options: [
            { id: "Mencetak 3", en: "Prints 3" },
            { id: "Mencetak 2", en: "Prints 2" },
            { id: "Panic di baris 8", en: "Panic on line 8" },
            { id: "Error kompilasi", en: "Compile error" },
          ],
        },
      ],
      explanation: {
        id: "`len` slice ini 2, jadi index yang ada hanya 0 dan 1. Kompilasi berhasil, tetapi baris 8 program menulis ke index 2 dan menimbulkan panic `index out of range`. Menulis lewat index tidak pernah memperpanjang slice.",
        en: "The `len` of this slice is 2, so the only indexes are 0 and 1. It compiles, but line 8 of the program writes to index 2 and raises an `index out of range` panic. Writing through an index never makes a slice longer.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-array-1-swap",
      prompt: predict,
      ...varying(
        [43, 90],
        (int) => [int(10, 49), int(50, 99)],
        ([a, b]) => ({
          explanation: {
            id: `Di \`pair\`, penugasan pertama menimpa ${a} dengan ${b}. Penugasan berikutnya menyalin ${b} kembali, jadi hasilnya ${b} ${b}. Di \`other\`, nilai ${a} disimpan dulu di \`keep\`, sehingga hasilnya benar-benar tertukar: ${b} ${a}.`,
            en: `In \`pair\`, the first assignment overwrites ${a} with ${b}. The next one copies ${b} back, so the result is ${b} ${b}. In \`other\`, ${a} is saved in \`keep\` first, so the values are really swapped: ${b} ${a}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	pair := []int{${a}, ${b}}
	pair[0] = pair[1]
	pair[1] = pair[0]
	fmt.Println(pair[0], pair[1])
	other := []int{${a}, ${b}}
	keep := other[0]
	other[0] = other[1]
	other[1] = keep
	fmt.Println(other[0], other[1])
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-1-shift-left",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      ...varying(
        [9, 16, 22, 31],
        (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Setiap putaran menyalin elemen di kanan ke index \`i\`. Nilai ${a} hilang di putaran pertama. Elemen terakhir tidak ditimpa apa pun, jadi ${d} muncul dua kali di akhir.`,
            en: `Each round copies the element on the right into index \`i\`. The value ${a} is lost in the first round. Nothing overwrites the last element, so ${d} appears twice at the end.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	data := []int{${a}, ${b}, ${c}, ${d}}
	for i := 0; i < len(data)-1; i++ {
		data[i] = data[i+1]
	}
	fmt.Println(data[0], data[3])
}`,
            checkpoints: [
              { line: 8, visit: 1, variables: ["i", "data"] },
              { line: 8, visit: 2, variables: ["i", "data"] },
              { line: 8, visit: 3, variables: ["i", "data"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-1-best-index",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [5, 9, 2, 14],
        (int) => [int(4, 6), int(7, 9), int(1, 3), int(10, 15)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `\`best\` menyimpan index, bukan nilai. Ia menjadi 1 karena ${b} lebih besar dari ${a}, tetap 1 saat bertemu nilai ${c}, lalu menjadi 3 karena ${d} lebih besar dari ${b}. \`high\` selalu diambil dari \`data[best]\`.`,
            en: `\`best\` stores an index, not a value. It becomes 1 because ${b} is bigger than ${a}, stays 1 at the value ${c}, then becomes 3 because ${d} is bigger than ${b}. \`high\` is always taken from \`data[best]\`.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	data := []int{${a}, ${b}, ${c}, ${d}}
	best := 0
	high := data[0]
	for i := 1; i < len(data); i++ {
		if data[i] > data[best] {
			best = i
		}
		high = data[best]
	}
	fmt.Println(best, high)
}`,
            checkpoints: [
              { line: 13, visit: 1, variables: ["i", "best", "high"] },
              { line: 13, visit: 2, variables: ["i", "best", "high"] },
              { line: 13, visit: 3, variables: ["i", "best", "high"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-1-value-or",
      prompt: {
        id: "Tulis `valueOr(values, index, fallback)` yang mengembalikan elemen di index `index`. Kalau index itu di luar slice, termasuk angka negatif, kembalikan `fallback`. Slice bisa kosong.",
        en: "Write `valueOr(values, index, fallback)`, which returns the element at `index`. If that index is outside the slice, negative numbers included, return `fallback`. The slice may be empty.",
      },
      starter: `func valueOr(values []int, index int, fallback int) int {
	return values[index]
}`,
      solution: `func valueOr(values []int, index int, fallback int) int {
	if index >= 0 && index < len(values) {
		return values[index]
	}
	return fallback
}`,
      explanation: {
        id: "Index yang sah hanya 0 sampai `len(values)` - 1, jadi periksa kedua batas sebelum membaca. Kesalahan umum adalah memakai `index <= len(values)`, atau lupa index negatif.",
        en: "The only valid indexes are 0 to `len(values)` - 1, so check both limits before reading. Common mistakes are using `index <= len(values)` or forgetting negative indexes.",
      },
      task: {
        type: "code",
        tests: [
          { call: "valueOr([]int{4, 8, 6}, 1, 0)", expected: "8" },
          { call: "valueOr([]int{4, 8, 6}, 3, -1)", expected: "-1" },
          { call: "valueOr([]int{4, 8, 6}, -1, 0)", expected: "0", hidden: true },
          { call: "valueOr([]int{}, 0, 7)", expected: "7", hidden: true },
          { call: "valueOr([]int{4, 8, 6}, 0, 9)", expected: "4", hidden: true },
          { call: "valueOr([]int{4, 8, 6}, 2, 9)", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-array-1-reverse-twice",
      prompt: {
        id: "Kode ini ingin membalik urutan slice. `len(values)-1-i` adalah index pasangan dari `i`, dihitung dari belakang.",
        en: "This code tries to reverse a slice. `len(values)-1-i` is the partner of index `i`, counted from the back.",
      },
      code: `package main

import "fmt"

func main() {
	values := []int{1, 2, 3, 4}
	for i := 0; i < len(values); i++ {
		j := len(values) - 1 - i
		temp := values[i]
		values[i] = values[j]
		values[j] = temp
	}
	fmt.Println(values[0], values[3])
}`,
      choices: [
        {
          prompt: { id: "Output program", en: "Program output" },
          options: [
            { id: "4 1", en: "4 1" },
            { id: "1 4", en: "1 4" },
            { id: "4 4", en: "4 4" },
            { id: "1 1", en: "1 1" },
          ],
        },
        {
          prompt: { id: "Kondisi loop yang membalik slice dengan benar", en: "Loop condition that reverses the slice correctly" },
          options: [
            { id: "`i < len(values)-1`", en: "`i < len(values)-1`" },
            { id: "`i < len(values)/2`", en: "`i < len(values)/2`" },
            { id: "`i <= len(values)/2`", en: "`i <= len(values)/2`" },
          ],
        },
      ],
      explanation: {
        id: "Setiap pasangan ditukar dua kali: sekali dari sisi kiri, sekali lagi dari sisi kanan. Jadi slice kembali seperti semula. Cukup telusuri setengah slice, yaitu `i < len(values)/2`.",
        en: "Every pair is swapped twice: once from the left side and again from the right. So the slice ends up as it started. Walk only half the slice, `i < len(values)/2`.",
      },
      task: { type: "choice", answers: [1, 1] },
    },
    {
      ...base,
      id: "go-array-1-count-rises",
      prompt: {
        id: "`countRises(values)` harus menghitung berapa elemen yang lebih besar dari elemen tepat sebelumnya. Slice kosong atau berisi satu elemen menghasilkan 0. Kode ini salah hitung. Perbaiki.",
        en: "`countRises(values)` must count the elements that are bigger than the element right before them. An empty slice or one with a single element gives 0. This code miscounts. Fix it.",
      },
      starter: `func countRises(values []int) int {
	count := 0
	for i := 1; i < len(values)-1; i++ {
		if values[i] > values[i-1] {
			count++
		}
	}
	return count
}`,
      solution: `func countRises(values []int) int {
	count := 0
	for i := 1; i < len(values); i++ {
		if values[i] > values[i-1] {
			count++
		}
	}
	return count
}`,
      explanation: {
        id: "Loop mulai dari 1 karena elemen pertama tidak punya elemen sebelumnya. Batasnya harus `i < len(values)`. Dengan `len(values)-1`, elemen terakhir tidak pernah diperiksa.",
        en: "The loop starts at 1 because the first element has nothing before it. The limit must be `i < len(values)`. With `len(values)-1`, the last element is never checked.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countRises([]int{1, 3, 2, 5})", expected: "2" },
          { call: "countRises([]int{5, 5, 5})", expected: "0" },
          { call: "countRises([]int{})", expected: "0", hidden: true },
          { call: "countRises([]int{2})", expected: "0", hidden: true },
          { call: "countRises([]int{1, 2})", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

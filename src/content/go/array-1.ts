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
  ],
};

import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "array-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const array2: LevelContent = {
  lesson: {
    level: "array-2",
    sections: [
      {
        title: { id: "Antrean orang", en: "A line of people" },
        body: {
          id: "Bayangkan antrean dengan nomor posisi. Kalau seseorang datang di belakang, yang lain diam saja. Kalau seseorang menyelip di depan, semua orang harus mundur satu posisi.\n\n`append(line, x)` mengembalikan slice dengan `x` di akhir. Hasilnya harus disimpan: `line = append(line, x)`. Untuk menambah di depan, buat slice baru lalu tempelkan yang lama: `append([]string{x}, line...)`. Tanda `...` memasukkan semua elemennya satu per satu.\n\nUntuk membuang elemen, potong slice-nya. `line[1:]` berisi elemen dari index 1 sampai akhir, dan `line[:len(line)-1]` berisi semua kecuali yang terakhir. Menambah di akhir rata-rata O(1). Menambah di depan menggeser semua elemen, jadi O(n).",
          en: "Picture a line with numbered positions. If someone arrives at the back, the others stay put. If someone squeezes in at the front, everyone has to move back one position.\n\n`append(line, x)` returns a slice with `x` at the end. You must store the result: `line = append(line, x)`. To add at the front, make a new slice and attach the old one: `append([]string{x}, line...)`. The `...` passes all its elements one by one.\n\nTo remove elements, cut the slice. `line[1:]` holds the elements from index 1 to the end, and `line[:len(line)-1]` holds everything except the last one. Adding at the end is O(1) on average. Adding at the front moves every element, so it is O(n).",
        },
        code: `package main

import "fmt"

func main() {
	line := []string{"B"}
	line = append(line, "C")
	line = append([]string{"A"}, line...)
	fmt.Println(line)
	first := line[0]
	line = line[1:]
	last := line[len(line)-1]
	line = line[:len(line)-1]
	fmt.Println(first, last)
	fmt.Println(line)
}`,
      },
      {
        title: { id: "Potongan berbagi array", en: "Slices share an array" },
        body: {
          id: "Slice menyimpan elemennya di sebuah array di belakang layar. `nums[start:end]` membuat slice dari index `start` sampai sebelum `end`, tanpa menyalin. Mengubah elemen lewat potongan itu juga mengubah `nums`.\n\nUntuk membuang elemen di tengah, tulis `append(nums[:i], nums[i+1:]...)`. Elemen di kanan digeser ke kiri di dalam array yang sama. Untuk salinan yang berdiri sendiri, buat slice baru dengan `make`, lalu pakai `copy(baru, lama)`.\n\nHati-hati saat membuang elemen di dalam loop yang berjalan maju. Elemen berikutnya pindah ke index `i`, lalu `i++` melewatinya. Cara paling mudah: telusuri dari belakang.",
          en: "A slice keeps its elements in an array behind the scenes. `nums[start:end]` makes a slice from index `start` up to but not including `end`, without copying. Changing an element through that piece also changes `nums`.\n\nTo remove an element in the middle, write `append(nums[:i], nums[i+1:]...)`. The elements on the right move left inside the same array. For an independent copy, make a new slice with `make`, then use `copy(new, old)`.\n\nBe careful when you remove elements inside a forward loop. The next element moves to index `i`, and `i++` skips it. The easiest fix is to walk from the back.",
        },
      },
      {
        title: { id: "Contoh trace: dua nama, satu array", en: "Worked trace: two names, one array" },
        body: {
          id: "Baris 7 menyalin slice `a` ke `b`, tetapi keduanya memakai array yang sama. Baris 8 membuat slice baru, dan baris 9 menyalin isinya.\n\nBaris 10 mengubah elemen lewat `b`. Perubahan itu terlihat dari `a`. Baris 11 mengubah `c`, yang berdiri sendiri. Karena itu baris 12 mencetak `[7 2]` dan baris 13 mencetak `[1 9]`.\n\nMengirim slice ke function sama saja. Mengubah elemennya terlihat oleh pemanggil. Tetapi hasil `append` yang disimpan di parameter tidak mengubah panjang slice milik pemanggil. Array seperti `[2]int` berbeda: tanda `=` menyalin seluruh isinya.",
          en: "Line 7 copies the slice `a` into `b`, but both use the same array. Line 8 makes a new slice, and line 9 copies the contents into it.\n\nLine 10 changes an element through `b`. That change is visible through `a`. Line 11 changes `c`, which stands on its own. So line 12 prints `[7 2]` and line 13 prints `[1 9]`.\n\nPassing a slice to a function is the same. Changing its elements is visible to the caller. But an `append` result stored in the parameter does not change the length of the caller's slice. An array such as `[2]int` is different: `=` copies all of it.",
        },
        code: `package main

import "fmt"

func main() {
	a := []int{1, 2}
	b := a
	c := make([]int, len(a))
	copy(c, a)
	b[0] = 7
	c[1] = 9
	fmt.Println(a)
	fmt.Println(c)
}`,
      },
      {
        title: { id: "Salinan dangkal", en: "Shallow copies" },
        body: {
          id: "Slice 2D seperti `[][]int` adalah slice yang elemennya slice lagi. `grid[1][0]` berarti baris 1, kolom 0.\n\n`copy` hanya menyalin satu lapisan. Slice luarnya baru, tetapi slice di dalamnya masih memakai array yang sama. Di sini `other[0]` dan `grid[0]` berbagi isi, sedangkan `other[1] = []int{9}` hanya mengganti isi slot pada slice luar `other`.\n\nUntuk salinan penuh, salin juga setiap baris dengan `make` dan `copy`.",
          en: "A 2D slice such as `[][]int` is a slice whose elements are slices. `grid[1][0]` means row 1, column 0.\n\n`copy` copies only one layer. The outer slice is new, but the inner slices still use the same arrays. Here `other[0]` and `grid[0]` share their contents, while `other[1] = []int{9}` only replaces a slot in the outer slice of `other`.\n\nFor a full copy, copy every row too with `make` and `copy`.",
        },
        code: `package main

import "fmt"

func main() {
	grid := [][]int{{1}, {2}}
	other := make([][]int, len(grid))
	copy(other, grid)
	other[0][0] = 5
	other[1] = []int{9}
	fmt.Println(grid[0])
	fmt.Println(grid[1])
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Ujung belakang murah, menambah di depan mahal. Memotong slice tidak menyalin, `copy` menyalin satu lapisan. Tanda `=` pada slice tidak menyalin elemennya.\n\nSaat menelusuri, gambar setiap array sebagai kotak, lalu tarik panah dari setiap nama ke bagian yang dilihatnya. Dua panah ke satu kotak berarti satu perubahan terlihat dari dua nama.",
          en: "The back end is cheap, adding at the front is costly. Cutting a slice does not copy, `copy` copies one layer. The `=` sign on a slice does not copy its elements.\n\nWhen you trace, draw each array as a box, then draw an arrow from each name to the part it sees. Two arrows to one box means one change is visible through two names.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-array-2-both-ends",
      prompt: predict,
      explanation: {
        id: "`append(line, 7)` menambah di akhir, dan `append([]int{4}, line...)` menaruh 4 di depan. Jadi `a` adalah 7 dan `b` adalah 4. Setelah kedua potongan, slice berisi 5 dan 6. `append` terakhir membuat panjangnya 3.",
        en: "`append(line, 7)` adds at the end, and `append([]int{4}, line...)` puts 4 at the front. So `a` is 7 and `b` is 4. After both cuts the slice holds 5 and 6. The last `append` makes the length 3.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	line := []int{5, 6}
	line = append(line, 7)
	line = append([]int{4}, line...)
	a := line[len(line)-1]
	line = line[:len(line)-1]
	b := line[0]
	line = line[1:]
	fmt.Println(a, b)
	fmt.Println(line)
	line = append(line, 8)
	fmt.Println(len(line))
}`,
      },
    },
    {
      ...base,
      id: "go-array-2-front-cost",
      prompt: {
        id: "Slice `items` berisi n elemen. `slices.Insert(items, i, x)` menyisipkan `x` di index `i`. Mana yang perlu memindahkan semua elemen lama ke index baru?",
        en: "The slice `items` holds n elements. `slices.Insert(items, i, x)` inserts `x` at index `i`. Which statement has to move all the old elements to new indexes?",
      },
      choices: [
        {
          prompt: { id: "Perintah", en: "Statement" },
          options: [
            { id: "`items = append(items, 0)`", en: "`items = append(items, 0)`" },
            { id: "`items = items[:len(items)-1]`", en: "`items = items[:len(items)-1]`" },
            { id: "`items = slices.Insert(items, 0, 0)`", en: "`items = slices.Insert(items, 0, 0)`" },
            { id: "`items[0] = 0`", en: "`items[0] = 0`" },
          ],
        },
      ],
      explanation: {
        id: "Menyisipkan di index 0 membuat setiap elemen lama harus pindah satu posisi. Biayanya O(n). `append` menambah di akhir, memotong elemen terakhir tidak memindahkan apa pun, dan `items[0] = 0` hanya menimpa satu nilai.",
        en: "Inserting at index 0 forces every old element to move one position. It costs O(n). `append` adds at the end, cutting off the last element moves nothing, and `items[0] = 0` just overwrites one value.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-array-2-slice-remove",
      prompt: predict,
      explanation: {
        id: "`part` berbagi array dengan `nums`, jadi `part[0] = 99` mengubah `nums[1]`. `other` adalah salinan, sehingga mengubahnya tidak berpengaruh. `append(nums[:1], nums[2:]...)` menggeser 1 dan 9 ke kiri di array yang sama. `rest` panjangnya 3, tetapi `nums` tetap 4, dan angka 9 lama masih ada di ujungnya.",
        en: "`part` shares the array with `nums`, so `part[0] = 99` changes `nums[1]`. `other` is a copy, so changing it has no effect. `append(nums[:1], nums[2:]...)` moves 1 and 9 left inside the same array. `rest` has length 3, but `nums` still has 4, and the old 9 is still at its end.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	nums := []int{3, 8, 1, 9}
	part := nums[1:3]
	part[0] = 99
	fmt.Println(nums)
	other := make([]int, 2)
	copy(other, part)
	other[0] = 7
	fmt.Println(nums)
	rest := append(nums[:1], nums[2:]...)
	fmt.Println(rest)
	fmt.Println(nums)
}`,
      },
    },
    {
      ...base,
      id: "go-array-2-remove-loop",
      prompt: {
        id: "Kode ini ingin membuang semua 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "This code tries to remove every 0. Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      explanation: {
        id: "Setelah elemen di index `i` dibuang, elemen di kanan bergeser ke index `i`, lalu `i++` melewatinya. Akibatnya 0 kedua tidak pernah diperiksa dan tetap ada. Perbaikannya adalah menelusuri mundur, atau tidak menaikkan `i` setelah membuang.",
        en: "After the element at index `i` is removed, the element to the right moves into index `i`, and then `i++` skips it. So the second 0 is never checked and stays. The fix is to walk backward, or not to increase `i` after removing.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	data := []int{5, 0, 0, 7}
	i := 0
	for i < len(data) {
		if data[i] == 0 {
			data = append(data[:i], data[i+1:]...)
		}
		i++
	}
	fmt.Println(len(data))
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["i", "data"] },
          { line: 9, visit: 3, variables: ["i", "data"] },
          { line: 14, visit: 1, variables: ["data"] },
        ],
      },
    },
    {
      ...base,
      id: "go-array-2-shallow-copy",
      prompt: predict,
      explanation: {
        id: "`copy` hanya menyalin slice luar. Slice di dalamnya masih dipakai bersama, jadi `table[0][0] = 9` terlihat dari `grid`. Mengganti `table[1]` hanya mengubah slice luar milik `other`. `append` di dalam function hanya disimpan di parameter, sehingga `len(other)` tetap 2.",
        en: "`copy` copies only the outer slice. The inner slices are still shared, so `table[0][0] = 9` is visible through `grid`. Replacing `table[1]` changes only the outer slice of `other`. The `append` inside the function is stored only in the parameter, so `len(other)` stays 2.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func change(table [][]int) {
	table[0][0] = 9
	table[1] = []int{7}
	table = append(table, []int{8})
}

func main() {
	grid := [][]int{{1}, {2}}
	other := make([][]int, len(grid))
	copy(other, grid)
	change(other)
	fmt.Println(grid[0][0], grid[1][0])
	fmt.Println(other[0][0], other[1][0])
	fmt.Println(len(other))
}`,
      },
    },
    {
      ...base,
      id: "go-array-2-remove-negatives",
      prompt: {
        id: "Tulis `removeNegatives(values)` yang membuang semua angka di bawah 0 tanpa membuat slice baru. Geser angka yang tersisa ke bagian depan `values`, lalu kembalikan potongan yang berisi angka-angka itu. Urutannya tetap sama dan 0 tidak dibuang. Slice bisa kosong.",
        en: "Write `removeNegatives(values)`, which removes every number below 0 without making a new slice. Move the remaining numbers to the front of `values`, then return the piece that holds them. They keep their order and 0 stays. The slice may be empty.",
      },
      starter: `func removeNegatives(values []int) []int {
	return values
}`,
      solution: `func removeNegatives(values []int) []int {
	kept := 0
	for _, value := range values {
		if value >= 0 {
			values[kept] = value
			kept++
		}
	}
	return values[:kept]
}`,
      explanation: {
        id: "`kept` menghitung angka yang sudah disimpan dan sekaligus menunjuk tempat berikutnya. Karena `kept` tidak pernah melewati posisi yang sedang dibaca, menimpa array yang sama itu aman. Function harus mengembalikan slice dengan panjang yang baru, karena panjang slice milik pemanggil tidak berubah.",
        en: "`kept` counts the numbers kept so far and also points to the next free place. Because `kept` never passes the position being read, writing into the same array is safe. The function has to return the slice with its new length, because the length of the caller's slice does not change.",
      },
      task: {
        type: "code",
        tests: [
          { call: "removeNegatives([]int{3, -1, 4})", expected: "[]int{3, 4}" },
          { call: "removeNegatives([]int{1, 2})", expected: "[]int{1, 2}" },
          { call: "removeNegatives([]int{-1, -2, 5, -3, -4})", expected: "[]int{5}", hidden: true },
          { call: "removeNegatives([]int{0, -5, 0})", expected: "[]int{0, 0}", hidden: true },
          { call: "removeNegatives([]int{})", expected: "[]int{}", hidden: true },
          { call: "func() []int { xs := []int{-1, 6, 7}; removeNegatives(xs); return xs[:2] }()", expected: "[]int{6, 7}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-array-2-insert-middle",
      prompt: {
        id: "`slices.Insert(nums, i, x)` menyisipkan `x` di index `i` dan mengembalikan slice barunya. Tulis semua output program, satu baris per fmt.Println().",
        en: "`slices.Insert(nums, i, x)` inserts `x` at index `i` and returns the new slice. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [2, 4, 7, 18, 26],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 19), int(20, 29)],
        ([a, b, c, x, y]) => ({
          explanation: {
            id: `Menyisipkan ${x} di index 1 mendorong ${b} dan ${c} ke kanan, jadi index 2 sekarang berisi ${b}. Sisipan kedua memakai index 3 pada slice yang sudah berubah, sehingga ${y} masuk di antara ${b} dan ${c}.`,
            en: `Inserting ${x} at index 1 pushes ${b} and ${c} to the right, so index 2 now holds ${b}. The second insert uses index 3 of the changed slice, so ${y} goes between ${b} and ${c}.`,
          },
          task: {
            type: "output",
            code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	nums := []int{${a}, ${b}, ${c}}
	nums = slices.Insert(nums, 1, ${x})
	fmt.Println(nums)
	fmt.Println(nums[2])
	nums = slices.Insert(nums, 3, ${y})
	fmt.Println(nums)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-2-rotate",
      prompt: predict,
      ...varying(
        [3, 4, 7, 8, 3],
        (int) => [int(1, 3), int(4, 5), int(6, 7), int(8, 9), int(1, 3)],
        ([a, b, c, d, k]) => {
          const start = [a, b, c, d];
          const end = [...start.slice(k), ...start.slice(0, k)];
          return {
            explanation: {
              id: `Setiap putaran mengambil elemen depan, memotongnya dari slice, lalu menambahkannya di belakang. Jumlah putarannya ${k}, jadi urutan akhirnya \`[${end.join(" ")}]\`. \`len\` tetap 4, hanya index tiap elemen yang berubah.`,
              en: `Each round takes the front element, cuts it off the slice and appends it at the back. The number of rounds is ${k}, so the final order is \`[${end.join(" ")}]\`. The \`len\` stays 4, only the index of each element changes.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	line := []int{${a}, ${b}, ${c}, ${d}}
	for i := 0; i < ${k}; i++ {
		first := line[0]
		line = append(line[1:], first)
	}
	fmt.Println(line)
	fmt.Println(line[0])
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-array-2-rename",
      prompt: {
        id: "Array di balik slice dari `[]int{...}` tepat seukuran isinya, tanpa tempat kosong. Kalau array-nya sudah penuh, `append` membuat array baru dan menyalin isinya ke sana. Tulis semua output program, satu baris per fmt.Println().",
        en: "The array behind a slice made with `[]int{...}` is exactly as long as its contents, with no free room. When the array is full, `append` makes a new array and copies the contents into it. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [2, 6, 14, 23, 35],
        (int) => [int(1, 4), int(5, 9), int(10, 19), int(20, 29), int(30, 39)],
        ([first, second, y, z, w]) => ({
          explanation: {
            id: `\`a[0] = ${y}\` mengubah array yang dipakai bersama, jadi \`b\` ikut melihatnya. Array itu sudah penuh, sehingga \`append\` membuat array baru untuk \`a\`. Setelah itu \`a[1] = ${w}\` tidak terlihat dari \`b\`, yang tetap berisi ${y} dan ${second}.`,
            en: `\`a[0] = ${y}\` changes the shared array, so \`b\` sees it. That array is already full, so \`append\` makes a new array for \`a\`. After that, \`a[1] = ${w}\` is not visible through \`b\`, which still holds ${y} and ${second}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	a := []int{${first}, ${second}}
	b := a
	a[0] = ${y}
	a = append(a, ${z})
	a[1] = ${w}
	fmt.Println(a)
	fmt.Println(b)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-2-move-back",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      ...varying(
        [2, 4, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Setiap putaran mengambil elemen terakhir dari \`source\`, memotongnya, lalu menambahkannya di akhir \`target\`. ${c} pindah pertama, lalu ${b}, lalu ${a}. Jadi urutan di \`target\` terbalik dan \`source\` menjadi kosong.`,
            en: `Each round takes the last element of \`source\`, cuts it off and appends it to \`target\`. ${c} moves first, then ${b}, then ${a}. So \`target\` holds the reverse order and \`source\` ends up empty.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	source := []int{${a}, ${b}, ${c}}
	target := []int{}
	for len(source) > 0 {
		last := source[len(source)-1]
		source = source[:len(source)-1]
		target = append(target, last)
	}
	fmt.Println(target)
}`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["source", "target"] },
              { line: 11, visit: 2, variables: ["source", "target"] },
              { line: 11, visit: 3, variables: ["source", "target"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-2-insert-loop",
      prompt: {
        id: "`slices.Insert(items, i, 0)` menyisipkan angka 0 di index `i`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "`slices.Insert(items, i, 0)` inserts the number 0 at index `i`. Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      ...varying(
        [5, 17],
        (int) => [int(5, 9), int(10, 19)],
        ([p, q]) => ({
          explanation: {
            id: `Setelah 0 disisipkan, ${p} yang sama pindah ke index \`i+1\`. \`i++\` di dalam \`if\` melompati 0 itu, sehingga ${p} tidak diproses dua kali. Tanpa baris itu, loop akan terus menemukan ${p} yang sama dan tidak pernah berhenti.`,
            en: `After the 0 is inserted, the same ${p} moves to index \`i+1\`. The \`i++\` inside the \`if\` steps over that 0, so ${p} is not handled twice. Without that line, the loop would keep finding the same ${p} and never stop.`,
          },
          task: {
            type: "trace",
            code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	items := []int{${p}, ${q}, ${p}}
	i := 0
	for i < len(items) {
		if items[i] == ${p} {
			items = slices.Insert(items, i, 0)
			i++
		}
		i++
	}
	fmt.Println(len(items))
}`,
            checkpoints: [
              { line: 14, visit: 1, variables: ["i", "items"] },
              { line: 12, visit: 2, variables: ["i", "items"] },
              { line: 14, visit: 2, variables: ["i", "items"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-array-2-append-result",
      prompt: { id: "Perhatikan apa yang terjadi dengan hasil `append`.", en: "Watch what happens to the result of `append`." },
      code: `package main

import "fmt"

func main() {
	line := []int{4, 6}
	more := append(line, 9)
	fmt.Println(len(line), len(more))
}`,
      choices: [
        {
          prompt: { id: "Output program", en: "Program output" },
          options: [
            { id: "3 3", en: "3 3" },
            { id: "2 3", en: "2 3" },
            { id: "2 2", en: "2 2" },
          ],
        },
        {
          prompt: {
            id: "Bagaimana kalau baris 7 hanya `append(line, 9)` dan baris 8 mencetak `len(line)`?",
            en: "What if line 7 is only `append(line, 9)` and line 8 prints `len(line)`?",
          },
          options: [
            { id: "Error kompilasi", en: "Compile error" },
            { id: "Mencetak 2", en: "Prints 2" },
            { id: "Mencetak 3", en: "Prints 3" },
          ],
        },
      ],
      explanation: {
        id: "`append` tidak mengubah panjang `line`. Ia mengembalikan slice baru, yang di sini disimpan di `more`. Kalau hasilnya tidak dipakai sama sekali, Go menolak mengompilasi program.",
        en: "`append` does not change the length of `line`. It returns a new slice, stored in `more` here. If the result is not used at all, Go refuses to compile the program.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-array-2-build-cost",
      prompt: {
        id: "Sebuah slice dibuat dari kosong dengan memasukkan n angka satu per satu. n sangat besar. Pilih biaya total untuk memasukkan semuanya.",
        en: "A slice is built from empty by adding n numbers one by one. n is very large. Pick the total cost of adding all of them.",
      },
      choices: [
        {
          prompt: { id: "Selalu `s = append(s, x)`", en: "Always `s = append(s, x)`" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
        {
          prompt: { id: "Selalu `s = append([]int{x}, s...)`", en: "Always `s = append([]int{x}, s...)`" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
      ],
      explanation: {
        id: "Menambah di akhir rata-rata O(1), jadi n kali menjadi O(n). Menambah di depan menyalin semua elemen yang sudah ada: 0, lalu 1, sampai n - 1. Jumlahnya kira-kira n²/2, yaitu O(n²).",
        en: "Adding at the end is O(1) on average, so n of them make O(n). Adding at the front copies all the elements already there: 0, then 1, up to n - 1. The sum is about n²/2, which is O(n²).",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-array-2-insert-sorted",
      prompt: {
        id: "`values` sudah urut dari kecil ke besar. Tulis `insertSorted(values, x)` yang mengembalikan slice berisi angka yang sama ditambah `x`, tetap urut. Slice bisa kosong, dan `x` boleh sama dengan angka yang sudah ada. Package `slices` bisa langsung dipakai.",
        en: "`values` is sorted from small to large. Write `insertSorted(values, x)`, which returns a slice with the same numbers plus `x`, still sorted. The slice may be empty, and `x` may equal a number already there. You can use the `slices` package.",
      },
      starter: `func insertSorted(values []int, x int) []int {
	return values
}`,
      solution: `func insertSorted(values []int, x int) []int {
	i := 0
	for i < len(values) && values[i] < x {
		i++
	}
	return slices.Insert(values, i, x)
}`,
      explanation: {
        id: "Maju selama elemennya lebih kecil dari `x`, lalu panggil `slices.Insert(values, i, x)` dan kembalikan hasilnya. Kalau semua lebih kecil, atau slice kosong, `i` sama dengan `len(values)` dan `x` masuk di akhir.",
        en: "Move forward while the element is smaller than `x`, then call `slices.Insert(values, i, x)` and return the result. If all are smaller, or the slice is empty, `i` equals `len(values)` and `x` goes at the end.",
      },
      task: {
        type: "code",
        tests: [
          { call: "insertSorted([]int{1, 3, 5}, 4)", expected: "[]int{1, 3, 4, 5}" },
          { call: "insertSorted([]int{2, 4}, 9)", expected: "[]int{2, 4, 9}" },
          { call: "insertSorted([]int{}, 7)", expected: "[]int{7}", hidden: true },
          { call: "insertSorted([]int{5, 6}, 1)", expected: "[]int{1, 5, 6}", hidden: true },
          { call: "insertSorted([]int{2, 2}, 2)", expected: "[]int{2, 2, 2}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-array-2-with-extra",
      prompt: {
        id: "`withExtra(values, extra)` harus mengembalikan slice baru berisi isi `values` ditambah `extra`, tanpa berbagi array dengan `values`. `make([]int, 1, 5)` di tes membuat slice dengan panjang 1 yang array-nya muat 5 elemen, sehingga `append` menulis ke array itu juga. Kode ini gagal untuk slice seperti itu. Perbaiki.",
        en: "`withExtra(values, extra)` must return a new slice with the contents of `values` plus `extra`, without sharing an array with `values`. `make([]int, 1, 5)` in the tests makes a slice of length 1 whose array has room for 5 elements, so `append` writes into that same array. This code fails for such a slice. Fix it.",
      },
      starter: `func withExtra(values []int, extra int) []int {
	result := values
	result = append(result, extra)
	return result
}`,
      solution: `func withExtra(values []int, extra int) []int {
	result := make([]int, len(values))
	copy(result, values)
	return append(result, extra)
}`,
      explanation: {
        id: "`result := values` berbagi array. Kalau array itu masih punya tempat, `append` menulis di sana, dan panggilan berikutnya menimpanya. Buat slice baru dengan `make`, salin dengan `copy`, baru `append`.",
        en: "`result := values` shares the array. If that array has room left, `append` writes there, and the next call overwrites it. Make a new slice with `make`, fill it with `copy`, then `append`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "func() []int { base := make([]int, 1, 5); base[0] = 1; first := withExtra(base, 2); withExtra(base, 3); return first }()", expected: "[]int{1, 2}" },
          { call: "withExtra([]int{4, 5}, 6)", expected: "[]int{4, 5, 6}" },
          { call: "withExtra([]int{}, 5)", expected: "[]int{5}", hidden: true },
          { call: "func() []int { base := make([]int, 2, 4); withExtra(base, 7); return base[:3] }()", expected: "[]int{0, 0, 0}", hidden: true },
        ],
      },
    },
  ],
};

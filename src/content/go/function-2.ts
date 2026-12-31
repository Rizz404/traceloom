import type { LevelContent } from "../types";

const base = { version: 1, level: "function-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function2: LevelContent = {
  lesson: {
    level: "function-2",
    sections: [
      {
        title: { id: "Fotokopi, bukan dokumen asli", en: "A photocopy, not the original" },
        body: {
          id: "Bayangkan kamu memberi temanmu fotokopi sebuah catatan. Ia boleh mencoret fotokopi itu sesukanya. Catatan aslimu tetap bersih.\n\nBegitu juga saat kamu memanggil function. Parameter selalu menerima salinan nilainya. Ini disebut pass by value. Mengisi ulang parameter tidak mengubah variabel milik pemanggil.\n\nDi program ini, baris 12 mengirim nilai `price`, yaitu 75. Baris 6 mengubah salinannya menjadi 50. Baris 13 mencetak 50, sedangkan baris 14 tetap mencetak 75.",
          en: "Imagine you give a friend a photocopy of a note. They can scribble on the copy as much as they like. Your original note stays clean.\n\nThe same happens when you call a function. The parameter always receives a copy of the value. This is called pass by value. Assigning to the parameter does not change the caller's variable.\n\nIn this program, line 12 passes the value of `price`, which is 75. Line 6 changes the copy to 50. Line 13 prints 50, while line 14 still prints 75.",
        },
        code: `package main

import "fmt"

func discount(value int) int {
	value = value - 25
	return value
}

func main() {
	price := 75
	sale := discount(price)
	fmt.Println(sale)
	fmt.Println(price)
}`,
      },
      {
        title: { id: "Variabel lokal, variabel package, dan shadowing", en: "Locals, package variables and shadowing" },
        body: {
          id: "Parameter dan variabel yang dibuat di dalam function disebut lokal. Setiap pemanggilan membuat yang baru, dan nama itu tidak bisa dipakai di function lain. Variabel di dalam blok kurung kurawal, misalnya isi `if` atau loop, hanya ada di dalam blok itu.\n\nVariabel yang ditulis dengan `var` di luar semua function disebut variabel package. Semua function di program bisa membaca dan mengubahnya.\n\nPerbedaan `:=` dan `=` penting di sini. `size := 7` di baris 8 membuat variabel lokal baru yang menutupi variabel package. Ini disebut shadowing. Jadi baris 9 mencetak `inside 7`, dan baris 14 tetap mencetak `outside 3`. Dengan `size = 7`, variabel package yang berubah dan baris 14 mencetak `outside 7`.",
          en: "Parameters and variables created inside a function are called local. Every call creates new ones, and other functions cannot use those names. A variable inside a block of braces, such as the body of an `if` or a loop, exists only inside that block.\n\nA variable written with `var` outside all functions is called a package variable. Every function in the program can read and change it.\n\nThe difference between `:=` and `=` matters here. `size := 7` on line 8 creates a new local variable that hides the package variable. This is called shadowing. So line 9 prints `inside 7`, and line 14 still prints `outside 3`. With `size = 7`, the package variable would change and line 14 would print `outside 7`.",
        },
        code: `package main

import "fmt"

var size = 3

func measure() {
	size := 7
	fmt.Println("inside", size)
}

func main() {
	measure()
	fmt.Println("outside", size)
}`,
      },
      {
        title: { id: "Contoh trace: mengubah variabel package", en: "Worked trace: changing a package variable" },
        body: {
          id: "`var total int` tidak memberi nilai awal, jadi `total` otomatis bernilai 0. Ini disebut zero value. `save` tidak membuat variabel `total` sendiri, jadi `total` di baris 8 adalah variabel package dari baris 5.\n\nBaris 13 memanggil `save(6)`. Baris 8 mengubah `total` dari 0 menjadi 6, lalu baris 9 mengembalikan 6. Nilai itu disimpan di `first`.\n\nBaris 14 memanggil `save(8)`. `total` masih 6 dari pemanggilan sebelumnya, jadi sekarang menjadi 14. Baris 15 mencetak `6 14 14`. `first` tetap 6 karena ia menyimpan nilai return saat itu, bukan terhubung ke `total`.",
          en: "`var total int` gives no starting value, so `total` is 0 automatically. This is called the zero value. `save` does not create its own `total`, so `total` on line 8 is the package variable from line 5.\n\nLine 13 calls `save(6)`. Line 8 changes `total` from 0 to 6, then line 9 returns 6. That value is stored in `first`.\n\nLine 14 calls `save(8)`. `total` is still 6 from the call before, so it becomes 14 now. Line 15 prints `6 14 14`. `first` stays 6 because it stores the value returned at that time and has no link to `total`.",
        },
        code: `package main

import "fmt"

var total int

func save(amount int) int {
	total += amount
	return total
}

func main() {
	first := save(6)
	second := save(8)
	fmt.Println(first, second, total)
}`,
      },
      {
        title: { id: "Array disalin, slice berbagi data", en: "Arrays are copied, slices share data" },
        body: {
          id: "Array punya panjang tetap yang menjadi bagian dari tipenya, misalnya `[2]int`. Sebuah array adalah satu nilai utuh. Jadi saat dikirim ke function, semua elemennya disalin. Struct, yaitu gabungan beberapa field dalam satu nilai, juga disalin utuh.\n\nSlice berbeda. `[]int` hanya menyimpan penunjuk ke array di belakangnya, ditambah panjang dan kapasitas. Yang disalin saat pemanggilan adalah catatan kecil itu, bukan elemennya. Pemanggil dan function lalu melihat elemen yang sama. Map juga berbagi isinya.\n\nDi program ini, baris 6 hanya mengubah salinan, jadi baris 18 mencetak `[1 2]`. Baris 10 mengubah elemen yang dipakai bersama, jadi baris 19 mencetak `[60 2]`.",
          en: "An array has a fixed length that is part of its type, for example `[2]int`. An array is one whole value. So when you pass it to a function, all its elements are copied. A struct, which joins several fields in one value, is copied as a whole too.\n\nA slice is different. `[]int` only holds a pointer to an array behind it, plus a length and a capacity. The call copies that small note, not the elements. The caller and the function then see the same elements. Maps share their contents too.\n\nIn this program, line 6 only changes the copy, so line 18 prints `[1 2]`. Line 10 changes an element that both share, so line 19 prints `[60 2]`.",
        },
        code: `package main

import "fmt"

func editArray(a [2]int) {
	a[0] = 60
}

func editSlice(s []int) {
	s[0] = 60
}

func main() {
	array := [2]int{1, 2}
	slice := []int{1, 2}
	editArray(array)
	editSlice(slice)
	fmt.Println(array)
	fmt.Println(slice)
}`,
      },
      {
        title: { id: "append di dalam function", en: "append inside a function" },
        body: {
          id: "Panjang slice adalah bagian dari catatan kecil yang disalin. Karena itu `append` di dalam function tidak pernah mengubah panjang slice milik pemanggil. Baris 7 mencetak `inside [3 5 9]`, tetapi baris 17 mencetak `after [3 5]`.\n\nJika kapasitas tidak cukup, `append` membuat array baru dan menyalin elemen lama ke sana. Setelah itu, perubahan elemen di dalam function juga tidak lagi terlihat dari luar.\n\nCara yang benar adalah mengembalikan slice barunya, dan pemanggil menyimpannya lagi. Itulah yang dilakukan baris 18, sehingga baris 19 mencetak `after [3 5 9]`.",
          en: "The length of a slice is part of the small note that is copied. That is why `append` inside a function never changes the length of the caller's slice. Line 7 prints `inside [3 5 9]`, but line 17 prints `after [3 5]`.\n\nIf the capacity is not enough, `append` makes a new array and copies the old elements into it. From then on, changes to elements inside the function are no longer visible outside either.\n\nThe right way is to return the new slice, and the caller stores it again. That is what line 18 does, so line 19 prints `after [3 5 9]`.",
        },
        code: `package main

import "fmt"

func add(items []int) {
	items = append(items, 9)
	fmt.Println("inside", items)
}

func added(items []int) []int {
	return append(items, 9)
}

func main() {
	nums := []int{3, 5}
	add(nums)
	fmt.Println("after", nums)
	nums = added(nums)
	fmt.Println("after", nums)
}`,
      },
      {
        title: { id: "Pointer secara singkat", en: "Pointers in short" },
        body: {
          id: "Kadang sebuah function memang harus mengubah variabel milik pemanggil. Untuk itu kamu mengirim pointer, yaitu alamat variabelnya. `&score` berarti alamat `score`. Tipe `*int` berarti pointer ke sebuah `int`.\n\nDi dalam function, `*n` berarti variabel yang ditunjuk oleh `n`. Baris 6 menambah 5 ke variabel itu, jadi `score` berubah dari 10 menjadi 15 dan baris 12 mencetak `15`.\n\nPointer itu sendiri tetap dikirim sebagai salinan. Tetapi salinan alamat menunjuk ke tempat yang sama.",
          en: "Sometimes a function really has to change a variable of the caller. For that you pass a pointer, which is the address of the variable. `&score` means the address of `score`. The type `*int` means a pointer to an `int`.\n\nInside the function, `*n` means the variable that `n` points to. Line 6 adds 5 to that variable, so `score` changes from 10 to 15 and line 12 prints `15`.\n\nThe pointer itself is still passed as a copy. But a copy of an address points to the same place.",
        },
        code: `package main

import "fmt"

func lift(n *int) {
	*n += 5
}

func main() {
	score := 10
	lift(&score)
	fmt.Println(score)
}`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: mengira mengisi ulang parameter akan mengubah variabel pemanggil. Kedua: menulis `:=` padahal maksudnya `=`, sehingga muncul variabel baru yang menutupi variabel luar. Ketiga: lupa bahwa perubahan pada variabel package tetap ada untuk pemanggilan berikutnya.\n\nKeempat: tertukar antara mengubah elemen slice (`items[0] = ...`) dan memakai `append`. Perubahan elemen terlihat oleh pemanggil selama kedua slice memakai array yang sama. Panjang baru dari `append` tidak terlihat.\n\nSaat membaca function, tanyakan untuk setiap nama: ini parameter, variabel lokal, atau variabel package? Jika bisa, kirim data lewat parameter dan ambil hasilnya lewat `return`, supaya function mudah ditebak.",
          en: "First mistake: thinking that assigning to a parameter changes the caller's variable. Second: writing `:=` when you mean `=`, which creates a new variable that hides the outer one. Third: forgetting that a change to a package variable is still there for the next call.\n\nFourth: mixing up changing an element of a slice (`items[0] = ...`) and using `append`. A changed element is visible to the caller as long as both slices use the same array. The new length from `append` is not visible.\n\nWhen you read a function, ask about each name: is it a parameter, a local variable or a package variable? When you can, pass data in through parameters and get the result out with `return`, so the function is easy to predict.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-function-2-copy",
      prompt: predict,
      explanation: {
        id: "Saat dipanggil, x menerima salinan nilai score. x += 6 hanya mengubah salinan itu, jadi score tetap 40. Kesalahan umum adalah mengira score ikut menjadi 46.",
        en: "In the call, x receives a copy of the value of score. x += 6 changes only that copy, so score stays 40. The common mistake is to think score becomes 46 too.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func lift(x int) {
	x += 6
	fmt.Println(x)
}

func main() {
	score := 40
	lift(score)
	fmt.Println(score)
}`,
      },
    },
    {
      ...base,
      id: "go-function-2-shadow",
      prompt: { id: "Apa baris terakhir yang dicetak program ini?", en: "What is the last line this program prints?" },
      code: `package main

import "fmt"

var level = 8

func reset() {
	level := 0
	fmt.Println("reset", level)
}

func main() {
	reset()
	fmt.Println(level)
}`,
      choices: [
        {
          prompt: { id: "Baris terakhir", en: "The last line" },
          options: [
            { id: "0", en: "0" },
            { id: "8", en: "8" },
            { id: "Tidak ada, karena program tidak bisa di-compile: level dibuat dua kali", en: "None, because the program does not compile: level is created twice" },
          ],
        },
      ],
      explanation: {
        id: "level := 0 membuat variabel lokal baru di dalam reset yang menutupi (shadow) variabel package. Variabel package tidak berubah, jadi main mencetak 8. Dengan level = 0, hasilnya 0. Nama yang sama di blok yang berbeda boleh dipakai.",
        en: "level := 0 creates a new local variable inside reset that shadows the package variable. The package variable does not change, so main prints 8. With level = 0, the result would be 0. The same name in a different block is allowed.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-function-2-package-change",
      prompt: fill,
      explanation: {
        id: "count tidak dibuat di dalam add, jadi function mengubah variabel package. Perubahan itu tetap ada setelah function selesai, sehingga nilainya berubah dari 12 ke 7 lalu ke 16. count tidak kembali ke 12 pada pemanggilan kedua.",
        en: "count is not created inside add, so the function changes the package variable. That change stays after the function ends, so the value goes from 12 to 7 and then to 16. count does not go back to 12 on the second call.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

var count = 12

func add(step int) {
	count += step
}

func main() {
	add(-5)
	add(9)
	fmt.Println(count)
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["step", "count"] },
          { line: 8, visit: 2, variables: ["step", "count"] },
          { line: 14, visit: 1, variables: ["count"] },
        ],
      },
    },
    {
      ...base,
      id: "go-function-2-array-or-slice",
      prompt: {
        id: "a adalah array dan s adalah slice. Apa yang dicetak program ini?",
        en: "a is an array and s is a slice. What does this program print?",
      },
      code: `package main

import "fmt"

func change(a [2]int, s []int) {
	a[0] = 9
	s[0] = 9
}

func main() {
	a := [2]int{1, 2}
	s := []int{1, 2}
	change(a, s)
	fmt.Println(a[0], s[0])
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "9 9", en: "9 9" },
            { id: "1 1", en: "1 1" },
            { id: "9 1", en: "9 1" },
            { id: "1 9", en: "1 9" },
          ],
        },
      ],
      explanation: {
        id: "Array disalin utuh, jadi a[0] = 9 hanya mengubah salinan di dalam change. Untuk slice, yang disalin hanya penunjuk, panjang, dan kapasitasnya. Elemennya dipakai bersama, jadi s[0] = 9 terlihat dari main.",
        en: "An array is copied as a whole, so a[0] = 9 only changes the copy inside change. For a slice, only its pointer, length and capacity are copied. The elements are shared, so s[0] = 9 is visible in main.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-function-2-append",
      prompt: predict,
      explanation: {
        id: "items[1] = 8 mengubah elemen yang dipakai bersama, jadi terlihat dari nums. nums dibuat dengan dua elemen dan tidak punya ruang kosong, sehingga append membuat array baru. Setelah itu items[0] = 7 hanya mengubah array baru. Panjang nums tetap 2.",
        en: "items[1] = 8 changes an element that both share, so it is visible through nums. nums was created with two elements and has no free room, so append makes a new array. After that, items[0] = 7 only changes the new array. The length of nums stays 2.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func change(items []int) {
	items[1] = 8
	items = append(items, 6)
	items[0] = 7
	fmt.Println(items)
}

func main() {
	nums := []int{4, 5}
	change(nums)
	fmt.Println(nums)
}`,
      },
    },
    {
      ...base,
      id: "go-function-2-pure-total",
      prompt: {
        id: "addOdds(n) harus mengembalikan jumlah n bilangan ganjil positif pertama, misalnya 1 + 3 + 5 = 9 untuk n = 3. n adalah bilangan bulat dari 0 sampai 1000, dan untuk n = 0 hasilnya 0. Pemanggilan kedua memberi hasil salah karena total adalah variabel package. Perbaiki agar setiap pemanggilan menghitung dari nol.",
        en: "addOdds(n) must return the sum of the first n positive odd numbers, for example 1 + 3 + 5 = 9 for n = 3. n is a whole number from 0 to 1000, and for n = 0 the result is 0. The second call gives a wrong result because total is a package variable. Fix it so every call counts from zero.",
      },
      starter: `var total int

func addOdds(n int) int {
	for i := range n {
		total += 2*i + 1
	}
	return total
}`,
      solution: `func addOdds(n int) int {
	total := 0
	for i := range n {
		total += 2*i + 1
	}
	return total
}`,
      explanation: {
        id: "Variabel package menyimpan nilainya di antara pemanggilan. Jika total dibuat di dalam function, setiap pemanggilan mendapat variabel lokal baru yang bernilai 0.",
        en: "A package variable keeps its value between calls. When total is created inside the function, every call gets a new local variable that starts at 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "addOdds(3)", expected: "9" },
          { call: "[]int{addOdds(3), addOdds(3)}", expected: "[]int{9, 9}" },
          { call: "addOdds(0)", expected: "0", hidden: true },
          { call: "[]int{addOdds(4), addOdds(1), addOdds(0)}", expected: "[]int{16, 1, 0}", hidden: true },
        ],
      },
    },
  ],
};

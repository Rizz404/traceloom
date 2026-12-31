import type { LevelContent } from "../types";

const base = { version: 1, level: "variables-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const variables1: LevelContent = {
  lesson: {
    level: "variables-1",
    sections: [
      {
        title: { id: "Variabel itu kotak berlabel", en: "A variable is a labelled box" },
        body: {
          id: "Bayangkan sebuah kotak penyimpanan dengan label di luarnya. Labelnya adalah nama variabel, dan isinya adalah nilai. Saat kamu butuh isinya, kamu cukup menyebut namanya.\n\nDi Go, `var age int = 20` membuat kotak bernama `age` untuk bilangan bulat dan mengisinya dengan 20. Membuat kotak disebut declaration. Di dalam function kamu bisa memakai cara singkat, `age := 20`. Go lalu menentukan jenis isinya dari nilai di kanan.\n\nKotak baru tidak pernah kosong. `var lives int` tanpa nilai langsung berisi 0. Ini disebut zero value. Untuk teks, zero value adalah teks kosong `\"\"`.\n\nSetiap program di sini diawali `package main`. `import \"fmt\"` membuat `fmt`, yaitu kumpulan function untuk mencetak, bisa dipakai. Program mulai dari `func main()`. `fmt.Println()` mencetak semua nilai di dalam kurungnya dalam satu baris, dipisah spasi. Program di bawah mencetak `20 0 Bandung`.",
          en: "Picture a storage box with a label on the outside. The label is the variable name, and the content is the value. When you need the content, you just say the name.\n\nIn Go, `var age int = 20` creates a box called `age` for whole numbers and fills it with 20. Creating the box is called a declaration. Inside a function you can use the short form, `age := 20`. Go then works out the kind of content from the value on the right.\n\nA new box is never empty. `var lives int` without a value holds 0 right away. This is called the zero value. For text, the zero value is the empty text `\"\"`.\n\nEvery program here begins with `package main`. `import \"fmt\"` makes `fmt`, a collection of functions for printing, available. A program starts at `func main()`. `fmt.Println()` prints all the values inside its parentheses on one line, separated by spaces. The program below prints `20 0 Bandung`.",
        },
        code: `package main

import "fmt"

func main() {
	var age int = 20
	var lives int
	city := "Bandung"
	fmt.Println(age, lives, city)
}`,
      },
      {
        title: { id: "Membuat atau mengisi ulang", en: "Creating or filling again" },
        body: {
          id: "Tanda `:=` membuat variabel baru. Tanda `=` mengisi variabel yang sudah ada, dan ini disebut assignment. Menulis `coins := 5` dua kali di block yang sama ditolak compiler, yaitu alat yang memeriksa seluruh kode sebelum program berjalan.\n\nTanda `=` bukan berarti \"sama dengan\" seperti di matematika. Artinya: hitung bagian kanan, lalu simpan hasilnya ke variabel di bagian kiri. Karena itu `coins = coins + 7` masuk akal. Program membaca nilai `coins` yang sekarang, menambah 7, lalu menaruh hasilnya kembali. Nilai lama hilang.\n\nProgram berjalan dari atas ke bawah, dan setiap baris memakai nilai pada saat baris itu dijalankan. Pada program di bawah, baris 7 mencetak 18. Baris 8 mengubah `coins` menjadi 25. Baris 9 mencetak 25. Output baris 7 yang sudah tercetak tidak ikut berubah.\n\nVariabel di dalam function yang tidak pernah dipakai juga ditolak compiler. Hapus saja variabel seperti itu.",
          en: "The `:=` sign creates a new variable. The `=` sign fills one that already exists, and this is called an assignment. Writing `coins := 5` twice in the same block is rejected by the compiler, the tool that checks all the code before the program runs.\n\nThe `=` sign does not mean \"equals\" as in maths. It means: work out the right side, then store the result in the variable on the left. That is why `coins = coins + 7` makes sense. The program reads the current value of `coins`, adds 7 and puts the result back. The old value is gone.\n\nA program runs from top to bottom, and each line uses the values at the moment it runs. In the program below, line 7 prints 18. Line 8 changes `coins` to 25. Line 9 prints 25. What line 7 already printed does not change.\n\nA variable inside a function that is never used is rejected by the compiler too. Just delete such a variable.",
        },
        code: `package main

import "fmt"

func main() {
	coins := 18
	fmt.Println(coins)
	coins = coins + 7
	fmt.Println(coins)
}`,
      },
      {
        title: { id: "Menyalin nilai tidak membuat ikatan", en: "Copying a value creates no link" },
        body: {
          id: "Saat kamu menulis `b := a`, program membaca isi `a` lalu menyalinnya ke kotak baru `b`. Untuk angka, teks, dan nilai benar atau salah, salinan itu berdiri sendiri.\n\nLihat jejak program ini. Baris 6 membuat `a` berisi 6. Baris 7 membuat `b` berisi 6. Baris 8 mengganti isi `a` menjadi 14. `b` tidak ikut berubah, jadi baris 9 mencetak `14 6`.\n\nKesalahan yang sering terjadi adalah menganggap `b` akan selalu mengikuti `a`. Tidak. Penyalinan hanya terjadi sekali, pada saat baris itu dijalankan. Hal yang sama berlaku untuk hasil hitungan. Setelah `total := a + 1`, mengubah `a` belakangan tidak mengubah `total`.",
          en: "When you write `b := a`, the program reads the content of `a` and copies it into a new box `b`. For numbers, text and true or false values, that copy stands on its own.\n\nFollow this program. Line 6 creates `a` with 6. Line 7 creates `b` with 6. Line 8 replaces the content of `a` with 14. `b` does not change along with it, so line 9 prints `14 6`.\n\nA common mistake is to think that `b` will always follow `a`. It will not. The copy is made only once, when the line runs. The same is true for calculated results. After `total := a + 1`, changing `a` later does not change `total`.",
        },
        code: `package main

import "fmt"

func main() {
	a := 6
	b := a
	a = 14
	fmt.Println(a, b)
}`,
      },
      {
        title: { id: "Menukar dua nilai", en: "Swapping two values" },
        body: {
          id: "Kamu punya dua gelas berisi jus berbeda dan ingin menukar isinya. Kalau langsung dituang, jusnya tercampur. Kamu butuh gelas ketiga yang kosong.\n\nDi program, masalahnya mirip. Kalau kamu menulis `x = y` lalu `y = x`, nilai lama `x` sudah hilang di langkah pertama. Kedua variabel akan berisi nilai lama `y`.\n\nCara pertama memakai variabel sementara. Di program bawah, `temp` menyimpan 2, `x` menjadi 5, lalu `y` mengambil 2 dari `temp`. Baris 11 mencetak `5 2`.\n\nCara kedua lebih umum di Go: `x, y = y, x`. Bagian kanan membaca kedua nilai lebih dulu, baru keduanya diisikan. Baris 12 menukar lagi, sehingga baris 13 mencetak `2 5`.",
          en: "You have two glasses with different juice and want to swap them. If you pour one straight into the other, they mix. You need a third, empty glass.\n\nA program has a similar problem. If you write `x = y` and then `y = x`, the old value of `x` is already gone after the first step. Both variables end up with the old value of `y`.\n\nThe first way uses a temporary variable. In the program below, `temp` saves 2, `x` becomes 5, then `y` takes 2 from `temp`. Line 11 prints `5 2`.\n\nThe second way is more common in Go: `x, y = y, x`. The right side reads both values first, and only then are both assigned. Line 12 swaps again, so line 13 prints `2 5`.",
        },
        code: `package main

import "fmt"

func main() {
	x := 2
	y := 5
	temp := x
	x = y
	y = temp
	fmt.Println(x, y)
	x, y = y, x
	fmt.Println(x, y)
}`,
      },
      {
        title: { id: "Checklist sebelum menebak output", en: "Checklist before you predict output" },
        body: {
          id: "Buat tabel kecil dengan satu kolom per variabel. Variabel tanpa nilai awal mulai dari zero value-nya. Jalankan program baris demi baris, dan perbarui hanya kolom yang ada di sebelah kiri `=` atau `:=`.\n\nHitung bagian kanan memakai isi tabel saat itu. Jangan memakai nilai dari baris yang belum dijalankan.\n\nSaat ada `fmt.Println()`, tulis nilai yang berlaku pada saat itu, bukan nilai terakhir di akhir program.\n\nIngat bahwa salinan angka tidak terhubung dengan aslinya. Untuk menukar nilai, simpan dulu nilai lamanya, atau tukar keduanya dalam satu baris.",
          en: "Draw a small table with one column per variable. A variable without a first value starts at its zero value. Run the program line by line, and update only the column that is on the left of `=` or `:=`.\n\nWork out the right side with what the table holds at that moment. Do not use values from lines that have not run yet.\n\nAt an `fmt.Println()`, write down the value at that moment, not the final value at the end of the program.\n\nRemember that a copy of a number is not linked to the original. To swap values, save the old value first, or swap both on one line.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-variables-1-latest-value",
      prompt: predict,
      explanation: {
        id: "var score int tanpa nilai awal berisi zero value, jadi yang pertama dicetak adalah 0. Setelah itu score menjadi 40, lalu 40 + 8 = 48, jadi yang kedua dicetak adalah 48.",
        en: "var score int without a first value holds the zero value, so the first line printed is 0. After that score becomes 40 and then 40 + 8 = 48, so the second line printed is 48.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	var score int
	fmt.Println(score)
	score = 40
	score = score + 8
	fmt.Println(score)
}`,
      },
    },
    {
      ...base,
      id: "go-variables-1-copy",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	price := 8
	saved := price
	price = 13
	fmt.Println(price, saved)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "8 8", en: "8 8" },
            { id: "13 13", en: "13 13" },
            { id: "13 8", en: "13 8" },
            { id: "8 13", en: "8 13" },
          ],
        },
      ],
      explanation: {
        id: "Baris 7 menyalin nilai 8 ke saved, bukan menghubungkan saved dengan price. Saat price berubah menjadi 13, saved tetap 8.",
        en: "Line 7 copies the value 8 into saved. It does not link saved to price. When price becomes 13, saved stays 8.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-variables-1-order",
      prompt: fill,
      explanation: {
        id: "Baris dijalankan dari atas ke bawah, dan ruas kanan dihitung dengan nilai saat itu. y menjadi 8, x menjadi 16, lalu y menjadi 9. Perubahan x di baris 8 tidak menghitung ulang baris 7 dengan sendirinya.",
        en: "Lines run from top to bottom, and the right side uses the values of that moment. y becomes 8, x becomes 16, then y becomes 9. Changing x on line 8 does not run line 7 again.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	x := 5
	y := x + 3
	x = y * 2
	y = x - 7
	fmt.Println(x, y)
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["x", "y"] },
          { line: 8, visit: 1, variables: ["x", "y"] },
          { line: 9, visit: 1, variables: ["x", "y"] },
        ],
      },
    },
    {
      ...base,
      id: "go-variables-1-two-swaps",
      prompt: predict,
      explanation: {
        id: "left = right menimpa nilai 3 sebelum sempat disimpan, sehingga keduanya menjadi 7. Baris 11 membaca kedua nilai di kanan lebih dulu, baru mengisi variabel, jadi top dan bottom benar-benar tertukar.",
        en: "left = right overwrites 3 before it is saved anywhere, so both become 7. Line 11 reads both values on the right first and only then assigns, so top and bottom really swap.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	left := 3
	right := 7
	left = right
	right = left
	top, bottom := 4, 9
	top, bottom = bottom, top
	fmt.Println(left, right)
	fmt.Println(top, bottom)
}`,
      },
    },
    {
      ...base,
      id: "go-variables-1-temp",
      prompt: fill,
      explanation: {
        id: "temp menyimpan nilai lama a, yaitu 11. a mengambil nilai b, lalu b mengambil nilai lama a dari temp. temp adalah salinan, jadi tetap 11 walaupun a berubah lagi menjadi 11 + 5 = 16 di baris 12.",
        en: "temp keeps the old value of a, which is 11. a takes the value of b, then b takes the old value of a from temp. temp is a copy, so it stays 11 even when a changes again to 11 + 5 = 16 on line 12.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	a := 11
	b := 5
	temp := a
	a = b
	b = temp
	c := a
	a = b + c
	fmt.Println(a, b, c, temp)
}`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["a", "b", "temp"] },
          { line: 10, visit: 1, variables: ["a", "b"] },
          { line: 12, visit: 1, variables: ["a", "b", "c", "temp"] },
        ],
      },
    },
    {
      ...base,
      id: "go-variables-1-rotate",
      prompt: {
        id: "rotate adalah function, yaitu kumpulan baris yang punya nama. Ia menerima a, b, dan c, lalu memberikan hasilnya lewat return. rotate harus menggeser nilai ke kiri: a mendapat nilai lama b, b mendapat nilai lama c, dan c mendapat nilai lama a. a, b, dan c adalah bilangan bulat 0 sampai 9. Baris return menggabungkan ketiganya menjadi satu angka, jadi jangan diubah. Perbaiki tiga baris assignment-nya.",
        en: "rotate is a function, a group of lines with a name. It receives a, b and c and gives back its result with return. rotate must shift the values left: a gets the old b, b gets the old c, and c gets the old a. a, b and c are whole numbers from 0 to 9. The return line joins the three into one number, so leave it as it is. Fix the three assignment lines.",
      },
      starter: `func rotate(a, b, c int) int {
	a = b
	b = c
	c = a
	return a*100 + b*10 + c
}`,
      solution: `func rotate(a, b, c int) int {
	a, b, c = b, c, a
	return a*100 + b*10 + c
}`,
      explanation: {
        id: "Saat c = a dijalankan, a sudah berisi nilai b, jadi nilai lama a hilang. Isi ketiganya dalam satu baris dengan a, b, c = b, c, a, atau simpan dulu nilai a di variabel sementara.",
        en: "By the time c = a runs, a already holds the value of b, so the old a is lost. Assign all three on one line with a, b, c = b, c, a, or save a in a temporary variable first.",
      },
      task: {
        type: "code",
        tests: [
          { call: "rotate(2, 4, 6)", expected: "462" },
          { call: "rotate(5, 3, 8)", expected: "385" },
          { call: "rotate(5, 0, 8)", expected: "85", hidden: true },
          { call: "rotate(9, 1, 1)", expected: "119", hidden: true },
        ],
      },
    },
  ],
};

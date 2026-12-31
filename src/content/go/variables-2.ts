import type { LevelContent } from "../types";

const base = { version: 1, level: "variables-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const variables2: LevelContent = {
  lesson: {
    level: "variables-2",
    sections: [
      {
        title: { id: "Setiap variabel punya tipe", en: "Every variable has a type" },
        body: {
          id: "Botol air dan kotak telur punya bentuk yang berbeda karena isinya berbeda. Variabel di Go juga begitu. Tipenya ditentukan saat variabel dibuat, dan tidak bisa berubah.\n\nEmpat tipe yang sering kamu temui adalah `int` untuk bilangan bulat, `float64` untuk angka desimal, `bool` untuk `true` atau `false`, dan `string` untuk teks dalam kutip ganda.\n\nDengan `:=`, Go menentukan tipenya dari nilai awal. Ini disebut inference. `age := 20` membuat `int`, dan `height := 1.7` membuat `float64`. Setelah itu, `age = \"new\"` ditolak compiler.\n\nSatu karakter dalam kutip tunggal adalah `rune`, yaitu nomor karakter. Nama lain untuk `rune` adalah `int32`, jadi baris 12 mencetak `int32`. Baris 13 mencetak 65, nomor untuk `'A'`. `fmt.Printf()` mengganti `%T` dengan tipe nilai, dan `\\n` berarti pindah baris.",
          en: "A water bottle and an egg box have different shapes because their contents differ. Variables in Go are like that too. The type is fixed when the variable is created, and it cannot change.\n\nFour types you meet often are `int` for whole numbers, `float64` for decimal numbers, `bool` for `true` or `false`, and `string` for text in double quotes.\n\nWith `:=`, Go works out the type from the first value. This is called inference. `age := 20` creates an `int`, and `height := 1.7` creates a `float64`. After that, `age = \"new\"` is rejected by the compiler.\n\nOne character in single quotes is a `rune`, which is a character number. Another name for `rune` is `int32`, so line 12 prints `int32`. Line 13 prints 65, the number of `'A'`. `fmt.Printf()` replaces `%T` with the type of a value, and `\\n` means a new line.",
        },
        code: `package main

import "fmt"

func main() {
	age := 20
	height := 1.7
	ready := true
	city := "Bandung"
	grade := 'A'
	fmt.Printf("%T %T %T %T\\n", age, height, ready, city)
	fmt.Printf("%T\\n", grade)
	fmt.Println(grade)
}`,
      },
      {
        title: { id: "Pembagian dan konversi", en: "Division and conversions" },
        body: {
          id: "Membagi dua `int` menghasilkan `int`. Angka di belakang titik dibuang, bukan dibulatkan. Baris 8 mencetak 3, bukan 3.4.\n\nGo tidak pernah mengubah tipe variabel diam-diam. `int` dan `float64` tidak bisa dicampur dalam satu hitungan. Kamu harus menulis konversi, yaitu nama tipe tujuan dengan tanda kurung, seperti `float64(total)`. Baris 9 mengubah kedua sisi dulu, jadi hasilnya 3.4.\n\nUrutannya penting. Di baris 10 pembagian selesai lebih dulu sebagai `int`, baru 3 diubah menjadi `float64`. Desimalnya sudah hilang. `fmt.Println()` mencetak `float64` yang bulat tanpa titik, jadi yang terlihat adalah 3.\n\n`int()` membuang desimal ke arah nol, jadi baris 12 mencetak -3. Ini berlaku untuk variabel. Kalau angkanya ditulis langsung, `int(3.9)` ditolak compiler, karena Go sudah tahu ada bagian yang hilang.",
          en: "Dividing two `int` values gives an `int`. The digits after the point are dropped, not rounded. Line 8 prints 3, not 3.4.\n\nGo never changes the type of a variable silently. An `int` and a `float64` cannot be mixed in one calculation. You have to write a conversion, the name of the target type with parentheses, such as `float64(total)`. Line 9 converts both sides first, so the result is 3.4.\n\nThe order matters. On line 10 the division finishes first as an `int`, and only then is 3 turned into a `float64`. The decimals are already gone. `fmt.Println()` prints a whole `float64` without a point, so what you see is 3.\n\n`int()` drops the decimals toward zero, so line 12 prints -3. This works for variables. When the number is written directly, `int(3.9)` is rejected by the compiler, because Go already knows that a part would be lost.",
        },
        code: `package main

import "fmt"

func main() {
	total := 17
	people := 5
	fmt.Println(total / people)
	fmt.Println(float64(total) / float64(people))
	fmt.Println(float64(total / people))
	price := -3.9
	fmt.Println(int(price))
}`,
      },
      {
        title: { id: "Angka yang ditulis langsung", en: "Numbers written directly" },
        body: {
          id: "Angka seperti 2 yang ditulis langsung di kode belum punya tipe tetap. Go menyebutnya untyped constant. Angka itu menyesuaikan diri dengan tempatnya. Karena itu `price * 2` di baris 7 boleh, walaupun `price` adalah `float64`.\n\nBegitu angka disimpan ke variabel, tipenya tetap. Setelah `count := 2`, `price * count` ditolak compiler. Tulis `price * float64(count)`.\n\nPembagian dua angka bulat yang ditulis langsung tetap pembagian bulat. Di baris 8, `7 / 2` menjadi 3 dulu, baru disimpan ke `half`. Tipe variabel di kiri tidak mengubah cara bagian kanan dihitung. Di baris 10 salah satu angka punya titik desimal, jadi hasilnya 3.5.\n\nKonstanta boleh masuk ke tipe lain hanya kalau nilainya cocok. `var n int = 5.0` diterima karena 5.0 bulat. `var n int = 5.5` ditolak.",
          en: "A number such as 2 that is written directly in the code has no fixed type yet. Go calls it an untyped constant. It adapts to the place where it is used. That is why `price * 2` on line 7 is allowed, even though `price` is a `float64`.\n\nAs soon as a number is stored in a variable, its type is fixed. After `count := 2`, `price * count` is rejected by the compiler. Write `price * float64(count)`.\n\nDividing two whole numbers that are written directly is still whole-number division. On line 8, `7 / 2` becomes 3 first and is then stored in `half`. The type of the variable on the left does not change how the right side is computed. On line 10 one of the numbers has a decimal point, so the result is 3.5.\n\nA constant may go into another type only when its value fits. `var n int = 5.0` is accepted because 5.0 is whole. `var n int = 5.5` is rejected.",
        },
        code: `package main

import "fmt"

func main() {
	price := 2.5
	fmt.Println(price * 2)
	var half float64 = 7 / 2
	fmt.Println(half)
	fmt.Println(7 / 2.0)
}`,
      },
      {
        title: { id: "Tipe bilangan bulat punya batas", en: "Whole-number types have a limit" },
        body: {
          id: "Penunjuk jarak di mobil lama kembali ke 000000 setelah 999999. Tipe bilangan bulat juga punya batas. `int8` memuat -128 sampai 127, dan nilai terbesar `int32` adalah 2147483647. `int` biasanya 64 bit, jadi batasnya jauh lebih besar.\n\nKalau hasil hitungan melewati batas, nilainya berputar dan menjadi angka yang salah. Ini disebut overflow, dan tidak menimbulkan error saat program berjalan. Di baris 7, 127 + 1 berputar menjadi -128.\n\nBaris 10 menjumlahkan dua `int32` lebih dulu. Hasil 4000000000 tidak muat, jadi berputar menjadi -294967296 sebelum diubah ke `int64`. Baris 11 mengubah kedua sisi sebelum menjumlahkan, jadi hasilnya benar.",
          en: "The distance counter in an old car goes back to 000000 after 999999. Whole-number types have a limit too. An `int8` holds -128 to 127, and the largest `int32` is 2147483647. An `int` usually has 64 bits, so its limit is much larger.\n\nWhen a result goes past the limit, the value wraps around to a wrong number. This is called overflow, and it causes no error while the program runs. On line 7, 127 + 1 wraps around to -128.\n\nLine 10 adds two `int32` values first. The result 4000000000 does not fit, so it wraps to -294967296 before it is turned into an `int64`. Line 11 converts both sides before adding, so the result is right.",
        },
        code: `package main

import "fmt"

func main() {
	var small int8 = 127
	small = small + 1
	fmt.Println(small)
	var views int32 = 2000000000
	wrong := int64(views + views)
	right := int64(views) + int64(views)
	fmt.Println(wrong)
	fmt.Println(right)
}`,
      },
      {
        title: { id: "Antara teks dan angka", en: "Between text and numbers" },
        body: {
          id: "Tanda `+` menggabungkan dua `string`, tetapi `\"4\" + 1` ditolak compiler karena tipenya berbeda. Untuk mengubahnya, pakai package `strconv`.\n\n`strconv.Itoa()` mengubah `int` menjadi teks. `strconv.Atoi()` mengubah teks menjadi `int`. `Atoi` memberi dua hasil: angkanya dan sebuah error. Kalau berhasil, error itu `nil`, artinya tidak ada, dan dicetak sebagai `<nil>`. Kalau teksnya bukan bilangan bulat, seperti `\"12.5\"`, angkanya 0 dan error-nya terisi. Program tidak berhenti, jadi kamu harus memeriksanya sendiri.\n\nPada baris 14, `:=` membuat `bad` sebagai variabel baru dan memakai ulang `err`. Ini boleh selama minimal satu nama di kiri masih baru. Baris 15 mencetak `0 true`.\n\nJangan pakai `string(65)` untuk mendapat teks `65`. `string()` membaca angka sebagai nomor karakter, jadi hasilnya `A`.",
          en: "The `+` sign joins two `string` values, but `\"4\" + 1` is rejected by the compiler because the types differ. To convert, use the package `strconv`.\n\n`strconv.Itoa()` turns an `int` into text. `strconv.Atoi()` turns text into an `int`. `Atoi` gives two results: the number and an error. When it works, that error is `nil`, which means there is none, and it is printed as `<nil>`. When the text is not a whole number, such as `\"12.5\"`, the number is 0 and the error is filled. The program does not stop, so you have to check it yourself.\n\nOn line 14, `:=` creates `bad` as a new variable and reuses `err`. This is allowed as long as at least one name on the left is new. Line 15 prints `0 true`.\n\nDo not use `string(65)` to get the text `65`. `string()` reads a number as a character number, so the result is `A`.",
        },
        code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	qty := "4"
	fmt.Println(qty + "1")
	number, err := strconv.Atoi(qty)
	fmt.Println(number+1, err)
	fmt.Println(strconv.Itoa(2+3) + qty)
	bad, err := strconv.Atoi("12.5")
	fmt.Println(bad, err != nil)
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Sebelum menebak hasil sebuah ekspresi, tanyakan tipe setiap nilainya. Tipe variabel penampung tidak mengubah cara bagian kanan dihitung.\n\nUntuk `/`, dua bilangan bulat memberi bilangan bulat. Untuk `+`, kedua sisi harus sama-sama angka bertipe sama atau sama-sama teks. Untuk angka besar, cek apakah hitungannya melewati batas tipenya.\n\nVariabel butuh konversi yang ditulis jelas. Hanya angka yang ditulis langsung yang menyesuaikan diri.",
          en: "Before you predict the result of an expression, ask for the type of each value. The type of the variable that receives the result does not change how the right side is computed.\n\nFor `/`, two whole numbers give a whole number. For `+`, both sides must be numbers of the same type or both must be text. For large numbers, check whether the calculation goes past the limit of its type.\n\nVariables need a conversion that is written out. Only numbers written directly adapt by themselves.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-variables-2-division",
      prompt: predict,
      explanation: {
        id: "a / b membagi dua int, jadi desimalnya dibuang dan hasilnya 4. Desimal dibuang ke arah nol, sehingga -a / b adalah -4, bukan -5. Kalau kedua sisi diubah dulu, hasilnya 4.5. Di baris 11 pembagian selesai lebih dulu, jadi float64 hanya menerima 4, yang dicetak tanpa titik. int membuang desimal dan tidak membulatkan, jadi 4.9 menjadi 4.",
        en: "a / b divides two ints, so the decimals are dropped and the result is 4. Decimals are dropped toward zero, so -a / b is -4, not -5. When both sides are converted first, the result is 4.5. On line 11 the division finishes first, so float64 only receives 4, which is printed without a point. int drops decimals and does not round, so 4.9 becomes 4.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	a := 9
	b := 2
	fmt.Println(a / b)
	fmt.Println(-a / b)
	fmt.Println(float64(a) / float64(b))
	fmt.Println(float64(a / b))
	price := 4.9
	fmt.Println(int(price))
}`,
      },
    },
    {
      ...base,
      id: "go-variables-2-text-and-number",
      prompt: {
        id: "Apa output program ini? Tanda _ di baris 10 membuang hasil kedua dari Atoi, yaitu error-nya.",
        en: "What does this program print? The _ on line 10 throws away the second result of Atoi, the error.",
      },
      code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	text := "6"
	number, _ := strconv.Atoi(text)
	fmt.Println(text + "2")
	fmt.Println(number + 2)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "8, lalu 8", en: "8, then 8" },
            { id: "62, lalu 62", en: "62, then 62" },
            { id: "62, lalu 8", en: "62, then 8" },
            { id: "Kode tidak bisa di-compile", en: "The code does not compile" },
          ],
        },
      ],
      explanation: {
        id: "text dan \"2\" adalah dua string, jadi + menggabungkannya menjadi 62. Atoi memberi int 6, sehingga + menjumlahkan dan hasilnya 8. Kodenya bisa di-compile karena setiap + memakai dua nilai dengan tipe yang cocok. text + 2 tanpa tanda kutip akan ditolak.",
        en: "text and \"2\" are two strings, so + joins them into 62. Atoi gives the int 6, so + adds and the result is 8. The code compiles because each + uses two values whose types fit. text + 2 without quotes would be rejected.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-variables-2-convert-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "count adalah int 35, jadi count + 1 adalah 36. Itoa mengubahnya menjadi teks \"36\". Setelah itu label + text menggabungkan teks menjadi \"3635\", bukan 71. Baris 13 mengubahnya kembali menjadi angka, lalu 3635 - 35 = 3600.",
        en: "count is the int 35, so count + 1 is 36. Itoa turns it into the text \"36\". Then label + text joins text into \"3635\", not 71. Line 13 turns it back into a number, and then 3635 - 35 = 3600.",
      },
      task: {
        type: "trace",
        code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	text := "35"
	count, _ := strconv.Atoi(text)
	label := strconv.Itoa(count + 1)
	label = label + text
	total, _ := strconv.Atoi(label)
	total = total - count
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["count", "label"] },
          { line: 12, visit: 1, variables: ["label"] },
          { line: 14, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-variables-2-runes-and-constants",
      prompt: predict,
      explanation: {
        id: "Nomor 'a' adalah 97, jadi letter + 2 dicetak sebagai angka 99. string mengubah nomor 99 menjadi teks c. 5 / 2 memakai dua angka bulat, jadi half berisi 2 walaupun tipenya float64. Dengan 2.0 hasilnya 2.5.",
        en: "The number of 'a' is 97, so letter + 2 is printed as the number 99. string turns the number 99 into the text c. 5 / 2 uses two whole numbers, so half holds 2 even though its type is float64. With 2.0 the result is 2.5.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	letter := 'a'
	fmt.Println(letter + 2)
	fmt.Println(string(letter + 2))
	var half float64 = 5 / 2
	fmt.Println(half)
	fmt.Println(5 / 2.0)
}`,
      },
    },
    {
      ...base,
      id: "go-variables-2-overflow",
      prompt: {
        id: "Bagian pertama: apa output program ini? Nilai int32 terbesar adalah 2147483647. Bagian kedua tidak terkait dengan program ini: dari empat deklarasi terpisah, mana yang ditolak compiler karena tipenya?",
        en: "First part: what does this program print? The largest int32 is 2147483647. The second part is not about this program: of four separate declarations, which one does the compiler reject because of its type?",
      },
      code: `package main

import "fmt"

func main() {
	var views int32 = 1500000000
	total := int64(views + views)
	fmt.Println(total)
}`,
      choices: [
        {
          prompt: { id: "Output program", en: "Program output" },
          options: [
            { id: "3000000000", en: "3000000000" },
            { id: "-1294967296", en: "-1294967296" },
            { id: "2147483647", en: "2147483647" },
            { id: "Berhenti dengan error", en: "Stops with an error" },
          ],
        },
        {
          prompt: { id: "Ditolak compiler", en: "Rejected by the compiler" },
          options: [
            { id: "var a float64 = 5", en: "var a float64 = 5" },
            { id: "var b int = 5.0", en: "var b int = 5.0" },
            { id: "var c int = 5.5", en: "var c int = 5.5" },
            { id: "var d int64 = 5", en: "var d int64 = 5" },
          ],
        },
      ],
      explanation: {
        id: "views + views menjumlahkan dua int32, jadi hasilnya berputar melewati batas menjadi -1294967296 sebelum diubah ke int64. Overflow tidak menimbulkan error. Tulis int64(views) + int64(views) untuk mendapat 3000000000. Pada bagian kedua, angka yang ditulis langsung menyesuaikan diri selama nilainya cocok. 5.0 bulat, jadi boleh menjadi int. 5.5 akan kehilangan desimalnya, jadi ditolak.",
        en: "views + views adds two int32 values, so the result wraps past the limit to -1294967296 before it is turned into an int64. Overflow causes no error. Write int64(views) + int64(views) to get 3000000000. In the second part, a number written directly adapts as long as its value fits. 5.0 is whole, so it may become an int. 5.5 would lose its decimals, so it is rejected.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-variables-2-average",
      prompt: {
        id: "average(a, b) harus mengembalikan rata-rata dua angka sebagai float64, termasuk bagian desimalnya. a dan b adalah bilangan bulat dari -1000000 sampai 1000000. Kode ini salah. Perbaiki.",
        en: "average(a, b) must return the average of two numbers as a float64, including the decimal part. a and b are whole numbers from -1000000 to 1000000. This code is wrong. Fix it.",
      },
      starter: `func average(a, b int) float64 {
	return float64((a + b) / 2)
}`,
      solution: `func average(a, b int) float64 {
	return float64(a+b) / 2
}`,
      explanation: {
        id: "Kode lama membagi dua int, jadi desimalnya hilang sebelum float64 bekerja. Ubah jumlahnya dulu, baru bagi. Angka 2 yang ditulis langsung menyesuaikan diri menjadi float64, jadi tidak perlu diubah.",
        en: "The old code divides two ints, so the decimals are gone before float64 does its work. Convert the sum first, then divide. The number 2 is written directly and adapts to float64, so it needs no conversion.",
      },
      task: {
        type: "code",
        tests: [
          { call: "average(4, 9)", expected: "6.5" },
          { call: "average(6, 12)", expected: "9.0" },
          { call: "average(-3, 0)", expected: "-1.5", hidden: true },
          { call: "average(1000000, 999999)", expected: "999999.5", hidden: true },
        ],
      },
    },
  ],
};

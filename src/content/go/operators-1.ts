import type { LevelContent } from "../types";

const base = { version: 1, level: "operators-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const operators1: LevelContent = {
  lesson: {
    level: "operators-1",
    sections: [
      {
        title: { id: "Operator seperti tombol kalkulator", en: "Operators are like calculator keys" },
        body: {
          id: "Bayangkan kalkulator. Kamu memasukkan angka, menekan tombol, lalu mendapat hasil. Di program, tombol itu disebut operator, dan angka yang diolah disebut operand. Gabungan keduanya disebut expression, misalnya `3 + 4`.\n\nAda `+`, `-`, `*` untuk kali, `/` untuk bagi, dan `%` untuk sisa bagi. Expression ini menghasilkan sebuah nilai, dan nilai itu bisa disimpan di variabel atau langsung dicetak.\n\nTipe operand menentukan hasilnya. Dua bilangan bulat memberi bilangan bulat, jadi `11 / 2` adalah 5. Dengan angka desimal, `11 / 2.0` adalah 5.5. `%` hanya bekerja untuk bilangan bulat.\n\nGo tidak punya operator pangkat. Pakai `math.Pow(2, 5)` dari package `math`. Hasilnya `float64` 32, yang dicetak tanpa titik desimal.",
          en: "Picture a calculator. You enter numbers, press a key, and get a result. In a program, the key is called an operator, and the numbers it works on are called operands. Together they form an expression, such as `3 + 4`.\n\nThere is `+`, `-`, `*` for multiply, `/` for divide, and `%` for remainder. Such an expression produces a value, and you can store that value in a variable or print it right away.\n\nThe type of the operands decides the result. Two whole numbers give a whole number, so `11 / 2` is 5. With a decimal number, `11 / 2.0` is 5.5. `%` works only for whole numbers.\n\nGo has no power operator. Use `math.Pow(2, 5)` from the package `math`. The result is the `float64` 32, which is printed without a decimal point.",
        },
        code: `package main

import (
	"fmt"
	"math"
)

func main() {
	fmt.Println(11 + 2)
	fmt.Println(11 / 2)
	fmt.Println(11 / 2.0)
	fmt.Println(11 % 2)
	fmt.Println(math.Pow(2, 5))
}`,
      },
      {
        title: { id: "Urutan pengerjaan dan tanda kurung", en: "Order of operations and parentheses" },
        body: {
          id: "Komputer tidak selalu menghitung dari kiri ke kanan. Urutannya: tanda kurung dulu, lalu `*`, `/`, `%`, dan terakhir `+` dan `-`. Jadi `2 + 5*4` adalah 22, sedangkan `(2 + 5) * 4` adalah 28.\n\nOperator yang setingkat dikerjakan dari kiri ke kanan. `14 - 6 - 5` berarti `(14 - 6) - 5`, hasilnya 3.\n\nPada bilangan bulat, urutan ini bisa mengubah hasil. `9 / 2 * 2` adalah 8, karena 9 / 2 sudah menjadi 4 sebelum dikali. `9 * 2 / 2` adalah 9.\n\nAlat bernama gofmt merapikan kode Go. Ia sering merapatkan operator yang dikerjakan lebih dulu, seperti `5*4` di atas. Jarak itu hanya petunjuk untuk mata. Yang menentukan tetap aturan urutannya.",
          en: "The computer does not always work from left to right. The order is: parentheses first, then `*`, `/`, `%`, and finally `+` and `-`. So `2 + 5*4` is 22, while `(2 + 5) * 4` is 28.\n\nOperators on the same level run from left to right. `14 - 6 - 5` means `(14 - 6) - 5`, which gives 3.\n\nWith whole numbers, this order can change the result. `9 / 2 * 2` is 8, because 9 / 2 is already 4 before the multiplication. `9 * 2 / 2` is 9.\n\nA tool called gofmt tidies Go code. It often removes the spaces around the operator that runs first, as in `5*4` above. That spacing is only a hint for your eyes. The order rules are what decide.",
        },
      },
      {
        title: { id: "Sisa bagi dengan %", en: "Remainders with %" },
        body: {
          id: "Misalkan kamu membagi 19 permen ke 4 anak. Tiap anak dapat 4 dan tersisa 3. `19 / 4` memberi 4, dan `19 % 4` memberi 3.\n\nSisa bagi berguna untuk memeriksa bilangan genap (`n%2 == 0`), mengambil digit terakhir dari bilangan positif (`n % 10`), atau membuat hitungan yang berputar seperti jam.\n\nHati-hati dengan angka negatif. `/` membuang desimal ke arah nol, jadi -19 / 4 adalah -4. Sisanya adalah -19 - (-16), yaitu -3. Tanda hasil `%` mengikuti angka di kiri, jadi baris 9 memberi sisa 3.\n\nUntuk hasil yang selalu 0 atau lebih dengan pembagi positif, tambahkan pembaginya lalu ambil sisa sekali lagi, seperti di baris 10. Membagi bilangan bulat dengan variabel yang berisi 0, juga dengan `%`, menghentikan program dengan panic, yaitu error saat program berjalan.",
          en: "Say you share 19 candies among 4 children. Each child gets 4 and 3 are left over. `19 / 4` gives 4, and `19 % 4` gives 3.\n\nThe remainder helps you check for even numbers (`n%2 == 0`), take the last digit of a positive number (`n % 10`), or make a count that wraps around like a clock.\n\nBe careful with negative numbers. `/` drops the decimals toward zero, so -19 / 4 is -4. The remainder is -19 - (-16), which is -3. The sign of a `%` result follows the left number, so line 9 gives the remainder 3.\n\nFor a result that is always 0 or more with a positive divisor, add the divisor and take the remainder once more, as on line 10. Dividing a whole number by a variable that holds 0, also with `%`, stops the program with a panic, an error while the program runs.",
        },
        code: `package main

import "fmt"

func main() {
	n := 19
	fmt.Println(n/4, n%4)
	fmt.Println(-n/4, -n%4)
	fmt.Println(n/-4, n%-4)
	fmt.Println((-n%4 + 4) % 4)
}`,
      },
      {
        title: { id: "Compound assignment, ++ dan --", en: "Compound assignment, ++ and --" },
        body: {
          id: "`x += 7` adalah cara singkat untuk `x = x + 7`. Bentuk yang sama ada untuk `-=`, `*=`, `/=`, dan `%=`. Sisi kanan dihitung utuh dulu, jadi `x /= 2 + 3` berarti `x = x / (2 + 3)`.\n\n`x++` menambah 1 dan `x--` mengurangi 1. Di Go keduanya adalah perintah yang berdiri sendiri, bukan expression. Jadi `y := x++` dan `fmt.Println(x++)` ditolak compiler. Bentuk `++x` juga tidak ada.\n\nIkuti program di bawah. Baris 7 membuat `x` bernilai 12, dan baris 8 menjadikannya 13. Baris 9 menyalin 13 ke `old`. Baris 10 mengembalikan `x` ke 12. Baris 11 menghitung 12 / 5 sebagai bilangan bulat, jadi `x` menjadi 2. Output: `13 2`.",
          en: "`x += 7` is a short way to write `x = x + 7`. The same form exists for `-=`, `*=`, `/=` and `%=`. The whole right side is computed first, so `x /= 2 + 3` means `x = x / (2 + 3)`.\n\n`x++` adds 1 and `x--` subtracts 1. In Go both are statements that stand on their own, not expressions. So `y := x++` and `fmt.Println(x++)` are rejected by the compiler. The form `++x` does not exist either.\n\nFollow the program below. Line 7 makes `x` equal 12, and line 8 makes it 13. Line 9 copies 13 into `old`. Line 10 brings `x` back to 12. Line 11 computes 12 / 5 as whole numbers, so `x` becomes 2. Output: `13 2`.",
        },
        code: `package main

import "fmt"

func main() {
	x := 5
	x += 7
	x++
	old := x
	x--
	x /= 2 + 3
	fmt.Println(old, x)
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Cek ini saat membaca expression. Lihat tipenya. Kerjakan tanda kurung dulu. Kerjakan `*`, `/`, `%` sebelum `+`, `-`. Untuk yang setingkat, jalan dari kiri.\n\nUntuk `%`, lihat tanda angka di kiri. Untuk `x *= ...`, hitung seluruh bagian kanan dulu.\n\nKesalahan yang sering terjadi: lupa bahwa `/` pada dua bilangan bulat membuang desimal, mengira `%` selalu positif, dan lupa bahwa `x + 1` saja tidak mengubah `x`. Tulis nilai setiap variabel baris demi baris.",
          en: "Check this when you read an expression. Look at the types. Do parentheses first. Do `*`, `/`, `%` before `+`, `-`. On the same level, go from the left.\n\nFor `%`, look at the sign of the left number. For `x *= ...`, compute the whole right side first.\n\nCommon mistakes: forgetting that `/` on two whole numbers drops the decimals, thinking `%` is always positive, and forgetting that `x + 1` alone does not change `x`. Write down every variable line by line.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-operators-1-precedence",
      prompt: predict,
      explanation: {
        id: "* dan / dikerjakan sebelum + dan -, kecuali ada tanda kurung. Operator yang setingkat dikerjakan dari kiri ke kanan, jadi 20 - 8 - 3 adalah 12 - 3. 23 / 4 menghasilkan 5, lalu 5 * 4 adalah 20. Kesalahan umum adalah menjawab 23, seolah-olah desimalnya tidak dibuang.",
        en: "* and / run before + and -, unless parentheses say otherwise. Operators on the same level run from left to right, so 20 - 8 - 3 is 12 - 3. 23 / 4 gives 5, and then 5 * 4 is 20. A common mistake is to answer 23, as if the decimals were not dropped.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	fmt.Println(5 + 2*3)
	fmt.Println((5 + 2) * 3)
	fmt.Println(20 - 8 - 3)
	fmt.Println(23 / 4 * 4)
}`,
      },
    },
    {
      ...base,
      id: "go-operators-1-negative-remainder",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	fmt.Println(-11/4, -11%4)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "-3 1", en: "-3 1" },
            { id: "-2 3", en: "-2 3" },
            { id: "-3 -3", en: "-3 -3" },
            { id: "-2 -3", en: "-2 -3" },
          ],
        },
      ],
      explanation: {
        id: "-11 / 4 adalah -2.75, dan desimalnya dibuang ke arah nol, jadi hasilnya -2, bukan -3. Sisanya adalah -11 - (-2 * 4) = -11 + 8 = -3. Tanda hasil % mengikuti angka di sebelah kiri, jadi jangan mengira % selalu positif.",
        en: "-11 / 4 is -2.75, and the decimals are dropped toward zero, so the result is -2, not -3. The remainder is -11 - (-2 * 4) = -11 + 8 = -3. The sign of % follows the number on the left, so do not assume that % is always positive.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-operators-1-increment",
      prompt: fill,
      explanation: {
        id: "a++ membuat a menjadi 10, dan b menyalin 10. Dua kali a-- menurunkan a menjadi 8, tetapi b tidak ikut berubah karena hanya salinan. Terakhir b += a menghitung 10 + 8 = 18.",
        en: "a++ makes a 10, and b copies 10. Two times a-- lowers a to 8, but b does not change along with it because it is only a copy. Finally b += a computes 10 + 8 = 18.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	a := 9
	a++
	b := a
	a--
	a--
	b += a
	fmt.Println(a, b)
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["a", "b"] },
          { line: 10, visit: 1, variables: ["a", "b"] },
          { line: 11, visit: 1, variables: ["a", "b"] },
        ],
      },
    },
    {
      ...base,
      id: "go-operators-1-compound",
      prompt: predict,
      explanation: {
        id: "x *= 1 + 2 berarti x = x * (1 + 2), yaitu 21, lalu x %= 8 menghasilkan 5. x -= 2 * 4 mengurangi 8, jadi x menjadi -3. x + 1 hanya menghitung -2 untuk dicetak dan tidak mengubah x. Setelah x++, x benar-benar -2, sehingga x * 3 adalah -6.",
        en: "x *= 1 + 2 means x = x * (1 + 2), which is 21, and then x %= 8 gives 5. x -= 2 * 4 subtracts 8, so x becomes -3. x + 1 only computes -2 for printing and does not change x. After x++, x really is -2, so x * 3 is -6.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	x := 7
	x *= 1 + 2
	x %= 8
	fmt.Println(x)
	x -= 2 * 4
	fmt.Println(x + 1)
	x++
	fmt.Println(x * 3)
}`,
      },
    },
    {
      ...base,
      id: "go-operators-1-mixed-trace",
      prompt: fill,
      explanation: {
        id: "% dan * setingkat, jadi baris 7 berjalan dari kiri: 5 % 3 = 2, lalu 2 * 4 = 8. Setelah i menjadi -7, i % 4 adalah -3 karena tandanya mengikuti angka di kiri, sehingga total menjadi 5. Baris 10 menghitung 5 / 2 sebagai bilangan bulat, jadi total menjadi 2, bukan 2.5.",
        en: "% and * are on the same level, so line 7 runs from the left: 5 % 3 = 2, then 2 * 4 = 8. After i becomes -7, i % 4 is -3 because the sign follows the number on the left, so total becomes 5. Line 10 computes 5 / 2 as whole numbers, so total becomes 2, not 2.5.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	i := 5
	total := i % 3 * 4
	i -= 12
	total += i % 4
	total /= 2
	fmt.Println(i, total)
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["i", "total"] },
          { line: 9, visit: 1, variables: ["i", "total"] },
          { line: 10, visit: 1, variables: ["i", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-operators-1-wrap-day",
      prompt: {
        id: "wrapDay(day, shift) menggeser hari sebanyak shift hari dan mengembalikan nomor hari dari 0 sampai 6. day adalah bilangan bulat 0 sampai 6. shift adalah bilangan bulat dari -100000 sampai 100000. Kode ini salah untuk shift negatif. Perbaiki.",
        en: "wrapDay(day, shift) moves a weekday by shift days and returns a day number from 0 to 6. day is a whole number from 0 to 6. shift is a whole number from -100000 to 100000. This code is wrong for a negative shift. Fix it.",
      },
      starter: `func wrapDay(day, shift int) int {
	return (day + shift) % 7
}`,
      solution: `func wrapDay(day, shift int) int {
	return ((day+shift)%7 + 7) % 7
}`,
      explanation: {
        id: "% bisa menghasilkan angka negatif, misalnya -3 % 7 adalah -3. Tambahkan 7 lalu ambil % 7 sekali lagi agar hasilnya selalu 0 sampai 6. Menambah 7 saja tanpa % pertama gagal untuk shift yang sangat negatif.",
        en: "% can give a negative number, for example -3 % 7 is -3. Add 7 and take % 7 once more so the result is always from 0 to 6. Adding 7 without the first % fails for a very negative shift.",
      },
      task: {
        type: "code",
        tests: [
          { call: "wrapDay(5, 4)", expected: "2" },
          { call: "wrapDay(2, -5)", expected: "4" },
          { call: "wrapDay(0, -7)", expected: "0", hidden: true },
          { call: "wrapDay(6, 1)", expected: "0", hidden: true },
          { call: "wrapDay(3, -25)", expected: "6", hidden: true },
        ],
      },
    },
  ],
};

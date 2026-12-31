import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "operators-3" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const operators3: LevelContent = {
  lesson: {
    level: "operators-3",
    sections: [
      {
        title: { id: "Deretan sakelar", en: "A row of switches" },
        body: {
          id: "Bayangkan deretan sakelar lampu. Setiap sakelar hanya menyala atau mati. Komputer menyimpan angka seperti itu: deretan bit bernilai 1 atau 0.\n\nDalam biner, posisi paling kanan adalah bit 0 dan bernilai 1. Ke kiri nilainya 2, 4, 8, 16, dan seterusnya. Jadi `0b11010` berarti 16 + 8 + 2 = 26. Awalan `0b` menandai angka biner, dan `%b` di `fmt.Printf()` menampilkan angka dalam biner.\n\nKapan ini berguna? Saat menyimpan banyak pilihan ya/tidak dalam satu angka, mengatur permission, atau mengerjakan soal subset. Kamu tidak memerlukannya setiap hari, tetapi soal interview kadang memakainya.",
          en: "Picture a row of light switches. Each switch is only on or off. A computer stores numbers like that: a row of bits that are 1 or 0.\n\nIn binary, the far right position is bit 0 and is worth 1. Moving left, the positions are worth 2, 4, 8, 16, and so on. So `0b11010` means 16 + 8 + 2 = 26. The prefix `0b` marks a binary number, and `%b` in `fmt.Printf()` shows a number in binary.\n\nWhen is this useful? When you store many yes/no choices in one number, handle permissions, or solve subset problems. You do not need it every day, but interview questions sometimes use it.",
        },
        code: `package main

import "fmt"

func main() {
	n := 0b11010
	fmt.Println(n)
	fmt.Printf("%b\\n", 13)
}`,
      },
      {
        title: { id: "AND, OR, XOR, dan NOT", en: "AND, OR, XOR, and NOT" },
        body: {
          id: "Operator bitwise membandingkan bit pada posisi yang sama. `&` memberi 1 jika kedua bit 1. `|` memberi 1 jika minimal satu bit 1. `^` di antara dua angka memberi 1 jika kedua bit berbeda.\n\nIkuti program di bawah dengan 11 (`1011`) dan 6 (`0110`). Baris 8 menghasilkan `0010`, yaitu 2. Baris 9 menghasilkan `1111`, yaitu 15. Baris 10 menghasilkan `1101`, yaitu 13.\n\n`^` di depan satu angka punya arti lain: membalik semua bit. Untuk `int`, hasil `^x` sama dengan `-x - 1`, jadi `^11` adalah -12.\n\nJangan tertukar: `&&` hanya menerima `bool`, sedangkan `&` hanya menerima bilangan bulat. `^` juga bukan pangkat.",
          en: "Bitwise operators compare the bits in the same position. `&` gives 1 when both bits are 1. `|` gives 1 when at least one bit is 1. `^` between two numbers gives 1 when the two bits differ.\n\nFollow the program below with 11 (`1011`) and 6 (`0110`). Line 8 gives `0010`, which is 2. Line 9 gives `1111`, which is 15. Line 10 gives `1101`, which is 13.\n\n`^` in front of one number has another meaning: it flips every bit. For an `int`, `^x` equals `-x - 1`, so `^11` is -12.\n\nDo not confuse them: `&&` accepts only `bool`, while `&` accepts only whole numbers. `^` is not a power either.",
        },
        code: `package main

import "fmt"

func main() {
	a := 11
	b := 6
	fmt.Println(a & b)
	fmt.Println(a | b)
	fmt.Println(a ^ b)
	fmt.Println(^a)
}`,
      },
      {
        title: { id: "Shift", en: "Shifts" },
        body: {
          id: "`x << n` menggeser bit ke kiri sebanyak `n` posisi. Selama hasilnya masih muat, ini sama dengan dikali 2 pangkat `n`. `3 << 4` adalah 3 * 16 = 48.\n\n`x >> n` menggeser ke kanan dan membuang bit paling kanan, seperti dibagi 2 pangkat `n` lalu dibulatkan ke bawah. `29 >> 2` adalah 7, karena 29 / 4 adalah 7.25.\n\nUntuk angka negatif, ke bawah berarti menjauhi nol. Baris 9 mencetak `-4 -3`: `-7 >> 1` adalah -4, sedangkan `-7 / 2` membuang desimal ke arah nol dan menjadi -3.\n\nTipe seperti `uint8` tidak punya angka negatif. Isinya 0 sampai 255, yaitu delapan bit. Shift ke kanan pada tipe ini selalu mengisi 0 dari kiri. 240 adalah `11110000`, jadi baris 11 mencetak 15.",
          en: "`x << n` shifts the bits left by `n` positions. As long as the result still fits, this equals multiplying by 2 to the power `n`. `3 << 4` is 3 * 16 = 48.\n\n`x >> n` shifts right and drops the far right bits, like dividing by 2 to the power `n` and rounding down. `29 >> 2` is 7, because 29 / 4 is 7.25.\n\nFor negative numbers, down means away from zero. Line 9 prints `-4 -3`: `-7 >> 1` is -4, while `-7 / 2` drops the decimals toward zero and becomes -3.\n\nA type such as `uint8` has no negative numbers. It holds 0 to 255, which is eight bits. A right shift on this type always fills in 0 from the left. 240 is `11110000`, so line 11 prints 15.",
        },
        code: `package main

import "fmt"

func main() {
	fmt.Println(3 << 4)
	fmt.Println(29 >> 2)
	n := -7
	fmt.Println(n>>1, n/2)
	var b uint8 = 240
	fmt.Println(b >> 4)
}`,
      },
      {
        title: { id: "Menyalakan, mematikan, dan memeriksa bit", en: "Setting, clearing, and testing a bit" },
        body: {
          id: "`1 << i` adalah mask: angka yang hanya bit ke-`i`-nya menyala. Dengan mask, kamu bisa mengubah satu bit tanpa mengganggu yang lain.\n\nNyalakan dengan `x | mask`. Balik dengan `x ^ mask`. Matikan dengan `x &^ mask`. Operator `&^` disebut AND NOT: ia mematikan setiap bit yang menyala di mask. Hasilnya sama dengan `x & (^mask)`.\n\nPeriksa dengan `x&mask != 0`. Hasil `x & mask` adalah 0 atau nilai bit tersebut, misalnya 8, bukan selalu 1.\n\nDi Go, `&`, `&^`, `<<`, dan `>>` setingkat dengan `*`, sedangkan `|` dan `^` setingkat dengan `+`. Semuanya dikerjakan sebelum perbandingan. Jadi `1<<2 + 1` berarti `(1 << 2) + 1`, yaitu 5. Kalau ragu, tulis tanda kurung.",
          en: "`1 << i` is a mask: a number with only bit `i` on. With a mask, you can change one bit without touching the others.\n\nSet it with `x | mask`. Toggle it with `x ^ mask`. Clear it with `x &^ mask`. The operator `&^` is called AND NOT: it turns off every bit that is on in the mask. The result is the same as `x & (^mask)`.\n\nTest it with `x&mask != 0`. The result of `x & mask` is 0 or the value of that bit, such as 8, not always 1.\n\nIn Go, `&`, `&^`, `<<` and `>>` are on the same level as `*`, while `|` and `^` are on the same level as `+`. All of them run before comparisons. So `1<<2 + 1` means `(1 << 2) + 1`, which is 5. When in doubt, write parentheses.",
        },
        code: `package main

import "fmt"

func main() {
	x := 0b0001
	mask := 1 << 3
	x = x | mask
	fmt.Println(x)
	fmt.Println(x&mask != 0)
	x = x &^ mask
	fmt.Println(x)
}`,
      },
      {
        title: { id: "Ukuran tipe dan ringkasan", en: "Type size and summary" },
        body: {
          id: "Jumlah bit sebuah tipe terbatas. Bit yang digeser keluar dari sisi kiri hilang. `uint8` punya 8 bit, jadi `200 << 1` tidak menjadi 400. Baris 7 mencetak 400 - 256 = 144.\n\n`int` biasanya punya 64 bit, jadi `one << 40` masih muat. Geseran sebanyak 64 membuang semua bit, sehingga baris 9 mencetak 0.\n\nKadang kamu hanya ingin 8 bit paling kanan. Pakai `x & 0xFF`. `0xFF` adalah 255, yaitu delapan bit 1. 300 adalah 256 + 44, jadi baris 12 mencetak 44.\n\nRingkasan: tulis kedua angka dalam biner, kerjakan per posisi, lalu ubah kembali ke desimal. Waspadai `^` yang punya dua arti, `&^` yang mematikan bit, dan hasil yang tidak muat di tipenya.",
          en: "A type has a limited number of bits. Bits that are shifted out on the left are lost. A `uint8` has 8 bits, so `200 << 1` does not become 400. Line 7 prints 400 - 256 = 144.\n\nAn `int` usually has 64 bits, so `one << 40` still fits. A shift by 64 pushes out every bit, so line 9 prints 0.\n\nSometimes you want only the 8 far right bits. Use `x & 0xFF`. `0xFF` is 255, which is eight 1 bits. 300 is 256 + 44, so line 12 prints 44.\n\nSummary: write both numbers in binary, work position by position, then convert back to decimal. Watch out for `^` with its two meanings, `&^` that clears bits, and results that do not fit in their type.",
        },
        code: `package main

import "fmt"

func main() {
	var b uint8 = 200
	fmt.Println(b << 1)
	one := 1
	fmt.Println(one << 64)
	fmt.Println(one << 40)
	x := 300
	fmt.Println(x & 0xFF)
}`,
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-operators-3-and-or-xor",
      prompt: predict,
      explanation: {
        id: "Dalam biner, 13 adalah 1101 dan 7 adalah 0111. AND menyisakan 0101 (5), OR menghasilkan 1111 (15), dan XOR menghasilkan 1010 (10). &^ mematikan di 13 semua bit yang menyala di 7, sehingga hanya 1000 (8) yang tersisa.",
        en: "In binary, 13 is 1101 and 7 is 0111. AND keeps 0101 (5), OR gives 1111 (15) and XOR gives 1010 (10). &^ turns off in 13 every bit that is on in 7, so only 1000 (8) is left.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	fmt.Println(13 & 7)
	fmt.Println(13 | 7)
	fmt.Println(13 ^ 7)
	fmt.Println(13 &^ 7)
}`,
      },
    },
    {
      ...base,
      id: "go-operators-3-binary-shift",
      prompt: { id: "Tentukan nilai desimal setiap ekspresi.", en: "Find the decimal value of each expression." },
      choices: [
        {
          prompt: { id: "0b10011", en: "0b10011" },
          options: [
            { id: "19", en: "19" },
            { id: "25", en: "25" },
            { id: "10011", en: "10011" },
          ],
        },
        {
          prompt: { id: "6 << 3", en: "6 << 3" },
          options: [
            { id: "9", en: "9" },
            { id: "18", en: "18" },
            { id: "216", en: "216" },
            { id: "48", en: "48" },
          ],
        },
      ],
      explanation: {
        id: "0b10011 berarti 16 + 0 + 0 + 2 + 1 = 19. Jawaban 25 muncul kalau bit dibaca dari arah yang salah. Geser kiri 3 posisi mengalikan dengan 2 * 2 * 2 = 8, jadi 6 << 3 = 48. Kesalahan umum adalah menganggap << 3 sebagai kali 3 atau pangkat 3.",
        en: "0b10011 means 16 + 0 + 0 + 2 + 1 = 19. The answer 25 comes from reading the bits in the wrong direction. Shifting left by 3 multiplies by 2 * 2 * 2 = 8, so 6 << 3 = 48. A common mistake is to read << 3 as times 3 or as raising to the power 3.",
      },
      task: { type: "choice", answers: [0, 3] },
    },
    {
      ...base,
      id: "go-operators-3-flags-trace",
      prompt: {
        id: "Isi nilai flags (desimal) tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in flags (in decimal) right after the given line has run.",
      },
      explanation: {
        id: "Baris 7 dan 8 menyalakan bit 3 dan bit 0, jadi flags = 8 + 1 = 9. &^= di baris 9 mematikan bit 3 sehingga tersisa 1. Baris 10 membalik bit 4 yang tadinya mati, jadi hasilnya 1 + 16 = 17.",
        en: "Lines 7 and 8 set bit 3 and bit 0, so flags = 8 + 1 = 9. The &^= on line 9 clears bit 3 and leaves 1. Line 10 toggles bit 4, which was off, so the result is 1 + 16 = 17.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	flags := 0
	flags |= 1 << 3
	flags |= 1 << 0
	flags &^= 1 << 3
	flags ^= 1 << 4
	fmt.Println(flags)
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["flags"] },
          { line: 9, visit: 1, variables: ["flags"] },
          { line: 10, visit: 1, variables: ["flags"] },
        ],
      },
    },
    {
      ...base,
      id: "go-operators-3-type-size",
      prompt: predict,
      explanation: {
        id: "^n sama dengan -n - 1, jadi ^6 adalah -7. >> membulatkan ke bawah, sehingga -6 >> 2 adalah -2, bukan -1. 129 adalah 10000001 dalam 8 bit. Geser kiri membuang bit 1 paling kiri dan menyisakan 00000010, yaitu 2. Geser kanan 7 posisi menyisakan bit paling kiri saja, yaitu 1.",
        en: "^n equals -n - 1, so ^6 is -7. >> rounds down, so -6 >> 2 is -2, not -1. 129 is 10000001 in 8 bits. The left shift drops the far left 1 and leaves 00000010, which is 2. The right shift by 7 leaves only the far left bit, which is 1.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	n := 6
	fmt.Println(^n)
	fmt.Println(-n >> 2)
	var b uint8 = 129
	fmt.Println(b << 1)
	fmt.Println(b >> 7)
}`,
      },
    },
    {
      ...base,
      id: "go-operators-3-test-bit",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	flags := 0b1100
	fmt.Println(flags & (1 << 2))
	fmt.Println(flags&(1<<1) != 0)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "1, lalu false", en: "1, then false" },
            { id: "4, lalu false", en: "4, then false" },
            { id: "true, lalu false", en: "true, then false" },
            { id: "4, lalu true", en: "4, then true" },
          ],
        },
      ],
      explanation: {
        id: "flags & (1 << 2) menghasilkan nilai bit itu, yaitu 4, bukan 1 atau true. Bit 1 pada 1100 mati, jadi hasil AND adalah 0. & dikerjakan sebelum !=, dan 0 != 0 bernilai false.",
        en: "flags & (1 << 2) gives the value of that bit, which is 4, not 1 or true. Bit 1 of 1100 is off, so the AND gives 0. & runs before !=, and 0 != 0 is false.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-operators-3-update-bits",
      prompt: {
        id: "updateBits(value, on, off) harus mengembalikan value dengan bit nomor on menyala dan bit nomor off mati. Bit lain tidak berubah. Nomor bit dihitung dari 0 di paling kanan. on dan off berbeda, dari 0 sampai 60, dan value tidak negatif. Lengkapi isi function-nya.",
        en: "updateBits(value, on, off) must return value with bit number on turned on and bit number off turned off. All other bits stay the same. Bits are numbered from 0 at the far right. on and off are different, from 0 to 60, and value is not negative. Complete the function body.",
      },
      starter: `func updateBits(value, on, off int) int {
	return value
}`,
      solution: `func updateBits(value, on, off int) int {
	return (value | 1<<on) &^ (1 << off)
}`,
      explanation: {
        id: "value | 1<<on menyalakan bit, baik bit itu sudah menyala atau belum. &^ (1 << off) mematikan satu bit dan membiarkan yang lain. Tanda kurung pertama wajib, karena &^ dikerjakan sebelum |. Memakai + atau - salah jika bit sudah menyala atau sudah mati.",
        en: "value | 1<<on turns the bit on whether or not it was already on. &^ (1 << off) turns one bit off and leaves the rest. The first parentheses are required, because &^ runs before |. Using + or - is wrong when the bit is already on or already off.",
      },
      task: {
        type: "code",
        tests: [
          { call: "updateBits(16, 0, 4)", expected: "1" },
          { call: "updateBits(12, 1, 2)", expected: "10" },
          { call: "updateBits(5, 2, 0)", expected: "4", hidden: true },
          { call: "updateBits(1, 4, 6)", expected: "17", hidden: true },
          { call: "updateBits(0, 40, 0)", expected: "1099511627776", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-operators-3-shift-order",
      prompt: predict,
      ...varying(
        [9, 3],
        (int) => [int(1, 9), int(2, 5)],
        ([x, n]) => ({
          explanation: {
            id: `Di Go, << dikerjakan sebelum + dan -. Jadi x<<n + 1 adalah (x << n) + 1 = ${(x << n) + 1}. Dengan tanda kurung, ${x} << ${n + 1} = ${x << (n + 1)}. 1<<n - 1 = ${1 << n} - 1 = ${(1 << n) - 1}, yaitu angka yang ${n} bit paling kanannya menyala.`,
            en: `In Go, << runs before + and -. So x<<n + 1 is (x << n) + 1 = ${(x << n) + 1}. With parentheses, ${x} << ${n + 1} = ${x << (n + 1)}. 1<<n - 1 = ${1 << n} - 1 = ${(1 << n) - 1}, a number whose ${n} far right bits are on.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	x := ${x}
	n := ${n}
	fmt.Println(x<<n + 1)
	fmt.Println(x << (n + 1))
	fmt.Println(1<<n - 1)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-operators-3-pack",
      prompt: predict,
      ...varying(
        [7, 10],
        (int) => [int(1, 15), int(1, 15)],
        ([high, low]) => ({
          explanation: {
            id: `high << 4 memindahkan ${high} ke atas empat bit paling kanan, lalu | mengisi empat bit kosong itu dengan ${low}. Hasilnya ${high} * 16 + ${low} = ${high * 16 + low}. >> 4 mengambil kembali ${high}, dan & 0b1111 hanya menyisakan empat bit paling kanan, yaitu ${low}.`,
            en: `high << 4 moves ${high} above the four far right bits, and | fills those four empty bits with ${low}. The result is ${high} * 16 + ${low} = ${high * 16 + low}. >> 4 gets ${high} back, and & 0b1111 keeps only the four far right bits, which is ${low}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	high := ${high}
	low := ${low}
	packed := high<<4 | low
	fmt.Println(packed)
	fmt.Println(packed >> 4)
	fmt.Println(packed & 0b1111)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-operators-3-flip-unsigned",
      prompt: predict,
      ...varying(
        [10],
        (int) => [int(1, 200)],
        ([x]) => ({
          explanation: {
            id: `^ membalik semua bit sesuai tipenya. uint8 hanya punya 8 bit dan tidak bisa negatif, jadi ^b adalah 255 - ${x} = ${255 - x}. Pada int, ^n adalah -n - 1 = ${-x - 1}. b dan ^b tidak punya bit yang sama, jadi b | ^b menyalakan kedelapan bit: 255.`,
            en: `^ flips every bit of the type. A uint8 has only 8 bits and cannot be negative, so ^b is 255 - ${x} = ${255 - x}. For an int, ^n is -n - 1 = ${-x - 1}. b and ^b share no bit, so b | ^b turns on all eight bits: 255.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	var b uint8 = ${x}
	n := ${x}
	fmt.Println(^b)
	fmt.Println(^n)
	fmt.Println(b | ^b)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-operators-3-read-bits",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis angka dalam desimal.",
        en: "Fill in the variables right after the given line has run. Write numbers in decimal.",
      },
      ...varying(
        [26],
        (int) => [int(8, 63)],
        ([n]) => ({
          explanation: {
            id: `${n} dalam biner adalah ${n.toString(2)}. & 1 membaca bit paling kanan, dan >>= 1 membuang bit itu. Jadi first, second, dan third berisi bit 0, 1, dan 2: ${n & 1}, ${(n >> 1) & 1}, dan ${(n >> 2) & 1}. Digit biner terbaca dari kanan ke kiri.`,
            en: `${n} in binary is ${n.toString(2)}. & 1 reads the far right bit, and >>= 1 drops that bit. So first, second and third hold bits 0, 1 and 2: ${n & 1}, ${(n >> 1) & 1} and ${(n >> 2) & 1}. Binary digits are read from right to left.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	n := ${n}
	first := n & 1
	n >>= 1
	second := n & 1
	n >>= 1
	third := n & 1
	fmt.Println(first, second, third)
}`,
            checkpoints: [
              { line: 8, visit: 1, variables: ["first", "n"] },
              { line: 10, visit: 1, variables: ["second", "n"] },
              { line: 11, visit: 1, variables: ["third"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-operators-3-xor-cancel",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis angka dalam desimal.",
        en: "Fill in the variables right after the given line has run. Write numbers in decimal.",
      },
      ...varying(
        [11, 6],
        (int) => {
          const a = int(3, 20);
          return [a, a + int(1, 12)];
        },
        ([a, b]) => ({
          explanation: {
            id: `Setelah dua baris, seen = ${a} ^ ${b} = ${a ^ b}. XOR dengan ${a} sekali lagi menghapus ${a}, karena angka yang di-XOR dengan dirinya sendiri menjadi 0. Yang tersisa ${b}. Urutannya tidak penting, jadi trik ini bisa menemukan angka yang tidak punya pasangan.`,
            en: `After two lines, seen = ${a} ^ ${b} = ${a ^ b}. XOR with ${a} once more removes ${a}, because a number XORed with itself gives 0. ${b} is left. The order does not matter, so this trick can find the number that has no pair.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	seen := 0
	seen ^= ${a}
	seen ^= ${b}
	seen ^= ${a}
	fmt.Println(seen)
}`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["seen"] },
              { line: 8, visit: 1, variables: ["seen"] },
              { line: 9, visit: 1, variables: ["seen"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-operators-3-one-bit",
      prompt: {
        id: "n adalah int dari 1 sampai 1000. Kondisi mana yang bernilai true tepat saat hanya satu bit pada n yang menyala (1, 2, 4, 8, dan seterusnya)?",
        en: "n is an int from 1 to 1000. Which condition is true exactly when only one bit of n is on (1, 2, 4, 8 and so on)?",
      },
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "n&1 == 0", en: "n&1 == 0" },
            { id: "n&(n+1) == 0", en: "n&(n+1) == 0" },
            { id: "n%2 == 0", en: "n%2 == 0" },
            { id: "n&(n-1) == 0", en: "n&(n-1) == 0" },
          ],
        },
      ],
      explanation: {
        id: "n - 1 membalik bit menyala paling kanan dan semua bit di kanannya, jadi n&(n-1) mematikan bit itu. Hasilnya 0 hanya jika tidak ada bit lain. Memeriksa genap salah, karena 6 genap tetapi punya dua bit, dan 1 ganjil tetapi punya satu bit.",
        en: "n - 1 flips the lowest bit that is on and every bit to its right, so n&(n-1) turns that bit off. The result is 0 only if there is no other bit. Checking for even is wrong, because 6 is even but has two bits, and 1 is odd but has one bit.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-operators-3-or-and-order",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	fmt.Println(4|2&1, (4|2)&1)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "0 0", en: "0 0" },
            { id: "4 4", en: "4 4" },
            { id: "4 0", en: "4 0" },
            { id: "0 4", en: "0 4" },
          ],
        },
      ],
      explanation: {
        id: "& setingkat dengan *, sedangkan | setingkat dengan +. Jadi 4|2&1 berarti 4 | (2 & 1): 2 & 1 adalah 0, hasilnya 4. Dengan tanda kurung, 4|2 adalah 6 (110), dan 6 & 1 adalah 0. Kesalahan umum adalah membaca dari kiri ke kanan saja.",
        en: "& is on the same level as *, while | is on the same level as +. So 4|2&1 means 4 | (2 & 1): 2 & 1 is 0, which gives 4. With parentheses, 4|2 is 6 (110), and 6 & 1 is 0. A common mistake is to read strictly from left to right.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-operators-3-count-ones",
      prompt: {
        id: "Tulis countOnes(n) yang mengembalikan banyaknya bit yang menyala pada n. n adalah bilangan bulat dari 0 sampai 15, jadi paling banyak ada 4 bit. Contoh: 13 adalah 1101, hasilnya 3. Tidak perlu loop.",
        en: "Write countOnes(n), which returns how many bits of n are on. n is a whole number from 0 to 15, so there are at most 4 bits. For example, 13 is 1101, so the result is 3. No loop is needed.",
      },
      starter: `func countOnes(n int) int {
	return n & 1
}`,
      solution: `func countOnes(n int) int {
	return n&1 + n>>1&1 + n>>2&1 + n>>3&1
}`,
      explanation: {
        id: "n >> i memindahkan bit i ke posisi paling kanan, lalu & 1 membacanya sebagai 0 atau 1. Jumlahkan keempatnya. Di Go, >> dan & dikerjakan sebelum +.",
        en: "n >> i moves bit i to the far right, and & 1 reads it as 0 or 1. Add the four of them. In Go, >> and & run before +.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countOnes(13)", expected: "3" },
          { call: "countOnes(8)", expected: "1" },
          { call: "countOnes(0)", expected: "0", hidden: true },
          { call: "countOnes(15)", expected: "4", hidden: true },
          { call: "countOnes(6)", expected: "2", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-operators-3-has-all",
      prompt: {
        id: "hasAll(flags, required) harus mengembalikan true hanya jika semua bit yang menyala di required juga menyala di flags. Jika required 0, hasilnya true. Kedua angka dari 0 sampai 1000. Kode ini salah. Perbaiki.",
        en: "hasAll(flags, required) must return true only when every bit that is on in required is also on in flags. When required is 0, the result is true. Both numbers are from 0 to 1000. This code is wrong. Fix it.",
      },
      starter: `func hasAll(flags, required int) bool {
	return flags&required != 0
}`,
      solution: `func hasAll(flags, required int) bool {
	return flags&required == required
}`,
      explanation: {
        id: "flags & required menyisakan bit yang ada di keduanya. != 0 sudah true walaupun hanya satu bit yang cocok. Semua bit ada hanya jika hasilnya sama persis dengan required.",
        en: "flags & required keeps the bits that are in both. != 0 is already true when only one bit matches. Every bit is there only when the result is exactly required.",
      },
      task: {
        type: "code",
        tests: [
          { call: "hasAll(7, 5)", expected: "true" },
          { call: "hasAll(4, 5)", expected: "false" },
          { call: "hasAll(5, 5)", expected: "true", hidden: true },
          { call: "hasAll(0, 0)", expected: "true", hidden: true },
          { call: "hasAll(10, 5)", expected: "false", hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "conditional-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional1: LevelContent = {
  lesson: {
    level: "conditional-1",
    sections: [
      {
        title: { id: "Program yang bisa memilih", en: "A program that can choose" },
        body: {
          id: "Sebelum keluar rumah, kamu melihat langit. Kalau hujan, kamu membawa payung. Kalau tidak, kamu langsung berangkat. Program memilih dengan cara yang sama.\n\n`if` memeriksa sebuah kondisi. Kondisi adalah ekspresi yang hasilnya `true` atau `false`, misalnya `age >= 17`. Kalau `true`, blok di dalam kurung kurawal berjalan. Kalau `false`, blok itu dilewati.\n\n`else` adalah jalan lain yang berjalan hanya saat kondisi `if` salah. Dari blok `if` dan blok `else`, tepat satu yang berjalan. Setelah itu program lanjut ke baris di bawahnya, di sini baris 12.\n\nKondisi tidak perlu tanda kurung, tetapi kurung kurawal selalu wajib, juga untuk satu baris. `else` harus sebaris dengan kurung kurawal penutup di depannya.",
          en: "Before you leave home, you look at the sky. If it rains, you take an umbrella. If not, you just go. A program chooses in the same way.\n\n`if` checks a condition. A condition is an expression whose result is `true` or `false`, for example `age >= 17`. When it is `true`, the block inside the curly braces runs. When it is `false`, that block is skipped.\n\n`else` is the other path, which runs only when the `if` condition is false. Of the `if` block and the `else` block, exactly one runs. After that the program continues with the line below, here line 12.\n\nThe condition needs no parentheses, but the curly braces are always required, even for a single line. `else` must be on the same line as the closing brace before it.",
        },
        code: `package main

import "fmt"

func main() {
	isRaining := false
	if isRaining {
		fmt.Println("Take an umbrella")
	} else {
		fmt.Println("Just go")
	}
	fmt.Println("Leaving")
}`,
      },
      {
        title: { id: "Rantai else if", en: "The else if chain" },
        body: {
          id: "Kalau pilihannya lebih dari dua, sambung dengan `else if`. Program memeriksa kondisi satu per satu dari atas ke bawah.\n\nBegitu ada kondisi yang benar, bloknya berjalan dan seluruh sisa rantai dilewati. Kondisi di bawahnya tidak diperiksa sama sekali. `else` di akhir bersifat opsional dan berjalan kalau semua kondisi salah.\n\nPada contoh ini `score` bernilai 76. Baris 7 salah karena 76 kurang dari 90. Baris 9 benar, jadi baris 10 mencetak B. Baris 11 tidak diperiksa walaupun 76 >= 60 juga benar. Program lalu lompat ke baris 16 dan mencetak Done.",
          en: "When there are more than two choices, chain them with `else if`. The program checks the conditions one by one from top to bottom.\n\nAs soon as a condition is true, its block runs and the whole rest of the chain is skipped. The conditions below it are not checked at all. The `else` at the end is optional and runs when every condition is false.\n\nIn this example `score` is 76. Line 7 is false because 76 is below 90. Line 9 is true, so line 10 prints B. Line 11 is not checked even though 76 >= 60 is also true. The program then jumps to line 16 and prints Done.",
        },
        code: `package main

import "fmt"

func main() {
	score := 76
	if score >= 90 {
		fmt.Println("A")
	} else if score >= 70 {
		fmt.Println("B")
	} else if score >= 60 {
		fmt.Println("C")
	} else {
		fmt.Println("D")
	}
	fmt.Println("Done")
}`,
      },
      {
        title: { id: "Banyak if terpisah", en: "Several separate ifs" },
        body: {
          id: "Beberapa `if` yang ditulis terpisah adalah pertanyaan yang berdiri sendiri. Semuanya diperiksa, dan lebih dari satu blok bisa berjalan.\n\nSetiap `if` memakai nilai variabel saat baris itu dijalankan. Kalau blok sebelumnya mengubah variabel, `if` berikutnya melihat nilai yang baru.\n\nPada contoh, `energy` awalnya 3. Baris 7 benar, sehingga baris 8 mengubahnya menjadi 9. Baris 10 sekarang benar, jadi Ready dicetak. Kalau `if` di baris 10 disambung sebagai `else if`, Ready tidak akan dicetak di sini.",
          en: "Several `if`s written separately are questions that stand on their own. All of them are checked, and more than one block can run.\n\nEach `if` uses the value the variable has when that line runs. When an earlier block changes a variable, the next `if` sees the new value.\n\nIn the example, `energy` starts at 3. Line 7 is true, so line 8 changes it to 9. Line 10 is now true, so Ready is printed. If the `if` on line 10 were chained as `else if`, Ready would not be printed here.",
        },
        code: `package main

import "fmt"

func main() {
	energy := 3
	if energy < 5 {
		energy = energy + 6
	}
	if energy > 5 {
		fmt.Println("Ready")
	}
	fmt.Println(energy)
}`,
      },
      {
        title: { id: "if dengan perintah singkat", en: "An if with a short statement" },
        body: {
          id: "Kadang kamu butuh variabel hanya untuk satu pemeriksaan. Go membolehkan satu perintah singkat sebelum kondisi, dipisah titik koma: `if rest := n % 4; rest == 0 {`. Perintah itu berjalan dulu, baru kondisinya diperiksa.\n\nPada contoh, `rest` menjadi 14 % 4 = 2. `rest == 0` salah, jadi `else` berjalan dan baris 10 mencetak `left over 2`.\n\nVariabel seperti `rest` bisa dipakai di blok `if`, di `else if`, dan di `else`, tetapi tidak setelahnya. Kalau baris 12 memakai `rest`, compiler menolak kodenya. Bentuk ini sering kamu lihat untuk memeriksa error.",
          en: "Sometimes you need a variable for only one check. Go allows one short statement before the condition, separated by a semicolon: `if rest := n % 4; rest == 0 {`. That statement runs first, and then the condition is checked.\n\nIn the example, `rest` becomes 14 % 4 = 2. `rest == 0` is false, so the `else` runs and line 10 prints `left over 2`.\n\nA variable such as `rest` can be used in the `if` block, in an `else if` and in the `else`, but not after them. If line 12 used `rest`, the compiler would reject the code. You will often see this form for checking errors.",
        },
        code: `package main

import "fmt"

func main() {
	n := 14
	if rest := n % 4; rest == 0 {
		fmt.Println("even split")
	} else {
		fmt.Println("left over", rest)
	}
	fmt.Println(n)
}`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Urutan kondisi itu penting. Kalau `score >= 60` ditulis sebelum `score >= 90`, nilai 95 berhenti di cabang pertama. Cabang untuk 90 tidak pernah berjalan. Taruh syarat yang paling ketat lebih dulu.\n\nPerhatikan batas. `age > 17` salah untuk umur 17, sedangkan `age >= 17` benar. Selalu coba nilai yang tepat berada di batas.\n\nKondisi harus berupa `bool`. `if count {` dengan `int` ditolak compiler, jadi tulis `if count > 0 {`. `if count = 5 {` juga ditolak, karena `=` mengisi nilai dan `==` membandingkan.\n\nSaat menelusuri, tanyakan empat hal. Apa nilai variabel sekarang? Apakah ini `if` baru atau bagian dari rantai? Kondisi mana yang pertama benar? Baris mana yang ada di luar kurung kurawal? Dalam satu rantai paling banyak satu blok berjalan, sedangkan `if` yang terpisah diperiksa semuanya.",
          en: "The order of the conditions matters. When `score >= 60` comes before `score >= 90`, a score of 95 stops at the first branch. The branch for 90 never runs. Put the strictest rule first.\n\nWatch the limits. `age > 17` is false for age 17, while `age >= 17` is true. Always try the value that sits exactly on the limit.\n\nA condition must be a `bool`. `if count {` with an `int` is rejected by the compiler, so write `if count > 0 {`. `if count = 5 {` is rejected too, because `=` assigns a value and `==` compares.\n\nWhen you trace, ask four things. What is the value of the variable now? Is this a new `if` or part of a chain? Which condition is the first true one? Which line is outside the braces? In one chain at most one block runs, while separate `if`s are all checked.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-conditional-1-separate-ifs",
      prompt: predict,
      explanation: {
        id: "Tiga if pertama berdiri sendiri. 84 >= 60 benar, 84 >= 90 salah, dan rest adalah 84 % 10 = 4, jadi Rest 4 dicetak. Dalam rantai if / else if hanya cabang benar yang pertama yang berjalan, yaitu C. Cabang A tidak diperiksa walaupun kondisinya juga benar, lalu Done dicetak.",
        en: "The first three ifs stand alone. 84 >= 60 is true, 84 >= 90 is false, and rest is 84 % 10 = 4, so Rest 4 is printed. In the if / else if chain only the first true branch runs, which is C. Branch A is never checked even though its condition is also true, and then Done is printed.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	score := 84
	if score >= 60 {
		fmt.Println("Pass")
	}
	if score >= 90 {
		fmt.Println("Great")
	}
	if rest := score % 10; rest > 3 {
		fmt.Println("Rest", rest)
	}
	if score >= 60 {
		fmt.Println("C")
	} else if score >= 80 {
		fmt.Println("A")
	}
	fmt.Println("Done")
}`,
      },
    },
    {
      ...base,
      id: "go-conditional-1-points",
      prompt: fill,
      explanation: {
        id: "if pertama mengubah points dari 4 menjadi 13. if kedua adalah pemeriksaan baru yang memakai nilai 13, jadi bonus menjadi 5, bukan 1. Kesalahan yang umum adalah tetap memakai nilai awal 4.",
        en: "The first if changes points from 4 to 13. The second if is a new check that uses 13, so bonus becomes 5, not 1. A common mistake is to keep using the starting value 4.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	points := 4
	bonus := 0
	if points > 3 {
		points = points + 9
	}
	if points > 10 {
		bonus = 5
	} else {
		bonus = 1
	}
	points = points + bonus
	fmt.Println(points)
}`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["points", "bonus"] },
          { line: 12, visit: 1, variables: ["points", "bonus"] },
          { line: 16, visit: 1, variables: ["points", "bonus"] },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-1-weather",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	temperature := 22
	if temperature > 30 {
		fmt.Println("Hot")
	} else if temperature > 20 {
		fmt.Println("Warm")
	} else if temperature > 10 {
		fmt.Println("Cool")
	} else {
		fmt.Println("Cold")
	}
	fmt.Println("Checked")
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "Warm, lalu Checked", en: "Warm, then Checked" },
            { id: "Hanya Warm", en: "Only Warm" },
            { id: "Warm, Cool, lalu Checked", en: "Warm, Cool, then Checked" },
            { id: "Hanya Checked", en: "Only Checked" },
          ],
        },
      ],
      explanation: {
        id: "22 > 30 salah dan 22 > 20 benar, jadi Warm dicetak dan sisa rantai dilewati, walaupun 22 > 10 juga benar. fmt.Println terakhir berada di luar rantai, jadi Checked selalu dicetak.",
        en: "22 > 30 is false and 22 > 20 is true, so Warm is printed and the rest of the chain is skipped, even though 22 > 10 is also true. The last fmt.Println is outside the chain, so Checked is always printed.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-conditional-1-doors",
      prompt: predict,
      explanation: {
        id: "Cabang pertama mengubah door menjadi 4, tetapi else if di rantai yang sama tidak diperiksa lagi. if berikutnya adalah pemeriksaan baru, jadi C dicetak dan door menjadi 6. Kondisi terakhir salah, sehingga else mencetak E 6.",
        en: "The first branch changes door to 4, but the else if in the same chain is not checked anymore. The next if is a new check, so C is printed and door becomes 6. The last condition is false, so else prints E 6.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	door := 3
	if door == 3 {
		door = 4
		fmt.Println("A")
	} else if door == 4 {
		door = 5
		fmt.Println("B")
	}
	if door == 4 {
		door = 6
		fmt.Println("C")
	}
	if door == 4 {
		fmt.Println("D", door)
	} else {
		fmt.Println("E", door)
	}
}`,
      },
    },
    {
      ...base,
      id: "go-conditional-1-discount",
      prompt: fill,
      explanation: {
        id: "90 > 90 salah, sedangkan 90 >= 90 benar, jadi discount menjadi 25 dan cabang >= 50 dilewati. price lalu turun menjadi 65. if terakhir memakai nilai 65, sehingga fee menjadi 7.",
        en: "90 > 90 is false while 90 >= 90 is true, so discount becomes 25 and the >= 50 branch is skipped. price then drops to 65. The last if uses 65, so fee becomes 7.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	price := 90
	discount := 0
	fee := 0
	if price > 90 {
		discount = 30
	} else if price >= 90 {
		discount = 25
	} else if price >= 50 {
		discount = 5
	}
	price = price - discount
	if price < 90 {
		fee = 7
	}
	fmt.Println(price, fee)
}`,
        checkpoints: [
          { line: 12, visit: 1, variables: ["price", "discount"] },
          { line: 16, visit: 1, variables: ["price", "discount"] },
          { line: 18, visit: 1, variables: ["price", "fee"] },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-1-ticket-price",
      prompt: {
        id: "Lengkapi ticketPrice(age). Harganya: 0 untuk umur di bawah 5, 8 untuk umur 5 sampai 17, 15 untuk umur 18 sampai 59, dan 10 untuk umur 60 ke atas. age adalah bilangan bulat 0 atau lebih.",
        en: "Complete ticketPrice(age). The price is 0 below age 5, 8 for ages 5 to 17, 15 for ages 18 to 59, and 10 for age 60 and above. age is a whole number, 0 or more.",
      },
      starter: `func ticketPrice(age int) int {
	return 15
}`,
      solution: `func ticketPrice(age int) int {
	if age < 5 {
		return 0
	}
	if age <= 17 {
		return 8
	}
	if age <= 59 {
		return 15
	}
	return 10
}`,
      explanation: {
        id: "Susun kondisi dari batas terkecil ke terbesar, sehingga setiap cabang hanya perlu memeriksa batas atasnya. Karena return langsung keluar dari function, if terpisah di sini bekerja seperti rantai else if. Perhatikan nilai di sekitar batas: 4, 5, 17, 18, 59, dan 60. Salah memakai < atau <= akan menggeser satu umur ke harga yang salah.",
        en: "Order the conditions from the lowest limit to the highest, so each branch only checks its upper limit. Because return leaves the function right away, separate ifs work like an else if chain here. Watch the values around the limits: 4, 5, 17, 18, 59 and 60. Mixing up < and <= moves one age into the wrong price.",
      },
      task: {
        type: "code",
        tests: [
          { call: "ticketPrice(10)", expected: "8" },
          { call: "ticketPrice(30)", expected: "15" },
          { call: "[]int{ticketPrice(0), ticketPrice(4), ticketPrice(5)}", expected: "[]int{0, 0, 8}", hidden: true },
          { call: "[]int{ticketPrice(17), ticketPrice(18)}", expected: "[]int{8, 15}", hidden: true },
          { call: "[]int{ticketPrice(59), ticketPrice(60)}", expected: "[]int{15, 10}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-1-silent-chain",
      prompt: predict,
      ...varying(
        9,
        (int) => int(1, 40),
        (cars) => ({
          explanation: {
            id: `${cars} > 70 dan ${cars} > 45 sama-sama salah, dan rantai pertama tidak punya else, jadi tidak ada yang dicetak dari situ. Pada if / else, ${cars} == 0 salah sehingga else mencetak In use. Kesalahan yang umum adalah mengira setiap rantai pasti mencetak sesuatu.`,
            en: `${cars} > 70 and ${cars} > 45 are both false, and the first chain has no else, so it prints nothing. In the if / else, ${cars} == 0 is false, so else prints In use. A common mistake is to think every chain must print something.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	cars := ${cars}
	if cars > 70 {
		fmt.Println("Jammed")
	} else if cars > 45 {
		fmt.Println("Crowded")
	}
	fmt.Println("Cars", cars)
	if cars == 0 {
		fmt.Println("Unused")
	} else {
		fmt.Println("In use")
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-conditional-1-condition-only-reads",
      prompt: predict,
      ...varying(
        26,
        (int) => int(11, 50),
        (n) => ({
          explanation: {
            id: `Menghitung di dalam kondisi tidak mengubah variabel. days - 10 dan days * 5 hanya dipakai untuk memeriksa, jadi days tetap ${n}. Baris output kedua berisi ${n * 5} karena perkalian itu ditulis di dalam fmt.Println.`,
            en: `Calculating inside a condition does not change the variable. days - 10 and days * 5 are only used for the check, so days stays ${n}. The second output line shows ${n * 5} because that multiplication is written inside fmt.Println.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	days := ${n}
	if days - 10 > 0 {
		fmt.Println("Over ten", days)
	}
	if days * 5 < 50 {
		fmt.Println("Soon")
	} else {
		fmt.Println("Later", days * 5)
	}
	fmt.Println(days)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-conditional-1-overwritten-label",
      prompt: predict,
      ...varying(
        91,
        (int) => int(70, 99),
        (load) => ({
          explanation: {
            id: `Ketiga if berdiri sendiri. ${load} >= 70 benar, jadi label menjadi "heavy". Lalu ${load} >= 35 juga benar, sehingga label ditimpa menjadi "medium". Kondisi terakhir salah. Kalau ditulis sebagai rantai else if, hasilnya "heavy".`,
            en: `The three ifs stand alone. ${load} >= 70 is true, so label becomes "heavy". Then ${load} >= 35 is true too, so label is overwritten with "medium". The last condition is false. Written as an else if chain, the result would be "heavy".`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	load := ${load}
	label := "none"
	if load >= 70 {
		label = "heavy"
	}
	if load >= 35 {
		label = "medium"
	}
	if load < 15 {
		label = "light"
	}
	fmt.Println(label)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-conditional-1-bigger-smaller",
      prompt: fill,
      ...varying(
        [5, 12],
        (int) => [int(1, 20), int(1, 20)],
        ([a, gap]) => ({
          explanation: {
            id: `${a} > ${a + gap} salah, jadi hanya blok else yang berjalan: top menjadi ${a + gap} dan bottom menjadi ${a}. Blok pertama tidak dijalankan sama sekali. Setelah itu, span = ${a + gap} - ${a} = ${gap}.`,
            en: `${a} > ${a + gap} is false, so only the else block runs: top becomes ${a + gap} and bottom becomes ${a}. The first block does not run at all. After it, span = ${a + gap} - ${a} = ${gap}.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	p := ${a}
	q := ${a + gap}
	top := 0
	bottom := 0
	if p > q {
		top = p
		bottom = q
	} else {
		top = q
		bottom = p
	}
	span := top - bottom
	fmt.Println(span)
}`,
            checkpoints: [
              { line: 15, visit: 1, variables: ["top", "bottom"] },
              { line: 17, visit: 1, variables: ["span"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-conditional-1-if-runs-once",
      prompt: fill,
      ...varying(
        [11, 6],
        (int) => [int(10, 20), int(1, 9)],
        ([truck, rest]) => ({
          explanation: {
            id: `if bukan loop: setiap if berjalan paling banyak sekali. cargo awal ${2 * truck + rest} turun menjadi ${truck + rest}, lalu ${rest}. if ketiga memeriksa ${rest} > ${truck}, yang salah, jadi trips tetap 2.`,
            en: `An if is not a loop: each if runs at most once. cargo starts at ${2 * truck + rest}, drops to ${truck + rest} and then to ${rest}. The third if checks ${rest} > ${truck}, which is false, so trips stays 2.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	cargo := ${2 * truck + rest}
	trips := 0
	if cargo > ${truck} {
		cargo -= ${truck}
		trips++
	}
	if cargo > ${truck} {
		cargo -= ${truck}
		trips++
	}
	if cargo > ${truck} {
		cargo -= ${truck}
		trips++
	}
	left := cargo
	fmt.Println(left, trips)
}`,
            checkpoints: [
              { line: 10, visit: 1, variables: ["cargo", "trips"] },
              { line: 14, visit: 1, variables: ["cargo", "trips"] },
              { line: 20, visit: 1, variables: ["left", "trips"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-conditional-1-dead-branch",
      prompt: {
        id: "x adalah int apa saja. Pesan mana yang tidak akan pernah dicetak?",
        en: "x can be any int. Which message can never be printed?",
      },
      code: `package main

import "fmt"

func show(x int) {
	if x <= 100 {
		fmt.Println("Within")
	} else if x > 200 {
		fmt.Println("Far over")
	} else if x > 100 {
		fmt.Println("Over")
	} else {
		fmt.Println("Unknown")
	}
}

func main() {
	show(5)
}`,
      choices: [
        {
          prompt: { id: "Tidak pernah dicetak", en: "Never printed" },
          options: [
            { id: "Within", en: "Within" },
            { id: "Far over", en: "Far over" },
            { id: "Over", en: "Over" },
            { id: "Unknown", en: "Unknown" },
          ],
        },
      ],
      explanation: {
        id: "Kondisi pertama mengambil semua angka sampai 100, dan kondisi ketiga mengambil semua angka di atas 100 yang tersisa. Tidak ada angka yang gagal di keduanya, jadi Unknown tidak pernah dicetak. Over masih tercapai untuk 101 sampai 200.",
        en: "The first condition takes every number up to 100, and the third takes every remaining number above 100. No number fails both, so Unknown is never printed. Over is still reached for 101 to 200.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-conditional-1-half",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	n := 7
	if half := n / 2; half > 3 {
		fmt.Println("above", half)
	} else if half*2 == n {
		fmt.Println("exact", half)
	} else {
		fmt.Println("rest", half)
	}
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "above 3", en: "above 3" },
            { id: "exact 3", en: "exact 3" },
            { id: "rest 3", en: "rest 3" },
            { id: "above 3.5", en: "above 3.5" },
          ],
        },
      ],
      explanation: {
        id: "n / 2 antara dua int membuang pecahannya, jadi half bernilai 3, bukan 3.5. 3 > 3 salah, dan half*2 adalah 6, bukan 7. Jadi else berjalan, dan half masih bisa dipakai di sana.",
        en: "n / 2 between two ints drops the fraction, so half is 3, not 3.5. 3 > 3 is false, and half*2 is 6, not 7. So else runs, and half can still be used there.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-conditional-1-shipment-order",
      prompt: {
        id: "Perbaiki sizeLabel(grams). Hasilnya \"large\" untuk 5000 ke atas, \"medium\" untuk 1000 sampai 4999, \"small\" untuk 1 sampai 999, dan \"invalid\" untuk 0 atau kurang. grams adalah bilangan bulat.",
        en: "Fix sizeLabel(grams). It returns \"large\" for 5000 and above, \"medium\" for 1000 to 4999, \"small\" for 1 to 999, and \"invalid\" for 0 or less. grams is a whole number.",
      },
      starter: `func sizeLabel(grams int) string {
	if grams > 0 {
		return "small"
	} else if grams >= 1000 {
		return "medium"
	} else if grams >= 5000 {
		return "large"
	}
	return "invalid"
}`,
      solution: `func sizeLabel(grams int) string {
	if grams >= 5000 {
		return "large"
	} else if grams >= 1000 {
		return "medium"
	} else if grams > 0 {
		return "small"
	}
	return "invalid"
}`,
      explanation: {
        id: "Kondisi grams > 0 menangkap semua berat yang valid, jadi cabang di bawahnya tidak pernah berjalan. Taruh syarat yang paling ketat lebih dulu: 5000, lalu 1000, lalu di atas 0.",
        en: "The condition grams > 0 catches every valid weight, so the branches below it never run. Put the strictest rule first: 5000, then 1000, then above 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sizeLabel(8000)", expected: "\"large\"" },
          { call: "sizeLabel(2000)", expected: "\"medium\"" },
          { call: "[]string{sizeLabel(5000), sizeLabel(4999)}", expected: "[]string{\"large\", \"medium\"}", hidden: true },
          { call: "[]string{sizeLabel(1000), sizeLabel(999)}", expected: "[]string{\"medium\", \"small\"}", hidden: true },
          { call: "[]string{sizeLabel(1), sizeLabel(0), sizeLabel(-5)}", expected: "[]string{\"small\", \"invalid\", \"invalid\"}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-1-rent-fee",
      prompt: {
        id: "Lengkapi rentFee(days, hasGps). Biaya dasar 50. Kalau days lebih dari 7, tambah 30. Kalau hasGps true, tambah 10. Kedua tambahan bisa berlaku sekaligus. days adalah bilangan bulat 0 atau lebih.",
        en: "Complete rentFee(days, hasGps). The base fee is 50. Add 30 when days is more than 7. Add 10 when hasGps is true. Both extras can apply at once. days is a whole number, 0 or more.",
      },
      starter: `func rentFee(days int, hasGps bool) int {
	fee := 50
	return fee
}`,
      solution: `func rentFee(days int, hasGps bool) int {
	fee := 50
	if days > 7 {
		fee += 30
	}
	if hasGps {
		fee += 10
	}
	return fee
}`,
      explanation: {
        id: "Kedua tambahan tidak saling bergantung, jadi pakai dua if terpisah. Dengan else if, sewa panjang dengan GPS hanya mendapat satu tambahan. Tepat 7 hari belum lebih dari 7.",
        en: "The two extras do not depend on each other, so use two separate ifs. With else if, a long rental with GPS would get only one extra. Exactly 7 days is not more than 7.",
      },
      task: {
        type: "code",
        tests: [
          { call: "rentFee(10, false)", expected: "80" },
          { call: "rentFee(2, true)", expected: "60" },
          { call: "rentFee(10, true)", expected: "90", hidden: true },
          { call: "[]int{rentFee(7, false), rentFee(8, false)}", expected: "[]int{50, 80}", hidden: true },
          { call: "rentFee(0, false)", expected: "50", hidden: true },
        ],
      },
    },
  ],
};

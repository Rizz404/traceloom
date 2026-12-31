import type { LevelContent } from "../types";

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
  ],
};

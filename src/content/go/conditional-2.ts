import type { LevelContent } from "../types";

const base = { version: 1, level: "conditional-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional2: LevelContent = {
  lesson: {
    level: "conditional-2",
    sections: [
      {
        title: { id: "Pemeriksaan bertingkat", en: "Checks inside checks" },
        body: {
          id: "Di bandara, petugas memeriksa tiket dulu. Hanya orang yang punya tiket yang sampai ke pemeriksaan bagasi. Orang tanpa tiket tidak pernah ditanya soal bagasi.\n\n`if` di dalam `if` bekerja seperti itu. Kondisi dalam hanya diperiksa kalau program masuk ke blok luar. Kalau kondisi luar salah, seluruh isi blok luar dilewati, termasuk semua `else` di dalamnya.\n\nPada contoh, `hasTicket` bernilai `false`. Baris 8 salah, jadi program lompat ke `else` milik blok luar di baris 14 dan mencetak Buy a ticket. `bagWeight` tidak pernah diperiksa.\n\nKurung kurawal menunjukkan `else` itu milik `if` yang mana: `else` selalu menempel pada kurung kurawal penutup blok `if`-nya.",
          en: "At an airport, staff check your ticket first. Only people with a ticket reach the baggage check. Someone without a ticket is never asked about bags.\n\nAn `if` inside an `if` works like that. The inner condition is checked only when the program enters the outer block. When the outer condition is false, everything inside the outer block is skipped, including every `else` in it.\n\nIn the example, `hasTicket` is `false`. Line 8 is false, so the program jumps to the `else` of the outer block on line 14 and prints Buy a ticket. `bagWeight` is never checked.\n\nThe braces show which `if` an `else` belongs to: an `else` is always attached to the closing brace of its own `if` block.",
        },
        code: `package main

import "fmt"

func main() {
	hasTicket := false
	bagWeight := 30
	if hasTicket {
		if bagWeight > 20 {
			fmt.Println("Pay extra")
		} else {
			fmt.Println("Board")
		}
	} else {
		fmt.Println("Buy a ticket")
	}
}`,
      },
      {
        title: { id: "AND, OR, dan NOT", en: "AND, OR and NOT" },
        body: {
          id: "`&&` berarti AND: hasilnya benar kalau kedua sisi benar. `||` berarti OR: cukup salah satu sisi benar. `!` berarti NOT: ia membalik `true` menjadi `false`, dan sebaliknya.\n\nUrutan hitungnya adalah `!` dulu, lalu `&&`, lalu `||`. Jadi `a || b && c` dibaca sebagai `a || (b && c)`. Pakai tanda kurung kalau kamu ingin urutan lain, atau kalau ingin kodenya mudah dibaca.\n\nProgram juga berhenti lebih awal. Pada `&&`, kalau sisi kiri salah, sisi kanan tidak dihitung. Pada `||`, kalau sisi kiri benar, sisi kanan tidak dihitung. Karena itu `count != 0 && total/count > 5` aman saat `count` bernilai 0.",
          en: "`&&` means AND: the result is true when both sides are true. `||` means OR: one true side is enough. `!` means NOT: it turns `true` into `false`, and the other way around.\n\nThe order is `!` first, then `&&`, then `||`. So `a || b && c` is read as `a || (b && c)`. Use parentheses when you want another order, or when you want the code to be easy to read.\n\nThe program also stops early. With `&&`, when the left side is false, the right side is not evaluated. With `||`, when the left side is true, the right side is not evaluated. That is why `count != 0 && total/count > 5` is safe when `count` is 0.",
        },
        code: `package main

import "fmt"

func main() {
	a := true
	b := false
	c := false
	fmt.Println(a || b && c)
	fmt.Println((a || b) && c)
	fmt.Println(!a || b)
	fmt.Println(!(a && b))
}`,
      },
      {
        title: { id: "Hukum De Morgan dan rentang", en: "De Morgan's laws and ranges" },
        body: {
          id: "Membalik kondisi gabungan punya aturan. `!(a && b)` sama dengan `!a || !b`. `!(a || b)` sama dengan `!a && !b`. Setiap bagian dibalik, lalu `&&` dan `||` ditukar.\n\nPerbandingan juga punya kebalikan. Untuk `int`, kebalikan `x > 10` adalah `x <= 10`, dan kebalikan `x == 3` adalah `x != 3`.\n\nIni berguna untuk rentang. Di dalam rentang 10 sampai 20 ditulis `x >= 10 && x <= 20`. Kebalikannya, di luar rentang, adalah `x < 10 || x > 20`.\n\nPada program di bawah, `x` bernilai 27, jadi ada di luar rentang. Baris 7 mencetak `false`, sedangkan baris 8 dan 9 sama-sama mencetak `true`.",
          en: "Negating a combined condition follows a rule. `!(a && b)` equals `!a || !b`. `!(a || b)` equals `!a && !b`. Negate each part, then swap `&&` and `||`.\n\nComparisons have opposites too. For an `int`, the opposite of `x > 10` is `x <= 10`, and the opposite of `x == 3` is `x != 3`.\n\nThis is useful for ranges. Inside the range 10 to 20 is written `x >= 10 && x <= 20`. The opposite, outside the range, is `x < 10 || x > 20`.\n\nIn the program below, `x` is 27, so it is outside the range. Line 7 prints `false`, while lines 8 and 9 both print `true`.",
        },
        code: `package main

import "fmt"

func main() {
	x := 27
	fmt.Println(x >= 10 && x <= 20)
	fmt.Println(!(x >= 10 && x <= 20))
	fmt.Println(x < 10 || x > 20)
}`,
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Baris 8 memeriksa `balance >= 60 && !isLocked`. Keduanya benar, jadi program masuk. Baris 9 mengurangi `balance` dari 90 menjadi 12.\n\nBaris 10 adalah kondisi dalam. Ia memakai nilai baru, yaitu 12, jadi `balance < 20` benar dan `isLocked` menjadi `true`.\n\nBaris 14 ada di luar blok. Nilai `isLocked` sekarang `true`, sehingga `!isLocked` salah. Kondisi `balance >= 10 && !isLocked` salah, dan yang dicetak adalah Stop 12.",
          en: "Line 8 checks `balance >= 60 && !isLocked`. Both are true, so the program enters. Line 9 lowers `balance` from 90 to 12.\n\nLine 10 is the inner condition. It uses the new value, 12, so `balance < 20` is true and `isLocked` becomes `true`.\n\nLine 14 is outside the block. `isLocked` is now `true`, so `!isLocked` is false. The condition `balance >= 10 && !isLocked` is false, and Stop 12 is printed.",
        },
        code: `package main

import "fmt"

func main() {
	balance := 90
	isLocked := false
	if balance >= 60 && !isLocked {
		balance = balance - 78
		if balance < 20 {
			isLocked = true
		}
	}
	if balance >= 10 && !isLocked {
		fmt.Println("Go", balance)
	} else {
		fmt.Println("Stop", balance)
	}
}`,
      },
      {
        title: { id: "Keluar lebih awal", en: "Leaving early" },
        body: {
          id: "Terlalu banyak `if` bertingkat sulit dibaca. Di dalam function, kamu bisa menangani kasus khusus dulu dengan `return`. `return` memberikan hasil dan langsung keluar dari function, jadi baris di bawahnya tidak berjalan.\n\nFunction `board` di bawah memeriksa hal yang sama dengan contoh bandara, tetapi tanpa `else` dan tanpa tingkat kedua. Baris 9 hanya tercapai kalau orangnya punya tiket. Baris 12 hanya tercapai kalau bagasinya juga tidak terlalu berat.\n\nBaris 16 mencetak Buy a ticket walaupun bagasinya 30, karena function sudah selesai di baris 7. Gaya ini sangat umum di Go.",
          en: "Too many nested `if`s are hard to read. Inside a function, you can deal with the special cases first with `return`. `return` gives a result and leaves the function right away, so the lines below it do not run.\n\nThe function `board` below checks the same things as the airport example, but without `else` and without a second level. Line 9 is reached only when the person has a ticket. Line 12 is reached only when the bag is not too heavy either.\n\nLine 16 prints Buy a ticket even though the bag weighs 30, because the function already ended on line 7. This style is very common in Go.",
        },
        code: `package main

import "fmt"

func board(hasTicket bool, bagWeight int) string {
	if !hasTicket {
		return "Buy a ticket"
	}
	if bagWeight > 20 {
		return "Pay extra"
	}
	return "Board"
}

func main() {
	fmt.Println(board(false, 30))
	fmt.Println(board(true, 30))
	fmt.Println(board(true, 12))
}`,
      },
      {
        title: { id: "Kesalahan dan daftar periksa", en: "Mistakes and checklist" },
        body: {
          id: "Kesalahan yang paling sering: melewatkan satu tanda `!`, lupa tanda kurung saat mencampur `&&` dan `||`, memakai nilai lama setelah sebuah blok mengubahnya, dan menulis `:=` di dalam blok padahal ingin mengubah variabel luar.\n\nSaat menelusuri, hitung setiap bagian kondisi menjadi `true` atau `false` dulu, lalu gabungkan. Perhatikan `else` itu milik `if` yang mana dengan melihat kurung kurawalnya. Setelah blok selesai, catat nilai terbaru sebelum membaca baris berikutnya.",
          en: "The most common mistakes: missing one `!`, forgetting parentheses when mixing `&&` and `||`, using an old value after a block has changed it, and writing `:=` inside a block when you want to change the outer variable.\n\nWhen you trace, turn each part of a condition into `true` or `false` first, then combine them. Look at the braces to see which `if` an `else` belongs to. After a block ends, write down the latest values before reading the next line.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-conditional-2-cinema",
      prompt: predict,
      explanation: {
        id: "age >= 12 benar, jadi program masuk ke blok luar. Di dalamnya age >= 18 salah sehingga Teen dicetak. hasTicket bernilai false, jadi !hasTicket benar dan Buy ticket juga dicetak. else dengan Child milik if luar, jadi dilewati. Next berada di luar semua blok.",
        en: "age >= 12 is true, so the program enters the outer block. Inside it age >= 18 is false, so Teen is printed. hasTicket is false, so !hasTicket is true and Buy ticket is printed too. The else with Child belongs to the outer if, so it is skipped. Next is outside every block.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	age := 14
	hasTicket := false
	if age >= 12 {
		if age >= 18 {
			fmt.Println("Adult")
		} else {
			fmt.Println("Teen")
		}
		if !hasTicket {
			fmt.Println("Buy ticket")
		}
	} else {
		fmt.Println("Child")
	}
	fmt.Println("Next")
}`,
      },
    },
    {
      ...base,
      id: "go-conditional-2-de-morgan",
      prompt: {
        id: "Kondisi mana yang selalu bernilai sama dengan `!(price > 50 || isSold)`? price adalah int dan isSold adalah bool.",
        en: "Which condition always has the same value as `!(price > 50 || isSold)`? price is an int and isSold is a bool.",
      },
      choices: [
        {
          prompt: { id: "Kondisi yang setara", en: "Equivalent condition" },
          options: [
            { id: "price < 50 && !isSold", en: "price < 50 && !isSold" },
            { id: "price <= 50 && !isSold", en: "price <= 50 && !isSold" },
            { id: "price <= 50 || !isSold", en: "price <= 50 || !isSold" },
            { id: "!(price > 50) || isSold", en: "!(price > 50) || isSold" },
          ],
        },
      ],
      explanation: {
        id: "Menurut hukum De Morgan, !(A || B) sama dengan !A && !B. Kebalikan dari price > 50 adalah price <= 50, bukan price < 50, karena harga 50 juga termasuk. Kesalahan yang umum adalah membiarkan || tetap ||.",
        en: "By De Morgan's law, !(A || B) equals !A && !B. The opposite of price > 50 is price <= 50, not price < 50, because a price of 50 is included too. A common mistake is to keep || as ||.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-conditional-2-stock",
      prompt: fill,
      explanation: {
        id: "Pesanan 10 lebih besar dari stok 3, jadi sent menjadi 3 dan stock menjadi 0. Setelah blok, left memakai nilai sent yang terbaru, yaitu 10 - 3 = 7. reorder bernilai true karena stock == 0 sudah benar, walaupun left > 8 salah.",
        en: "The order of 10 is larger than the stock of 3, so sent becomes 3 and stock becomes 0. After the block, left uses the latest sent, so 10 - 3 = 7. reorder is true because stock == 0 is true, even though left > 8 is false.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	stock := 3
	order := 10
	sent := 0
	if order > 0 && stock > 0 {
		if order > stock {
			sent = stock
		} else {
			sent = order
		}
		stock = stock - sent
	}
	left := order - sent
	reorder := stock == 0 || left > 8
	fmt.Println(left, reorder)
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["stock", "sent"] },
          { line: 15, visit: 1, variables: ["stock", "sent"] },
          { line: 18, visit: 1, variables: ["left", "reorder"] },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-2-shop",
      prompt: predict,
      explanation: {
        id: "&& dihitung sebelum ||, jadi kondisi pertama benar lewat isOpen saja. Pada kondisi kedua, tanda kurung membuat !isLate wajib benar, padahal salah. Kondisi ketiga benar karena kedua bagian di dalam kurung salah. isLate := false di if keempat membuat variabel baru yang hanya hidup di if itu, jadi Quiet dicetak. if terakhir memakai isLate luar yang masih true, sehingga Close juga dicetak.",
        en: "&& is evaluated before ||, so the first condition is true through isOpen alone. In the second one the parentheses make !isLate required, and it is false. The third is true because both parts inside the parentheses are false. isLate := false in the fourth if creates a new variable that lives only in that if, so Quiet is printed. The last if uses the outer isLate, which is still true, so Close is printed too.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	isOpen := true
	hasKey := false
	isLate := true
	if isOpen || hasKey && !isLate {
		fmt.Println("Enter")
	}
	if (isOpen || hasKey) && !isLate {
		fmt.Println("Browse")
	}
	if !(hasKey || !isLate) {
		fmt.Println("Hurry")
	}
	if isLate := false; !isLate {
		fmt.Println("Quiet")
	}
	if isLate {
		fmt.Println("Close")
	}
}`,
      },
    },
    {
      ...base,
      id: "go-conditional-2-gate",
      prompt: fill,
      explanation: {
        id: "Blok pertama dilewati karena lives > 1 salah, jadi kondisi di dalamnya tidak pernah diperiksa. Blok kedua berjalan, sehingga coins menjadi 6 dan lives menjadi 2. Pada blok terakhir coins >= 10 salah, tetapi lives == 2 benar, jadi gate menjadi true.",
        en: "The first block is skipped because lives > 1 is false, so the condition inside it is never checked. The second block runs, so coins becomes 6 and lives becomes 2. In the last block coins >= 10 is false but lives == 2 is true, so gate becomes true.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	coins := 16
	lives := 1
	gate := false
	if lives > 1 {
		if coins >= 10 {
			coins = 0
		}
	}
	if coins >= 10 && !(lives > 2) {
		coins = coins - 10
		lives = lives + 1
	}
	if lives > 1 {
		if coins >= 10 || lives == 2 {
			gate = true
		}
	}
	fmt.Println(coins, lives, gate)
}`,
        checkpoints: [
          { line: 15, visit: 1, variables: ["coins", "lives"] },
          { line: 16, visit: 1, variables: ["coins", "lives"] },
          { line: 20, visit: 1, variables: ["coins", "lives", "gate"] },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-2-can-rent",
      prompt: {
        id: "Lengkapi canRent(age, hasInsurance, isBlocked). Hasilnya true jika orang itu tidak diblokir, dan umurnya minimal 21, atau umurnya minimal 18 dan ia punya asuransi. Selain itu false. age adalah bilangan bulat 0 atau lebih.",
        en: "Complete canRent(age, hasInsurance, isBlocked). It returns true when the person is not blocked, and is at least 21, or is at least 18 and has insurance. Otherwise it returns false. age is a whole number, 0 or more.",
      },
      starter: `func canRent(age int, hasInsurance, isBlocked bool) bool {
	return age >= 21
}`,
      solution: `func canRent(age int, hasInsurance, isBlocked bool) bool {
	return !isBlocked && (age >= 21 || age >= 18 && hasInsurance)
}`,
      explanation: {
        id: "Blokir berlaku untuk semua orang, jadi !isBlocked digabung dengan && ke seluruh syarat umur. Tanda kurung di sekitar bagian || wajib ada. Tanpa kurung, orang yang diblokir masih bisa lolos kalau ia punya asuransi. Cara lain: tulis if isBlocked dengan return false di baris pertama.",
        en: "The block applies to everyone, so !isBlocked is joined with && to the whole age rule. The parentheses around the || part are required. Without them a blocked person could still get through with insurance. Another way: start with an if isBlocked that returns false.",
      },
      task: {
        type: "code",
        tests: [
          { call: "canRent(25, false, false)", expected: "true" },
          { call: "canRent(18, true, false)", expected: "true" },
          { call: "[]bool{canRent(30, false, true), canRent(19, true, true)}", expected: "[]bool{false, false}", hidden: true },
          { call: "[]bool{canRent(17, true, false), canRent(20, false, false)}", expected: "[]bool{false, false}", hidden: true },
          { call: "canRent(21, false, false)", expected: "true", hidden: true },
        ],
      },
    },
  ],
};

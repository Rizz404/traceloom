import type { LevelContent } from "../types";

const base = { version: 1, level: "looping-4" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const looping4: LevelContent = {
  lesson: {
    level: "looping-4",
    sections: [
      {
        title: { id: "Loop di dalam loop", en: "A loop inside a loop" },
        body: {
          id: "Bayangkan jam. Jarum menit berputar penuh dulu, baru jarum jam maju satu angka. Setelah itu jarum menit mulai lagi dari nol.\n\nNested loop bekerja sama. Loop luar mengatur putaran besar. Untuk setiap putaran luar, loop dalam berjalan dari awal sampai selesai. Cara ini cocok untuk data berbentuk baris dan kolom, atau untuk memeriksa pasangan.\n\nDi program ini ada 4 putaran luar dan 2 putaran dalam, jadi baris 8 berjalan 4 x 2 = 8 kali.",
          en: "Think of a clock. The minute hand goes all the way round, and only then does the hour hand move one number. After that the minute hand starts again from zero.\n\nNested loops work the same way. The outer loop drives the big turns. For each outer turn, the inner loop runs from start to finish. This suits data with rows and columns, or checking pairs.\n\nThis program has 4 outer turns and 2 inner turns, so line 8 runs 4 x 2 = 8 times.",
        },
        code: `package main

import "fmt"

func main() {
	for hour := 1; hour <= 4; hour++ {
		for part := 1; part <= 2; part++ {
			fmt.Println(hour, part)
		}
	}
}`,
      },
      {
        title: { id: "Urutan langkahnya", en: "The order of steps" },
        body: {
          id: "Pertama, loop luar membuat variabelnya dan memeriksa kondisi. Lalu program masuk ke loop dalam, yang membuat variabelnya sendiri.\n\nLoop dalam berulang sampai kondisinya salah. Selama itu variabel luar tidak berubah. Setelah loop dalam selesai, baris di bawahnya berjalan, lalu update loop luar.\n\nPada putaran luar berikutnya, inisialisasi loop dalam dijalankan lagi. Jadi penghitung dalam selalu kembali ke nilai awal.",
          en: "First, the outer loop creates its variable and checks its condition. Then the program enters the inner loop, which creates its own variable.\n\nThe inner loop repeats until its condition is false. During that time the outer variable does not change. After the inner loop ends, the lines below it run, and then the outer update.\n\nOn the next outer turn, the initialization of the inner loop runs again. So the inner counter always goes back to its starting value.",
        },
      },
      {
        title: { id: "Trace per baris", en: "Trace row by row" },
        body: {
          id: "Batas loop dalam boleh bergantung pada variabel luar. Di baris 8, `j` berjalan selama `j < row`, jadi tiap baris punya panjang berbeda.\n\nBaris 7 membuat `line` kosong di setiap putaran luar. Saat `row` 1, baris 9 berjalan sekali dan baris 11 mencetak `+`. Saat `row` 2, hasilnya `++`. Saat `row` 3, hasilnya `+++`.\n\nTrace paling mudah dilakukan per baris: tulis nilai variabel luar, daftar semua nilai variabel dalam, lalu catat hasilnya. Setelah itu baru pindah ke baris berikutnya.",
          en: "The limit of the inner loop may depend on the outer variable. On line 8, `j` runs while `j < row`, so every row has a different length.\n\nLine 7 makes `line` empty on every outer turn. When `row` is 1, line 9 runs once and line 11 prints `+`. When `row` is 2, the result is `++`. When `row` is 3, the result is `+++`.\n\nThe easiest way to trace is row by row: write the outer value, list every inner value, then note the result. Only then move to the next row.",
        },
        code: `package main

import "fmt"

func main() {
	for row := 1; row <= 3; row++ {
		line := ""
		for j := 0; j < row; j++ {
			line += "+"
		}
		fmt.Println(line)
	}
}`,
      },
      {
        title: { id: "Di mana accumulator dibuat", en: "Where the accumulator is created" },
        body: {
          id: "Letak deklarasi menentukan kapan sebuah variabel diulang dari awal. `grand` dibuat di luar kedua loop, jadi ia terus bertambah. `rowSum` dibuat di dalam loop luar, jadi ada `rowSum` baru yang bernilai 0 di setiap putaran luar.\n\nPutaran luar pertama memakai `i` 2 dan menjumlahkan 2, 4, dan 6, jadi `rowSum` 12 dan `grand` 12. Putaran luar kedua memakai `i` 3 dan menjumlahkan 3, 6, dan 9, jadi `rowSum` 18 dan `grand` 30.\n\nVariabel hanya ada di dalam blok kurung kurawal tempat ia dibuat. Jadi `rowSum` tidak bisa dipakai setelah loop luar selesai, sedangkan `grand` bisa.",
          en: "Where you declare a variable decides when it restarts. `grand` is created outside both loops, so it keeps growing. `rowSum` is created inside the outer loop, so every outer turn gets a new `rowSum` that starts at 0.\n\nThe first outer turn uses `i` as 2 and adds 2, 4 and 6, so `rowSum` is 12 and `grand` is 12. The second outer turn uses `i` as 3 and adds 3, 6 and 9, so `rowSum` is 18 and `grand` is 30.\n\nA variable exists only inside the block of braces where it is created. So you cannot use `rowSum` after the outer loop ends, but you can use `grand`.",
        },
        code: `package main

import "fmt"

func main() {
	grand := 0
	for i := 2; i <= 3; i++ {
		rowSum := 0
		for j := 1; j <= 3; j++ {
			rowSum += i * j
		}
		grand += rowSum
		fmt.Println(rowSum, grand)
	}
}`,
      },
      {
        title: { id: "Break, continue, dan label", en: "Break, continue and labels" },
        body: {
          id: "Di dalam loop dalam, `break` biasa hanya menghentikan loop dalam. Loop luar tetap berjalan. `continue` biasa juga hanya berlaku untuk loop dalam. Hati-hati juga dengan `switch`: `break` di dalam `switch` hanya keluar dari `switch` itu, bukan dari loop.\n\nUntuk keluar dari kedua loop sekaligus, beri nama pada loop luar. Nama itu disebut label dan ditulis dengan titik dua di atas loop. `break search` menghentikan loop yang berlabel `search`. `continue search` langsung menuju update loop luar.\n\nDi program ini, `a * b` pertama kali bernilai 6 saat `a` 2 dan `b` 3. Sebelum itu tercetak `1 x 1`, `1 x 2`, `1 x 3`, `2 x 1`, dan `2 x 2`. Lalu baris 10 keluar dari kedua loop, dan baris 15 mencetak `Done`. Dengan `break` biasa, loop luar akan lanjut ke `a` 3.",
          en: "Inside the inner loop, a plain `break` only stops the inner loop. The outer loop keeps going. A plain `continue` also applies only to the inner loop. Take care with `switch` too: a `break` inside a `switch` leaves only that `switch`, not the loop.\n\nTo leave both loops at once, give the outer loop a name. That name is called a label and is written with a colon above the loop. `break search` stops the loop labeled `search`. `continue search` goes straight to the update of the outer loop.\n\nIn this program, `a * b` is 6 for the first time when `a` is 2 and `b` is 3. Before that, `1 x 1`, `1 x 2`, `1 x 3`, `2 x 1` and `2 x 2` are printed. Then line 10 leaves both loops, and line 15 prints `Done`. With a plain `break`, the outer loop would go on with `a` as 3.",
        },
        code: `package main

import "fmt"

func main() {
search:
	for a := 1; a <= 3; a++ {
		for b := 1; b <= 3; b++ {
			if a*b == 6 {
				break search
			}
			fmt.Println(a, "x", b)
		}
	}
	fmt.Println("Done")
}`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan yang sering terjadi: mengira kedua variabel naik bersamaan, lupa bahwa penghitung dalam diulang, dan menganggap loop dalam selalu sama panjang padahal batasnya memakai variabel luar.\n\nJangan memakai nama yang sama untuk kedua variabel loop. Go mengizinkan `i := ...` lagi di loop dalam, tetapi itu variabel baru yang menutupi `i` milik loop luar. Isi loop dalam lalu tidak bisa membaca nilai luar.\n\nRingkasnya: selesaikan loop dalam dulu, ulang penghitungnya di setiap putaran luar, dan periksa di mana setiap variabel dibuat. Untuk menghitung total putaran, jumlahkan putaran dalam dari setiap baris.",
          en: "Common mistakes: thinking both variables go up together, forgetting that the inner counter restarts, and assuming the inner loop always has the same length when its limit uses the outer variable.\n\nDo not use the same name for both loop variables. Go allows another `i := ...` in the inner loop, but that is a new variable that hides the `i` of the outer loop. The inner body then cannot read the outer value.\n\nIn short: finish the inner loop first, restart its counter on every outer turn, and check where each variable is created. To count all turns, add up the inner turns of every row.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-looping-4-order",
      prompt: predict,
      explanation: {
        id: "Untuk setiap i, loop dalam berjalan penuh dengan j = 0, 1, lalu 2. Setelah itu baru baris End dijalankan dan i turun. Loop luar memakai i = 5 dan 4, lalu berhenti karena 3 > 3 salah. j mulai lagi dari 0 pada putaran luar berikutnya.",
        en: "For each i, the inner loop runs completely with j = 0, 1 and then 2. Only then does the End line run and i go down. The outer loop uses i = 5 and 4 and then stops because 3 > 3 is false. j starts at 0 again on the next outer turn.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	for i := 5; i > 3; i-- {
		for j := range 3 {
			fmt.Println(i, j)
		}
		fmt.Println("End", i)
	}
}`,
      },
    },
    {
      ...base,
      id: "go-looping-4-triangle-count",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	count := 0
	for i := 1; i <= 4; i++ {
		for j := i; j <= 6; j++ {
			count++
		}
	}
	fmt.Println(count)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "24", en: "24" },
            { id: "14", en: "14" },
            { id: "10", en: "10" },
            { id: "18", en: "18" },
          ],
        },
      ],
      explanation: {
        id: "j mulai dari i, jadi panjang loop dalam berubah: 6, 5, 4, lalu 3 putaran. Jumlahnya 18. Jawaban 24 muncul kalau j dianggap selalu mulai dari 1, dan 14 muncul kalau j <= 6 dibaca sebagai j < 6.",
        en: "j starts at i, so the length of the inner loop changes: 6, 5, 4 and then 3 turns. The sum is 18. You get 24 if you assume j always starts at 1, and 14 if you read j <= 6 as j < 6.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-looping-4-nested-sum",
      prompt: fill,
      explanation: {
        id: "total dibuat di luar kedua loop, jadi tidak pernah diulang dari 0. Untuk i = 1 yang ditambahkan adalah 3, untuk i = 2 adalah 5 dan 6, untuk i = 3 adalah 7, 8, dan 9. Yang kembali ke 1 hanya j.",
        en: "total is created outside both loops, so it never restarts at 0. For i = 1 the value added is 3, for i = 2 the values are 5 and 6, and for i = 3 they are 7, 8 and 9. Only j goes back to 1.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	total := 0
	for i := 1; i <= 3; i++ {
		for j := 1; j <= i; j++ {
			total += 2*i + j
		}
	}
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 9, visit: 2, variables: ["i", "j", "total"] },
          { line: 9, visit: 4, variables: ["i", "j", "total"] },
          { line: 9, visit: 6, variables: ["i", "j", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-4-continue-outer",
      prompt: predict,
      explanation: {
        id: "Untuk a = 1, a + b paling besar 4, jadi loop dalam selesai dengan normal dan Full 1 dicetak. Untuk a = 2, jumlahnya 5 saat b = 3, dan untuk a = 3 saat b = 2. continue outer lalu langsung menuju a++, sehingga baris Full ikut dilewati. Dengan continue biasa, baris Full dicetak untuk setiap a.",
        en: "For a = 1, a + b is at most 4, so the inner loop ends normally and Full 1 is printed. For a = 2 the sum is 5 when b is 3, and for a = 3 when b is 2. continue outer then goes straight to a++, so the Full line is skipped too. With a plain continue, the Full line would be printed for every a.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
outer:
	for a := 1; a <= 3; a++ {
		for b := 1; b <= 3; b++ {
			if a+b == 5 {
				continue outer
			}
			fmt.Println(a, b)
		}
		fmt.Println("Full", a)
	}
}`,
      },
    },
    {
      ...base,
      id: "go-looping-4-pairs-by-four",
      prompt: {
        id: "Lengkapi pairsByFour(n) agar mengembalikan banyaknya pasangan bilangan bulat (a, b) dengan 1 ≤ a < b ≤ n dan a + b habis dibagi 4. n adalah bilangan bulat dari 0 sampai 100. Setiap pasangan dihitung sekali. Jika tidak ada pasangan, kembalikan 0.",
        en: "Complete pairsByFour(n) so it returns the number of whole number pairs (a, b) with 1 ≤ a < b ≤ n where a + b is divisible by 4. n is a whole number from 0 to 100. Count each pair once. Return 0 when there is no such pair.",
      },
      starter: `func pairsByFour(n int) int {
	return 0
}`,
      solution: `func pairsByFour(n int) int {
	count := 0
	for a := 1; a <= n; a++ {
		for b := a + 1; b <= n; b++ {
			if (a+b)%4 == 0 {
				count++
			}
		}
	}
	return count
}`,
      explanation: {
        id: "Mulai b dari a + 1 supaya angka tidak berpasangan dengan dirinya sendiri dan pasangan tidak dihitung dua kali. count harus dibuat di luar kedua loop.",
        en: "Start b at a + 1, so a number is not paired with itself and no pair is counted twice. count must be created outside both loops.",
      },
      task: {
        type: "code",
        tests: [
          { call: "pairsByFour(5)", expected: "2" },
          { call: "pairsByFour(6)", expected: "3" },
          { call: "pairsByFour(0)", expected: "0", hidden: true },
          { call: "pairsByFour(2)", expected: "0", hidden: true },
          { call: "pairsByFour(3)", expected: "1", hidden: true },
          { call: "pairsByFour(7)", expected: "5", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-4-row-reset",
      prompt: fill,
      explanation: {
        id: "row dibuat lagi dengan nilai 0 di setiap putaran luar, sedangkan total terus bertambah. Untuk i = 0, j bernilai 0, 3, dan 6. Untuk i = 1, j bernilai 1, 4, dan 7. Untuk i = 2, j bernilai 2 dan 5, karena 8 < 8 salah.",
        en: "row is created again with the value 0 on every outer turn, while total keeps growing. For i = 0, j is 0, 3 and 6. For i = 1, j is 1, 4 and 7. For i = 2, j is 2 and 5, because 8 < 8 is false.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	total := 0
	for i := range 3 {
		row := 0
		for j := i; j < 8; j += 3 {
			row += j
		}
		total += row
	}
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 12, visit: 1, variables: ["i", "row", "total"] },
          { line: 12, visit: 2, variables: ["i", "row", "total"] },
          { line: 12, visit: 3, variables: ["i", "row", "total"] },
        ],
      },
    },
  ],
};

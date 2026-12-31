import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "go-looping-4-inner-break",
      prompt: predict,
      ...varying(
        [3, 2, 7],
        (int) => [int(2, 3), int(2, 4), int(5, 8)],
        ([rows, stop, cols]) => ({
          explanation: {
            id: `break tanpa label hanya menghentikan loop dalam saat j bernilai ${stop}. Baris Next dan loop luar tetap berjalan, jadi i tetap sampai ${rows}. Pada setiap baris, j mulai lagi dari 1.`,
            en: `A break without a label only stops the inner loop when j is ${stop}. The Next line and the outer loop still run, so i still reaches ${rows}. On every row, j starts at 1 again.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	for i := 1; i <= ${rows}; i++ {
		for j := 1; j <= ${cols}; j++ {
			if j == ${stop} {
				break
			}
			fmt.Println(i, j)
		}
		fmt.Println("Next", i)
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-looping-4-descending-rows",
      prompt: {
        id: "fmt.Sprint mengubah angka menjadi teks. Tulis semua output program, satu baris per fmt.Println().",
        en: "fmt.Sprint turns a number into text. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [4, 6],
        (int) => [int(3, 5), int(2, 9)],
        ([rows, factor]) => ({
          explanation: {
            id: `Loop dalam menghitung turun dari i ke 1, jadi angka terbesar ditulis lebih dulu. Setiap angka adalah j dikali ${factor}. line dibuat baru di setiap baris.`,
            en: `The inner loop counts down from i to 1, so the largest number is written first. Each number is j times ${factor}. line is new on every row.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	for i := 1; i <= ${rows}; i++ {
		line := ""
		for j := i; j >= 1; j-- {
			line += fmt.Sprint(j*${factor}) + ";"
		}
		fmt.Println(line)
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-looping-4-empty-inner",
      prompt: predict,
      ...varying(
        [11, 3],
        (int) => [int(1, 15), int(2, 3)],
        ([start, size]) => {
          const last = start + size - 1;
          return {
            explanation: {
              id: `b selalu mulai dari a + 1. Saat a bernilai ${last}, b mulai dari ${last + 1}, sehingga loop dalam berjalan nol kali. Baris Done tetap dijalankan untuk a tersebut.`,
              en: `b always starts at a + 1. When a is ${last}, b starts at ${last + 1}, so the inner loop runs zero times. The Done line still runs for that a.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	for a := ${start}; a <= ${last}; a++ {
		for b := a + 1; b <= ${last}; b++ {
			fmt.Println(a, b)
		}
		fmt.Println("Done", a)
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-looping-4-inner-continue",
      prompt: fill,
      ...varying(
        [4, 2],
        (int) => [int(3, 4), int(0, 20)],
        ([size, start]) => ({
          explanation: {
            id: `continue tanpa label hanya melewati satu putaran dalam, yaitu saat i sama dengan j. Loop dalam lalu lanjut ke j berikutnya. Kunjungan ke-${size} sudah berada di i = 2 dengan j = 1, karena j = 1 hanya dilewati saat i = 1.`,
            en: `A continue without a label only skips one inner turn, the one where i equals j. The inner loop then goes on with the next j. Visit ${size} is already at i = 2 with j = 1, because j = 1 is only skipped when i is 1.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	total := ${start}
	for i := 1; i <= ${size}; i++ {
		for j := 1; j <= ${size}; j++ {
			if i == j {
				continue
			}
			total += j
		}
	}
	fmt.Println(total)
}`,
            checkpoints: [1, size - 1, size].map((visit) => ({ line: 12, visit, variables: ["i", "j", "total"] })),
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-looping-4-best-difference",
      prompt: fill,
      ...varying(
        [4, 8, 2, 7],
        (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
        (xs) => {
          const best = Math.max(0, ...xs.flatMap((x, i) => xs.slice(i + 1).map((y) => y - x)));
          return {
            explanation: {
              id: `Pasangan index diperiksa berurutan: (0,1), (0,2), (0,3), lalu (1,2), (1,3), (2,3). Jadi pada kunjungan ke-4, i sudah 1. best tidak diulang untuk tiap i, dan nilai akhirnya ${best}.`,
              en: `The index pairs are checked in order: (0,1), (0,2), (0,3), then (1,2), (1,3), (2,3). So on the 4th visit, i is already 1. best is not restarted for each i, and it ends at ${best}.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

func main() {
	xs := []int{${xs.join(", ")}}
	best := 0
	seen := 0
	for i := 0; i < len(xs); i++ {
		for j := i + 1; j < len(xs); j++ {
			if xs[j]-xs[i] > best {
				best = xs[j] - xs[i]
			}
			seen++
		}
	}
	fmt.Println(best, seen)
}`,
              checkpoints: [2, 4, 6].map((visit) => ({ line: 14, visit, variables: ["i", "j", "best"] })),
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-looping-4-break-or-label",
      prompt: {
        id: "Bandingkan break biasa dengan break berlabel. Berapa nilai a dan b yang dicetak?",
        en: "Compare a plain break with a labeled break. What values of a and b are printed?",
      },
      code: `package main

import "fmt"

func main() {
	a := 0
	for i := 0; i < 3; i++ {
		for j := 0; j < 5; j++ {
			if j == 3 {
				break
			}
			a++
		}
	}
	b := 0
outer:
	for i := 0; i < 3; i++ {
		for j := 0; j < 5; j++ {
			if j == 3 {
				break outer
			}
			b++
		}
	}
	fmt.Println(a, b)
}`,
      choices: [
        {
          prompt: { id: "Nilai a", en: "Value of a" },
          options: [
            { id: "9", en: "9" },
            { id: "3", en: "3" },
            { id: "13", en: "13" },
          ],
        },
        {
          prompt: { id: "Nilai b", en: "Value of b" },
          options: [
            { id: "9", en: "9" },
            { id: "13", en: "13" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "Dengan break biasa, setiap putaran luar menambah a tiga kali, jadi 3 x 3 = 9. break outer menghentikan kedua loop saat j pertama kali bernilai 3, jadi b hanya 3.",
        en: "With a plain break, every outer turn adds to a three times, so 3 x 3 = 9. break outer stops both loops the first time j is 3, so b is only 3.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "go-looping-4-counter-outside",
      prompt: { id: "Perhatikan di mana j dibuat. Apa yang dicetak?", en: "Look at where j is created. What is printed?" },
      code: `package main

import "fmt"

func main() {
	count := 0
	j := 0
	for i := 0; i < 4; i++ {
		for j < 6 {
			count++
			j++
		}
	}
	fmt.Println(count)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "24", en: "24" },
            { id: "9", en: "9" },
            { id: "4", en: "4" },
            { id: "6", en: "6" },
          ],
        },
      ],
      explanation: {
        id: "j dibuat sekali dan tidak pernah diisi 0 lagi. Setelah putaran luar pertama j bernilai 6, sehingga loop dalam tidak berjalan lagi. count tetap 6, bukan 24.",
        en: "j is created once and never set back to 0. After the first outer turn j is 6, so the inner loop does not run again. count stays 6, not 24.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-looping-4-has-pair",
      prompt: {
        id: "Lengkapi hasPair(xs, target) agar mengembalikan true jika ada dua elemen di posisi berbeda yang jumlahnya target, dan false jika tidak ada. Satu elemen tidak boleh dipakai dua kali. Slice bisa kosong. Setiap angka dan target berada antara -1000 dan 1000.",
        en: "Complete hasPair(xs, target) so it returns true if two elements at different positions add up to target, and false if not. One element may not be used twice. The slice may be empty. Every number and target are between -1000 and 1000.",
      },
      starter: `func hasPair(xs []int, target int) bool {
	return false
}`,
      solution: `func hasPair(xs []int, target int) bool {
	for i := 0; i < len(xs); i++ {
		for j := i + 1; j < len(xs); j++ {
			if xs[i]+xs[j] == target {
				return true
			}
		}
	}
	return false
}`,
      explanation: {
        id: "j mulai dari i + 1, sehingga sebuah elemen tidak berpasangan dengan dirinya sendiri. return true keluar dari kedua loop sekaligus. return false baru boleh dijalankan setelah semua pasangan diperiksa.",
        en: "j starts at i + 1, so an element is not paired with itself. return true leaves both loops at once. return false may only run after every pair has been checked.",
      },
      task: {
        type: "code",
        tests: [
          { call: "hasPair([]int{2, 7, 11}, 9)", expected: "true" },
          { call: "hasPair([]int{4, 1, 3}, 8)", expected: "false" },
          { call: "hasPair([]int{}, 0)", expected: "false", hidden: true },
          { call: "hasPair([]int{5, 5}, 10)", expected: "true", hidden: true },
          { call: "hasPair([]int{1, 8, 2, 6}, 8)", expected: "true", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-4-fix-factorials",
      prompt: {
        id: "sumFactorials(n) harus mengembalikan 1! + 2! + ... + n!, dengan i! = 1 × 2 × ... × i. n adalah bilangan bulat dari 0 sampai 8, dan hasil untuk 0 adalah 0. Cari dan perbaiki bugnya.",
        en: "sumFactorials(n) must return 1! + 2! + ... + n!, where i! = 1 × 2 × ... × i. n is a whole number from 0 to 8, and the result for 0 is 0. Find and fix the bug.",
      },
      starter: `func sumFactorials(n int) int {
	total := 0
	product := 1
	for i := 1; i <= n; i++ {
		for j := 1; j <= i; j++ {
			product *= j
		}
		total += product
	}
	return total
}`,
      solution: `func sumFactorials(n int) int {
	total := 0
	for i := 1; i <= n; i++ {
		product := 1
		for j := 1; j <= i; j++ {
			product *= j
		}
		total += product
	}
	return total
}`,
      explanation: {
        id: "Setiap i! harus dihitung dari 1 lagi. Karena product dibuat di luar loop luar, hasil i sebelumnya terbawa. Pindahkan product := 1 ke dalam loop luar.",
        en: "Every i! must be computed from 1 again. Because product is created outside the outer loop, the result of the previous i carries over. Move product := 1 inside the outer loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumFactorials(3)", expected: "9" },
          { call: "sumFactorials(4)", expected: "33" },
          { call: "sumFactorials(0)", expected: "0", hidden: true },
          { call: "sumFactorials(1)", expected: "1", hidden: true },
          { call: "sumFactorials(6)", expected: "873", hidden: true },
        ],
      },
    },
  ],
};

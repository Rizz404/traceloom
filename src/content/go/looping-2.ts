import type { LevelContent } from "../types";

const base = { version: 1, level: "looping-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const looping2: LevelContent = {
  lesson: {
    level: "looping-2",
    sections: [
      {
        title: { id: "Ulangi selama kondisi benar", en: "Repeat while a condition is true" },
        body: {
          id: "Bayangkan kamu mengisi ember. Kamu melihat dulu apakah embernya sudah penuh. Kalau belum, kamu tuang satu gayung, lalu melihat lagi.\n\nLoop yang hanya punya kondisi biasa disebut while loop. Go tidak punya kata kunci `while`. Kamu menulis `for` dengan kondisi saja, misalnya `for water < 20`. Selama kondisinya benar, isinya diulang. Nilai awal kamu tulis sebelum loop, dan perubahan nilai kamu tulis sendiri di dalam isi.\n\nKondisi diperiksa hanya di awal setiap putaran. Jika kondisi menjadi salah di tengah isi, sisa isi tetap dijalankan. Jika tidak ada yang membuat kondisi salah atau menghentikan loop, loop tidak pernah selesai.",
          en: "Imagine you fill a bucket. First you look whether it is full. If not, you pour one scoop and look again.\n\nA loop that has only a condition is usually called a while loop. Go has no keyword `while`. You write `for` with just a condition, for example `for water < 20`. As long as the condition is true, the body repeats. You write the starting value before the loop, and you change the value yourself inside the body.\n\nThe condition is checked only at the start of each turn. If it becomes false in the middle of the body, the rest of the body still runs. If nothing makes it false or stops the loop, the loop never ends.",
        },
      },
      {
        title: { id: "Nilai cetakan terakhir dan nilai akhir", en: "Last printed value and final value" },
        body: {
          id: "Di program ini, baris 8 mencetak `water` dulu, lalu baris 9 menaikkannya. Jadi output di dalam loop adalah `0`, `7`, dan `14`.\n\nSetelah mencetak 14, `water` menjadi 21. Kondisi di baris 7 diperiksa: 21 < 20 salah. Loop berhenti, dan baris 11 mencetak `21`.\n\nAngka terakhir yang dicetak di dalam loop adalah 14, tetapi nilai akhirnya 21. Nilai `water` juga boleh melewati 20, karena kondisi tidak memotong putaran yang sedang berjalan. Coba tukar baris 8 dan 9: outputnya menjadi `7`, `14`, `21`, lalu `21`.",
          en: "In this program, line 8 prints `water` first, and then line 9 raises it. So the output inside the loop is `0`, `7` and `14`.\n\nAfter printing 14, `water` becomes 21. The condition on line 7 is checked: 21 < 20 is false. The loop stops, and line 11 prints `21`.\n\nThe last number printed inside the loop is 14, but the final value is 21. `water` can also pass 20, because the condition does not cut off a turn that is running. Try swapping lines 8 and 9: the output becomes `7`, `14`, `21` and then `21`.",
        },
        code: `package main

import "fmt"

func main() {
	water := 0
	for water < 20 {
		fmt.Println(water)
		water += 7
	}
	fmt.Println(water)
}`,
      },
      {
        title: { id: "Loop tanpa akhir dan break", en: "Endless loops and break" },
        body: {
          id: "`for` tanpa kondisi apa pun berulang terus. Loop seperti ini biasanya dihentikan dengan `break`.\n\n`break` menghentikan loop saat itu juga. Baris setelah `break` di dalam loop dilewati. Perubahan yang sudah terjadi tidak dibatalkan. Saat `n` bernilai 5, baris 10 berjalan dan baris 12 tidak sempat dijalankan. Outputnya `1`, `2`, `3`, `4`, lalu `End 5`.\n\nPosisi `break` sangat menentukan. Jika `fmt.Println(n)` dipindah ke atas `if`, angka 5 sempat dicetak di dalam loop. Nilai akhir `n` tetap 5 di kedua versi.",
          en: "A `for` without any condition repeats forever. Such a loop is usually stopped with `break`.\n\n`break` stops the loop right away. The lines after `break` inside the loop are skipped. Changes that already happened are not undone. When `n` is 5, line 10 runs and line 12 never gets its turn. The output is `1`, `2`, `3`, `4` and then `End 5`.\n\nThe position of `break` matters a lot. If you move `fmt.Println(n)` above the `if`, the number 5 is printed inside the loop too. `n` ends at 5 in both versions.",
        },
        code: `package main

import "fmt"

func main() {
	n := 0
	for {
		n++
		if n == 5 {
			break
		}
		fmt.Println(n)
	}
	fmt.Println("End", n)
}`,
      },
      {
        title: { id: "Periksa di bawah: minimal satu putaran", en: "Check at the bottom: at least one turn" },
        body: {
          id: "Kadang isi loop harus berjalan minimal sekali, baru kemudian kondisinya diperiksa. Go tidak punya bentuk khusus untuk ini. Tulis `for` tanpa kondisi, lalu `if` dan `break` di bagian bawah isi.\n\nDi program ini `n` sudah 8 sejak awal. Isi tetap berjalan sekali: baris 8 mencetak `8` dan baris 9 membuat `n` menjadi 11. Lalu 11 >= 8 benar, `break` berjalan, dan baris 14 mencetak `End 11`.\n\nDengan `for n < 8`, isinya tidak pernah berjalan dan outputnya hanya `End 8`. Perhatikan arahnya: di atas kamu menulis kapan loop lanjut, di bawah kamu menulis kapan loop berhenti.",
          en: "Sometimes the body has to run at least once before the condition is checked. Go has no special form for this. Write a `for` without a condition, with an `if` and a `break` at the bottom of the body.\n\nIn this program `n` is already 8 at the start. The body still runs once: line 8 prints `8` and line 9 makes `n` 11. Then 11 >= 8 is true, `break` runs, and line 14 prints `End 11`.\n\nWith `for n < 8`, the body would never run and the output would be only `End 8`. Mind the direction: at the top you write when the loop goes on, at the bottom you write when it stops.",
        },
        code: `package main

import "fmt"

func main() {
	n := 8
	for {
		fmt.Println(n)
		n += 3
		if n >= 8 {
			break
		}
	}
	fmt.Println("End", n)
}`,
      },
      {
        title: { id: "Continue melewati sisa putaran", en: "Continue skips the rest of a turn" },
        body: {
          id: "`continue` tidak menghentikan loop. Ia hanya melewati sisa isi pada putaran itu, lalu lanjut ke putaran berikutnya.\n\nTujuannya bergantung pada bentuk loop. Pada bentuk tiga bagian, `continue` menuju update dulu, baru kondisi. Jadi `i++` tetap jalan. Program di bawah mencetak `1`, `2`, `3`, dan `5`, karena 4 dilewati.\n\nPada bentuk yang hanya punya kondisi, `continue` langsung menuju kondisi. Jika `i++` ditulis di bawah `continue`, baris itu ikut terlewati, `i` tidak berubah, dan loop tidak pernah selesai. Naikkan `i` sebelum `continue`.",
          en: "`continue` does not stop the loop. It only skips the rest of the body in that turn, and then goes to the next turn.\n\nWhere it goes depends on the form of the loop. In the form with three parts, `continue` goes to the update first and then to the condition. So `i++` still runs. The program below prints `1`, `2`, `3` and `5`, because 4 is skipped.\n\nIn the form with only a condition, `continue` goes straight to the condition. If `i++` is written below the `continue`, that line is skipped too, `i` does not change, and the loop never ends. Raise `i` before the `continue`.",
        },
        code: `package main

import "fmt"

func main() {
	for i := 1; i <= 5; i++ {
		if i == 4 {
			continue
		}
		fmt.Println(i)
	}
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "`for kondisi` memeriksa dulu. `for` tanpa kondisi berulang sampai `break`. `break` keluar dari loop. `continue` hanya melewati sisa putaran.\n\nSaat membaca loop, tanyakan: kapan kondisi diperiksa, baris mana yang sudah jalan sebelum `break` atau `continue`, dan berapa nilai variabel setelah loop. Jangan menebak nilai akhir dari output terakhir.",
          en: "`for condition` checks first. A `for` without a condition repeats until `break`. `break` leaves the loop. `continue` only skips the rest of the turn.\n\nWhen you read a loop, ask: when is the condition checked, which lines ran before the `break` or `continue`, and what is the variable after the loop. Do not guess the final value from the last output.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-looping-2-countdown",
      prompt: predict,
      explanation: {
        id: "Saat n bernilai 3, angka 3 dicetak lalu n turun menjadi -1. Kondisi n > 0 kini salah, jadi loop selesai. Baris terakhir mencetak nilai n setelah loop, yaitu -1. Loop tidak berhenti tepat di 0, karena kondisi hanya diperiksa di awal putaran.",
        en: "When n is 3, the loop prints 3 and n drops to -1. The condition n > 0 is now false, so the loop ends. The last line prints n after the loop, which is -1. The loop does not stop exactly at 0, because the condition is only checked at the start of a turn.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	n := 11
	for n > 0 {
		fmt.Println(n)
		n -= 4
	}
	fmt.Println("End", n)
}`,
      },
    },
    {
      ...base,
      id: "go-looping-2-check-at-bottom",
      prompt: predict,
      explanation: {
        id: "Loop ini tidak punya kondisi di atas, jadi isinya pasti berjalan sekali. k menjadi 23 dan dicetak, lalu 23 < 30 benar sehingga break menghentikan loop. Baris di luar loop mencetak 23 sekali lagi.",
        en: "This loop has no condition at the top, so the body is sure to run once. k becomes 23 and is printed, then 23 < 30 is true and break stops the loop. The line outside the loop prints 23 once more.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	k := 30
	for {
		k -= 7
		fmt.Println(k)
		if k < 30 {
			break
		}
	}
	fmt.Println(k)
}`,
      },
    },
    {
      ...base,
      id: "go-looping-2-break-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Saat i menjadi 6, break menghentikan loop sebelum baris 13. Jadi 6 tidak pernah ditambahkan dan total tetap 1 + 2 + 3 + 4 + 5 = 15. Perubahan i menjadi 6 tidak dibatalkan.",
        en: "When i becomes 6, break ends the loop before line 13. So 6 is never added and total stays at 1 + 2 + 3 + 4 + 5 = 15. The change of i to 6 is not undone.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	total := 0
	i := 0
	for i < 10 {
		i++
		if i == 6 {
			break
		}
		total += i
	}
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 13, visit: 1, variables: ["i", "total"] },
          { line: 13, visit: 5, variables: ["i", "total"] },
          { line: 11, visit: 1, variables: ["i", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-2-stuck",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `package main

import "fmt"

func main() {
	i := 0
	for i < 4 {
		if i == 1 {
			continue
		}
		fmt.Println(i)
		i++
	}
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 0, 2, dan 3, lalu selesai", en: "Prints 0, 2 and 3, then ends" },
            { id: "Mencetak 0, lalu selesai", en: "Prints 0, then ends" },
            { id: "Mencetak 0, 1, 2, dan 3, lalu selesai", en: "Prints 0, 1, 2 and 3, then ends" },
            { id: "Mencetak 0, lalu tidak pernah selesai", en: "Prints 0, then never ends" },
          ],
        },
      ],
      explanation: {
        id: "Saat i bernilai 1, continue kembali ke pemeriksaan kondisi dan melewati i++. Nilai i tetap 1 selamanya, jadi loop tidak pernah selesai. Pada for i := 0; i < 4; i++, bagian update tetap dijalankan setelah continue, sehingga hasilnya 0, 2, dan 3.",
        en: "When i is 1, continue jumps back to the condition and skips i++. i stays 1 forever, so the loop never ends. With for i := 0; i < 4; i++, the update would still run after continue, so the result would be 0, 2 and 3.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-looping-2-first-over",
      prompt: {
        id: "xs adalah slice, yaitu daftar nilai. for _, x := range xs membaca nilainya satu per satu. firstOver harus mengembalikan angka pertama di xs yang lebih besar dari limit, atau -1 jika tidak ada. Semua angka berada antara 0 dan 1000, dan xs boleh kosong. Kode ini mengembalikan yang terakhir. Perbaiki.",
        en: "xs is a slice, which is a list of values. for _, x := range xs reads the values one by one. firstOver must return the first number in xs that is greater than limit, or -1 when there is none. All numbers are between 0 and 1000, and xs may be empty. This code returns the last one. Fix it.",
      },
      starter: `func firstOver(xs []int, limit int) int {
	found := -1
	for _, x := range xs {
		if x > limit {
			found = x
		}
	}
	return found
}`,
      solution: `func firstOver(xs []int, limit int) int {
	for _, x := range xs {
		if x > limit {
			return x
		}
	}
	return -1
}`,
      explanation: {
        id: "Loop asli terus berjalan setelah menemukan angka yang cocok, sehingga found tertimpa. Berhenti begitu ketemu, dengan return atau break.",
        en: "The original loop keeps going after it finds a match, so found is overwritten. Stop as soon as one is found, with return or break.",
      },
      task: {
        type: "code",
        tests: [
          { call: "firstOver([]int{3, 9, 12}, 5)", expected: "9" },
          { call: "firstOver([]int{2, 4}, 10)", expected: "-1" },
          { call: "firstOver([]int{}, 0)", expected: "-1", hidden: true },
          { call: "firstOver([]int{8, 1, 9}, 7)", expected: "8", hidden: true },
          { call: "firstOver([]int{5, 5, 6}, 5)", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-2-count-digits",
      prompt: {
        id: "Tulis countDigits(n) yang mengembalikan banyaknya digit n, dengan n sebuah int ≥ 0. Angka 0 punya satu digit. Gunakan loop, bukan konversi ke string.",
        en: "Write countDigits(n), which returns how many digits n has, where n is an int ≥ 0. The number 0 has one digit. Use a loop, not a conversion to a string.",
      },
      starter: `func countDigits(n int) int {
	return 0
}`,
      solution: `func countDigits(n int) int {
	count := 0
	for {
		count++
		n /= 10
		if n == 0 {
			break
		}
	}
	return count
}`,
      explanation: {
        id: "Pembagian int membuang bagian desimal, jadi setiap pembagian dengan 10 membuang satu digit. Pemeriksaan di bawah cocok karena angka 0 tetap memiliki satu digit, sehingga isinya perlu berjalan minimal sekali. Dengan for n > 0 saja, hasil untuk 0 menjadi 0.",
        en: "Division of int values drops the decimal part, so each division by 10 drops one digit. A check at the bottom fits because the number 0 still has one digit, so the body has to run at least once. With only for n > 0, the result for 0 would be 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countDigits(4)", expected: "1" },
          { call: "countDigits(70315)", expected: "5" },
          { call: "countDigits(0)", expected: "1", hidden: true },
          { call: "countDigits(1000)", expected: "4", hidden: true },
          { call: "countDigits(9223372036854775807)", expected: "19", hidden: true },
        ],
      },
    },
  ],
};

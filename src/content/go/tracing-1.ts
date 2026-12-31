import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "tracing-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const tracing1: LevelContent = {
  lesson: {
    level: "tracing-1",
    sections: [
      {
        title: { id: "Kamu yang jadi komputer", en: "You are the computer" },
        body: {
          id: "Bayangkan kamu kasir yang mencatat belanjaan di kertas. Setiap ada barang, kamu lihat total terakhir, hitung total baru, lalu coret yang lama. Kamu tidak menebak total dari ingatan.\n\nTracing atau dry run bekerja seperti itu. Kamu menjalankan program dengan tangan, satu instruksi demi satu instruksi, sambil mencatat nilai setiap variabel. Semua yang sudah kamu pelajari bertemu di sini: variabel, kondisi, loop, dan function.\n\nSiapkan dua tempat catatan yang terpisah. Tempat pertama berisi state, yaitu nilai variabel saat ini. Tempat kedua berisi output, yaitu teks yang sudah dicetak. State bisa berubah berkali-kali tanpa mencetak apa pun. Sebaliknya, baris yang sudah tercetak tidak berubah walaupun variabelnya berubah.",
          en: "Imagine you are a cashier who notes purchases on paper. For every item you look at the latest total, work out the new total and cross out the old one. You do not guess the total from memory.\n\nTracing, or a dry run, works the same way. You run the program by hand, one instruction at a time, and note the value of every variable. Everything you have learned meets here: variables, conditions, loops and functions.\n\nKeep two separate places for your notes. The first holds the state, which is the current value of the variables. The second holds the output, which is the text printed so far. The state can change many times without printing anything. A printed line, however, does not change even when the variable changes.",
        },
      },
      {
        title: { id: "Rutinitas enam langkah", en: "The six step routine" },
        body: {
          id: "Mulai dari baris pertama di dalam `main`, lalu pakai urutan yang sama untuk setiap instruksi. Pertama, cari instruksi yang sedang aktif. Kedua, baca state terbaru, bukan nilai awal.\n\nKetiga, hitung ekspresinya, misalnya sisi kanan assignment atau sebuah kondisi. Keempat, kalau ada assignment, tulis nilai baru dan coret nilai lama. `:=` menambah variabel baru ke catatanmu, sedangkan `=`, `+=`, dan `++` mengubah variabel yang sudah ada.\n\nKelima, catat output hanya jika instruksi itu menjalankan `fmt.Println`. `return`, assignment, dan kondisi sendiri tidak mencetak apa pun. Keenam, tentukan instruksi berikutnya. Jangan langsung turun satu baris: `if` bisa melompati blok, loop bisa kembali ke atas, dan `return` keluar dari function.",
          en: "Start at the first line inside `main`, and then use the same order for every instruction. First, find the active instruction. Second, read the latest state, not the starting values.\n\nThird, evaluate the expression, such as the right side of an assignment or a condition. Fourth, if there is an assignment, write the new value and cross out the old one. `:=` adds a new variable to your notes, while `=`, `+=` and `++` change a variable that already exists.\n\nFifth, record output only if that instruction runs `fmt.Println`. `return`, assignments and conditions print nothing by themselves. Sixth, find the next instruction. Do not just move one line down: an `if` can skip a block, a loop can go back to the top, and `return` leaves the function.",
        },
      },
      {
        title: { id: "Contoh: loop dan kondisi", en: "Example: a loop and a condition" },
        body: {
          id: "State awal setelah baris 6 dan 7: `coins` bernilai 12 dan `day` bernilai 1. Baris 8 memeriksa 1 <= 3, hasilnya `true`, jadi masuk ke loop.\n\nHari ke-1: kondisi di baris 9 salah karena 1 bukan 2. Baris 12 mengubah `coins` menjadi 15. Baris 14 mencetak `1 15`. Lalu `day` naik menjadi 2.\n\nHari ke-2: kondisi di baris 9 benar, jadi baris 10 mengubah `coins` menjadi 8. Baris 12 dilewati. Baris 14 mencetak `2 8`.\n\nHari ke-3: baris 12 mengubah `coins` menjadi 11 dan baris 14 mencetak `3 11`. Setelah itu `day` menjadi 4, kondisi loop salah, dan baris 17 mencetak `11`.",
          en: "The starting state after lines 6 and 7: `coins` is 12 and `day` is 1. Line 8 checks 1 <= 3, which is `true`, so the loop body runs.\n\nDay 1: the condition on line 9 is false because 1 is not 2. Line 12 changes `coins` to 15. Line 14 prints `1 15`. Then `day` goes up to 2.\n\nDay 2: the condition on line 9 is true, so line 10 changes `coins` to 8. Line 12 is skipped. Line 14 prints `2 8`.\n\nDay 3: line 12 changes `coins` to 11 and line 14 prints `3 11`. After that `day` becomes 4, the loop condition is false, and line 17 prints `11`.",
        },
        code: `package main

import "fmt"

func main() {
	coins := 12
	day := 1
	for day <= 3 {
		if day == 2 {
			coins -= 7
		} else {
			coins += 3
		}
		fmt.Println(day, coins)
		day++
	}
	fmt.Println(coins)
}`,
      },
      {
        title: { id: "Saat function dipanggil", en: "When a function is called" },
        body: {
          id: "Function punya catatan sendiri. Saat baris 12 memanggil `grow`, tandai dulu posisimu di baris itu. Buat catatan baru berisi parameter `x` dengan nilai 3.\n\nBaris 6 mengubah `x` di catatan itu menjadi 15. Baris 7 mengembalikan 15. Sekarang buang catatan function, kembali ke baris 12, dan simpan 15 ke `result`.\n\nVariabel `x` di `main` tetap 3, karena parameter `x` hanya menerima salinan nilainya dan kebetulan bernama sama. Jadi baris 13 mencetak `3 15`.",
          en: "A function has its own notes. When line 12 calls `grow`, first mark your place on that line. Start a new note with the parameter `x` set to 3.\n\nLine 6 changes the `x` in that note to 15. Line 7 returns 15. Now throw away the function note, go back to line 12 and store 15 in `result`.\n\nThe `x` in `main` is still 3, because the parameter `x` only received a copy of the value and happens to have the same name. So line 13 prints `3 15`.",
        },
        code: `package main

import "fmt"

func grow(x int) int {
	x = x * 5
	return x
}

func main() {
	x := 3
	result := grow(x)
	fmt.Println(x, result)
}`,
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: "Kesalahan yang sering muncul: menganggap angka terakhir yang dicetak sama dengan nilai akhir variabel, menganggap `return` mencetak sesuatu, lupa bagian update pada `for` setelah `continue`, dan tertukar antara variabel di `main` dengan parameter yang namanya sama.\n\nPeriksa juga batas loop. Uji putaran pertama dan putaran terakhir dengan teliti, termasuk pemeriksaan kondisi yang akhirnya bernilai `false`. Ingat juga bahwa `range n` berhenti di `n - 1`, dan pembagian `int` membuang bagian desimal.\n\nChecklist: baris mana yang aktif, apa state terbarunya, apa hasil evaluasinya, variabel mana yang berubah, apakah ada `fmt.Println`, dan ke mana langkah berikutnya.",
          en: "Common mistakes: assuming the last printed number equals the final value of a variable, assuming `return` prints something, forgetting the update part of a `for` after `continue`, and mixing up a variable in `main` with a parameter of the same name.\n\nAlso check the loop limits. Test the first turn and the last turn with care, including the condition check that finally becomes `false`. Remember too that `range n` stops at `n - 1`, and that division of `int` values drops the decimal part.\n\nChecklist: which line is active, what is the latest state, what does it evaluate to, which variable changes, is there an `fmt.Println`, and where do you go next.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-tracing-1-even-odd-total",
      prompt: fill,
      explanation: {
        id: "total mulai dari 6. Angka ganjil ditambahkan apa adanya, angka genap dikali 4 dulu. Jadi total berubah menjadi 7, 15, 18, lalu 34. Kesalahan yang sering terjadi adalah menjalankan kedua cabang if dalam satu putaran.",
        en: "total starts at 6. Odd numbers are added as they are, even numbers are multiplied by 4 first. So total becomes 7, 15, 18 and then 34. A common mistake is to run both branches of the if in one turn.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	total := 6
	for i := 1; i <= 4; i++ {
		if i%2 == 0 {
			total += i * 4
		} else {
			total += i
		}
	}
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["i", "total"] },
          { line: 9, visit: 1, variables: ["i", "total"] },
          { line: 11, visit: 2, variables: ["i", "total"] },
          { line: 9, visit: 2, variables: ["i", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-tracing-1-step-until",
      prompt: predict,
      explanation: {
        id: "step mencetak argumentnya, lalu mengembalikan nilai yang lima lebih besar. return tidak mencetak apa pun, jadi hasilnya hanya disimpan ke value. Loop berhenti saat value bernilai 18, dan baris terakhir mencetaknya.",
        en: "step prints its argument and then returns a value that is five larger. return prints nothing, so the result is only stored in value. The loop stops when value is 18, and the last line prints it.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func step(x int) int {
	fmt.Println("in", x)
	return x + 5
}

func main() {
	value := 3
	for value < 15 {
		value = step(value)
	}
	fmt.Println("out", value)
}`,
      },
    },
    {
      ...base,
      id: "go-tracing-1-boost",
      prompt: fill,
      explanation: {
        id: "Parameter score adalah variabel lokal di dalam boost, jadi score di main tetap 5. Panggilan pertama mengubah salinannya menjadi 10 dan mengembalikan 7. Panggilan kedua memulai score dari 7, mengubahnya menjadi 14, lalu mengembalikan 11.",
        en: "The parameter score is a local variable inside boost, so score in main stays 5. The first call changes its copy to 10 and returns 7. The second call starts score at 7, changes it to 14 and returns 11.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func boost(score int) int {
	score = score * 2
	return score - 3
}

func main() {
	score := 5
	first := boost(score)
	second := boost(first)
	fmt.Println(score, first, second)
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["score"] },
          { line: 6, visit: 2, variables: ["score"] },
          { line: 14, visit: 1, variables: ["score", "first", "second"] },
        ],
      },
    },
    {
      ...base,
      id: "go-tracing-1-printed-or-stored",
      prompt: {
        id: "Telusuri program ini. Bedakan angka yang dicetak dengan nilai yang hanya disimpan.",
        en: "Trace this program. Keep the printed numbers apart from the values that are only stored.",
      },
      code: `package main

import "fmt"

func main() {
	count := 0
	last := 0
	for i := 1; i <= 15; i++ {
		if i == 11 {
			break
		}
		if i%5 != 0 {
			continue
		}
		count++
		fmt.Println(i)
		last = i * count
	}
	if last == 0 {
		fmt.Println("none")
	}
}`,
      choices: [
        {
          prompt: { id: "Baris terakhir yang dicetak", en: "The last line printed" },
          options: [
            { id: "20", en: "20" },
            { id: "10", en: "10" },
            { id: "15", en: "15" },
            { id: "none", en: "none" },
          ],
        },
        {
          prompt: { id: "Nilai last setelah loop", en: "The value of last after the loop" },
          options: [
            { id: "20", en: "20" },
            { id: "10", en: "10" },
            { id: "45", en: "45" },
          ],
        },
      ],
      explanation: {
        id: "Hanya i = 5 dan i = 10 yang sampai ke fmt.Println, lalu i = 11 menjalankan break. Angka terakhir yang dicetak adalah 10. last bernilai 10 x 2 = 20 dan tidak pernah dicetak. Karena last bukan 0, none juga tidak dicetak. Angka 15 tidak pernah diproses karena loop sudah berhenti.",
        en: "Only i = 5 and i = 10 reach the fmt.Println in the loop, then i = 11 runs break. The last number printed is 10. last is 10 x 2 = 20 and is never printed. Because last is not 0, none is not printed either. The number 15 is never processed because the loop has already stopped.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-tracing-1-small-and-large",
      prompt: fill,
      explanation: {
        id: "isSmall bernilai false untuk 11 dan 7, jadi keduanya masuk ke right. Angka 3 masuk ke left. Setelah putaran ketiga n menjadi -1, sehingga kondisi n > 0 salah. Baris 19 sudah mengurangi n, jadi nilainya di sana adalah n untuk putaran berikutnya.",
        en: "isSmall is false for 11 and 7, so both go into right. The number 3 goes into left. After the third turn n is -1, so the condition n > 0 is false. Line 19 has already lowered n, so its value there is the n for the next turn.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func isSmall(x int) bool {
	return x < 5
}

func main() {
	left := 0
	right := 0
	n := 11
	for n > 0 {
		if isSmall(n) {
			left += n
		} else {
			right += n
		}
		n -= 4
	}
	fmt.Println(left, right)
}`,
        checkpoints: [
          { line: 19, visit: 1, variables: ["n", "left", "right"] },
          { line: 19, visit: 2, variables: ["n", "left", "right"] },
          { line: 19, visit: 3, variables: ["n", "left", "right"] },
        ],
      },
    },
    {
      ...base,
      id: "go-tracing-1-final-score",
      prompt: {
        id: "Tulis finalScore(start, rounds). Keduanya bilangan bulat dari 0 sampai 1000. score mulai dari start. Untuk putaran i = 1 sampai rounds: jika score genap, tambahkan i; jika ganjil, kalikan score dengan 2. Setelah perubahan pada sebuah putaran, jika score lebih dari 60, berhenti. Kembalikan score. Jika rounds 0, hasilnya start.",
        en: "Write finalScore(start, rounds). Both are whole numbers from 0 to 1000. score begins at start. For each round i = 1 to rounds: if score is even, add i; if it is odd, multiply score by 2. After the change in a round, if score is more than 60, stop. Return score. If rounds is 0, the result is start.",
      },
      starter: `func finalScore(start, rounds int) int {
	return 0
}`,
      solution: `func finalScore(start, rounds int) int {
	score := start
	for i := 1; i <= rounds; i++ {
		if score%2 == 0 {
			score += i
		} else {
			score *= 2
		}
		if score > 60 {
			break
		}
	}
	return score
}`,
      explanation: {
        id: "Satu putaran hanya menjalankan satu cabang, jadi pakai if dan else. Dua if terpisah bisa mengubah score dua kali. Pemeriksaan lebih dari 60 dilakukan setelah score diubah, dan nilai tepat 60 belum menghentikan loop.",
        en: "One round runs only one branch, so use if and else. Two separate if statements can change score twice. The check for more than 60 comes after the change, and exactly 60 does not stop the loop yet.",
      },
      task: {
        type: "code",
        tests: [
          { call: "finalScore(4, 3)", expected: "13" },
          { call: "finalScore(3, 2)", expected: "8" },
          { call: "finalScore(9, 0)", expected: "9", hidden: true },
          { call: "finalScore(31, 4)", expected: "62", hidden: true },
          { call: "finalScore(29, 5)", expected: "63", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-tracing-1-rotate",
      prompt: predict,
      ...varying(
        [6, 2, 8],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Sisi kanan assignment dihitung semuanya dulu, baru diisi ke a, b, dan c. Putaran 1 menghasilkan ${b} ${c} ${a + 1}, putaran 2 menghasilkan ${c} ${a + 1} ${b + 2}, dan putaran 3 menghasilkan ${a + 1} ${b + 2} ${c + 3}.`,
            en: `The whole right side of the assignment is computed first, and only then assigned to a, b and c. Round 1 gives ${b} ${c} ${a + 1}, round 2 gives ${c} ${a + 1} ${b + 2}, and round 3 gives ${a + 1} ${b + 2} ${c + 3}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	a, b, c := ${a}, ${b}, ${c}
	for i := 1; i <= 3; i++ {
		a, b, c = b, c, a+i
		fmt.Println(a, b, c)
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-tracing-1-two-ifs",
      prompt: predict,
      ...varying(
        [5, 1],
        (int) => [int(1, 9), int(1, 3)],
        ([q, j]) => {
          const start = 4 * q + 2;
          const add = 2 * j + 1;
          const step = (x: number) => {
            const half = x % 2 === 0 ? x / 2 : x;
            return half % 2 === 1 ? half + add : half;
          };
          const one = step(start);
          const two = step(one);
          const three = step(two);
          return {
            explanation: {
              id: `Ini dua if terpisah, jadi if kedua memeriksa x yang mungkin baru saja diubah. Di putaran 1, x menjadi ${2 * q + 1}, nilainya ganjil, sehingga langsung ditambah ${add} menjadi ${one}. Putaran berikutnya menghasilkan ${two}, lalu ${three}.`,
              en: `These are two separate ifs, so the second one checks an x that may have just changed. In round 1, x becomes ${2 * q + 1}, which is odd, so ${add} is added right away, giving ${one}. The next rounds give ${two} and then ${three}.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	x := ${start}
	for i := 1; i <= 3; i++ {
		if x%2 == 0 {
			x /= 2
		}
		if x%2 == 1 {
			x += ${add}
		}
		fmt.Println(i, x)
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-tracing-1-row-reset",
      prompt: predict,
      ...varying(
        [3, 5],
        (int) => [int(3, 7), int(1, 6)],
        ([n, k]) => {
          const all = (n * (n + 1)) / 2;
          const rows = [all * k, (all - 1) * k, (all - 3) * k];
          return {
            explanation: {
              id: `row dibuat lagi dari 0 di setiap putaran luar, sedangkan total terus menumpuk. row bernilai ${rows[0]}, ${rows[1]}, lalu ${rows[2]}. Karena itu total menjadi ${rows[0]}, ${rows[0] + rows[1]}, lalu ${rows[0] + rows[1] + rows[2]}. Loop dalam mulai dari i, bukan dari 1.`,
              en: `row is created again at 0 in every outer round, while total keeps adding up. row is ${rows[0]}, ${rows[1]} and then ${rows[2]}. So total becomes ${rows[0]}, ${rows[0] + rows[1]} and then ${rows[0] + rows[1] + rows[2]}. The inner loop starts at i, not at 1.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	total := 0
	for i := 1; i <= 3; i++ {
		row := 0
		for j := i; j <= ${n}; j++ {
			row += j * ${k}
		}
		total += row
		fmt.Println(row, total)
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-tracing-1-reverse-digits",
      prompt: fill,
      ...varying(
        [7, 4, 3],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `n % 10 mengambil digit terakhir, dan n /= 10 membuang digit itu karena pembagian int. digit bernilai ${c}, ${b}, lalu ${a}, sehingga result tumbuh menjadi ${c}, ${c * 10 + b}, lalu ${c * 100 + b * 10 + a}. result lama digeser dengan dikali 10 sebelum ditambah.`,
            en: `n % 10 takes the last digit, and n /= 10 removes it because int division drops the rest. digit is ${c}, ${b} and then ${a}, so result grows to ${c}, ${c * 10 + b} and then ${c * 100 + b * 10 + a}. The old result is shifted by multiplying by 10 before adding.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	n := ${a * 100 + b * 10 + c}
	result := 0
	for n > 0 {
		digit := n % 10
		result = result*10 + digit
		n /= 10
	}
	fmt.Println(result)
}`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["digit", "result", "n"] },
              { line: 11, visit: 2, variables: ["digit", "result", "n"] },
              { line: 11, visit: 3, variables: ["digit", "result", "n"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-tracing-1-best-so-far",
      prompt: fill,
      ...varying(
        [2, 4],
        (int) => [int(2, 6), int(0, 4)],
        ([k, c]) => {
          const values = [1, 2, 3, 4, 5, 6].map((i) => (i * k + c) % 7);
          const at = (n: number) => values.indexOf(Math.max(...values.slice(0, n))) + 1;
          return {
            explanation: {
              id: `v berturut-turut bernilai ${values.join(", ")}. best dan bestAt hanya berubah saat v lebih besar dari best. Setelah putaran 2, 4, dan 6, best adalah ${values[at(2) - 1]}, ${values[at(4) - 1]}, dan ${values[at(6) - 1]}, dengan bestAt ${at(2)}, ${at(4)}, dan ${at(6)}.`,
              en: `v takes the values ${values.join(", ")}. best and bestAt only change when v is larger than best. After rounds 2, 4 and 6, best is ${values[at(2) - 1]}, ${values[at(4) - 1]} and ${values[at(6) - 1]}, with bestAt ${at(2)}, ${at(4)} and ${at(6)}.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

func main() {
	best := -1
	bestAt := 0
	checked := 0
	for i := 1; i <= 6; i++ {
		v := (i*${k} + ${c}) % 7
		if v > best {
			best = v
			bestAt = i
		}
		checked++
	}
	fmt.Println(best, bestAt, checked)
}`,
              checkpoints: [
                { line: 15, visit: 2, variables: ["v", "best", "bestAt"] },
                { line: 15, visit: 4, variables: ["v", "best", "bestAt"] },
                { line: 15, visit: 6, variables: ["v", "best", "bestAt"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-tracing-1-condition-checks",
      prompt: {
        id: "Telusuri loop ini sampai selesai.",
        en: "Trace this loop until it ends.",
      },
      code: `package main

import "fmt"

func main() {
	x := 5
	for x < 30 {
		x += x - 3
	}
	fmt.Println(x)
}`,
      choices: [
        {
          prompt: { id: "Berapa kali kondisi x < 30 diperiksa?", en: "How many times is the condition x < 30 checked?" },
          options: [
            { id: "4", en: "4" },
            { id: "5", en: "5" },
            { id: "6", en: "6" },
          ],
        },
        {
          prompt: { id: "Apa yang dicetak?", en: "What is printed?" },
          options: [
            { id: "35", en: "35" },
            { id: "19", en: "19" },
            { id: "30", en: "30" },
          ],
        },
      ],
      explanation: {
        id: "x berubah dari 5 ke 7, 11, 19, lalu 35. Isi loop berjalan 4 kali, tetapi kondisi diperiksa 5 kali karena pemeriksaan terakhir yang bernilai false juga dihitung. Loop tidak berhenti tepat di 30.",
        en: "x goes from 5 to 7, 11, 19 and then 35. The body runs 4 times, but the condition is checked 5 times, because the last check that is false counts too. The loop does not stop exactly at 30.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-tracing-1-counter-moved",
      prompt: {
        id: "Perhatikan bahwa isi loop juga mengubah i. Telusuri program ini.",
        en: "Note that the loop body changes i too. Trace this program.",
      },
      code: `package main

import "fmt"

func main() {
	count := 0
	i := 0
	for i = 0; i < 10; i++ {
		count++
		if i%4 == 0 {
			i++
		}
	}
	fmt.Println(count, i)
}`,
      choices: [
        {
          prompt: { id: "count", en: "count" },
          options: [
            { id: "7", en: "7" },
            { id: "10", en: "10" },
            { id: "6", en: "6" },
          ],
        },
        {
          prompt: { id: "i setelah loop", en: "i after the loop" },
          options: [
            { id: "9", en: "9" },
            { id: "11", en: "11" },
            { id: "10", en: "10" },
          ],
        },
      ],
      explanation: {
        id: "Putaran berjalan dengan i = 0, 2, 3, 4, 6, 7, dan 8, jadi count adalah 7. Pada i = 0, 4, dan 8, i++ di dalam isi loop ditambah lagi dengan i++ milik for. Pada i = 8, i menjadi 9 lalu 10.",
        en: "The rounds run with i = 0, 2, 3, 4, 6, 7 and 8, so count is 7. At i = 0, 4 and 8, the i++ in the body comes on top of the i++ of the for. At i = 8, i becomes 9 and then 10.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "go-tracing-1-steps-to-zero",
      prompt: {
        id: "Tulis stepsToZero(n). Selama n lebih besar dari 0: jika n genap, bagi dua; jika ganjil, kurangi 1. Kembalikan banyaknya langkah. n adalah bilangan bulat dari 0 sampai 1000. Untuk n = 0 hasilnya 0.",
        en: "Write stepsToZero(n). While n is larger than 0: if n is even, halve it; if it is odd, subtract 1. Return the number of steps. n is a whole number from 0 to 1000. For n = 0 the result is 0.",
      },
      starter: `func stepsToZero(n int) int {
	return 0
}`,
      solution: `func stepsToZero(n int) int {
	steps := 0
	for n > 0 {
		if n%2 == 0 {
			n /= 2
		} else {
			n--
		}
		steps++
	}
	return steps
}`,
      explanation: {
        id: "Setiap putaran melakukan tepat satu operasi, jadi pakai if dan else, lalu tambah steps sekali. Dua if terpisah bisa melakukan dua operasi tetapi hanya menghitung satu.",
        en: "Every round does exactly one operation, so use if and else, then add to steps once. Two separate ifs could do two operations but count only one.",
      },
      task: {
        type: "code",
        tests: [
          { call: "stepsToZero(22)", expected: "7" },
          { call: "stepsToZero(9)", expected: "5" },
          { call: "stepsToZero(0)", expected: "0", hidden: true },
          { call: "stepsToZero(1)", expected: "1", hidden: true },
          { call: "stepsToZero(40)", expected: "7", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-tracing-1-fix-bounce",
      prompt: {
        id: "Sebuah bola mulai di posisi 0 dan bergerak 1 per langkah. Ia berbalik arah setiap kali sampai di limit atau kembali di 0. bounce(steps, limit) mengembalikan posisinya setelah steps langkah, dengan steps dari 0 sampai 1000 dan limit dari 1 sampai 1000. Kode ini salah. Telusuri, lalu perbaiki.",
        en: "A ball starts at position 0 and moves 1 per step. It turns around every time it reaches limit or gets back to 0. bounce(steps, limit) returns its position after steps steps, with steps from 0 to 1000 and limit from 1 to 1000. This code is wrong. Trace it and fix it.",
      },
      starter: `func bounce(steps, limit int) int {
	position := 0
	direction := 1
	for range steps {
		position += direction
		if position == limit {
			direction = -direction
		}
	}
	return position
}`,
      solution: `func bounce(steps, limit int) int {
	position := 0
	direction := 1
	for range steps {
		position += direction
		if position == limit || position == 0 {
			direction = -direction
		}
	}
	return position
}`,
      explanation: {
        id: "Kode awal hanya berbalik di limit, jadi setelah turun ia melewati 0 dan menjadi negatif. Kondisinya harus memeriksa kedua ujung. Kesalahan ini baru terlihat kalau langkahnya cukup banyak.",
        en: "The starting code only turns at limit, so on the way down it passes 0 and becomes negative. The condition has to check both ends. This mistake only shows when there are enough steps.",
      },
      task: {
        type: "code",
        tests: [
          { call: "bounce(4, 6)", expected: "4" },
          { call: "bounce(15, 6)", expected: "3" },
          { call: "bounce(0, 6)", expected: "0", hidden: true },
          { call: "bounce(12, 6)", expected: "0", hidden: true },
          { call: "bounce(9, 1)", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

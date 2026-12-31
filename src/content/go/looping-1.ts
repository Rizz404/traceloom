import type { LevelContent } from "../types";

const base = { version: 1, level: "looping-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const looping1: LevelContent = {
  lesson: {
    level: "looping-1",
    sections: [
      {
        title: { id: "Apa itu loop", en: "What a loop is" },
        body: {
          id: "Bayangkan kamu naik tangga sambil menghitung anak tangga. Kamu mulai dari bawah, melangkah, lalu memeriksa apakah sudah sampai. Kamu mengulang langkah yang sama sampai tiba di atas.\n\nLoop bekerja seperti itu. Kamu menulis satu blok kode, lalu program menjalankannya berkali-kali. Tanpa loop, kamu harus menyalin baris yang sama terus-menerus.\n\nSetiap putaran disebut satu iterasi. Go hanya punya satu kata kunci untuk loop, yaitu `for`, dengan beberapa bentuk. Program di bawah mencetak `Step 1`, `Step 2`, `Step 3`, lalu `Arrived`.",
          en: "Imagine you climb stairs and count the steps. You start at the bottom, take a step, and check whether you have arrived. You repeat the same move until you reach the top.\n\nA loop works like that. You write one block of code, and the program runs it many times. Without a loop, you would copy the same line again and again.\n\nEach turn is called an iteration. Go has only one keyword for loops, `for`, with several forms. The program below prints `Step 1`, `Step 2`, `Step 3` and then `Arrived`.",
        },
        code: `package main

import "fmt"

func main() {
	for step := 1; step <= 3; step++ {
		fmt.Println("Step", step)
	}
	fmt.Println("Arrived")
}`,
      },
      {
        title: { id: "Empat bagian dan urutannya", en: "Four parts and their order" },
        body: {
          id: "Kepala `for` yang lengkap punya tiga bagian yang dipisah titik koma: inisialisasi, kondisi, dan update. Tidak ada tanda kurung di sekelilingnya. Bagian keempat adalah isi loop di dalam kurung kurawal, yang selalu wajib ditulis.\n\nUrutannya begini. Inisialisasi berjalan sekali. Kondisi diperiksa. Jika benar, isi berjalan, lalu update. Setelah itu kondisi diperiksa lagi. Jika salah, loop selesai dan program lanjut ke baris sesudahnya.\n\nPerhatikan bahwa update berjalan setelah isi, bukan sebelumnya. Karena itu putaran pertama memakai nilai awal. Kondisi juga diperiksa sebelum putaran pertama, jadi loop bisa berjalan nol kali.",
          en: "The full head of a `for` loop has three parts split by semicolons: initialization, condition and update. There are no parentheses around them. The fourth part is the body inside the braces, and the braces are always required.\n\nThe order is this. The initialization runs once. The condition is checked. If it is true, the body runs, then the update. After that the condition is checked again. If it is false, the loop ends and the program moves on.\n\nNote that the update runs after the body, not before it. So the first turn uses the starting value. The condition is also checked before the first turn, so a loop can run zero times.",
        },
      },
      {
        title: { id: "Trace satu program", en: "Tracing one program" },
        body: {
          id: "`total` di baris 6 disebut accumulator: variabel yang mengumpulkan hasil dari putaran ke putaran. Ia dibuat sebelum loop supaya tidak diulang dari 0.\n\nBaris 7 membuat `i` bernilai 2. Karena 2 < 14 benar, baris 8 menambah 2, lalu `i` menjadi 6. Putaran berikutnya `total` menjadi 8. Saat `i` bernilai 10, `total` menjadi 18.\n\nUpdate lalu membuat `i` menjadi 14. Kondisi 14 < 14 salah, jadi loop selesai. Baris 10 berada di luar loop, sehingga mencetak `18` hanya sekali.",
          en: "`total` on line 6 is called an accumulator: a variable that collects a result from turn to turn. It is created before the loop, so it does not restart at 0.\n\nLine 7 sets `i` to 2. Because 2 < 14 is true, line 8 adds 2, and then `i` becomes 6. On the next turn `total` becomes 8. When `i` is 10, `total` becomes 18.\n\nThe update then makes `i` 14. The condition 14 < 14 is false, so the loop ends. Line 10 is outside the loop, so it prints `18` only once.",
        },
        code: `package main

import "fmt"

func main() {
	total := 0
	for i := 2; i < 14; i += 4 {
		total += i
	}
	fmt.Println(total)
}`,
      },
      {
        title: { id: "Di mana variabel loop hidup", en: "Where the loop variable lives" },
        body: {
          id: "`i := 0` di kepala loop membuat variabel baru yang hanya ada di dalam loop itu. Memakainya setelah loop membuat program gagal di-compile dengan pesan `undefined: i`.\n\nJika kamu perlu nilainya setelah loop, buat variabelnya sebelum loop. Di program ini baris 6 membuat `i`, dan kepala loop memakai `=` untuk mengisinya. Dengan `:=`, kamu justru membuat `i` lain yang hilang setelah loop.\n\nIsi loop berjalan untuk 4, 8, dan 12. Update terakhir membuat `i` menjadi 16, lalu 16 <= 12 salah. Jadi baris 10 mencetak `After 16`. Nilai akhirnya adalah nilai pertama yang gagal di kondisi.",
          en: "`i := 0` in the head of a loop creates a new variable that exists only inside that loop. If you use it after the loop, the program does not compile and you get the message `undefined: i`.\n\nIf you need the value after the loop, create the variable before it. In this program line 6 creates `i`, and the head of the loop uses `=` to set it. With `:=` you would create another `i` that is gone after the loop.\n\nThe body runs for 4, 8 and 12. The last update makes `i` 16, and then 16 <= 12 is false. So line 10 prints `After 16`. The final value is the first one that fails the condition.",
        },
        code: `package main

import "fmt"

func main() {
	var i int
	for i = 4; i <= 12; i += 4 {
		fmt.Println("Turn", i)
	}
	fmt.Println("After", i)
}`,
      },
      {
        title: { id: "Bentuk pendek: range", en: "The short form: range" },
        body: {
          id: "Jika kamu hanya ingin mengulang sebanyak `n` kali, tulis `for i := range n`. Nilai `i` mulai dari 0 dan naik 1. Nilai `n` sendiri tidak ikut.\n\nJadi `range 4` memberi 0, 1, 2, 3. Ada empat putaran, tetapi angka terakhirnya 3. Artinya sama dengan `for i := 0; i < 4; i++`. Jika `n` bernilai 0, loop tidak berjalan sama sekali.\n\nPakai bentuk tiga bagian saat nilai awalnya bukan 0 atau langkahnya bukan 1.",
          en: "If you only want to repeat something `n` times, write `for i := range n`. `i` starts at 0 and goes up by 1. The value `n` itself is not included.\n\nSo `range 4` gives 0, 1, 2, 3. There are four turns, but the last number is 3. It means the same as `for i := 0; i < 4; i++`. If `n` is 0, the loop does not run at all.\n\nUse the form with three parts when the start is not 0 or the step is not 1.",
        },
        code: `package main

import "fmt"

func main() {
	for i := range 4 {
		fmt.Println(i)
	}
}`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Pertama, tertukar antara `<` dan `<=`. Dengan `i < 3` yang dimulai dari 0, isi berjalan untuk 0, 1, 2. Dengan `i <= 3`, angka 3 ikut, jadi ada empat putaran.\n\nKedua, mengira hitungan selalu mulai dari 0 dan naik 1. Lihat nilai awal dan update. Langkahnya bisa `i += 4`, atau turun dengan `i--`.\n\nKetiga, tertukar antara `total += i` dan `turns++`. Yang pertama menambahkan nilai `i`. Yang kedua hanya menambah 1, jadi ia menghitung banyaknya putaran. Program di bawah mencetak `26 4`.",
          en: "First, mixing up `<` and `<=`. With `i < 3` starting at 0, the body runs for 0, 1, 2. With `i <= 3`, the number 3 is included, so there are four turns.\n\nSecond, assuming the count always starts at 0 and goes up by 1. Look at the starting value and the update. The step can be `i += 4`, or it can go down with `i--`.\n\nThird, mixing up `total += i` and `turns++`. The first adds the value of `i`. The second only adds 1, so it counts the turns. The program below prints `26 4`.",
        },
        code: `package main

import "fmt"

func main() {
	total := 0
	turns := 0
	for i := 5; i <= 8; i++ {
		total += i
		turns++
	}
	fmt.Println(total, turns)
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca loop, jawab empat pertanyaan ini. Berapa nilai awalnya? Kapan kondisinya salah? Apa yang berubah di update? Baris mana yang ada di dalam kurung kurawal?\n\nLalu buat tabel kecil: satu baris per iterasi, satu kolom per variabel. Periksa kondisi sebelum mengisi baris baru. Baris setelah loop baru dijalankan sekali, setelah semua putaran selesai.",
          en: "When you read a loop, answer these four questions. What is the starting value? When does the condition become false? What changes in the update? Which lines are inside the braces?\n\nThen make a small table: one row per iteration, one column per variable. Check the condition before you fill in a new row. A line after the loop runs once, after all turns are done.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-looping-1-step-five",
      prompt: predict,
      explanation: {
        id: "i bernilai 4, 9, 14, lalu 19. Kondisi i <= 19 masih benar saat i sama dengan 19, jadi 19 ikut dicetak. Baris Count berada di luar loop, jadi hanya muncul sekali dengan nilai 4.",
        en: "i is 4, 9, 14 and then 19. The condition i <= 19 is still true when i equals 19, so 19 is printed too. The Count line is outside the loop, so it appears once with the value 4.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	count := 0
	for i := 4; i <= 19; i += 5 {
		fmt.Println(i)
		count++
	}
	fmt.Println("Count", count)
}`,
      },
    },
    {
      ...base,
      id: "go-looping-1-add-or-count",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	a := 0
	b := 0
	for i := range 5 {
		a += i
		b++
	}
	fmt.Println(a, b)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "15 5", en: "15 5" },
            { id: "10 5", en: "10 5" },
            { id: "10 4", en: "10 4" },
            { id: "5 5", en: "5 5" },
          ],
        },
      ],
      explanation: {
        id: "range 5 memberi i = 0, 1, 2, 3, 4. a += i menambahkan nilai i sehingga hasilnya 10, sedangkan b++ menghitung lima putaran sehingga hasilnya 5. Jawaban 15 5 muncul kalau range 5 dianggap berisi 1 sampai 5.",
        en: "range 5 gives i = 0, 1, 2, 3, 4. a += i adds the value of i and ends at 10, while b++ counts the five turns and ends at 5. You get 15 5 if you think range 5 holds 1 to 5.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-looping-1-subtract",
      prompt: fill,
      explanation: {
        id: "Putaran pertama memakai i = 0, jadi total tetap 40. Setelah itu total berkurang 1, 2, 3, 4, lalu 5 sampai menjadi 25. Kesalahan yang sering terjadi adalah memulai hitungan dari i = 1.",
        en: "The first turn uses i = 0, so total stays at 40. Then total drops by 1, 2, 3, 4 and 5 until it is 25. A common mistake is to start counting at i = 1.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	total := 40
	for i := 0; i < 6; i++ {
		total -= i
	}
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["i", "total"] },
          { line: 8, visit: 4, variables: ["i", "total"] },
          { line: 10, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-1-sum-sixes",
      prompt: {
        id: "Lengkapi sumSixes(n) agar mengembalikan jumlah semua kelipatan 6 dari 6 sampai n, termasuk n jika n kelipatan 6. n adalah bilangan bulat dari 0 sampai 1000. Jika tidak ada kelipatan seperti itu, kembalikan 0.",
        en: "Complete sumSixes(n) so it returns the sum of all multiples of 6 from 6 up to n, including n when n is a multiple of 6. n is a whole number from 0 to 1000. Return 0 when there is no such multiple.",
      },
      starter: `func sumSixes(n int) int {
	return 0
}`,
      solution: `func sumSixes(n int) int {
	total := 0
	for i := 6; i <= n; i += 6 {
		total += i
	}
	return total
}`,
      explanation: {
        id: "Mulai dari 6 dan naik 6 setiap putaran, lalu tambahkan i ke total. Pakai <= supaya n ikut dihitung, dan taruh return di luar loop.",
        en: "Start at 6, step by 6 and add i to total. Use <= so that n is included, and keep the return outside the loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumSixes(20)", expected: "36" },
          { call: "sumSixes(5)", expected: "0" },
          { call: "sumSixes(18)", expected: "36", hidden: true },
          { call: "sumSixes(6)", expected: "6", hidden: true },
          { call: "sumSixes(0)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-1-after-loop",
      prompt: predict,
      explanation: {
        id: "Isi loop berjalan untuk i = 5, 12, dan 19. Update berikutnya membuat i menjadi 26, lalu 26 < 20 salah. Karena i dibuat sebelum loop dan kepala loop memakai =, baris terakhir mencetak 26, bukan 19 atau 20.",
        en: "The body runs for i = 5, 12 and 19. The next update makes i 26, and then 26 < 20 is false. i is created before the loop and the head uses =, so the last line prints 26, not 19 or 20.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	var i int
	for i = 5; i < 20; i += 7 {
		fmt.Println("Step", i)
	}
	fmt.Println("Last", i)
}`,
      },
    },
    {
      ...base,
      id: "go-looping-1-two-accumulators",
      prompt: fill,
      explanation: {
        id: "i bergerak 15, 10, 5, lalu menjadi 0 dan loop berhenti karena 0 > 4 salah. a dikali 2 tiap putaran, sedangkan b menjumlahkan nilai i: 15, 25, 30. Jangan tertukar antara menambah i dan menambah 1.",
        en: "i goes 15, 10, 5, then becomes 0 and the loop stops because 0 > 4 is false. a doubles on each turn, while b adds up the values of i: 15, 25, 30. Do not mix up adding i with adding 1.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	a := 1
	b := 0
	for i := 15; i > 4; i -= 5 {
		a *= 2
		b += i
	}
	fmt.Println(a, b)
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["i", "a", "b"] },
          { line: 10, visit: 3, variables: ["i", "a", "b"] },
          { line: 12, visit: 1, variables: ["a", "b"] },
        ],
      },
    },
  ],
};

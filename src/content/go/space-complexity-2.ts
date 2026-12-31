import type { LevelContent } from "../types";

const base = { version: 1, level: "space-complexity-2" };
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};
const growth = [
  { id: "Konstan", en: "Constant" },
  { id: "Linear", en: "Linear" },
  { id: "Kuadratik", en: "Quadratic" },
];
const numbers = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const spaceComplexity2: LevelContent = {
  lesson: {
    level: "space-complexity-2",
    sections: [
      {
        title: { id: "Panggilan yang menunggu", en: "Calls that wait" },
        body: {
          id: "Bayangkan tumpukan piring. Setiap kali function dipanggil, satu piring ditaruh di atas. Saat function selesai, piring teratas diambil. Piring itu disebut frame.\n\nFrame menyimpan parameter, variabel lokal, dan tempat untuk kembali. Kalau `outer` memanggil `inner`, frame `outer` belum hilang. Ia menunggu di bawah. Jadi frame juga memakai memori, walaupun kamu tidak membuat slice apa pun.",
          en: "Imagine a stack of plates. Every time a function is called, one plate goes on top. When the function finishes, the top plate is taken away. That plate is called a frame.\n\nA frame holds the parameters, the local variables and the place to return to. When `outer` calls `inner`, the frame of `outer` does not disappear. It waits underneath. So frames use memory too, even if you never create a slice.",
        },
      },
      {
        title: { id: "Bersarang atau berurutan", en: "Nested or in sequence" },
        body: {
          id: "Di program ini baris 15 memanggil `first`. Frame `first` ditaruh, lalu baris 10 memanggil `second`. Sekarang frame `second` ada di atas frame `first`. Setelah `second` selesai, framenya dibuang.\n\nBaris 11 memanggil `second` lagi. Frame baru dipakai, dan `first` beserta `second` kembali setinggi dua, bukan tiga. Panggilan berurutan memakai ulang tempat yang sama.\n\nJadi yang dihitung adalah tumpukan tertinggi, bukan banyaknya panggilan. Loop yang memanggil function `n` kali satu demi satu tetap memakai memori frame yang konstan.",
          en: "In this program line 15 calls `first`. The frame of `first` goes on the stack, then line 10 calls `second`. Now the frame of `second` is on top of the frame of `first`. After `second` finishes, its frame is removed.\n\nLine 11 calls `second` again. A new frame is used, and `first` with `second` is two high again, not three. Calls in sequence reuse the same space.\n\nSo what counts is the highest stack, not the number of calls. A loop that calls a function `n` times, one after another, still uses constant frame memory.",
        },
        code: `package main

import "fmt"

func second() {
	fmt.Println("second")
}

func first() {
	second()
	second()
}

func main() {
	first()
}`,
      },
      {
        title: { id: "Function yang memanggil dirinya", en: "A function that calls itself" },
        body: {
          id: "Function boleh memanggil dirinya sendiri. Ini disebut rekursi, dan kamu akan mempelajarinya lebih dalam nanti. Sekarang cukup lihat tumpukannya.\n\n`dive(3)` memanggil `dive(2)`, lalu `dive(1)`, lalu `dive(0)`. Saat `dive(0)` berjalan, tiga panggilan `dive` lain masih menunggu, jadi ada 4 frame `dive`. Kondisi di baris 6 menghentikan rantai itu.\n\nSetelah `dive(0)` selesai, yang lain melanjutkan baris 8 satu per satu. Karena itu outputnya 1, 2, 3. Untuk input `n` ada `n + 1` frame, sehingga memorinya linear. Stack di Go bisa bertambah besar, tetapi tetap ada batasnya. Rekursi yang tidak pernah berhenti membuat program mati dengan stack overflow.",
          en: "A function may call itself. This is called recursion, and you will study it in depth later. For now just watch the stack.\n\n`dive(3)` calls `dive(2)`, then `dive(1)`, then `dive(0)`. While `dive(0)` runs, three other `dive` calls are still waiting, so there are 4 `dive` frames. The condition on line 6 stops the chain.\n\nAfter `dive(0)` finishes, the others continue on line 8 one by one. That is why the output is 1, 2, 3. For input `n` there are `n + 1` frames, so the memory is linear. The stack in Go can grow, but it still has a limit. Recursion that never stops kills the program with a stack overflow.",
        },
        code: `package main

import "fmt"

func dive(n int) {
	if n > 0 {
		dive(n - 1)
		fmt.Println(n)
	}
}

func main() {
	dive(3)
}`,
      },
      {
        title: { id: "Menukar memori dengan waktu", en: "Trading memory for time" },
        body: {
          id: "Kadang memori tambahan menghemat pekerjaan. Misalnya kamu sering butuh jumlah 1 sampai `k`. Tanpa catatan, setiap pertanyaan dihitung ulang dengan loop sepanjang `k`.\n\nDengan tabel `totals`, kamu menghitung sekali: setiap elemen adalah elemen sebelumnya ditambah satu angka. Sesudahnya, jawaban tinggal dibaca. Program ini membaca `totals[4]` dan mencetak 10.\n\nHarganya memori linear. Pertukaran ini layak kalau pertanyaannya banyak. Kalau kamu hanya bertanya sekali, satu variabel untuk jumlahnya lebih hemat.",
          en: "Sometimes extra memory saves work. Say you often need the sum from 1 to `k`. Without notes, every question is computed again with a loop of length `k`.\n\nWith the table `totals`, you compute once: every element is the one before plus one number. After that you just read the answer. This program reads `totals[4]` and prints 10.\n\nThe price is linear memory. The trade is worth it when there are many questions. If you ask only once, a single variable for the sum is cheaper.",
        },
        code: `package main

import "fmt"

func main() {
	totals := make([]int, 6)
	for i := 1; i <= 5; i++ {
		totals[i] = totals[i-1] + i
	}
	fmt.Println(totals[4])
	fmt.Println(totals[5])
}`,
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Untuk menghitung memori, tanyakan dua hal. Data apa yang tetap hidup, dan berapa frame yang menunggu bersamaan.\n\nJangan menghitung panggilan berurutan sebagai tumpukan. Jangan lupa bahwa rekursi memakai memori walaupun tidak ada slice. Sebelum menyimpan hasil, pastikan hasil itu memang akan dipakai lagi.",
          en: "To work out memory, ask two things. Which data stays alive, and how many frames wait at the same time.\n\nDo not count calls in sequence as a stack. Remember that recursion uses memory even without a slice. Before you save results, make sure they will really be used again.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-space-complexity-2-open-calls",
      prompt: {
        id: "running menghitung function outer dan inner yang sedang berjalan atau menunggu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "running counts the outer and inner functions that are running or waiting. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Saat inner berjalan, outer masih menunggu, jadi ada 2 frame. Panggilan inner kedua baru dimulai setelah yang pertama selesai. Karena itu peak tetap 2, bukan 3.",
        en: "While inner runs, outer is still waiting, so there are 2 frames. The second call of inner starts only after the first one has finished. So peak stays 2, not 3.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

var running = 0
var peak = 0

func inner() {
	running++
	peak = max(peak, running)
	running--
}

func outer() {
	running++
	inner()
	inner()
	running--
}

func main() {
	outer()
	fmt.Println(running, peak)
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["running", "peak"] },
          { line: 11, visit: 2, variables: ["running", "peak"] },
          { line: 18, visit: 1, variables: ["running", "peak"] },
        ],
      },
    },
    {
      ...base,
      id: "go-space-complexity-2-down-up",
      prompt: predict,
      explanation: {
        id: "Setiap panggilan mencetak down, lalu menunggu panggilan berikutnya selesai. Panggilan terdalam selesai lebih dulu, jadi urutan up terbalik: 4, 3, 2. Kesalahan yang sering terjadi adalah mengira up 2 langsung dicetak setelah down 2.",
        en: "Each call prints down and then waits for the next call to finish. The deepest call finishes first, so the up lines come in reverse: 4, 3, 2. A common mistake is to think up 2 is printed right after down 2.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func dive(level int) {
	fmt.Println("down", level)
	if level < 4 {
		dive(level + 1)
	}
	fmt.Println("up", level)
}

func main() {
	dive(2)
}`,
      },
    },
    {
      ...base,
      id: "go-space-complexity-2-nested-or-sequence",
      prompt: {
        id: "Hitung frame function yang tertulis di kode ini saja, tanpa frame main. Berapa frame terbanyak yang ada pada saat yang sama?",
        en: "Count only the frames of the functions in this code, not the frame of main. What is the largest number of frames that exist at the same time?",
      },
      code: `package main

func a() {}

func b() {
	a()
}

func c() {
	b()
}

func d() {
	c()
}

func runNested() {
	d()
}

func runSequence() {
	a()
	a()
	a()
	a()
	a()
}

func main() {}`,
      choices: [
        { prompt: { id: "Saat runNested() dipanggil", en: "When runNested() is called" }, options: numbers("1", "4", "5") },
        { prompt: { id: "Saat runSequence() dipanggil", en: "When runSequence() is called" }, options: numbers("2", "5", "6") },
      ],
      explanation: {
        id: "Pada runNested, frame runNested, d, c, b, dan a ada bersamaan, jadi 5. Pada runSequence, setiap a selesai sebelum a berikutnya dimulai, jadi paling banyak 2. Banyaknya panggilan tidak sama dengan kedalaman.",
        en: "In runNested, the frames of runNested, d, c, b and a exist together, so 5. In runSequence, each a finishes before the next one starts, so there are at most 2. The number of calls is not the same as the depth.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "go-space-complexity-2-reuse-totals",
      prompt: predict,
      explanation: {
        id: "Tanpa tabel, pekerjaannya 1 + 2 + 3 + 4 + 5 = 15 penjumlahan. Dengan tabel, setiap total dibuat dari total sebelumnya, jadi hanya 5 penjumlahan untuk total. Harganya adalah slice berisi 6 angka, termasuk angka 0 di index 0.",
        en: "Without a table the work is 1 + 2 + 3 + 4 + 5 = 15 additions. With a table each total is built from the one before, so only 5 additions for the totals. The price is a slice of 6 numbers, including the 0 at index 0.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	work := 0
	for k := 1; k <= 5; k++ {
		total := 0
		for i := 1; i <= k; i++ {
			total += i
			work++
		}
		fmt.Println("k", k, "total", total)
	}
	fmt.Println(work)
	totals := make([]int, 6)
	for i := 1; i <= 5; i++ {
		totals[i] = totals[i-1] + i
	}
	fmt.Println(len(totals)-1, len(totals))
}`,
      },
    },
    {
      ...base,
      id: "go-space-complexity-2-depth",
      prompt: {
        id: "Memori tambahan di sini adalah frame function yang ada pada saat yang sama. n adalah bilangan bulat positif yang cukup kecil sehingga tidak terjadi stack overflow.",
        en: "Extra memory here means the function frames that exist at the same time. n is a positive whole number small enough that no stack overflow happens.",
      },
      code: `package main

func countDown(n int) {
	if n > 0 {
		countDown(n - 1)
	}
}

func countLoop(n int) {
	for i := n; i > 0; i-- {
	}
}

func main() {}`,
      choices: [
        { prompt: { id: "Memori tambahan countDown(n)", en: "Extra memory of countDown(n)" }, options: growth },
        { prompt: { id: "Memori tambahan countLoop(n)", en: "Extra memory of countLoop(n)" }, options: growth },
      ],
      explanation: {
        id: "countDown(n) memanggil dirinya sampai 0, sehingga n + 1 frame menunggu bersamaan. countLoop(n) hanya memakai satu frame dengan variabel yang sama. Keduanya berulang sekitar n kali, tetapi memorinya berbeda.",
        en: "countDown(n) calls itself down to 0, so n + 1 frames wait at the same time. countLoop(n) uses a single frame with the same variables. Both repeat about n times, but their memory differs.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-space-complexity-2-build-totals",
      prompt: {
        id: "Tulis buildTotals(n) untuk bilangan bulat n dari 0 sampai 1000. Kembalikan slice dengan panjang n + 1, dengan elemen ke-i (mulai dari 0) berisi 0 + 1 + ... + i. Contoh: buildTotals(3) menghasilkan [0 1 3 6]. Buat setiap elemen dari elemen sebelumnya.",
        en: "Write buildTotals(n) for a whole number n from 0 to 1000. Return a slice of length n + 1 where element i (starting at 0) is 0 + 1 + ... + i. Example: buildTotals(3) gives [0 1 3 6]. Build each element from the one before.",
      },
      starter: `func buildTotals(n int) []int {
	return nil
}`,
      solution: `func buildTotals(n int) []int {
	totals := make([]int, n+1)
	for i := 1; i <= n; i++ {
		totals[i] = totals[i-1] + i
	}
	return totals
}`,
      explanation: {
        id: "Elemen sebelumnya sudah menyimpan jumlah sampai i - 1, jadi cukup tambahkan i. Slice itu memakai memori linear, tetapi setelah jadi, setiap total bisa dibaca tanpa menghitung ulang.",
        en: "The element before already holds the sum up to i - 1, so you only add i. The slice uses linear memory, but once it exists every total can be read without computing it again.",
      },
      task: {
        type: "code",
        tests: [
          { call: "buildTotals(3)", expected: "[]int{0, 1, 3, 6}" },
          { call: "buildTotals(6)", expected: "[]int{0, 1, 3, 6, 10, 15, 21}" },
          { call: "buildTotals(0)", expected: "[]int{0}", hidden: true },
          { call: "buildTotals(1)", expected: "[]int{0, 1}", hidden: true },
          { call: "buildTotals(1000)[1000]", expected: "500500", hidden: true },
        ],
      },
    },
  ],
};

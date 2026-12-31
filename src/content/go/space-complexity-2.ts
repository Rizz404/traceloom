import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "go-space-complexity-2-frame-lists",
      prompt: {
        id: "Setiap fmt.Println() menandai satu slot slice yang dipakai. Hitung pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana memorinya tumbuh?",
        en: "Every fmt.Println() marks one slice slot that is used. Count the fmt.Println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does the memory grow?",
      },
      explanation: {
        id: "Ada n frame yang membuat slice, dan setiap slice punya n slot. Setiap frame masih menunggu panggilan di bawahnya, jadi semua slice hidup bersamaan: n x n = 64 untuk n = 8. Kedalaman linear tidak berarti memori linear.",
        en: "There are n frames that make a slice, and every slice has n slots. Every frame is still waiting for the call below it, so all the slices are alive together: n x n = 64 for n = 8. Linear depth does not mean linear memory.",
      },
      task: {
        type: "complexity",
        code: `func dive(level int, size int) {
	if level == 0 {
		return
	}
	items := make([]int, size)
	for i := range items {
		items[i] = i
		fmt.Println("slot")
	}
	dive(level-1, size)
}

func work(n int) {
	dive(n, n)
}`,
        call: "work(n)",
        n: 8,
        formula: "n^2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "go-space-complexity-2-ask-table",
      prompt: {
        id: "Program ini membuat tabel sekali, lalu menjawab n pertanyaan. Setiap fmt.Println() menandai satu penjumlahan. Berapa jumlahnya untuk n = 5, apa rumusnya, dan bagaimana pekerjaannya tumbuh saat work(n) dipanggil sekali?",
        en: "This program builds a table once and then answers n questions. Every fmt.Println() marks one addition. How many are there for n = 5, what is the formula, and how does the work grow when work(n) is called once?",
      },
      explanation: {
        id: "Membuat tabel butuh n penjumlahan. Setelah itu setiap pertanyaan cukup satu penjumlahan dari dua nilai tabel, jadi n lagi. Totalnya 2n = 10 untuk n = 5, linear. Harganya adalah slice berisi n + 1 angka.",
        en: "Building the table takes n additions. After that every question needs just one addition of two table values, so n more. The total is 2n = 10 for n = 5, linear. The price is a slice of n + 1 numbers.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	totals := make([]int, n+1)
	for i := 1; i <= n; i++ {
		totals[i] = totals[i-1] + i
		fmt.Println("build")
	}
	for q := 1; q <= n; q++ {
		answer := totals[n] + totals[q]
		fmt.Println("answer", answer)
	}
}`,
        call: "work(n)",
        n: 5,
        formula: "2n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "go-space-complexity-2-return-up",
      prompt: predict,
      ...varying(
        [3, 4],
        (int) => [int(3, 5), int(2, 9)],
        ([n, m]) => ({
          explanation: {
            id: `Panggilan tidak bisa mencetak sebelum panggilan di bawahnya mengembalikan nilai. Jadi baris pertama berasal dari total(1), bukan total(${n}). Setiap frame menambahkan miliknya ke hasil dari bawah, sampai ${(m * n * (n + 1)) / 2}.`,
            en: `A call cannot print before the call below it returns a value. So the first line comes from total(1), not total(${n}). Each frame adds its own part to the result from below, up to ${(m * n * (n + 1)) / 2}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func total(n int) int {
	if n == 0 {
		return 0
	}
	below := total(n - 1)
	result := below + n*${m}
	fmt.Println(n, result)
	return result
}

func main() {
	fmt.Println(total(${n}))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-space-complexity-2-halving-depth",
      prompt: predict,
      ...varying(
        [35],
        (int) => [int(10, 60)],
        ([a]) => {
          const depth = Math.floor(Math.log2(a)) + 1;
          return {
            explanation: {
              id: `Setiap panggilan membagi x menjadi setengah, jadi untuk ${a} ada ${depth} frame. Input dua kali lebih besar, ${2 * a}, hanya menambah satu frame: ${depth + 1}. Rekursi yang membagi dua memakai memori logaritmik.`,
              en: `Every call halves x, so for ${a} there are ${depth} frames. An input twice as large, ${2 * a}, adds only one frame: ${depth + 1}. Recursion that halves uses logarithmic memory.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func dive(x int, frames int) {
	if x <= 1 {
		fmt.Println("frames", frames)
		return
	}
	dive(x/2, frames+1)
}

func main() {
	dive(${a}, 1)
	dive(${2 * a}, 1)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-space-complexity-2-product-table",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      ...varying(
        [2, 4],
        (int) => [int(1, 9), int(2, 5)],
        ([start, m]) => ({
          explanation: {
            id: `Setiap nilai baru dibuat dari nilai sebelumnya dikali ${m}, cukup satu perkalian: ${start}, ${start * m}, ${start * m * m}, ${start * m ** 3}. Tabelnya memakai memori, tetapi tidak ada nilai yang dihitung ulang dari awal.`,
            en: `Every new value is the one before times ${m}, just one multiplication: ${start}, ${start * m}, ${start * m * m}, ${start * m ** 3}. The table uses memory, but no value is computed from the start again.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	values := []int{${start}}
	for i := 1; i <= 4; i++ {
		values = append(values, values[i-1]*${m})
	}
	fmt.Println(values[3])
}`,
            checkpoints: [
              { line: 8, visit: 1, variables: ["i", "values"] },
              { line: 8, visit: 2, variables: ["i", "values"] },
              { line: 8, visit: 3, variables: ["i", "values"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-space-complexity-2-many-dives",
      prompt: { id: "Hitung frame dive saja.", en: "Count only the frames of dive." },
      code: `package main

func dive(n int) {
	if n > 0 {
		dive(n - 1)
	}
}

func work(n int) {
	for i := 1; i <= n; i++ {
		dive(i)
	}
}

func main() {}`,
      choices: [
        { prompt: { id: "Frame dive yang dibuat seluruhnya oleh work(3)", en: "Frames of dive created in total by work(3)" }, options: numbers("4", "9", "6") },
        { prompt: { id: "Pertumbuhan memori frame puncak work(n)", en: "Growth of the peak frame memory of work(n)" }, options: [growth[0], growth[1], growth[2]] },
      ],
      explanation: {
        id: "dive(i) membuat i + 1 frame, jadi totalnya 2 + 3 + 4 = 9. Tetapi semua frame satu dive hilang sebelum dive berikutnya dimulai. Puncaknya hanya n + 1 frame dive, jadi linear.",
        en: "dive(i) creates i + 1 frames, so 2 + 3 + 4 = 9 in total. But all frames of one dive are gone before the next dive starts. The peak is only n + 1 frames of dive, so it is linear.",
      },
      task: { type: "choice", answers: [1, 1] },
    },
    {
      ...base,
      id: "go-space-complexity-2-table-worth",
      prompt: {
        id: "direct menghitung jumlah 1 sampai k setiap kali ditanya. makeTable membuat tabel sekali, lalu jawaban tinggal dibaca. Semua k antara 1 dan 3000.",
        en: "direct computes the sum of 1 to k every time it is asked. makeTable builds a table once, and after that answers are only read. Every k is between 1 and 3000.",
      },
      code: `package main

func direct(k int) int {
	total := 0
	for i := 1; i <= k; i++ {
		total += i
	}
	return total
}

func makeTable() []int {
	totals := make([]int, 3001)
	for i := 1; i <= 3000; i++ {
		totals[i] = totals[i-1] + i
	}
	return totals
}

func main() {}`,
      choices: [
        {
          prompt: { id: "Hanya satu pertanyaan, k = 25. Cara mana yang lebih hemat pekerjaan?", en: "Only one question, k = 25. Which way does less work?" },
          options: [
            { id: "direct", en: "direct" },
            { id: "makeTable", en: "makeTable" },
            { id: "Sama saja", en: "They are equal" },
          ],
        },
        {
          prompt: { id: "400 pertanyaan dengan k = 2000. Cara mana yang lebih hemat pekerjaan?", en: "400 questions with k = 2000. Which way does less work?" },
          options: [
            { id: "Sama saja", en: "They are equal" },
            { id: "direct", en: "direct" },
            { id: "makeTable", en: "makeTable" },
          ],
        },
      ],
      explanation: {
        id: "Untuk satu pertanyaan kecil, direct hanya menjumlahkan 25 kali, sedangkan tabel mengerjakan 3000 penjumlahan. Untuk 400 pertanyaan, direct mengerjakan 400 x 2000 = 800000 penjumlahan, tabel tetap 3000. Tabel layak jika hasilnya dipakai berkali-kali.",
        en: "For one small question, direct adds only 25 times, while the table does 3000 additions. For 400 questions, direct does 400 x 2000 = 800000 additions, the table still 3000. A table pays off when its results are used many times.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "go-space-complexity-2-count-frames",
      prompt: {
        id: "dive(n, step) memanggil dive(n - step, step) selama n lebih besar dari 0. Tulis frames(n, step) yang mengembalikan banyaknya frame dive saat paling dalam, untuk n antara 0 dan 1000 dan step antara 1 dan 1000. Panggilan pertama ikut dihitung.",
        en: "dive(n, step) calls dive(n - step, step) while n is greater than 0. Write frames(n, step), which returns the number of dive frames at the deepest point, for n between 0 and 1000 and step between 1 and 1000. The first call counts too.",
      },
      starter: `func frames(n int, step int) int {
	return 0
}`,
      solution: `func frames(n int, step int) int {
	count := 1
	for n > 0 {
		n -= step
		count++
	}
	return count
}`,
      explanation: {
        id: "Panggilan pertama sudah satu frame, lalu setiap pengurangan step menambah satu. Loop ini menghitung kedalaman tanpa membuat frame sebanyak itu. Untuk n = 13 dan step = 6 nilainya 13, 7, 1, -5, jadi 4 frame.",
        en: "The first call is already one frame, and every subtraction of step adds one. This loop counts the depth without creating that many frames. For n = 13 and step = 6 the values are 13, 7, 1, -5, so 4 frames.",
      },
      task: {
        type: "code",
        tests: [
          { call: "frames(12, 6)", expected: "3" },
          { call: "frames(13, 6)", expected: "4" },
          { call: "frames(0, 5)", expected: "1", hidden: true },
          { call: "frames(3, 8)", expected: "2", hidden: true },
          { call: "frames(500, 50)", expected: "11", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-space-complexity-2-fix-factorials",
      prompt: {
        id: "factorials(n) harus mengembalikan slice dengan panjang n + 1. Elemen ke-0 adalah 1, dan elemen ke-i adalah 1 x 2 x ... x i. n antara 0 dan 12. Kode ini salah. Perbaiki.",
        en: "factorials(n) must return a slice of length n + 1. Element 0 is 1, and element i is 1 x 2 x ... x i. n is between 0 and 12. This code is wrong. Fix it.",
      },
      starter: `func factorials(n int) []int {
	table := make([]int, n+1)
	for i := 1; i <= n; i++ {
		table[i] = table[i-1] * i
	}
	return table
}`,
      solution: `func factorials(n int) []int {
	table := make([]int, n+1)
	table[0] = 1
	for i := 1; i <= n; i++ {
		table[i] = table[i-1] * i
	}
	return table
}`,
      explanation: {
        id: "make mengisi slice dengan 0, jadi table[0] tetap 0 kalau tidak diisi. Setiap elemen dibuat dari elemen sebelumnya, dan nol dikali apa pun tetap nol. Isi table[0] dengan 1.",
        en: "make fills the slice with zeros, so table[0] stays 0 unless it is set. Every element is built from the one before, and zero times anything stays zero. Set table[0] to 1.",
      },
      task: {
        type: "code",
        tests: [
          { call: "factorials(3)", expected: "[]int{1, 1, 2, 6}" },
          { call: "factorials(7)", expected: "[]int{1, 1, 2, 6, 24, 120, 720, 5040}" },
          { call: "factorials(0)", expected: "[]int{1}", hidden: true },
          { call: "factorials(1)", expected: "[]int{1, 1}", hidden: true },
          { call: "factorials(9)[9]", expected: "362880", hidden: true },
        ],
      },
    },
  ],
};

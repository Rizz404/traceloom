import type { LevelContent } from "../types";

const base = { version: 1, level: "function-3" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function3: LevelContent = {
  lesson: {
    level: "function-3",
    sections: [
      {
        title: { id: "Panggilan di dalam panggilan", en: "Calls inside calls" },
        body: {
          id: "Bayangkan jalur perakitan. Satu orang memotong, orang berikutnya mengecat hasil potongannya. Setiap orang punya satu tugas, dan hasilnya diteruskan.\n\nMenggabungkan function seperti ini disebut function composition. Nilai return satu function dipakai sebagai argument function lain, misalnya `label(square(8))`. Tipenya harus cocok: `square` mengembalikan `int`, dan `label` menerima `int`. `fmt.Sprint` di dalam `label` membuat teks tanpa mencetaknya.\n\nKomputer menyelesaikan yang paling dalam dulu. `square(8)` berjalan lebih dulu dan menjadi 64. Baru kemudian `label(64)` berjalan. Jadi kamu membaca ekspresi seperti ini dari dalam ke luar.",
          en: "Picture an assembly line. One person cuts, and the next one paints the cut piece. Each person has one job and passes the result on.\n\nJoining functions like this is called function composition. The return value of one function becomes the argument of another, for example `label(square(8))`. The types must fit: `square` returns an `int`, and `label` takes an `int`. `fmt.Sprint` inside `label` makes text without printing it.\n\nThe computer finishes the innermost part first. `square(8)` runs first and turns into 64. Only then does `label(64)` run. So you read such an expression from the inside out.",
        },
        code: `package main

import "fmt"

func square(n int) int {
	return n * n
}

func label(n int) string {
	return fmt.Sprint("Result: ", n)
}

func main() {
	fmt.Println(label(square(8)))
}`,
      },
      {
        title: { id: "Call stack: tumpukan piring", en: "The call stack: a pile of plates" },
        body: {
          id: "Komputer harus ingat function mana yang sedang menunggu. Ia memakai call stack, yang bekerja seperti tumpukan piring. Piring terakhir yang ditaruh adalah piring pertama yang diambil. Urutan ini disebut last in, first out.\n\nSetiap pemanggilan menaruh satu frame di atas stack. Frame itu menyimpan parameter, variabel lokal, dan posisi baris. Dari function di programmu, frame `main` ada di paling bawah. Saat `return` atau function selesai, frame paling atas dibuang.\n\nSetelah itu, function di bawahnya melanjutkan tepat di tempat ia berhenti. Ia tidak mulai dari awal lagi.",
          en: "The computer has to remember which functions are waiting. It uses the call stack, which works like a pile of plates. The last plate you put on is the first one you take off. This order is called last in, first out.\n\nEvery call puts one frame on top of the stack. The frame holds the parameters, the local variables and the current line. Of the functions in your program, the frame of `main` is at the bottom. On `return`, or when the function ends, the top frame is removed.\n\nThen the function below goes on exactly where it paused. It does not start again from the top.",
        },
      },
      {
        title: { id: "Contoh trace: siapa menunggu siapa", en: "Worked trace: who waits for whom" },
        body: {
          id: "`main` memanggil `outer` di baris 18. Stack berisi `main` dan `outer`. Baris 11 mencetak `A`.\n\nBaris 12 memanggil `inner`, jadi `inner` ditaruh di atas `outer`. `outer` menunggu. Baris 6 mencetak `B`, lalu baris 7 mengembalikan 5. Frame `inner` dibuang.\n\n`outer` melanjutkan baris 12 dan menyimpan 5 di `x`. Baris 13 mencetak `C`, lalu baris 14 mengembalikan 15. Terakhir, baris 18 mencetak 15. Outputnya `A`, `B`, `C`, `15`.",
          en: "`main` calls `outer` on line 18. The stack holds `main` and `outer`. Line 11 prints `A`.\n\nLine 12 calls `inner`, so `inner` goes on top of `outer`. `outer` waits. Line 6 prints `B`, then line 7 returns 5. The frame of `inner` is removed.\n\n`outer` goes on with line 12 and stores 5 in `x`. Line 13 prints `C`, then line 14 returns 15. Finally, line 18 prints 15. The output is `A`, `B`, `C`, `15`.",
        },
        code: `package main

import "fmt"

func inner() int {
	fmt.Println("B")
	return 5
}

func outer() int {
	fmt.Println("A")
	x := inner()
	fmt.Println("C")
	return x * 3
}

func main() {
	fmt.Println(outer())
}`,
      },
      {
        title: { id: "Output dan return berjalan di waktu berbeda", en: "Output and return happen at different times" },
        body: {
          id: "`fmt.Println` di dalam function mencetak seketika, saat baris itu berjalan. Nilai return baru bisa dicetak setelah function selesai dan kembali ke pemanggil.\n\nKarena itu, pada `fmt.Println(add(load(4), load(5)))`, pesan dari `load(4)` muncul dulu, lalu pesan `load(5)`, lalu `add` berjalan. Hasil akhirnya, 90, dicetak paling terakhir. Pemanggilan function di dalam argument berjalan dari kiri ke kanan.",
          en: "An `fmt.Println` inside a function prints right away, when that line runs. A return value can only be printed after the function has finished and gone back to the caller.\n\nSo in `fmt.Println(add(load(4), load(5)))`, the message of `load(4)` comes first, then the message of `load(5)`, and then `add` runs. The final result, 90, is printed last. Function calls inside arguments run from left to right.",
        },
        code: `package main

import "fmt"

func load(n int) int {
	fmt.Println("load", n)
	return n * 10
}

func add(a, b int) int {
	fmt.Println("add")
	return a + b
}

func main() {
	fmt.Println(add(load(4), load(5)))
}`,
      },
      {
        title: { id: "defer: jalankan saat keluar", en: "defer: run on the way out" },
        body: {
          id: "`defer` menunda sebuah pemanggilan sampai function di sekitarnya selesai. Biasanya dipakai untuk membereskan sesuatu, apa pun jalur keluarnya.\n\nJika ada beberapa `defer`, urutannya terbalik: yang ditunda terakhir berjalan paling dulu, seperti tumpukan piring tadi. Di program ini, baris 8 mencetak `working`. Lalu `work` selesai, sehingga `deferred 2` muncul sebelum `deferred 1`. Baru setelah itu `main` lanjut dan mencetak `back`.\n\nArgument dari pemanggilan yang ditunda dihitung saat baris `defer` berjalan, bukan nanti saat function selesai.",
          en: "`defer` postpones a call until the function around it ends. It is usually used to clean something up, whichever way the function is left.\n\nWith several `defer` lines, the order is reversed: the last one postponed runs first, like the pile of plates above. In this program, line 8 prints `working`. Then `work` ends, so `deferred 2` appears before `deferred 1`. Only after that does `main` go on and print `back`.\n\nThe arguments of a postponed call are computed when the `defer` line runs, not later when the function ends.",
        },
        code: `package main

import "fmt"

func work() {
	defer fmt.Println("deferred 1")
	defer fmt.Println("deferred 2")
	fmt.Println("working")
}

func main() {
	work()
	fmt.Println("back")
}`,
      },
      {
        title: { id: "Function sebagai nilai: closure", en: "Functions as values: closures" },
        body: {
          id: "Function juga sebuah nilai. Ia bisa disimpan di variabel atau dikembalikan. `func() int` di baris 5 adalah tipe hasil `counter`: function tanpa parameter yang mengembalikan `int`.\n\nFunction di baris 7 memakai `n` milik `counter`. Ia tetap memegang variabel itu walaupun `counter` sudah selesai. Ini disebut closure. Setiap pemanggilan `counter` membuat `n` baru, jadi `a` dan `b` menghitung sendiri-sendiri. Outputnya `1`, `2`, lalu `1`.\n\nVariabel loop yang dibuat dengan `:=` juga baru di setiap putaran. Jadi closure yang dibuat di dalam loop memegang nilai dari putarannya sendiri.",
          en: "A function is a value too. You can store it in a variable or return it. `func() int` on line 5 is the result type of `counter`: a function without parameters that returns an `int`.\n\nThe function on line 7 uses the `n` of `counter`. It keeps hold of that variable even after `counter` has ended. This is called a closure. Every call of `counter` creates a new `n`, so `a` and `b` count separately. The output is `1`, `2` and then `1`.\n\nA loop variable created with `:=` is new on every turn as well. So a closure made inside a loop holds the value of its own turn.",
        },
        code: `package main

import "fmt"

func counter() func() int {
	n := 0
	return func() int {
		n++
		return n
	}
}

func main() {
	a := counter()
	b := counter()
	fmt.Println(a())
	fmt.Println(a())
	fmt.Println(b())
}`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: membaca panggilan bersarang dari luar ke dalam. Kedua: mengira function pemanggil selesai dulu sebelum function yang dipanggil berjalan. Ketiga: menaruh output nilai return di posisi yang salah.\n\nSaat menelusuri program, gambar stack di kertas. Tulis nama function saat dipanggil, dan coret saat ia kembali. Di samping setiap nama, catat parameternya, baris tempat ia menunggu, dan pemanggilan yang ditunda dengan `defer`.\n\nIngat tiga hal: yang paling dalam berjalan dulu, yang terakhir dipanggil selesai duluan, dan output muncul sesuai urutan baris yang benar-benar dijalankan.",
          en: "First mistake: reading nested calls from the outside in. Second: thinking the caller finishes before the called function runs. Third: putting the printed return value at the wrong place in the output.\n\nWhen you trace a program, draw the stack on paper. Write the name of a function when it is called, and cross it out when it returns. Next to each name, note its parameters, the line where it waits, and the calls postponed with `defer`.\n\nRemember three things: the innermost call runs first, the last call made finishes first, and output appears in the order in which lines really run.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-function-3-inner-first",
      prompt: predict,
      explanation: {
        id: "Argument harus dihitung dulu, jadi quarter(40) berjalan sebelum plusSix. Hasilnya, 10, dikirim ke plusSix, yang mengembalikan 16. Kesalahan umum adalah membaca dari luar ke dalam dan mencetak plusSix lebih dulu.",
        en: "The argument has to be computed first, so quarter(40) runs before plusSix. Its result, 10, goes into plusSix, which returns 16. The common mistake is to read from the outside in and print plusSix first.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func quarter(n int) int {
	fmt.Println("quarter", n)
	return n / 4
}

func plusSix(n int) int {
	fmt.Println("plusSix", n)
	return n + 6
}

func main() {
	fmt.Println(plusSix(quarter(40)))
}`,
      },
    },
    {
      ...base,
      id: "go-function-3-stack-top",
      prompt: {
        id: "Saat baris 6 dijalankan, function mana yang ditulis di program ini yang masih ada di call stack? Urutkan dari paling bawah ke paling atas.",
        en: "When line 6 runs, which functions written in this program are still on the call stack? Order them from bottom to top.",
      },
      code: `package main

import "fmt"

func store() {
	fmt.Println("stored")
}

func submit() {
	store()
}

func main() {
	submit()
}`,
      choices: [
        {
          prompt: { id: "Isi stack, bawah ke atas", en: "Stack contents, bottom to top" },
          options: [
            { id: "store, submit, main", en: "store, submit, main" },
            { id: "main, submit, store", en: "main, submit, store" },
            { id: "submit, store", en: "submit, store" },
            { id: "Hanya store", en: "Only store" },
          ],
        },
      ],
      explanation: {
        id: "main memanggil submit, lalu submit memanggil store. Belum ada yang selesai, jadi ketiganya masih di stack. store ada di paling atas karena dipanggil terakhir, dan akan selesai paling dulu. Urutan function di dalam file tidak berpengaruh.",
        en: "main calls submit, then submit calls store. None of them has finished yet, so all three are still on the stack. store is on top because it was called last, and it will finish first. The order of the functions in the file does not matter.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-function-3-trace-chain",
      prompt: fill,
      explanation: {
        id: "order memanggil price dua kali. Setiap price selesai dan mengembalikan nilainya sebelum order lanjut. Jadi first adalah 3 x 6 = 18, second adalah 4 x 3 = 12, dan total di main adalah 30. Pada panggilan kedua, each bernilai 3 karena argumentnya a.",
        en: "order calls price twice. Each price finishes and returns its value before order goes on. So first is 3 x 6 = 18, second is 4 x 3 = 12, and total in main is 30. In the second call, each is 3 because the argument is a.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func price(count, each int) int {
	result := count * each
	return result
}

func order(a, b int) int {
	first := price(a, 6)
	second := price(b, a)
	return first + second
}

func main() {
	total := order(3, 4)
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["count", "each", "result"] },
          { line: 6, visit: 2, variables: ["count", "each", "result"] },
          { line: 13, visit: 1, variables: ["first", "second"] },
          { line: 18, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-function-3-defer-around-call",
      prompt: predict,
      explanation: {
        id: "main berhenti sementara di baris yang memanggil cook. defer menunda \"cleaned\" sampai cook selesai, jadi \"cooking\" muncul lebih dulu. \"cleaned\" tetap muncul sebelum main lanjut, karena pemanggilan yang ditunda berjalan sebelum cook benar-benar kembali.",
        en: "main pauses on the line that calls cook. defer postpones \"cleaned\" until cook ends, so \"cooking\" appears first. \"cleaned\" still appears before main goes on, because a postponed call runs before cook has really returned.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func cook() int {
	defer fmt.Println("cleaned")
	fmt.Println("cooking")
	return 25
}

func main() {
	fmt.Println("start")
	minutes := cook()
	fmt.Println("minutes", minutes)
}`,
      },
    },
    {
      ...base,
      id: "go-function-3-two-arguments",
      prompt: predict,
      explanation: {
        id: "Pemanggilan di dalam argument berjalan dari kiri ke kanan: get(3) dulu, lalu get(4), lalu twice untuk hasil get(4). Baru setelah semua argument siap, diff berjalan. Hasilnya 3 - 8 = -5, bukan 5.",
        en: "The calls inside the arguments run from left to right: get(3) first, then get(4), then twice for the result of get(4). Only when all arguments are ready does diff run. The result is 3 - 8 = -5, not 5.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func get(n int) int {
	fmt.Println("get", n)
	return n
}

func twice(n int) int {
	fmt.Println("twice", n)
	return n * 2
}

func diff(a, b int) int {
	fmt.Println("diff")
	return a - b
}

func main() {
	fmt.Println(diff(get(3), twice(get(4))))
}`,
      },
    },
    {
      ...base,
      id: "go-function-3-sum-four-squares",
      prompt: {
        id: "byFour dan square sudah tersedia. Lengkapi sumFourSquares(n) yang mengembalikan jumlah kuadrat semua kelipatan 4 dari 1 sampai n, dengan n bilangan bulat dari 0 sampai 1000. Jika tidak ada kelipatan 4, kembalikan 0. Panggil kedua function tersebut.",
        en: "byFour and square are given. Complete sumFourSquares(n), which returns the sum of the squares of all multiples of 4 from 1 to n, where n is a whole number from 0 to 1000. If there is no multiple of 4, return 0. Call both functions.",
      },
      starter: `func byFour(n int) bool {
	return n%4 == 0
}

func square(n int) int {
	return n * n
}

func sumFourSquares(n int) int {
	return 0
}`,
      solution: `func byFour(n int) bool {
	return n%4 == 0
}

func square(n int) int {
	return n * n
}

func sumFourSquares(n int) int {
	total := 0
	for i := 1; i <= n; i++ {
		if byFour(i) {
			total += square(i)
		}
	}
	return total
}`,
      explanation: {
        id: "Loop memeriksa setiap angka dengan byFour, lalu menambahkan hasil square ke total. Nilai return function kecil langsung bisa dipakai di kondisi dan penjumlahan. Jangan lupa memakai <= agar n ikut dihitung.",
        en: "The loop checks each number with byFour, then adds the result of square to total. The return value of a small function can be used directly in a condition or a sum. Remember to use <= so that n is included.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumFourSquares(8)", expected: "80" },
          { call: "sumFourSquares(11)", expected: "80" },
          { call: "sumFourSquares(0)", expected: "0", hidden: true },
          { call: "sumFourSquares(3)", expected: "0", hidden: true },
          { call: "sumFourSquares(12)", expected: "224", hidden: true },
        ],
      },
    },
  ],
};

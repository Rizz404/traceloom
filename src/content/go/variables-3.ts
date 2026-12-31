import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "variables-3" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Jika ada nama yang sama, isi variabel yang dipakai oleh baris itu.",
  en: "Fill in the variables right after the given line has run. If a name exists twice, give the variable that line uses.",
};

export const variables3: LevelContent = {
  lesson: {
    level: "variables-3",
    sections: [
      {
        title: { id: "Scope: ruangan di dalam rumah", en: "Scope: rooms inside a house" },
        body: {
          id: "Bayangkan sebuah rumah dengan kamar, dan di dalam kamar ada lemari. Dari dalam lemari kamu bisa memakai barang di kamar atau di ruang rumah. Sebaliknya, orang di ruang rumah tidak bisa melihat isi lemari yang tertutup.\n\nDi Go, setiap pasangan `{` dan `}` yang berisi perintah membuat ruangan baru yang disebut block. Isi function dan isi `if` juga block. Variabel hidup dari baris deklarasinya sampai akhir block tempat ia dibuat, termasuk di block yang ada di dalamnya.\n\nPada program di bawah, baris 10 berada dua level di dalam, tetapi tetap bisa membaca `house` dan `room`. Baris 13 sudah di luar block tempat `room` dibuat. Kalau baris 13 memakai `room`, compiler menolak kodenya dan program tidak berjalan sama sekali.",
          en: "Picture a house with a bedroom, and a wardrobe inside the bedroom. From inside the wardrobe you can use things in the bedroom or in the rest of the house. Someone in the house cannot see inside a closed wardrobe.\n\nIn Go, each pair of `{` and `}` that holds statements creates a new room called a block. The body of a function and the body of an `if` are blocks too. A variable lives from its declaration to the end of the block where it was created, including the blocks inside it.\n\nIn the program below, line 10 is two levels deep but can still read `house` and `room`. Line 13 is outside the block where `room` was created. If line 13 used `room`, the compiler would reject the code and the program would not run at all.",
        },
        code: `package main

import "fmt"

func main() {
	house := "lamp"
	{
		room := "bed"
		{
			fmt.Println(house, room)
		}
	}
	fmt.Println(house)
}`,
      },
      {
        title: { id: "Shadowing atau assignment?", en: "Shadowing or assignment?" },
        body: {
          id: "Block di dalam boleh membuat variabel dengan nama yang sudah dipakai di luar. Variabel luar lalu tertutup sampai block itu selesai. Ini disebut shadowing.\n\nLihat tandanya. `:=` di block baru membuat kotak baru. `=` mengubah kotak yang sudah ada, yaitu kotak terdekat yang ditemukan saat mencari ke luar.\n\nJejaki program di bawah. Baris 6 dan 7 membuat `hp` 70 dan `mp` 25. Baris 9 membuat `hp` baru berisi 1. Baris 10 mengubah `mp` luar menjadi 0. Baris 11 mencetak `1 0`. Setelah block selesai, `hp` yang baru hilang dan baris 13 mencetak `70 0`.\n\nPerhatikan bahwa perubahan pada `mp` tidak dibatalkan. Akhir block hanya membuang kotak yang dibuat di dalamnya.",
          en: "An inner block may create a variable with a name that is already used outside. The outer variable is then hidden until that block ends. This is called shadowing.\n\nLook at the sign. `:=` in a new block creates a new box. `=` changes a box that already exists, namely the nearest one found while looking outward.\n\nTrace the program below. Lines 6 and 7 create `hp` 70 and `mp` 25. Line 9 creates a new `hp` with 1. Line 10 changes the outer `mp` to 0. Line 11 prints `1 0`. When the block ends, the new `hp` disappears and line 13 prints `70 0`.\n\nNotice that the change to `mp` is not undone. The end of a block only throws away the boxes created inside it.",
        },
        code: `package main

import "fmt"

func main() {
	hp := 70
	mp := 25
	{
		hp := 1
		mp = 0
		fmt.Println(hp, mp)
	}
	fmt.Println(hp, mp)
}`,
      },
      {
        title: { id: "Shadowing yang tidak disengaja", en: "Shadowing by accident" },
        body: {
          id: "Di block yang sama, `total, extra := 20, 3` boleh memakai ulang `total` kalau `extra` masih baru. Di block yang lebih dalam aturannya berbeda: kedua nama menjadi variabel baru. Ini salah satu bug yang paling sering terjadi di Go.\n\n`if` menjalankan blocknya hanya kalau kondisinya benar. Pada program di bawah, baris 8 terlihat seperti mengubah `total`, padahal membuat `total` baru yang hanya hidup di dalam `if`. Baris 10 mencetak 23. Baris 12 memakai `total` luar, yang masih 10.\n\nCompiler tidak mengeluh, karena kedua variabel dipakai. Kalau kamu ingin mengubah `total` luar, deklarasikan `extra` lebih dulu dengan `var extra int`, lalu tulis `total, extra = 20, 3` dengan `=`.",
          en: "In the same block, `total, extra := 20, 3` may reuse `total` when `extra` is new. In a deeper block the rule is different: both names become new variables. This is one of the most common bugs in Go.\n\nAn `if` runs its block only when its condition is true. In the program below, line 8 looks as if it changes `total`, but it creates a new `total` that lives only inside the `if`. Line 10 prints 23. Line 12 uses the outer `total`, which is still 10.\n\nThe compiler does not complain, because both variables are used. If you want to change the outer `total`, declare `extra` first with `var extra int`, and then write `total, extra = 20, 3` with `=`.",
        },
        code: `package main

import "fmt"

func main() {
	total := 10
	if total > 5 {
		total, extra := 20, 3
		total = total + extra
		fmt.Println(total)
	}
	fmt.Println(total)
}`,
      },
      {
        title: { id: "Variabel di luar function", en: "Variables outside functions" },
        body: {
          id: "Function adalah kumpulan baris yang punya nama, dan berjalan saat dipanggil. Variabel juga bisa dibuat di luar semua function, dengan `var`. Tanda `:=` tidak boleh dipakai di sana. Variabel seperti ini disebut variabel package, dan semua function bisa membaca dan mengubahnya.\n\nVariabel di dalam function baru ada mulai dari baris deklarasinya. Sebelum baris itu, nama yang sama masih merujuk ke variabel package.\n\nJejaki program di bawah. Baris 14 memanggil `play`. Baris 8 mencetak 1, yaitu `level` milik package. Baris 9 membuat `level` baru, sehingga baris 10 mencetak 2. Setelah `play` selesai, baris 15 memakai `level` milik package lagi dan mencetak 1. Satu nama untuk dua variabel seperti ini membingungkan, jadi beri nama yang berbeda di kodemu sendiri.",
          en: "A function is a group of lines with a name, and it runs when it is called. Variables can also be created outside every function, with `var`. The `:=` sign is not allowed there. Such a variable is called a package variable, and every function can read and change it.\n\nA variable inside a function exists only from its declaration onward. Before that line, the same name still means the package variable.\n\nTrace the program below. Line 14 calls `play`. Line 8 prints 1, the `level` of the package. Line 9 creates a new `level`, so line 10 prints 2. After `play` ends, line 15 uses the `level` of the package again and prints 1. One name for two variables like this is confusing, so use different names in your own code.",
        },
        code: `package main

import "fmt"

var level = 1

func play() {
	fmt.Println(level)
	level := 2
	fmt.Println(level)
}

func main() {
	play()
	fmt.Println(level)
}`,
      },
      {
        title: { id: "const dan iota", en: "const and iota" },
        body: {
          id: "`const` membuat nama untuk nilai yang tidak bisa diganti. Nilainya harus sudah diketahui sebelum program berjalan, misalnya angka atau teks yang ditulis langsung. Kalau ada baris yang mencoba mengisinya lagi, compiler menolak kodenya. Program tidak sempat berjalan, jadi baris sebelumnya pun tidak mencetak apa-apa.\n\nNama konstanta di Go ditulis seperti nama variabel, misalnya `maxPlayers`. Tidak ada kebiasaan memakai huruf besar semua.\n\nUntuk sederet konstanta, ada `iota`. Di dalam satu kelompok `const ( ... )`, `iota` bernilai 0 di baris pertama dan bertambah 1 di setiap konstanta berikutnya. Baris tanpa nilai mengulang ekspresi di atasnya. Karena itu `small` adalah 0, `medium` 1, dan `large` 2.\n\nBaris 14 mencetak 4, dan baris 15 mencetak `0 1 2`.",
          en: "`const` creates a name for a value that cannot be replaced. The value must be known before the program runs, for example a number or text written directly. If a line tries to assign it again, the compiler rejects the code. The program never gets to run, so even the lines before it print nothing.\n\nThe names of constants in Go are written like the names of variables, for example `maxPlayers`. There is no habit of writing them all in uppercase.\n\nFor a series of constants there is `iota`. Inside one `const ( ... )` group, `iota` is 0 on the first line and goes up by 1 for each following constant. A line without a value repeats the expression above it. That is why `small` is 0, `medium` is 1 and `large` is 2.\n\nLine 14 prints 4, and line 15 prints `0 1 2`.",
        },
        code: `package main

import "fmt"

const maxPlayers = 6

const (
	small = iota
	medium
	large
)

func main() {
	fmt.Println(maxPlayers - 2)
	fmt.Println(small, medium, large)
}`,
      },
      {
        title: { id: "Cara menelusuri tanpa bingung", en: "How to trace without getting lost" },
        body: {
          id: "Gambar satu kotak untuk setiap deklarasi, bukan untuk setiap nama. Dua `x :=` di dua block berarti dua kotak.\n\nSaat sebuah baris memakai nama, cari dari block sekarang, lalu ke luar level demi level. Hanya deklarasi di atas baris itu yang dihitung. Terakhir, cari di variabel package.\n\nSaat block selesai, coret hanya kotak miliknya. Semua perubahan pada kotak luar tetap berlaku.",
          en: "Draw one box for each declaration, not for each name. Two `x :=` in two blocks mean two boxes.\n\nWhen a line uses a name, search from the current block outward, level by level. Only declarations above that line count. Last, look at the package variables.\n\nWhen a block ends, cross out only its own boxes. Every change to an outer box stays.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-variables-3-shadow-or-assign",
      prompt: predict,
      explanation: {
        id: "Block pertama memakai :=, jadi itu kotak baru dan x luar tetap 5. Block kedua memakai =, sehingga x = 2 mengubah x luar. Perubahan itu tidak dibatalkan saat block selesai.",
        en: "The first block uses :=, so it is a new box and the outer x stays 5. The second block uses =, so x = 2 changes the outer x. That change is not undone when the block ends.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	x := 5
	{
		x := 8
		x = x + 10
		fmt.Println(x)
	}
	fmt.Println(x)
	{
		x = 2
	}
	fmt.Println(x)
}`,
      },
    },
    {
      ...base,
      id: "go-variables-3-lookup",
      prompt: fill,
      explanation: {
        id: "Di dalam add, step := 6 membuat variabel baru, sedangkan total tidak dideklarasikan di sana sehingga merujuk ke variabel package. Jadi total menjadi 8 + 6 = 14. Di main, step yang terlihat adalah milik package, yaitu 3, sehingga total menjadi 17.",
        en: "Inside add, step := 6 creates a new variable, while total is not declared there and means the package variable. So total becomes 8 + 6 = 14. In main, the visible step is the one of the package, which is 3, so total becomes 17.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

var total = 8
var step = 3

func add() {
	step := 6
	total = total + step
}

func main() {
	add()
	total = total + step
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["total", "step"] },
          { line: 15, visit: 1, variables: ["total", "step"] },
        ],
      },
    },
    {
      ...base,
      id: "go-variables-3-const",
      prompt: {
        id: "Program ini mencetak 5, lalu 6. Apa yang terjadi kalau baris 9 diganti menjadi `limit = limit + 1`?",
        en: "This program prints 5, then 6. What happens if you change line 9 to `limit = limit + 1`?",
      },
      code: `package main

import "fmt"

func main() {
	const limit = 5
	used := limit
	fmt.Println(used)
	used = used + 1
	fmt.Println(used)
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 5, lalu 5", en: "Prints 5, then 5" },
            { id: "Mencetak 5, lalu 6", en: "Prints 5, then 6" },
            { id: "Mencetak 5, lalu berhenti dengan error", en: "Prints 5, then stops with an error" },
            { id: "Tidak bisa di-compile, jadi tidak mencetak apa pun", en: "Does not compile, so nothing is printed" },
          ],
        },
      ],
      explanation: {
        id: "Konstanta tidak bisa diisi lagi. Compiler memeriksa seluruh kode sebelum program berjalan dan menolak limit = limit + 1. Karena itu fmt.Println yang pertama pun tidak pernah berjalan. Assignment itu juga tidak diam-diam diabaikan. Baris 9 yang asli boleh, karena used adalah variabel.",
        en: "A constant cannot be assigned again. The compiler checks all the code before the program runs and rejects limit = limit + 1. That is why even the first fmt.Println never runs. The assignment is not silently ignored either. The original line 9 is allowed, because used is a variable.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-variables-3-iota-and-if",
      prompt: predict,
      explanation: {
        id: "iota mulai dari 0, jadi low adalah 1, mid 2, dan high 3. level luar berisi 2, sehingga if berjalan. := di baris 14 membuat level baru berisi 3 di dalam block, lalu 3 + 4 = 7 dicetak. Setelah if selesai, level luar masih 2. Kesalahan umum adalah mengira level luar ikut menjadi 7.",
        en: "iota starts at 0, so low is 1, mid is 2 and high is 3. The outer level holds 2, so the if runs. The := on line 14 creates a new level with 3 inside the block, and then 3 + 4 = 7 is printed. After the if, the outer level is still 2. A common mistake is to think that the outer level becomes 7 too.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

const (
	low = iota + 1
	mid
	high
)

func main() {
	level := mid
	if level > low {
		level, bonus := high, 4
		level = level + bonus
		fmt.Println(level)
	}
	fmt.Println(level, high)
}`,
      },
    },
    {
      ...base,
      id: "go-variables-3-before-declaration",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `package main

import "fmt"

var n = 6

func show() {
	fmt.Println(n)
	n := 9
	fmt.Println(n)
}

func main() {
	show()
	fmt.Println(n)
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 6, 9, lalu 9", en: "Prints 6, 9, then 9" },
            { id: "Mencetak 6, 9, lalu 6", en: "Prints 6, 9, then 6" },
            { id: "Mencetak 9, 9, lalu 6", en: "Prints 9, 9, then 6" },
            { id: "Tidak bisa di-compile, jadi tidak mencetak apa pun", en: "Does not compile, so nothing is printed" },
          ],
        },
      ],
      explanation: {
        id: "n di dalam show baru berlaku mulai baris 9. Di baris 8 nama n masih merujuk ke variabel package, jadi 6 dicetak. Baris 10 memakai n yang baru, yaitu 9. n := 9 tidak mengubah variabel package, sehingga main mencetak 6. Variabel di dalam function boleh menutupi variabel package, jadi kodenya bisa di-compile.",
        en: "The n inside show counts only from line 9 onward. On line 8 the name n still means the package variable, so 6 is printed. Line 10 uses the new n, which is 9. n := 9 does not change the package variable, so main prints 6. A variable inside a function may hide a package variable, so the code compiles.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-variables-3-boxes",
      prompt: fill,
      explanation: {
        id: "y tidak dideklarasikan ulang di dalam block, jadi semua perubahannya mengenai y luar. x di dalam block adalah kotak baru berisi 3, lalu 3 + 10 = 13. Setelah block, x kembali merujuk ke kotak luar yang masih 4 dan menjadi 5, sedangkan y tetap 13.",
        en: "y is not declared again inside the block, so every change hits the outer y. The x inside the block is a new box holding 3, then 3 + 10 = 13. After the block, x means the outer box, which still holds 4 and becomes 5, while y stays 13.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	x := 4
	y := 5
	{
		y = y * 2
		x := 3
		x = x + y
		y = x
	}
	x = x + 1
	fmt.Println(x, y)
}`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["y"] },
          { line: 11, visit: 1, variables: ["x", "y"] },
          { line: 14, visit: 1, variables: ["x", "y"] },
        ],
      },
    },
    {
      ...base,
      id: "go-variables-3-fresh-local",
      prompt: predict,
      ...varying(
        [8],
        (int) => [int(2, 30)],
        ([a]) => ({
          explanation: {
            id: `count adalah variabel di dalam add, jadi setiap panggilan mulai lagi dari ${a} dan menjadi ${a + 1}. total adalah variabel package, jadi nilainya bertahan: ${a + 1} setelah panggilan pertama, lalu ${2 * a + 2}. Kesalahan umum adalah mengira count melanjutkan dari panggilan sebelumnya.`,
            en: `count is a variable inside add, so each call starts again from ${a} and it becomes ${a + 1}. total is a package variable, so its value survives: ${a + 1} after the first call, then ${2 * a + 2}. The common mistake is to think that count continues from the call before.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

var total = 0

func add() {
	count := ${a}
	count = count + 1
	total = total + count
	fmt.Println(count, total)
}

func main() {
	add()
	add()
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-variables-3-read-at-call",
      prompt: predict,
      ...varying(
        [4, 3, 2],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, up, more]) => {
          const b = a + up;
          const c = b + more;
          return {
            explanation: {
              id: `Isi function baru berjalan saat dipanggil, dan rate dibaca pada saat itu. Panggilan pertama melihat ${b}, jadi mencetak ${b * 2}. Panggilan kedua melihat ${c}, jadi ${c * 2}. Nilai awal ${a} sudah ditimpa sebelum show pernah dipanggil.`,
              en: `The body of a function runs only when it is called, and rate is read at that moment. The first call sees ${b}, so it prints ${b * 2}. The second call sees ${c}, so ${c * 2}. The first value ${a} is overwritten before show is ever called.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

var rate = ${a}

func show() {
	fmt.Println(rate * 2)
}

func main() {
	rate = ${b}
	show()
	rate = ${c}
	show()
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-variables-3-caller-locals",
      prompt: predict,
      ...varying(
        [7, 16],
        (int) => [int(1, 9), int(10, 19)],
        ([a, b]) => ({
          explanation: {
            id: `n di outer milik outer saja. inner tidak punya n sendiri, jadi ia memakai variabel package, bukan variabel milik function yang memanggilnya, dan mencetak ${a}. Setelah itu outer mencetak n miliknya, ${b}.`,
            en: `The n in outer belongs to outer only. inner has no n of its own, so it uses the package variable, not a variable of the function that called it, and prints ${a}. After that outer prints its own n, ${b}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

var n = ${a}

func inner() {
	fmt.Println(n)
}

func outer() {
	n := ${b}
	inner()
	fmt.Println(n)
}

func main() {
	outer()
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-variables-3-function-swap",
      prompt: fill,
      ...varying(
        [6, 2],
        (int) => [int(1, 9), int(1, 9)],
        ([a, gap]) => {
          const b = a + gap;
          return {
            explanation: {
              id: `temp hanya ada di dalam swap, sedangkan a dan b adalah variabel package. Pertukarannya tetap berlaku setelah swap selesai: a = ${b} dan b = ${a}. Lalu a menjadi ${b + 1}.`,
              en: `temp exists only inside swap, while a and b are package variables. The swap stays after swap ends: a = ${b} and b = ${a}. Then a becomes ${b + 1}.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

var a = ${a}
var b = ${b}

func swap() {
	temp := a
	a = b
	b = temp
}

func main() {
	swap()
	a = a + 1
	fmt.Println(a, b)
}`,
              checkpoints: [
                { line: 11, visit: 1, variables: ["temp", "a", "b"] },
                { line: 16, visit: 1, variables: ["a", "b"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-variables-3-two-calls",
      prompt: fill,
      ...varying(
        [5],
        (int) => [int(2, 30)],
        ([r]) => ({
          explanation: {
            id: `Panggilan pertama: amount = 0 + ${r} = ${r}, lalu total menjadi ${2 * r}. Panggilan kedua membuat amount baru dari total yang sekarang: ${2 * r} + ${r} = ${3 * r}, lalu total menjadi ${6 * r}. total bertahan antar panggilan, amount tidak.`,
            en: `First call: amount = 0 + ${r} = ${r}, then total becomes ${2 * r}. The second call creates a new amount from the current total: ${2 * r} + ${r} = ${3 * r}, then total becomes ${6 * r}. total survives between calls, amount does not.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

const rate = ${r}

var total = 0

func add() {
	amount := total + rate
	total = amount * 2
}

func main() {
	add()
	add()
	fmt.Println(total)
}`,
            checkpoints: [
              { line: 10, visit: 1, variables: ["amount", "total"] },
              { line: 10, visit: 2, variables: ["amount", "total"] },
              { line: 11, visit: 2, variables: ["total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-variables-3-allowed-lines",
      prompt: {
        id: "Satu baris akan ditaruh di tempat komentar. Baris mana yang membuat compiler menolak program ini?",
        en: "One line will be put where the comment is. Which line makes the compiler reject this program?",
      },
      code: `package main

import "fmt"

const maxSize = 5

func main() {
	// baris baru / new line
	fmt.Println(maxSize)
}`,
      choices: [
        {
          prompt: { id: "Baris yang ditolak", en: "Rejected line" },
          options: [
            { id: "maxSize := 9", en: "maxSize := 9" },
            { id: "var maxSize int = 9", en: "var maxSize int = 9" },
            { id: "maxSize = 9", en: "maxSize = 9" },
            { id: "fmt.Println(maxSize + 1)", en: "fmt.Println(maxSize + 1)" },
          ],
        },
      ],
      explanation: {
        id: "maxSize = 9 mencoba mengisi ulang konstanta, jadi ditolak. maxSize := 9 dan var maxSize int = 9 membuat variabel baru yang menutupi konstanta, dan variabel itu dipakai oleh Println di bawahnya. Println(maxSize + 1) hanya membaca.",
        en: "maxSize = 9 tries to assign the constant again, so it is rejected. maxSize := 9 and var maxSize int = 9 create a new variable that hides the constant, and the Println below uses it. Println(maxSize + 1) only reads.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-variables-3-after-the-block",
      prompt: {
        id: "Program ini mencetak 5. Apa yang terjadi kalau `fmt.Println(bonus)` ditambahkan setelah baris 9?",
        en: "This program prints 5. What happens if you add `fmt.Println(bonus)` after line 9?",
      },
      code: `package main

import "fmt"

func main() {
	{
		bonus := 5
		fmt.Println(bonus)
	}
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 5, lalu 5", en: "Prints 5, then 5" },
            { id: "Mencetak 5, lalu 0", en: "Prints 5, then 0" },
            { id: "Mencetak 5, lalu berhenti dengan error", en: "Prints 5, then stops with an error" },
            { id: "Tidak bisa di-compile, jadi tidak mencetak apa pun", en: "Does not compile, so nothing is printed" },
          ],
        },
      ],
      explanation: {
        id: "bonus hanya ada di dalam block. Di baris tambahan itu tidak ada variabel bernama bonus, dan compiler menemukannya sebelum program berjalan. Karena itu fmt.Println di baris 8 pun tidak pernah berjalan.",
        en: "bonus exists only inside the block. On the added line there is no variable called bonus, and the compiler finds this before the program runs. That is why even the fmt.Println on line 8 never runs.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-variables-3-spend",
      prompt: {
        id: "spend(cost) harus mengurangi variabel package balance. balanceAfter memanggil spend dua kali, lalu mengembalikan balance. Sekarang balance tidak pernah berubah. Perbaiki spend. balance boleh menjadi negatif, dan cost bisa 0.",
        en: "spend(cost) must lower the package variable balance. balanceAfter calls spend twice and then returns balance. Right now balance never changes. Fix spend. balance may become negative, and cost can be 0.",
      },
      starter: `var balance = 100

func spend(cost int) {
	balance := balance
	balance = balance - cost
}

func balanceAfter(first, second int) int {
	spend(first)
	spend(second)
	return balance
}`,
      solution: `var balance = 100

func spend(cost int) {
	balance = balance - cost
}

func balanceAfter(first, second int) int {
	spend(first)
	spend(second)
	return balance
}`,
      explanation: {
        id: "balance := balance membuat variabel baru di dalam spend, berisi salinan nilai package. Pengurangan hanya mengenai salinan itu, yang hilang saat function selesai. Hapus baris := supaya = mengubah variabel package.",
        en: "balance := balance creates a new variable inside spend, holding a copy of the package value. The subtraction only hits that copy, which is gone when the function ends. Remove the := line so that = changes the package variable.",
      },
      task: {
        type: "code",
        tests: [
          { call: "balanceAfter(10, 20)", expected: "70" },
          { call: "balanceAfter(5, 5)", expected: "90" },
          { call: "balanceAfter(0, 0)", expected: "100", hidden: true },
          { call: "balanceAfter(60, 50)", expected: "-10", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-variables-3-preview",
      prompt: {
        id: "preview(extra) harus mengembalikan total + extra tanpa mengubah variabel package total. extra bisa 0 atau negatif. Kode ini ikut mengubah total. Perbaiki. Test seperti preview(5)*1000 + total memeriksa hasil dan total sekaligus.",
        en: "preview(extra) must return total + extra without changing the package variable total. extra can be 0 or negative. This code changes total as well. Fix it. A test such as preview(5)*1000 + total checks the result and total at once.",
      },
      starter: `var total = 10

func preview(extra int) int {
	total = total + extra
	return total
}`,
      solution: `var total = 10

func preview(extra int) int {
	next := total + extra
	return next
}`,
      explanation: {
        id: "total = ... mengubah variabel package, dan perubahan itu tetap ada setelah function selesai. Simpan hasilnya di variabel baru dengan :=, atau langsung return total + extra.",
        en: "total = ... changes the package variable, and that change stays after the function ends. Store the result in a new variable with :=, or return total + extra directly.",
      },
      task: {
        type: "code",
        tests: [
          { call: "preview(5)*1000 + total", expected: "15010" },
          { call: "preview(3) + preview(4)", expected: "27" },
          { call: "preview(0)", expected: "10", hidden: true },
          { call: "preview(-10)*1000 + total", expected: "10", hidden: true },
          { call: "preview(90)*1000 + total", expected: "100010", hidden: true },
        ],
      },
    },
  ],
};

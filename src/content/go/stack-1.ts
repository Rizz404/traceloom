import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "stack-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const stack1: LevelContent = {
  lesson: {
    level: "stack-1",
    sections: [
      {
        title: { id: "Tumpukan piring", en: "A pile of plates" },
        body: {
          id: "Bayangkan tumpukan piring. Piring baru ditaruh di atas, dan kamu juga mengambil dari atas. Piring yang terakhir ditaruh diambil paling dulu.\n\nItulah stack, dengan aturan last in, first out atau LIFO. Stack adalah cara memakai data. Go tidak punya type stack bawaan, dan slice sudah cukup, asalkan kamu hanya menyentuh ujung belakangnya.",
          en: "Picture a pile of plates. A new plate goes on top, and you also take from the top. The plate placed last is taken first.\n\nThat is a stack, with the rule last in, first out, or LIFO. A stack is a way of using data. Go has no built-in stack type, and a slice is enough, as long as you only touch its back end.",
        },
      },
      {
        title: { id: "Push, pop, dan peek", en: "Push, pop and peek" },
        body: {
          id: "Push adalah `stack = append(stack, x)`. Peek melihat elemen teratas tanpa melepasnya: `stack[len(stack)-1]`. Pop berarti mengambil elemen teratas, lalu memotongnya: `stack = stack[:len(stack)-1]`.\n\nPada stack kosong, membaca elemen teratas menimbulkan panic, karena index -1 tidak ada. Periksa dulu dengan `len(stack) == 0`. Saat slice dicetak, elemen teratas ada paling kanan.\n\nDi program ini, baris 9 mencetak `[10 20]`. Baris 10 mencetak `20` tanpa mengubah apa pun. Baris 11 memotong 20, baris 12 mencetak `10`, dan baris 14 mencetak `0`. Semua operasi ini bekerja di ujung saja, jadi rata-rata O(1).",
          en: "Push is `stack = append(stack, x)`. Peek looks at the top without removing it: `stack[len(stack)-1]`. Pop means taking the top element and then cutting it off: `stack = stack[:len(stack)-1]`.\n\nOn an empty stack, reading the top raises a panic, because index -1 does not exist. Check first with `len(stack) == 0`. When the slice is printed, the top element is on the right.\n\nIn this program, line 9 prints `[10 20]`. Line 10 prints `20` and changes nothing. Line 11 cuts off 20, line 12 prints `10`, and line 14 prints `0`. All these operations work at the end only, so they are O(1) on average.",
        },
        code: `package main

import "fmt"

func main() {
	stack := []int{}
	stack = append(stack, 10)
	stack = append(stack, 20)
	fmt.Println(stack)
	fmt.Println(stack[len(stack)-1])
	stack = stack[:len(stack)-1]
	fmt.Println(stack[len(stack)-1])
	stack = stack[:len(stack)-1]
	fmt.Println(len(stack))
}`,
      },
      {
        title: { id: "Kurung seimbang dan undo", en: "Balanced brackets and undo" },
        body: {
          id: "Pada teks `([])`, kurung yang dibuka terakhir harus ditutup lebih dulu. Jadi setiap kurung buka di-push. Saat bertemu penutup, pop dan cocokkan pasangannya. Di akhir, stack harus kosong.\n\nProgram ini hanya memakai kurung bulat. `(()` menyisakan satu kurung, jadi hasilnya `false`. Kalau penutup datang saat stack kosong, hasilnya juga `false`.\n\nUndo bekerja serupa: setiap aksi di-push, dan undo mem-pop aksi paling baru.\n\nMenghitung jumlah kurung buka dan tutup saja tidak cukup. Teks `)(` punya satu dari masing-masing, tetapi urutannya salah. Stack menangkap kesalahan ini karena penutup datang sebelum ada yang dibuka.",
          en: "In the text `([])`, the bracket opened last must be closed first. So every opening bracket is pushed. When you meet a closer, pop and compare the pair. At the end the stack must be empty.\n\nThis program only uses round brackets. `(()` leaves one bracket behind, so the result is `false`. A closer that arrives when the stack is empty also gives `false`.\n\nUndo works the same way: every action is pushed, and undo pops the newest one.\n\nOnly counting opening and closing brackets is not enough. The text `)(` has one of each, but the order is wrong. The stack catches this because the closer arrives before anything was opened.",
        },
        code: `package main

import "fmt"

func check(text string) bool {
	opened := []rune{}
	for _, ch := range text {
		if ch == '(' {
			opened = append(opened, ch)
		} else if len(opened) == 0 {
			return false
		} else {
			opened = opened[:len(opened)-1]
		}
	}
	return len(opened) == 0
}

func main() {
	fmt.Println(check("(())"))
	fmt.Println(check("(()"))
	fmt.Println(check(")("))
}`,
      },
      {
        title: { id: "Call stack", en: "The call stack" },
        body: {
          id: "Program juga memakai stack saat memanggil function. Setiap pemanggilan ditaruh di atas call stack, dan dilepas saat function selesai.\n\nJika `a` memanggil `b`, maka `b` ada di atas `a`. `a` baru lanjut setelah `b` selesai. Karena itu `end a` tercetak setelah `b`.",
          en: "Your program also uses a stack to call functions. Every call is put on top of the call stack and removed when the function ends.\n\nIf `a` calls `b`, then `b` sits on top of `a`. `a` continues only after `b` is done. That is why `end a` is printed after `b`.",
        },
        code: `package main

import "fmt"

func b() {
	fmt.Println("b")
}

func a() {
	fmt.Println("start a")
	b()
	fmt.Println("end a")
}

func main() {
	a()
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Pakai stack saat hal yang paling baru harus ditangani lebih dulu. Saat trace, tulis isi stack dari bawah ke atas setelah setiap operasi. Ingat: pop menghapus, peek tidak.\n\nKesalahan yang sering terjadi adalah mengambil dari ujung yang salah, misalnya `stack[0]` sehingga yang keluar elemen tertua, atau lupa memeriksa sisa isi stack di akhir.",
          en: "Use a stack when the newest item must be handled first. When you trace, write the stack from bottom to top after every operation. Remember: pop removes, peek does not.\n\nCommon mistakes are taking from the wrong end, for example `stack[0]` so that the oldest element comes out, and forgetting to check what is left in the stack at the end.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-stack-1-push-pop",
      prompt: {
        id: "`pop` mengembalikan dua nilai: elemen teratas dan slice sisanya. Tulis semua output program, satu baris per fmt.Println().",
        en: "`pop` returns two values: the top element and the remaining slice. Write everything the program prints, one line per fmt.Println().",
      },
      explanation: {
        id: "`pop` selalu mengambil elemen yang paling akhir masuk. Pop pertama memberi B. Setelah C masuk, pop berikutnya memberi C, lalu yang tersisa adalah A. Setelah A diambil, stack kosong.",
        en: "`pop` always takes the element that was added last. The first pop gives B. After C is pushed, the next pop gives C, and what is left is A. Once A is taken, the stack is empty.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func pop(stack []string) (string, []string) {
	last := len(stack) - 1
	return stack[last], stack[:last]
}

func main() {
	stack := []string{"A"}
	stack = append(stack, "B")
	top, stack := pop(stack)
	fmt.Println(top)
	stack = append(stack, "C")
	top, stack = pop(stack)
	fmt.Println(top)
	top, stack = pop(stack)
	fmt.Println(top)
	fmt.Println(len(stack))
}`,
      },
    },
    {
      ...base,
      id: "go-stack-1-peek",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	stack := []int{3, 9}
	stack = append(stack, 14)
	top := stack[len(stack)-1]
	taken := stack[len(stack)-1]
	stack = stack[:len(stack)-1]
	below := stack[len(stack)-1]
	fmt.Println(top+taken, below, len(stack))
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "23 3 1", en: "23 3 1" },
            { id: "28 9 2", en: "28 9 2" },
            { id: "28 14 3", en: "28 14 3" },
            { id: "17 3 2", en: "17 3 2" },
          ],
        },
      ],
      explanation: {
        id: "Membaca elemen teratas tidak menghapus apa pun, jadi `top` dan `taken` sama-sama 14 dan jumlahnya 28. Baru baris potongan yang membuang 14. Setelah itu elemen teratas adalah 9 dan `len` bernilai 2.",
        en: "Reading the top removes nothing, so `top` and `taken` are both 14 and add up to 28. Only the cutting line removes 14. After that the top is 9 and `len` is 2.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-stack-1-trace-undo",
      prompt: {
        id: "Di sini `\"<\"` berarti undo. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [a b c], elemen teratas di kanan.",
        en: "Here `\"<\"` means undo. Fill in the variables right after the given line has run. Write the slice like [a b c], with the top on the right.",
      },
      explanation: {
        id: "Setiap huruf di-push, sedangkan `\"<\"` membuang huruf paling atas. Dua undo berturut-turut membuang g lalu o, sehingga tersisa d. Terakhir i masuk di atas d.",
        en: "Every letter is pushed, and `\"<\"` drops the top letter. Two undos in a row drop g and then o, which leaves d. Finally i goes on top of d.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	history := []string{}
	for _, key := range []string{"d", "o", "g", "<", "<", "i"} {
		if key == "<" {
			history = history[:len(history)-1]
		} else {
			history = append(history, key)
		}
		fmt.Println(len(history))
	}
}`,
        checkpoints: [
          { line: 13, visit: 3, variables: ["history"] },
          { line: 13, visit: 5, variables: ["history"] },
          { line: 13, visit: 6, variables: ["history"] },
        ],
      },
    },
    {
      ...base,
      id: "go-stack-1-balanced",
      prompt: {
        id: "Lengkapi `isBalanced(text)`. `text` hanya berisi karakter `()[]{}`. Kembalikan `true` jika setiap kurung buka ditutup oleh pasangan yang sejenis dengan urutan yang benar, dan tidak ada kurung yang tersisa. String kosong dianggap seimbang.",
        en: "Complete `isBalanced(text)`. `text` contains only the characters `()[]{}`. Return `true` when every opening bracket is closed by the matching kind in the right order and no bracket is left over. An empty string is balanced.",
      },
      starter: `func isBalanced(text string) bool {
	return false
}`,
      solution: `func isBalanced(text string) bool {
	stack := []rune{}
	for _, ch := range text {
		switch ch {
		case '(':
			stack = append(stack, ')')
		case '[':
			stack = append(stack, ']')
		case '{':
			stack = append(stack, '}')
		default:
			if len(stack) == 0 || stack[len(stack)-1] != ch {
				return false
			}
			stack = stack[:len(stack)-1]
		}
	}
	return len(stack) == 0
}`,
      explanation: {
        id: "Kurung yang dibuka terakhir harus ditutup lebih dulu, persis urutan stack. Solusi ini menyimpan penutup yang diharapkan. Periksa tiga kegagalan: penutup saat stack kosong, penutup yang tidak cocok dengan elemen teratas, dan kurung buka yang tersisa di akhir.",
        en: "The bracket opened last must be closed first, which is exactly stack order. This solution stores the closer it expects. Check three failures: a closer on an empty stack, a closer that does not match the top, and an opener left over at the end.",
      },
      task: {
        type: "code",
        tests: [
          { call: `isBalanced("([]{})")`, expected: "true" },
          { call: `isBalanced("([)]")`, expected: "false" },
          { call: `isBalanced("")`, expected: "true", hidden: true },
          { call: `isBalanced("((")`, expected: "false", hidden: true },
          { call: `isBalanced(")(")`, expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-stack-1-call-stack",
      prompt: predict,
      explanation: {
        id: "Setiap pemanggilan `visit` menunggu di call stack sampai pemanggilan di dalamnya selesai. Pemanggilan terakhir selesai lebih dulu, sehingga baris out tercetak dengan urutan terbalik: 1, 2, 3.",
        en: "Each call of `visit` waits on the call stack until the call inside it is done. The last call finishes first, so the out lines appear in reverse order: 1, 2, 3.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func visit(n int) {
	if n == 0 {
		return
	}
	fmt.Println("in", n)
	visit(n - 1)
	fmt.Println("out", n)
}

func main() {
	visit(3)
}`,
      },
    },
    {
      ...base,
      id: "go-stack-1-remove-pairs",
      prompt: {
        id: "Lengkapi `removePairs(text)`: hapus dua karakter sama yang bersebelahan, dan ulangi sampai tidak ada pasangan seperti itu. Karakter yang menjadi bersebelahan setelah penghapusan juga dihitung. Kembalikan string sisanya. Contoh: `\"abbac\"` menjadi `\"c\"`.",
        en: "Complete `removePairs(text)`: remove two equal characters that are next to each other, and repeat until no such pair is left. Characters that become neighbors after a removal count too. Return the remaining string. Example: `\"abbac\"` becomes `\"c\"`.",
      },
      starter: `func removePairs(text string) string {
	return text
}`,
      solution: `func removePairs(text string) string {
	stack := []rune{}
	for _, ch := range text {
		if len(stack) > 0 && stack[len(stack)-1] == ch {
			stack = stack[:len(stack)-1]
		} else {
			stack = append(stack, ch)
		}
	}
	return string(stack)
}`,
      explanation: {
        id: "Stack menyimpan karakter yang belum punya pasangan. Jika karakter baru sama dengan elemen teratas, buang elemen itu. Karena karakter paling lama ada di depan slice, `string(stack)` langsung memberi hasil dengan urutan yang benar.",
        en: "The stack keeps the characters that have no partner yet. If the new character equals the top, remove it. Because the oldest character is at the front of the slice, `string(stack)` gives the result in the right order.",
      },
      task: {
        type: "code",
        tests: [
          { call: `removePairs("abbac")`, expected: `"c"` },
          { call: `removePairs("abc")`, expected: `"abc"` },
          { call: `removePairs("")`, expected: `""`, hidden: true },
          { call: `removePairs("xyyx")`, expected: `""`, hidden: true },
          { call: `removePairs("aaa")`, expected: `"a"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-stack-1-drain",
      prompt: predict,
      ...varying(
        [2, 6, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Yang masuk terakhir keluar lebih dulu, jadi urutan pop adalah ${c}, ${b}, ${a}. Setiap pop menambah satu digit di kanan, sehingga hasilnya ${c}${b}${a}, bukan ${a}${b}${c}.`,
            en: `The last one in comes out first, so the pop order is ${c}, ${b}, ${a}. Every pop adds one digit on the right, so the result is ${c}${b}${a}, not ${a}${b}${c}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	stack := []int{}
	for _, digit := range []int{${a}, ${b}, ${c}} {
		stack = append(stack, digit)
	}
	number := 0
	for len(stack) > 0 {
		number = number*10 + stack[len(stack)-1]
		stack = stack[:len(stack)-1]
	}
	fmt.Println(number)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-stack-1-empty-pops",
      prompt: {
        id: "`for range 4` mengulang isinya empat kali tanpa variabel loop. Tulis semua output program, satu baris per fmt.Println().",
        en: "`for range 4` repeats its body four times without a loop variable. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [5, 6],
        (int) => [int(1, 5), int(6, 10)],
        ([a, b]) => ({
          explanation: {
            id: `Hanya ada dua elemen. Dua putaran pertama mengeluarkan ${b} lalu ${a}. Di dua putaran terakhir \`len(stack)\` bernilai 0, jadi yang tercetak empty dan tidak ada index yang dibaca.`,
            en: `There are only two elements. The first two turns take out ${b} and then ${a}. In the last two turns \`len(stack)\` is 0, so empty is printed and no index is read.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	stack := []int{${a}, ${b}}
	for range 4 {
		if len(stack) > 0 {
			fmt.Println(stack[len(stack)-1])
			stack = stack[:len(stack)-1]
		} else {
			fmt.Println("empty")
		}
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-stack-1-call-order",
      prompt: predict,
      ...varying(
        20,
        (int) => int(1, 30),
        (x) => ({
          explanation: {
            id: `Function yang dipanggil selalu selesai sebelum pemanggilnya lanjut. \`work\` memanggil \`step(${x})\` dan baru mencetak work out. Setelah \`work\` selesai, \`run\` memanggil \`step(${x + 1})\`, lalu mencetak run out.`,
            en: `A called function always finishes before its caller goes on. \`work\` calls \`step(${x})\` and only then prints work out. After \`work\` is done, \`run\` calls \`step(${x + 1})\` and then prints run out.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func step(n int) {
	fmt.Println("step", n)
}

func work(n int) {
	fmt.Println("work in")
	step(n)
	fmt.Println("work out")
}

func run(n int) {
	fmt.Println("run in")
	work(n)
	step(n + 1)
	fmt.Println("run out")
}

func main() {
	run(${x})
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-stack-1-trace-subtract",
      prompt: {
        id: "Di program ini 0 berarti: ambil dua angka teratas dan push hasil pengurangannya. Tulis isi slice dengan elemen teratas di kanan, seperti `[1 2 3]`, setelah baris yang diminta selesai dijalankan.",
        en: "In this program 0 means: take the two top numbers and push their difference. Fill in the slice with the top on the right, like `[1 2 3]`, right after the given line has run.",
      },
      ...varying(
        [18, 6, 1],
        (int) => [int(10, 20), int(6, 9), int(1, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`right\` adalah angka paling atas dan \`left\` yang di bawahnya. Jadi ${b} - ${c} = ${b - c} dihitung dulu, lalu ${a} - ${b - c} = ${a - b + c}. Kalau urutannya dibalik, hasilnya salah.`,
            en: `\`right\` is the top number and \`left\` is the one below it. So ${b} - ${c} = ${b - c} is computed first, then ${a} - ${b - c} = ${a - b + c}. Swapping the order gives a wrong result.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	stack := []int{}
	for _, token := range []int{${a}, ${b}, ${c}, 0, 0} {
		if token == 0 {
			right := stack[len(stack)-1]
			left := stack[len(stack)-2]
			stack = stack[:len(stack)-2]
			stack = append(stack, left-right)
		} else {
			stack = append(stack, token)
		}
	}
	fmt.Println(stack[0])
}`,
            checkpoints: [
              { line: 14, visit: 3, variables: ["stack"] },
              { line: 12, visit: 1, variables: ["stack"] },
              { line: 12, visit: 2, variables: ["stack"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-stack-1-trace-depth",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "`size` adalah banyaknya kurung yang masih terbuka, jadi naik saat push dan turun saat pop. `deepest` hanya naik: ia menyimpan `size` terbesar yang pernah ada, yaitu 3, walaupun di akhir stack kosong.",
        en: "`size` is the number of brackets still open, so it goes up on push and down on pop. `deepest` only goes up: it keeps the largest `size` seen, 3, even though the stack is empty at the end.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	opened := []rune{}
	deepest := 0
	for _, ch := range "(()(()))" {
		if ch == '(' {
			opened = append(opened, ch)
		} else {
			opened = opened[:len(opened)-1]
		}
		size := len(opened)
		if size > deepest {
			deepest = size
		}
		fmt.Println(size)
	}
}`,
        checkpoints: [
          { line: 18, visit: 2, variables: ["size", "deepest"] },
          { line: 18, visit: 3, variables: ["size", "deepest"] },
          { line: 18, visit: 5, variables: ["size", "deepest"] },
          { line: 18, visit: 8, variables: ["size", "deepest"] },
        ],
      },
    },
    {
      ...base,
      id: "go-stack-1-swap-top",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	stack := []int{7, 8, 9}
	first := stack[2]
	second := stack[1]
	stack = stack[:1]
	stack = append(stack, first)
	stack = append(stack, second)
	fmt.Println(stack)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "[7 8 9]", en: "[7 8 9]" },
            { id: "[7 9 8]", en: "[7 9 8]" },
            { id: "[8 9 7]", en: "[8 9 7]" },
            { id: "[9 8 7]", en: "[9 8 7]" },
          ],
        },
      ],
      explanation: {
        id: "`first` adalah 9 dan `second` adalah 8, lalu slice dipotong sampai tersisa 7. Karena `first` di-push lebih dulu, ia sekarang ada di bawah `second`, sehingga yang tercetak [7 9 8].",
        en: "`first` is 9 and `second` is 8, then the slice is cut down to 7. Because `first` is pushed back first, it now sits below `second`, so [7 9 8] is printed.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-stack-1-no-end-check",
      prompt: {
        id: "Pemeriksa kurung ini lupa melihat sisa stack di akhir. Apa hasil tiap pemanggilan?",
        en: "This bracket checker forgets to look at what is left in the stack. What does each call give?",
      },
      code: `package main

import "fmt"

func check(text string) bool {
	opened := []rune{}
	for _, ch := range text {
		if ch == '(' {
			opened = append(opened, ch)
		} else if len(opened) == 0 {
			return false
		} else {
			opened = opened[:len(opened)-1]
		}
	}
	return true
}

func main() {
	fmt.Println(check("(()"))
	fmt.Println(check("())"))
}`,
      choices: [
        {
          prompt: { id: '`check("(()")`', en: '`check("(()")`' },
          options: [
            { id: "true", en: "true" },
            { id: "false", en: "false" },
          ],
        },
        {
          prompt: { id: '`check("())")`', en: '`check("())")`' },
          options: [
            { id: "true", en: "true" },
            { id: "false", en: "false" },
          ],
        },
      ],
      explanation: {
        id: '`"(()"` menyisakan satu kurung buka, tetapi function tidak memeriksanya, jadi hasilnya `true` padahal salah. `"())"` tetap tertangkap, karena penutup terakhir datang saat stack kosong, sehingga hasilnya `false`.',
        en: '`"(()"` leaves one opening bracket behind, but the function never checks for it, so it gives `true`, which is wrong. `"())"` is still caught, because the last closer arrives when the stack is empty, so it gives `false`.',
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "go-stack-1-unmatched-index",
      prompt: {
        id: '`text` hanya berisi `(` dan `)`. Lengkapi `unmatchedIndex(text)`: jika ada `")"` tanpa pasangan, kembalikan index `")"` pertama yang seperti itu. Jika tidak ada tetapi masih ada `"("` yang tidak ditutup, kembalikan index `"("` paling kiri yang tersisa. Jika seimbang (termasuk string kosong), kembalikan -1.',
        en: '`text` contains only `(` and `)`. Complete `unmatchedIndex(text)`: if some `")"` has no partner, return the index of the first such `")"`. Otherwise, if some `"("` is never closed, return the index of the leftmost one left over. If balanced (including an empty string), return -1.',
      },
      starter: `func unmatchedIndex(text string) int {
	return -1
}`,
      solution: `func unmatchedIndex(text string) int {
	opened := []int{}
	for i, ch := range text {
		if ch == '(' {
			opened = append(opened, i)
		} else if len(opened) == 0 {
			return i
		} else {
			opened = opened[:len(opened)-1]
		}
	}
	if len(opened) > 0 {
		return opened[0]
	}
	return -1
}`,
      explanation: {
        id: "Simpan index, bukan karakter, di stack. Penutup saat stack kosong langsung memberi jawaban. Di akhir, sisa paling kiri ada di dasar stack, yaitu `opened[0]`, bukan di puncaknya.",
        en: "Store the index on the stack, not the character. A closer on an empty stack gives the answer right away. At the end, the leftmost leftover is at the bottom of the stack, `opened[0]`, not on top.",
      },
      task: {
        type: "code",
        tests: [
          { call: `unmatchedIndex("(()")`, expected: "0" },
          { call: `unmatchedIndex("())(")`, expected: "2" },
          { call: `unmatchedIndex("")`, expected: "-1", hidden: true },
          { call: `unmatchedIndex("()(()")`, expected: "2", hidden: true },
          { call: `unmatchedIndex("(())")`, expected: "-1", hidden: true },
          { call: `unmatchedIndex("((()")`, expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-stack-1-path-bug",
      prompt: {
        id: '`resolvePath(parts)` membaca bagian path satu per satu dan mengembalikan folder yang tersisa. `".."` berarti kembali satu folder (diabaikan jika sudah kosong), `"."` berarti tetap di tempat, selain itu nama folder yang dimasuki. Kode ini salah. Temukan dan perbaiki.',
        en: '`resolvePath(parts)` reads the parts of a path one by one and returns the folders that remain. `".."` means go back one folder (ignored when already empty), `"."` means stay, anything else is a folder to enter. This code is wrong. Find the bug and fix it.',
      },
      starter: `func resolvePath(parts []string) []string {
	stack := []string{}
	for _, part := range parts {
		if part == ".." {
			if len(stack) > 0 {
				stack = stack[1:]
			}
		} else if part != "." {
			stack = append(stack, part)
		}
	}
	return stack
}`,
      solution: `func resolvePath(parts []string) []string {
	stack := []string{}
	for _, part := range parts {
		if part == ".." {
			if len(stack) > 0 {
				stack = stack[:len(stack)-1]
			}
		} else if part != "." {
			stack = append(stack, part)
		}
	}
	return stack
}`,
      explanation: {
        id: "Kembali satu folder berarti keluar dari folder yang paling baru dimasuki, yaitu puncak stack. `stack[1:]` membuang folder tertua, jadi potong dari ujung belakang.",
        en: "Going back means leaving the folder entered last, which is the top of the stack. `stack[1:]` drops the oldest folder, so cut from the back end.",
      },
      task: {
        type: "code",
        tests: [
          { call: `resolvePath([]string{"a", "b", "..", "c"})`, expected: `[]string{"a", "c"}` },
          { call: `resolvePath([]string{"a", ".", "b"})`, expected: `[]string{"a", "b"}` },
          { call: `resolvePath([]string{"..", "a"})`, expected: `[]string{"a"}`, hidden: true },
          { call: `resolvePath([]string{})`, expected: `[]string{}`, hidden: true },
          { call: `resolvePath([]string{"x", "y", "..", ".."})`, expected: `[]string{}`, hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";

const base = { version: 1, level: "recursion-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};

export const recursion1: LevelContent = {
  lesson: {
    level: "recursion-1",
    sections: [
      {
        title: { id: "Function yang memanggil dirinya", en: "A function that calls itself" },
        body: {
          id: "Bayangkan kamu berdiri di antrean panjang dan ingin tahu posisimu. Kamu bertanya kepada orang di depanmu. Ia bertanya kepada orang di depannya, dan seterusnya. Orang paling depan langsung menjawab 1. Jawaban lalu kembali ke belakang, dan setiap orang menambah 1.\n\nRecursion bekerja begitu. Sebuah function menyelesaikan masalah dengan memanggil dirinya untuk masalah yang sama tetapi lebih kecil. Kamu sudah mengenalnya dari merge sort dan quick sort. Sekarang kita pelajari bentuk dasarnya.",
          en: "Imagine you stand in a long line and want to know your position. You ask the person in front. That person asks the one in front, and so on. The person at the front answers 1 right away. The answer then travels back, and each person adds 1.\n\nRecursion works like that. A function solves a problem by calling itself on the same problem, only smaller. You have met it in merge sort and quick sort. Now we study its basic shape.",
        },
      },
      {
        title: { id: "Base case dan recursive case", en: "Base case and recursive case" },
        body: {
          id: "Setiap function rekursif punya dua bagian. Base case dijawab langsung tanpa memanggil lagi. Recursive case memanggil function itu dengan input yang lebih dekat ke base case, lalu memakai hasilnya.\n\nPada `total(n)` di bawah, base case-nya `n == 0`. Recursive case-nya `n + total(n-1)`. Saat menulisnya, percayai bahwa `total(n-1)` sudah benar, lalu pikirkan hanya satu tambahan yang menjadi tugasmu.\n\nTrace `total(3)`: base case belum berlaku, jadi ia memanggil `total(2)`. Pola yang sama berlanjut sampai `total(0)`. Hanya `total(0)` yang langsung tahu jawabannya. Pemanggilan lain harus menunggu jawaban dari pemanggilan di bawahnya sebelum bisa menghitung.",
          en: "Every recursive function has two parts. The base case is answered directly, without another call. The recursive case calls the function with an input closer to the base case, and then uses the result.\n\nIn `total(n)` below, the base case is `n == 0`. The recursive case is `n + total(n-1)`. When you write it, trust that `total(n-1)` is already right, and think only about the one addition that is your job.\n\nTrace `total(3)`: the base case does not apply yet, so it calls `total(2)`. The same pattern goes on until `total(0)`. Only `total(0)` knows its answer right away. Every other call has to wait for the answer from the call below it before it can compute.",
        },
        code: `package main

import "fmt"

func total(n int) int {
	if n == 0 {
		return 0
	}
	return n + total(n-1)
}

func main() {
	fmt.Println(total(3))
}`,
      },
      {
        title: { id: "Turun lalu kembali", en: "Going down and coming back" },
        body: {
          id: "`total(3)` menunggu `total(2)`, yang menunggu `total(1)`, yang menunggu `total(0)`. Belum ada penjumlahan yang terjadi. Setelah `total(0)` mengembalikan 0, hasil kembali satu per satu: 1, lalu 3, lalu 6.\n\nKarena itu letak `fmt.Println` penting. Output sebelum pemanggilan muncul saat turun. Output setelah pemanggilan muncul saat kembali, dengan urutan terbalik. Program ini mencetak `down 2`, `down 1`, `up 1`, `up 2`.",
          en: "`total(3)` waits for `total(2)`, which waits for `total(1)`, which waits for `total(0)`. No addition has happened yet. After `total(0)` returns 0, the results come back one by one: 1, then 3, then 6.\n\nSo the place of a `fmt.Println` matters. A print before the call runs on the way down. A print after the call runs on the way back, in reverse order. This program prints `down 2`, `down 1`, `up 1`, `up 2`.",
        },
        code: `package main

import "fmt"

func visit(n int) {
	if n == 0 {
		return
	}
	fmt.Println("down", n)
	visit(n - 1)
	fmt.Println("up", n)
}

func main() {
	visit(2)
}`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan umum pertama: base case tidak pernah tercapai, misalnya `n-2` dengan syarat `n == 0` saat `n` ganjil. Pemanggilan menumpuk sampai program berhenti dengan `stack overflow`. Kedua: lupa `return` pada recursive case. Pada function yang mengembalikan nilai, compiler sering menolaknya dengan error `missing return`.\n\nSebelum menulis, jawab tiga pertanyaan. Input terkecil apa yang jawabannya sudah jelas? Bagaimana membuat input lebih kecil? Bagaimana memakai jawaban dari input kecil itu?\n\nPemanggilan sedalam n juga memakai memori O(n) untuk call stack, walaupun kamu tidak membuat slice.",
          en: "The first common mistake is a base case that is never reached, such as `n-2` with the test `n == 0` when `n` is odd. Calls pile up until the program stops with `stack overflow`. The second is a missing `return` in the recursive case. In a function that returns a value, the compiler often rejects it with the error `missing return`.\n\nBefore you write, answer three questions. Which smallest input has an obvious answer? How do you make the input smaller? How do you use the answer for that smaller input?\n\nCalls that go n deep also use O(n) memory for the call stack, even if you create no slice.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-recursion-1-countdown",
      prompt: predict,
      explanation: {
        id: "Pemanggilan berjalan dengan n = 9, 5, 1, lalu -3. Base case `n <= 0` menangkap -3 dan mencetak done. Kalau base case ditulis `n == 0`, nilai 0 akan terlewati.",
        en: "The calls run with n = 9, 5, 1 and then -3. The base case `n <= 0` catches -3 and prints done. With `n == 0` as the base case, 0 would be skipped over.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func down(n int) {
	if n <= 0 {
		fmt.Println("done", n)
		return
	}
	fmt.Println(n)
	down(n - 4)
}

func main() {
	down(9)
}`,
      },
    },
    {
      ...base,
      id: "go-recursion-1-missed-base",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `package main

import "fmt"

func add(n int) int {
	if n == 0 {
		return 0
	}
	return n + add(n-2)
}

func main() {
	fmt.Println(add(7))
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 16", en: "Prints 16" },
            { id: "Mencetak 15", en: "Prints 15" },
            { id: "Error `stack overflow`", en: "Fails with `stack overflow`" },
            { id: "Mencetak 0", en: "Prints 0" },
          ],
        },
      ],
      explanation: {
        id: "n berjalan 7, 5, 3, 1, -1, -3, dan seterusnya, tidak pernah tepat 0. Base case tidak pernah tercapai sehingga call stack penuh. Recursive case harus selalu mendekati base case yang benar-benar bisa dicapai.",
        en: "n goes 7, 5, 3, 1, -1, -3 and so on, and is never exactly 0. The base case is never reached, so the call stack overflows. The recursive case must move toward a base case that can actually be hit.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-recursion-1-power",
      prompt: {
        id: "Lengkapi `power(base, exp int) int` secara rekursif agar mengembalikan `base` pangkat `exp`. `base` boleh negatif, `exp` dari 0 sampai 60, dan hasilnya selalu muat di `int`. Pangkat 0 selalu menghasilkan 1.",
        en: "Complete `power(base, exp int) int` with recursion so it returns `base` raised to `exp`. `base` may be negative, `exp` is from 0 to 60, and the result always fits in an `int`. Any base to the power 0 gives 1.",
      },
      starter: `func power(base, exp int) int {
	return 0
}`,
      solution: `func power(base, exp int) int {
	if exp == 0 {
		return 1
	}
	return base * power(base, exp-1)
}`,
      explanation: {
        id: "Base case-nya `exp == 0` dengan hasil 1. Recursive case mengalikan `base` dengan jawaban untuk pangkat yang lebih kecil. Mengembalikan 0 di base case membuat semua hasil menjadi 0.",
        en: "The base case is `exp == 0` with the result 1. The recursive case multiplies `base` by the answer for a smaller exponent. Returning 0 in the base case would make every result 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "power(2, 5)", expected: "32" },
          { call: "power(5, 1)", expected: "5" },
          { call: "power(7, 0)", expected: "1", hidden: true },
          { call: "power(-3, 3)", expected: "-27", hidden: true },
          { call: "power(0, 4)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-recursion-1-trace-unwind",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Nilainya milik pemanggilan yang sedang menjalankan baris itu.",
        en: "Fill in the variables right after the given line has run. The values belong to the call that is running that line.",
      },
      explanation: {
        id: "Baris 10 baru berjalan setelah pemanggilan di dalamnya kembali. Jadi yang pertama sampai adalah n = 1 dengan `below` = 1, menghasilkan 4. Lalu n = 2 menghasilkan 14, dan n = 3 menghasilkan 45.",
        en: "Line 10 runs only after the inner call has returned. So the first to get there is n = 1 with `below` = 1, which gives 4. Then n = 2 gives 14 and n = 3 gives 45.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func build(n int) int {
	if n == 0 {
		return 1
	}
	below := build(n - 1)
	result := below*3 + n
	return result
}

func main() {
	fmt.Println(build(3))
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["n", "below", "result"] },
          { line: 10, visit: 2, variables: ["n", "below", "result"] },
          { line: 10, visit: 3, variables: ["n", "below", "result"] },
        ],
      },
    },
    {
      ...base,
      id: "go-recursion-1-after-call",
      prompt: predict,
      explanation: {
        id: "`fmt.Println` ada setelah pemanggilan rekursif, jadi huruf dicetak saat pemanggilan kembali, mulai dari yang terdalam. Urutannya t, a, c. `word[i:i+1]` adalah string satu huruf. Setiap tingkat menambah 1 ke hasil, sehingga output terakhir adalah 3.",
        en: "The `fmt.Println` comes after the recursive call, so letters are printed while the calls return, deepest first. The order is t, a, c. `word[i:i+1]` is a one letter string. Each level adds 1 to the result, so the last output is 3.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func spell(word string, i int) int {
	if i == len(word) {
		return 0
	}
	rest := spell(word, i+1)
	fmt.Println(word[i : i+1])
	return rest + 1
}

func main() {
	fmt.Println(spell("cat", 0))
}`,
      },
    },
    {
      ...base,
      id: "go-recursion-1-palindrome",
      prompt: {
        id: "Lengkapi `isPalindrome(text string) bool` secara rekursif. Kembalikan `true` jika `text` sama dibaca dari depan dan belakang, dengan huruf besar dan kecil dianggap berbeda. String kosong dan satu karakter adalah palindrome. `text` hanya berisi huruf tanpa aksen, paling banyak 100.",
        en: "Complete `isPalindrome(text string) bool` with recursion. Return `true` when `text` reads the same forward and backward, with upper and lower case counted as different. An empty string and a single character are palindromes. `text` holds only unaccented letters, at most 100 of them.",
      },
      starter: `func isPalindrome(text string) bool {
	return false
}`,
      solution: `func isPalindrome(text string) bool {
	if len(text) <= 1 {
		return true
	}
	if text[0] != text[len(text)-1] {
		return false
	}
	return isPalindrome(text[1 : len(text)-1])
}`,
      explanation: {
        id: "Ada dua base case: sisa teks paling banyak satu karakter (`true`), dan karakter ujung berbeda (`false`). Selain itu, periksa bagian dalamnya dengan `text[1 : len(text)-1]`. Syarat `len(text) <= 1` menangani panjang ganjil dan genap.",
        en: "There are two base cases: at most one character is left (`true`), and the end characters differ (`false`). Otherwise check the inner part with `text[1 : len(text)-1]`. The test `len(text) <= 1` handles both odd and even lengths.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'isPalindrome("level")', expected: "true" },
          { call: 'isPalindrome("loop")', expected: "false" },
          { call: 'isPalindrome("")', expected: "true", hidden: true },
          { call: 'isPalindrome("x")', expected: "true", hidden: true },
          { call: 'isPalindrome("abba")', expected: "true", hidden: true },
          { call: 'isPalindrome("Aa")', expected: "false", hidden: true },
        ],
      },
    },
  ],
};

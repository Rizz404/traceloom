import type { LevelContent } from "../types";

const base = { version: 1, level: "function-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function1: LevelContent = {
  lesson: {
    level: "function-1",
    sections: [
      {
        title: { id: "Function itu seperti resep", en: "A function is like a recipe" },
        body: {
          id: "Resep ditulis sekali, lalu bisa dimasak berkali-kali. Kamu bisa mengganti bahannya, dan setiap kali memasak kamu mendapat hasil. Function bekerja dengan cara yang sama.\n\nKamu menulis `func`, nama, tanda kurung berisi parameter, lalu tipe hasilnya. `func addSeven(n int) int` berarti function ini menerima satu `int` dan mengembalikan `int`. Menulis function belum menjalankannya. Isinya baru berjalan saat dipanggil, misalnya `addSeven(4)`.\n\nProgram selalu mulai dari `main`, di mana pun letaknya di dalam file. Urutan function lain juga bebas. Program di bawah memanggil `addSeven` dua kali dan mencetak `11`, lalu `27`.",
          en: "You write a recipe once and then cook it many times. You can change the ingredients, and each time you cook you get a result. A function works the same way.\n\nYou write `func`, a name, parentheses with the parameters, and then the type of the result. `func addSeven(n int) int` means this function takes one `int` and gives back an `int`. Writing a function does not run it. Its body only runs when you call it, for example `addSeven(4)`.\n\nA program always starts at `main`, wherever it stands in the file. The order of the other functions is free too. The program below calls `addSeven` twice and prints `11` and then `27`.",
        },
        code: `package main

import "fmt"

func addSeven(n int) int {
	return n + 7
}

func main() {
	fmt.Println(addSeven(4))
	fmt.Println(addSeven(20))
}`,
      },
      {
        title: { id: "Parameter, argument, dan return", en: "Parameters, arguments and return" },
        body: {
          id: "Parameter adalah nama di dalam tanda kurung saat function ditulis, diikuti tipenya. Argument adalah nilai yang kamu kirim saat memanggilnya. Pada `addSeven(4)`, parameternya `n` dan argumentnya `4`.\n\nSaat function dipanggil, urutannya begini. Pertama, setiap argument dimasukkan ke parameter sesuai posisinya. Kedua, isi function berjalan dari atas ke bawah. Ketiga, `return` mengirim nilai kembali, dan pemanggilan itu berubah menjadi nilai tersebut.\n\nUrutan penting. Pada `func subtract(a, b int) int`, kedua parameter bertipe `int`. `subtract(10, 3)` memberi `a` nilai 10 dan `b` nilai 3. Tipe dan banyaknya argument harus cocok. `addSeven(\"4\")` tidak bisa di-compile, karena teks bukan `int`.",
          en: "A parameter is a name inside the parentheses where the function is written, followed by its type. An argument is the value you pass when you call it. In `addSeven(4)`, the parameter is `n` and the argument is `4`.\n\nA call happens in this order. First, each argument goes into the parameter at the same position. Second, the body runs from top to bottom. Third, `return` sends a value back, and the call turns into that value.\n\nOrder matters. In `func subtract(a, b int) int`, both parameters are of type `int`. `subtract(10, 3)` gives `a` the value 10 and `b` the value 3. The types and the number of arguments must fit. `addSeven(\"4\")` does not compile, because text is not an `int`.",
        },
      },
      {
        title: { id: "Contoh trace: return mengakhiri function", en: "Worked trace: return ends the function" },
        body: {
          id: "Program dimulai di `main`. Baris 16 memanggil `sign(-2)`, yang memberi `n` nilai -2 dan masuk ke baris 6. Kondisi `n < 0` benar, jadi baris 7 mengembalikan `\"negative\"`. Function selesai di situ. Baris 9 sampai 12 tidak dijalankan.\n\nDi baris 17, `n` bernilai 0. Kondisi baris 6 salah dan kondisi baris 9 benar, sehingga hasilnya `zero`. Di baris 18, `n` bernilai 7. Dua kondisi salah, jadi baris 12 mengembalikan `\"positive\"`.\n\nFunction yang punya tipe hasil tidak boleh berakhir tanpa `return`. Jika baris 12 dihapus, program tidak bisa di-compile dan pesannya `missing return`.",
          en: "The program starts in `main`. Line 16 calls `sign(-2)`, which gives `n` the value -2 and goes to line 6. The condition `n < 0` is true, so line 7 returns `\"negative\"`. The function ends there. Lines 9 to 12 do not run.\n\nOn line 17, `n` is 0. The condition on line 6 is false and the one on line 9 is true, so the result is `zero`. On line 18, `n` is 7. Both conditions are false, so line 12 returns `\"positive\"`.\n\nA function with a result type must not end without a `return`. If you remove line 12, the program does not compile and the message is `missing return`.",
        },
        code: `package main

import "fmt"

func sign(n int) string {
	if n < 0 {
		return "negative"
	}
	if n == 0 {
		return "zero"
	}
	return "positive"
}

func main() {
	fmt.Println(sign(-2))
	fmt.Println(sign(0))
	fmt.Println(sign(7))
}`,
      },
      {
        title: { id: "Beberapa nilai return", en: "Several return values" },
        body: {
          id: "Function di Go boleh mengembalikan lebih dari satu nilai. Tipe hasilnya ditulis di dalam tanda kurung, misalnya `(int, int)`. Di program ini, `divide` mengembalikan hasil bagi dan sisanya.\n\nPemanggil menyimpan setiap nilai ke variabelnya sendiri. `divide(23, 5)` memberi `q` nilai 4 dan `r` nilai 3. Banyaknya variabel harus cocok, jadi `q := divide(23, 5)` tidak bisa di-compile. Jika kamu tidak butuh salah satu nilai, tulis `_` di tempatnya. Baris 12 membuang hasil bagi dan hanya menyimpan sisa 1.\n\n`fmt.Println(divide(23, 5))` juga boleh dan mencetak `4 3`. Hasil boleh diberi nama, seperti `(q, r int)`. Nama itu lalu menjadi variabel di dalam function yang mulai dari 0.",
          en: "A function in Go may return more than one value. The result types are written in parentheses, for example `(int, int)`. In this program, `divide` returns the quotient and the remainder.\n\nThe caller stores each value in its own variable. `divide(23, 5)` gives `q` the value 4 and `r` the value 3. The number of variables must fit, so `q := divide(23, 5)` does not compile. If you do not need one of the values, write `_` in its place. Line 12 throws the quotient away and keeps only the remainder 1.\n\n`fmt.Println(divide(23, 5))` is allowed too and prints `4 3`. Results may have names, as in `(q, r int)`. Those names are then variables inside the function that start at 0.",
        },
        code: `package main

import "fmt"

func divide(a, b int) (int, int) {
	return a / b, a % b
}

func main() {
	q, r := divide(23, 5)
	fmt.Println(q, r)
	_, rest := divide(17, 4)
	fmt.Println(rest)
}`,
      },
      {
        title: { id: "return tidak sama dengan mencetak", en: "return is not printing" },
        body: {
          id: "`fmt.Println` menampilkan teks di layar. `return` memberikan nilai kepada kode yang memanggil. Keduanya berbeda dan tidak saling menggantikan.\n\nFunction tanpa tipe hasil tidak mengembalikan nilai apa pun. Ia hanya melakukan sesuatu, seperti `show` di program ini. Karena tidak ada nilainya, `a := show(8)` tidak bisa di-compile.\n\nBaris 14 mencetak `8`. Baris 15 menghitung 4, tetapi hasilnya dibuang karena tidak disimpan atau dicetak. Baris 16 mencetak `9`. Jadi outputnya hanya `8` dan `9`.",
          en: "`fmt.Println` shows text on the screen. `return` gives a value to the code that made the call. They are different, and one cannot replace the other.\n\nA function without a result type gives back no value at all. It only does something, like `show` in this program. Because there is no value, `a := show(8)` does not compile.\n\nLine 14 prints `8`. Line 15 computes 4, but the result is thrown away because nothing stores or prints it. Line 16 prints `9`. So the output is only `8` and `9`.",
        },
        code: `package main

import "fmt"

func show(n int) {
	fmt.Println(n)
}

func next(n int) int {
	return n + 1
}

func main() {
	show(8)
	next(3)
	fmt.Println(next(8))
}`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: mencetak hasil di dalam function, padahal pemanggil membutuhkan nilainya. Kedua: menulis kode setelah `return` dan mengira kode itu akan berjalan. Go tetap meng-compile kode seperti itu, tetapi tidak pernah menjalankannya.\n\nKetiga: menaruh `return` di dalam loop tanpa sadar bahwa function selesai pada putaran pertama yang mencapainya. Keempat: menyimpan hasil ke variabel yang tidak pernah dipakai. Compiler menolaknya dengan pesan `declared and not used`.\n\nSebelum lanjut, cek empat hal. Apa parameternya? Argument apa yang dikirim? `return` mana yang tercapai? Apa yang benar-benar dicetak?",
          en: "First mistake: printing the result inside the function when the caller needs the value. Second: writing code after `return` and expecting it to run. Go still compiles such code, but never runs it.\n\nThird: putting `return` inside a loop without noticing that the function ends in the first round that reaches it. Fourth: storing a result in a variable that is never used. The compiler refuses it with the message `declared and not used`.\n\nBefore you go on, check four things. What are the parameters? Which arguments are passed? Which `return` is reached? What is actually printed?",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-function-1-param-argument",
      prompt: {
        id: "Perhatikan function addFee di kode ini. Mana yang parameter dan mana yang argument?",
        en: "Look at the function addFee in this code. Which one is the parameter and which one is the argument?",
      },
      code: `package main

import "fmt"

func addFee(price int) int {
	return price + 9
}

func main() {
	ticket := 30
	fmt.Println(addFee(ticket))
}`,
      choices: [
        {
          prompt: { id: "Pasangan yang benar", en: "The correct pair" },
          options: [
            { id: "Parameter: price. Argument: ticket", en: "Parameter: price. Argument: ticket" },
            { id: "Parameter: ticket. Argument: price", en: "Parameter: ticket. Argument: price" },
            { id: "Parameter: addFee. Argument: ticket", en: "Parameter: addFee. Argument: ticket" },
            { id: "Parameter: price. Argument: 39", en: "Parameter: price. Argument: 39" },
          ],
        },
      ],
      explanation: {
        id: "Parameter adalah nama di deklarasi function, yaitu price. Argument adalah nilai yang dikirim saat addFee dipanggil, yaitu ticket yang bernilai 30. Angka 39 adalah hasil return, bukan argument.",
        en: "A parameter is the name in the function declaration, here price. An argument is the value you pass when you call addFee, here ticket, which is 30. The number 39 is the returned result, not an argument.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-function-1-silent-return",
      prompt: predict,
      explanation: {
        id: "return hanya mengirim nilai kembali ke pemanggil, tidak mencetaknya. Hasil join(\"x\", \"y\") dibuang, jadi tidak ada output dari baris itu. Pada join(\"b\", \"a\"), parameter a menerima \"b\" karena argument diisi menurut posisi, sehingga hasilnya b-a.",
        en: "return only hands a value back to the caller, it does not print it. The result of join(\"x\", \"y\") is thrown away, so that line prints nothing. In join(\"b\", \"a\"), the parameter a receives \"b\" because arguments are filled in by position, so the result is b-a.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func join(a, b string) string {
	return a + "-" + b
}

func main() {
	join("x", "y")
	result := join("b", "a")
	fmt.Println("Result")
	fmt.Println(result)
}`,
      },
    },
    {
      ...base,
      id: "go-function-1-early-return",
      prompt: fill,
      explanation: {
        id: "Untuk score 88, return di baris 7 langsung mengakhiri function, sehingga bonus tidak dihitung. Untuk score 50, kondisinya salah dan eksekusi lanjut ke baris 9. Pembagian int membuang bagian desimal, jadi 50 / 3 menghasilkan 16.",
        en: "For score 88, the return on line 7 ends the function at once, so no bonus is computed. For score 50, the condition is false and execution goes on to line 9. Division of int values drops the decimal part, so 50 / 3 gives 16.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func reward(score int) int {
	if score >= 75 {
		return 60
	}
	bonus := score / 3
	return bonus
}

func main() {
	first := reward(88)
	second := reward(50)
	fmt.Println(first, second)
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["score"] },
          { line: 9, visit: 1, variables: ["score", "bonus"] },
          { line: 16, visit: 1, variables: ["first", "second"] },
        ],
      },
    },
    {
      ...base,
      id: "go-function-1-result-count",
      prompt: {
        id: "Program ini bisa di-compile. Baris mana yang bisa kamu tambahkan di akhir main sehingga program tetap bisa di-compile?",
        en: "This program compiles. Which line can you add at the end of main so that the program still compiles?",
      },
      code: `package main

import "fmt"

func greet(name string) {
	fmt.Println("Hello", name)
}

func split(total int) (int, int) {
	return total / 2, total % 2
}

func main() {
	greet("Dewi")
	half, rest := split(7)
	fmt.Println(half, rest)
}`,
      choices: [
        {
          prompt: { id: "Baris tambahan", en: "The added line" },
          options: [
            { id: 'text := greet("Rian")', en: 'text := greet("Rian")' },
            { id: "half = split(9)", en: "half = split(9)" },
            { id: "_, rest = split(9)", en: "_, rest = split(9)" },
            { id: "a, b := split(9)", en: "a, b := split(9)" },
          ],
        },
      ],
      explanation: {
        id: "split mengembalikan dua nilai, jadi harus ada dua tempat di sebelah kiri. _ membuang nilai pertama, dan rest sudah dibuat dan dipakai sebelumnya. half = split(9) hanya punya satu tempat. a dan b adalah variabel baru yang tidak pernah dipakai, dan Go menolaknya. greet tidak mengembalikan nilai, jadi tidak ada yang bisa disimpan.",
        en: "split returns two values, so there must be two places on the left. _ throws the first value away, and rest already exists and was used before. half = split(9) has only one place. a and b are new variables that are never used, and Go refuses those. greet returns no value, so there is nothing to store.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-function-1-return-in-loop",
      prompt: predict,
      explanation: {
        id: "return mengakhiri seluruh function, bukan hanya satu putaran loop. Untuk limit 7, function keluar saat i menjadi 3, karena 9 >= 7. Untuk limit 0, kondisi 1 <= 0 langsung salah, jadi tidak ada check yang dicetak dan return terakhir yang dijalankan.",
        en: "return ends the whole function, not just one round of the loop. For limit 7, the function leaves when i is 3, because 9 >= 7. For limit 0, the condition 1 <= 0 is false at once, so no check is printed and the last return runs.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func find(limit int) int {
	for i := 1; i <= limit; i++ {
		fmt.Println("check", i)
		if i*i >= limit {
			return i
		}
	}
	return -1
}

func main() {
	fmt.Println(find(7))
	fmt.Println(find(0))
}`,
      },
    },
    {
      ...base,
      id: "go-function-1-clamp",
      prompt: {
        id: "Lengkapi clamp(n, low, high) yang mengembalikan dua nilai. Nilai pertama adalah low jika n lebih kecil dari low, high jika n lebih besar dari high, dan selain itu n. Nilai kedua adalah true jika n berada di luar rentang, dan false jika tidak. Anggap low ≤ high. Gunakan return, bukan fmt.Println(). Test memakai fmt.Sprint untuk menggabungkan kedua hasil menjadi teks, misalnya \"10 true\".",
        en: "Complete clamp(n, low, high), which returns two values. The first is low if n is smaller than low, high if n is larger than high, and otherwise n. The second is true if n is outside the range, and false if not. Assume low ≤ high. Use return, not fmt.Println(). The tests use fmt.Sprint to join both results into text, such as \"10 true\".",
      },
      starter: `func clamp(n, low, high int) (int, bool) {
	return 0, false
}`,
      solution: `func clamp(n, low, high int) (int, bool) {
	if n < low {
		return low, true
	}
	if n > high {
		return high, true
	}
	return n, false
}`,
      explanation: {
        id: "Setiap return mengakhiri function dan harus memberi kedua nilai. Jika n lolos dari dua pemeriksaan, n sudah berada di dalam rentang, jadi nilai keduanya false. Nilai yang sama persis dengan low atau high masih berada di dalam rentang.",
        en: "Each return ends the function and must give both values. If n passes both checks, it is already inside the range, so the second value is false. A value equal to low or high is still inside the range.",
      },
      task: {
        type: "code",
        tests: [
          { call: "fmt.Sprint(clamp(15, 1, 10))", expected: '"10 true"' },
          { call: "fmt.Sprint(clamp(5, 1, 8))", expected: '"5 false"' },
          { call: "fmt.Sprint(clamp(-3, 0, 10))", expected: '"0 true"', hidden: true },
          { call: "fmt.Sprint(clamp(8, 1, 8))", expected: '"8 false"', hidden: true },
          { call: "fmt.Sprint(clamp(-9, -5, 5))", expected: '"-5 true"', hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "operators-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const operators2: LevelContent = {
  lesson: {
    level: "operators-2",
    sections: [
      {
        title: { id: "Pertanyaan ya atau tidak", en: "Yes or no questions" },
        body: {
          id: "Penjaga pintu bioskop bertanya: apakah umurmu cukup? Jawabannya hanya ya atau tidak. Operator perbandingan juga begitu. Hasilnya `bool`, yaitu `true` atau `false`.\n\nAda `>`, `<`, `>=`, `<=`, `==` untuk sama, dan `!=` untuk tidak sama. Kedua sisi harus punya tipe yang cocok. Membandingkan variabel `int` dengan `string` atau dengan variabel `float64` ditolak compiler.\n\nPerbandingan tidak bisa dirangkai. `13 <= age < 18` tidak bisa di-compile, karena bagian pertama sudah menjadi `bool`. Tulis dua perbandingan dengan `&&`, yang berarti \"dan\", seperti di baris 9.\n\nJangan tertukar: satu `=` menyimpan nilai, dua `==` membandingkan. Untuk teks, huruf besar dan kecil dibedakan, jadi baris 11 mencetak `false`.",
          en: "A cinema doorkeeper asks: are you old enough? The answer is only yes or no. Comparison operators work the same way. Their result is a `bool`, `true` or `false`.\n\nThere is `>`, `<`, `>=`, `<=`, `==` for equal, and `!=` for not equal. Both sides must have types that fit. Comparing an `int` variable with a `string` or with a `float64` variable is rejected by the compiler.\n\nComparisons cannot be chained. `13 <= age < 18` does not compile, because the first part is already a `bool`. Write two comparisons with `&&`, which means \"and\", as on line 9.\n\nDo not mix them up: one `=` stores a value, two `==` compare. For text, uppercase and lowercase are different, so line 11 prints `false`.",
        },
        code: `package main

import "fmt"

func main() {
	age := 15
	fmt.Println(age >= 17)
	fmt.Println(age != 18)
	fmt.Println(13 <= age && age < 18)
	name := "Budi"
	fmt.Println(name == "budi")
}`,
      },
      {
        title: { id: "AND, OR, NOT dan truth table", en: "AND, OR, NOT and truth tables" },
        body: {
          id: "`a && b` bernilai true hanya jika keduanya true. `a || b` bernilai true jika minimal satu true. `!a` membalik nilai. Ketiganya hanya menerima `bool`. Angka atau teks tidak dianggap benar atau salah.\n\nIni truth table-nya, ditulis sebagai kalimat. Untuk `&&`: true dan true menghasilkan true, sedangkan tiga kombinasi lain menghasilkan false. Untuk `||`: false dan false menghasilkan false, sedangkan tiga kombinasi lain menghasilkan true.\n\nUrutan pengerjaannya: `!` paling dulu, lalu perbandingan, lalu `&&`, dan terakhir `||`. Jadi `true || false && false` berarti `true || (false && false)`. Karena `!` paling dulu, membalik perbandingan butuh tanda kurung: `!(2 > 1)`.",
          en: "`a && b` is true only when both are true. `a || b` is true when at least one is true. `!a` flips the value. All three accept only `bool`. Numbers or text do not count as true or false.\n\nHere is the truth table, written as sentences. For `&&`: true with true gives true, and the other three combinations give false. For `||`: false with false gives false, and the other three combinations give true.\n\nThe order is: `!` first, then comparisons, then `&&`, and last `||`. So `true || false && false` means `true || (false && false)`. Because `!` comes first, flipping a comparison needs parentheses: `!(2 > 1)`.",
        },
        code: `package main

import "fmt"

func main() {
	fmt.Println(true || false && false)
	fmt.Println((true || false) && false)
	fmt.Println(!true || true)
	fmt.Println(!(2 > 1))
}`,
      },
      {
        title: { id: "Short-circuit", en: "Short-circuit" },
        body: {
          id: "Kalau sisi kiri sudah menentukan hasil, sisi kanan tidak dijalankan sama sekali. `&&` berhenti jika kiri false. `||` berhenti jika kiri true.\n\nDi program bawah, `ask` mencetak sebuah nama, lalu memberikan `answer` sebagai hasilnya lewat `return`. Jadi nama yang tercetak menunjukkan sisi mana yang dijalankan.\n\nBaris 11 mencetak A, lalu berhenti karena hasilnya `false`. B tidak tercetak. Baris 12 mencetak C, lalu harus memeriksa D juga, dan hasilnya `true`. Baris 13 mencetak E dan berhenti di `true`, jadi F tidak tercetak.\n\nIni sering dipakai sebagai pengaman. `n != 0 && 10/n > 2` aman untuk `n` bernilai 0, karena pembagian tidak pernah dijalankan. Kalau kedua sisi ditukar, program berhenti dengan panic.",
          en: "When the left side already decides the result, the right side does not run at all. `&&` stops when the left is false. `||` stops when the left is true.\n\nIn the program below, `ask` prints a name and then hands back `answer` as its result with `return`. So the printed names show which sides ran.\n\nLine 11 prints A, then stops because the result is `false`. B is not printed. Line 12 prints C, then has to check D too, and the result is `true`. Line 13 prints E and stops at `true`, so F is not printed.\n\nThis is often used as a guard. `n != 0 && 10/n > 2` is safe when `n` is 0, because the division never runs. If you swapped the two sides, the program would stop with a panic.",
        },
        code: `package main

import "fmt"

func ask(name string, answer bool) bool {
	fmt.Println(name)
	return answer
}

func main() {
	fmt.Println(ask("A", false) && ask("B", true))
	fmt.Println(ask("C", false) || ask("D", true))
	fmt.Println(ask("E", true) || ask("F", false))
}`,
      },
      {
        title: { id: "Memilih nilai dengan if", en: "Choosing a value with if" },
        body: {
          id: "Go tidak punya operator untuk memilih satu dari dua nilai di dalam expression. `&&` dan `||` juga tidak bisa dipakai untuk nilai cadangan, karena hasilnya selalu `bool`.\n\nCara yang umum adalah mengisi nilai biasa dulu, lalu menggantinya dengan `if` kalau perlu. Blok di dalam kurung kurawal hanya berjalan saat kondisinya benar.\n\nPada contoh, `label` awalnya `\"ready\"`. `stock == 0` benar, jadi `label` menjadi `\"empty\"`. `name` adalah teks kosong, jadi diganti dengan `\"guest\"`.\n\nPakai `=` di dalam `if`, bukan `:=`. Dengan `:=` kamu membuat variabel baru yang hilang di akhir blok.",
          en: "Go has no operator that picks one of two values inside an expression. `&&` and `||` cannot be used for a fallback value either, because their result is always a `bool`.\n\nThe usual way is to store the normal value first and then replace it with an `if` when needed. The block inside the curly braces runs only when the condition is true.\n\nIn the example, `label` starts as `\"ready\"`. `stock == 0` is true, so `label` becomes `\"empty\"`. `name` is empty text, so it is replaced with `\"guest\"`.\n\nUse `=` inside the `if`, not `:=`. With `:=` you create a new variable that disappears at the end of the block.",
        },
        code: `package main

import "fmt"

func main() {
	stock := 0
	label := "ready"
	if stock == 0 {
		label = "empty"
	}
	fmt.Println(label)
	name := ""
	if name == "" {
		name = "guest"
	}
	fmt.Println(name)
}`,
      },
      {
        title: { id: "Membandingkan struct dan teks", en: "Comparing structs and text" },
        body: {
          id: "Struct mengelompokkan beberapa nilai menjadi satu, seperti `X` dan `Y` untuk sebuah titik. `==` pada dua struct membandingkan semua isinya. Hasilnya `true` hanya kalau setiap bagian sama.\n\nPada contoh, `a` dan `b` punya isi yang sama, jadi baris 12 mencetak `true`. Setelah `b.Y` berubah menjadi 6, baris 14 mencetak `false`.\n\nTidak semua nilai bisa dibandingkan. Slice, yaitu deretan nilai seperti `[]int{1, 2}`, hanya boleh dibandingkan dengan `nil`. Struct yang berisi slice juga tidak bisa memakai `==`.\n\nTeks bisa dibandingkan dengan `<` dan `>`. Go memeriksa dari karakter pertama, seperti di kamus. Tetapi semua huruf besar A sampai Z datang sebelum huruf kecil, jadi `\"Zoo\" < \"ant\"` bernilai `true`.",
          en: "A struct groups several values into one, such as `X` and `Y` for a point. `==` on two structs compares everything inside them. The result is `true` only when every part is equal.\n\nIn the example, `a` and `b` have the same content, so line 12 prints `true`. After `b.Y` changes to 6, line 14 prints `false`.\n\nNot every value can be compared. A slice, a row of values such as `[]int{1, 2}`, may only be compared with `nil`. A struct that contains a slice cannot use `==` either.\n\nText can be compared with `<` and `>`. Go checks from the first character, like in a dictionary. But all uppercase letters A to Z come before the lowercase ones, so `\"Zoo\" < \"ant\"` is `true`.",
        },
        code: `package main

import "fmt"

type Point struct {
	X, Y int
}

func main() {
	a := Point{2, 5}
	b := Point{2, 5}
	fmt.Println(a == b)
	b.Y = 6
	fmt.Println(a == b)
	fmt.Println("apple" < "banana")
	fmt.Println("Zoo" < "ant")
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca kondisi, kerjakan `!` dulu, lalu perbandingan, `&&`, baru `||`. Cek apakah sisi kanan benar-benar dijalankan.\n\nKesalahan yang sering terjadi: lupa tanda kurung saat mencampur `&&` dan `||`, mengira function di sisi kanan selalu berjalan, menulis perbandingan berantai, dan lupa bahwa huruf besar dan kecil berbeda.",
          en: "When you read a condition, do `!` first, then comparisons, `&&`, and then `||`. Check whether the right side really runs.\n\nCommon mistakes: forgetting parentheses when mixing `&&` and `||`, thinking a function on the right side always runs, writing chained comparisons, and forgetting that uppercase and lowercase differ.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-operators-2-compare",
      prompt: predict,
      explanation: {
        id: "a dan b punya W dan H yang sama, jadi == memberi true. Pada Size{4, 3} angkanya sama tetapi tempatnya tertukar, jadi hasilnya false. \"Cat\" dan \"cat\" berbeda karena huruf besarnya. Pada \"car\" dan \"cat\" karakter ketiga menentukan: r datang sebelum t. 5 >= 5 benar tetapi 5 < 5 salah, sehingga && memberi false.",
        en: "a and b have the same W and H, so == gives true. In Size{4, 3} the numbers are the same but their places are swapped, so the result is false. \"Cat\" and \"cat\" differ because of the uppercase letter. For \"car\" and \"cat\" the third character decides: r comes before t. 5 >= 5 is true but 5 < 5 is false, so && gives false.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

type Size struct {
	W, H int
}

func main() {
	a := Size{3, 4}
	b := Size{3, 4}
	fmt.Println(a == b)
	fmt.Println(a == Size{4, 3})
	fmt.Println("Cat" == "cat")
	fmt.Println("car" < "cat")
	fmt.Println(5 >= 5 && 5 < 5)
}`,
      },
    },
    {
      ...base,
      id: "go-operators-2-precedence",
      prompt: { id: "Tentukan nilai setiap variabel.", en: "Find the value of each variable." },
      code: `package main

import "fmt"

func main() {
	first := true || true && false
	second := !(5 > 3) || false
	fmt.Println(first, second)
}`,
      choices: [
        {
          prompt: { id: "Nilai first", en: "Value of first" },
          options: [
            { id: "false", en: "false" },
            { id: "true", en: "true" },
            { id: "Tidak bisa di-compile", en: "Does not compile" },
          ],
        },
        {
          prompt: { id: "Nilai second", en: "Value of second" },
          options: [
            { id: "false", en: "false" },
            { id: "true", en: "true" },
            { id: "Tidak bisa di-compile", en: "Does not compile" },
          ],
        },
      ],
      explanation: {
        id: "&& dikerjakan sebelum ||, jadi first adalah true || (true && false), yaitu true. 5 > 3 benar, ! membaliknya menjadi false, dan false || false tetap false. Membaca dari kiri ke kanan saja memberi jawaban yang salah untuk first.",
        en: "&& runs before ||, so first is true || (true && false), which is true. 5 > 3 is true, ! flips it to false, and false || false is still false. Reading strictly from left to right gives the wrong answer for first.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-operators-2-short-circuit",
      prompt: predict,
      explanation: {
        id: "check mencetak nama setiap kali dijalankan. && berhenti setelah door karena hasilnya false. || berhenti setelah lamp karena hasilnya true. Hanya baris untuk c yang menjalankan kedua sisi, jadi lock dan key tercetak dan c bernilai false. light dan fan tidak pernah tercetak.",
        en: "check prints its name every time it runs. && stops after door because it gave false. || stops after lamp because it gave true. Only the line for c runs both sides, so lock and key are printed and c is false. light and fan are never printed.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func check(name string, answer bool) bool {
	fmt.Println(name)
	return answer
}

func main() {
	a := check("door", false) && check("light", true)
	b := check("lamp", true) || check("fan", false)
	c := check("lock", true) && check("key", false)
	fmt.Println(a, b, c)
}`,
      },
    },
    {
      ...base,
      id: "go-operators-2-guard",
      prompt: predict,
      explanation: {
        id: "name kosong, jadi diganti menjadi guest. stock != 0 salah, sehingga && berhenti dan pembagian dengan 0 tidak pernah dijalankan. else mencetak none. price > 10 benar, sehingga || juga berhenti sebelum pembagian, dan ask guest dicetak. \"guest\" tidak sama dengan \"Guest\" karena huruf besarnya.",
        en: "name is empty, so it is replaced with guest. stock != 0 is false, so && stops and the division by 0 never runs. The else prints none. price > 10 is true, so || also stops before the division, and ask guest is printed. \"guest\" is not equal to \"Guest\" because of the uppercase letter.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	stock := 0
	price := 12
	name := ""
	if name == "" {
		name = "guest"
	}
	if stock != 0 && price/stock > 2 {
		fmt.Println("cheap")
	} else {
		fmt.Println("none")
	}
	if price > 10 || price/stock > 2 {
		fmt.Println("ask", name)
	}
	fmt.Println(name == "Guest")
}`,
      },
    },
    {
      ...base,
      id: "go-operators-2-boxes-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Di baris 7 boxes != 0 salah, jadi && berhenti, a bernilai false, dan pembagian dengan 0 tidak dijalankan. Setelah baris 8, boxes berisi 4, sehingga 12 / 4 = 3 dan 3 > 2 benar: b bernilai true. Di baris 10 a salah dan !b juga salah, jadi c bernilai false. Di baris 11 && dikerjakan sebelum ||. !a && b benar, sehingga d bernilai true. a tidak dihitung ulang saat boxes berubah.",
        en: "On line 7 boxes != 0 is false, so && stops, a is false, and the division by 0 does not run. After line 8 boxes holds 4, so 12 / 4 = 3 and 3 > 2 is true: b is true. On line 10 a is false and !b is false too, so c is false. On line 11 && runs before ||. !a && b is true, so d is true. a is not computed again when boxes changes.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	boxes := 0
	a := boxes != 0 && 12/boxes > 2
	boxes += 4
	b := boxes != 0 && 12/boxes > 2
	c := a || !b
	d := !a && b || c
	fmt.Println(a, b, c, d)
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["a"] },
          { line: 9, visit: 1, variables: ["a", "b"] },
          { line: 10, visit: 1, variables: ["c"] },
          { line: 11, visit: 1, variables: ["d"] },
        ],
      },
    },
    {
      ...base,
      id: "go-operators-2-can-park",
      prompt: {
        id: "canPark(hours, isGuest, isFull) harus mengembalikan true hanya jika waktunya paling lama 3 jam atau orangnya tamu, dan tempat parkirnya tidak penuh. Selain itu false. hours adalah bilangan bulat 1 atau lebih. Kode ini salah. Perbaiki.",
        en: "canPark(hours, isGuest, isFull) must return true only when the time is at most 3 hours or the person is a guest, and the car park is not full. Otherwise it returns false. hours is a whole number, 1 or more. This code is wrong. Fix it.",
      },
      starter: `func canPark(hours int, isGuest, isFull bool) bool {
	return hours <= 3 || isGuest && !isFull
}`,
      solution: `func canPark(hours int, isGuest, isFull bool) bool {
	return (hours <= 3 || isGuest) && !isFull
}`,
      explanation: {
        id: "&& dikerjakan sebelum ||, jadi kode lama hanya memeriksa penuh atau tidaknya untuk tamu. Parkir sampai 3 jam selalu lolos. Tanda kurung membuat !isFull berlaku untuk kedua syarat.",
        en: "&& runs before ||, so the old code only checked whether the car park is full for guests. Parking up to 3 hours always passed. Parentheses make !isFull apply to both conditions.",
      },
      task: {
        type: "code",
        tests: [
          { call: "canPark(2, false, false)", expected: "true" },
          { call: "canPark(2, false, true)", expected: "false" },
          { call: "canPark(3, false, false)", expected: "true", hidden: true },
          { call: "canPark(4, false, false)", expected: "false", hidden: true },
          { call: "[]bool{canPark(9, true, false), canPark(9, true, true)}", expected: "[]bool{true, false}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-operators-2-text-order",
      prompt: predict,
      explanation: {
        id: "Teks dibandingkan karakter demi karakter, bukan sebagai angka. \"10\" < \"9\" true karena 1 datang sebelum 9. \"abc\" < \"ab\" false karena teks yang lebih pendek datang dulu jika awalnya sama. Huruf besar datang sebelum huruf kecil, jadi \"Z\" < \"a\" true dan \"cat\" < \"Car\" false.",
        en: "Text is compared character by character, not as a number. \"10\" < \"9\" is true because 1 comes before 9. \"abc\" < \"ab\" is false because the shorter text comes first when the start is the same. Uppercase comes before lowercase, so \"Z\" < \"a\" is true and \"cat\" < \"Car\" is false.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	fmt.Println("10" < "9")
	fmt.Println("abc" < "ab")
	fmt.Println("Z" < "a")
	fmt.Println("cat" < "Car")
}`,
      },
    },
    {
      ...base,
      id: "go-operators-2-shadowed",
      prompt: predict,
      ...varying(
        [40, 15],
        (int) => [int(30, 80), int(5, 25)],
        ([price, cut]) => ({
          explanation: {
            id: `:= di baris 9 membuat variabel price baru di dalam blok if, berisi ${price - cut}. price di luar tidak berubah, jadi baris 12 mencetak ${price}. Di if kedua, = mengubah price yang lama menjadi ${price - cut}.`,
            en: `:= on line 9 creates a new price variable inside the if block, holding ${price - cut}. The outer price does not change, so line 12 prints ${price}. In the second if, = changes the old price to ${price - cut}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	price := ${price}
	cut := ${cut}
	if cut > 0 {
		price := price - cut
		fmt.Println(price)
	}
	fmt.Println(price)
	if cut > 0 {
		price = price - cut
	}
	fmt.Println(price)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-operators-2-boundaries",
      prompt: predict,
      ...varying(
        [30, 6],
        (int) => [int(1, 40), int(2, 20)],
        ([low, width]) => ({
          explanation: {
            id: `value sama dengan high, yaitu ${low + width}. < tidak menerima angka yang sama, sedangkan <= menerimanya. Karena itu baris pertama false dan baris kedua true. value tidak berada di luar rentang, dan value < high salah sehingga ! memberi true.`,
            en: `value is equal to high, which is ${low + width}. < does not accept an equal number, while <= does. So the first line is false and the second is true. value is not outside the range, and value < high is false, so ! gives true.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	low := ${low}
	high := ${low + width}
	value := high
	fmt.Println(value > low && value < high)
	fmt.Println(value >= low && value <= high)
	fmt.Println(value < low || value > high)
	fmt.Println(!(value < high))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-operators-2-stored-result",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [5, 9],
        (int) => {
          const x = int(1, 9);
          return [x, 10 - x + int(0, 9)];
        },
        ([x, step]) => ({
          explanation: {
            id: `big dihitung saat x masih ${x}, jadi nilainya false dan tetap false walaupun x kemudian menjadi ${x + step}. both butuh keduanya true, jadi false. either cukup satu, dan x >= 10 sekarang benar. Kesalahan umum adalah mengira big ikut berubah.`,
            en: `big is computed while x is still ${x}, so it is false and stays false even when x becomes ${x + step}. both needs the two to be true, so it is false. either needs only one, and x >= 10 is now true. A common mistake is to think big changes too.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	x := ${x}
	big := x >= 10
	x += ${step}
	both := big && x >= 10
	either := big || x >= 10
	fmt.Println(both, either)
}`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["big"] },
              { line: 9, visit: 1, variables: ["x", "big", "both"] },
              { line: 10, visit: 1, variables: ["either"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-operators-2-exactly-one",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [30],
        (int) => [6 * int(1, 30)],
        ([n]) => ({
          explanation: {
            id: `${n} habis dibagi 2 dan 3, jadi even dan third true. (even || third) benar, tetapi !(even && third) salah, sehingga first false. ${n + 3} hanya habis dibagi 3, jadi kedua perbandingan berbeda dan != memberi true. Keduanya berarti "tepat satu".`,
            en: `${n} divides by both 2 and 3, so even and third are true. (even || third) is true, but !(even && third) is false, so first is false. ${n + 3} divides by 3 only, so the two comparisons differ and != gives true. Both forms mean "exactly one".`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	n := ${n}
	even := n%2 == 0
	third := n%3 == 0
	first := (even || third) && !(even && third)
	n += 3
	second := (n%2 == 0) != (n%3 == 0)
	fmt.Println(first, second)
}`,
            checkpoints: [
              { line: 9, visit: 1, variables: ["even", "third", "first"] },
              { line: 11, visit: 1, variables: ["n", "second"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-operators-2-opposite",
      prompt: {
        id: "Kondisi age >= 13 && age <= 19 memeriksa apakah seseorang remaja. Kondisi mana yang bernilai true tepat saat ia bukan remaja?",
        en: "The condition age >= 13 && age <= 19 checks whether someone is a teenager. Which condition is true exactly when the person is not a teenager?",
      },
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "age < 13 && age > 19", en: "age < 13 && age > 19" },
            { id: "age < 13 || age > 19", en: "age < 13 || age > 19" },
            { id: "age <= 13 || age >= 19", en: "age <= 13 || age >= 19" },
            { id: "!(age >= 13) && !(age <= 19)", en: "!(age >= 13) && !(age <= 19)" },
          ],
        },
      ],
      explanation: {
        id: "Saat membalik kondisi, && berubah menjadi || dan tiap perbandingan dibalik: >= menjadi <, dan <= menjadi >. Memakai && tidak pernah true, karena tidak ada umur yang di bawah 13 sekaligus di atas 19.",
        en: "When you flip a condition, && becomes || and every comparison is flipped: >= becomes <, and <= becomes >. With && it is never true, because no age is below 13 and above 19 at once.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-operators-2-implies",
      prompt: {
        id: "Kapan !paid || sent bernilai false?",
        en: "When is !paid || sent false?",
      },
      choices: [
        {
          prompt: { id: "Nilai paid dan sent", en: "Values of paid and sent" },
          options: [
            { id: "paid true, sent false", en: "paid true, sent false" },
            { id: "paid false, sent false", en: "paid false, sent false" },
            { id: "paid false, sent true", en: "paid false, sent true" },
            { id: "paid true, sent true", en: "paid true, sent true" },
          ],
        },
      ],
      explanation: {
        id: "|| bernilai false hanya jika kedua sisi false. !paid false berarti paid true, dan sisi kanan false berarti sent false. ! hanya berlaku untuk paid, bukan untuk seluruh ekspresi.",
        en: "|| is false only when both sides are false. !paid is false when paid is true, and the right side is false when sent is false. ! applies only to paid, not to the whole expression.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-operators-2-leap-year",
      prompt: {
        id: "Tulis isLeapYear(year) yang mengembalikan true jika year tahun kabisat. Tahun kabisat habis dibagi 4. Tetapi tahun yang habis dibagi 100 bukan kabisat, kecuali habis dibagi 400. year adalah bilangan bulat 1 atau lebih.",
        en: "Write isLeapYear(year), which returns true when year is a leap year. A leap year divides by 4. But a year that divides by 100 is not a leap year, unless it divides by 400. year is a whole number, 1 or more.",
      },
      starter: `func isLeapYear(year int) bool {
	return year%4 == 0
}`,
      solution: `func isLeapYear(year int) bool {
	return year%400 == 0 || (year%4 == 0 && year%100 != 0)
}`,
      explanation: {
        id: "Ada dua jalan menjadi kabisat: habis dibagi 400, atau habis dibagi 4 tetapi tidak habis dibagi 100. Kesalahan umum adalah hanya memeriksa % 4, sehingga 1900 ikut dianggap kabisat.",
        en: "There are two ways to be a leap year: divide by 400, or divide by 4 but not by 100. A common mistake is to check only % 4, which also accepts 1900.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isLeapYear(2024)", expected: "true" },
          { call: "isLeapYear(1900)", expected: "false" },
          { call: "isLeapYear(2000)", expected: "true", hidden: true },
          { call: "isLeapYear(2023)", expected: "false", hidden: true },
          { call: "isLeapYear(2100)", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-operators-2-majority",
      prompt: {
        id: "Tulis majority(a, b, c) yang mengembalikan true jika minimal dua dari tiga nilai bool itu true. Selain itu false.",
        en: "Write majority(a, b, c), which returns true when at least two of the three bool values are true. Otherwise it returns false.",
      },
      starter: `func majority(a, b, c bool) bool {
	return a && b
}`,
      solution: `func majority(a, b, c bool) bool {
	return (a && b) || (a && c) || (b && c)
}`,
      explanation: {
        id: "Ada tiga pasangan yang mungkin, dan cukup satu pasangan yang keduanya true. Hubungkan pasangan dengan ||. Memeriksa a && b saja melewatkan pasangan yang memakai c.",
        en: "There are three possible pairs, and one pair with both true is enough. Join the pairs with ||. Checking only a && b misses the pairs that use c.",
      },
      task: {
        type: "code",
        tests: [
          { call: "majority(true, true, false)", expected: "true" },
          { call: "majority(true, false, false)", expected: "false" },
          { call: "majority(true, false, true)", expected: "true", hidden: true },
          { call: "majority(false, true, true)", expected: "true", hidden: true },
          { call: "majority(false, false, false)", expected: "false", hidden: true },
        ],
      },
    },
  ],
};

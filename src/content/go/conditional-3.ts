import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "conditional-3" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional3: LevelContent = {
  lesson: {
    level: "conditional-3",
    sections: [
      {
        title: { id: "Satu nilai, banyak pilihan", en: "One value, many choices" },
        body: {
          id: "Bayangkan mesin minuman. Kamu menekan satu nomor, lalu mesin memberi minuman dengan nomor itu. `switch` bekerja mirip: ia mengambil satu nilai dan mencari `case` yang cocok.\n\nProgram memeriksa `case` dari atas ke bawah dan menjalankan isi `case` pertama yang cocok. Setelah itu program keluar dari `switch`. Isi `case` berikutnya tidak ikut berjalan, dan kamu tidak perlu menulis `break`.\n\n`default` dipakai kalau tidak ada `case` yang cocok. Sifatnya opsional.\n\nPada contoh, `choice` bernilai 2, jadi baris 11 mencetak Tea. Setelah itu program langsung ke baris 17.",
          en: "Picture a drink machine. You press one number, and the machine gives the drink with that number. `switch` works in a similar way: it takes one value and looks for the `case` that matches.\n\nThe program checks the cases from top to bottom and runs the body of the first `case` that matches. After that it leaves the `switch`. The body of the next `case` does not run, and you do not need to write `break`.\n\n`default` is used when no `case` matches. It is optional.\n\nIn the example, `choice` is 2, so line 11 prints Tea. After that the program goes straight to line 17.",
        },
        code: `package main

import "fmt"

func main() {
	choice := 2
	switch choice {
	case 1:
		fmt.Println("Water")
	case 2:
		fmt.Println("Tea")
	case 3:
		fmt.Println("Juice")
	default:
		fmt.Println("No drink")
	}
	fmt.Println("Thank you")
}`,
      },
      {
        title: { id: "Beberapa nilai dalam satu case", en: "Several values in one case" },
        body: {
          id: "Satu `case` bisa berisi beberapa nilai yang dipisah koma. `case 6, 7:` cocok kalau nilainya 6 atau 7.\n\n`case` membandingkan seperti `==`. Tipenya harus cocok, jadi `case \"6\"` untuk sebuah `int` ditolak compiler. Untuk teks, huruf besar dan kecil dibedakan. Menulis angka yang sama di dua `case` juga ditolak.\n\nPada contoh, `day` bernilai 7. Baris 11 mencetak Weekend dan baris 12 mengubah `day` menjadi 1. `switch` tidak memilih ulang, jadi Monday tidak dicetak. Baris 14 lalu mencetak 1.\n\nMenulis `case 6:` dan `case 7:` berurutan tidak mengelompokkan keduanya. `case 6:` yang kosong cocok untuk 6, lalu tidak melakukan apa pun.",
          en: "One `case` can hold several values, separated by commas. `case 6, 7:` matches when the value is 6 or 7.\n\nA `case` compares like `==`. The types must fit, so `case \"6\"` for an `int` is rejected by the compiler. For text, uppercase and lowercase are different. Writing the same number in two cases is rejected too.\n\nIn the example, `day` is 7. Line 11 prints Weekend and line 12 changes `day` to 1. The `switch` does not choose again, so Monday is not printed. Line 14 then prints 1.\n\nWriting `case 6:` and then `case 7:` does not group the two. An empty `case 6:` matches 6 and then does nothing.",
        },
        code: `package main

import "fmt"

func main() {
	day := 7
	switch day {
	case 1:
		fmt.Println("Monday")
	case 6, 7:
		fmt.Println("Weekend")
		day = 1
	}
	fmt.Println(day)
}`,
      },
      {
        title: { id: "switch tanpa nilai", en: "A switch without a value" },
        body: {
          id: "Kamu boleh menghilangkan nilai setelah `switch`. Setiap `case` lalu berisi sebuah kondisi, dan yang pertama benar akan berjalan. Hasilnya sama dengan rantai `if` dan `else if`, tetapi sering lebih mudah dibaca kalau cabangnya banyak.\n\nPada contoh, `score` bernilai 64. Baris 8 dan 10 salah, baris 12 benar, jadi C dicetak. Urutannya penting, sama seperti pada `else if`: taruh syarat yang paling ketat lebih dulu.\n\nSeperti `if`, `switch` juga bisa memakai perintah singkat, misalnya `switch rest := n % 3; rest {`.",
          en: "You may leave out the value after `switch`. Each `case` then holds a condition, and the first true one runs. The result is the same as a chain of `if` and `else if`, but it is often easier to read when there are many branches.\n\nIn the example, `score` is 64. Lines 8 and 10 are false, line 12 is true, so C is printed. The order matters, just as with `else if`: put the strictest rule first.\n\nLike `if`, a `switch` can also use a short statement, for example `switch rest := n % 3; rest {`.",
        },
        code: `package main

import "fmt"

func main() {
	score := 64
	switch {
	case score >= 90:
		fmt.Println("A")
	case score >= 70:
		fmt.Println("B")
	case score >= 60:
		fmt.Println("C")
	default:
		fmt.Println("D")
	}
}`,
      },
      {
        title: { id: "fallthrough dan default", en: "fallthrough and default" },
        body: {
          id: "Kalau kamu memang ingin lanjut ke `case` berikutnya, tulis `fallthrough` sebagai perintah terakhir di sebuah `case`. Program lalu menjalankan isi `case` di bawahnya tanpa memeriksa nilainya. Di `case` paling akhir, `fallthrough` ditolak compiler.\n\nPada contoh, `step` bernilai 2. Baris 12 mencetak Rinse. `fallthrough` di baris 13 meneruskan ke baris 15, yang mencetak Dry. `case 3` tidak punya `fallthrough`, jadi program keluar dan Fold tidak dicetak.\n\n`fallthrough` jarang dibutuhkan. Untuk mengelompokkan nilai, pakai koma.\n\n`default` boleh ditulis di mana saja. Program tetap memeriksa semua `case` dulu. `default` baru dipilih kalau tidak ada yang cocok.",
          en: "If you really want to continue with the next `case`, write `fallthrough` as the last statement of a `case`. The program then runs the body of the `case` below it without checking its value. In the very last `case`, `fallthrough` is rejected by the compiler.\n\nIn the example, `step` is 2. Line 12 prints Rinse. The `fallthrough` on line 13 continues to line 15, which prints Dry. `case 3` has no `fallthrough`, so the program leaves and Fold is not printed.\n\n`fallthrough` is rarely needed. To group values, use commas.\n\n`default` may be written anywhere. The program still checks every `case` first. `default` is chosen only when nothing matches.",
        },
        code: `package main

import "fmt"

func main() {
	step := 2
	switch step {
	case 1:
		fmt.Println("Wash")
		fallthrough
	case 2:
		fmt.Println("Rinse")
		fallthrough
	case 3:
		fmt.Println("Dry")
	case 4:
		fmt.Println("Fold")
	}
}`,
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Saat menelusuri `switch`, cari dulu nilainya. Lalu periksa `case` dari atas dan berhenti di yang pertama cocok. Kalau tidak ada nilai setelah `switch`, cari kondisi pertama yang benar.\n\nJalankan hanya isi `case` itu. Lanjut ke `case` di bawahnya hanya kalau ada `fallthrough`. Setelah itu lanjutkan ke baris setelah kurung kurawal penutup.\n\nMengubah variabel di dalam `case` tidak membuat `switch` memilih ulang. Kesalahan yang sering terjadi adalah mengira isi `case` berikutnya ikut berjalan, atau mengira `case` kosong berbagi isi dengan `case` di bawahnya.",
          en: "When you trace a `switch`, find the value first. Then check the cases from the top and stop at the first one that matches. When there is no value after `switch`, look for the first condition that is true.\n\nRun only the body of that `case`. Continue with the `case` below it only when there is a `fallthrough`. After that, go on with the line after the closing brace.\n\nChanging a variable inside a `case` does not make the `switch` choose again. Common mistakes are thinking that the next `case` runs too, or that an empty `case` shares the body of the `case` below it.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-conditional-3-weekday",
      prompt: predict,
      explanation: {
        id: "case 2 cocok, jadi Tue dicetak dan day menjadi 3. Setelah isi case itu selesai, program keluar dari switch. case 3 tidak diperiksa lagi walaupun day sekarang 3. Baris terakhir memakai nilai baru dan mencetak Done 3.",
        en: "case 2 matches, so Tue is printed and day becomes 3. When the body of that case ends, the program leaves the switch. case 3 is not checked anymore even though day is now 3. The last print uses the new value and shows Done 3.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	day := 2
	switch day {
	case 1:
		fmt.Println("Mon")
	case 2:
		fmt.Println("Tue")
		day = 3
	case 3:
		fmt.Println("Wed")
	default:
		fmt.Println("Other")
	}
	fmt.Println("Done", day)
}`,
      },
    },
    {
      ...base,
      id: "go-conditional-3-text",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	order := "Tea"
	switch order {
	case "tea":
		fmt.Println("hot")
	case "T", "Te":
		fmt.Println("short")
	default:
		fmt.Println("unknown")
	}
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "hot", en: "hot" },
            { id: "short", en: "short" },
            { id: "unknown", en: "unknown" },
            { id: "hot, lalu unknown", en: "hot, then unknown" },
          ],
        },
      ],
      explanation: {
        id: "case membandingkan seluruh teks seperti ==. \"Tea\" berbeda dengan \"tea\" karena huruf besarnya, dan juga tidak sama dengan \"T\" atau \"Te\". Karena tidak ada case yang cocok, default berjalan.",
        en: "A case compares the whole text like ==. \"Tea\" differs from \"tea\" because of the uppercase letter, and it is not equal to \"T\" or \"Te\" either. No case matches, so default runs.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-conditional-3-month",
      prompt: fill,
      explanation: {
        id: "month bernilai 11, dan 11 ada di case 4, 6, 9, 11, jadi isi itu berjalan. Tepat setelah baris 14, note masih \"long\" karena baris 15 belum dijalankan. Baris 17 berada di luar switch dan menambah days menjadi 31.",
        en: "month is 11, and 11 is in case 4, 6, 9, 11, so that body runs. Right after line 14, note is still \"long\" because line 15 has not run yet. Line 17 is outside the switch and raises days to 31.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	month := 11
	days := 31
	note := "long"
	switch month {
	case 2:
		days = 28
		note = "shortest"
	case 4, 6, 9, 11:
		days = 30
		note = "short"
	}
	days = days + 1
	fmt.Println(days, note)
}`,
        checkpoints: [
          { line: 14, visit: 1, variables: ["days", "note"] },
          { line: 15, visit: 1, variables: ["days", "note"] },
          { line: 17, visit: 1, variables: ["days", "note"] },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-3-fallthrough",
      prompt: predict,
      explanation: {
        id: "15 > 20 salah dan 15 > 10 benar, jadi medium dicetak dan x menjadi 5. fallthrough menjalankan isi case berikutnya tanpa memeriksa x > 100, jadi next dicetak. case itu tidak punya fallthrough, sehingga switch selesai. small tidak dicetak walaupun x < 10 sekarang benar.",
        en: "15 > 20 is false and 15 > 10 is true, so medium is printed and x becomes 5. fallthrough runs the body of the next case without checking x > 100, so next is printed. That case has no fallthrough, so the switch ends. small is not printed even though x < 10 is true now.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	x := 15
	switch {
	case x > 20:
		fmt.Println("large")
	case x > 10:
		fmt.Println("medium")
		x = 5
		fallthrough
	case x > 100:
		fmt.Println("next")
	case x < 10:
		fmt.Println("small")
	default:
		fmt.Println("other")
	}
	fmt.Println(x)
}`,
      },
    },
    {
      ...base,
      id: "go-conditional-3-tier",
      prompt: fill,
      explanation: {
        id: "tier bernilai 2, jadi case 3 dilewati dan total menjadi 4 + 30 = 34. fallthrough di baris 14 menjalankan juga isi case 1, sehingga total menjadi 39. case 1 tidak punya fallthrough, jadi default tidak berjalan. Terakhir total dikali 2 menjadi 78.",
        en: "tier is 2, so case 3 is skipped and total becomes 4 + 30 = 34. The fallthrough on line 14 runs the body of case 1 as well, so total becomes 39. case 1 has no fallthrough, so default does not run. Finally total is doubled to 78.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	total := 4
	tier := 2
	switch tier {
	case 3:
		total += 100
		fallthrough
	case 2:
		total += 30
		fallthrough
	case 1:
		total += 5
	default:
		total = -1
	}
	total = total * 2
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 13, visit: 1, variables: ["total"] },
          { line: 16, visit: 1, variables: ["total"] },
          { line: 20, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-3-shipping",
      prompt: {
        id: "Perbaiki shippingCost(zone). Ongkos untuk zona \"A\" dan \"B\" adalah 9, zona \"C\" adalah 16, dan zona \"D\" adalah 35. Teks lain menghasilkan -1. Huruf kecil dihitung sebagai teks lain.",
        en: "Fix shippingCost(zone). Zones \"A\" and \"B\" cost 9, zone \"C\" costs 16 and zone \"D\" costs 35. Any other text gives -1. Lowercase letters count as other text.",
      },
      starter: `func shippingCost(zone string) int {
	switch zone {
	case "A":
	case "B":
		return 9
	case "C":
		return 16
	default:
		return 35
	}
	return -1
}`,
      solution: `func shippingCost(zone string) int {
	switch zone {
	case "A", "B":
		return 9
	case "C":
		return 16
	case "D":
		return 35
	}
	return -1
}`,
      explanation: {
        id: "case \"A\" yang kosong cocok untuk \"A\" lalu tidak melakukan apa pun, jadi program sampai ke return -1. Gabungkan dengan koma: case \"A\", \"B\". default menangkap semua teks yang belum cocok, jadi 35 harus pindah ke case \"D\".",
        en: "The empty case \"A\" matches \"A\" and then does nothing, so the program reaches return -1. Join the two with a comma: case \"A\", \"B\". default catches every text that has not matched, so 35 has to move to case \"D\".",
      },
      task: {
        type: "code",
        tests: [
          { call: 'shippingCost("A")', expected: "9" },
          { call: 'shippingCost("C")', expected: "16" },
          { call: '[]int{shippingCost("B"), shippingCost("D")}', expected: "[]int{9, 35}", hidden: true },
          { call: '[]int{shippingCost("E"), shippingCost("")}', expected: "[]int{-1, -1}", hidden: true },
          { call: 'shippingCost("a")', expected: "-1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-3-no-match",
      prompt: predict,
      ...varying(
        6,
        (int) => int(4, 40),
        (status) => ({
          explanation: {
            id: `Tidak ada case yang bernilai ${status} dan tidak ada default, jadi switch tidak melakukan apa pun. Itu bukan error. label tetap "unset".`,
            en: `No case has the value ${status} and there is no default, so the switch does nothing. That is not an error. label stays "unset".`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	status := ${status}
	label := "unset"
	switch status {
	case 1:
		label = "new"
	case 2:
		label = "sent"
	case 3:
		label = "done"
	}
	fmt.Println(label, status)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-conditional-3-remainder",
      prompt: predict,
      ...varying(
        11,
        (int) => int(3, 40),
        (q) => {
          const id = 3 * q + 2;
          return {
            explanation: {
              id: `Perintah singkat mengisi rest dengan ${id} % 3 = 2, lalu switch membandingkan rest, bukan id. Jadi case 2 yang berjalan.`,
              en: `The short statement sets rest to ${id} % 3 = 2, and then the switch compares rest, not id. So case 2 runs.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	id := ${id}
	switch rest := id % 3; rest {
	case 0:
		fmt.Println("red team", id)
	case 1:
		fmt.Println("green team", id)
	case 2:
		fmt.Println("blue team", id)
	default:
		fmt.Println("no team", id)
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-conditional-3-default-fallthrough",
      prompt: predict,
      ...varying(
        24,
        (int) => int(10, 50),
        (x) => ({
          explanation: {
            id: `Tidak ada case yang bernilai ${x}, jadi default berjalan walaupun letaknya di tengah. fallthrough di akhirnya menjalankan isi case 2 tanpa memeriksa nilainya. case 2 tidak punya fallthrough, jadi three tidak dicetak.`,
            en: `No case has the value ${x}, so default runs even though it sits in the middle. The fallthrough at its end runs the body of case 2 without checking its value. case 2 has no fallthrough, so three is not printed.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	x := ${x}
	switch x {
	case 1:
		fmt.Println("one")
	default:
		fmt.Println("other", x)
		fallthrough
	case 2:
		fmt.Println("two")
	case 3:
		fmt.Println("three")
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-conditional-3-two-switches",
      prompt: fill,
      ...varying(
        14,
        (int) => int(1, 40),
        (score) => ({
          explanation: {
            id: `switch pertama masuk di case 1: score menjadi ${score + 5} dan stage menjadi 2. switch kedua adalah pemeriksaan baru yang membaca stage sekarang, yaitu 2, sehingga score menjadi ${(score + 5) * 2}.`,
            en: `The first switch enters case 1: score becomes ${score + 5} and stage becomes 2. The second switch is a new check that reads the current stage, 2, so score becomes ${(score + 5) * 2}.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	stage := 1
	score := ${score}
	switch stage {
	case 1:
		score = score + 5
		stage = 2
	case 2:
		score = 0
	}
	switch stage {
	case 1:
		score = -1
	case 2:
		score = score * 2
	}
	fmt.Println(score)
}`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["score", "stage"] },
              { line: 19, visit: 1, variables: ["score", "stage"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-conditional-3-into-default",
      prompt: fill,
      ...varying(
        4,
        (int) => int(1, 30),
        (cost) => ({
          explanation: {
            id: `Program masuk di case "b" dan cost menjadi ${cost + 8}. fallthrough membawa eksekusi ke default walaupun sudah ada case yang cocok, sehingga cost menjadi ${(cost + 8) * 2}. Setelah switch, cost menjadi ${(cost + 8) * 2 - 1}.`,
            en: `The program enters case "b" and cost becomes ${cost + 8}. The fallthrough carries execution into default even though a case matched, so cost becomes ${(cost + 8) * 2}. After the switch, cost becomes ${(cost + 8) * 2 - 1}.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	cost := ${cost}
	kind := "b"
	switch kind {
	case "a":
		cost = cost + 100
	case "b":
		cost = cost + 8
		fallthrough
	default:
		cost = cost * 2
	}
	cost = cost - 1
	fmt.Println(cost)
}`,
            checkpoints: [
              { line: 12, visit: 1, variables: ["cost"] },
              { line: 15, visit: 1, variables: ["cost"] },
              { line: 17, visit: 1, variables: ["cost"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-conditional-3-default-first",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	floor := 3
	switch floor {
	default:
		fmt.Println("Lobby")
		fallthrough
	case 3:
		fmt.Println("Office")
	}
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "Office", en: "Office" },
            { id: "Lobby", en: "Lobby" },
            { id: "Lobby, lalu Office", en: "Lobby, then Office" },
            { id: "Office, lalu Lobby", en: "Office, then Lobby" },
          ],
        },
      ],
      explanation: {
        id: "Semua case diperiksa dulu, walaupun default ditulis paling atas. case 3 cocok, jadi program masuk di situ. default tidak dijalankan, jadi fallthrough di dalamnya tidak berpengaruh.",
        en: "All cases are checked first, even when default is written at the top. case 3 matches, so the program enters there. default does not run, so the fallthrough inside it has no effect.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-conditional-3-condition-order",
      prompt: {
        id: "n adalah int. Untuk nilai n yang mana kode ini mencetak big?",
        en: "n is an int. For which value of n does this code print big?",
      },
      code: `package main

import "fmt"

func show(n int) {
	switch {
	case n%2 == 0:
		fmt.Println("even")
	case n > 10:
		fmt.Println("big")
	default:
		fmt.Println("other")
	}
}

func main() {
	show(1)
}`,
      choices: [
        {
          prompt: { id: "Nilai n", en: "Value of n" },
          options: [
            { id: "14", en: "14" },
            { id: "17", en: "17" },
            { id: "6", en: "6" },
            { id: "9", en: "9" },
          ],
        },
      ],
      explanation: {
        id: "big butuh kondisi pertama salah dan kondisi kedua benar: ganjil dan lebih dari 10, yaitu 17. 14 juga lebih dari 10, tetapi genap, jadi sudah diambil case pertama.",
        en: "big needs the first condition false and the second true: odd and above 10, which is 17. 14 is also above 10, but it is even, so the first case takes it.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-conditional-3-days-in-month",
      prompt: {
        id: "Lengkapi daysInMonth(month) memakai switch. Bulan 2 menghasilkan 28. Bulan 4, 6, 9, dan 11 menghasilkan 30. Bulan lain dari 1 sampai 12 menghasilkan 31. Angka di luar 1 sampai 12 menghasilkan -1. month adalah int.",
        en: "Complete daysInMonth(month) with a switch. Month 2 gives 28. Months 4, 6, 9 and 11 give 30. The other months from 1 to 12 give 31. A number outside 1 to 12 gives -1. month is an int.",
      },
      starter: `func daysInMonth(month int) int {
	return 31
}`,
      solution: `func daysInMonth(month int) int {
	switch month {
	case 2:
		return 28
	case 4, 6, 9, 11:
		return 30
	case 1, 3, 5, 7, 8, 10, 12:
		return 31
	}
	return -1
}`,
      explanation: {
        id: "Gabungkan bulan yang hasilnya sama dengan koma. Bulan 31 hari perlu case sendiri, supaya angka yang tidak sah jatuh ke return -1 setelah switch.",
        en: "Join months with the same result with commas. The 31 day months need their own case, so that invalid numbers reach the return -1 after the switch.",
      },
      task: {
        type: "code",
        tests: [
          { call: "daysInMonth(2)", expected: "28" },
          { call: "daysInMonth(9)", expected: "30" },
          { call: "[]int{daysInMonth(1), daysInMonth(7), daysInMonth(8), daysInMonth(12)}", expected: "[]int{31, 31, 31, 31}", hidden: true },
          { call: "[]int{daysInMonth(4), daysInMonth(6), daysInMonth(11)}", expected: "[]int{30, 30, 30}", hidden: true },
          { call: "[]int{daysInMonth(0), daysInMonth(13), daysInMonth(-2)}", expected: "[]int{-1, -1, -1}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-conditional-3-apply-command",
      prompt: {
        id: "Lengkapi applyCommand(command, count) memakai switch. \"add\" menghasilkan count + 1. \"sub\" menghasilkan count - 1, tetapi tidak boleh di bawah 0. \"double\" menghasilkan count * 2. \"reset\" menghasilkan 0. Perintah lain menghasilkan count tanpa perubahan. count adalah int 0 atau lebih.",
        en: "Complete applyCommand(command, count) with a switch. \"add\" gives count + 1. \"sub\" gives count - 1, but never below 0. \"double\" gives count * 2. \"reset\" gives 0. Any other command gives count unchanged. count is an int, 0 or more.",
      },
      starter: `func applyCommand(command string, count int) int {
	return count
}`,
      solution: `func applyCommand(command string, count int) int {
	switch command {
	case "add":
		return count + 1
	case "sub":
		if count > 0 {
			return count - 1
		}
		return 0
	case "double":
		return count * 2
	case "reset":
		return 0
	}
	return count
}`,
      explanation: {
        id: "Satu case boleh berisi if. Di sini \"sub\" harus berhenti di 0. Perintah yang tidak dikenal tidak cocok dengan case mana pun, jadi sampai ke return count.",
        en: "A case may contain an if. Here \"sub\" has to stop at 0. An unknown command matches no case, so it reaches return count.",
      },
      task: {
        type: "code",
        tests: [
          { call: "applyCommand(\"add\", 4)", expected: "5" },
          { call: "applyCommand(\"double\", 6)", expected: "12" },
          { call: "[]int{applyCommand(\"sub\", 3), applyCommand(\"sub\", 0)}", expected: "[]int{2, 0}", hidden: true },
          { call: "applyCommand(\"reset\", 9)", expected: "0", hidden: true },
          { call: "[]int{applyCommand(\"jump\", 7), applyCommand(\"ADD\", 7)}", expected: "[]int{7, 7}", hidden: true },
        ],
      },
    },
  ],
};

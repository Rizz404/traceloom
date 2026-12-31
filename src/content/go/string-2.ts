import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "string-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const string2: LevelContent = {
  lesson: {
    level: "string-2",
    sections: [
      {
        title: { id: "Merangkai string baru", en: "Building a new string" },
        body: {
          id: "Bayangkan kamu membuat gelang manik-manik. Kamu mulai dari tali kosong dan menambah manik satu per satu. Di program, tali kosong itu adalah `\"\"`.\n\nKarena string tidak bisa diubah, `result += x` membuat string baru berisi isi lama ditambah `x`, lalu menyimpannya di `result`. Saat meloop string, `ch` adalah rune, jadi ubah dulu dengan `string(ch)`. Posisi menentukan urutan: `back = string(ch) + back` menaruh karakter di depan, sehingga hasilnya terbalik.\n\n`strings.Builder` mengumpulkan potongan teks. `WriteRune` dan `WriteString` menambah di belakang, dan `String()` memberi hasilnya. Ini lebih efisien daripada `+=` di loop yang panjang. Di program bawah, baris 16 mencetak `cat tac`.",
          en: "Imagine making a bead bracelet. You start with an empty thread and add beads one at a time. In a program, the empty thread is `\"\"`.\n\nBecause a string cannot be changed, `result += x` makes a new string holding the old content plus `x`, then stores it in `result`. When you loop over a string, `ch` is a rune, so convert it with `string(ch)`. The position decides the order: `back = string(ch) + back` puts the character in front, so the result is reversed.\n\n`strings.Builder` collects pieces of text. `WriteRune` and `WriteString` add at the back, and `String()` gives the result. This is more efficient than `+=` in a long loop. In the program below, line 16 prints `cat tac`.",
        },
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	var same strings.Builder
	back := ""
	for _, ch := range "cat" {
		same.WriteRune(ch)
		back = string(ch) + back
	}

	fmt.Println(same.String(), back)
}`,
      },
      {
        title: { id: "Split dan Join", en: "Split and Join" },
        body: {
          id: "`strings.Split(text, sep)` memotong string menjadi slice. `strings.Join(parts, sep)` menggabungkan slice berisi string menjadi satu string.\n\n`strings.Split(text, \" \")` memotong di setiap spasi. `strings.Fields(text)` memberi daftar kata dan mengabaikan spasi berlebih. Pada `Join`, pemisah hanya muncul di antara bagian, tidak di awal atau akhir.\n\nDi program ini, setiap kata diubah dengan `ToUpper`, lalu disimpan kembali ke index yang sama sebelum digabung.",
          en: "`strings.Split(text, sep)` cuts a string into a slice. `strings.Join(parts, sep)` glues a slice of strings into one string.\n\n`strings.Split(text, \" \")` cuts at every space. `strings.Fields(text)` gives the words and ignores extra spaces. With `Join`, the separator appears only between parts, never at the start or end.\n\nIn this program, every word is changed with `ToUpper` and stored back at the same index before joining.",
        },
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	parts := strings.Split("one two three", " ")
	for i := range parts {
		parts[i] = strings.ToUpper(parts[i])
	}
	fmt.Println(strings.Join(parts, ", "))
}`,
      },
      {
        title: { id: "Membalik dan mengecek palindrome", en: "Reversing and checking palindromes" },
        body: {
          id: "Palindrome adalah teks yang sama dibaca dari dua arah, seperti `level`. Salah satu cara mengeceknya: balik teksnya, lalu bandingkan dengan aslinya. Go tidak punya function bawaan untuk membalik string, jadi kita menulisnya sendiri.\n\n`[]rune(text)` memberi slice karakter yang bisa diubah. Dua index bergerak dari kedua ujung dan menukar isinya. `r[i], r[j] = r[j], r[i]` menukar dua nilai dalam satu baris, dan `string(r)` mengubahnya kembali menjadi string.\n\nTanda `==` membandingkan isi string. Huruf besar berbeda dari huruf kecil, jadi `Level` perlu diubah dulu dengan `strings.ToLower`. Di program bawah, baris 18 mencetak `false`, lalu baris 20 mencetak `true`.",
          en: "A palindrome is a text that reads the same in both directions, like `level`. One way to check: reverse the text and compare it with the original. Go has no built-in function that reverses a string, so we write one.\n\n`[]rune(text)` gives a slice of characters that can be changed. Two indexes move in from both ends and swap the contents. `r[i], r[j] = r[j], r[i]` swaps two values in one line, and `string(r)` turns them back into a string.\n\n`==` compares the contents of strings. Uppercase differs from lowercase, so `Level` needs `strings.ToLower` first. In the program below, line 18 prints `false`, and line 20 prints `true`.",
        },
        code: `package main

import (
	"fmt"
	"strings"
)

func reverse(text string) string {
	r := []rune(text)
	for i, j := 0, len(r)-1; i < j; i, j = i+1, j-1 {
		r[i], r[j] = r[j], r[i]
	}
	return string(r)
}

func main() {
	word := "Level"
	fmt.Println(reverse(word) == word)
	low := strings.ToLower(word)
	fmt.Println(reverse(low) == low)
}`,
      },
      {
        title: { id: "Membandingkan urutan string", en: "Comparing string order" },
        body: {
          id: "`<` dan `>` pada string membandingkan byte dari kiri ke kanan. Perbandingan selesai pada byte pertama yang berbeda. Kalau satu string habis lebih dulu, yang lebih pendek dianggap lebih kecil.\n\nAkibatnya, `\"10\" < \"9\"` bernilai `true`, karena `1` lebih kecil dari `9`. Kalau kamu ingin nilai angkanya, ubah dengan `strconv.Atoi`. Function ini mengembalikan dua nilai: angka dan error. Tanda `_` membuang error, yang aman di sini karena teksnya pasti angka.\n\nHuruf besar Latin punya kode lebih kecil dari huruf kecil. Jadi `\"Zoo\" < \"ant\"` juga `true`.",
          en: "`<` and `>` on strings compare bytes from left to right. The comparison ends at the first byte that differs. If one string runs out first, the shorter one counts as smaller.\n\nSo `\"10\" < \"9\"` is `true`, because `1` is smaller than `9`. If you want the numeric values, convert with `strconv.Atoi`. It returns two values: the number and an error. The `_` throws the error away, which is safe here because the text is surely a number.\n\nLatin uppercase letters have smaller codes than lowercase ones. So `\"Zoo\" < \"ant\"` is also `true`.",
        },
        code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	fmt.Println("10" < "9")
	a, _ := strconv.Atoi("10")
	b, _ := strconv.Atoi("9")
	fmt.Println(a < b)
	fmt.Println("Zoo" < "ant")
	fmt.Println("car" < "cart")
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Perhatikan sisi mana karakter baru ditempel.\n\nCek pemisah pada `Split` dan `Join`. `strings.Join(parts, \"\")` menyambung tanpa jarak, sedangkan `strings.Join(parts, \" \")` memberi spasi.\n\nPakai `==` untuk kesamaan isi dan `<` untuk urutan. Samakan huruf besar kecilnya kalau perbedaan itu tidak penting.",
          en: "Watch which side a new character is attached to.\n\nCheck the separator in `Split` and `Join`. `strings.Join(parts, \"\")` joins without a gap, while `strings.Join(parts, \" \")` puts spaces in between.\n\nUse `==` for equal contents and `<` for order. Make the letter case the same when that difference does not matter.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-string-2-build-reverse",
      prompt: fill,
      explanation: {
        id: "Setiap karakter baru diletakkan di depan `result`, bukan di belakang. Jadi urutannya terbalik: m, lalu am, lalu pam.",
        en: "Each new character goes in front of `result`, not behind it. So the order is reversed: m, then am, then pam.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	word := "map"
	result := ""
	for _, ch := range word {
		result = string(ch) + result
	}
	fmt.Println(result)
}`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["result"] },
          { line: 9, visit: 2, variables: ["result"] },
          { line: 9, visit: 3, variables: ["result"] },
        ],
      },
    },
    {
      ...base,
      id: "go-string-2-split-join",
      prompt: predict,
      explanation: {
        id: "`Split` dengan `\"-\"` memotong di setiap tanda hubung dan menghasilkan tiga bagian. `Join` hanya menaruh pemisah di antara bagian, tidak di ujung. String `date` sendiri tidak berubah.",
        en: "`Split` with `\"-\"` cuts at every hyphen and gives three parts. `Join` puts the separator only between parts, not at the ends. The string `date` itself does not change.",
      },
      task: {
        type: "output",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	date := "2027-01-15"
	parts := strings.Split(date, "-")
	fmt.Println(len(parts))
	fmt.Println(strings.Join(parts, "/"))
	fmt.Println(strings.Join(parts, ""))
	fmt.Println(date)
}`,
      },
    },
    {
      ...base,
      id: "go-string-2-order",
      prompt: { id: "Apa hasil tiap perbandingan?", en: "What is the result of each comparison?" },
      code: `package main

import "fmt"

func main() {
	fmt.Println("20" < "9")
	fmt.Println("mango" < "Zebra")
}`,
      choices: [
        {
          prompt: { id: "Baris 6", en: "Line 6" },
          options: [
            { id: "false", en: "false" },
            { id: "true", en: "true" },
            { id: "Error kompilasi", en: "Compile error" },
          ],
        },
        {
          prompt: { id: "Baris 7", en: "Line 7" },
          options: [
            { id: "false", en: "false" },
            { id: "true", en: "true" },
            { id: "Error kompilasi", en: "Compile error" },
          ],
        },
      ],
      explanation: {
        id: "String dibandingkan byte demi byte memakai kode karakter. `2` lebih kecil dari `9`, jadi baris 6 mencetak `true`. Huruf besar Latin berada sebelum huruf kecil, sehingga `\"mango\"` tidak lebih kecil dari `\"Zebra\"` dan baris 7 mencetak `false`.",
        en: "Strings are compared byte by byte using character codes. `2` is smaller than `9`, so line 6 prints `true`. Latin uppercase letters come before lowercase ones, so `\"mango\"` is not smaller than `\"Zebra\"` and line 7 prints `false`.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-string-2-palindrome-trace",
      prompt: fill,
      explanation: {
        id: "`left` dan `right` bergerak ke tengah. Pasangan pertama sama (m dan m). Pasangan kedua berbeda (a dan o), jadi `ok` menjadi `false` dan `break` menghentikan loop sebelum `left` dan `right` berubah lagi.",
        en: "`left` and `right` move toward the middle. The first pair matches (m and m). The second pair differs (a and o), so `ok` becomes `false` and `break` ends the loop before `left` and `right` change again.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	word := "madom"
	left := 0
	right := len(word) - 1
	ok := true
	for left < right {
		if word[left] != word[right] {
			ok = false
			break
		}
		left++
		right--
	}
	fmt.Println(ok)
}`,
        checkpoints: [
          { line: 16, visit: 1, variables: ["left", "right", "ok"] },
          { line: 12, visit: 1, variables: ["left", "right", "ok"] },
          { line: 18, visit: 1, variables: ["left", "right", "ok"] },
        ],
      },
    },
    {
      ...base,
      id: "go-string-2-reverse-words",
      prompt: {
        id: "`strings.TrimSpace` membuang spasi di awal dan akhir string. Tulis semua output program, satu baris per fmt.Println().",
        en: "`strings.TrimSpace` removes the spaces at the start and end of a string. Write everything the program prints, one line per fmt.Println().",
      },
      explanation: {
        id: "Loop pertama membaca slice kata dari belakang, jadi hanya urutan kata yang terbalik. Setiap kata diikuti satu spasi, termasuk yang terakhir, lalu `TrimSpace` membuang spasi di ujung. Loop kedua membalik semua karakter, termasuk huruf di dalam setiap kata. `text` sendiri tidak berubah.",
        en: "The first loop reads the slice of words from the back, so only the word order is reversed. Every word is followed by a space, the last one too, and `TrimSpace` removes the space at the end. The second loop reverses every character, including the letters inside each word. `text` itself does not change.",
      },
      task: {
        type: "output",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	text := "you are ok"
	words := strings.Fields(text)
	var result strings.Builder
	for i := len(words) - 1; i >= 0; i-- {
		result.WriteString(words[i])
		result.WriteString(" ")
	}
	fmt.Println(strings.TrimSpace(result.String()))
	back := ""
	for _, ch := range text {
		back = string(ch) + back
	}
	fmt.Println(back)
	fmt.Println(text)
}`,
      },
    },
    {
      ...base,
      id: "go-string-2-is-palindrome",
      prompt: {
        id: "`isPalindrome(text)` harus mengembalikan `true` jika `text` sama dibaca dari depan dan belakang. Abaikan spasi dan perbedaan huruf besar dan kecil. `text` hanya berisi huruf Latin dan spasi, dan boleh kosong (hasilnya `true`). Package `strings` bisa langsung dipakai. Kode ini hanya membandingkan apa adanya. Perbaiki.",
        en: "`isPalindrome(text)` must return `true` when `text` reads the same forwards and backwards. Ignore spaces and the difference between uppercase and lowercase. `text` holds only Latin letters and spaces, and may be empty (the result is `true`). You can use the `strings` package. This code compares it as it is. Fix it.",
      },
      starter: `func isPalindrome(text string) bool {
	back := ""
	for _, ch := range text {
		back = string(ch) + back
	}
	return back == text
}`,
      solution: `func isPalindrome(text string) bool {
	clean := strings.ReplaceAll(strings.ToLower(text), " ", "")
	back := ""
	for _, ch := range clean {
		back = string(ch) + back
	}
	return back == clean
}`,
      explanation: {
        id: "Bersihkan dulu string-nya: ubah ke huruf kecil dengan `ToLower` dan buang spasi dengan `ReplaceAll`. Baru bandingkan dengan versi terbaliknya. Lupa memakai versi bersih di salah satu sisi adalah kesalahan yang sering terjadi.",
        en: "Clean the string first: make it lowercase with `ToLower` and remove spaces with `ReplaceAll`. Then compare it with its reverse. Forgetting to use the clean version on one side is a common mistake.",
      },
      task: {
        type: "code",
        tests: [
          { call: `isPalindrome("Level")`, expected: "true" },
          { call: `isPalindrome("hello")`, expected: "false" },
          { call: `isPalindrome("nurses run")`, expected: "true", hidden: true },
          { call: `isPalindrome("")`, expected: "true", hidden: true },
          { call: `isPalindrome("ab ca")`, expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-string-2-both-sides",
      prompt: fill,
      ...varying(
        [2, 2, 0, 1],
        (int) => [int(0, 2), int(0, 2), int(0, 2), int(0, 2)],
        ([w, x, y, z]) => {
          const [a, b, c, d] = ["abc"[w], "def"[x], "mno"[y], "rst"[z]];
          return {
            explanation: {
              id: `Saat \`i\` genap karakter ditempel di belakang, saat \`i\` ganjil di depan. Jadi \`result\` berubah menjadi ${a}, lalu ${b}${a}, lalu ${b}${a}${c}, lalu ${d}${b}${a}${c}.`,
              en: `When \`i\` is even the character goes to the back, when \`i\` is odd to the front. So \`result\` becomes ${a}, then ${b}${a}, then ${b}${a}${c}, then ${d}${b}${a}${c}.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

func main() {
	word := "${a}${b}${c}${d}"
	result := ""
	for i := 0; i < len(word); i++ {
		if i%2 == 0 {
			result = result + string(word[i])
		} else {
			result = string(word[i]) + result
		}
	}
	fmt.Println(result)
}`,
              checkpoints: [
                { line: 10, visit: 1, variables: ["result"] },
                { line: 12, visit: 1, variables: ["result"] },
                { line: 10, visit: 2, variables: ["result"] },
                { line: 12, visit: 2, variables: ["result"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-string-2-trailing-comma",
      prompt: predict,
      ...varying(
        [0, 2, 2],
        (int) => [int(0, 2), int(0, 2), int(0, 2)],
        ([x, y, z]) => {
          const [a, b, c] = [["red", "tan", "sky"][x], ["tea", "jam", "oil"][y], ["cup", "pan", "box"][z]];
          return {
            explanation: {
              id: `Setiap putaran menambah kata dan satu koma, jadi ada koma sisa di ujung. \`line[:len(line)-1]\` membuang satu byte terakhir itu. \`strings.Join\` hanya menaruh pemisah di antara bagian, sehingga tidak ada " + " di awal atau akhir.`,
              en: `Each round adds a word and a comma, so one comma is left at the end. \`line[:len(line)-1]\` drops that last byte. \`strings.Join\` puts the separator only between parts, so there is no " + " at the start or end.`,
            },
            task: {
              type: "output",
              code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	words := []string{"${a}", "${b}", "${c}"}
	line := ""
	for _, word := range words {
		line += word + ","
	}
	fmt.Println(line)
	fmt.Println(line[:len(line)-1])
	fmt.Println(strings.Join(words, " + "))
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-string-2-empty-parts",
      prompt: predict,
      ...varying(
        [3, 3],
        (int) => [int(0, 5), int(0, 5)],
        ([x, y]) => {
          const a = ["ab", "cd", "ef", "gh", "ij", "kl"][x];
          const b = ["mn", "op", "qr", "st", "uv", "wx"][y];
          return {
            explanation: {
              id: `\`strings.Split\` memotong di setiap koma. Koma di awal, koma di akhir, dan dua koma berurutan menghasilkan string kosong. Jadi ada 5 bagian, bukan 2: kosong, ${a}, kosong, ${b}, kosong.`,
              en: `\`strings.Split\` cuts at every comma. A comma at the start, a comma at the end and two commas in a row give empty strings. So there are 5 parts, not 2: empty, ${a}, empty, ${b}, empty.`,
            },
            task: {
              type: "output",
              code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	text := ",${a},,${b},"
	parts := strings.Split(text, ",")
	fmt.Println(len(parts))
	fmt.Println(strings.Join(parts, "|"))
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-string-2-largest-text",
      prompt: fill,
      ...varying(
        [6, 18, 2],
        (int) => [int(6, 9), int(10, 59), int(2, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`values\` berisi string, jadi \`>\` membandingkan byte, bukan nilai angka. \`"${a}"\` lebih besar dari \`"${b}"\` karena ${a} lebih besar dari ${String(b)[0]}. \`"${c}"\` tidak mengalahkan \`"${a}"\`. Sebagai angka, ${b} tetap lebih besar, sehingga baris terakhir mencetak \`true\`.`,
            en: `\`values\` holds strings, so \`>\` compares bytes, not numbers. \`"${a}"\` is greater than \`"${b}"\` because ${a} is greater than ${String(b)[0]}. \`"${c}"\` does not beat \`"${a}"\`. As numbers, ${b} is still larger, so the last line prints \`true\`.`,
          },
          task: {
            type: "trace",
            code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	values := []string{"${b}", "${a}", "${c}"}
	best := values[0]
	for i := 1; i < len(values); i++ {
		if values[i] > best {
			best = values[i]
		}
	}
	fmt.Println(best)
	first, _ := strconv.Atoi(values[0])
	top, _ := strconv.Atoi(best)
	fmt.Println(first > top)
}`,
            checkpoints: [
              { line: 12, visit: 1, variables: ["i", "best"] },
              { line: 13, visit: 1, variables: ["i", "best"] },
              { line: 12, visit: 2, variables: ["i", "best"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-string-2-prefix-order",
      prompt: { id: "Apa hasil tiap perbandingan?", en: "What is the result of each comparison?" },
      code: `package main

import "fmt"

func main() {
	fmt.Println("sun" < "sunday")
	fmt.Println("b" < "apple")
}`,
      choices: [
        {
          prompt: { id: "Baris 6", en: "Line 6" },
          options: [
            { id: "false", en: "false" },
            { id: "true", en: "true" },
          ],
        },
        {
          prompt: { id: "Baris 7", en: "Line 7" },
          options: [
            { id: "false", en: "false" },
            { id: "true", en: "true" },
          ],
        },
      ],
      explanation: {
        id: "`\"sun\"` habis lebih dulu dan semua byte-nya sama dengan awal `\"sunday\"`, jadi ia lebih kecil. Pada baris 7 byte pertama sudah berbeda: b lebih besar dari a. Panjang tidak ikut menentukan di sini.",
        en: "`\"sun\"` runs out first and all its bytes match the start of `\"sunday\"`, so it is smaller. On line 7 the first bytes already differ: b is greater than a. Length does not matter here.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-string-2-join-letters",
      prompt: {
        id: "`strings.Split(word, \"\")` memotong per karakter. `word` berisi `\"abc\"`.",
        en: "`strings.Split(word, \"\")` cuts between every character. `word` holds `\"abc\"`.",
      },
      choices: [
        {
          prompt: { id: "Ekspresi yang menghasilkan `\"a-b-c\"`", en: "The expression that gives `\"a-b-c\"`" },
          options: [
            { id: "`strings.Join(strings.Split(word, \"-\"), \"\")`", en: "`strings.Join(strings.Split(word, \"-\"), \"\")`" },
            { id: "`strings.Join(strings.Split(word, \" \"), \"-\")`", en: "`strings.Join(strings.Split(word, \" \"), \"-\")`" },
            { id: "`strings.Join(strings.Split(word, \"\"), \"-\")`", en: "`strings.Join(strings.Split(word, \"\"), \"-\")`" },
          ],
        },
        {
          prompt: { id: "Hasil `strings.Join([]string{\"x\"}, \"-\")`", en: "The result of `strings.Join([]string{\"x\"}, \"-\")`" },
          options: [
            { id: "`\"-x\"`", en: "`\"-x\"`" },
            { id: "`\"x\"`", en: "`\"x\"`" },
            { id: "`\"x-\"`", en: "`\"x-\"`" },
          ],
        },
      ],
      explanation: {
        id: "`Split` dengan `\"\"` memberi setiap huruf, lalu `Join` menaruh `-` di antaranya. Dengan pemisah `\" \"` tidak ada spasi yang ditemukan, jadi hanya ada satu bagian. Dengan satu bagian tidak ada \"di antara\", sehingga tidak ada pemisah.",
        en: "`Split` with `\"\"` gives each letter, then `Join` puts `-` between them. With the separator `\" \"` no space is found, so there is only one part. With one part there is no \"between\", so no separator appears.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "go-string-2-capitalize",
      prompt: predict,
      ...varying(
        [3, 3],
        (int) => [int(0, 5), int(0, 4)],
        ([x, y]) => {
          const first = ["ana", "budi", "citra", "dewi", "eka", "fajar"][x];
          const last = ["putri", "wijaya", "lestari", "halim", "santoso"][y];
          return {
            explanation: {
              id: `Di setiap kata, \`parts[i][:1]\` dijadikan huruf besar lalu disambung dengan \`parts[i][1:]\`. Hasilnya disimpan kembali ke slice, jadi baris terakhir output memakai huruf besar: ${first[0].toUpperCase()}${last[0].toUpperCase()}. \`name\` tidak berubah.`,
              en: `In each word, \`parts[i][:1]\` is made uppercase and joined with \`parts[i][1:]\`. The result is stored back in the slice, so the last output line uses the capitals: ${first[0].toUpperCase()}${last[0].toUpperCase()}. \`name\` does not change.`,
            },
            task: {
              type: "output",
              code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	name := "${first} ${last}"
	parts := strings.Fields(name)
	for i := range parts {
		parts[i] = strings.ToUpper(parts[i][:1]) + parts[i][1:]
	}
	fmt.Println(strings.Join(parts, " "))
	fmt.Println(name)
	fmt.Println(parts[0][:1] + parts[1][:1])
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-string-2-compress",
      prompt: {
        id: "Tulis `compress(text)` yang mengganti setiap deretan karakter sama dengan karakternya diikuti jumlahnya. Contoh: `\"aaab\"` menjadi `\"a3b1\"`. Teks kosong menghasilkan string kosong. `text` hanya berisi huruf Latin tanpa aksen. `strconv.Itoa(n)` mengubah angka menjadi teks, dan package `strconv` bisa langsung dipakai.",
        en: "Write `compress(text)`, which replaces every run of equal characters with the character followed by the run length. Example: `\"aaab\"` becomes `\"a3b1\"`. An empty text gives an empty string. `text` holds only Latin letters without accents. `strconv.Itoa(n)` turns a number into text, and you can use the `strconv` package.",
      },
      starter: `func compress(text string) string {
	return text
}`,
      solution: `func compress(text string) string {
	result := ""
	count := 0
	for i := 0; i < len(text); i++ {
		count++
		if i == len(text)-1 || text[i] != text[i+1] {
			result += string(text[i]) + strconv.Itoa(count)
			count = 0
		}
	}
	return result
}`,
      explanation: {
        id: "Hitung panjang deretan, dan saat byte berikutnya berbeda atau teks habis, tempel huruf serta `strconv.Itoa(count)` lalu mulai dari 0 lagi. Kesalahan umum adalah lupa menulis deretan terakhir.",
        en: "Count the length of the run, and when the next byte differs or the text ends, append the letter and `strconv.Itoa(count)`, then start from 0 again. The common mistake is to forget the last run.",
      },
      task: {
        type: "code",
        tests: [
          { call: `compress("aaab")`, expected: `"a3b1"` },
          { call: `compress("abc")`, expected: `"a1b1c1"` },
          { call: `compress("")`, expected: `""`, hidden: true },
          { call: `compress("aabaa")`, expected: `"a2b1a2"`, hidden: true },
          { call: `compress("zzzzzzzzzzzz")`, expected: `"z12"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-string-2-each-word",
      prompt: {
        id: "`reverseEachWord(text)` harus membalik huruf di setiap kata, tetapi urutan katanya tetap. Kata dipisahkan satu spasi. Contoh: `\"ab cd\"` menjadi `\"ba dc\"`. Teks kosong menghasilkan string kosong. Package `strings` bisa langsung dipakai. Kode ini salah. Perbaiki.",
        en: "`reverseEachWord(text)` must reverse the letters of every word but keep the order of the words. Words are separated by one space. Example: `\"ab cd\"` becomes `\"ba dc\"`. An empty text gives an empty string. You can use the `strings` package. This code is wrong. Fix it.",
      },
      starter: `func reverseEachWord(text string) string {
	back := ""
	for _, ch := range text {
		back = string(ch) + back
	}
	return back
}`,
      solution: `func reverseEachWord(text string) string {
	words := strings.Split(text, " ")
	for i, word := range words {
		back := ""
		for _, ch := range word {
			back = string(ch) + back
		}
		words[i] = back
	}
	return strings.Join(words, " ")
}`,
      explanation: {
        id: "Membalik seluruh string juga membalik urutan kata. Potong dulu per spasi, balik tiap kata sendiri, lalu gabungkan lagi dengan spasi.",
        en: "Reversing the whole string also reverses the order of the words. Cut at the spaces first, reverse each word on its own, then join them with spaces again.",
      },
      task: {
        type: "code",
        tests: [
          { call: `reverseEachWord("ab cd")`, expected: `"ba dc"` },
          { call: `reverseEachWord("hello")`, expected: `"olleh"` },
          { call: `reverseEachWord("")`, expected: `""`, hidden: true },
          { call: `reverseEachWord("go is fun")`, expected: `"og si nuf"`, hidden: true },
          { call: `reverseEachWord("A b")`, expected: `"A b"`, hidden: true },
        ],
      },
    },
  ],
};

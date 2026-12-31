import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "string-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const string1: LevelContent = {
  lesson: {
    level: "string-1",
    sections: [
      {
        title: { id: "String seperti deretan kursi", en: "A string is like a row of seats" },
        body: {
          id: "Bayangkan deretan kursi bioskop yang diberi nomor. String di Go bekerja seperti itu: deretan byte dengan nomor urut yang disebut index. Huruf Latin tanpa aksen memakai tepat satu byte, jadi untuk teks seperti itu satu kursi berisi satu huruf.\n\nIndex dimulai dari 0, bukan 1. Pada `\"code\"`, huruf `c` ada di index 0 dan `e` ada di index 3. `len(word)` memberi banyaknya byte, termasuk spasi.\n\n`word[0]` memberi byte-nya, yaitu sebuah angka. `fmt.Println(word[0])` mencetak `99`, bukan `c`. Untuk mendapat hurufnya, tulis `string(word[0])`. Membaca index di luar jangkauan menghentikan program dengan panic.",
          en: "Picture a row of numbered cinema seats. A string in Go works like that: a row of bytes with position numbers called indexes. A Latin letter without accents takes exactly one byte, so for such text one seat holds one letter.\n\nIndexes start at 0, not 1. In `\"code\"`, the letter `c` is at index 0 and `e` is at index 3. `len(word)` gives the number of bytes, spaces included.\n\n`word[0]` gives the byte, which is a number. `fmt.Println(word[0])` prints `99`, not `c`. To get the letter, write `string(word[0])`. Reading an index out of range stops the program with a panic.",
        },
        code: `package main

import "fmt"

func main() {
	word := "code"
	fmt.Println(word[0])
	fmt.Println(string(word[0]))
	fmt.Println(len(word))
	fmt.Println(string(word[len(word)-1]))
}`,
      },
      {
        title: { id: "String tidak bisa diubah", en: "A string cannot be changed" },
        body: {
          id: "Setelah dibuat, isi string tidak bisa diganti: `drink[0] = 'M'` tidak bisa dikompilasi. Function dari package `strings` seperti `ToUpper`, `ToLower`, dan `ReplaceAll` tidak mengubah string asli. Mereka mengembalikan string hasilnya.\n\nKalau hasilnya tidak kamu simpan atau cetak, hasil itu hilang. Pada program di bawah, baris 10 membuat `\"MILK\"` lalu membuangnya, jadi baris 11 masih mencetak `milk`.\n\nUntuk mengganti isi variabel, simpan hasilnya kembali seperti di baris 12. Variabelnya sekarang berisi string baru.",
          en: "Once a string exists, its contents cannot be replaced: `drink[0] = 'M'` does not compile. Functions of the `strings` package such as `ToUpper`, `ToLower` and `ReplaceAll` do not change the original. They return the resulting string.\n\nIf you do not store or print the result, it is lost. In the program below, line 10 builds `\"MILK\"` and throws it away, so line 11 still prints `milk`.\n\nTo change what a variable holds, assign the result back as on line 12. The variable now holds a new string.",
        },
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	drink := "milk"
	strings.ToUpper(drink)
	fmt.Println(drink)
	drink = strings.ToUpper(drink)
	fmt.Println(drink)
}`,
      },
      {
        title: { id: "Menjelajahi karakter", en: "Walking through the characters" },
        body: {
          id: "Satu karakter di Go bertipe `rune`, yaitu angka kode karakternya, dan ditulis dengan kutip tunggal, misalnya `'o'`. `for _, ch := range text` memberi satu rune per putaran, juga untuk karakter yang memakai lebih dari satu byte. `[]rune(text)` mengubah string menjadi slice berisi rune.\n\nJejaki program di bawah. `count` mulai dari 0. Loop memeriksa `n`, `o`, `o`, `n` satu per satu. Baris 10 menaikkan `count` pada putaran kedua dan ketiga. Baris 13 mencetak 2.\n\nKesalahan umum adalah menulis `i <= len(text)` pada loop dengan index. Putaran tambahan itu membaca di luar string dan menimbulkan panic.",
          en: "A single character in Go has the type `rune`, which is its character code, and is written in single quotes, for example `'o'`. `for _, ch := range text` gives one rune per pass, also for characters that take more than one byte. `[]rune(text)` turns a string into a slice of runes.\n\nTrace the program below. `count` starts at 0. The loop checks `n`, `o`, `o`, `n` one by one. Line 10 raises `count` on the second and third pass. Line 13 prints 2.\n\nA common mistake is writing `i <= len(text)` in a loop with an index. That extra pass reads past the string and raises a panic.",
        },
        code: `package main

import "fmt"

func main() {
	text := "noon"
	count := 0
	for _, ch := range text {
		if ch == 'o' {
			count++
		}
	}
	fmt.Println(count)
}`,
      },
      {
        title: { id: "Huruf sebagai angka, dan potongan", en: "Letters as numbers, and pieces" },
        body: {
          id: "Huruf kecil `a` sampai `z` bernilai 97 sampai 122 secara berurutan. Huruf besar `A` sampai `Z` bernilai 65 sampai 90.\n\nKarena itu `ch - 'a'` memberi posisi huruf kecil dalam alfabet, dengan `a` sebagai 0. Untuk `c` hasilnya 2. `string('a' + 1)` mengubah hasil hitungan kembali menjadi huruf.\n\n`text[start:end]` memotong sebagian string. Byte di `start` ikut, byte di `end` tidak. Tanpa `end`, potongan berlanjut sampai akhir. Index negatif tidak boleh. Hasil potongan adalah string, bukan angka.",
          en: "Lowercase `a` to `z` are 97 to 122 in order. Uppercase `A` to `Z` are 65 to 90.\n\nSo `ch - 'a'` gives the position of a lowercase letter in the alphabet, with `a` as 0. For `c` the result is 2. `string('a' + 1)` turns the result of a calculation back into a letter.\n\n`text[start:end]` cuts out part of a string. The byte at `start` is included, the one at `end` is not. Without `end`, the piece runs to the end. Negative indexes are not allowed. A piece is a string, not a number.",
        },
        code: `package main

import "fmt"

func main() {
	fruit := "lemon"
	fmt.Println(fruit[1] - 'a')
	fmt.Println(string('a' + 1))
	fmt.Println(fruit[0:3])
	fmt.Println(fruit[3:])
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Index pertama adalah 0 dan index terakhir adalah `len(text) - 1`.\n\nSatu index memberi angka (byte), potongan memberi string. String tidak bisa diubah, jadi selalu simpan atau pakai hasil dari function.\n\nSaat menjejaki loop, tulis karakter saat ini dan variabel yang berubah di setiap putaran.\n\nPada potongan, ingat bahwa batas akhir tidak ikut diambil.",
          en: "The first index is 0 and the last index is `len(text) - 1`.\n\nA single index gives a number (a byte), a piece gives a string. A string cannot be changed, so always store or use what a function returns.\n\nWhen you trace a loop, write down the current character and the changing variables on each pass.\n\nWith a piece, remember that the end position is not included.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-string-1-index-length",
      prompt: predict,
      explanation: {
        id: "`word[1]` adalah huruf kedua, l, dan `string` mengubah byte itu menjadi huruf. `len(word)` bernilai 6. Baris ketiga tidak memakai `string`, jadi yang tercetak adalah kode huruf t, yaitu 116. Baris terakhir mencetak huruf di index 4, e.",
        en: "`word[1]` is the second letter, l, and `string` turns that byte into a letter. `len(word)` is 6. The third line does not use `string`, so it prints the code of the letter t, which is 116. The last line prints the letter at index 4, e.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	word := "planet"
	fmt.Println(string(word[1]))
	fmt.Println(len(word))
	fmt.Println(word[len(word)-1])
	fmt.Println(string(word[len(word)-2]))
}`,
      },
    },
    {
      ...base,
      id: "go-string-1-immutable",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	name := "dina"
	big := strings.ToUpper(name)
	fmt.Println(name, big)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "DINA DINA", en: "DINA DINA" },
            { id: "dina DINA", en: "dina DINA" },
            { id: "dina dina", en: "dina dina" },
            { id: "Dina DINA", en: "Dina DINA" },
          ],
        },
      ],
      explanation: {
        id: "String tidak bisa diubah. `strings.ToUpper` mengembalikan string baru, sedangkan `name` tetap `\"dina\"`.",
        en: "A string cannot be changed. `strings.ToUpper` returns a new string, while `name` stays `\"dina\"`.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-string-1-count-a",
      prompt: fill,
      explanation: {
        id: "Loop membaca karakter di index 0 sampai 3, yaitu p, a, p, a. `count` hanya naik saat karakternya a, di index 1 dan 3. Pada putaran ketiga karakternya p, jadi `count` tetap 1.",
        en: "The loop reads the characters at indexes 0 to 3, which are p, a, p, a. `count` goes up only when the character is a, at index 1 and 3. On the third pass the character is p, so `count` stays 1.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	text := "papaya"
	count := 0
	for i := 0; i < 4; i++ {
		ch := string(text[i])
		if ch == "a" {
			count++
		}
		fmt.Println(ch, count)
	}
}`,
        checkpoints: [
          { line: 13, visit: 1, variables: ["ch", "count"] },
          { line: 13, visit: 3, variables: ["ch", "count"] },
          { line: 13, visit: 4, variables: ["i", "ch", "count"] },
        ],
      },
    },
    {
      ...base,
      id: "go-string-1-slice",
      prompt: predict,
      explanation: {
        id: "`code[start:end]` mengambil dari `start` sampai sebelum `end`. `code[4:]` berjalan sampai akhir. `len(code)-2` bernilai 6, jadi potongan itu berisi dua huruf terakhir. Hasil `strings.ToUpper` tidak disimpan, jadi `code` tidak berubah.",
        en: "`code[start:end]` takes from `start` up to but not including `end`. `code[4:]` runs to the end. `len(code)-2` is 6, so that piece holds the last two letters. The result of `strings.ToUpper` is not stored, so `code` does not change.",
      },
      task: {
        type: "output",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	code := "notebook"
	fmt.Println(code[0:4])
	fmt.Println(code[4:])
	fmt.Println(code[len(code)-2:])
	strings.ToUpper(code)
	fmt.Println(code)
}`,
      },
    },
    {
      ...base,
      id: "go-string-1-char-codes",
      prompt: {
        id: "Kode karakter `'a'` adalah 97, dan huruf berikutnya berurutan. `int(...)` mengubah hasilnya menjadi `int`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "The character code of `'a'` is 97, and the next letters follow in order. `int(...)` turns the result into an `int`. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "`ch - 'a'` memberi posisi huruf dengan a = 0. Jadi d adalah 3, a adalah 0, dan b adalah 1. `total` menjumlahkan posisi itu, bukan kode aslinya.",
        en: "`ch - 'a'` gives the position of the letter, where a = 0. So d is 3, a is 0 and b is 1. `total` adds those positions, not the raw codes.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	word := "dab"
	total := 0
	for _, ch := range word {
		position := int(ch - 'a')
		total += position
	}
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["position", "total"] },
          { line: 10, visit: 2, variables: ["position", "total"] },
          { line: 10, visit: 3, variables: ["position", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-string-1-last-index",
      prompt: {
        id: "`lastIndex(text, ch)` harus mengembalikan index terakhir tempat byte `ch` muncul di `text`, atau -1 jika tidak ada. Tulis dengan loop. `text` hanya berisi huruf Latin tanpa aksen, boleh kosong, dan huruf besar berbeda dari huruf kecil.",
        en: "`lastIndex(text, ch)` must return the last index where the byte `ch` appears in `text`, or -1 when it does not. Write it with a loop. `text` holds only Latin letters without accents, may be empty, and uppercase differs from lowercase.",
      },
      starter: `func lastIndex(text string, ch byte) int {
	return 0
}`,
      solution: `func lastIndex(text string, ch byte) int {
	for i := len(text) - 1; i >= 0; i-- {
		if text[i] == ch {
			return i
		}
	}
	return -1
}`,
      explanation: {
        id: "Mulai dari `len(text) - 1` dan berjalan mundur, sehingga temuan pertama adalah yang terakhir di string. Kesalahan umum adalah mulai dari `len(text)`, atau berhenti sebelum index 0.",
        en: "Start at `len(text) - 1` and walk backwards, so the first match is the last one in the string. Common mistakes are starting at `len(text)` or stopping before index 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: `lastIndex("banana", 'a')`, expected: "5" },
          { call: `lastIndex("banana", 'b')`, expected: "0" },
          { call: `lastIndex("", 'a')`, expected: "-1", hidden: true },
          { call: `lastIndex("Anna", 'a')`, expected: "3", hidden: true },
          { call: `lastIndex("Abc", 'a')`, expected: "-1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-string-1-space-count",
      prompt: predict,
      ...varying(
        [4, 1],
        (int) => [int(0, 5), int(0, 5)],
        ([x, y]) => {
          const a = ["red", "blue", "green", "black", "gold", "pink"][x];
          const b = ["fox", "bird", "whale", "cat", "mouse", "lion"][y];
          const length = a.length + 1 + b.length;
          return {
            explanation: {
              id: `\`len\` menghitung ${a.length} huruf, 1 spasi, dan ${b.length} huruf, jadi ${length}. Spasi ada di index ${a.length}, sehingga baris kedua output adalah \`true\` dan huruf pertama kata kedua ada di index ${a.length + 1}. Kesalahan umum adalah tidak menghitung spasi.`,
              en: `\`len\` counts ${a.length} letters, 1 space and ${b.length} letters, so ${length}. The space is at index ${a.length}, so the second output line is \`true\` and the first letter of the second word is at index ${a.length + 1}. The common mistake is not to count the space.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	text := "${a} ${b}"
	fmt.Println(len(text))
	fmt.Println(text[${a.length}] == ' ')
	fmt.Println(string(text[${a.length + 1}]))
	fmt.Println(string(text[${a.length - 1}]))
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-string-1-slice-limits",
      prompt: { id: "Apa yang terjadi di baris 8 dan baris 10 program ini?", en: "What happens on line 8 and line 10 of this program?" },
      code: `package main

import "fmt"

func main() {
	word := "planet"
	end := 100
	fmt.Println(len(word[6:]))
	if end > 0 {
		fmt.Println(word[3:end])
	}
}`,
      choices: [
        {
          prompt: { id: "Baris 8", en: "Line 8" },
          options: [
            { id: "Mencetak 0", en: "Prints 0" },
            { id: "Mencetak 1", en: "Prints 1" },
            { id: "Panic", en: "Panic" },
          ],
        },
        {
          prompt: { id: "Baris 10", en: "Line 10" },
          options: [
            { id: "Mencetak `net`", en: "Prints `net`" },
            { id: "Mencetak baris kosong", en: "Prints an empty line" },
            { id: "Panic", en: "Panic" },
          ],
        },
      ],
      explanation: {
        id: "Index awal boleh sama dengan `len(word)`, hasilnya string kosong dengan panjang 0. Tetapi index akhir tidak boleh melewati `len(word)`: `word[3:end]` dengan `end` 100 menimbulkan panic.",
        en: "The start index may equal `len(word)`, which gives an empty string of length 0. But the end index must not pass `len(word)`: `word[3:end]` with `end` 100 raises a panic.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "go-string-1-shift-letter",
      prompt: {
        id: "Huruf a berkode 97 dan A berkode 65. Tulis semua output program, satu baris per fmt.Println().",
        en: "The letter a has code 97 and A has code 65. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [5, 6],
        (int) => [int(0, 12), int(2, 9)],
        ([p, k]) => {
          const code = 97 + p;
          const letter = String.fromCharCode(code);
          const next = String.fromCharCode(code + k);
          return {
            explanation: {
              id: `\`letter[0]\` adalah angka ${code}. Menambah ${k} memberi ${code + k}, dan \`string\` mengubahnya menjadi ${next}. Huruf besar berjarak 32 dari huruf kecilnya, jadi ${code - 32} adalah ${letter.toUpperCase()}. Tanpa \`string\`, yang tercetak angka.`,
              en: `\`letter[0]\` is the number ${code}. Adding ${k} gives ${code + k}, and \`string\` turns it into ${next}. An uppercase letter is 32 below its lowercase one, so ${code - 32} is ${letter.toUpperCase()}. Without \`string\`, a number is printed.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	letter := "${letter}"
	code := letter[0]
	fmt.Println(code)
	fmt.Println(string(code + ${k}))
	fmt.Println(string(code - 32))
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-string-1-first-match",
      prompt: fill,
      ...varying(
        [0, 4],
        (int) => [int(0, 3), int(0, 5)],
        ([x, y]) => {
          const start = ["b", "fl", "pl", "st"][x];
          const word = `${start}a${["n", "t", "ss", "ck", "mp", "rd"][y]}a`;
          return {
            explanation: {
              id: `\`found\` mulai dari -1. Huruf a pertama ada di index ${start.length}, jadi \`found\` menjadi ${start.length} dan \`break\` langsung menghentikan loop. Huruf a di akhir tidak pernah diperiksa.`,
              en: `\`found\` starts at -1. The first a is at index ${start.length}, so \`found\` becomes ${start.length} and \`break\` ends the loop at once. The a at the end is never checked.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

func main() {
	word := "${word}"
	found := -1
	for i := 0; i < len(word); i++ {
		if word[i] == 'a' {
			found = i
			break
		}
	}
	fmt.Println(found)
}`,
              checkpoints: [
                { line: 9, visit: 1, variables: ["i", "found"] },
                { line: 10, visit: 1, variables: ["i", "found"] },
                { line: 14, visit: 1, variables: ["found"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-string-1-double-letters",
      prompt: fill,
      ...varying(
        [1, 3, 3],
        (int) => [int(0, 3), int(0, 3), int(0, 3)],
        ([x, y, z]) => {
          const start = ["b", "co", "ma", "fu"][x];
          const double = ["ll", "tt", "nn", "ss"][y];
          const word = start + double + ["o", "er", "a", "y"][z];
          return {
            explanation: {
              id: `Setiap byte dibandingkan dengan byte di kirinya, jadi loop mulai dari \`i = 1\`. Pasangan ${double} ada di index ${start.length} dan ${start.length + 1}, sehingga \`count\` naik hanya saat \`i\` = ${start.length + 1}.`,
              en: `Each byte is compared with the one on its left, so the loop starts at \`i = 1\`. The pair ${double} is at indexes ${start.length} and ${start.length + 1}, so \`count\` rises only when \`i\` = ${start.length + 1}.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

func main() {
	word := "${word}"
	count := 0
	for i := 1; i < len(word); i++ {
		if word[i] == word[i-1] {
			count++
		}
	}
	fmt.Println(count)
}`,
              checkpoints: [
                { line: 9, visit: 1, variables: ["i", "count"] },
                { line: 9, visit: 2, variables: ["i", "count"] },
                { line: 9, visit: 3, variables: ["i", "count"] },
                { line: 13, visit: 1, variables: ["count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-string-1-lowercase-range",
      prompt: {
        id: "`ch` adalah satu `rune`. Kondisi mana yang `true` tepat untuk semua huruf kecil a sampai z, dan tidak untuk karakter lain?",
        en: "`ch` is a single `rune`. Which condition is `true` for exactly the lowercase letters a to z, and for no other character?",
      },
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "`ch >= 'a' && ch <= 'z'`", en: "`ch >= 'a' && ch <= 'z'`" },
            { id: "`ch > 'a' && ch < 'z'`", en: "`ch > 'a' && ch < 'z'`" },
            { id: "`ch >= 'a' || ch <= 'z'`", en: "`ch >= 'a' || ch <= 'z'`" },
            { id: "`ch >= 'A' && ch <= 'Z'`", en: "`ch >= 'A' && ch <= 'Z'`" },
          ],
        },
      ],
      explanation: {
        id: "`rune` adalah angka, jadi bisa dibandingkan dengan `>=` dan `<=`. Huruf a dan z harus ikut. Dengan `||` setiap karakter lolos, dan `'A'` sampai `'Z'` adalah huruf besar.",
        en: "A `rune` is a number, so it can be compared with `>=` and `<=`. The letters a and z must count. With `||` every character passes, and `'A'` to `'Z'` are the uppercase letters.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-string-1-ends-case",
      prompt: predict,
      ...varying(
        [3, 3],
        (int) => [int(0, 5), int(0, 4)],
        ([x, y]) => {
          const name = ["Anna", "Otto", "Elle", "Abba", "Hannah", "Ada"][x];
          const word = ["level", "noon", "radar", "civic", "kayak"][y];
          const last = name[name.length - 1];
          return {
            explanation: {
              id: `${name[0]} dan ${last} punya kode berbeda, jadi baris pertama output \`false\`. Setelah \`strings.ToLower\` keduanya sama, jadi \`true\`. \`name\` sendiri tidak berubah. Pada ${word} huruf pertama dan terakhir sudah sama persis.`,
              en: `${name[0]} and ${last} have different codes, so the first output line is \`false\`. After \`strings.ToLower\` they match, so \`true\`. \`name\` itself does not change. In ${word} the first and last letters already match exactly.`,
            },
            task: {
              type: "output",
              code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	name := "${name}"
	word := "${word}"
	fmt.Println(name[0] == name[len(name)-1])
	low := strings.ToLower(name)
	fmt.Println(low[0] == low[len(low)-1])
	fmt.Println(name)
	fmt.Println(word[0] == word[len(word)-1])
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-string-1-count-vowels",
      prompt: {
        id: "Tulis `countVowels(text)` yang menghitung huruf vokal a, e, i, o, u di `text`, baik huruf kecil maupun besar. Teks kosong menghasilkan 0. Package `strings` bisa langsung dipakai.",
        en: "Write `countVowels(text)`, which counts the vowels a, e, i, o, u in `text`, both lowercase and uppercase. An empty text gives 0. You can use the `strings` package.",
      },
      starter: `func countVowels(text string) int {
	return 0
}`,
      solution: `func countVowels(text string) int {
	count := 0
	for _, ch := range strings.ToLower(text) {
		if ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u' {
			count++
		}
	}
	return count
}`,
      explanation: {
        id: "Ubah dulu ke huruf kecil supaya cukup memeriksa lima huruf. Setiap perbandingan harus ditulis lengkap: `ch == 'a' || ch == 'e'`.",
        en: "Turn the text into lowercase first so that five letters are enough. Every comparison must be written in full: `ch == 'a' || ch == 'e'`.",
      },
      task: {
        type: "code",
        tests: [
          { call: `countVowels("banana")`, expected: "3" },
          { call: `countVowels("sky")`, expected: "0" },
          { call: `countVowels("")`, expected: "0", hidden: true },
          { call: `countVowels("AEIOU")`, expected: "5", hidden: true },
          { call: `countVowels("Good Idea")`, expected: "5", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-string-1-letter-sum",
      prompt: {
        id: "`letterSum(text)` harus menjumlahkan posisi huruf kecil di alfabet, dengan a = 1 sampai z = 26. Karakter lain, termasuk huruf besar dan spasi, tidak dihitung. Teks kosong menghasilkan 0. Kode ini salah. Perbaiki.",
        en: "`letterSum(text)` must add up the alphabet positions of the lowercase letters, with a = 1 up to z = 26. Other characters, including uppercase letters and spaces, do not count. An empty text gives 0. This code is wrong. Fix it.",
      },
      starter: `func letterSum(text string) int {
	sum := 0
	for _, ch := range text {
		sum += int(ch - 'a')
	}
	return sum
}`,
      solution: `func letterSum(text string) int {
	sum := 0
	for _, ch := range text {
		if ch >= 'a' && ch <= 'z' {
			sum += int(ch-'a') + 1
		}
	}
	return sum
}`,
      explanation: {
        id: "`ch - 'a'` memberi a = 0, jadi untuk a = 1 tambahkan 1. Tanpa pemeriksaan rentang, spasi dan huruf besar ikut mengubah jumlahnya, bahkan bisa membuatnya negatif.",
        en: "`ch - 'a'` gives a = 0, so for a = 1 add 1. Without the range check, spaces and uppercase letters change the sum too and can even make it negative.",
      },
      task: {
        type: "code",
        tests: [
          { call: `letterSum("abc")`, expected: "6" },
          { call: `letterSum("z")`, expected: "26" },
          { call: `letterSum("")`, expected: "0", hidden: true },
          { call: `letterSum("a b!")`, expected: "3", hidden: true },
          { call: `letterSum("AbC")`, expected: "2", hidden: true },
        ],
      },
    },
  ],
};

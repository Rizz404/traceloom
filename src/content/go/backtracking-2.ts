import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "backtracking-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const backtracking2: LevelContent = {
  lesson: {
    level: "backtracking-2",
    sections: [
      {
        title: { id: "Berhenti di jalan buntu lebih awal", en: "Leave dead ends early" },
        body: {
          id: "Bayangkan kamu menyusun jadwal dan dua kelas pertama sudah bentrok. Tidak ada gunanya mengisi sisa minggu. Kamu langsung ganti pilihan itu.\n\nPruning berarti memangkas cabang yang sudah pasti tidak menghasilkan jawaban. Constraint adalah aturan yang harus dipenuhi jawaban. Kalau aturan sudah dilanggar dan tidak bisa diperbaiki, jangan lanjutkan.\n\nMemeriksa sebelum memanggil recursion membuang seluruh subpohon di bawahnya sekaligus, bukan hanya satu hasil.\n\nBedakan dua cara ini. Cara pertama membentuk semua kemungkinan sampai lengkap, lalu menyaring yang valid. Cara kedua menolak pilihan buruk sejak awal. Keduanya bisa memberi jawaban yang sama, tetapi cara kedua tidak membuang waktu pada cabang yang sudah gagal.\n\nTempat memeriksa bisa di dalam loop sebelum memanggil, seperti pada contoh berikut, atau di awal function sebagai base case tambahan. Keduanya sah. Yang pertama menghindari pemanggilan yang sia-sia.",
          en: "Imagine planning a timetable where the first two classes already clash. Filling in the rest of the week is pointless. You change that choice right away.\n\nPruning means cutting a branch that can no longer produce an answer. A constraint is a rule an answer must satisfy. If a rule is already broken and cannot be repaired, do not go on.\n\nChecking before the recursive call removes the whole subtree below it at once, not just one result.\n\nCompare two approaches. The first builds every possibility in full and then filters the valid ones. The second rejects bad choices right away. Both can give the same answer, but the second wastes no time on branches that have already failed.\n\nThe check can sit inside the loop before the call, as in the next example, or at the start of the function as an extra base case. Both are valid. The first avoids useless calls.",
        },
      },
      {
        title: { id: "Contoh: tanpa dua huruf sama berurutan", en: "Example: no equal neighbors" },
        body: {
          id: "Program di bawah membentuk teks tiga huruf dari a dan b, tanpa dua huruf sama bersebelahan. Baris 14 memangkas: jika teks sudah berakhir dengan huruf baru itu, lewati.\n\nJejaknya: mulai a. Huruf a dilewati, jadi lanjut b, lalu di level ketiga hanya a yang lolos, mencetak `aba`. Kembali ke awal, pilih b, dan hasilnya `bab`.\n\nTanpa pruning ada 8 teks. Dengan aturan ini hanya 2 yang dibentuk, dan cabang `aa` tidak pernah dijelajahi.",
          en: "The program below builds three-letter texts from a and b with no two equal letters side by side. Line 14 prunes: if the text already ends with the new letter, skip it.\n\nThe trace: start with a. Another a is skipped, so go on with b, then on the third level only a passes, printing `aba`. Back at the start, choose b, which gives `bab`.\n\nWithout pruning there are 8 texts. With this rule only 2 are built, and the `aa` branch is never explored.",
        },
        code: `package main

import (
	"fmt"
	"strings"
)

func build(text string) {
	if len(text) == 3 {
		fmt.Println(text)
		return
	}
	for _, ch := range []string{"a", "b"} {
		if strings.HasSuffix(text, ch) {
			continue
		}
		build(text + ch)
	}
}

func main() {
	build("")
}`,
      },
      {
        title: { id: "Pruning harus aman", en: "Pruning must be safe" },
        body: {
          id: "Pangkas hanya jika kamu yakin tidak ada jawaban di bawah cabang itu. Contoh: mencari subset berjumlah 7. Jika semua angka tidak negatif dan total sudah 8, menambah angka tidak akan menurunkannya. Aman.\n\nJika ada angka negatif, total 8 masih bisa turun menjadi 7. Memangkas di sini membuang jawaban.\n\nDi program bawah, angkanya positif. Baris 10 menghentikan cabang yang melewati target, dan baris 11 sampai 13 mencetak `found` saat total tepat 7.",
          en: "Prune only when you are sure there is no answer below that branch. Example: searching for a subset that sums to 7. If no number is negative and the total is already 8, adding numbers will not lower it. That is safe.\n\nWith negative numbers, a total of 8 can still drop to 7. Pruning here throws away answers.\n\nIn the program below the numbers are positive. Line 10 stops branches that pass the target, and lines 11 to 13 print `found` when the total is exactly 7.",
        },
        code: `package main

import "fmt"

func search(nums []int, i, total int) {
	if i == len(nums) {
		return
	}
	nextTotal := total + nums[i]
	if nextTotal <= 7 {
		if nextTotal == 7 {
			fmt.Println("found")
		}
		search(nums, i+1, nextTotal)
	}
	search(nums, i+1, total)
}

func main() {
	search([]int{5, 3, 2}, 0, 0)
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tulis dulu aturannya dengan kalimat biasa. Lalu tanyakan: kapan pelanggaran sudah pasti terlihat? Periksa di titik itu.\n\nPruning mengurangi pekerjaan nyata, tetapi tidak selalu mengubah pertumbuhan kasus terburuk. Jumlah jawaban valid sendiri masih bisa tumbuh eksponensial.\n\nSaat menjejaki, tandai cabang yang dilewati supaya kamu tidak ikut menelusurinya.",
          en: "First write the rules in plain words. Then ask: when is a violation certain to be visible? Check at that point.\n\nPruning cuts real work but does not always change worst-case growth. The number of valid answers itself can still grow exponentially.\n\nWhen you trace, mark the skipped branches so you do not walk into them.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-backtracking-2-prune-output",
      prompt: {
        id: "Tulis semua output program, satu baris per `fmt.Println()`.",
        en: "Write everything the program prints, one line per `fmt.Println()`.",
      },
      explanation: {
        id: "Setiap pemanggilan mencetak totalnya. Cabang yang membuat total lebih dari 7 tidak pernah dipanggil. Jadi 3 + 6 dan 4 + 6 tidak muncul, sedangkan 3 + 4 = 7 masih boleh.",
        en: "Every call prints its total. A branch that would push the total above 7 is never called. So 3 + 6 and 4 + 6 never appear, while 3 + 4 = 7 is still allowed.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func search(nums []int, start, total int) {
	fmt.Println(total)
	for i := start; i < len(nums); i++ {
		if total+nums[i] > 7 {
			continue
		}
		search(nums, i+1, total+nums[i])
	}
}

func main() {
	search([]int{3, 4, 6}, 0, 0)
}`,
      },
    },
    {
      ...base,
      id: "go-backtracking-2-safe-prune",
      prompt: {
        id: "Sebuah backtracking mencari subset dengan jumlah sama dengan `target`. Ia langsung berhenti saat `total > target`. Syarat mana yang membuat pemangkasan ini pasti aman?",
        en: "A backtracking search looks for a subset whose sum equals `target`. It stops as soon as `total > target`. Which condition guarantees that this pruning is safe?",
      },
      choices: [
        {
          prompt: { id: "Syarat", en: "Condition" },
          options: [
            { id: "Semua angka berbeda", en: "All numbers are different" },
            { id: "Jumlah angkanya genap", en: "There is an even count of numbers" },
            { id: "Tidak ada angka negatif", en: "No number is negative" },
            { id: "`target` lebih besar dari setiap angka", en: "`target` is larger than every number" },
          ],
        },
      ],
      explanation: {
        id: "Tanpa angka negatif, total tidak pernah turun saat cabang diperpanjang, jadi yang sudah lewat `target` tidak bisa kembali. Dengan angka negatif, misalnya 5 lalu -2 untuk target 3, pemangkasan membuang jawaban yang benar.",
        en: "Without negative numbers the total never goes down as a branch grows, so once past `target` it cannot come back. With negatives, for example 5 then -2 for target 3, pruning throws away a correct answer.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-backtracking-2-no-adjacent",
      prompt: {
        id: "`noDoubleOnes(n int) []string` harus mengembalikan semua string biner sepanjang `n` yang tidak mengandung \"11\", dalam urutan menaik (0 dicoba sebelum 1). `n` dari 0 sampai 10, dan untuk `n` = 0 hasilnya berisi satu string kosong. Perbaiki function di bawah. Package `strings` dipakai tanpa import.",
        en: "`noDoubleOnes(n int) []string` must return every binary string of length `n` that does not contain \"11\", in ascending order (try 0 before 1). `n` is from 0 to 10, and for `n` = 0 the result holds one empty string. Fix the functions below. The package `strings` is used without an import.",
      },
      starter: `func noDoubleOnes(n int) []string {
	result := []string{}
	build(n, "", &result)
	return result
}

func build(n int, text string, result *[]string) {
	if len(text) == n {
		*result = append(*result, text)
		return
	}
	build(n, text+"0", result)
	build(n, text+"1", result)
}`,
      solution: `func noDoubleOnes(n int) []string {
	result := []string{}
	build(n, "", &result)
	return result
}

func build(n int, text string, result *[]string) {
	if len(text) == n {
		*result = append(*result, text)
		return
	}
	build(n, text+"0", result)
	if !strings.HasSuffix(text, "1") {
		build(n, text+"1", result)
	}
}`,
      explanation: {
        id: "Angka 1 hanya boleh ditambahkan jika teks belum berakhir dengan 1. Memeriksa sebelum memanggil membuang seluruh cabang sekaligus. `result` adalah pointer ke slice, supaya semua pemanggilan menambah ke slice yang sama. String tidak perlu undo karena setiap pemanggilan mendapat string baru.",
        en: "A 1 may be added only when the text does not already end with 1. Checking before the call drops the whole branch at once. `result` is a pointer to a slice, so every call appends to the same slice. Strings need no undo because every call gets a new string.",
      },
      task: {
        type: "code",
        tests: [
          { call: "noDoubleOnes(2)", expected: '[]string{"00", "01", "10"}' },
          { call: "noDoubleOnes(3)", expected: '[]string{"000", "001", "010", "100", "101"}' },
          { call: "noDoubleOnes(0)", expected: '[]string{""}', hidden: true },
          { call: "noDoubleOnes(1)", expected: '[]string{"0", "1"}', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-backtracking-2-limit-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. `found` dideklarasikan di luar function, jadi semua pemanggilan memakai variabel yang sama.",
        en: "Fill in the variables right after the given line has run. `found` is declared outside the functions, so every call uses the same variable.",
      },
      explanation: {
        id: "Huruf b tidak boleh mengikuti b. Jadi setelah b hanya a yang dicoba, sedangkan setelah a keduanya dicoba. Hasil lengkapnya aa, ab, dan ba, sehingga `found` berakhir 3.",
        en: "A b may not follow a b. So after b only a is tried, while after a both are tried. The complete results are aa, ab and ba, so `found` ends at 3.",
      },
      task: {
        type: "trace",
        code: `package main

import (
	"fmt"
	"strings"
)

var found int

func build(text string) {
	if len(text) == 2 {
		found++
		return
	}
	for _, ch := range []string{"a", "b"} {
		if ch == "b" && strings.HasSuffix(text, "b") {
			continue
		}
		build(text + ch)
	}
}

func main() {
	build("")
	fmt.Println(found)
}`,
        checkpoints: [
          { line: 12, visit: 1, variables: ["text", "found"] },
          { line: 12, visit: 2, variables: ["text", "found"] },
          { line: 12, visit: 3, variables: ["text", "found"] },
        ],
      },
    },
    {
      ...base,
      id: "go-backtracking-2-one-one",
      prompt: {
        id: "Hitung hanya pemanggilan `fmt.Println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `fmt.Println()` calls when `work(n)` is called once. How many are there for n = 9, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Aturan `ones > 1` hanya meloloskan string tanpa angka 1 (satu buah) dan string dengan tepat satu angka 1 (n buah). Jadi ada n + 1 output, padahal tanpa aturan itu ada 2^n. Yang linear adalah jumlah output, bukan seluruh pekerjaan recursion-nya.",
        en: "The rule `ones > 1` only lets through the string with no 1 (one of them) and the strings with exactly one 1 (n of them). So there are n + 1 lines of output, while without the rule there would be 2^n. The output count is linear, not all the work of the recursion.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	build(n, "", 0)
}

func build(n int, text string, ones int) {
	if ones > 1 {
		return
	}
	if len(text) == n {
		fmt.Println(text)
		return
	}
	build(n, text+"0", ones)
	build(n, text+"1", ones+1)
}`,
        call: "work(n)",
        n: 9,
        formula: "n+1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "go-backtracking-2-parentheses",
      prompt: {
        id: "`brackets(n int) []string` harus mengembalikan semua susunan valid dari `n` pasang kurung. Valid berarti setiap \")\" menutup \"(\" sebelumnya. Di setiap posisi, coba \"(\" lebih dulu, lalu \")\". `n` dari 0 sampai 8, dan untuk `n` = 0 hasilnya berisi satu string kosong. Kamu boleh menambah function bantu.",
        en: "`brackets(n int) []string` must return every valid arrangement of `n` pairs of parentheses. Valid means every \")\" closes an earlier \"(\". At each position try \"(\" first, then \")\". `n` is from 0 to 8, and for `n` = 0 the result holds one empty string. You may add helper functions.",
      },
      starter: `func brackets(n int) []string {
	return nil
}`,
      solution: `func brackets(n int) []string {
	result := []string{}
	var build func(text string, opened, closed int)
	build = func(text string, opened, closed int) {
		if len(text) == 2*n {
			result = append(result, text)
			return
		}
		if opened < n {
			build(text+"(", opened+1, closed)
		}
		if closed < opened {
			build(text+")", opened, closed+1)
		}
	}
	build("", 0, 0)
	return result
}`,
      explanation: {
        id: "Dua aturan memangkas cabang: \"(\" hanya boleh selama belum `n` buah, dan \")\" hanya boleh jika ada \"(\" yang belum ditutup. Dengan begitu setiap string yang selesai pasti valid. Menyaring semua string setelah jadi jauh lebih boros.",
        en: "Two rules prune branches: \"(\" is allowed only while there are fewer than `n`, and \")\" only when an \"(\" is still open. So every finished string is valid. Building every string and filtering afterwards wastes much more work.",
      },
      task: {
        type: "code",
        tests: [
          { call: "brackets(2)", expected: '[]string{"(())", "()()"}' },
          { call: "brackets(3)", expected: '[]string{"((()))", "(()())", "(())()", "()(())", "()()()"}' },
          { call: "brackets(0)", expected: '[]string{""}', hidden: true },
          { call: "brackets(1)", expected: '[]string{"()"}', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-backtracking-2-check-at-start",
      prompt: predict,
      ...varying(
        [2, 5, 1],
        (int) => [int(2, 8), int(2, 8), int(0, 1)],
        ([a, b, d]) => {
          const limit = Math.max(a, b) + d;
          return {
            explanation: {
              id: `Pemeriksaan ada di awal function, jadi pemanggilan dengan total ${a + b} tetap terjadi. Ia mencetak ${a + b} dulu, baru berhenti karena lebih dari ${limit}. Jadi angka 1 tidak pernah ditambahkan ke total itu. Kalau pemeriksaan dilakukan sebelum memanggil, ${a + b} tidak akan muncul sama sekali.`,
              en: `The check sits at the start of the function, so the call with total ${a + b} still happens. It prints ${a + b} first and only then stops, because it is above ${limit}. So the 1 is never added to that total. With a check before the call, ${a + b} would not appear at all.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func pack(weights []int, i, total int) {
	fmt.Println(total)
	if total > ${limit} || i == len(weights) {
		return
	}
	pack(weights, i+1, total+weights[i])
	pack(weights, i+1, total)
}

func main() {
	pack([]int{${a}, ${b}, 1}, 0, 0)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-backtracking-2-sorted-break",
      prompt: predict,
      ...varying(
        [5, 2, 2],
        (int) => [int(2, 6), int(1, 3), int(1, 4)],
        ([a, gap, extra]) => {
          const b = a + gap;
          const c = a + b + extra;
          return {
            explanation: {
              id: `Setiap angka dicetak sebelum diperiksa. Slice sudah terurut, jadi saat ${c} terlalu besar, \`break\` menghentikan seluruh loop itu. Angka ${c + 1} tidak pernah dicetak. \`continue\` akan tetap mencobanya walau percuma.`,
              en: `Each number is printed before it is checked. The slice is sorted, so once ${c} is too big, \`break\` ends that whole loop. ${c + 1} is never printed. \`continue\` would still try it for nothing.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func shop(prices []int, start, spent int) {
	for i := start; i < len(prices); i++ {
		fmt.Println(prices[i])
		if spent+prices[i] > ${a + b} {
			break
		}
		shop(prices, i+1, spent+prices[i])
	}
}

func main() {
	shop([]int{${a}, ${b}, ${c}, ${c + 1}}, 0, 0)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-backtracking-2-first-answer",
      prompt: predict,
      ...varying(
        6,
        (int) => int(2, 30),
        (a) => ({
          explanation: {
            id: `Begitu total ${2 * a + 2} ditemukan, \`true\` diteruskan ke atas. Operator \`||\` tidak menjalankan sisi kanannya kalau sisi kiri sudah \`true\`, jadi cabang lain tidak dijelajahi. Termasuk cabang yang melewati ${a} di pemanggilan pertama.`,
            en: `As soon as the total ${2 * a + 2} is found, \`true\` is passed upwards. The \`||\` operator does not run its right side when the left side is already \`true\`, so no other branch is explored. That includes the branch that skips ${a} in the first call.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func search(nums []int, i, total int) bool {
	fmt.Println(total)
	if total == ${2 * a + 2} {
		return true
	}
	if i == len(nums) || total > ${2 * a + 2} {
		return false
	}
	return search(nums, i+1, total+nums[i]) || search(nums, i+1, total)
}

func main() {
	fmt.Println(search([]int{${a}, ${a + 1}, ${a + 2}}, 0, 0))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-backtracking-2-gap-trace",
      prompt: {
        id: "Aturannya: dua angka bersebelahan harus berselisih minimal 2. `diff` dibuat positif sebelum diperiksa. " + fill.id,
        en: "The rule: two neighbors must differ by at least 2. `diff` is made positive before the check. " + fill.en,
      },
      ...varying(
        7,
        (int) => int(2, 30),
        (x) => ({
          explanation: {
            id: `\`skipped\` bertambah setiap kali sebuah pilihan ditolak. Setelah ${x}, angka ${x} dan ${x + 1} ditolak. Setelah ${x + 1}, ketiga angka ditolak, jadi cabang itu buntu. Setelah ${x + 2}, hanya ${x} yang lolos.`,
            en: `\`skipped\` goes up every time a choice is rejected. After ${x}, both ${x} and ${x + 1} are rejected. After ${x + 1}, all three numbers are rejected, so that branch is a dead end. After ${x + 2}, only ${x} passes.`,
          },
          task: {
            type: "trace",
            code: `package main

var digits = []int{${x}, ${x + 1}, ${x + 2}}
var skipped int

func walk(last, size int) {
	if size == 2 {
		return
	}
	for _, d := range digits {
		diff := d - last
		if diff < 0 {
			diff = -diff
		}
		if size > 0 && diff < 2 {
			skipped++
			continue
		}
		walk(d, size+1)
	}
}

func main() {
	walk(0, 0)
}`,
            checkpoints: [
              { line: 16, visit: 2, variables: ["d", "last", "skipped"] },
              { line: 16, visit: 4, variables: ["d", "last", "skipped"] },
              { line: 16, visit: 6, variables: ["d", "last", "skipped"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-backtracking-2-cannot-reach",
      prompt: {
        id: "Program mencari subset dengan total minimal `target`. `rest` adalah jumlah angka yang belum diputuskan. " + fill.id,
        en: "The program looks for subsets with a total of at least `target`. `rest` is the sum of the numbers not decided yet. " + fill.en,
      },
      ...varying(
        [9, 7, 2],
        (int) => [int(5, 9), int(5, 9), int(1, 4)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`total + rest\` adalah total terbesar yang masih bisa dicapai. Melewati ${b} membuat batas itu ${a + c}, kurang dari ${a + b}, jadi cabang dipangkas. Melewati ${a} membuat batasnya ${b + c}, juga terlalu kecil. Di sini yang dipangkas adalah total yang tidak mungkin cukup, bukan yang kebesaran.`,
            en: `\`total + rest\` is the largest total still possible. Skipping ${b} makes that limit ${a + c}, below ${a + b}, so the branch is cut. Skipping ${a} makes it ${b + c}, also too small. Here the cut is for totals that can never be enough, not for totals that are too big.`,
          },
          task: {
            type: "trace",
            code: `package main

var nums = []int{${a}, ${b}, ${c}}
var target = ${a + b}
var cut int

func walk(i, total, rest int) {
	if total+rest < target {
		cut++
		return
	}
	if i == len(nums) {
		return
	}
	walk(i+1, total+nums[i], rest-nums[i])
	walk(i+1, total, rest-nums[i])
}

func main() {
	walk(0, 0, ${a + b + c})
}`,
            checkpoints: [
              { line: 9, visit: 1, variables: ["i", "total", "rest"] },
              { line: 9, visit: 2, variables: ["i", "total", "rest"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-backtracking-2-call-count",
      prompt: {
        id: "Hitung berapa kali `build` dipanggil, termasuk pemanggilan dari `main`.",
        en: "Count how many times `build` is called, including the call from `main`.",
      },
      code: `package main

import "strings"

func build(text string) {
	if len(text) == 4 {
		return
	}
	build(text + "1")
	if !strings.HasSuffix(text, "0") {
		build(text + "0")
	}
}

func main() {
	build("")
}`,
      choices: [
        {
          prompt: {
            id: "Kalau `build(text + \"0\")` selalu jalan, tanpa syarat `if`",
            en: "If `build(text + \"0\")` always runs, without the `if` condition",
          },
          options: [
            { id: "16", en: "16" },
            { id: "30", en: "30" },
            { id: "31", en: "31" },
          ],
        },
        {
          prompt: { id: "Program seperti yang tertulis", en: "The program as written" },
          options: [
            { id: "19", en: "19" },
            { id: "8", en: "8" },
            { id: "24", en: "24" },
          ],
        },
      ],
      explanation: {
        id: "Tanpa syarat, tiap pemanggilan sampai panjang 4 bercabang dua: 1 + 2 + 4 + 8 + 16 = 31 pemanggilan. Dengan pruning, jumlah teks per panjang adalah 1, 2, 3, 5, dan 8, totalnya 19. Yang hilang bukan hanya teks akhir, tetapi juga pemanggilan di atasnya.",
        en: "Without the condition every call below length 4 splits in two: 1 + 2 + 4 + 8 + 16 = 31 calls. With pruning the number of texts per length is 1, 2, 3, 5 and 8, which makes 19. Not only final texts disappear, but the calls above them too.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "go-backtracking-2-early-rule",
      prompt: {
        id: "Sebuah backtracking menyusun slice berisi angka 0 sampai 9, satu angka per pemanggilan, sampai panjang 3. Untuk aturan mana slice yang belum lengkap aman dibuang begitu ia melanggar?",
        en: "A backtracking search builds a slice of numbers from 0 to 9, one number per call, up to length 3. For which rule is it safe to drop an unfinished slice as soon as it breaks the rule?",
      },
      choices: [
        {
          prompt: { id: "Aturan", en: "Rule" },
          options: [
            { id: "Tidak ada angka yang muncul dua kali", en: "No number appears twice" },
            { id: "Ada angka 0 di dalamnya", en: "It contains a 0" },
            { id: "Angka pertama lebih besar dari angka terakhir", en: "The first number is larger than the last one" },
            { id: "Angka terakhir paling besar", en: "The last number is the largest" },
          ],
        },
      ],
      explanation: {
        id: "Kalau satu angka sudah muncul dua kali, menambah angka di belakang tidak akan menghapusnya. Aturan lain masih bisa terpenuhi nanti: angka 0 bisa datang belakangan, dan angka terakhir masih berubah.",
        en: "Once a number appears twice, adding numbers at the end never removes it. The other rules can still be met later: a 0 may come afterwards, and the last number still changes.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-backtracking-2-break-bug",
      prompt: {
        id: "`countSums(nums []int, target int) int` harus mengembalikan banyaknya subset (dipilih per posisi) yang jumlahnya tepat `target`. Semua angka positif, urutannya acak, paling banyak 10 angka, dan `nums` boleh kosong. `target` ≥ 0, dan untuk `target` = 0 hasilnya 1 (subset kosong). Cari dan perbaiki bug pada pemangkasannya.",
        en: "`countSums(nums []int, target int) int` must return how many subsets (picked by position) add up to exactly `target`. All numbers are positive, in no particular order, at most 10 of them, and `nums` may be empty. `target` ≥ 0, and for `target` = 0 the result is 1 (the empty subset). Find and fix the bug in the pruning.",
      },
      starter: `func countSums(nums []int, target int) int {
	return walk(nums, target, 0, 0)
}

func walk(nums []int, target, start, total int) int {
	if total == target {
		return 1
	}
	count := 0
	for i := start; i < len(nums); i++ {
		if total+nums[i] > target {
			break
		}
		count += walk(nums, target, i+1, total+nums[i])
	}
	return count
}`,
      solution: `func countSums(nums []int, target int) int {
	return walk(nums, target, 0, 0)
}

func walk(nums []int, target, start, total int) int {
	if total == target {
		return 1
	}
	count := 0
	for i := start; i < len(nums); i++ {
		if total+nums[i] > target {
			continue
		}
		count += walk(nums, target, i+1, total+nums[i])
	}
	return count
}`,
      explanation: {
        id: "`break` hanya aman kalau angkanya terurut naik: baru saat itu semua angka berikutnya pasti juga terlalu besar. Di slice acak, angka kecil bisa ada di belakang angka besar. Pakai `continue`, atau urutkan dulu.",
        en: "`break` is safe only when the numbers are sorted ascending: only then are all later numbers too big as well. In an unsorted slice a small number can sit behind a big one. Use `continue`, or sort first.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countSums([]int{5, 1, 2}, 3)", expected: "1" },
          { call: "countSums([]int{1, 2, 3}, 3)", expected: "2" },
          { call: "countSums([]int{4, 2, 3, 1}, 5)", expected: "2", hidden: true },
          { call: "countSums([]int{}, 0)", expected: "1", hidden: true },
          { call: "countSums([]int{7, 8}, 6)", expected: "0", hidden: true },
          { call: "countSums([]int{2, 2, 2}, 4)", expected: "3", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-backtracking-2-queens",
      prompt: {
        id: "`countQueens(n int) int` harus mengembalikan banyaknya cara menaruh `n` ratu di papan `n` × `n` sehingga tidak ada dua ratu di baris, kolom, atau diagonal yang sama. `n` dari 1 sampai 6. Kalau tidak ada cara, hasilnya 0. Kamu boleh menambah function bantu.",
        en: "`countQueens(n int) int` must return the number of ways to place `n` queens on an `n` × `n` board so that no two share a row, column or diagonal. `n` is from 1 to 6. If there is no way, the result is 0. You may add helper functions.",
      },
      starter: `func countQueens(n int) int {
	return 0
}`,
      solution: `func countQueens(n int) int {
	return place(n, make([]int, n), 0)
}

func safe(cols []int, row, col int) bool {
	for r := range row {
		diff := cols[r] - col
		if diff == 0 || diff == row-r || diff == r-row {
			return false
		}
	}
	return true
}

func place(n int, cols []int, row int) int {
	if row == n {
		return 1
	}
	count := 0
	for col := range n {
		if !safe(cols, row, col) {
			continue
		}
		cols[row] = col
		count += place(n, cols, row+1)
	}
	return count
}`,
      explanation: {
        id: "Isi satu baris per level, jadi aturan baris otomatis terpenuhi. Sebelum memanggil, periksa kolom dan diagonal terhadap ratu yang sudah ada. Dua ratu satu diagonal kalau selisih kolomnya sama dengan selisih barisnya.",
        en: "Fill one row per level, so the row rule holds by itself. Before the call, check the column and diagonals against the queens already placed. Two queens share a diagonal when their column difference equals their row difference.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countQueens(4)", expected: "2" },
          { call: "countQueens(1)", expected: "1" },
          { call: "countQueens(2)", expected: "0", hidden: true },
          { call: "countQueens(5)", expected: "10", hidden: true },
          { call: "countQueens(6)", expected: "4", hidden: true },
        ],
      },
    },
  ],
};

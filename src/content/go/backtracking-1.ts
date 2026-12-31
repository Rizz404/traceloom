import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "backtracking-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};

export const backtracking1: LevelContent = {
  lesson: {
    level: "backtracking-1",
    sections: [
      {
        title: { id: "Menyusuri labirin", en: "Walking a maze" },
        body: {
          id: "Di labirin, kamu memilih satu lorong dan mengikutinya. Saat mentok, kamu mundur ke persimpangan terakhir lalu mencoba lorong lain. Itulah backtracking.\n\nSetiap langkah punya tiga bagian. Choose: ambil satu pilihan. Explore: lanjutkan secara rekursif. Undo: batalkan pilihan itu.\n\nKeadaan yang sedang dibangun biasanya disimpan dalam slice `path`. `path = append(path, x)` untuk memilih, `path = path[:len(path)-1]` untuk membatalkan. Saat `path` sudah lengkap, itulah base case.\n\nMengapa harus undo? Pilihan berikutnya harus mulai dari keadaan yang sama. Tanpa undo, sisa pilihan dari cabang sebelumnya ikut terbawa. Dengan undo, setiap pilihan di satu level mulai dari keadaan yang persis sama, seperti saat kamu kembali ke persimpangan sebelum belok ke lorong lain.\n\nBentuk seluruh pencarian ini mirip pohon. Akarnya adalah keadaan kosong, setiap cabang adalah satu pilihan, dan setiap daun adalah hasil yang sudah lengkap.",
          en: "In a maze you pick one corridor and follow it. At a dead end you walk back to the last junction and try another corridor. That is backtracking.\n\nEach step has three parts. Choose: take one option. Explore: continue recursively. Undo: take that option back.\n\nThe thing being built is usually kept in a slice called `path`. Use `path = append(path, x)` to choose and `path = path[:len(path)-1]` to undo. When `path` is complete, you are at the base case.\n\nWhy undo? The next option must start from the same state. Without the undo, leftovers from an earlier branch travel along. With it, every option on one level starts from exactly the same state, like standing at the junction again before you turn into another corridor.\n\nThe whole search is shaped like a tree. The root is the empty state, each branch is one choice and each leaf is a finished result.",
        },
      },
      {
        title: { id: "Jejak satu program", en: "Tracing one program" },
        body: {
          id: "Program di bawah membentuk semua teks dua huruf dari a dan b. Baris 11 adalah base case. Baris 16 memilih, baris 17 menjelajah, baris 18 membatalkan. `path` ditulis di luar function, jadi semua pemanggilan memakai variabel yang sama. `strings.Join(path, \"\")` menyambung isi slice tanpa pemisah.\n\nJejaknya: pilih a, pilih a, cetak `aa`, batalkan a. Masih di level kedua, pilih b, cetak `ab`, batalkan b. Level kedua habis, jadi batalkan a di level pertama. Lalu pilih b dan ulangi, mencetak `ba` dan `bb`.\n\nPerhatikan bahwa recursion menyelesaikan satu cabang sampai habis sebelum pindah. Setiap `append` punya pasangan undo di level yang sama.",
          en: "The program below builds every two-letter text from a and b. Line 11 is the base case. Line 16 chooses, line 17 explores and line 18 undoes. `path` is declared outside the functions, so every call uses the same variable. `strings.Join(path, \"\")` glues the slice items with nothing in between.\n\nThe trace: choose a, choose a, print `aa`, undo a. Still on the second level, choose b, print `ab`, undo b. The second level is done, so undo the a on the first level. Then choose b and repeat, printing `ba` and `bb`.\n\nNotice that the recursion finishes a whole branch before it moves on. Every `append` has a matching undo on the same level.",
        },
        code: `package main

import (
	"fmt"
	"strings"
)

var path []string

func walk() {
	if len(path) == 2 {
		fmt.Println(strings.Join(path, ""))
		return
	}
	for _, ch := range []string{"a", "b"} {
		path = append(path, ch)
		walk()
		path = path[:len(path)-1]
	}
}

func main() {
	walk()
}`,
      },
      {
        title: { id: "Simpan salinan", en: "Store a copy" },
        body: {
          id: "Sebuah slice hanya menunjuk ke sebuah array. Kalau kamu menulis `result = append(result, path)`, yang disimpan bukan salinan isinya. Elemen di `result` dan `path` masih memakai array yang sama.\n\nUndo tidak menghapus apa pun dari array itu. `append` berikutnya menimpa tempat yang sama, dan hasil yang sudah disimpan ikut berubah. Simpan salinan dengan `append([]int{}, path...)` atau `slices.Clone(path)`.\n\nDi program bawah, baris terakhir mencetak `[[2] [1]]`. Isi pertama ikut berubah menjadi 2, sedangkan salinannya tetap 1.",
          en: "A slice only points into an array. If you write `result = append(result, path)`, no copy of the content is stored. The entry in `result` and `path` still use the same array.\n\nThe undo erases nothing from that array. The next `append` overwrites the same place, and the stored result changes with it. Store a copy with `append([]int{}, path...)` or `slices.Clone(path)`.\n\nIn the program below, the last line prints `[[2] [1]]`. The first entry changed to 2, while the copy stayed 1.",
        },
        code: `package main

import "fmt"

func main() {
	result := [][]int{}
	path := make([]int, 0, 2)
	path = append(path, 1)
	result = append(result, path)
	result = append(result, append([]int{}, path...))
	path = path[:len(path)-1]
	path = append(path, 2)
	fmt.Println(result)
}`,
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Tentukan kapan `path` dianggap lengkap. Tentukan pilihan apa saja yang ada di tiap level.\n\nPastikan setiap perubahan dibatalkan setelah pemanggilan rekursif, termasuk tanda seperti map huruf yang sudah dipakai.\n\nJika hasilnya aneh, cek dua hal dulu: ada undo yang hilang, atau kamu menyimpan `path` tanpa menyalinnya. Jumlah hasil bisa tumbuh sangat cepat, jadi coba dengan input kecil.",
          en: "Decide when `path` counts as complete. Decide which options each level has.\n\nMake sure every change is undone after the recursive call, including markers such as a map of used letters.\n\nIf the result looks odd, check two things first: a missing undo, or storing `path` without copying it. The number of results can grow very fast, so try small inputs.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-backtracking-1-push-pop",
      prompt: predict,
      explanation: {
        id: "`append` menambah di ujung dan `path[:len(path)-1]` membuang elemen ujung. Setelah m dibatalkan, `path` kembali berisi k saja sebelum n ditambahkan. Dua undo terakhir mengosongkan `path`, jadi `len` bernilai 0.",
        en: "`append` adds at the end and `path[:len(path)-1]` drops the last element. After m is undone, `path` holds only k again before n is added. The last two undos empty `path`, so `len` is 0.",
      },
      task: {
        type: "output",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	path := []string{}
	path = append(path, "k")
	path = append(path, "m")
	fmt.Println(strings.Join(path, ""))
	path = path[:len(path)-1]
	path = append(path, "n")
	fmt.Println(strings.Join(path, ""))
	path = path[:len(path)-1]
	path = path[:len(path)-1]
	fmt.Println(len(path))
}`,
      },
    },
    {
      ...base,
      id: "go-backtracking-1-binary-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [0 1].",
        en: "Fill in the variables right after the given line has run. Write slices like [0 1].",
      },
      explanation: {
        id: "Recursion masuk sedalam mungkin sebelum mencoba pilihan berikutnya. Setiap `append` diikuti undo di level yang sama, sehingga `path` kembali ke keadaan sebelum pilihan itu. Urutan isi `path` setelah `append`: [0], [0 0], [0 1], [1], dan seterusnya.",
        en: "The recursion goes as deep as it can before it tries the next option. Every `append` is followed by an undo at the same level, so `path` returns to its state before that choice. After each `append`, `path` goes [0], [0 0], [0 1], [1] and so on.",
      },
      task: {
        type: "trace",
        code: `package main

var path []int

func walk() {
	if len(path) == 2 {
		return
	}
	for d := range 2 {
		path = append(path, d)
		walk()
		path = path[:len(path)-1]
	}
}

func main() {
	walk()
}`,
        checkpoints: [
          { line: 10, visit: 2, variables: ["path", "d"] },
          { line: 10, visit: 3, variables: ["path", "d"] },
          { line: 10, visit: 4, variables: ["path", "d"] },
        ],
      },
    },
    {
      ...base,
      id: "go-backtracking-1-no-undo",
      prompt: {
        id: "Baris undo sengaja dihapus. Apa output program ini?",
        en: "The undo line was removed on purpose. What does this program print?",
      },
      code: `package main

import (
	"fmt"
	"strings"
)

func walk(path []string, depth int) {
	if depth == 1 {
		fmt.Println(strings.Join(path, ""))
		return
	}
	for _, ch := range []string{"m", "n"} {
		path = append(path, ch)
		walk(path, depth+1)
	}
}

func main() {
	walk([]string{}, 0)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "m lalu n", en: "m then n" },
            { id: "m lalu mn", en: "m then mn" },
            { id: "mn lalu mn", en: "mn then mn" },
            { id: "m lalu m", en: "m then m" },
          ],
        },
      ],
      explanation: {
        id: "Tanpa undo, m tetap ada di `path` milik pemanggilan itu saat n dicoba. Jadi yang dicetak adalah m lalu mn. Langkah undo membuat setiap pilihan mulai dari keadaan yang sama.",
        en: "Without the undo, m is still in the `path` of that call when n is tried. So it prints m and then mn. The undo step makes every option start from the same state.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-backtracking-1-leaf-order",
      prompt: predict,
      explanation: {
        id: "Level pertama memilih huruf pertama, level kedua memilih huruf kedua. Semua pilihan kedua habis dulu sebelum huruf pertama diganti. Huruf yang sama tidak diambil dua kali karena dilewati dengan `continue`. Di akhir `path` kosong lagi, jadi outputnya 0.",
        en: "The first level picks the first letter and the second level picks the second. All second choices are used up before the first letter changes. A letter is never taken twice because `continue` skips it. At the end `path` is empty again, so the last output is 0.",
      },
      task: {
        type: "output",
        code: `package main

import (
	"fmt"
	"slices"
	"strings"
)

var path []string

func walk() {
	if len(path) == 2 {
		fmt.Println(strings.Join(path, ""))
		return
	}
	for _, ch := range []string{"r", "s", "t"} {
		if slices.Contains(path, ch) {
			continue
		}
		path = append(path, ch)
		walk()
		path = path[:len(path)-1]
	}
}

func main() {
	walk()
	fmt.Println(len(path))
}`,
      },
    },
    {
      ...base,
      id: "go-backtracking-1-shared-array",
      prompt: {
        id: "`path` dibuat dengan tempat untuk satu elemen. Apa output program ini?",
        en: "`path` is created with room for one element. What does this program print?",
      },
      code: `package main

import "fmt"

var result [][]int

func walk(path []int) {
	if len(path) == 1 {
		result = append(result, path)
		return
	}
	for _, d := range []int{3, 4} {
		path = append(path, d)
		walk(path)
		path = path[:len(path)-1]
	}
}

func main() {
	walk(make([]int, 0, 1))
	fmt.Println(result)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "`[[3] [4]]`", en: "`[[3] [4]]`" },
            { id: "`[[4] [4]]`", en: "`[[4] [4]]`" },
            { id: "`[[] []]`", en: "`[[] []]`" },
            { id: "`[[3] [3]]`", en: "`[[3] [3]]`" },
          ],
        },
      ],
      explanation: {
        id: "`result = append(result, path)` tidak menyalin isi `path`. Kedua hasil memakai array yang sama. Saat 4 dipilih, `append` menimpa 3 di array itu, jadi keduanya terlihat `[4]`. Simpan salinan dengan `append([]int{}, path...)`.",
        en: "`result = append(result, path)` does not copy the content of `path`. Both results use the same array. When 4 is chosen, `append` overwrites the 3 in that array, so both look like `[4]`. Store a copy with `append([]int{}, path...)`.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-backtracking-1-words",
      prompt: {
        id: "`words(letters string, k int) []string` harus mengembalikan semua string sepanjang `k` yang dibentuk dari karakter di `letters`. Karakter boleh dipakai berulang. Urutkan mengikuti urutan karakter di `letters`, dengan posisi paling kiri berubah paling lambat. Karakter di `letters` adalah huruf kecil yang berbeda, `letters` boleh kosong, dan `k` dari 0 sampai 8. Hasilnya tidak pernah lebih dari 10000 string. Untuk `k` = 0 hasilnya berisi satu string kosong. Kamu boleh menambah function bantu.",
        en: "`words(letters string, k int) []string` must return every string of length `k` made from the characters of `letters`. A character may be used more than once. Order them by the order of the characters in `letters`, with the leftmost position changing slowest. The characters in `letters` are different lowercase letters, `letters` may be empty, and `k` is from 0 to 8. The result never has more than 10000 strings. For `k` = 0 the result holds one empty string. You may add helper functions.",
      },
      starter: `func words(letters string, k int) []string {
	return nil
}`,
      solution: `func words(letters string, k int) []string {
	result := []string{}
	var build func(text string)
	build = func(text string) {
		if len(text) == k {
			result = append(result, text)
			return
		}
		for i := range len(letters) {
			build(text + letters[i:i+1])
		}
	}
	build("")
	return result
}`,
      explanation: {
        id: "Pilih satu karakter, lalu lanjutkan secara rekursif. Base case tercapai saat teksnya sepanjang `k`. `text + letters[i:i+1]` membuat string baru, jadi tidak perlu undo. Jika `letters` kosong dan `k` > 0, loop tidak berjalan sehingga hasilnya kosong.",
        en: "Choose a character, then recurse. The base case is reached when the text has length `k`. `text + letters[i:i+1]` makes a new string, so no undo is needed. If `letters` is empty and `k` > 0, the loop never runs, so the result is empty.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'words("ab", 2)', expected: '[]string{"aa", "ab", "ba", "bb"}' },
          { call: 'words("xyz", 1)', expected: '[]string{"x", "y", "z"}' },
          { call: 'words("ab", 0)', expected: '[]string{""}', hidden: true },
          { call: 'len(words("", 2))', expected: "0", hidden: true },
          { call: 'words("q", 3)', expected: '[]string{"qqq"}', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-backtracking-1-every-node",
      prompt: predict,
      ...varying(
        [4, 1],
        (int) => [int(1, 9), int(1, 8)],
        ([a, shift]) => {
          const b = ((a - 1 + shift) % 9) + 1;
          return {
            explanation: {
              id: `\`fmt.Println\` ada di awal \`walk\`, sebelum base case. Jadi setiap keadaan dicetak, bukan hanya yang lengkap: <> dulu, lalu <${a}> beserta dua anaknya, lalu <${b}> beserta dua anaknya. Totalnya 1 + 2 + 4 = 7 baris.`,
              en: `\`fmt.Println\` is at the start of \`walk\`, before the base case. So every state is printed, not only the complete ones: <> first, then <${a}> with its two children, then <${b}> with its two children. That is 1 + 2 + 4 = 7 lines.`,
            },
            task: {
              type: "output",
              code: `package main

import (
	"fmt"
	"strings"
)

var path []string

func walk() {
	fmt.Println("<" + strings.Join(path, "") + ">")
	if len(path) == 2 {
		return
	}
	for _, ch := range []string{"${a}", "${b}"} {
		path = append(path, ch)
		walk()
		path = path[:len(path)-1]
	}
}

func main() {
	walk()
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-backtracking-1-options-per-level",
      prompt: predict,
      ...varying(
        [1, 5, 7, 3, 6],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(1, 3), int(4, 6)],
        ([a, b, c, d, e]) => ({
          explanation: {
            id: `Setiap level punya pilihannya sendiri, sesuai \`len(path)\`. Level terakhir (${d} atau ${e}) berganti paling cepat. Level tengah hanya punya ${c}, jadi selalu sama. Level pertama baru berganti ke ${b} setelah semua hasil dengan ${a} selesai. Totalnya 2 × 1 × 2 = 4.`,
            en: `Every level has its own options, picked by \`len(path)\`. The last level (${d} or ${e}) changes fastest. The middle level only has ${c}, so it is always the same. The first level moves to ${b} only after all results with ${a} are done. That is 2 × 1 × 2 = 4.`,
          },
          task: {
            type: "output",
            code: `package main

import (
	"fmt"
	"strings"
)

var options = [][]string{{"${a}", "${b}"}, {"${c}"}, {"${d}", "${e}"}}
var path []string

func walk() {
	if len(path) == len(options) {
		fmt.Println(strings.Join(path, ""))
		return
	}
	for _, ch := range options[len(path)] {
		path = append(path, ch)
		walk()
		path = path[:len(path)-1]
	}
}

func main() {
	walk()
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-backtracking-1-undo-total",
      prompt: predict,
      ...varying(
        [12, 4, 9],
        (int) => [int(10, 30), int(1, 4), int(5, 9)],
        ([start, a, b]) => ({
          explanation: {
            id: `Di sini yang dibangun adalah angka, jadi undo-nya adalah \`total -= x\`. Setiap daun mulai dari ${start} ditambah dua pilihan: ${start + 2 * a}, ${start + a + b}, ${start + b + a}, ${start + 2 * b}. Karena setiap tambah dibatalkan, baris terakhir output kembali ${start}.`,
            en: `Here the thing being built is a number, so the undo is \`total -= x\`. Every leaf is ${start} plus two choices: ${start + 2 * a}, ${start + a + b}, ${start + b + a}, ${start + 2 * b}. Since every addition is undone, the last output line is ${start} again.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

var total = ${start}

func walk(depth int) {
	if depth == 2 {
		fmt.Println(total)
		return
	}
	for _, x := range []int{${a}, ${b}} {
		total += x
		walk(depth + 1)
		total -= x
	}
}

func main() {
	walk(0)
	fmt.Println(total)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-backtracking-1-trace-used",
      prompt: {
        id: "`used[i]` bernilai 1 kalau `items[i]` sedang ada di `path`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 0].",
        en: "`used[i]` is 1 while `items[i]` is in `path`. Fill in the variables right after the given line has run. Write slices like [1 0].",
      },
      ...varying(
        [2, 4, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Setelah [${x} ${y} ${z}], dua level dibatalkan: ${z} lalu ${y}. Tanda \`used\` ikut kembali ke 0, sehingga ${z} bisa dipilih di posisi kedua dengan \`used\` = [1 0 1], lalu ${y} dipilih lagi di posisi ketiga.`,
            en: `After [${x} ${y} ${z}], two levels are undone: ${z} and then ${y}. The \`used\` marks go back to 0 too, so ${z} can take the second place with \`used\` = [1 0 1], and then ${y} is picked again for the third place.`,
          },
          task: {
            type: "trace",
            code: `package main

var items = []int{${x}, ${y}, ${z}}
var used = []int{0, 0, 0}
var path []int

func walk() {
	if len(path) == 3 {
		return
	}
	for i := range 3 {
		if used[i] == 1 {
			continue
		}
		used[i] = 1
		path = append(path, items[i])
		walk()
		path = path[:len(path)-1]
		used[i] = 0
	}
}

func main() {
	walk()
}`,
            checkpoints: [
              { line: 16, visit: 3, variables: ["path", "used"] },
              { line: 16, visit: 4, variables: ["path", "used"] },
              { line: 16, visit: 5, variables: ["path", "used"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-backtracking-1-trace-after-undo",
      prompt: {
        id: "Program ini menjelajahi semua jalan di kisi: 1 berarti ke kanan, 0 berarti ke bawah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya. Tulis slice seperti [1 0].",
        en: "This program explores all routes in a grid: 1 means right, 0 means down. Fill in the variables right after the given line has run, for the call that runs it. Write slices like [1 0].",
      },
      explanation: {
        id: "Baris 12 adalah undo untuk langkah ke kanan. Saat pertama berjalan, `path` tinggal [1] di pemanggilan `right` = 1. Kedua, `path` kembali ke [1 0]. Ketiga, seluruh cabang kanan dari titik awal selesai, jadi `path` kosong. `right` dan `down` tidak pernah diubah, tiap pemanggilan punya nilainya sendiri.",
        en: "Line 12 is the undo for a step to the right. The first time, `path` is back to [1] in the call with `right` = 1. The second time it is back to [1 0]. The third time the whole right branch from the start is done, so `path` is empty. `right` and `down` are never changed, each call has its own.",
      },
      task: {
        type: "trace",
        code: `package main

var path []int

func walk(right, down int) {
	if right == 0 && down == 0 {
		return
	}
	if right > 0 {
		path = append(path, 1)
		walk(right-1, down)
		path = path[:len(path)-1]
	}
	if down > 0 {
		path = append(path, 0)
		walk(right, down-1)
		path = path[:len(path)-1]
	}
}

func main() {
	walk(2, 1)
}`,
        checkpoints: [
          { line: 12, visit: 1, variables: ["path", "right", "down"] },
          { line: 12, visit: 2, variables: ["path", "right", "down"] },
          { line: 12, visit: 3, variables: ["path", "right", "down"] },
        ],
      },
    },
    {
      ...base,
      id: "go-backtracking-1-count-work",
      prompt: { id: "Jawab dua pertanyaan tentang program ini.", en: "Answer two questions about this program." },
      code: `package main

import (
	"fmt"
	"strings"
)

var path []string

func walk() {
	if len(path) == 3 {
		fmt.Println(strings.Join(path, ""))
		return
	}
	for _, ch := range []string{"a", "b", "c"} {
		path = append(path, ch)
		walk()
		path = path[:len(path)-1]
	}
}

func main() {
	walk()
}`,
      choices: [
        {
          prompt: { id: "Berapa baris yang dicetak?", en: "How many lines are printed?" },
          options: [
            { id: "9", en: "9" },
            { id: "27", en: "27" },
            { id: "39", en: "39" },
            { id: "81", en: "81" },
          ],
        },
        {
          prompt: { id: "Berapa kali `append` dijalankan seluruhnya?", en: "How many times does `append` run in total?" },
          options: [
            { id: "81", en: "81" },
            { id: "27", en: "27" },
            { id: "9", en: "9" },
            { id: "39", en: "39" },
          ],
        },
      ],
      explanation: {
        id: "Setiap level punya 3 pilihan, jadi ada 3 × 3 × 3 = 27 hasil lengkap. `append` terjadi di setiap cabang, bukan hanya di ujung: 3 di level pertama, 9 di level kedua, dan 27 di level ketiga, jumlahnya 39.",
        en: "Every level has 3 options, so there are 3 × 3 × 3 = 27 complete results. An `append` happens on every branch, not only at the ends: 3 on the first level, 9 on the second and 27 on the third, 39 in total.",
      },
      task: { type: "choice", answers: [1, 3] },
    },
    {
      ...base,
      id: "go-backtracking-1-undo-after-loop",
      prompt: {
        id: "Baris undo dipindah ke bawah loop. Apa output program ini?",
        en: "The undo line was moved below the loop. What does this program print?",
      },
      code: `package main

import (
	"fmt"
	"strings"
)

var path []string

func walk(depth int) {
	if depth == 2 {
		fmt.Println(strings.Join(path, ""))
		return
	}
	for _, ch := range []string{"x", "y"} {
		path = append(path, ch)
		walk(depth + 1)
	}
	path = path[:len(path)-1]
}

func main() {
	walk(0)
}`,
      choices: [
        {
          prompt: { id: "Output, baris demi baris", en: "Output, line by line" },
          options: [
            { id: "xx, xy, yx, yy", en: "xx, xy, yx, yy" },
            { id: "xx, xxy, yx, yxy", en: "xx, xxy, yx, yxy" },
            { id: "xx, xxy, xxyx, xxyxy", en: "xx, xxy, xxyx, xxyxy" },
            { id: "xx, xy, xyx, xyy", en: "xx, xy, xyx, xyy" },
          ],
        },
      ],
      explanation: {
        id: "Loop menambah dua huruf tetapi hanya satu yang dibuang setelahnya. Sisanya menumpuk di `path`: xx, lalu xxy. Setelah satu undo tersisa xx, lalu cabang y menambah di atasnya menjadi xxyx dan xxyxy. Setiap `append` butuh undo sendiri di dalam loop.",
        en: "The loop adds two letters but only one is removed afterwards. The rest piles up in `path`: xx, then xxy. After the single undo xx is left, and the y branch builds on top of it: xxyx and xxyxy. Every `append` needs its own undo inside the loop.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-backtracking-1-fix-arrange",
      prompt: {
        id: "`arrange(letters string, k int) []string` harus mengembalikan semua string sepanjang `k` dari huruf di `letters`, tiap huruf paling banyak sekali per string, diurutkan mengikuti urutan huruf di `letters`. Kode ini salah. Perbaiki. Huruf di `letters` adalah huruf kecil yang berbeda, paling banyak 6, dan `k` ≥ 0. Untuk `k` = 0 hasilnya berisi satu string kosong, dan kalau `k` lebih dari banyaknya huruf hasilnya kosong.",
        en: "`arrange(letters string, k int) []string` must return every string of length `k` made from the letters in `letters`, using each letter at most once per string, ordered by the order of the letters. This code is wrong. Fix it. The letters are different lowercase letters, there are at most 6, and `k` ≥ 0. For `k` = 0 the result holds one empty string, and when `k` is more than the number of letters it is empty.",
      },
      starter: `func arrange(letters string, k int) []string {
	result := []string{}
	used := map[string]bool{}
	var build func(text string)
	build = func(text string) {
		if len(text) == k {
			result = append(result, text)
			return
		}
		for i := range len(letters) {
			ch := letters[i : i+1]
			if used[ch] {
				continue
			}
			used[ch] = true
			build(text + ch)
		}
	}
	build("")
	return result
}`,
      solution: `func arrange(letters string, k int) []string {
	result := []string{}
	used := map[string]bool{}
	var build func(text string)
	build = func(text string) {
		if len(text) == k {
			result = append(result, text)
			return
		}
		for i := range len(letters) {
			ch := letters[i : i+1]
			if used[ch] {
				continue
			}
			used[ch] = true
			build(text + ch)
			used[ch] = false
		}
	}
	build("")
	return result
}`,
      explanation: {
        id: "`text + ch` membuat string baru, jadi teksnya tidak perlu undo. Tetapi `used` adalah satu map yang dipakai bersama. Huruf yang sudah ditandai tidak pernah dilepas, sehingga cabang berikutnya tidak bisa memakainya. Tambahkan `used[ch] = false` setelah pemanggilan.",
        en: "`text + ch` makes a new string, so the text needs no undo. But `used` is one shared map. A marked letter is never released, so later branches cannot take it. Add `used[ch] = false` after the call.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'arrange("abc", 2)', expected: '[]string{"ab", "ac", "ba", "bc", "ca", "cb"}' },
          { call: 'arrange("xy", 2)', expected: '[]string{"xy", "yx"}' },
          { call: 'arrange("ab", 0)', expected: '[]string{""}', hidden: true },
          { call: 'len(arrange("ab", 3))', expected: "0", hidden: true },
          { call: 'arrange("qrs", 1)', expected: '[]string{"q", "r", "s"}', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-backtracking-1-cuts",
      prompt: {
        id: "Potong `text` menjadi potongan sepanjang 1 atau 2 karakter, tanpa mengubah urutan. `cuts(text string) []string` harus mengembalikan semua cara, tiap cara ditulis dengan `|` di antara potongan. Di setiap posisi coba potongan 1 karakter dulu, baru 2. `text` hanya berisi huruf tanpa aksen, paling banyak 10. Untuk `text` kosong hasilnya berisi satu string kosong. Kamu boleh menambah function bantu, dan memakai `strings` tanpa `import`.",
        en: "Cut `text` into pieces of 1 or 2 characters, keeping the order. `cuts(text string) []string` must return every way to do it, each written with `|` between the pieces. At every position try the piece of 1 character first, then 2. `text` holds only unaccented letters, at most 10. For an empty `text` the result holds one empty string. You may add helper functions, and use `strings` without an `import`.",
      },
      starter: `func cuts(text string) []string {
	return nil
}`,
      solution: `func cuts(text string) []string {
	result := []string{}
	path := []string{}
	var cut func(start int)
	cut = func(start int) {
		if start == len(text) {
			result = append(result, strings.Join(path, "|"))
			return
		}
		for size := 1; size <= 2; size++ {
			if start+size > len(text) {
				continue
			}
			path = append(path, text[start:start+size])
			cut(start + size)
			path = path[:len(path)-1]
		}
	}
	cut(0)
	return result
}`,
      explanation: {
        id: "Pilihannya adalah panjang potongan berikutnya. Ambil potongan itu, lanjutkan dari posisi setelahnya, lalu buang. Lewati ukuran yang melewati akhir teks. Base case tercapai saat posisinya sama dengan panjang teks.",
        en: "The choice is the length of the next piece. Take that piece, continue from the position after it, then remove it. Skip a size that runs past the end. The base case is reached when the position equals the length of the text.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'cuts("abc")', expected: '[]string{"a|b|c", "a|bc", "ab|c"}' },
          { call: 'cuts("no")', expected: '[]string{"n|o", "no"}' },
          { call: 'cuts("")', expected: '[]string{""}', hidden: true },
          { call: 'cuts("z")', expected: '[]string{"z"}', hidden: true },
          { call: 'cuts("wxyz")', expected: '[]string{"w|x|y|z", "w|x|yz", "w|xy|z", "wx|y|z", "wx|yz"}', hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";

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
  ],
};

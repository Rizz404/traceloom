import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "frequency-counter-1" };

export const frequencyCounter1: LevelContent = {
  lesson: {
    level: "frequency-counter-1",
    sections: [
      {
        title: { id: "Menghitung dengan turus", en: "Counting with tally marks" },
        body: {
          id: "Saat menghitung suara ketua kelas, kamu tidak membaca ulang semua kertas untuk tiap calon. Kamu membaca setiap kertas sekali, lalu menambah satu turus di samping nama yang tertulis.\n\nFrequency counter bekerja sama persis. Kamu memakai `map`: key-nya item yang dihitung, value-nya banyak kemunculan. Setiap elemen dibaca sekali. `for _, ch := range \"apple\"` memberi huruf satu per satu sebagai `rune`.\n\nBaris pentingnya adalah `counts[ch]++`. Jika `ch` belum ada, nilai awalnya adalah zero value, yaitu 0, lalu ditambah 1.\n\nPada program di bawah, huruf a, p, p, l, dan e dibaca berurutan. Huruf p muncul dua kali, sehingga baris 10 mencetak 2. Baris 11 mencetak 4 karena hanya ada empat huruf yang berbeda, walaupun kata itu punya lima huruf.",
          en: "When you count votes for a class president, you do not reread every paper for each candidate. You read each paper once and add one tally mark next to the name on it.\n\nA frequency counter works the same way. You use a `map`: the key is the item being counted and the value is how often it appears. Every element is read once. `for _, ch := range \"apple\"` gives the letters one at a time as `rune` values.\n\nThe key line is `counts[ch]++`. If `ch` is not there yet, it starts from the zero value, 0, and 1 is added.\n\nIn the program below, the letters a, p, p, l and e are read in order. The letter p appears twice, so line 10 prints 2. Line 11 prints 4 because there are only four distinct letters, although the word has five.",
        },
        code: `package main

import "fmt"

func main() {
	counts := map[rune]int{}
	for _, ch := range "apple" {
		counts[ch]++
	}
	fmt.Println(counts['p'])
	fmt.Println(len(counts))
}`,
      },
      {
        title: { id: "Membandingkan dua frekuensi", en: "Comparing two frequencies" },
        body: {
          id: "Untuk memastikan dua kata memakai huruf yang sama sama banyak, hitung kata pertama, lalu kurangi hitungannya saat membaca kata kedua. Ibarat meminjam huruf dari stok.\n\nKalau stok sebuah huruf sudah 0 tetapi masih diminta, kedua kata tidak cocok. Kalau panjang keduanya sama dan stok tidak pernah kurang, semua hitungan pasti habis pas.\n\nJejaki programnya untuk `tab` dan `bat`. Stok awal t, a, b masing-masing 1. Loop kedua mengambil b, a, lalu t. Tidak ada yang kurang, jadi baris terakhir mencetak `true`.",
          en: "To check that two words use the same letters the same number of times, count the first word, then lower the counts while reading the second. It is like borrowing letters from a stock.\n\nIf a letter's stock is 0 and it is still requested, the words do not match. If both have the same length and the stock never runs short, every count ends exactly at zero.\n\nTrace the program for `tab` and `bat`. The stock starts with t, a and b at 1 each. The second loop takes b, then a, then t. Nothing runs short, so the last line prints `true`.",
        },
        code: `package main

import "fmt"

func main() {
	stock := map[rune]int{}
	for _, ch := range "tab" {
		stock[ch]++
	}
	ok := true
	for _, ch := range "bat" {
		if stock[ch] == 0 {
			ok = false
		} else {
			stock[ch]--
		}
	}
	fmt.Println(ok)
}`,
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Memakai set saja tidak cukup. Go tidak punya tipe set, jadi biasanya dipakai `map[rune]bool`. Map itu tahu huruf apa yang ada, tetapi tidak tahu jumlahnya. `aab` dan `abb` menghasilkan isi yang sama.\n\nMembaca key yang tidak ada memberi 0, sama seperti key yang nilainya 0. Kalau bedanya penting, pakai comma-ok: `n, ok := counts[ch]`. Lupa memeriksa panjang membuat `ab` dianggap cocok dengan `a`.\n\nMenghitung dengan dua loop bersarang juga benar, tetapi untuk n elemen bisa butuh sekitar n² perbandingan. Dengan `map`, satu putaran cukup, rata-rata O(n). Harganya adalah memori tambahan untuk menyimpan hitungan.",
          en: "A set alone is not enough. Go has no set type, so a `map[rune]bool` is commonly used. That map knows which letters exist but not how many. `aab` and `abb` give the same content.\n\nReading a missing key gives 0, the same as a key whose value is 0. When the difference matters, use comma-ok: `n, ok := counts[ch]`. Forgetting the length check lets `ab` match `a`.\n\nCounting with two nested loops is also correct, but for n elements it can take about n² comparisons. With a `map`, one pass is enough, O(n) on average. The price is extra memory for the counts.",
        },
      },
      {
        title: { id: "Ringkasan dan [26]int", en: "Summary and [26]int" },
        body: {
          id: "Tanyakan dulu: apakah jumlah kemunculan penting? Jika ya, simpan `int` di `map`, bukan `bool`.\n\nBangun hitungan dalam satu putaran. Pakai hitungan itu di putaran berikutnya untuk mencari, mengurangi, atau membandingkan.\n\nKalau hurufnya pasti hanya `a` sampai `z`, array `[26]int` sudah cukup. Index-nya `ch - 'a'`: `a` menjadi 0 dan `p` menjadi 15. Dua array bisa dibandingkan langsung dengan `==`.",
          en: "Ask first: does the number of appearances matter? If so, store an `int` in the `map`, not a `bool`.\n\nBuild the counts in one pass. Use them in the next pass to search, subtract or compare.\n\nIf the letters are surely only `a` to `z`, an array `[26]int` is enough. The index is `ch - 'a'`: `a` becomes 0 and `p` becomes 15. Two arrays can be compared directly with `==`.",
        },
        code: `package main

import "fmt"

func main() {
	var counts [26]int
	for _, ch := range "apple" {
		counts[ch-'a']++
	}
	fmt.Println(counts['p'-'a'])
	fmt.Println(counts['z'-'a'])
}`,
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-frequency-counter-1-build",
      prompt: {
        id: "Tulis semua output program, satu baris per `fmt.Println()`.",
        en: "Write everything the program prints, one line per `fmt.Println()`.",
      },
      explanation: {
        id: "`map` menyimpan satu hitungan per huruf yang berbeda: c = 2, o = 3, n = 1. Huruf z tidak pernah dimasukkan, jadi comma-ok memberi `0 false`: zero value dan tanda bahwa key tidak ada. `len` menghitung banyaknya key, bukan panjang string.",
        en: "The `map` keeps one count per distinct letter: c = 2, o = 3, n = 1. The letter z was never stored, so comma-ok gives `0 false`: the zero value and a sign that the key is missing. `len` counts the keys, not the length of the string.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	counts := map[rune]int{}
	for _, ch := range "cocoon" {
		counts[ch]++
	}
	fmt.Println(counts['o'])
	n, ok := counts['z']
	fmt.Println(n, ok)
	fmt.Println(len(counts))
}`,
      },
    },
    {
      ...base,
      id: "go-frequency-counter-1-set-trap",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func sameLetters(a, b string) bool {
	seen := map[rune]bool{}
	for _, ch := range a {
		seen[ch] = true
	}
	for _, ch := range b {
		if !seen[ch] {
			return false
		}
	}
	return len(a) == len(b)
}

func main() {
	fmt.Println(sameLetters("xxy", "xyy"))
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "`true`", en: "`true`" },
            { id: "`false`", en: "`false`" },
            { id: "`nil`", en: "`nil`" },
          ],
        },
      ],
      explanation: {
        id: "`map[rune]bool` hanya tahu huruf apa yang ada, bukan berapa kali. Semua huruf di \"xyy\" ada di \"xxy\" dan panjangnya sama, jadi hasilnya `true` walaupun frekuensinya berbeda. Perbandingan frekuensi butuh hitungan.",
        en: "A `map[rune]bool` only knows which letters exist, not how many times. Every letter of \"xyy\" appears in \"xxy\" and the lengths match, so the result is `true` although the frequencies differ. Comparing frequencies needs counts.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-frequency-counter-1-anagram",
      prompt: {
        id: "`isAnagram(a, b string) bool` harus mengembalikan `true` jika `b` berisi karakter yang persis sama dengan `a`, masing-masing sama banyaknya, dalam urutan apa pun. Huruf besar berbeda dari huruf kecil. Kedua string boleh kosong.",
        en: "`isAnagram(a, b string) bool` must return `true` when `b` holds exactly the same characters as `a`, each the same number of times, in any order. Uppercase differs from lowercase. Both strings may be empty.",
      },
      starter: `func isAnagram(a, b string) bool {
	return len(a) == len(b)
}`,
      solution: `func isAnagram(a, b string) bool {
	if len(a) != len(b) {
		return false
	}
	counts := map[rune]int{}
	for _, ch := range a {
		counts[ch]++
	}
	for _, ch := range b {
		if counts[ch] == 0 {
			return false
		}
		counts[ch]--
	}
	return true
}`,
      explanation: {
        id: "Hitung karakter `a`, lalu kurangi satu untuk setiap karakter `b`. Jika ada karakter yang jatahnya sudah habis, jawabannya `false`. Memeriksa panjang saja atau keberadaan huruf saja tidak cukup. `[26]int` tidak cukup di sini, karena karakternya tidak dibatasi.",
        en: "Count the characters of `a`, then take one away for each character of `b`. If a character has none left, the answer is `false`. Checking only the length or only which letters exist is not enough. A `[26]int` is not enough here, because the characters are not limited.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'isAnagram("listen", "silent")', expected: "true" },
          { call: 'isAnagram("abc", "abd")', expected: "false" },
          { call: 'isAnagram("", "")', expected: "true", hidden: true },
          { call: 'isAnagram("aab", "abb")', expected: "false", hidden: true },
          { call: 'isAnagram("Ab", "ab")', expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-frequency-counter-1-spend",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Stok awal x = 2 dan y = 1. Setiap huruf yang terpakai mengurangi stoknya. Huruf x ketiga menemukan sisa 0, sehingga `ok` menjadi `false` dan `used` tetap 3.",
        en: "The stock starts at x = 2 and y = 1. Each used letter lowers its stock. The third x finds 0 left, so `ok` becomes `false` and `used` stays 3.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	stock := map[string]int{"x": 2, "y": 1}
	used := 0
	ok := true
	for _, item := range []string{"x", "y", "x", "x"} {
		left := stock[item]
		if left == 0 {
			ok = false
			break
		}
		stock[item] = left - 1
		used++
	}
	fmt.Println(ok, used)
}`,
        checkpoints: [
          { line: 16, visit: 1, variables: ["item", "left", "used"] },
          { line: 16, visit: 3, variables: ["item", "left", "used"] },
          { line: 18, visit: 1, variables: ["ok", "used"] },
        ],
      },
    },
    {
      ...base,
      id: "go-frequency-counter-1-slow-count",
      prompt: {
        id: "Hitung hanya pemanggilan `fmt.Println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `fmt.Println()` calls when `work(n)` is called once. How many are there for n = 8, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Untuk setiap `i`, loop dalam menyisir semua n posisi, jadi ada n x n = n² output. Menghitung frekuensi dengan cara ini tumbuh kuadratik. Satu putaran dengan `map` cukup n langkah.",
        en: "For every `i` the inner loop scans all n positions, so there are n x n = n² lines of output. Counting frequencies this way grows quadratically. One pass with a `map` needs only n steps.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	for i := range n {
		count := 0
		for j := range n {
			fmt.Println("compare", i, j)
			if i%3 == j%3 {
				count++
			}
		}
	}
}`,
        call: "work(n)",
        n: 8,
        formula: "n^2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "go-frequency-counter-1-first-unique",
      prompt: {
        id: "`firstUnique(text string) (int, bool)` harus mengembalikan index karakter pertama yang muncul tepat satu kali di `text`, lalu `true`. Jika tidak ada, kembalikan `0, false`. `text` hanya berisi huruf kecil `a` sampai `z` dan boleh kosong. `check` hanya untuk tes, dan package `fmt` dipakai tanpa import.",
        en: "`firstUnique(text string) (int, bool)` must return the index of the first character that appears exactly once in `text`, then `true`. When there is none, return `0, false`. `text` holds only the lowercase letters `a` to `z` and may be empty. `check` is only for the tests, and the package `fmt` is used without an import.",
      },
      starter: `// Only for the tests: both results as text.
func check(text string) string {
	index, ok := firstUnique(text)
	return fmt.Sprint(index, ok)
}

func firstUnique(text string) (int, bool) {
	return 0, false
}`,
      solution: `// Only for the tests: both results as text.
func check(text string) string {
	index, ok := firstUnique(text)
	return fmt.Sprint(index, ok)
}

func firstUnique(text string) (int, bool) {
	var counts [26]int
	for _, ch := range text {
		counts[ch-'a']++
	}
	for i, ch := range text {
		if counts[ch-'a'] == 1 {
			return i, true
		}
	}
	return 0, false
}`,
      explanation: {
        id: "Putaran pertama menghitung semua karakter. Putaran kedua berjalan sesuai urutan `text` dan mengembalikan index pertama yang hitungannya 1. Hitungan harus lengkap dulu, karena sebuah karakter bisa muncul lagi belakangan.",
        en: "The first pass counts every character. The second pass goes in `text` order and returns the first index whose count is 1. The counts must be complete first, because a character can show up again later.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'check("swiss")', expected: '"1 true"' },
          { call: 'check("level")', expected: '"2 true"' },
          { call: 'check("")', expected: '"0 false"', hidden: true },
          { call: 'check("aabb")', expected: '"0 false"', hidden: true },
          { call: 'check("z")', expected: '"0 true"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-frequency-counter-1-tie",
      prompt: {
        id: "Tulis semua output program, satu baris per `fmt.Println()`.",
        en: "Write everything the program prints, one line per `fmt.Println()`.",
      },
      ...varying(
        [6, 2, 4, 4],
        (int) => [int(0, 8), int(1, 3), int(4, 5), int(2, 4)],
        ([start, near, far, m]) => {
          const p = "abdkmnrst"[start];
          const q = "abdkmnrst"[(start + near) % 9];
          const r = "abdkmnrst"[(start + far) % 9];
          return {
            explanation: {
              id: `${p} dan ${q} sama-sama muncul ${m} kali. Loop terakhir berjalan sesuai urutan \`text\`, bukan urutan \`map\`, dan hanya mengganti \`best\` kalau hitungannya LEBIH besar. ${p} dibaca lebih dulu, jadi ia bertahan, walaupun ${q} yang lebih dulu terkumpul ${m} huruf di dalam \`text\`.`,
              en: `${p} and ${q} both appear ${m} times. The last loop goes in \`text\` order, not \`map\` order, and replaces \`best\` only when a count is GREATER. ${p} is read first, so it stays, although ${q} is the first to collect ${m} letters inside \`text\`.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	text := "${p + q.repeat(m) + r + p.repeat(m - 1)}"
	counts := map[rune]int{}
	for _, ch := range text {
		counts[ch]++
	}
	best := ' '
	top := 0
	for _, ch := range text {
		if counts[ch] > top {
			top = counts[ch]
			best = ch
		}
	}
	fmt.Println(string(best), top)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-frequency-counter-1-pairs",
      prompt: {
        id: "Tulis semua output program, satu baris per `fmt.Println()`.",
        en: "Write everything the program prints, one line per `fmt.Println()`.",
      },
      ...varying(
        [5, 4, 3],
        (int) => [int(1, 9), int(1, 9), int(3, 5)],
        ([a, gap, m]) => {
          const b = a + gap;
          const nums = [a, b, ...Array<number>(m - 1).fill(a), b];
          const own = (m * (m - 1)) / 2;
          return {
            explanation: {
              id: `Sebelum dicatat, setiap elemen berpasangan dengan semua kemunculan nilai yang sama sebelumnya. Nilai ${a} muncul ${m} kali dan memberi ${own} pasangan, sedangkan ${b} memberi 1. Totalnya ${own + 1}. Angka kedua adalah banyaknya nilai berbeda, yaitu 2.`,
              en: `Before it is recorded, each element pairs with every earlier appearance of the same value. The value ${a} appears ${m} times and gives ${own} pairs, while ${b} gives 1. The total is ${own + 1}. The second number is how many distinct values there are, 2.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	nums := []int{${nums.join(", ")}}
	seen := map[int]int{}
	pairs := 0
	for _, x := range nums {
		pairs += seen[x]
		seen[x]++
	}
	fmt.Println(pairs, len(seen))
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-frequency-counter-1-balance",
      prompt: {
        id: "Tulis semua output program, satu baris per `fmt.Println()`.",
        en: "Write everything the program prints, one line per `fmt.Println()`.",
      },
      ...varying(
        [2, 3, 1, 1],
        (int) => [int(1, 3), int(3, 5), int(1, 2), int(1, 3)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `\`first\` menambah hitungan dan \`second\` menguranginya. d kembali ke 0, jadi tidak dicetak. e tersisa ${q - r}. f tidak ada di \`first\`, sehingga hitungannya turun di bawah nol, menjadi ${-s}. Nilai negatif berarti \`second\` punya lebih banyak.`,
            en: `\`first\` raises the counts and \`second\` lowers them. d returns to 0, so it is not printed. e has ${q - r} left. f is not in \`first\`, so its count goes below zero, to ${-s}. A negative value means \`second\` has more.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	first := "${"de" + "d".repeat(p - 1) + "e".repeat(q - 1)}"
	second := "${"f".repeat(s) + "e".repeat(r) + "d".repeat(p)}"
	var counts [26]int
	for _, ch := range first {
		counts[ch-'a']++
	}
	for _, ch := range second {
		counts[ch-'a']--
	}
	for _, ch := range "def" {
		left := counts[ch-'a']
		if left != 0 {
			fmt.Println(string(ch), left)
		}
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-frequency-counter-1-leader",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [4, 1, 2],
        (int) => [int(0, 5), int(1, 5), int(0, 5)],
        ([i, step, last]) => {
          const names = ["tari", "umar", "vina", "wawan", "yudi", "zahra"];
          const x = names[i];
          const y = names[(i + step) % 6];
          return {
            explanation: {
              id: `\`leader\` hanya berganti kalau ada hitungan yang LEBIH besar dari \`top\`. Di vote ketiga ${y} mencapai 2 dan memimpin. Di vote keempat ${x} juga mencapai 2, tetapi seri tidak mengganti \`leader\`. Baru di vote kelima ${x} mencapai 3.`,
              en: `\`leader\` changes only when a count is GREATER than \`top\`. At the third vote ${y} reaches 2 and leads. At the fourth vote ${x} also reaches 2, but a tie does not replace the \`leader\`. Only at the fifth vote does ${x} reach 3.`,
            },
            task: {
              type: "trace",
              code: `package main

func main() {
	votes := []string{"${x}", "${y}", "${y}", "${x}", "${x}", "${names[last]}"}
	counts := map[string]int{}
	leader := ""
	top := 0
	read := 0
	for _, name := range votes {
		counts[name]++
		if counts[name] > top {
			top = counts[name]
			leader = name
		}
		read++
	}
	_, _ = leader, read
}`,
              checkpoints: [
                { line: 15, visit: 3, variables: ["leader", "top"] },
                { line: 15, visit: 4, variables: ["leader", "top"] },
                { line: 15, visit: 5, variables: ["leader", "top"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-frequency-counter-1-buckets",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      ...varying(
        [0, 6, 1],
        (int) => [int(0, 2), int(1, 9), int(1, 9)],
        ([shape, a, gap]) => {
          const b = a + gap;
          const nums = [
            [a, b, a, a, b],
            [a, b, b, a, b],
            [a, a, b, a, b + 1],
          ][shape];
          return {
            explanation: {
              id: "`buckets[k]` adalah banyaknya nilai yang sudah muncul tepat `k` kali. Saat sebuah nilai muncul lagi, ia pindah dari kelompok `old` ke kelompok `old + 1`: kelompok lama berkurang satu, kelompok baru bertambah satu. Jumlah semua isi `buckets` sama dengan banyaknya nilai berbeda, bukan banyaknya elemen.",
              en: "`buckets[k]` is how many values have appeared exactly `k` times so far. When a value appears again it moves from group `old` to group `old + 1`: the old group loses one and the new group gains one. The entries of `buckets` add up to the number of distinct values, not the number of elements.",
            },
            task: {
              type: "trace",
              code: `package main

func main() {
	nums := []int{${nums.join(", ")}}
	seen := map[int]int{}
	buckets := []int{0, 0, 0, 0}
	for _, x := range nums {
		old := seen[x]
		if old > 0 {
			buckets[old]--
		}
		seen[x] = old + 1
		buckets[old+1]++
	}
}`,
              checkpoints: [
                { line: 13, visit: 3, variables: ["buckets"] },
                { line: 13, visit: 4, variables: ["buckets"] },
                { line: 13, visit: 5, variables: ["buckets"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-frequency-counter-1-no-length",
      prompt: {
        id: "Pemeriksaan panjang dihapus dari `isAnagram`. Function di bawah ini sebenarnya memeriksa apa?",
        en: "The length check was removed from `isAnagram`. What does the function below really check?",
      },
      code: `package main

import "fmt"

func check(a, b string) bool {
	counts := map[rune]int{}
	for _, ch := range a {
		counts[ch]++
	}
	for _, ch := range b {
		if counts[ch] == 0 {
			return false
		}
		counts[ch]--
	}
	return true
}

func main() {
	fmt.Println(check("listen", "silent"))
}`,
      choices: [
        {
          prompt: { id: "Function mengembalikan `true` jika...", en: "The function returns `true` when..." },
          options: [
            { id: "`a` dan `b` anagram", en: "`a` and `b` are anagrams" },
            { id: "Semua huruf `a` bisa diambil dari huruf `b`, sesuai jumlahnya", en: "All letters of `a` can be taken from the letters of `b`, counting repeats" },
            { id: "Semua huruf `b` bisa diambil dari huruf `a`, sesuai jumlahnya", en: "All letters of `b` can be taken from the letters of `a`, counting repeats" },
            { id: "Setiap huruf `b` ada di `a`, berapa pun jumlahnya", en: "Every letter of `b` is in `a`, however many times" },
          ],
        },
      ],
      explanation: {
        id: 'Stok dibuat dari `a`, lalu setiap huruf `b` mengambil satu. Sisa stok tidak pernah diperiksa, jadi `b` boleh lebih pendek: `a` = "aab" dan `b` = "ab" menghasilkan `true`. Huruf yang diminta lebih banyak dari stoknya tetap ditolak.',
        en: 'The stock is built from `a`, then each letter of `b` takes one. Leftover stock is never checked, so `b` may be shorter: `a` = "aab" and `b` = "ab" gives `true`. A letter requested more often than its stock is still rejected.',
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-frequency-counter-1-memory",
      prompt: {
        id: "Sebuah frequency counter membaca n elemen satu kali. Pilih memori tambahan untuk hitungannya, pada kasus terburuk.",
        en: "A frequency counter reads n elements once. Pick the extra memory for its counts in the worst case.",
      },
      choices: [
        {
          prompt: { id: "Elemennya huruf kecil a sampai z", en: "The elements are lowercase letters a to z" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
        {
          prompt: { id: "Elemennya ID pesanan, dan semuanya bisa berbeda", en: "The elements are order IDs, and all of them may differ" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
      ],
      explanation: {
        id: "Memori mengikuti banyaknya key, bukan banyaknya elemen yang dibaca. Huruf a sampai z paling banyak memberi 26 key, berapa pun n, jadi O(1). ID yang semuanya berbeda memberi n key, jadi O(n).",
        en: "Memory follows the number of keys, not the number of elements read. Letters a to z give at most 26 keys whatever n is, so O(1). IDs that all differ give n keys, so O(n).",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "go-frequency-counter-1-extra",
      prompt: {
        id: "`b` berisi semua karakter `a` dalam urutan acak, ditambah tepat satu karakter lagi. Tulis `findExtra(a, b string) string` yang mengembalikan karakter tambahan itu sebagai string. Karakter tambahan boleh sudah ada di `a`, dan `a` boleh kosong. `string(ch)` mengubah `rune` menjadi string.",
        en: "`b` holds all the characters of `a` in any order, plus exactly one more. Write `findExtra(a, b string) string`, which returns that extra character as a string. The extra character may already be in `a`, and `a` may be empty. `string(ch)` turns a `rune` into a string.",
      },
      starter: `func findExtra(a, b string) string {
	return ""
}`,
      solution: `func findExtra(a, b string) string {
	counts := map[rune]int{}
	for _, ch := range a {
		counts[ch]++
	}
	for _, ch := range b {
		if counts[ch] == 0 {
			return string(ch)
		}
		counts[ch]--
	}
	return ""
}`,
      explanation: {
        id: "Hitung karakter `a`, lalu ambil satu untuk setiap karakter `b`. Karakter yang tidak punya stok lagi adalah tambahannya. Memeriksa apakah karakter itu ada di `a` saja gagal saat tambahannya huruf kembar.",
        en: "Count the characters of `a`, then take one for each character of `b`. The character with no stock left is the extra one. Only checking whether a character is in `a` fails when the extra one is a repeat.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'findExtra("abcd", "cadeb")', expected: '"e"' },
          { call: 'findExtra("aab", "abab")', expected: '"b"' },
          { call: 'findExtra("", "q")', expected: '"q"', hidden: true },
          { call: 'findExtra("zz", "zzz")', expected: '"z"', hidden: true },
          { call: 'findExtra("Aa", "aAa")', expected: '"a"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-frequency-counter-1-fix-common",
      prompt: {
        id: "`commonCount(a, b string) int` harus menghitung berapa karakter yang dimiliki bersama, dengan memperhatikan jumlahnya: kalau `a` punya dua x dan `b` punya tiga x, x menyumbang 2. Kalau tidak ada atau salah satu string kosong, hasilnya 0. Kode ini salah. Perbaiki.",
        en: "`commonCount(a, b string) int` must count how many characters the two strings share, respecting the counts: if `a` has two x and `b` has three x, x adds 2. With nothing shared or an empty string the result is 0. This code is wrong. Fix it.",
      },
      starter: `func commonCount(a, b string) int {
	seen := map[rune]bool{}
	for _, ch := range a {
		seen[ch] = true
	}
	shared := 0
	for _, ch := range b {
		if seen[ch] {
			shared++
		}
	}
	return shared
}`,
      solution: `func commonCount(a, b string) int {
	counts := map[rune]int{}
	for _, ch := range a {
		counts[ch]++
	}
	shared := 0
	for _, ch := range b {
		if counts[ch] > 0 {
			shared++
			counts[ch]--
		}
	}
	return shared
}`,
      explanation: {
        id: "Kode awal hanya bertanya apakah huruf itu ada, sehingga satu huruf di `a` bisa dipakai berkali-kali. Simpan hitungan dan kurangi satu setiap kali sebuah huruf dipasangkan.",
        en: "The starting code only asks whether the letter exists, so one letter of `a` can be used many times. Keep counts and take one away each time a letter is matched.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'commonCount("aabc", "abbb")', expected: "2" },
          { call: 'commonCount("abc", "xyz")', expected: "0" },
          { call: 'commonCount("", "a")', expected: "0", hidden: true },
          { call: 'commonCount("aaa", "aa")', expected: "2", hidden: true },
          { call: 'commonCount("ab", "bbbb")', expected: "1", hidden: true },
        ],
      },
    },
  ],
};

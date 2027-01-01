import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "mixed-problems-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

const questions: Question[] = [
  {
    ...base,
    id: "go-mixed-problems-1-lonely-letter",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Pola ini adalah menghitung frekuensi dengan map. Loop pertama menghitung semua huruf, lalu loop kedua mengikuti urutan teks. \"t\" dan \"o\" muncul lebih dari sekali, jadi huruf pertama yang hanya muncul sekali adalah \"m\" di index 2.",
      en: "The pattern is frequency counting with a map. The first loop counts every letter, then the second follows the order of the text. \"t\" and \"o\" occur more than once, so the first letter that occurs once is \"m\" at index 2.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	text := "tomato tea"
	counts := map[byte]int{}
	for i := 0; i < len(text); i++ {
		counts[text[i]]++
	}
	for i := 0; i < len(text); i++ {
		if counts[text[i]] == 1 {
			fmt.Println(i, string(text[i]))
			break
		}
	}
	fmt.Println(counts['t'], counts['a'])
}`,
    },
  },
  {
    ...base,
    id: "go-mixed-problems-1-mystery",
    prompt: {
      id: "Apa hasil mystery([]int{8, 3, 8, 8, 3, 5, 1, 5})?",
      en: "What does mystery([]int{8, 3, 8, 8, 3, 5, 1, 5}) return?",
    },
    code: `package main

import "fmt"

func mystery(a []int) int {
	write := 0
	seen := map[int]bool{}
	for _, value := range a {
		if !seen[value] {
			seen[value] = true
			a[write] = value
			write++
		}
	}
	return write
}

func main() {
	fmt.Println(mystery([]int{8, 3, 8, 8, 3, 5, 1, 5}))
}`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "8", en: "8" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Ini pola dua pointer searah: loop membaca semua elemen, `write` hanya maju untuk nilai yang baru. Map `seen` mengingat nilai, dan `seen[value]` bernilai `false` untuk nilai yang belum ada. Nilai berbeda adalah 8, 3, 5, dan 1, jadi hasilnya 4.",
      en: "This is the same direction two pointers pattern: the loop reads every element and `write` moves only for a new value. The map `seen` remembers values, and `seen[value]` is `false` for a value not there yet. The distinct values are 8, 3, 5 and 1, so the result is 4.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "go-mixed-problems-1-shuffled-words",
    prompt: {
      id: "Dua kata sekelompok kalau huruf-hurufnya sama persis dengan jumlah yang sama, hanya urutannya boleh berbeda. Tulis countGroups(words) yang mengembalikan banyaknya kelompok. Semua kata berisi huruf kecil a sampai z dan bisa kosong. Ada paling banyak 1000 kata, masing-masing paling panjang 100 huruf.",
      en: "Two words are in the same group when they have exactly the same letters the same number of times, in any order. Write countGroups(words), which returns how many groups there are. All words use lowercase a to z and may be empty. There are at most 1000 words, each at most 100 letters long.",
    },
    starter: `func countGroups(words []string) int {
	return len(words)
}`,
    solution: `func countGroups(words []string) int {
	keys := map[[26]int]bool{}
	for _, word := range words {
		var counts [26]int
		for _, ch := range word {
			counts[ch-'a']++
		}
		keys[counts] = true
	}
	return len(keys)
}`,
    explanation: {
      id: "Buat key yang sama untuk kata sekelompok: array `[26]int` berisi jumlah setiap huruf. Array di Go bisa menjadi key map dan dibandingkan menurut isinya, sedangkan slice tidak bisa menjadi key. Mencatat hanya ada atau tidaknya huruf salah, karena jumlahnya hilang.",
      en: "Build one key shared by words of a group: an array `[26]int` with the count of each letter. A Go array can be a map key and is compared by its content, while a slice cannot be a key. Recording only whether a letter appears is wrong, because the counts are lost.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countGroups([]string{\"tea\", \"ate\", \"bat\"})", expected: "2" },
        { call: "countGroups([]string{\"a\", \"b\", \"c\"})", expected: "3" },
        { call: "countGroups([]string{\"aab\", \"abb\", \"baa\"})", expected: "2", hidden: true },
        { call: "countGroups([]string{})", expected: "0", hidden: true },
        { call: "countGroups([]string{\"\", \"\", \"z\"})", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-mixed-problems-1-best-gap",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Ini satu kali jalan sambil mengingat nilai terkecil sejauh ini. `best` adalah selisih terbesar antara harga sekarang dan `low`. Saat `low` turun menjadi 2, `best` yang lama tetap disimpan.",
      en: "This is a single pass that remembers the smallest value so far. `best` is the largest difference between the current price and `low`. When `low` drops to 2, the old `best` is kept.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	prices := []int{12, 5, 9, 2, 11}
	low := prices[0]
	best := 0
	for i := 1; i < len(prices); i++ {
		best = max(best, prices[i]-low)
		low = min(low, prices[i])
	}
	fmt.Println(best)
}`,
      checkpoints: [
        { line: 11, visit: 2, variables: ["low", "best"] },
        { line: 11, visit: 3, variables: ["low", "best"] },
        { line: 11, visit: 4, variables: ["low", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "go-mixed-problems-1-longest-chain",
    prompt: {
      id: "Tulis longestChain(nums) yang mengembalikan panjang deret bilangan bulat berurutan terpanjang (misalnya 4, 5, 6) yang semua nilainya ada di nums. Posisi di slice tidak penting dan duplikat dihitung sekali. Slice kosong menghasilkan 0. nums berisi paling banyak 5000 angka, masing-masing dari -1000000 sampai 1000000. Solusimu harus O(n log n) atau lebih cepat. Solusi O(n^2) akan melewati batas operasi pada input besar.",
      en: "Write longestChain(nums), which returns the length of the longest run of consecutive integers (such as 4, 5, 6) whose values all appear in nums. Their positions do not matter and duplicates count once. An empty slice gives 0. nums holds at most 5000 numbers, each from -1000000 to 1000000. Your solution must be O(n log n) or faster. An O(n^2) solution will exceed the operation limit on large input.",
    },
    starter: `func longestChain(nums []int) int {
	return 0
}`,
    solution: `func longestChain(nums []int) int {
	values := map[int]bool{}
	for _, x := range nums {
		values[x] = true
	}
	best := 0
	for x := range values {
		if values[x-1] {
			continue
		}
		length := 1
		for values[x+length] {
			length++
		}
		best = max(best, length)
	}
	return best
}`,
    explanation: {
      id: "Masukkan semua nilai ke map sebagai set, lalu mulai menghitung hanya dari nilai yang tidak punya x - 1. Setiap nilai dikunjungi paling banyak dua kali, jadi rata-rata O(n). Mengurutkan salinan slice lalu memindai juga benar, dengan O(n log n).",
      en: "Put every value in a map used as a set, then start counting only from values without x - 1. Each value is visited at most twice, so it is O(n) on average. Sorting a copy of the slice and scanning is also correct, at O(n log n).",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestChain([]int{30, 4, 6, 5})", expected: "3" },
        { call: "longestChain([]int{1, 3, 5})", expected: "1" },
        { call: "[]int{longestChain([]int{}), longestChain([]int{9})}", expected: "[]int{0, 1}", hidden: true },
        { call: "longestChain([]int{2, 2, 3, 3})", expected: "2", hidden: true },
        { call: "longestChain([]int{0, -2, -1, 7})", expected: "3", hidden: true },
        { call: "longestChain(func() []int { xs := make([]int, 5000); for i := range xs { xs[i] = i }; return xs }())", expected: "5000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-mixed-problems-1-handshakes",
    prompt: {
      id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 14, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 14, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "j selalu mulai setelah i, jadi setiap pasangan dicetak sekali. Jumlahnya (n-1) + (n-2) + ... + 0 = n(n-1)/2. Walaupun kira-kira setengah dari n x n, pertumbuhannya tetap kuadratik.",
      en: "j always starts after i, so each pair is printed once. The count is (n-1) + (n-2) + ... + 0 = n(n-1)/2. It is about half of n x n, but the growth is still quadratic.",
    },
    task: {
      type: "complexity",
      code: `func work(n int) {
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			fmt.Println(i, j)
		}
	}
}`,
      call: "work(n)",
      n: 14,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "go-mixed-problems-1-flip-twice",
    prompt: predict,
    ...varying(
      [4, 1],
      (int) => [int(1, 9), int(1, 4)],
      ([s, d]) => {
        const v = Array.from({ length: 9 }, (_, i) => s + d * i);
        return {
          explanation: {
            id: `Loop pertama menukar setiap pasangan dua kali: sekali saat (i, j) dan sekali lagi saat (j, i). Grid kembali seperti semula, jadi baris output pertama tetap [${v[0]} ${v[1]} ${v[2]}]. Loop kedua mulai dari j = i + 1, sehingga tiap pasangan ditukar sekali dan baris menjadi kolom.`,
            en: `The first loop swaps every pair twice: once at (i, j) and again at (j, i). The grid ends up as before, so the first output line is still [${v[0]} ${v[1]} ${v[2]}]. The second loop starts at j = i + 1, so each pair is swapped once and rows become columns.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

var grid = [][]int{{${v[0]}, ${v[1]}, ${v[2]}}, {${v[3]}, ${v[4]}, ${v[5]}}, {${v[6]}, ${v[7]}, ${v[8]}}}

func swap(i, j int) {
	grid[i][j], grid[j][i] = grid[j][i], grid[i][j]
}

func main() {
	for i := 0; i < 3; i++ {
		for j := 0; j < 3; j++ {
			swap(i, j)
		}
	}
	fmt.Println(grid[0])
	for i := 0; i < 3; i++ {
		for j := i + 1; j < 3; j++ {
			swap(i, j)
		}
	}
	for _, row := range grid {
		fmt.Println(row)
	}
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "go-mixed-problems-1-bookings",
    prompt: predict,
    ...varying(
      [6, 4, 1],
      (int) => [int(2, 9), int(2, 9), int(1, 4)],
      ([p, q, more]) => {
        const r = p + more;
        return {
          explanation: {
            id: `change hanya mencatat perubahan: rombongan menambah di hari pertama dan mengurangi sehari setelah hari terakhirnya. Jumlah berjalan dari change memberi banyak tamu tiap hari: ${p}, ${p + q}, ${p + q}, ${q + r}, ${q + r}, ${r}. Dengan cara ini setiap rombongan cukup dua update, berapa pun lamanya.`,
            en: `change only records differences: a group adds on its first day and subtracts on the day after its last one. The running total of change gives the guests on each day: ${p}, ${p + q}, ${p + q}, ${q + r}, ${q + r}, ${r}. This way each group needs only two updates, however long it stays.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	change := make([]int, 7)
	groups := [][]int{{0, 2, ${p}}, {1, 4, ${q}}, {3, 5, ${r}}}
	for _, group := range groups {
		change[group[0]] += group[2]
		change[group[1]+1] -= group[2]
	}
	fmt.Println(change)
	inside := 0
	daily := []int{}
	for day := 0; day < 6; day++ {
		inside += change[day]
		daily = append(daily, inside)
	}
	fmt.Println(daily)
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "go-mixed-problems-1-mirror-length",
    prompt: {
      id: "Apa hasil kedua pemanggilan ini?",
      en: "What do these two calls return?",
    },
    code: `package main

func mystery(text string) int {
	counts := map[rune]int{}
	for _, ch := range text {
		counts[ch]++
	}
	total, single := 0, 0
	for _, count := range counts {
		total += count / 2 * 2
		if count%2 == 1 {
			single = 1
		}
	}
	return total + single
}

func main() {
}`,
    choices: [
      { prompt: { id: 'mystery("civic")', en: 'mystery("civic")' }, options: [{ id: "4", en: "4" }, { id: "5", en: "5" }, { id: "3", en: "3" }] },
      { prompt: { id: 'mystery("nnnsssv")', en: 'mystery("nnnsssv")' }, options: [{ id: "7", en: "7" }, { id: "4", en: "4" }, { id: "5", en: "5" }] },
    ],
    explanation: {
      id: 'Fungsi ini menghitung panjang palindrom terpanjang yang bisa disusun dari huruf-hurufnya. Setiap pasang huruf masuk, dan paling banyak satu huruf tanpa pasangan boleh di tengah. "civic" memakai semua 5 huruf. Pada "nnnsssv" ada tiga huruf yang ganjil, tetapi hanya satu yang masuk: 2 + 2 + 1 = 5.',
      en: 'The function finds the length of the longest palindrome that can be built from the letters. Every pair of letters fits, and at most one letter without a partner may sit in the middle. "civic" uses all 5 letters. In "nnnsssv" three letters have odd counts, but only one more fits: 2 + 2 + 1 = 5.',
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "go-mixed-problems-1-last-standing",
    prompt: fill,
    ...varying(
      [1, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Satu suara yang berbeda menghapus satu suara candidate. Saat count 0, suara berikutnya menjadi candidate baru. Karena itu ${b} sempat menjadi candidate. ${c} muncul 4 dari 7 kali, lebih dari setengah, jadi ia yang tersisa di akhir. Cara ini hanya butuh dua variabel, tanpa map.`,
          en: `A different vote cancels one vote of the candidate. When count is 0, the next vote becomes the new candidate. That is why ${b} is the candidate for a while. ${c} occurs 4 out of 7 times, more than half, so it is left at the end. This needs only two variables and no map.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

func main() {
	votes := []int{${a}, ${a}, ${c}, ${c}, ${b}, ${c}, ${c}}
	candidate, count := 0, 0
	for _, vote := range votes {
		if count == 0 {
			candidate = vote
		}
		if vote == candidate {
			count++
		} else {
			count--
		}
		fmt.Println(candidate, count)
	}
}`,
          checkpoints: [
            { line: 17, visit: 3, variables: ["candidate", "count"] },
            { line: 17, visit: 5, variables: ["candidate", "count"] },
            { line: 17, visit: 7, variables: ["candidate", "count"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-mixed-problems-1-three-flips",
    prompt: predict,
    ...varying(
      [4, 1, 2],
      (int) => [int(1, 9), int(1, 4), int(2, 4)],
      ([s, d, k]) => {
        const v = Array.from({ length: 6 }, (_, i) => s + d * i);
        return {
          explanation: {
            id: `Membalik seluruh slice membawa ${k} elemen terakhir ke depan, tetapi urutannya terbalik. Dua pembalikan berikutnya membetulkan urutan tiap bagian. Hasil akhirnya: slice digeser ${k} langkah ke kanan tanpa slice tambahan.`,
            en: `Reversing the whole slice brings the last ${k} elements to the front, but in reverse order. The next two reversals repair the order of each part. The end result is the slice rotated ${k} steps to the right without a second slice.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

var a = []int{${v.join(", ")}}

func flip(from, to int) {
	for from < to {
		a[from], a[to] = a[to], a[from]
		from++
		to--
	}
	fmt.Println(a)
}

func main() {
	flip(0, len(a)-1)
	flip(0, ${k}-1)
	flip(${k}, len(a)-1)
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "go-mixed-problems-1-shift-key",
    prompt: {
      id: 'Dua kata sekelompok kalau yang satu bisa dibuat dari yang lain dengan menggeser semua huruf sejauh langkah yang sama, dan sesudah z kembali ke a. Contohnya "abd", "bce", dan "zac" sekelompok. Kata-kata dikelompokkan dengan map. Kode huruf dihitung sebagai int, bukan byte. Key mana yang selalu benar?',
      en: 'Two words are in the same group when one can be made from the other by shifting every letter by the same number of steps, and after z comes a. For example "abd", "bce" and "zac" are one group. The words are grouped with a map. The code of a letter is handled as an int, not a byte. Which key is always correct?',
    },
    choices: [
      {
        prompt: { id: "Key", en: "Key" },
        options: [
          { id: "Selisih kode tiap huruf dengan huruf sebelumnya, apa adanya", en: "The difference between the code of each letter and the one before, unchanged" },
          { id: "Selisih itu, masing-masing diubah menjadi (selisih + 26) % 26", en: "Those differences, each turned into (difference + 26) % 26" },
          { id: "Huruf-huruf kata itu, diurutkan", en: "The letters of the word, sorted" },
          { id: "Selisih kode tiap huruf dengan huruf sebelumnya, masing-masing % 26", en: "The difference between the code of each letter and the one before, each % 26" },
        ],
      },
    ],
    explanation: {
      id: 'Menggeser tidak mengubah jarak antar huruf, asalkan jarak dihitung melingkar. Pada "abd" selisihnya 1 dan 2. Pada "zac" selisih apa adanya -25 dan 2. % 26 tidak menolong, karena -25 % 26 tetap -25. Baru (-25 + 26) % 26 = 1. Di Go, hasil % mengikuti tanda angka yang dibagi. Huruf yang diurutkan mengelompokkan anagram, bukan geseran.',
      en: 'Shifting does not change the distance between letters, as long as the distance wraps around. "abd" has the differences 1 and 2. "zac" has the plain differences -25 and 2. % 26 does not help, because -25 % 26 is still -25. Only (-25 + 26) % 26 = 1 does. In Go, the result of % takes the sign of the number being divided. Sorted letters group anagrams, not shifts.',
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "go-mixed-problems-1-word-pattern",
    prompt: {
      id: "Tulis matchesPattern(pattern, words). Hasilnya true jika setiap huruf di pattern bisa diganti satu kata sehingga menghasilkan words sesuai urutan. Huruf yang sama selalu menjadi kata yang sama, dan huruf yang berbeda menjadi kata yang berbeda. Jika panjang pattern tidak sama dengan banyak words, hasilnya false. Pattern kosong dengan words kosong menghasilkan true. Semua huruf pattern adalah huruf kecil a sampai z.",
      en: "Write matchesPattern(pattern, words). It returns true when every letter of pattern can be replaced by one word so that the result is words, in order. The same letter always becomes the same word, and different letters become different words. When the length of pattern differs from the number of words, the result is false. An empty pattern with no words gives true. All letters of pattern are lowercase a to z.",
    },
    starter: `func matchesPattern(pattern string, words []string) bool {
	return len(pattern) == len(words)
}`,
    solution: `func matchesPattern(pattern string, words []string) bool {
	if len(pattern) != len(words) {
		return false
	}
	wordOf := map[byte]string{}
	used := map[string]bool{}
	for i, word := range words {
		known, ok := wordOf[pattern[i]]
		if !ok {
			if used[word] {
				return false
			}
			wordOf[pattern[i]] = word
			used[word] = true
		} else if known != word {
			return false
		}
	}
	return true
}`,
    explanation: {
      id: "Aturannya berlaku dua arah. Map dari huruf ke kata menjaga huruf yang sama, dan set berisi kata yang sudah dipakai mencegah dua huruf berbagi satu kata. Hanya memeriksa satu arah akan menerima abba untuk empat kata yang semuanya dog.",
      en: "The rule works in both directions. A map from letter to word keeps equal letters consistent, and a set of used words stops two letters from sharing a word. Checking one direction only would accept abba for four words that are all dog.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'matchesPattern("abba", []string{"cup", "pan", "pan", "cup"})', expected: "true" },
        { call: 'matchesPattern("abba", []string{"cup", "pan", "pan", "pot"})', expected: "false" },
        { call: 'matchesPattern("abba", []string{"cup", "cup", "cup", "cup"})', expected: "false", hidden: true },
        { call: 'matchesPattern("", []string{})', expected: "true", hidden: true },
        { call: 'matchesPattern("ab", []string{"cup"})', expected: "false", hidden: true },
        { call: 'matchesPattern("aaa", []string{"go", "go", "up"})', expected: "false", hidden: true },
        { call: 'matchesPattern("xyz", []string{"red", "tan", "sky"})', expected: "true", hidden: true },
        { call: 'matchesPattern("abab", []string{"red", "tan", "tan", "red"})', expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-mixed-problems-1-own-seat",
    prompt: {
      id: "Program ini merapikan angka 1 sampai 5. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
      en: "This program tidies the numbers 1 to 5. Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
    },
    ...varying(
      [0, 1, 1],
      (int) => [int(0, 3), int(0, 2), int(0, 1)],
      ([x, y, z]) => {
        const rest = [1, 2, 3, 4];
        const order = [0, ...rest.splice(x, 1), ...rest.splice(y, 1), ...rest.splice(z, 1), ...rest];
        const nums = [0, 0, 0, 0, 0];
        order.forEach((at, i) => (nums[at] = order[(i + 1) % 5] + 1));
        return {
          explanation: {
            id: `Angka v punya tempat di index v - 1. Program mengirim angka di index 0 ke tempatnya dan menerima angka dari sana, berulang-ulang. i baru maju saat index i sudah berisi angkanya sendiri, yaitu i + 1. Di sini dibutuhkan 4 pertukaran, dan setiap pertukaran menaruh satu angka di tempat yang benar, jadi totalnya tetap O(n).`,
            en: `The number v belongs at index v - 1. The program sends the number at index 0 to its place and takes the number from there, again and again. i only moves on when index i holds its own number, i + 1. Here it takes 4 swaps, and each swap puts one number in its correct place, so the total stays O(n).`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	nums := []int{${nums.join(", ")}}
	i := 0
	for i < len(nums) {
		home := nums[i] - 1
		if home != i {
			nums[i], nums[home] = nums[home], nums[i]
		} else {
			i++
		}
	}
	fmt.Println(nums)
}`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["home", "nums"] },
              { line: 11, visit: 2, variables: ["home", "nums"] },
              { line: 11, visit: 3, variables: ["home", "nums"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "go-mixed-problems-1-shifts-bug",
    prompt: {
      id: "Setiap elemen shifts adalah [mulai, selesai] dengan mulai <= selesai. mergeShifts(shifts) harus menggabungkan rentang yang tumpang tindih atau bersentuhan, lalu mengembalikannya urut menurut waktu mulai. Slice kosong menghasilkan slice kosong. Package sort boleh dipakai tanpa import. Kode ini salah untuk sebagian input. Perbaiki.",
      en: "Every element of shifts is [start, end] with start <= end. mergeShifts(shifts) must join ranges that overlap or touch and return them ordered by start time. An empty slice gives an empty slice. You may use the sort package without an import. This code is wrong for some inputs. Fix it.",
    },
    starter: `func mergeShifts(shifts [][]int) [][]int {
	sorted := append([][]int{}, shifts...)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i][0] < sorted[j][0] })
	result := [][]int{}
	for _, shift := range sorted {
		n := len(result)
		if n > 0 && shift[0] <= result[n-1][1] {
			result[n-1][1] = shift[1]
		} else {
			result = append(result, []int{shift[0], shift[1]})
		}
	}
	return result
}`,
    solution: `func mergeShifts(shifts [][]int) [][]int {
	sorted := append([][]int{}, shifts...)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i][0] < sorted[j][0] })
	result := [][]int{}
	for _, shift := range sorted {
		n := len(result)
		if n > 0 && shift[0] <= result[n-1][1] {
			result[n-1][1] = max(result[n-1][1], shift[1])
		} else {
			result = append(result, []int{shift[0], shift[1]})
		}
	}
	return result
}`,
    explanation: {
      id: "Setelah diurutkan menurut waktu mulai, sebuah rentang hanya bisa bergabung dengan hasil terakhir. Tetapi rentang baru bisa berada sepenuhnya di dalamnya, sehingga akhirnya tidak boleh dipendekkan. Pakai yang lebih besar dari kedua waktu selesai.",
      en: "After sorting by start time, a range can only join the last result. But the new range may lie completely inside it, so the end must never get shorter. Take the larger of the two end times.",
    },
    task: {
      type: "code",
      tests: [
        { call: "mergeShifts([][]int{{1, 3}, {2, 6}, {8, 9}})", expected: "[][]int{{1, 6}, {8, 9}}" },
        { call: "mergeShifts([][]int{{1, 10}, {2, 3}})", expected: "[][]int{{1, 10}}" },
        { call: "mergeShifts([][]int{{4, 5}, {1, 4}})", expected: "[][]int{{1, 5}}", hidden: true },
        { call: "mergeShifts([][]int{})", expected: "[][]int{}", hidden: true },
        { call: "mergeShifts([][]int{{5, 6}, {1, 9}, {2, 3}, {7, 8}})", expected: "[][]int{{1, 9}}", hidden: true },
        { call: "mergeShifts([][]int{{3, 4}, {1, 2}})", expected: "[][]int{{1, 2}, {3, 4}}", hidden: true },
      ],
    },
  },
];

export const mixedProblems1: LevelContent = {
  lesson: {
    level: "mixed-problems-1",
    sections: [
      {
        title: { id: "Tanpa label", en: "No labels" },
        body: {
          id: "Saat berlatih satu topik, kamu sudah tahu cara menjawabnya sebelum membaca soal. Ujian sebenarnya seperti memasak dengan isi kulkas yang acak: kamu harus memutuskan sendiri alat dan caranya.\n\nLevel ini mencampur soal slice, string, set, dan map. Nama polanya tidak disebut. Kamu yang menemukannya dari petunjuk, lalu menulis atau menelusuri kodenya.",
          en: "When you practice one topic, you know how to answer before you read the problem. The real test is like cooking with whatever is in the fridge: you decide the tools and the method yourself.\n\nThis level mixes slice, string, set and map problems. The pattern is not named. You find it from the clues, then write or trace the code.",
        },
      },
      {
        title: { id: "Empat langkah", en: "Four steps" },
        body: {
          id: "Pertama, ulangi soalnya dengan kalimatmu sendiri. Sebutkan input, output, dan kasus tepi: kosong, satu elemen, duplikat, dan angka negatif.\n\nKedua, selesaikan contoh kecil dengan tangan. Perhatikan informasi apa yang kamu ingat saat bergerak dari elemen ke elemen. Itu sering menjadi variabel atau isi map.\n\nKetiga, tulis cara paling polos beserta biayanya. Lalu cari kerja yang diulang. Kalau kamu berkali-kali mencari di slice, map bisa membantu.\n\nKeempat, telusuri kodemu dengan contoh dan kasus tepi sebelum menganggapnya selesai.",
          en: "First, restate the problem in your own words. Name the input, the output and the edge cases: empty, one element, duplicates and negative numbers.\n\nSecond, solve a small example by hand. Notice what you remember as you move from element to element. That often becomes a variable or the contents of a map.\n\nThird, write down the plainest method and its cost. Then look for repeated work. When you search a slice again and again, a map can help.\n\nFourth, trace your code with the examples and edge cases before calling it done.",
        },
      },
      {
        title: { id: "Telusuri satu contoh", en: "Trace one example" },
        body: {
          id: "Soalnya: cari nilai yang muncul di kedua daftar, masing-masing ditulis sekali. Cara polos memeriksa setiap pasangan, sekitar n x m langkah.\n\nKerja yang diulang adalah mencari di `b`. Baris 8 sampai 11 memindahkan `b` ke map bernama `wanted`. Di baris 12 sampai 17, setiap nilai dari `a` diperiksa sekali. Nilai yang cocok dicetak, lalu `delete` menghapusnya, sehingga tidak tercetak dua kali.\n\nProgram mencetak 4, lalu 9. Waktunya O(n + m) rata-rata, dengan memori O(m).",
          en: "The problem: find the values that appear in both lists, each written once. The plain way checks every pair, about n x m steps.\n\nThe repeated work is searching `b`. Lines 8 to 11 move `b` into a map called `wanted`. In lines 12 to 17, each value of `a` is checked once. A match is printed and then `delete` removes it, so it is not printed twice.\n\nThe program prints 4, then 9. The time is O(n + m) on average, with O(m) memory.",
        },
        code: `package main

import "fmt"

func main() {
	a := []int{4, 9, 4, 6}
	b := []int{9, 4, 9}
	wanted := map[int]bool{}
	for _, y := range b {
		wanted[y] = true
	}
	for _, x := range a {
		if wanted[x] {
			fmt.Println(x)
			delete(wanted, x)
		}
	}
}`,
      },
      {
        title: { id: "Kalau macet", en: "When you are stuck" },
        body: {
          id: "Coba tanyakan: apakah mengurutkan data membuat soalnya lebih mudah? Apakah aku butuh jumlah kemunculan, bukan hanya ada atau tidak? Apakah jawabannya bagian yang berurutan? Bisakah hasil sebelumnya dipakai untuk menghitung hasil berikutnya?\n\nPerhatikan juga apa yang boleh diubah. `slices.Sort(data)` mengubah slice aslinya dan tidak mengembalikan apa pun. Kalau urutan asli masih dibutuhkan, urutkan hasil `slices.Clone(data)`.",
          en: "Ask yourself: does sorting the data make the problem easier? Do I need how often something occurs, not just whether it does? Is the answer a consecutive part? Can an earlier result be used to compute the next one?\n\nAlso watch what you are allowed to change. `slices.Sort(data)` changes the original slice and returns nothing. When you still need the first order, sort the result of `slices.Clone(data)`.",
        },
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Sebelum mengirim jawaban, baca lagi soalnya sekali. Apakah outputnya nilai, index, jumlah, atau panjang? Apakah urutan hasil penting? Apa yang dikembalikan saat tidak ada jawaban? Coba slice kosong, satu elemen, dan semua elemen sama. Kalau soal memberi batas waktu, hitung kasar langkah solusimu untuk input terbesar. Satu loop di dalam loop lain sering terlalu lambat untuk ribuan elemen.",
          en: "Before you submit, read the problem once more. Is the output a value, an index, a count or a length? Does the order of the result matter? What is returned when there is no answer? Try an empty slice, one element and all elements equal. When the problem limits time, roughly count the steps of your solution for the largest input. A loop inside another loop is often too slow for thousands of elements.",
        },
      },
    ],
  },
  questions,
};

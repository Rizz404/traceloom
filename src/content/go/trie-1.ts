import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "trie-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};
const node = `type Node struct {
	children map[rune]*Node
	end      bool
}

func newNode() *Node {
	return &Node{children: map[rune]*Node{}}
}`;
const build = `${node}

func build(words []string) *Node {
	root := newNode()
	for _, word := range words {
		current := root
		for _, ch := range word {
			if current.children[ch] == nil {
				current.children[ch] = newNode()
			}
			current = current.children[ch]
		}
		current.end = true
	}
	return root
}`;

export const trie1: LevelContent = {
  lesson: {
    level: "trie-1",
    sections: [
      {
        title: { id: "Pohon dari huruf", en: "A tree made of letters" },
        body: {
          id: "Bayangkan kamus yang disusun sebagai jalan bercabang. Dari titik awal, kamu memilih huruf pertama, lalu huruf kedua, dan seterusnya. Kata yang awalnya sama memakai jalan yang sama, lalu berpisah di huruf yang berbeda.\n\nStruktur ini disebut trie atau prefix tree. Titik awalnya adalah root, yang tidak mewakili huruf apa pun. Setiap node adalah `struct` dengan map `children`, satu anak untuk setiap huruf lanjutan, dan sebuah tanda `end`.\n\nTanda `end` penting. Tanpanya kamu tidak bisa tahu apakah `car` memang disimpan, atau hanya bagian awal dari `cart`.",
          en: "Picture a dictionary laid out as a road that forks. From the starting point you pick the first letter, then the second, and so on. Words with the same beginning use the same road and split at the first different letter.\n\nThis structure is called a trie or prefix tree. The starting point is the root, which stands for no letter. Every node is a `struct` with a map `children`, one child for each next letter, and an `end` mark.\n\nThe `end` mark matters. Without it you cannot tell whether `car` was really stored or is only the start of `cart`.",
        },
      },
      {
        title: { id: "Memasukkan dan mencari", en: "Inserting and searching" },
        body: {
          id: "Untuk insert, mulai di root. Untuk setiap huruf, buat anak jika belum ada, lalu pindah ke anak itu. Di akhir, pasang `end = true` pada node terakhir.\n\nUntuk mencari, ikuti huruf yang sama tanpa membuat apa pun. Jika ada huruf yang tidak punya anak, jawabannya tidak ada. Pencarian prefix cukup sampai di sini. Pencarian kata juga harus memeriksa `end`.\n\nKetiga operasi ini memakan waktu rata-rata `O(L)`, dengan `L` panjang teks, karena mencari satu huruf di map rata-rata `O(1)`. Jumlah kata yang tersimpan tidak berpengaruh.",
          en: "To insert, start at the root. For each letter, create the child if it is missing, then move to it. At the end, set `end = true` on the last node.\n\nTo search, follow the same letters without creating anything. If some letter has no child, the answer is no. A prefix search stops here. A word search must also check `end`.\n\nAll three operations take `O(L)` time on average, where `L` is the length of the text, because looking up one letter in a map is `O(1)` on average. The number of stored words does not matter.",
        },
      },
      {
        title: { id: "Contoh trace", en: "Worked trace" },
        body: {
          id: "Program memasukkan `on` dan `of`. `range` atas string memberi hurufnya satu per satu sebagai `rune`. Untuk `on`, node o belum ada (hasil pencarian di map adalah `nil`) sehingga dibuat, lalu node n dibuat. Baris 24 menandai n sebagai akhir kata.\n\nUntuk `of`, node o sudah ada, jadi hanya node f yang dibuat. Sekarang node o punya dua anak.\n\nBaris 30 mengambil node o. Baris 31 mencetak 2, yaitu banyaknya anak. Baris 32 mencetak `false`, karena `o` sendiri tidak pernah dimasukkan sebagai kata.",
          en: "The program inserts `on` and `of`. `range` over a string gives the letters one by one as `rune` values. For `on`, node o is missing (the map lookup gives `nil`), so it is created, then node n is created. Line 24 marks n as the end of a word.\n\nFor `of`, node o already exists, so only node f is created. Now node o has two children.\n\nLine 30 gets node o. Line 31 prints 2, the number of children. Line 32 prints `false`, because `o` itself was never inserted as a word.",
        },
        code: `package main

import "fmt"

${node}

var root = newNode()

func insert(word string) {
	current := root
	for _, ch := range word {
		if current.children[ch] == nil {
			current.children[ch] = newNode()
		}
		current = current.children[ch]
	}
	current.end = true
}

func main() {
	insert("on")
	insert("of")
	o := root.children['o']
	fmt.Println(len(o.children))
	fmt.Println(o.end)
}`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: menganggap setiap prefix sebagai kata. Kedua: lupa memasang `end`. Ketiga: membuat node baru padahal anak sudah ada, sehingga seluruh cabang lama hilang.\n\nTrie cocok saat kamu sering bertanya tentang awalan, misalnya saran kata saat mengetik. Harganya adalah memori, karena setiap huruf di jalur baru menjadi satu node dengan map-nya sendiri. Kalau kamu hanya perlu tahu apakah sebuah kata ada, `map[string]bool` lebih sederhana.\n\nSaat menelusuri dengan tangan, gambar root sebagai titik, lalu tambahkan cabang satu huruf demi satu. Beri lingkaran pada node yang bertanda `end`. Gambar itu langsung menunjukkan kata mana yang tersimpan.",
          en: "First mistake: treating every prefix as a word. Second: forgetting to set `end`. Third: creating a new node when the child already exists, which loses the whole old branch.\n\nA trie fits when you often ask about beginnings, such as word suggestions while typing. The price is memory, because every letter on a new path becomes a node with its own map. If you only need to know whether a word exists, a `map[string]bool` is simpler.\n\nWhen you trace by hand, draw the root as a dot, then add branches one letter at a time. Circle the nodes marked `end`. The drawing shows at once which words are stored.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-trie-1-new-nodes",
      prompt: predict,
      explanation: {
        id: "Huruf yang jalurnya sudah ada tidak membuat node baru. \"be\" membuat 2 node, \"bat\" memakai ulang b lalu membuat 2, dan \"bad\" memakai ulang b dan a lalu membuat 1. Kesalahan umum adalah menghitung satu node per huruf.",
        en: "A letter whose path already exists creates no new node. \"be\" creates 2 nodes, \"bat\" reuses b and creates 2, and \"bad\" reuses b and a and creates 1. The common mistake is to count one node per letter.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

${node}

var root = newNode()

func insert(word string) int {
	current := root
	created := 0
	for _, ch := range word {
		if current.children[ch] == nil {
			current.children[ch] = newNode()
			created++
		}
		current = current.children[ch]
	}
	current.end = true
	return created
}

func main() {
	fmt.Println("be", insert("be"))
	fmt.Println("bat", insert("bat"))
	fmt.Println("bad", insert("bad"))
}`,
      },
    },
    {
      ...base,
      id: "go-trie-1-node-count",
      prompt: {
        id: "Kata \"pan\", \"pant\", \"pit\", dan \"dog\" dimasukkan ke trie kosong. Satu node mewakili satu huruf pada satu jalur. Berapa jumlah node, tanpa menghitung root?",
        en: "The words \"pan\", \"pant\", \"pit\" and \"dog\" are inserted into an empty trie. One node stands for one letter on one path. How many nodes are there, not counting the root?",
      },
      choices: [
        {
          prompt: { id: "Jumlah node", en: "Number of nodes" },
          options: [
            { id: "4", en: "4" },
            { id: "13", en: "13" },
            { id: "9", en: "9" },
            { id: "10", en: "10" },
          ],
        },
      ],
      explanation: {
        id: "\"pan\" membuat p, a, n. \"pant\" hanya menambah t, \"pit\" menambah i dan t, dan \"dog\" menambah d, o, g. Totalnya 9, bukan 13 huruf, karena prefix yang sama disimpan sekali.",
        en: "\"pan\" creates p, a, n. \"pant\" adds only t, \"pit\" adds i and t, and \"dog\" adds d, o, g. The total is 9, not the 13 letters, because a shared prefix is stored once.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-trie-1-insert-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "\"up\" membuat node u dan p. \"upp\" berjalan lewat keduanya, lalu membuat p kedua sebagai node ketiga. \"us\" hanya membuat s, sehingga created menjadi 4.",
        en: "\"up\" creates the nodes u and p. \"upp\" walks through both and then creates a second p as the third node. \"us\" creates only s, so created becomes 4.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

${node}

var root = newNode()
var created = 0

func insert(word string) {
	current := root
	for _, ch := range word {
		if current.children[ch] == nil {
			current.children[ch] = newNode()
			created++
		}
		current = current.children[ch]
	}
	current.end = true
}

func main() {
	insert("up")
	insert("upp")
	insert("us")
	fmt.Println(created)
}`,
        checkpoints: [
          { line: 22, visit: 3, variables: ["word", "created"] },
          { line: 22, visit: 4, variables: ["word", "created"] },
        ],
      },
    },
    {
      ...base,
      id: "go-trie-1-search-prefix",
      prompt: predict,
      explanation: {
        id: "walk hanya memeriksa apakah jalurnya ada. search juga meminta tanda end, jadi \"ca\" adalah prefix tetapi bukan kata. \"cap\" adalah kata walaupun jalurnya berlanjut ke \"cape\".",
        en: "walk only checks whether the path exists. search also requires the end mark, so \"ca\" is a prefix but not a word. \"cap\" is a word even though its path goes on to \"cape\".",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

${build}

func walk(root *Node, text string) *Node {
	current := root
	for _, ch := range text {
		if current.children[ch] == nil {
			return nil
		}
		current = current.children[ch]
	}
	return current
}

func search(root *Node, word string) bool {
	found := walk(root, word)
	return found != nil && found.end
}

func main() {
	root := build([]string{"cap", "cape"})
	fmt.Println(walk(root, "ca") != nil, search(root, "ca"))
	fmt.Println(search(root, "cap"), search(root, "capp"))
	fmt.Println(walk(root, "capx") != nil)
}`,
      },
    },
    {
      ...base,
      id: "go-trie-1-visit-count",
      prompt: {
        id: "work(n) memasukkan kata \"z\", \"zz\", dan seterusnya sampai huruf z sebanyak n. Hitung hanya pemanggilan fmt.Println(), yaitu satu per huruf yang dilewati. Berapa jumlahnya untuk n = 12, apa rumusnya, dan bagaimana pertumbuhannya terhadap n?",
        en: "work(n) inserts the words \"z\", \"zz\" and so on up to n letters z. Count only the fmt.Println() calls, one per letter walked. How many are there for n = 12, what is the formula, and how does it grow with n?",
      },
      explanation: {
        id: "Kata ke-i punya i huruf, jadi totalnya 1 + 2 + ... + n = n(n + 1) / 2, yaitu 78 untuk n = 12. Node baru hanya n, tetapi setiap insert tetap berjalan dari root. Biaya insert mengikuti panjang kata, bukan jumlah node baru.",
        en: "Word number i has i letters, so the total is 1 + 2 + ... + n = n(n + 1) / 2, which is 78 for n = 12. Only n new nodes are created, but every insert still walks from the root. The cost of an insert follows the word length, not the number of new nodes.",
      },
      task: {
        type: "complexity",
        code: `${node}

func work(n int) {
	root := newNode()
	word := ""
	for i := 1; i <= n; i++ {
		word += "z"
		current := root
		for _, ch := range word {
			fmt.Println("walk", string(ch))
			if current.children[ch] == nil {
				current.children[ch] = newNode()
			}
			current = current.children[ch]
		}
	}
}`,
        call: "work(n)",
        n: 12,
        formula: "n*(n+1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "go-trie-1-count-words",
      prompt: {
        id: "Setiap node trie punya children (map) dan end. Tulis countWords(root, prefix) yang mengembalikan banyaknya kata tersimpan yang diawali prefix. Kata yang sama dengan prefix ikut dihitung, dan kata yang dimasukkan dua kali dihitung sekali. Setiap kata paling panjang 100 huruf. Prefix kosong berarti semua kata. Jika prefix tidak ada, kembalikan 0. Jangan ubah trie. Tipe Node, newNode, dan build sudah ada di starter. build hanya untuk tes.",
        en: "Every trie node has children (a map) and end. Write countWords(root, prefix), which returns how many stored words start with prefix. A word equal to the prefix counts, and a word inserted twice counts once. Every word has at most 100 letters. An empty prefix means all words. If the prefix does not exist, return 0. Do not change the trie. The Node type, newNode and build are in the starter. build is only for the tests.",
      },
      starter: `${build}

func countWords(root *Node, prefix string) int {
	return 0
}`,
      solution: `${build}

func countWords(root *Node, prefix string) int {
	current := root
	for _, ch := range prefix {
		if current.children[ch] == nil {
			return 0
		}
		current = current.children[ch]
	}
	return count(current)
}

func count(start *Node) int {
	total := 0
	if start.end {
		total = 1
	}
	for _, child := range start.children {
		total += count(child)
	}
	return total
}`,
      explanation: {
        id: "Pertama, jalan mengikuti huruf prefix. Lalu hitung semua node bertanda end di subtree itu, termasuk node tempat kamu berhenti. Menghitung semua node atau daun saja salah, karena sebuah kata bisa berakhir di tengah jalur.",
        en: "First, walk along the letters of the prefix. Then count every node marked end in that subtree, including the node where you stopped. Counting all nodes or only leaves is wrong, because a word can end in the middle of a path.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'countWords(build([]string{"tea", "ten", "team", "dog"}), "te")', expected: "3" },
          { call: 'countWords(build([]string{"tea", "dog"}), "x")', expected: "0" },
          { call: 'countWords(build([]string{}), "")', expected: "0", hidden: true },
          { call: 'countWords(build([]string{"in", "inn", "in"}), "in")', expected: "2", hidden: true },
          { call: 'countWords(build([]string{"i", "it", "t"}), "")', expected: "3", hidden: true },
          { call: 'countWords(build([]string{"map"}), "maps")', expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-trie-1-overwrite",
      prompt: {
        id: "insert di program ini tidak memeriksa apakah anak sudah ada. Tulis semua output program.",
        en: "insert in this program does not check whether a child already exists. Write everything the program prints.",
      },
      ...varying(
        [3, 3, 0],
        (int) => [int(0, 5), int(0, 4), int(0, 2)],
        ([p, o, r]) => {
          const [first, second] = [["cab", "can"], ["bit", "bin"], ["hop", "hot"], ["rat", "ram"], ["gum", "gun"], ["mud", "mug"]][p];
          const other = ["dig", "ear", "tax", "vow", "zip"][o];
          const all = [first, other, second];
          const asked = [...all.slice(r), ...all.slice(0, r)].map((w) => `"${w}"`).join(", ");
          return {
            explanation: {
              id: `Saat "${second}" dimasukkan, node ${first[0]} di root diganti node baru yang kosong, sehingga seluruh cabang "${first}" hilang. Jadi hanya "${first}" yang false. "${other}" aman karena huruf pertamanya berbeda. Buat anak hanya jika belum ada.`,
              en: `When "${second}" is inserted, the ${first[0]} node under the root is replaced by a new empty node, so the whole "${first}" branch is lost. So only "${first}" is false. "${other}" is safe because its first letter differs. Create a child only when it is missing.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

${node}

var root = newNode()

func insert(word string) {
	current := root
	for _, ch := range word {
		current.children[ch] = newNode()
		current = current.children[ch]
	}
	current.end = true
}

func has(word string) bool {
	current := root
	for _, ch := range word {
		if current.children[ch] == nil {
			return false
		}
		current = current.children[ch]
	}
	return current.end
}

func main() {
	insert("${first}")
	insert("${other}")
	insert("${second}")
	for _, w := range []string{${asked}} {
		fmt.Println(w, has(w))
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-trie-1-subtree",
      prompt: {
        id: "has menerima node awal mana pun, bukan hanya root. Tulis semua output program.",
        en: "has accepts any starting node, not only the root. Write everything the program prints.",
      },
      ...varying(
        [3, 3, 3, 1, 1],
        (int) => [int(0, 4), int(0, 3), int(0, 3), int(0, 1), int(0, 3)],
        ([s, i, j, whole, turn]) => {
          const stem = ["wa", "le", "mi", "co", "du"][s];
          const letter = ["x", "g", "t", "p"][i];
          const tail = ["ve", "nd", "lf", "rb"][j];
          const words = [stem + letter, stem + tail, ...(whole ? [stem] : [])];
          const queries = [letter, stem + letter, tail[0], ""];
          const asked = [...queries.slice(turn), ...queries.slice(0, turn)];
          return {
            explanation: {
              id: `Node di ujung "${stem}" adalah root dari trie kecil berisi sisa huruf. Dari sana "${letter}" ditemukan, "${stem + letter}" tidak, karena huruf "${stem}" sudah dilewati. "${tail[0]}" hanya prefix dari "${tail}". Teks kosong memeriksa end milik node itu, yaitu ${whole === 1}.`,
              en: `The node at the end of "${stem}" is the root of a small trie holding the remaining letters. From there "${letter}" is found and "${stem + letter}" is not, because the letters of "${stem}" are already used. "${tail[0]}" is only a prefix of "${tail}". The empty text checks the end mark of that node, which is ${whole === 1}.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

${build}

func has(start *Node, text string) bool {
	current := start
	for _, ch := range text {
		if current.children[ch] == nil {
			return false
		}
		current = current.children[ch]
	}
	return current.end
}

func main() {
	root := build([]string{${words.map((w) => `"${w}"`).join(", ")}})
	sub := root.children['${stem[0]}'].children['${stem[1]}']
${asked.map((q) => `\tfmt.Println(has(sub, "${q}"))`).join("\n")}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-trie-1-word-count",
      prompt: {
        id: "Di trie ini setiap node menyimpan count, bukan end. Tulis semua output program.",
        en: "In this trie every node stores count instead of end. Write everything the program prints.",
      },
      ...varying(
        [3, 3, 2, 2],
        (int) => [int(0, 5), int(0, 3), int(1, 2), int(1, 2)],
        ([w, e, q, more]) => {
          const word = ["of", "or", "if", "my", "by", "ox"][w];
          const long = word + ["f", "a", "t", "e"][e];
          const r = q + more;
          const inserts = [long, ...Array(r).fill(word), ...Array(q - 1).fill(long)];
          return {
            explanation: {
              id: `count hanya naik di node terakhir sebuah kata. Jadi "${word}" dihitung ${r} kali, bukan ${r + q}, walaupun "${long}" melewatinya. "${word[0]}" hanya dilewati, jadi 0, dan "${long}z" tidak punya jalur, jadi juga 0.`,
              en: `count only grows at the last node of a word. So "${word}" is counted ${r} times, not ${r + q}, although "${long}" passes through it. "${word[0]}" is only passed through, so it is 0, and "${long}z" has no path, so it is 0 too.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

type Node struct {
	children map[rune]*Node
	count    int
}

func newNode() *Node {
	return &Node{children: map[rune]*Node{}}
}

var root = newNode()

func countOf(word string) int {
	current := root
	for _, ch := range word {
		if current.children[ch] == nil {
			return 0
		}
		current = current.children[ch]
	}
	return current.count
}

func main() {
	for _, word := range []string{${inserts.map((x) => `"${x}"`).join(", ")}} {
		current := root
		for _, ch := range word {
			if current.children[ch] == nil {
				current.children[ch] = newNode()
			}
			current = current.children[ch]
		}
		current.count++
	}
	fmt.Println(countOf("${word}"))
	fmt.Println(countOf("${long}"))
	fmt.Println(countOf("${word[0]}"))
	fmt.Println(countOf("${long}z"))
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-trie-1-common-prefix",
      prompt: {
        id: "Program ini mencari awalan bersama terpanjang dari semua kata. string(ch) mengubah rune menjadi teks. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program finds the longest beginning shared by all words. string(ch) turns a rune into text. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [3, 3, 0],
        (int) => [int(0, 5), int(0, 3), int(0, 2)],
        ([s, i, j]) => {
          const stem = ["chi", "swa", "dro", "ple", "sti", "gra"][s];
          const one = stem + ["n", "t", "m", "p"][i];
          const two = one + ["e", "s", "y"][j];
          return {
            explanation: {
              id: `Ketiga kata berada di satu jalur tanpa cabang. Loop tetap berhenti di "${stem}", karena node itu bertanda end: kata "${stem}" selesai di sana, jadi awalan yang lebih panjang tidak dimiliki semua kata. Tanpa memeriksa end, hasilnya menjadi "${two}".`,
              en: `All three words lie on one path without a fork. The loop still stops at "${stem}", because that node is marked end: the word "${stem}" ends there, so no longer beginning is shared by all words. Without checking end, the result would be "${two}".`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

${build}

func main() {
	words := []string{"${two}", "${stem}", "${one}"}
	current := build(words)
	prefix := ""
	for _, ch := range words[0] {
		if len(current.children) != 1 || current.end {
			break
		}
		current = current.children[ch]
		prefix += string(ch)
	}
	fmt.Println(prefix)
}`,
              checkpoints: [
                { line: 38, visit: 1, variables: ["prefix"] },
                { line: 38, visit: 2, variables: ["prefix"] },
                { line: 40, visit: 1, variables: ["prefix"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-trie-1-unique-prefix",
      prompt: {
        id: "Setiap node menyimpan pass, yaitu banyaknya kata yang melewatinya. Program mencari awalan terpendek yang hanya dimiliki satu kata. string(ch) mengubah rune menjadi teks. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Every node stores pass, the number of words that go through it. The program finds the shortest beginning that only one word has. string(ch) turns a rune into text. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [3, 1, 0, 3, 1, 1],
        (int) => [int(0, 4), int(0, 1), int(0, 2), int(0, 3), int(0, 1), int(1, 3)],
        ([s, a, b, t, extra, others]) => {
          const first = ["j", "v", "r", "h", "z"][s];
          const vowel = ["a", "u"][a];
          const other = ["i", "o", "e"][b];
          const tails = ["m", "g", "n", "x"];
          const same = Array.from({ length: 2 + extra }, (_, k) => first + vowel + tails[(t + k) % 4]);
          const words = [...same, ...tails.slice(0, others).map((x) => first + other + x)];
          const target = same[0];
          return {
            explanation: {
              id: `"${first}" dilewati ${words.length} kata dan "${first + vowel}" dilewati ${same.length} kata, jadi keduanya belum cukup. Di "${target}" pass menjadi 1 dan loop berhenti. pass menghitung kata, bukan banyaknya anak.`,
              en: `${words.length} words go through "${first}" and ${same.length} go through "${first + vowel}", so neither is enough. At "${target}" pass becomes 1 and the loop stops. pass counts words, not children.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

type Node struct {
	children map[rune]*Node
	pass     int
}

func newNode() *Node {
	return &Node{children: map[rune]*Node{}}
}

func main() {
	root := newNode()
	for _, word := range []string{${words.map((w) => `"${w}"`).join(", ")}} {
		current := root
		for _, ch := range word {
			if current.children[ch] == nil {
				current.children[ch] = newNode()
			}
			current = current.children[ch]
			current.pass++
		}
	}
	current := root
	prefix := ""
	for _, ch := range "${target}" {
		current = current.children[ch]
		prefix += string(ch)
		shared := current.pass
		if shared == 1 {
			break
		}
	}
	fmt.Println(prefix)
}`,
              checkpoints: [
                { line: 31, visit: 1, variables: ["prefix", "shared"] },
                { line: 31, visit: 2, variables: ["prefix", "shared"] },
                { line: 31, visit: 3, variables: ["prefix", "shared"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-trie-1-remove",
      prompt: {
        id: "Menghapus kata dari trie: matikan tanda end di node terakhirnya, lalu dari bawah ke atas hapus node yang tidak punya anak dan tidak bertanda end. Trie berisi \"top\", \"tops\", \"tab\", dan \"red\". Setiap pertanyaan mulai dari trie lengkap itu. Berapa node yang dihapus?",
        en: "To remove a word from a trie: clear the end mark on its last node, then from the bottom up delete nodes that have no child and no end mark. The trie holds \"top\", \"tops\", \"tab\" and \"red\". Each question starts from that full trie. How many nodes are deleted?",
      },
      choices: [
        { prompt: { id: "Menghapus \"tops\"", en: "Removing \"tops\"" }, options: options("1", "0", "4") },
        { prompt: { id: "Menghapus \"tab\"", en: "Removing \"tab\"" }, options: options("3", "2", "1") },
      ],
      explanation: {
        id: "Untuk \"tops\", hanya node s yang dihapus, karena p bertanda end untuk \"top\". Untuk \"tab\", node b lalu a dihapus karena tidak punya anak lagi, tetapi t masih dipakai \"top\" dan \"tops\".",
        en: "For \"tops\", only the s node is deleted, because p is marked end for \"top\". For \"tab\", b and then a are deleted because they have no child left, but t is still used by \"top\" and \"tops\".",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "go-trie-1-cost",
      prompt: {
        id: "Sebuah struktur menyimpan N kata. Jawab dua pertanyaan ini.",
        en: "A structure stores N words. Answer these two questions.",
      },
      choices: [
        {
          prompt: {
            id: "Dengan trie, waktu memeriksa apakah ada kata yang diawali prefix sepanjang P huruf",
            en: "With a trie, the time to check whether some word starts with a prefix of P letters",
          },
          options: options("O(N)", "O(P)", "O(N * P)"),
        },
        {
          prompt: { id: "Untuk tugas mana map[string]bool sudah cukup?", en: "For which task is a map[string]bool enough?" },
          options: [
            { id: "Melengkapi nama file dari huruf yang sudah diketik", en: "Completing a file name from the letters typed so far" },
            { id: "Menghitung URL yang diawali path tertentu", en: "Counting the URLs that begin with a certain path" },
            { id: "Memeriksa apakah sebuah nomor pesanan lengkap sudah ada", en: "Checking whether a whole order number already exists" },
          ],
        },
      ],
      explanation: {
        id: "Trie hanya berjalan satu node per huruf prefix, jadi jumlah kata N tidak berpengaruh. Map mencari teks yang sama persis dengan cepat, tetapi untuk prefix ia harus memeriksa kata satu per satu.",
        en: "A trie walks only one node per letter of the prefix, so the number of words N does not matter. A map finds an exact text quickly, but for a prefix it has to check the words one by one.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-trie-1-longest-stored",
      prompt: {
        id: "Setiap node trie punya children (map) dan end. Tulis longestStored(root, text) yang mengembalikan kata tersimpan terpanjang yang menjadi awalan text. Jika tidak ada, kembalikan string kosong. text boleh kosong dan paling panjang 100 huruf. Jangan ubah trie. Tipe Node, newNode, dan build sudah ada di starter. build hanya untuk tes. string(ch) mengubah rune menjadi teks.",
        en: "Every trie node has children (a map) and end. Write longestStored(root, text), which returns the longest stored word that text starts with. If there is none, return an empty string. text may be empty and has at most 100 letters. Do not change the trie. The Node type, newNode and build are in the starter. build is only for the tests. string(ch) turns a rune into text.",
      },
      starter: `${build}

func longestStored(root *Node, text string) string {
	return ""
}`,
      solution: `${build}

func longestStored(root *Node, text string) string {
	current := root
	path := ""
	best := ""
	for _, ch := range text {
		if current.children[ch] == nil {
			break
		}
		current = current.children[ch]
		path += string(ch)
		if current.end {
			best = path
		}
	}
	return best
}`,
      explanation: {
        id: "Ikuti huruf text sambil mengingat awalan terakhir yang bertanda end. Saat jalur putus, jawabannya adalah yang diingat itu, bukan seluruh jalur yang sudah dilewati.",
        en: "Follow the letters of text and remember the last beginning that is marked end. When the path breaks, the answer is what you remembered, not the whole path you walked.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'longestStored(build([]string{"ca", "cart", "up"}), "carton")', expected: '"cart"' },
          { call: 'longestStored(build([]string{"ca", "cart"}), "card")', expected: '"ca"' },
          { call: 'longestStored(build([]string{"sky"}), "sk")', expected: '""', hidden: true },
          { call: 'longestStored(build([]string{"a", "ant"}), "and")', expected: '"a"', hidden: true },
          { call: 'longestStored(build([]string{"red"}), "")', expected: '""', hidden: true },
          { call: 'longestStored(build([]string{}), "fan")', expected: '""', hidden: true },
          { call: 'longestStored(build([]string{"fan"}), "fan")', expected: '"fan"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-trie-1-fix-wildcard",
      prompt: {
        id: "matches(node, pattern) harus mengembalikan true jika ada kata tersimpan yang cocok dengan pattern. Huruf ? cocok dengan tepat satu huruf apa pun, dan panjangnya harus sama. pattern berisi huruf a sampai z atau ?, paling panjang 100. rune(pattern[0]) adalah huruf pertamanya. Temukan dan perbaiki bug-nya.",
        en: "matches(node, pattern) should return true when some stored word fits pattern. The character ? fits exactly one letter of any kind, and the lengths must be equal. pattern holds letters a to z or ?, at most 100 of them. rune(pattern[0]) is its first letter. Find and fix the bug.",
      },
      starter: `${build}

func matches(node *Node, pattern string) bool {
	if pattern == "" {
		return node.end
	}
	ch := rune(pattern[0])
	if ch == '?' {
		for _, child := range node.children {
			return matches(child, pattern[1:])
		}
		return false
	}
	if node.children[ch] == nil {
		return false
	}
	return matches(node.children[ch], pattern[1:])
}`,
      solution: `${build}

func matches(node *Node, pattern string) bool {
	if pattern == "" {
		return node.end
	}
	ch := rune(pattern[0])
	if ch == '?' {
		for _, child := range node.children {
			if matches(child, pattern[1:]) {
				return true
			}
		}
		return false
	}
	if node.children[ch] == nil {
		return false
	}
	return matches(node.children[ch], pattern[1:])
}`,
      explanation: {
        id: "Kode awal langsung mengembalikan hasil anak pertama yang kebetulan diberikan map, sehingga anak lain tidak pernah dicoba. Berhenti hanya saat ada anak yang cocok. false baru boleh dikembalikan setelah semua anak gagal.",
        en: "The starting code returns the result of whichever child the map gives first, so the other children are never tried. Stop early only when a child fits. false may be returned only after every child has failed.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'matches(build([]string{"is", "we"}), "?s")', expected: "true" },
          { call: 'matches(build([]string{"is", "we"}), "?e")', expected: "true" },
          { call: 'matches(build([]string{"sun", "sit", "box"}), "s?t")', expected: "true", hidden: true },
          { call: 'matches(build([]string{"sun", "sit", "box"}), "?ox")', expected: "true", hidden: true },
          { call: 'matches(build([]string{"sun", "sit"}), "s??s")', expected: "false", hidden: true },
          { call: 'matches(build([]string{"sun"}), "??")', expected: "false", hidden: true },
          { call: 'matches(build([]string{}), "?")', expected: "false", hidden: true },
        ],
      },
    },
  ],
};

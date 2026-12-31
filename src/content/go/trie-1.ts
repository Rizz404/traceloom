import type { LevelContent } from "../types";

const base = { version: 1, level: "trie-1" };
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
  ],
};

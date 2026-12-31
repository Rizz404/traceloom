import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "binary-tree-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

const helpers = `type TreeNode struct {
	Value       int
	Left, Right *TreeNode
}
`;

const questions: Question[] = [
  {
    ...base,
    id: "go-binary-tree-2-sizes",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Setiap node baru bisa menghitung ukurannya setelah kedua anaknya selesai. Jadi urutannya postorder: 12 (ukuran 1), 14 (ukuran 1), 13 (ukuran 2), lalu 11 (ukuran 4).",
      en: "A node can compute its size only after both children are done. So the order is postorder: 12 (size 1), 14 (size 1), 13 (size 2) and then 11 (size 4).",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

${helpers}
func size(node *TreeNode) int {
	if node == nil {
		return 0
	}
	total := 1 + size(node.Left) + size(node.Right)
	fmt.Println(node.Value, total)
	return total
}

func main() {
	right := &TreeNode{Value: 13, Left: &TreeNode{Value: 14}}
	root := &TreeNode{Value: 11, Left: &TreeNode{Value: 12}, Right: right}
	size(root)
}`,
    },
  },
  {
    ...base,
    id: "go-binary-tree-2-best-path",
    prompt: {
      id: "Lengkapi bestPath(root) agar mengembalikan jumlah value terbesar pada jalur dari akar ke sebuah leaf. Jalur harus berakhir di leaf (node tanpa anak). Tree berisi paling banyak 100 node dengan value -1000 sampai 1000. Untuk tree kosong, kembalikan 0.",
      en: "Complete bestPath(root) so it returns the largest sum of values on a path from the root to a leaf. The path must end at a leaf (a node without children). The tree has at most 100 nodes with values from -1000 to 1000. Return 0 for an empty tree.",
    },
    starter: `${helpers}
func bestPath(root *TreeNode) int {
	return 0
}`,
    solution: `${helpers}
func bestPath(root *TreeNode) int {
	if root == nil {
		return 0
	}
	if root.Left == nil {
		return root.Value + bestPath(root.Right)
	}
	if root.Right == nil {
		return root.Value + bestPath(root.Left)
	}
	return root.Value + max(bestPath(root.Left), bestPath(root.Right))
}`,
    explanation: {
      id: "Node dengan satu anak harus meneruskan jalur ke anak itu. Kalau kamu mengambil max dari kedua sisi begitu saja, sisi nil bernilai 0 dan mengalahkan anak yang negatif, padahal nil bukan leaf.",
      en: "A node with one child has to continue the path into that child. If you just take the max of both sides, the nil side is worth 0 and beats a negative child, although nil is not a leaf.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestPath(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 3}})", expected: "4" },
        { call: "bestPath(&TreeNode{Value: 5, Left: &TreeNode{Value: 4, Left: &TreeNode{Value: 1}}, Right: &TreeNode{Value: 2}})", expected: "10" },
        { call: "bestPath(nil)", expected: "0", hidden: true },
        { call: "bestPath(&TreeNode{Value: -8})", expected: "-8", hidden: true },
        { call: "bestPath(&TreeNode{Value: 1, Left: &TreeNode{Value: -5}})", expected: "-4", hidden: true },
        { call: "bestPath(&TreeNode{Value: -1, Left: &TreeNode{Value: -2}, Right: &TreeNode{Value: -3}})", expected: "-3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-2-nil-calls",
    prompt: {
      id: "work(n) membuat tree berbentuk rantai dengan n node, lalu mengunjunginya. Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds a tree shaped like a chain with n nodes and then visits it. Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "visit mencetak sekali per pemanggilan, termasuk untuk anak nil. Ada n node dan n + 1 anak kosong, jadi totalnya 2n + 1. Untuk n = 8 hasilnya 17, dan tumbuhnya linear walaupun ada dua pemanggilan rekursif.",
      en: "visit prints once per call, including for nil children. There are n nodes and n + 1 empty children, so the total is 2n + 1. For n = 8 that is 17, and the growth is linear even with two recursive calls.",
    },
    task: {
      type: "complexity",
      code: `${helpers}
func visit(node *TreeNode) {
	fmt.Println("visit")
	if node == nil {
		return
	}
	visit(node.Left)
	visit(node.Right)
}

func work(n int) {
	var root *TreeNode
	for i := range n {
		root = &TreeNode{Value: i, Left: root}
	}
	visit(root)
}`,
      call: "work(n)",
      n: 8,
      formula: "2n+1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "go-binary-tree-2-height-trace",
    prompt: {
      id: "height menghitung tinggi dalam jumlah node, jadi tree kosong bernilai 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "height counts in nodes, so an empty tree is 0. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    explanation: {
      id: "Baris h := 1 + max(l, r) pertama kali tercapai di node 3, dengan l dan r bernilai 0. Lalu node 2, dengan l = 1. Berikutnya node 4, dan terakhir akar dengan l = 2 dan r = 1.",
      en: "The line h := 1 + max(l, r) is first reached at node 3, with l and r both 0. Then comes node 2, with l = 1. Next is node 4, and last the root with l = 2 and r = 1.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

${helpers}
func height(node *TreeNode) int {
	if node == nil {
		return 0
	}
	l := height(node.Left)
	r := height(node.Right)
	h := 1 + max(l, r)
	return h
}

func main() {
	left := &TreeNode{Value: 2, Left: &TreeNode{Value: 3}}
	root := &TreeNode{Value: 1, Left: left, Right: &TreeNode{Value: 4}}
	fmt.Println(height(root))
}`,
      checkpoints: [
        { line: 16, visit: 1, variables: ["l", "r", "h"] },
        { line: 16, visit: 2, variables: ["l", "r", "h"] },
        { line: 16, visit: 4, variables: ["l", "r", "h"] },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-2-one-child",
    prompt: {
      id: "&TreeNode{...} membuat node, dan field Left atau Right yang tidak diisi bernilai nil. Apa yang dicetak program ini?",
      en: "&TreeNode{...} creates a node, and a Left or Right field that is not set is nil. What does this program print?",
    },
    code: `package main

import "fmt"

${helpers}
func f(t *TreeNode) int {
	if t == nil {
		return 0
	}
	only := 0
	if (t.Left == nil) != (t.Right == nil) {
		only = 1
	}
	return only + f(t.Left) + f(t.Right)
}

func main() {
	left := &TreeNode{Value: 2,
		Left: &TreeNode{Value: 4, Right: &TreeNode{Value: 7}},
	}
	right := &TreeNode{Value: 3,
		Left:  &TreeNode{Value: 5, Left: &TreeNode{Value: 8}},
		Right: &TreeNode{Value: 6},
	}
	fmt.Println(f(&TreeNode{Value: 1, Left: left, Right: right}))
}`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "5", en: "5" },
          { id: "8", en: "8" },
        ],
      },
    ],
    explanation: {
      id: "only bernilai 1 jika tepat satu anak bernilai nil. Node 2, 4, dan 5 memenuhi syarat itu, jadi hasilnya 3. Node 1 dan 3 punya dua anak, sedangkan 6, 7, dan 8 tidak punya anak.",
      en: "only is 1 when exactly one child is nil. Nodes 2, 4 and 5 match, so the result is 3. Nodes 1 and 3 have two children, while 6, 7 and 8 have none.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "go-binary-tree-2-symmetric",
    prompt: {
      id: "Lengkapi isSymmetric(root) agar mengembalikan true jika tree merupakan cermin dirinya sendiri: bentuk subtree kiri dan kanan saling mencerminkan, dan value di posisi yang berpasangan sama. Tree kosong dianggap simetris. Tree berisi paling banyak 100 node.",
      en: "Complete isSymmetric(root) so it returns true when the tree is a mirror of itself: the shapes of the left and right subtrees mirror each other, and values in paired positions are equal. An empty tree counts as symmetric. The tree has at most 100 nodes.",
    },
    starter: `${helpers}
func isSymmetric(root *TreeNode) bool {
	return false
}`,
    solution: `${helpers}
func mirrors(a, b *TreeNode) bool {
	if a == nil || b == nil {
		return a == nil && b == nil
	}
	return a.Value == b.Value && mirrors(a.Left, b.Right) && mirrors(a.Right, b.Left)
}

func isSymmetric(root *TreeNode) bool {
	return root == nil || mirrors(root.Left, root.Right)
}`,
    explanation: {
      id: "Buat fungsi yang membandingkan dua node sekaligus. Yang dipasangkan adalah kiri dengan kanan, dan kanan dengan kiri. Membandingkan slice traversal saja tidak cukup, karena bentuk yang berbeda bisa memberi slice yang sama.",
      en: "Write a function that compares two nodes at once. Pair left with right, and right with left. Comparing traversal slices alone is not enough, because different shapes can give the same slice.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isSymmetric(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 2}})", expected: "true" },
        { call: "isSymmetric(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 3}})", expected: "false" },
        { call: "isSymmetric(nil)", expected: "true", hidden: true },
        { call: "isSymmetric(&TreeNode{Value: 4})", expected: "true", hidden: true },
        {
          call: "isSymmetric(&TreeNode{Value: 1, Left: &TreeNode{Value: 2, Left: &TreeNode{Value: 3}}, Right: &TreeNode{Value: 2, Left: &TreeNode{Value: 3}}})",
          expected: "false",
          hidden: true,
        },
        {
          call: "isSymmetric(&TreeNode{Value: 1, Left: &TreeNode{Value: 2, Right: &TreeNode{Value: 3}}, Right: &TreeNode{Value: 2, Left: &TreeNode{Value: 3}}})",
          expected: "true",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-2-lost-result",
    prompt: predict,
    ...varying(
      [2, 9, 4, 1, 7],
      (int) => [int(1, 9), int(5, 9), int(1, 4), int(1, 4), int(5, 9)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Baris total(node.Left) memanggil anak kiri tetapi membuang hasilnya, dan Go tidak menolaknya. Node di bawah tetap dikunjungi dan dicetak, tetapi jumlahnya tidak naik lewat sisi kiri. Jadi node ${b} mencetak ${b + e}, dan akar mencetak ${r + c}.`,
          en: `The line total(node.Left) calls the left child but throws the result away, and Go allows that. The nodes there are still visited and printed, but their sum does not travel up the left side. So node ${b} prints ${b + e}, and the root prints ${r + c}.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func total(node *TreeNode) int {
	if node == nil {
		return 0
	}
	sum := node.Value
	total(node.Left)
	sum += total(node.Right)
	fmt.Println(node.Value, sum)
	return sum
}

func main() {
	left := &TreeNode{Value: ${b}, Left: &TreeNode{Value: ${d}}, Right: &TreeNode{Value: ${e}}}
	total(&TreeNode{Value: ${r}, Left: left, Right: &TreeNode{Value: ${c}}})
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-binary-tree-2-path-sums",
    prompt: predict,
    ...varying(
      [5, 6, 2, 7, 1, 4],
      (int) => [int(1, 9), int(5, 9), int(1, 5), int(6, 9), int(1, 2), int(3, 5)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `sum membawa jumlah dari akar turun ke anak, dan hanya leaf yang mencetak. Jalurnya ${r} + ${b} + ${d}, lalu ${r} + ${c} + ${e}, lalu ${r} + ${c} + ${f}. int dikirim sebagai salinan, jadi jalur sebelumnya tidak ikut terbawa.`,
          en: `sum carries the total from the root down to the children, and only leaves print. The paths are ${r} + ${b} + ${d}, then ${r} + ${c} + ${e}, then ${r} + ${c} + ${f}. An int is passed as a copy, so an earlier path is not carried along.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func walk(node *TreeNode, sum int) {
	if node == nil {
		return
	}
	sum += node.Value
	if node.Left == nil && node.Right == nil {
		fmt.Println(sum)
	}
	walk(node.Left, sum)
	walk(node.Right, sum)
}

func main() {
	left := &TreeNode{Value: ${b}, Right: &TreeNode{Value: ${d}}}
	right := &TreeNode{Value: ${c}, Left: &TreeNode{Value: ${e}}, Right: &TreeNode{Value: ${f}}}
	walk(&TreeNode{Value: ${r}, Left: left, Right: right}, 0)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-binary-tree-2-path-number",
    prompt: {
      id: "Setiap node berisi satu digit. Program membentuk angka dari akar ke bawah dan menjumlahkan angka di setiap leaf. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Every node holds one digit. The program builds a number from the root downward and adds up the number at every leaf. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [1, 4, 6, 8],
      (int) => [int(1, 3), int(4, 5), int(6, 7), int(8, 9)],
      ([r, b, c, d]) => ({
        explanation: {
          id: `Setiap turun, angka induk dikali 10 lalu ditambah digit anak. Leaf pertama adalah anak kiri akar, dengan angka ${10 * r + b}. Di bawah node ${c}, above bernilai ${10 * r + c}, jadi angka leaf-nya ${100 * r + 10 * c + d}. total akhir ${10 * r + b} + ${100 * r + 10 * c + d} = ${110 * r + 10 * c + b + d}.`,
          en: `Going down, the parent number is multiplied by 10 and the child digit is added. The first leaf is the left child of the root, with number ${10 * r + b}. Below node ${c}, above is ${10 * r + c}, so that leaf has number ${100 * r + 10 * c + d}. The final total is ${10 * r + b} + ${100 * r + 10 * c + d} = ${110 * r + 10 * c + b + d}.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

${helpers}
var total = 0

func walk(node *TreeNode, above int) {
	if node == nil {
		return
	}
	number := above*10 + node.Value
	if node.Left == nil && node.Right == nil {
		total += number
	}
	walk(node.Left, number)
	walk(node.Right, number)
}

func main() {
	right := &TreeNode{Value: ${c}, Right: &TreeNode{Value: ${d}}}
	walk(&TreeNode{Value: ${r}, Left: &TreeNode{Value: ${b}}, Right: right}, 0)
	fmt.Println(total)
}`,
          checkpoints: [
            { line: 16, visit: 3, variables: ["above", "number"] },
            { line: 16, visit: 4, variables: ["above", "number"] },
            { line: 18, visit: 2, variables: ["total"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-binary-tree-2-diameter-trace",
    prompt: {
      id: "best mencatat jalur terpanjang antara dua node, dihitung dalam edge. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "best records the longest path between two nodes, counted in edges. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    explanation: {
      id: "Jalur yang berbelok di sebuah node punya panjang l + r. Nilai terbesar, 4, ditemukan di anak kanan akar, bukan di akar, yang hanya punya l + r = 3. Karena itu best disimpan di luar fungsi, sementara return value tetap berupa tinggi.",
      en: "A path that turns at a node has length l + r. The largest value, 4, is found at the right child of the root, not at the root, which only has l + r = 3. That is why best is kept outside the function, while the return value stays the height.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

${helpers}
var best = 0

func height(node *TreeNode) int {
	if node == nil {
		return 0
	}
	l := height(node.Left)
	r := height(node.Right)
	best = max(best, l+r)
	return 1 + max(l, r)
}

func main() {
	a := &TreeNode{Value: 1, Left: &TreeNode{Value: 2}}
	b := &TreeNode{Value: 3, Right: &TreeNode{Value: 4}}
	height(&TreeNode{Value: 5, Right: &TreeNode{Value: 6, Left: a, Right: b}})
	fmt.Println(best)
}`,
      checkpoints: [
        { line: 18, visit: 2, variables: ["l", "r", "best"] },
        { line: 18, visit: 5, variables: ["l", "r", "best"] },
        { line: 18, visit: 6, variables: ["l", "r", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-2-height-edges",
    prompt: {
      id: "Sekarang tinggi dihitung dalam edge: tree berisi satu node punya tinggi 0. &TreeNode{...} membuat node, dan field Left atau Right yang tidak diisi bernilai nil. Konstanta empty harus diisi apa, dan berapa h(root) setelah itu?",
      en: "Height is now counted in edges: a tree with one node has height 0. &TreeNode{...} creates a node, and a Left or Right field that is not set is nil. What must the constant empty be, and what is h(root) after that?",
    },
    code: `package main

${helpers}
const empty = 0

var root = &TreeNode{Value: 21,
	Left:  &TreeNode{Value: 22, Left: &TreeNode{Value: 23}},
	Right: &TreeNode{Value: 24},
}

func h(t *TreeNode) int {
	if t == nil {
		return empty
	}
	return 1 + max(h(t.Left), h(t.Right))
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Nilai empty yang benar", en: "The correct value of empty" },
        options: [
          { id: "1", en: "1" },
          { id: "0", en: "0" },
          { id: "-2", en: "-2" },
          { id: "-1", en: "-1" },
        ],
      },
      {
        prompt: { id: "h(root) dengan nilai itu", en: "h(root) with that value" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "2", en: "2" },
          { id: "1", en: "1" },
        ],
      },
    ],
    explanation: {
      id: "Satu node harus memberi 0, yaitu 1 + max(empty, empty), jadi empty harus -1, bukan 0 seperti di kode. Jalur terpanjang 21, 22, 23 punya 2 edge. Dengan empty = 0 hasilnya 3, yaitu banyaknya node di jalur itu.",
      en: "A single node must give 0, which is 1 + max(empty, empty), so empty must be -1, not 0 as in the code. The longest path 21, 22, 23 has 2 edges. With empty = 0 the result is 3, the number of nodes on that path.",
    },
    task: { type: "choice", answers: [3, 2] },
  },
  {
    ...base,
    id: "go-binary-tree-2-nil-max",
    prompt: {
      id: "biggest seharusnya mengembalikan value terbesar. &TreeNode{...} membuat node, dan field Left atau Right yang tidak diisi bernilai nil. Apa hasil kedua pemanggilan ini?",
      en: "biggest is meant to return the largest value. &TreeNode{...} creates a node, and a Left or Right field that is not set is nil. What do these two calls return?",
    },
    code: `package main

${helpers}
func biggest(t *TreeNode) int {
	if t == nil {
		return 0
	}
	return max(t.Value, biggest(t.Left), biggest(t.Right))
}

func main() {
	first := biggest(&TreeNode{Value: -12, Right: &TreeNode{Value: -5, Right: &TreeNode{Value: -8}}})
	second := biggest(&TreeNode{Value: -3, Left: &TreeNode{Value: 7}, Right: &TreeNode{Value: 1}})
	_, _ = first, second
}`,
    choices: [
      {
        prompt: { id: "first", en: "first" },
        options: [
          { id: "0", en: "0" },
          { id: "-5", en: "-5" },
          { id: "-8", en: "-8" },
          { id: "-12", en: "-12" },
        ],
      },
      {
        prompt: { id: "second", en: "second" },
        options: [
          { id: "1", en: "1" },
          { id: "0", en: "0" },
          { id: "-3", en: "-3" },
          { id: "7", en: "7" },
        ],
      },
    ],
    explanation: {
      id: "Anak nil memberi 0, dan 0 lebih besar dari semua value negatif, jadi first bernilai 0 padahal tidak ada node berisi 0. second benar, 7, karena ada value positif. Bug ini hanya terlihat kalau semua value negatif.",
      en: "A nil child gives 0, and 0 is larger than every negative value, so first is 0 although no node holds 0. second is correct, 7, because there is a positive value. The bug only shows when all values are negative.",
    },
    task: { type: "choice", answers: [0, 3] },
  },
  {
    ...base,
    id: "go-binary-tree-2-height-everywhere",
    prompt: {
      id: "work(n) membuat rantai n node, lalu memanggil height untuk setiap node. Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds a chain of n nodes and then calls height for every node. Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "height pada node teratas melewati n node, pada node berikutnya n - 1, dan seterusnya sampai 1. Totalnya n(n + 1) / 2, yaitu 36 untuk n = 8. Walaupun walk hanya mengunjungi setiap node sekali, height mengulang pekerjaan yang sama.",
      en: "height on the top node passes n nodes, on the next node n - 1, and so on down to 1. The total is n(n + 1) / 2, which is 36 for n = 8. Although walk visits every node only once, height repeats the same work.",
    },
    task: {
      type: "complexity",
      code: `${helpers}
func height(node *TreeNode) int {
	if node == nil {
		return 0
	}
	fmt.Println("look")
	return 1 + max(height(node.Left), height(node.Right))
}

func walk(node *TreeNode) {
	if node == nil {
		return
	}
	height(node)
	walk(node.Left)
	walk(node.Right)
}

func work(n int) {
	var root *TreeNode
	for i := range n {
		root = &TreeNode{Value: i, Left: root}
	}
	walk(root)
}`,
      call: "work(n)",
      n: 8,
      formula: "n*(n+1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "go-binary-tree-2-good-nodes",
    prompt: {
      id: "Sebuah node disebut baik jika Value-nya tidak lebih kecil dari Value mana pun pada jalur dari akar ke node itu. Akar selalu baik. Lengkapi countGood(root) agar mengembalikan banyaknya node baik. Tree berisi paling banyak 100 node, Value bisa negatif, dan tree kosong bernilai 0. math.MinInt boleh dipakai tanpa import.",
      en: "A node is good when its value is not smaller than any value on the path from the root to it. The root is always good. Complete countGood(root) so it returns the number of good nodes. The tree has at most 100 nodes, values can be negative, and an empty tree gives 0. math.MinInt may be used without an import.",
    },
    starter: `${helpers}
func countGood(root *TreeNode) int {
	return 0
}`,
    solution: `${helpers}
func countFrom(node *TreeNode, highest int) int {
	if node == nil {
		return 0
	}
	own := 0
	if node.Value >= highest {
		own = 1
	}
	next := max(highest, node.Value)
	return own + countFrom(node.Left, next) + countFrom(node.Right, next)
}

func countGood(root *TreeNode) int {
	return countFrom(root, math.MinInt)
}`,
    explanation: {
      id: "Bawa value terbesar sejauh ini turun sebagai parameter. Setiap node membandingkan dirinya dengan nilai itu, lalu meneruskan nilai terbesar yang baru. Membandingkan dengan induk langsung saja salah, karena leluhur yang lebih tinggi bisa lebih besar.",
      en: "Carry the largest value so far down as a parameter. Every node compares itself with it and passes on the new largest value. Comparing with the direct parent only is wrong, because a higher ancestor can be larger.",
    },
    task: {
      type: "code",
      tests: [
        {
          call: "countGood(&TreeNode{Value: 3, Left: &TreeNode{Value: 1, Left: &TreeNode{Value: 3}}, Right: &TreeNode{Value: 4, Left: &TreeNode{Value: 1}, Right: &TreeNode{Value: 5}}})",
          expected: "4",
        },
        { call: "countGood(&TreeNode{Value: 9, Left: &TreeNode{Value: 1, Left: &TreeNode{Value: 5}}})", expected: "1" },
        { call: "countGood(nil)", expected: "0", hidden: true },
        { call: "countGood(&TreeNode{Value: -5})", expected: "1", hidden: true },
        { call: "countGood(&TreeNode{Value: 2, Left: &TreeNode{Value: 2, Left: &TreeNode{Value: 2}}, Right: &TreeNode{Value: 1}})", expected: "3", hidden: true },
        { call: "countGood(&TreeNode{Value: -3, Left: &TreeNode{Value: -2}, Right: &TreeNode{Value: -4}})", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-2-fix-balanced",
    prompt: {
      id: "Tree disebut seimbang jika di setiap node, tinggi subtree kiri dan kanan berbeda paling banyak 1. isBalanced(root) kadang menjawab true untuk tree yang tidak seimbang. Cari dan perbaiki bugnya. Tree kosong seimbang. Tree berisi paling banyak 100 node.",
      en: "A tree is balanced when at every node the heights of the left and right subtrees differ by at most 1. isBalanced(root) sometimes returns true for a tree that is not balanced. Find and fix the bug. An empty tree is balanced. The tree has at most 100 nodes.",
    },
    starter: `${helpers}
func height(root *TreeNode) int {
	if root == nil {
		return 0
	}
	return 1 + max(height(root.Left), height(root.Right))
}

func isBalanced(root *TreeNode) bool {
	if root == nil {
		return true
	}
	diff := height(root.Left) - height(root.Right)
	return diff >= -1 && diff <= 1
}`,
    solution: `${helpers}
func height(root *TreeNode) int {
	if root == nil {
		return 0
	}
	return 1 + max(height(root.Left), height(root.Right))
}

func isBalanced(root *TreeNode) bool {
	if root == nil {
		return true
	}
	diff := height(root.Left) - height(root.Right)
	if diff < -1 || diff > 1 {
		return false
	}
	return isBalanced(root.Left) && isBalanced(root.Right)
}`,
    explanation: {
      id: "Kode awal hanya memeriksa akar. Dua sisi bisa sama tinggi padahal masing-masing berbentuk rantai. Syaratnya harus berlaku di setiap node, jadi periksa juga kedua subtree secara rekursif.",
      en: "The starting code only checks the root. Both sides can be equally tall while each is shaped like a chain. The condition must hold at every node, so check both subtrees recursively too.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isBalanced(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 3}})", expected: "true" },
        { call: "isBalanced(&TreeNode{Value: 1, Left: &TreeNode{Value: 2, Left: &TreeNode{Value: 3}}})", expected: "false" },
        { call: "isBalanced(nil)", expected: "true", hidden: true },
        { call: "isBalanced(&TreeNode{Value: 1, Left: &TreeNode{Value: 2, Left: &TreeNode{Value: 4}}, Right: &TreeNode{Value: 3}})", expected: "true", hidden: true },
        {
          call: "isBalanced(&TreeNode{Value: 1, Left: &TreeNode{Value: 2, Left: &TreeNode{Value: 3, Left: &TreeNode{Value: 4}}}, Right: &TreeNode{Value: 5, Right: &TreeNode{Value: 6, Right: &TreeNode{Value: 7}}}})",
          expected: "false",
          hidden: true,
        },
      ],
    },
  },
];

export const binaryTree2: LevelContent = {
  lesson: {
    level: "binary-tree-2",
    sections: [
      {
        title: { id: "Bertanya ke anak", en: "Ask the children" },
        body: {
          id: "Bayangkan seorang kepala divisi ingin tahu jumlah orang di divisinya, termasuk dirinya. Ia tidak menghitung sendiri. Ia bertanya ke dua wakilnya, lalu menambah dirinya.\n\nSebagian besar masalah tree diselesaikan begitu. Tentukan jawaban untuk tree kosong. Lalu anggap jawaban untuk subtree kiri dan kanan sudah benar, dan tulis cara menggabungkannya dengan node sekarang.",
          en: "Imagine a department head who wants to know how many people are in the department, the head included. The head does not count them all. The head asks two deputies and then adds one.\n\nMost tree problems are solved that way. Decide the answer for an empty tree. Then trust that the answers for the left and right subtrees are right, and write how to combine them with the current node.",
        },
      },
      {
        title: { id: "Ukuran dan tinggi", en: "Size and height" },
        body: {
          id: "Untuk ukuran, gabungannya `1 + kiri + kanan`. Untuk tinggi dalam jumlah node, gabungannya `1 + max(kiri, kanan)`. Tree kosong bernilai 0 untuk keduanya.\n\nDi program ini root punya satu anak kiri yang juga punya satu anak, ditambah satu anak kanan. Program mencetak `4` lalu `3`.\n\nTrace `size` dari bawah. Leaf di ujung kiri bernilai 1. Anak kiri root mendapat 1 dari anaknya dan 0 dari sisi kosong, jadi bernilai 2. Anak kanan root adalah leaf, jadi bernilai 1. Root menjumlahkan 1, 2, dan 1 sehingga hasilnya 4.\n\nTinggi memakai pola yang sama, tetapi hanya mengambil sisi terbesar. Root mendapat 2 dari kiri dan 1 dari kanan, lalu memberi 3.",
          en: "For size, the combination is `1 + left + right`. For height counted in nodes, it is `1 + max(left, right)`. An empty tree is worth 0 for both.\n\nIn this program the root has a left child, which has one child, plus a right child. The program prints `4` and then `3`.\n\nTrace `size` from the bottom. The leaf at the far left is worth 1. The left child of the root gets 1 from its child and 0 from the empty side, so it is worth 2. The right child of the root is a leaf, so it is worth 1. The root adds 1, 2 and 1, which gives 4.\n\nHeight uses the same pattern but only takes the larger side. The root gets 2 from the left and 1 from the right, and returns 3.",
        },
        code: `package main

import "fmt"

${helpers}
func size(t *TreeNode) int {
	if t == nil {
		return 0
	}
	return 1 + size(t.Left) + size(t.Right)
}

func height(t *TreeNode) int {
	if t == nil {
		return 0
	}
	return 1 + max(height(t.Left), height(t.Right))
}

func main() {
	left := &TreeNode{Value: 2, Left: &TreeNode{Value: 3}}
	root := &TreeNode{Value: 1, Left: left, Right: &TreeNode{Value: 4}}
	fmt.Println(size(root))
	fmt.Println(height(root))
}`,
      },
      {
        title: { id: "Jebakan satu anak", en: "The one-child trap" },
        body: {
          id: "Hati-hati saat pertanyaannya tentang leaf, misalnya kedalaman leaf terdekat. Node dengan satu anak bukan leaf. Sisi yang `nil` tidak boleh dianggap sebagai jalur.\n\nDi program ini root hanya punya anak kiri. Rumus `1 + min(kiri, kanan)` memberi `1`, seolah root adalah leaf. Fungsi yang benar meneruskan ke anak yang ada dan memberi `2`.",
          en: "Be careful when the question is about leaves, such as the depth of the nearest leaf. A node with one child is not a leaf. The `nil` side must not count as a path.\n\nIn this program the root only has a left child. The formula `1 + min(left, right)` gives `1`, as if the root were a leaf. The correct function continues into the existing child and gives `2`.",
        },
        code: `package main

import "fmt"

${helpers}
func nearest(t *TreeNode) int {
	if t == nil {
		return 0
	}
	if t.Left == nil {
		return 1 + nearest(t.Right)
	}
	if t.Right == nil {
		return 1 + nearest(t.Left)
	}
	return 1 + min(nearest(t.Left), nearest(t.Right))
}

func main() {
	fmt.Println(nearest(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}}))
}`,
      },
      {
        title: { id: "Membawa informasi ke bawah", en: "Carrying information down" },
        body: {
          id: "Kadang anak butuh tahu sesuatu dari leluhurnya, misalnya jumlah dari root sampai sini. Kirim lewat parameter. Informasi turun lewat argumen, dan hasil naik lewat return.\n\nUntuk membandingkan dua tree atau dua sisi, tulis fungsi dengan dua node sebagai parameter. Periksa dulu kasus salah satu `nil`.\n\nSetiap node dikunjungi sekali, jadi waktunya O(n). Hati-hati memanggil `height` di setiap node: itu mengulang pekerjaan dan bisa menjadi O(n²).",
          en: "Sometimes a child needs to know something from its ancestors, such as the sum from the root to here. Send it as a parameter. Information goes down as arguments, and results come up as return values.\n\nTo compare two trees or two sides, write a function that takes two nodes. First handle the case where one is `nil`.\n\nEvery node is visited once, so the time is O(n). Be careful about calling `height` at every node: it repeats work and can become O(n²).",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tiga pertanyaan: apa jawaban untuk `nil`, apa yang diminta dari anak, dan bagaimana menggabungkannya. Uji tree kosong, satu node, dan tree yang berbentuk rantai.\n\nContoh cara berpikir untuk menjumlahkan semua value: tree kosong bernilai 0. Jawaban kiri dan kanan dianggap sudah benar. Gabungannya adalah value node sekarang ditambah kedua jawaban itu. Kamu tidak perlu membayangkan seluruh pemanggilan sekaligus.\n\nKesalahan yang sering terjadi adalah lupa memakai hasil yang dikembalikan anak. Memanggil fungsi untuk subtree tanpa menyimpan atau menggabungkan hasilnya tidak mengubah jawaban apa pun. Kesalahan lain adalah membaca field seperti `Value` dari node yang `nil` karena base case diletakkan terlalu bawah. Program lalu berhenti dengan panic karena nil pointer dereference.",
          en: "Three questions: what is the answer for `nil`, what do you ask the children, and how do you combine it. Test the empty tree, a single node and a tree shaped like a chain.\n\nAn example of this way of thinking for adding all values: an empty tree is 0. Trust that the left and right answers are correct. The combination is the value of the current node plus those two answers. You do not need to picture every call at once.\n\nA common mistake is not using the result that a child returns. Calling the function on a subtree without storing or combining the result changes nothing in the answer. Another mistake is reading a field such as `Value` of a `nil` node because the base case comes too late. The program then panics with a nil pointer dereference.",
        },
      },
    ],
  },
  questions,
};

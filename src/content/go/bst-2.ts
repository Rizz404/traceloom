import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bst-2" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

const helpers = `type TreeNode struct {
	Value       int
	Left, Right *TreeNode
}
`;

const preorder = `
func preorder(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}
	result := []int{root.Value}
	result = append(result, preorder(root.Left)...)
	return append(result, preorder(root.Right)...)
}
`;

const questions: Question[] = [
  {
    ...base,
    id: "go-bst-2-hidden-violation",
    prompt: {
      id: "Dalam BST, semua value di subtree kiri lebih kecil dari node, dan semua value di subtree kanan lebih besar. &TreeNode{...} membuat node, dan field Left atau Right yang tidak diisi bernilai nil. Apakah tree ini BST yang valid, dan mengapa?",
      en: "In a BST, every value in the left subtree is smaller than the node, and every value in the right subtree is larger. &TreeNode{...} creates a node, and a Left or Right field that is not set is nil. Is this tree a valid BST, and why?",
    },
    code: `package main

${helpers}
var root = &TreeNode{Value: 40,
	Left:  &TreeNode{Value: 20, Right: &TreeNode{Value: 45}},
	Right: &TreeNode{Value: 60},
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Jawaban", en: "Answer" },
        options: [
          { id: "Valid, karena setiap anak cocok dengan induk langsungnya", en: "Valid, because every child fits its direct parent" },
          { id: "Tidak valid, karena 45 berada di subtree kiri dari 40", en: "Invalid, because 45 is in the left subtree of 40" },
          { id: "Tidak valid, karena 20 hanya punya satu anak", en: "Invalid, because 20 has only one child" },
          { id: "Tidak valid, karena 60 tidak punya anak", en: "Invalid, because 60 has no children" },
        ],
      },
    ],
    explanation: {
      id: "45 memang lebih besar dari induknya, 20, tetapi ia juga berada di kiri 40 dan harus lebih kecil dari 40. Aturan BST berlaku untuk seluruh subtree, bukan hanya anak langsung.",
      en: "45 is larger than its parent 20, but it is also on the left of 40 and must be smaller than 40. The BST rule covers whole subtrees, not only direct children.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "go-bst-2-remove-min",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "removeMin berjalan terus ke kiri sampai node 4, yang tidak punya anak kiri. Node itu diganti anak kanannya, 6, sehingga 6 tidak ikut hilang. Inorder sisanya 6, 8, 12.",
      en: "removeMin keeps going left until node 4, which has no left child. That node is replaced by its right child, 6, so 6 is not lost. The inorder of what remains is 6, 8, 12.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

${helpers}
func removeMin(node *TreeNode) *TreeNode {
	if node.Left == nil {
		return node.Right
	}
	node.Left = removeMin(node.Left)
	return node
}

func show(node *TreeNode) {
	if node == nil {
		return
	}
	show(node.Left)
	fmt.Println(node.Value)
	show(node.Right)
}

func main() {
	left := &TreeNode{Value: 4, Right: &TreeNode{Value: 6}}
	root := &TreeNode{Value: 8, Left: left, Right: &TreeNode{Value: 12}}
	root = removeMin(root)
	show(root)
}`,
    },
  },
  {
    ...base,
    id: "go-bst-2-validate",
    prompt: {
      id: "Lengkapi isValid(root) agar mengembalikan true jika tree adalah BST: semua value di subtree kiri lebih kecil dari node, dan semua value di subtree kanan lebih besar, di setiap node. Value yang sama tidak diperbolehkan. Tree kosong valid. Tree berisi paling banyak 100 node, dan value bisa berupa int apa pun.",
      en: "Complete isValid(root) so it returns true when the tree is a BST: at every node, all values in the left subtree are smaller and all values in the right subtree are larger. Equal values are not allowed. An empty tree is valid. The tree has at most 100 nodes, and a value can be any int.",
    },
    starter: `${helpers}
func isValid(root *TreeNode) bool {
	return false
}`,
    solution: `${helpers}
func within(node *TreeNode, low, high *int) bool {
	if node == nil {
		return true
	}
	if (low != nil && node.Value <= *low) || (high != nil && node.Value >= *high) {
		return false
	}
	return within(node.Left, low, &node.Value) && within(node.Right, &node.Value, high)
}

func isValid(root *TreeNode) bool {
	return within(root, nil, nil)
}`,
    explanation: {
      id: "Setiap node harus berada dalam batas yang diwariskan dari semua leluhurnya. Turun ke kiri memperketat batas atas, turun ke kanan memperketat batas bawah. Batasnya berupa pointer *int, dan nil berarti belum ada batas, sehingga math.MinInt dan math.MaxInt tetap boleh menjadi value. Memeriksa anak langsung saja melewatkan pelanggaran yang lebih dalam.",
      en: "Every node has to stay inside the bounds inherited from all its ancestors. Going left tightens the upper bound, going right tightens the lower bound. The bounds are *int pointers and nil means no bound yet, so math.MinInt and math.MaxInt can still be values. Checking direct children only misses deeper violations.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isValid(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 8}})", expected: "true" },
        { call: "isValid(&TreeNode{Value: 5, Left: &TreeNode{Value: 6}})", expected: "false" },
        { call: "isValid(nil)", expected: "true", hidden: true },
        { call: "isValid(&TreeNode{Value: 5, Left: &TreeNode{Value: 5}})", expected: "false", hidden: true },
        { call: "isValid(&TreeNode{Value: 8, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 12, Left: &TreeNode{Value: 7}}})", expected: "false", hidden: true },
        { call: "isValid(&TreeNode{Value: math.MaxInt, Left: &TreeNode{Value: math.MinInt}})", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bst-2-successor-trace",
    prompt: {
      id: "Program ini menghapus akar yang punya dua anak dengan memakai successor (value terkecil di subtree kanan). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program deletes a root with two children by using the successor (the smallest value in the right subtree). Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Dari anak kanan 60, loop berjalan ke kiri: 50, lalu 45. 45 tidak punya anak kiri, jadi ia successor. Value-nya disalin ke akar, dan anak kanannya, 47, menggantikan tempatnya di bawah 50.",
      en: "From the right child 60 the loop goes left: 50, then 45. 45 has no left child, so it is the successor. Its value is copied to the root, and its right child, 47, takes its place under 50.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

${helpers}
func main() {
	mid := &TreeNode{Value: 50, Left: &TreeNode{Value: 45, Right: &TreeNode{Value: 47}}}
	root := &TreeNode{Value: 40, Left: &TreeNode{Value: 30}, Right: &TreeNode{Value: 60, Left: mid}}
	parent := root
	current := root.Right
	above := parent.Value
	below := current.Value
	for current.Left != nil {
		parent = current
		current = current.Left
		above = parent.Value
		below = current.Value
	}
	root.Value = current.Value
	parent.Left = current.Right
	fmt.Println(above, below)
	fmt.Println(root.Value, parent.Value, parent.Left.Value)
}`,
      checkpoints: [
        { line: 21, visit: 1, variables: ["above", "below"] },
        { line: 21, visit: 2, variables: ["above", "below"] },
      ],
    },
  },
  {
    ...base,
    id: "go-bst-2-delete-root",
    prompt: {
      id: "Angka 50, 25, 80, 65, 90, 70 dimasukkan berurutan ke BST kosong. Lalu 50 dihapus dengan cara ini: node diisi value successor (value terkecil di subtree kanan), kemudian node successor dihapus. Apa urutan preorder setelahnya?",
      en: "The numbers 50, 25, 80, 65, 90, 70 are inserted in order into an empty BST. Then 50 is deleted this way: the node takes the value of its successor (the smallest value in the right subtree), and the successor node is removed. What is the preorder afterwards?",
    },
    choices: [
      {
        prompt: { id: "Preorder", en: "Preorder" },
        options: [
          { id: "25, 80, 65, 70, 90", en: "25, 80, 65, 70, 90" },
          { id: "65, 25, 80, 90", en: "65, 25, 80, 90" },
          { id: "65, 25, 80, 70, 90", en: "65, 25, 80, 70, 90" },
          { id: "65, 25, 70, 80, 90", en: "65, 25, 70, 80, 90" },
        ],
      },
    ],
    explanation: {
      id: "Successor dari 50 adalah 65. Node 65 punya anak kanan 70, yang naik menggantikannya sebagai anak kiri 80. Melupakan anak itu membuat 70 hilang.",
      en: "The successor of 50 is 65. Node 65 has a right child 70, which moves up to replace it as the left child of 80. Forgetting that child loses 70.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "go-bst-2-delete",
    prompt: {
      id: "Lengkapi remove(root, value) pada BST tanpa value ganda dengan paling banyak 100 node, lalu kembalikan akarnya. Leaf dilepas. Node dengan satu anak diganti anaknya. Node dengan dua anak diisi value successor (terkecil di subtree kanan), lalu successor dihapus. Jika value tidak ada, tree tidak berubah. Helper preorder sudah ada di starter, hanya untuk test.",
      en: "Complete remove(root, value) for a BST without duplicates with at most 100 nodes and return its root. A leaf is dropped. A node with one child is replaced by that child. A node with two children takes the value of its successor (the smallest in the right subtree), and the successor is then removed. If value is not there, the tree stays the same. The helper preorder is already in the starter, only for the tests.",
    },
    starter: `${helpers}
${preorder}
func remove(root *TreeNode, value int) *TreeNode {
	return root
}`,
    solution: `${helpers}
${preorder}
func remove(root *TreeNode, value int) *TreeNode {
	if root == nil {
		return nil
	}
	if value < root.Value {
		root.Left = remove(root.Left, value)
	} else if value > root.Value {
		root.Right = remove(root.Right, value)
	} else {
		if root.Left == nil {
			return root.Right
		}
		if root.Right == nil {
			return root.Left
		}
		successor := root.Right
		for successor.Left != nil {
			successor = successor.Left
		}
		root.Value = successor.Value
		root.Right = remove(root.Right, successor.Value)
	}
	return root
}`,
    explanation: {
      id: "Cari node dengan perbandingan, lalu tangani tiga kasus. Mengembalikan anak yang ada sekaligus menangani leaf dan node dengan satu anak. Untuk dua anak, salin successor lalu hapus successor dari subtree kanan.",
      en: "Find the node by comparing, then handle the three cases. Returning the existing child covers both a leaf and a node with one child. For two children, copy the successor and then remove it from the right subtree.",
    },
    task: {
      type: "code",
      tests: [
        { call: "preorder(remove(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 8}}, 3))", expected: "[]int{5, 8}" },
        { call: "preorder(remove(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 8, Left: &TreeNode{Value: 6}}}, 8))", expected: "[]int{5, 3, 6}" },
        { call: "preorder(remove(nil, 1))", expected: "[]int{}", hidden: true },
        { call: "preorder(remove(&TreeNode{Value: 4}, 4))", expected: "[]int{}", hidden: true },
        { call: "preorder(remove(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}}, 9))", expected: "[]int{5, 3}", hidden: true },
        {
          call: "preorder(remove(&TreeNode{Value: 60, Left: &TreeNode{Value: 15}, Right: &TreeNode{Value: 90, Left: &TreeNode{Value: 70, Right: &TreeNode{Value: 75}}, Right: &TreeNode{Value: 95}}}, 60))",
          expected: "[]int{70, 15, 90, 75, 95}",
          hidden: true,
        },
        {
          call: "preorder(remove(&TreeNode{Value: 5, Left: &TreeNode{Value: 3, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 4}}, Right: &TreeNode{Value: 8}}, 3))",
          expected: "[]int{5, 4, 2, 8}",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "go-bst-2-unlink",
    prompt: predict,
    ...varying(
      [48, 12, 93],
      (int) => [int(40, 59), int(10, 39), int(60, 99)],
      ([r, low, high]) => ({
        explanation: {
          id: `Baris target = nil hanya mengubah variabel target, bukan field di tree, jadi ${low} masih terpasang. Baris root.Right = target memberi nil ke field milik root, sehingga ${high} lepas. Menghapus node berarti mengubah sambungan di induknya.`,
          en: `The line target = nil only changes the variable target, not a field in the tree, so ${low} is still attached. The line root.Right = target gives nil to a field of the root, so ${high} comes off. Removing a node means changing the link in its parent.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func show(t *TreeNode) {
	if t == nil {
		return
	}
	show(t.Left)
	fmt.Println(t.Value)
	show(t.Right)
}

func main() {
	root := &TreeNode{Value: ${r}, Left: &TreeNode{Value: ${low}}, Right: &TreeNode{Value: ${high}}}
	target := root.Left
	target = nil
	root.Right = target
	show(root)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-2-open-slot",
    prompt: { id: "&TreeNode{...} membuat node, dan field Left atau Right yang tidak diisi bernilai nil. Tree ini BST. Satu node baru akan dipasang, dan tree harus tetap BST.", en: "&TreeNode{...} creates a node, and a Left or Right field that is not set is nil. This tree is a BST. One new node is going to be attached, and the tree must stay a BST." },
    code: `package main

${helpers}
var root = &TreeNode{Value: 45,
	Left:  &TreeNode{Value: 15, Right: &TreeNode{Value: 25}},
	Right: &TreeNode{Value: 65},
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Value yang boleh menjadi anak kanan dari 25", en: "A value allowed as the right child of 25" },
        options: [
          { id: "20", en: "20" },
          { id: "55", en: "55" },
          { id: "70", en: "70" },
          { id: "35", en: "35" },
        ],
      },
      {
        prompt: { id: "Semua value v yang boleh menjadi anak kiri dari 65", en: "All values v allowed as the left child of 65" },
        options: [
          { id: "v > 25", en: "v > 25" },
          { id: "v < 65", en: "v < 65" },
          { id: "15 < v < 65", en: "15 < v < 65" },
          { id: "45 < v < 65", en: "45 < v < 65" },
        ],
      },
    ],
    explanation: { id: "Anak kanan 25 berada di kiri 45 dan di kanan 25, jadi harus di antara 25 dan 45: 35. Anak kiri 65 berada di kanan 45 dan di kiri 65, jadi 45 < v < 65. Melupakan batas dari leluhur adalah kesalahannya.", en: "The right child of 25 is left of 45 and right of 25, so it must lie between 25 and 45: 35. The left child of 65 is right of 45 and left of 65, so 45 < v < 65. Forgetting the bound from an ancestor is the mistake." },
    task: { type: "choice", answers: [3, 3] },
  },
  {
    ...base,
    id: "go-bst-2-bounds-trace",
    prompt: { id: "Program ini memeriksa apakah tree adalah BST dengan membawa batas low dan high. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.", en: "This program checks whether a tree is a BST by carrying the bounds low and high. Fill in the variables right after the given line has run, for the call that runs it." },
    ...varying(
      [58, 25, 36, 71, 43],
      (int) => [int(50, 59), int(20, 29), int(30, 39), int(70, 79), int(40, 49)],
      ([r, a, b, c, d]) => ({
        explanation: {
          id: `Batas diwariskan ke bawah. Node ${b} harus ada di antara ${a} dan ${r}, dan itu benar. Node ${d} harus ada di antara ${r} dan ${c}. Ia lebih kecil dari induknya ${c}, tetapi tidak lebih besar dari ${r}, jadi ok bernilai false.`,
          en: `The bounds are passed down. Node ${b} must lie between ${a} and ${r}, and it does. Node ${d} must lie between ${r} and ${c}. It is smaller than its parent ${c}, but not larger than ${r}, so ok is false.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

${helpers}
func check(t *TreeNode, low, high int) bool {
	if t == nil {
		return true
	}
	ok := t.Value > low && t.Value < high
	return ok && check(t.Left, low, t.Value) && check(t.Right, t.Value, high)
}

func main() {
	a := &TreeNode{Value: ${a}, Right: &TreeNode{Value: ${b}}}
	c := &TreeNode{Value: ${c}, Left: &TreeNode{Value: ${d}}}
	fmt.Println(check(&TreeNode{Value: ${r}, Left: a, Right: c}, 0, 100))
}`,
          checkpoints: [
            { line: 14, visit: 3, variables: ["low", "high", "ok"] },
            { line: 14, visit: 4, variables: ["low", "high", "ok"] },
            { line: 14, visit: 5, variables: ["low", "high", "ok"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-2-predecessor",
    prompt: { id: "Penghapusan juga bisa memakai predecessor: value terbesar di subtree kiri. Program ini menghapus akar dengan cara itu. Tulis semua output program, satu baris per perintah cetak.", en: "Deletion can also use the predecessor: the largest value in the left subtree. This program deletes the root that way. Write everything the program prints, one line per print statement." },
    ...varying(
      [53, 23, 36, 29, 71],
      (int) => [int(50, 59), int(20, 25), int(30, 39), int(26, 29), int(70, 79)],
      ([r, a, b, c, d]) => ({
        explanation: {
          id: `Yang dipakai adalah value terbesar di subtree kiri: dari ${a} ke kanan sampai ${b}. Value itu disalin ke akar. Anak kiri milik node ${b}, yaitu ${c}, naik menjadi anak kanan ${a}. Preorder-nya ${b}, ${a}, ${c}, ${d}.`,
          en: `The value used is the largest in the left subtree: from ${a} go right to ${b}. That value is copied to the root. The left child of node ${b}, which is ${c}, moves up to be the right child of ${a}. The preorder is ${b}, ${a}, ${c}, ${d}.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func show(t *TreeNode) {
	if t == nil {
		return
	}
	fmt.Println(t.Value)
	show(t.Left)
	show(t.Right)
}

func main() {
	a := &TreeNode{Value: ${a}, Right: &TreeNode{Value: ${b}, Left: &TreeNode{Value: ${c}}}}
	root := &TreeNode{Value: ${r}, Left: a, Right: &TreeNode{Value: ${d}}}
	parent := root
	current := root.Left
	for current.Right != nil {
		parent = current
		current = current.Right
	}
	root.Value = current.Value
	parent.Right = current.Left
	show(root)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-2-inorder-check",
    prompt: { id: "Program ini memeriksa tree lewat traversal inorder dan menghitung berapa kali urutannya tidak naik. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.", en: "This program checks a tree with an inorder traversal and counts how often the order does not rise. Fill in the variables right after the given line has run." },
    ...varying(
      [59, 35, 66, 74],
      (int) => [int(50, 59), int(30, 39), int(60, 69), int(70, 79)],
      ([r, a, b, c]) => ({
        explanation: {
          id: `Inorder pada BST yang valid selalu naik. Urutannya di sini ${a}, ${b}, ${r}, ${c}. Turunnya baru terlihat saat akar ${r} dibandingkan dengan ${b}, walaupun node yang salah tempat adalah ${b}. Karena itu bad menjadi 1.`,
          en: `The inorder of a valid BST always rises. Here it is ${a}, ${b}, ${r}, ${c}. The drop only shows when the root ${r} is compared with ${b}, although the misplaced node is ${b}. So bad becomes 1.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

${helpers}
var prev = -1
var bad = 0

func walk(t *TreeNode) {
	if t == nil {
		return
	}
	walk(t.Left)
	if t.Value <= prev {
		bad++
	}
	prev = t.Value
	walk(t.Right)
}

func main() {
	a := &TreeNode{Value: ${a}, Right: &TreeNode{Value: ${b}}}
	walk(&TreeNode{Value: ${r}, Left: a, Right: &TreeNode{Value: ${c}}})
	fmt.Println(bad)
}`,
          checkpoints: [
            { line: 21, visit: 2, variables: ["prev", "bad"] },
            { line: 21, visit: 3, variables: ["prev", "bad"] },
            { line: 21, visit: 4, variables: ["prev", "bad"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-2-delete-reinsert",
    prompt: { id: "Angka 90, 50, 95, 30, 70 dimasukkan berurutan ke BST kosong. Lalu 50 dihapus dengan memakai successor, yaitu value terkecil di subtree kanannya. Setelah itu 50 dimasukkan lagi. Di mana 50 sekarang?", en: "The numbers 90, 50, 95, 30, 70 are inserted in order into an empty BST. Then 50 is deleted using its successor, the smallest value in its right subtree. After that 50 is inserted again. Where is 50 now?" },
    choices: [
      {
        prompt: { id: "Posisi 50", en: "Position of 50" },
        options: [
          { id: "Anak kiri dari 90", en: "Left child of 90" },
          { id: "Anak kanan dari 30", en: "Right child of 30" },
          { id: "Anak kiri dari 70", en: "Left child of 70" },
          { id: "Anak kanan dari 70", en: "Right child of 70" },
        ],
      },
    ],
    explanation: { id: "Saat 50 dihapus, 70 naik menempati posisinya, dengan 30 sebagai anak kiri. 50 yang dimasukkan lagi lebih kecil dari 90 dan 70, tetapi lebih besar dari 30. Ia menjadi leaf baru, jadi menghapus lalu memasukkan lagi tidak mengembalikan bentuk semula.", en: "When 50 is deleted, 70 moves into its place, with 30 as its left child. The 50 inserted again is smaller than 90 and 70 but larger than 30. It becomes a new leaf, so deleting and inserting again does not restore the old shape." },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "go-bst-2-successor-above",
    prompt: { id: "Node target tidak punya subtree kanan. Dalam kasus itu successor-nya ada di atas: node terakhir tempat jalur dari akar belok ke kiri. Tulis semua output program, satu baris per perintah cetak.", en: "The target node has no right subtree. In that case its successor is higher up: the last node where the path from the root turns left. Write everything the program prints, one line per print statement." },
    ...varying(
      [50, 25, 42, 33, 36],
      (int) => [int(50, 59), int(20, 29), int(40, 45), int(30, 35), int(36, 39)],
      ([r, a, b, c, d]) => ({
        explanation: {
          id: `next hanya berubah saat belok kiri, karena node itu lebih besar dari target. Di ${r} belok kiri, lalu di ${b} belok kiri lagi, yang lebih dekat. Belok kanan di ${a} dan ${c} tidak mengubahnya. Successor dari ${d} adalah ${b}, bukan induknya ${c}.`,
          en: `next changes only on a left turn, because that node is larger than the target. The walk turns left at ${r}, then left again at ${b}, which is closer. The right turns at ${a} and ${c} do not change it. The successor of ${d} is ${b}, not its parent ${c}.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func main() {
	c := &TreeNode{Value: ${c}, Right: &TreeNode{Value: ${d}}}
	a := &TreeNode{Value: ${a}, Right: &TreeNode{Value: ${b}, Left: c}}
	node := &TreeNode{Value: ${r}, Left: a}
	target := ${d}
	next := -1
	for node.Value != target {
		here := node.Value
		if target < here {
			next = here
			node = node.Left
		} else {
			node = node.Right
		}
		fmt.Println(here, next)
	}
	fmt.Println(next)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-2-next-larger",
    prompt: { id: "Lengkapi nextLarger(root, value) agar mengembalikan value terkecil di BST yang lebih besar dari value. value belum tentu ada di tree. Semua value di tree ≥ 0. Jika tidak ada yang lebih besar, atau tree kosong, kembalikan -1. Tree berisi paling banyak 100 node.", en: "Complete nextLarger(root, value) so it returns the smallest value in the BST that is larger than value. value may not be in the tree. All values in the tree are ≥ 0. If none is larger, or the tree is empty, return -1. The tree has at most 100 nodes." },
    starter: `${helpers}
func nextLarger(root *TreeNode, value int) int {
	return -1
}`,
    solution: `${helpers}
func nextLarger(root *TreeNode, value int) int {
	best := -1
	node := root
	for node != nil {
		if node.Value > value {
			best = node.Value
			node = node.Left
		} else {
			node = node.Right
		}
	}
	return best
}`,
    explanation: { id: "Ikuti jalur pencarian dari akar. Jika value node lebih besar, simpan sebagai calon lalu ke kiri untuk mencari yang lebih kecil. Jika tidak, ke kanan. Cara ini juga benar saat value tidak ada di tree atau node-nya tidak punya subtree kanan.", en: "Follow the search path from the root. If the node value is larger, keep it as a candidate and go left to find a smaller one. Otherwise go right. This also works when value is not in the tree or its node has no right subtree." },
    task: {
      type: "code",
      tests: [
        { call: "nextLarger(&TreeNode{Value: 20, Left: &TreeNode{Value: 10}, Right: &TreeNode{Value: 30}}, 10)", expected: "20" },
        { call: "nextLarger(&TreeNode{Value: 50, Left: &TreeNode{Value: 30, Left: &TreeNode{Value: 20}, Right: &TreeNode{Value: 40}}, Right: &TreeNode{Value: 70, Left: &TreeNode{Value: 60}}}, 40)", expected: "50" },
        { call: "nextLarger(nil, 5)", expected: "-1", hidden: true },
        { call: "nextLarger(&TreeNode{Value: 20, Left: &TreeNode{Value: 10}, Right: &TreeNode{Value: 30}}, 30)", expected: "-1", hidden: true },
        { call: "nextLarger(&TreeNode{Value: 50, Left: &TreeNode{Value: 30, Left: &TreeNode{Value: 20}, Right: &TreeNode{Value: 40}}, Right: &TreeNode{Value: 70, Left: &TreeNode{Value: 60}}}, 55)", expected: "60", hidden: true },
        { call: "nextLarger(&TreeNode{Value: 50, Left: &TreeNode{Value: 30, Left: &TreeNode{Value: 20}, Right: &TreeNode{Value: 40}}, Right: &TreeNode{Value: 70, Left: &TreeNode{Value: 60}}}, 0)", expected: "20", hidden: true },
        { call: "nextLarger(&TreeNode{Value: 8, Left: &TreeNode{Value: 3, Right: &TreeNode{Value: 6, Left: &TreeNode{Value: 4}}}}, 6)", expected: "8", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bst-2-fix-trim",
    prompt: { id: "trim(root, low, high) seharusnya membuang semua node dengan value di luar low sampai high (batasnya ikut disimpan), lalu mengembalikan akar BST hasilnya. Sebagian node yang harus disimpan ikut hilang. Cari dan perbaiki bugnya. Jika tidak ada yang tersisa, hasilnya tree kosong. Tree berisi paling banyak 100 node. preorder hanya untuk memeriksa bentuk tree.", en: "trim(root, low, high) should remove every node whose value is outside low to high (the limits are kept), and return the root of the resulting BST. Some nodes that should stay are lost. Find and fix the bug. If nothing is left, the result is an empty tree. The tree has at most 100 nodes. preorder is only used to check the shape." },
    starter: `${helpers}
${preorder}
func trim(root *TreeNode, low, high int) *TreeNode {
	if root == nil {
		return nil
	}
	if root.Value < low || root.Value > high {
		return nil
	}
	root.Left = trim(root.Left, low, high)
	root.Right = trim(root.Right, low, high)
	return root
}`,
    solution: `${helpers}
${preorder}
func trim(root *TreeNode, low, high int) *TreeNode {
	if root == nil {
		return nil
	}
	if root.Value < low {
		return trim(root.Right, low, high)
	}
	if root.Value > high {
		return trim(root.Left, low, high)
	}
	root.Left = trim(root.Left, low, high)
	root.Right = trim(root.Right, low, high)
	return root
}`,
    explanation: { id: "Node di bawah low memang harus dibuang, tetapi subtree kanannya berisi value yang lebih besar dan sebagian bisa masuk rentang. Jadi kembalikan hasil trim dari subtree kanan. Sebaliknya untuk node di atas high.", en: "A node below low must go, but its right subtree holds larger values and some of them may be in range. So return the trimmed right subtree. The reverse holds for a node above high." },
    task: {
      type: "code",
      tests: [
        { call: "preorder(trim(&TreeNode{Value: 20, Left: &TreeNode{Value: 10}, Right: &TreeNode{Value: 30}}, 15, 35))", expected: "[]int{20, 30}" },
        { call: "preorder(trim(&TreeNode{Value: 10, Left: &TreeNode{Value: 4, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 8}}, Right: &TreeNode{Value: 15}}, 5, 20))", expected: "[]int{10, 8, 15}" },
        { call: "preorder(trim(nil, 1, 2))", expected: "[]int{}", hidden: true },
        { call: "preorder(trim(&TreeNode{Value: 20, Left: &TreeNode{Value: 10}, Right: &TreeNode{Value: 30}}, 40, 50))", expected: "[]int{}", hidden: true },
        { call: "preorder(trim(&TreeNode{Value: 50, Left: &TreeNode{Value: 30, Left: &TreeNode{Value: 20}, Right: &TreeNode{Value: 40}}, Right: &TreeNode{Value: 70, Left: &TreeNode{Value: 60}}}, 0, 100))", expected: "[]int{50, 30, 20, 40, 70, 60}", hidden: true },
        { call: "preorder(trim(&TreeNode{Value: 30, Left: &TreeNode{Value: 10}, Right: &TreeNode{Value: 50, Left: &TreeNode{Value: 40}, Right: &TreeNode{Value: 60}}}, 35, 45))", expected: "[]int{40}", hidden: true },
        { call: "preorder(trim(&TreeNode{Value: 50, Left: &TreeNode{Value: 30, Left: &TreeNode{Value: 20}, Right: &TreeNode{Value: 40}}, Right: &TreeNode{Value: 70, Left: &TreeNode{Value: 60}}}, 40, 60))", expected: "[]int{50, 40, 60}", hidden: true },
      ],
    },
  },
];

export const bst2: LevelContent = {
  lesson: {
    level: "bst-2",
    sections: [
      {
        title: { id: "Memeriksa dengan batas", en: "Checking with bounds" },
        body: {
          id: "Bayangkan setiap node menerima tiket yang berisi rentang angka yang boleh ia pakai. Root boleh berapa saja. Saat turun ke kiri, batas atas menjadi value induk. Saat turun ke kanan, batas bawah menjadi value induk.\n\nBatasnya disimpan sebagai `*int`, dan `nil` berarti sisi itu belum punya batas. Membandingkan node dengan anak langsungnya saja tidak cukup. Di program ini 7 cocok sebagai anak kanan 3, tetapi ia ada di kiri 6. Program mencetak `false`.",
          en: "Imagine every node gets a ticket with the range of numbers it may hold. The root may hold anything. Going left, the upper bound becomes the parent value. Going right, the lower bound becomes the parent value.\n\nThe bounds are kept as `*int`, and `nil` means that side has no bound yet. Comparing a node with its direct children only is not enough. In this program 7 fits as the right child of 3, but it is on the left of 6. The program prints `false`.",
        },
        code: `package main

import "fmt"

${helpers}
func valid(t *TreeNode, low, high *int) bool {
	if t == nil {
		return true
	}
	if (low != nil && t.Value <= *low) || (high != nil && t.Value >= *high) {
		return false
	}
	return valid(t.Left, low, &t.Value) && valid(t.Right, &t.Value, high)
}

func main() {
	left := &TreeNode{Value: 3, Right: &TreeNode{Value: 7}}
	root := &TreeNode{Value: 6, Left: left}
	fmt.Println(valid(root, nil, nil))
}`,
      },
      {
        title: { id: "Minimum dan successor", en: "Minimum and successor" },
        body: {
          id: "Value terkecil ada di ujung paling kiri. Terus pindah ke `Left` sampai tidak ada lagi.\n\nSuccessor adalah value berikutnya yang lebih besar. Jika node punya subtree kanan, successor-nya adalah minimum dari subtree itu: satu langkah ke kanan, lalu kiri terus. Node successor tidak pernah punya anak kiri.\n\nSuccessor berguna saat menghapus karena ia menjaga urutan. Ia lebih besar dari semua value di subtree kiri node yang dihapus. Ia juga lebih kecil dari semua value lain di subtree kanan. Jadi ia bisa menempati posisi itu tanpa melanggar aturan BST.\n\nContoh: node 20 punya anak kanan 30, dan 30 punya anak kiri 25. Successor dari 20 adalah 25, bukan 30. Jika 25 punya anak kanan, anak itu harus disambungkan ke 30 saat 25 dipindahkan.",
          en: "The smallest value is at the far left end. Keep moving to `Left` until there is none.\n\nThe successor is the next larger value. If a node has a right subtree, its successor is the minimum of that subtree: one step right, then left all the way. The successor node never has a left child.\n\nThe successor is useful for deletion because it keeps the order. It is larger than every value in the left subtree of the removed node. It is also smaller than every other value in the right subtree. So it can take that position without breaking the BST rule.\n\nFor example, node 20 has the right child 30, and 30 has the left child 25. The successor of 20 is 25, not 30. If 25 has a right child, that child must be attached to 30 when 25 moves.",
        },
      },
      {
        title: { id: "Menghapus: tiga kasus", en: "Deleting: three cases" },
        body: {
          id: "Pertama, leaf: lepas saja. Kedua, satu anak: anak itu naik menggantikan node. Ketiga, dua anak: salin value successor ke node, lalu hapus successor dari subtree kanan. Karena successor paling banyak punya anak kanan, penghapusan kedua itu mudah.\n\nProgram ini menghapus root 5 yang punya dua anak. Successor-nya 8, jadi root menjadi 8 dan node 8 lama diganti anaknya, 9. Outputnya `8 3 9`.",
          en: "First, a leaf: just drop it. Second, one child: the child moves up to replace the node. Third, two children: copy the successor value into the node, then delete the successor from the right subtree. The successor has at most a right child, so that second deletion is easy.\n\nThis program deletes root 5, which has two children. Its successor is 8, so the root becomes 8 and the old node 8 is replaced by its child 9. The output is `8 3 9`.",
        },
        code: `package main

import "fmt"

${helpers}
func main() {
	right := &TreeNode{Value: 8, Right: &TreeNode{Value: 9}}
	root := &TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: right}
	successor := root.Right
	for successor.Left != nil {
		successor = successor.Left
	}
	root.Value = successor.Value
	root.Right = successor.Right
	fmt.Println(root.Value, root.Left.Value, root.Right.Value)
}`,
      },
      {
        title: { id: "Catatan tentang kode", en: "About the code" },
        body: {
          id: "Program di atas sengaja singkat: successor-nya adalah anak kanan langsung. Versi umum mencari node secara rekursif dan menyambungkan hasilnya ke induk, sehingga kasus successor yang lebih dalam juga benar.\n\nMemeriksa validitas mengunjungi setiap node, jadi O(n). Menghapus mengikuti jalur ke bawah, jadi O(h).",
          en: "The program above is short on purpose: the successor is the direct right child. The general version finds the node recursively and assigns the result to the parent, so a deeper successor also works.\n\nValidation visits every node, so it is O(n). Deletion follows paths downward, so it is O(h).",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Validasi membawa batas. Penghapusan punya tiga kasus. Uji root, leaf, value yang tidak ada, dan successor yang punya anak kanan.\n\nSaat melakukan trace validasi, tulis rentang di samping setiap node sebelum memeriksanya. Misalnya root 10 boleh berisi nilai apa pun. Anak kirinya harus lebih kecil dari 10, dan anak kanan dari node itu mendapat batas bawah baru, tetapi batas atas 10 tetap berlaku.\n\nSaat melakukan trace penghapusan, tentukan dulu kasusnya dengan menghitung anak dari node target. Baru setelah itu ubah gambarnya. Terakhir, baca inorder hasilnya. Jika tidak lagi urut menaik, ada langkah yang salah.",
          en: "Validation carries bounds. Deletion has three cases. Test the root, a leaf, a missing value and a successor with a right child.\n\nWhen you trace validation, write the range next to each node before you check it. For example, root 10 may hold any value. Its left child must be smaller than 10, and the right child of that node gets a new lower bound, while the upper bound of 10 still holds.\n\nWhen you trace a deletion, first decide the case by counting the children of the target node. Only then change the drawing. Finally, read the result in inorder. If it is no longer ascending, one step is wrong.",
        },
      },
    ],
  },
  questions,
};

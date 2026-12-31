import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bst-1" };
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
    id: "go-bst-1-search-path",
    prompt: {
      id: "Program ini mencari 35 di sebuah BST (kiri lebih kecil, kanan lebih besar). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program searches for 35 in a BST (smaller to the left, larger to the right). Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "35 lebih besar dari 30 sehingga ke kanan, lebih kecil dari 45 sehingga ke kiri, dan ditemukan di node ketiga. Satu perbandingan membuang satu subtree penuh, jadi node 20 dan 50 tidak pernah dikunjungi.",
      en: "35 is larger than 30, so go right, smaller than 45, so go left, and it is found at the third node. One comparison drops a whole subtree, so nodes 20 and 50 are never visited.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

${helpers}
func main() {
	right := &TreeNode{Value: 45, Left: &TreeNode{Value: 35}, Right: &TreeNode{Value: 50}}
	node := &TreeNode{Value: 30, Left: &TreeNode{Value: 20}, Right: right}
	path := []int{}
	target := 35
	for node != nil {
		path = append(path, node.Value)
		if node.Value == target {
			break
		}
		if target < node.Value {
			node = node.Left
		} else {
			node = node.Right
		}
	}
	fmt.Println(path)
}`,
      checkpoints: [
        { line: 16, visit: 1, variables: ["path"] },
        { line: 16, visit: 2, variables: ["path"] },
        { line: 16, visit: 3, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "go-bst-1-insert-place",
    prompt: {
      id: "Angka 80, 60, 90, 70, 85, 65 dimasukkan satu per satu, dengan urutan itu, ke BST kosong (kiri lebih kecil, kanan lebih besar, tanpa penyeimbangan). Di mana node 65 berada?",
      en: "The numbers 80, 60, 90, 70, 85, 65 are inserted one by one, in that order, into an empty BST (smaller to the left, larger to the right, no balancing). Where does node 65 end up?",
    },
    choices: [
      {
        prompt: { id: "Posisi 65", en: "Position of 65" },
        options: [
          { id: "Anak kiri dari 60", en: "Left child of 60" },
          { id: "Anak kanan dari 60", en: "Right child of 60" },
          { id: "Anak kiri dari 70", en: "Left child of 70" },
          { id: "Anak kiri dari 85", en: "Left child of 85" },
        ],
      },
    ],
    explanation: {
      id: "65 lebih kecil dari 80, lebih besar dari 60, lalu lebih kecil dari 70. Anak kiri 70 masih kosong, jadi 65 ditaruh di sana. Node baru selalu menjadi leaf.",
      en: "65 is smaller than 80, larger than 60, and then smaller than 70. The left child of 70 is empty, so 65 goes there. A new node always becomes a leaf.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "go-bst-1-insert",
    prompt: {
      id: "Lengkapi insert(root, value) untuk BST: value yang lebih kecil ke kiri dan yang lebih besar ke kanan. Jika value sudah ada, tree tidak berubah. Tanpa penyeimbangan. Kembalikan akar tree hasilnya. Tree berisi paling banyak 100 node. Helper preorder sudah ada di starter, hanya untuk test.",
      en: "Complete insert(root, value) for a BST: smaller values go left and larger values go right. If value is already there, the tree stays the same. No balancing. Return the root of the resulting tree. The tree has at most 100 nodes. The helper preorder is already in the starter, only for the tests.",
    },
    starter: `${helpers}
${preorder}
func insert(root *TreeNode, value int) *TreeNode {
	return root
}`,
    solution: `${helpers}
${preorder}
func insert(root *TreeNode, value int) *TreeNode {
	if root == nil {
		return &TreeNode{Value: value}
	}
	if value < root.Value {
		root.Left = insert(root.Left, value)
	} else if value > root.Value {
		root.Right = insert(root.Right, value)
	}
	return root
}`,
    explanation: {
      id: "Turun mengikuti perbandingan sampai menemukan tempat kosong. Sambungkan hasil pemanggilan ke root.Left atau root.Right, kalau tidak node baru tidak menempel di tree. Mengubah parameter root saja tidak cukup, karena pemanggil tetap memegang pointer lamanya.",
      en: "Follow the comparisons down until you find an empty spot. Assign the result of the call to root.Left or root.Right, or the new node is never attached. Changing only the root parameter is not enough, because the caller still holds its old pointer.",
    },
    task: {
      type: "code",
      tests: [
        { call: "preorder(insert(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 8}}, 4))", expected: "[]int{5, 3, 4, 8}" },
        { call: "preorder(insert(&TreeNode{Value: 5}, 9))", expected: "[]int{5, 9}" },
        { call: "preorder(insert(nil, 2))", expected: "[]int{2}", hidden: true },
        { call: "preorder(insert(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}}, 3))", expected: "[]int{5, 3}", hidden: true },
        { call: "preorder(insert(&TreeNode{Value: 0, Left: &TreeNode{Value: -4}}, -9))", expected: "[]int{0, -4, -9}", hidden: true },
        {
          call: "preorder(insert(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 8, Left: &TreeNode{Value: 6}}}, 7))",
          expected: "[]int{5, 3, 8, 6, 7}",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "go-bst-1-two-orders",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Inorder pada BST selalu menghasilkan urutan menaik, apa pun urutan penyisipannya. Preorder mengikuti bentuk tree: akar 7, lalu seluruh subtree kiri, lalu subtree kanan.",
      en: "Inorder on a BST always gives ascending order, whatever the insertion order was. Preorder follows the shape: the root 7, then the whole left subtree, then the right subtree.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

${helpers}
func insert(node *TreeNode, v int) *TreeNode {
	if node == nil {
		return &TreeNode{Value: v}
	}
	if v < node.Value {
		node.Left = insert(node.Left, v)
	} else {
		node.Right = insert(node.Right, v)
	}
	return node
}

func inorder(n *TreeNode) string {
	if n == nil {
		return ""
	}
	return inorder(n.Left) + fmt.Sprint(n.Value) + " " + inorder(n.Right)
}

func preorder(n *TreeNode) string {
	if n == nil {
		return ""
	}
	return fmt.Sprint(n.Value) + " " + preorder(n.Left) + preorder(n.Right)
}

func main() {
	var root *TreeNode
	for _, v := range []int{7, 11, 3, 5, 13, 1} {
		root = insert(root, v)
	}
	fmt.Println(inorder(root))
	fmt.Println(preorder(root))
}`,
    },
  },
  {
    ...base,
    id: "go-bst-1-sorted-insert",
    prompt: {
      id: "work(n) memasukkan 0 sampai n - 1 secara berurutan ke BST tanpa penyeimbangan. Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) inserts 0 to n - 1 in order into a BST with no balancing. Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Data yang sudah urut membuat tree menjadi rantai ke kanan. Angka i harus melewati i node, jadi totalnya 0 + 1 + ... + (n - 1) = n(n - 1) / 2, yaitu 28 untuk n = 8. BST hanya cepat jika tree-nya tidak terlalu tinggi.",
      en: "Sorted input turns the tree into a chain to the right. Number i has to pass i nodes, so the total is 0 + 1 + ... + (n - 1) = n(n - 1) / 2, which is 28 for n = 8. A BST is fast only when it is not too tall.",
    },
    task: {
      type: "complexity",
      code: `${helpers}
func work(n int) {
	root := &TreeNode{Value: 0}
	for i := 1; i < n; i++ {
		current := root
		for current.Right != nil {
			fmt.Println("pass")
			current = current.Right
		}
		fmt.Println("attach")
		current.Right = &TreeNode{Value: i}
	}
}`,
      call: "work(n)",
      n: 8,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "go-bst-1-range-count",
    prompt: {
      id: "root adalah BST tanpa value ganda (kiri lebih kecil, kanan lebih besar) dengan paling banyak 100 node. Lengkapi countInRange(root, low, high) agar mengembalikan banyaknya value v dengan low <= v <= high. low tidak lebih besar dari high.",
      en: "root is a BST without duplicate values (smaller to the left, larger to the right) with at most 100 nodes. Complete countInRange(root, low, high) so it returns how many values v satisfy low <= v <= high. low is not greater than high.",
    },
    starter: `${helpers}
func countInRange(root *TreeNode, low int, high int) int {
	return 0
}`,
    solution: `${helpers}
func countInRange(root *TreeNode, low int, high int) int {
	if root == nil {
		return 0
	}
	if root.Value < low {
		return countInRange(root.Right, low, high)
	}
	if root.Value > high {
		return countInRange(root.Left, low, high)
	}
	return 1 + countInRange(root.Left, low, high) + countInRange(root.Right, low, high)
}`,
    explanation: {
      id: "Jika value node di bawah low, seluruh subtree kirinya juga di bawah low, jadi cukup cari di kanan. Sebaliknya untuk value di atas high. Jika node ada di dalam rentang, hitung 1 dan periksa kedua sisi.",
      en: "If the node value is below low, its whole left subtree is below low too, so only search right. The reverse holds above high. If the node is inside the range, count 1 and check both sides.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countInRange(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 8}}, 3, 5)", expected: "2" },
        { call: "countInRange(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 8}}, 6, 7)", expected: "0" },
        { call: "countInRange(nil, 1, 2)", expected: "0", hidden: true },
        { call: "countInRange(&TreeNode{Value: 4}, 4, 4)", expected: "1", hidden: true },
        { call: "countInRange(&TreeNode{Value: 0, Left: &TreeNode{Value: -5, Right: &TreeNode{Value: -2}}, Right: &TreeNode{Value: 5}}, -3, 0)", expected: "2", hidden: true },
        { call: "countInRange(&TreeNode{Value: 10, Left: &TreeNode{Value: 5, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 7}}, Right: &TreeNode{Value: 15}}, 6, 20)", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bst-1-min-max",
    prompt: predict,
    ...varying(
      [18, 21, 39, 51, 76, 88, 92],
      (int) => [int(10, 19), int(20, 29), int(30, 39), int(50, 59), int(70, 79), int(80, 89), int(90, 99)],
      ([low, a2, b, r, c, d2, high]) => ({
        explanation: {
          id: `Minimum ada di ujung jalur kiri: ${r}, ${b}, ${low}. Node ${low} masih punya anak kanan ${a2}, yang lebih besar darinya, jadi minimum tidak harus leaf. Begitu juga maksimum ${high}, yang punya anak kiri ${d2}.`,
          en: `The minimum is at the end of the left path: ${r}, ${b}, ${low}. Node ${low} still has a right child ${a2}, which is larger, so the minimum need not be a leaf. The same holds for the maximum ${high}, which has a left child ${d2}.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func main() {
	a := &TreeNode{Value: ${low}, Right: &TreeNode{Value: ${a2}}}
	d := &TreeNode{Value: ${high}, Left: &TreeNode{Value: ${d2}}}
	left := &TreeNode{Value: ${b}, Left: a}
	root := &TreeNode{Value: ${r}, Left: left, Right: &TreeNode{Value: ${c}, Right: d}}
	low := root
	for low.Left != nil {
		low = low.Left
	}
	high := root
	for high.Right != nil {
		high = high.Right
	}
	fmt.Println(low.Value)
	fmt.Println(high.Value)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-1-duplicates",
    prompt: predict,
    ...varying(
      [23, 17, 34, 41],
      (int) => [int(20, 29), int(10, 19), int(30, 39), int(40, 49)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Value yang sudah ada tidak masuk ke cabang < maupun >, jadi add tidak membuat node baru. Dari enam angka hanya ${a}, ${b}, ${c}, dan ${d} yang tersimpan, jadi jumlahnya ${a + b + c + d}. Menjumlahkan keenam angka adalah kesalahannya.`,
          en: `A value that is already there takes neither the < nor the > branch, so add creates no new node. Of the six numbers only ${a}, ${b}, ${c} and ${d} are stored, so the sum is ${a + b + c + d}. Adding up all six numbers is the mistake.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func add(t *TreeNode, v int) *TreeNode {
	if t == nil {
		return &TreeNode{Value: v}
	}
	if v < t.Value {
		t.Left = add(t.Left, v)
	} else if v > t.Value {
		t.Right = add(t.Right, v)
	}
	return t
}

func sum(t *TreeNode) int {
	if t == nil {
		return 0
	}
	return t.Value + sum(t.Left) + sum(t.Right)
}

func main() {
	var root *TreeNode
	for _, v := range []int{${a}, ${b}, ${c}, ${b}, ${a}, ${d}} {
		root = add(root, v)
	}
	fmt.Println(sum(root))
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-1-lost-insert",
    prompt: predict,
    ...varying(
      [48, 12, 67, 58, 85],
      (int) => [int(40, 49), int(10, 39), int(60, 69), int(50, 59), int(70, 99)],
      ([r, small, big, middle, bigger]) => ({
        explanation: {
          id: `Cabang kiri memanggil add tetapi tidak menyimpan hasilnya ke t.Left. ${small} hilang karena tempatnya di kiri ${r}. ${middle} juga hilang: ia ke kanan ${r}, lalu ke kiri ${big}. Yang tersambung hanya ${r}, ${big}, dan ${bigger}.`,
          en: `The left branch calls add but does not store the result in t.Left. ${small} is lost because its place is left of ${r}. ${middle} is lost too: it goes right of ${r} and then left of ${big}. Only ${r}, ${big} and ${bigger} are attached.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func add(t *TreeNode, v int) *TreeNode {
	if t == nil {
		return &TreeNode{Value: v}
	}
	if v < t.Value {
		add(t.Left, v)
	} else {
		t.Right = add(t.Right, v)
	}
	return t
}

func show(t *TreeNode) {
	if t == nil {
		return
	}
	show(t.Left)
	fmt.Println(t.Value)
	show(t.Right)
}

func main() {
	var root *TreeNode
	for _, v := range []int{${r}, ${small}, ${big}, ${middle}, ${bigger}} {
		root = add(root, v)
	}
	show(root)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-1-floor-trace",
    prompt: {
      id: "Program ini mencari value terbesar yang tidak melebihi target di sebuah BST. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program looks for the largest value that is not above target in a BST. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [41, 77, 50, 63, 55],
      (int) => [int(40, 49), int(70, 79), int(50, 54), int(60, 69), int(55, 59)],
      ([r, s, t, u, target]) => ({
        explanation: {
          id: `${r} tidak melebihi ${target}, jadi dicatat dan pindah ke kanan. ${s} terlalu besar, jadi ke kiri tanpa mencatat. ${t} dicatat, lalu ke kanan. ${u} terlalu besar lagi. Hasilnya ${t}, yaitu catatan terakhir, bukan node terakhir yang dikunjungi.`,
          en: `${r} is not above ${target}, so it is recorded and the walk goes right. ${s} is too large, so it goes left without recording. ${t} is recorded, then it goes right. ${u} is too large again. The result is ${t}, the last record, not the last node visited.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

${helpers}
func main() {
	t := &TreeNode{Value: ${t}, Right: &TreeNode{Value: ${u}}}
	node := &TreeNode{Value: ${r}, Right: &TreeNode{Value: ${s}, Left: t}}
	target := ${target}
	best := -1
	seen := 0
	for node != nil {
		seen = node.Value
		if node.Value <= target {
			best = node.Value
			node = node.Right
		} else {
			node = node.Left
		}
	}
	fmt.Println(seen, best)
}`,
          checkpoints: [
            { line: 17, visit: 2, variables: ["seen", "best"] },
            { line: 17, visit: 3, variables: ["seen", "best"] },
            { line: 17, visit: 4, variables: ["seen", "best"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-1-split-point",
    prompt: {
      id: "Program ini mencari node terbawah yang subtree-nya memuat p dan q sekaligus. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program looks for the lowest node whose subtree holds both p and q. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [54, 73, 64, 2, 1],
      (int) => [int(50, 59), int(70, 79), int(63, 66), int(1, 3), int(1, 3)],
      ([r, b, c, down, up]) => ({
        explanation: {
          id: `Di ${r}, p dan q sama-sama lebih besar, jadi ke kanan. Di ${b}, keduanya lebih kecil, jadi ke kiri. Di ${c}, ${c - down} ada di kiri dan ${c + up} di kanan, jadi jalur mereka berpisah dan loop berhenti. Tidak perlu turun sampai p atau q.`,
          en: `At ${r}, both p and q are larger, so go right. At ${b}, both are smaller, so go left. At ${c}, ${c - down} is on the left and ${c + up} is on the right, so their paths split and the loop stops. There is no need to walk down to p or q.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

${helpers}
func main() {
	c := &TreeNode{Value: ${c}, Left: &TreeNode{Value: ${c - down}}, Right: &TreeNode{Value: ${c + up}}}
	node := &TreeNode{Value: ${r}, Right: &TreeNode{Value: ${b}, Left: c}}
	p, q := ${c - down}, ${c + up}
	here := 0
	for node != nil {
		here = node.Value
		if p < here && q < here {
			node = node.Left
		} else if p > here && q > here {
			node = node.Right
		} else {
			break
		}
	}
	fmt.Println(here)
}`,
          checkpoints: [
            { line: 16, visit: 1, variables: ["here"] },
            { line: 16, visit: 2, variables: ["here"] },
            { line: 16, visit: 3, variables: ["here"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-bst-1-chain-order",
    prompt: {
      id: "Lima angka dimasukkan ke BST kosong tanpa penyeimbangan. Urutan mana yang menghasilkan rantai, yaitu tree yang setiap node-nya punya paling banyak satu anak?",
      en: "Five numbers are inserted into an empty BST with no balancing. Which order produces a chain, a tree where every node has at most one child?",
    },
    choices: [
      {
        prompt: { id: "Urutan penyisipan", en: "Insertion order" },
        options: [
          { id: "88, 11, 77, 22, 33", en: "88, 11, 77, 22, 33" },
          { id: "44, 22, 66, 11, 33", en: "44, 22, 66, 11, 33" },
          { id: "55, 44, 66, 33, 22", en: "55, 44, 66, 33, 22" },
          { id: "12, 34, 23, 56, 45", en: "12, 34, 23, 56, 45" },
        ],
      },
    ],
    explanation: {
      id: "88, 11, 77, 22, 33 selalu memilih angka terbesar atau terkecil dari yang tersisa, sehingga semua angka berikutnya ada di satu sisi. Rantainya berbelok kiri dan kanan. Jadi data tidak harus urut untuk membuat BST selambat linked list.",
      en: "88, 11, 77, 22, 33 always takes the largest or smallest of the numbers left, so all later numbers fall on one side. The chain turns left and right. So data does not have to be sorted to make a BST as slow as a linked list.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "go-bst-1-impossible-path",
    prompt: {
      id: "Saat mencari 65 di sebuah BST, value yang dilewati dicatat berurutan. Catatan mana yang tidak mungkin terjadi?",
      en: "While searching for 65 in a BST, the values passed are written down in order. Which record is impossible?",
    },
    choices: [
      {
        prompt: { id: "Catatan yang tidak mungkin", en: "The impossible record" },
        options: [
          { id: "70, 40, 80, 60, 65", en: "70, 40, 80, 60, 65" },
          { id: "30, 90, 50, 75, 65", en: "30, 90, 50, 75, 65" },
          { id: "99, 20, 80, 40, 65", en: "99, 20, 80, 40, 65" },
          { id: "10, 85, 60, 70, 65", en: "10, 85, 60, 70, 65" },
        ],
      },
    ],
    explanation: {
      id: "Di 70, target 65 lebih kecil, jadi pencarian masuk ke subtree kiri 70. Semua value di sana lebih kecil dari 70, sehingga 80 tidak mungkin muncul. Catatan lain selalu mempersempit rentang tanpa melanggarnya, walaupun angkanya melompat naik turun.",
      en: "At 70 the target 65 is smaller, so the search enters the left subtree of 70. Every value there is smaller than 70, so 80 cannot appear. The other records keep narrowing the range without breaking it, although their numbers jump up and down.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "go-bst-1-kth-smallest",
    prompt: {
      id: "Lengkapi kthSmallest(root, k) agar mengembalikan value terkecil ke-k di BST. k = 1 berarti minimum. k bilangan bulat ≥ 1, semua value ≥ 0, dan tree berisi paling banyak 100 node. Jika tree punya kurang dari k node, kembalikan -1.",
      en: "Complete kthSmallest(root, k) so it returns the k-th smallest value in the BST. k = 1 means the minimum. k is a whole number ≥ 1, all values are ≥ 0, and the tree has at most 100 nodes. Return -1 when the tree has fewer than k nodes.",
    },
    starter: `${helpers}
func kthSmallest(root *TreeNode, k int) int {
	return -1
}`,
    solution: `${helpers}
func kthSmallest(root *TreeNode, k int) int {
	values := []int{}
	var walk func(node *TreeNode)
	walk = func(node *TreeNode) {
		if node == nil {
			return
		}
		walk(node.Left)
		values = append(values, node.Value)
		walk(node.Right)
	}
	walk(root)
	if k <= len(values) {
		return values[k-1]
	}
	return -1
}`,
    explanation: {
      id: "Inorder mengunjungi BST dari value terkecil ke terbesar, jadi elemen di indeks k - 1 adalah jawabannya. Kamu juga boleh berhenti begitu sudah menghitung k node.",
      en: "Inorder visits a BST from the smallest value to the largest, so the element at index k - 1 is the answer. You may also stop as soon as k nodes are counted.",
    },
    task: {
      type: "code",
      tests: [
        { call: "kthSmallest(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 8}}, 1)", expected: "3" },
        { call: "kthSmallest(&TreeNode{Value: 5, Left: &TreeNode{Value: 3, Left: &TreeNode{Value: 1}, Right: &TreeNode{Value: 4}}, Right: &TreeNode{Value: 8}}, 3)", expected: "4" },
        { call: "kthSmallest(nil, 1)", expected: "-1", hidden: true },
        { call: "kthSmallest(&TreeNode{Value: 7}, 2)", expected: "-1", hidden: true },
        { call: "kthSmallest(&TreeNode{Value: 5, Left: &TreeNode{Value: 3}, Right: &TreeNode{Value: 8, Left: &TreeNode{Value: 6}}}, 4)", expected: "8", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-bst-1-closest",
    prompt: {
      id: "Lengkapi closest(root, target) agar mengembalikan value BST yang paling dekat dengan target. Jika dua value sama dekat, kembalikan yang lebih kecil. Semua value dan target ada di antara 0 dan 1000, dan tree berisi paling banyak 100 node. Tree kosong menghasilkan -1.",
      en: "Complete closest(root, target) so it returns the BST value nearest to target. If two values are equally near, return the smaller one. All values and target are between 0 and 1000, and the tree has at most 100 nodes. An empty tree gives -1.",
    },
    starter: `${helpers}
func closest(root *TreeNode, target int) int {
	return -1
}`,
    solution: `${helpers}
func closest(root *TreeNode, target int) int {
	best := -1
	node := root
	for node != nil {
		gap := max(node.Value-target, target-node.Value)
		bestGap := max(best-target, target-best)
		if best == -1 || gap < bestGap || (gap == bestGap && node.Value < best) {
			best = node.Value
		}
		if target < node.Value {
			node = node.Left
		} else {
			node = node.Right
		}
	}
	return best
}`,
    explanation: {
      id: "Ikuti jalur pencarian target dan simpan value terdekat sejauh ini. Value terdekat pasti ada di jalur itu. Node terakhir belum tentu yang terdekat, jadi setiap node di jalur harus dibandingkan.",
      en: "Follow the search path for target and keep the nearest value so far. The nearest value is always on that path. The last node is not always the nearest, so compare every node on the path.",
    },
    task: {
      type: "code",
      tests: [
        { call: "closest(&TreeNode{Value: 10, Left: &TreeNode{Value: 5}, Right: &TreeNode{Value: 15}}, 14)", expected: "15" },
        { call: "closest(&TreeNode{Value: 10, Left: &TreeNode{Value: 5}, Right: &TreeNode{Value: 20, Left: &TreeNode{Value: 14}}}, 11)", expected: "10" },
        { call: "closest(nil, 3)", expected: "-1", hidden: true },
        { call: "closest(&TreeNode{Value: 10, Left: &TreeNode{Value: 6}, Right: &TreeNode{Value: 14}}, 8)", expected: "6", hidden: true },
        { call: "closest(&TreeNode{Value: 10, Left: &TreeNode{Value: 6}, Right: &TreeNode{Value: 14}}, 12)", expected: "10", hidden: true },
        { call: "closest(&TreeNode{Value: 8, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 30, Left: &TreeNode{Value: 20}}}, 9)", expected: "8", hidden: true },
      ],
    },
  },
];

export const bst1: LevelContent = {
  lesson: {
    level: "bst-1",
    sections: [
      {
        title: { id: "Tree yang tertata", en: "An ordered tree" },
        body: {
          id: "Bayangkan permainan tebak angka. Setiap tebakan dijawab lebih kecil atau lebih besar, sehingga banyak kemungkinan langsung gugur.\n\nBinary search tree atau BST menata node seperti itu. Untuk setiap node, semua value di subtree kiri lebih kecil, dan semua value di subtree kanan lebih besar. Di pelajaran ini tidak ada value ganda.\n\nAturannya berlaku untuk seluruh subtree, bukan hanya anak langsung.",
          en: "Picture a number guessing game. Every guess is answered with smaller or larger, so many possibilities drop out at once.\n\nA binary search tree, or BST, arranges nodes that way. For every node, all values in the left subtree are smaller, and all values in the right subtree are larger. In this lesson there are no duplicate values.\n\nThe rule covers whole subtrees, not only direct children.",
        },
      },
      {
        title: { id: "Mencari", en: "Searching" },
        body: {
          id: "Mulai dari root. Jika target sama, selesai. Jika lebih kecil, pindah ke kiri. Jika lebih besar, pindah ke kanan. Jika sampai `nil`, target tidak ada.\n\nTrace program di bawah untuk mencari 7. Di root 5, 7 lebih besar, jadi ke kanan. Di 8, 7 lebih kecil, jadi ke kiri. Di 7 ditemukan. Outputnya `5`, `8`, `7`, lalu `true`.\n\nBandingkan dengan tree biasa. Di tree biasa, value yang dicari bisa berada di mana saja, jadi kamu mungkin harus mengunjungi semua node. Di BST, satu perbandingan sudah memberi tahu sisi mana yang mungkin berisi target. Sisi lainnya tidak perlu dibuka sama sekali.\n\nKarena hanya satu arah yang dipilih, pencarian bisa ditulis dengan loop biasa tanpa recursion. Variabel `node` cukup dipindahkan ke bawah, mirip penelusuran linked list. Memori tambahannya O(1).",
          en: "Start at the root. If the target matches, you are done. If it is smaller, go left. If it is larger, go right. If you reach `nil`, the target is not there.\n\nTrace the program below while it searches for 7. At root 5, 7 is larger, so go right. At 8, 7 is smaller, so go left. At 7 it is found. The output is `5`, `8`, `7` and then `true`.\n\nCompare this with a plain tree. In a plain tree the value you want can be anywhere, so you may have to visit every node. In a BST, one comparison already tells which side can hold the target. You never open the other side.\n\nBecause only one direction is chosen, the search can be written with a normal loop and no recursion. The variable `node` just moves down, much like walking a linked list. The extra memory is O(1).",
        },
        code: `package main

import "fmt"

${helpers}
func main() {
	right := &TreeNode{Value: 8, Left: &TreeNode{Value: 7}}
	node := &TreeNode{Value: 5, Right: right}
	for node != nil && node.Value != 7 {
		fmt.Println(node.Value)
		if 7 < node.Value {
			node = node.Left
		} else {
			node = node.Right
		}
	}
	fmt.Println(node.Value)
	fmt.Println(node != nil)
}`,
      },
      {
        title: { id: "Menyisipkan", en: "Inserting" },
        body: {
          id: "Penyisipan memakai jalan yang sama dengan pencarian. Saat sampai di tempat kosong, pasang node baru di sana. Node baru selalu menjadi leaf, dan node lama tidak dipindahkan.\n\nVersi rekursif mengembalikan akar subtree, lalu pemanggil menyambungkannya ke `Left` atau `Right`. Traversal inorder pada hasilnya selalu urut menaik. Program ini mencetak `2`, `4`, `9`.",
          en: "Insertion follows the same path as searching. When you reach an empty spot, attach the new node there. A new node always becomes a leaf, and old nodes do not move.\n\nThe recursive version returns the root of the subtree, and the caller assigns it to `Left` or `Right`. An inorder traversal of the result is always ascending. This program prints `2`, `4`, `9`.",
        },
        code: `package main

import "fmt"

${helpers}
func add(t *TreeNode, v int) *TreeNode {
	if t == nil {
		return &TreeNode{Value: v}
	}
	if v < t.Value {
		t.Left = add(t.Left, v)
	} else if v > t.Value {
		t.Right = add(t.Right, v)
	}
	return t
}

func show(t *TreeNode) {
	if t == nil {
		return
	}
	show(t.Left)
	fmt.Println(t.Value)
	show(t.Right)
}

func main() {
	var root *TreeNode
	for _, v := range []int{4, 9, 2} {
		root = add(root, v)
	}
	show(root)
}`,
      },
      {
        title: { id: "Biaya tergantung tinggi", en: "Cost depends on height" },
        body: {
          id: "Mencari dan menyisipkan melewati satu jalur, jadi biayanya O(h), dengan h tinggi tree. Pada tree yang seimbang, h sekitar log n.\n\nTetapi urutan penyisipan menentukan bentuk. Memasukkan 1, 2, 3, 4 membuat rantai ke kanan, dan pencarian menjadi O(n). BST biasa tidak menyeimbangkan dirinya.",
          en: "Searching and inserting follow one path, so they cost O(h), where h is the height. In a balanced tree, h is about log n.\n\nBut the insertion order decides the shape. Inserting 1, 2, 3, 4 makes a chain to the right, and searching becomes O(n). A plain BST does not balance itself.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Kiri lebih kecil, kanan lebih besar. Satu perbandingan memilih satu arah. Kesalahan umum: lupa menyambungkan hasil rekursi, dan mengira BST selalu O(log n).\n\nSebagai contoh, mencari angka yang tidak ada tetap berjalan menuruni satu jalur sampai bertemu `nil`. Di tree berisi 2, 4, dan 9 dengan root 4, mencari 7 pindah ke kanan menuju 9, lalu ke kiri, dan menemukan tempat kosong. Di situlah 7 akan dipasang jika kamu menyisipkannya.\n\nSaat trace, tulis value yang dibandingkan dan arah yang dipilih pada setiap langkah. Jangan memeriksa semua node satu per satu, karena itu membuang manfaat urutan BST.",
          en: "Smaller on the left, larger on the right. One comparison picks one direction. Common mistakes: not assigning the result of the recursion, and assuming a BST is always O(log n).\n\nFor example, searching for a missing number still walks down one path until it meets `nil`. In a tree holding 2, 4 and 9 with root 4, searching for 7 moves right to 9, then left, and finds an empty spot. That is where 7 would be attached if you inserted it.\n\nWhen you trace, write the value compared and the direction chosen at every step. Do not check all nodes one by one, because that throws away the benefit of the BST order.",
        },
      },
    ],
  },
  questions,
};

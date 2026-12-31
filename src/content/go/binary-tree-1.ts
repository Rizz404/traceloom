import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "binary-tree-1" };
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
    id: "go-binary-tree-1-preorder",
    prompt: predict,
    explanation: {
      id: "Preorder mencetak node dulu, lalu seluruh subtree kiri, baru subtree kanan. Jadi 24, yang berada di bawah 22, dicetak sebelum 23. Urutan 21, 22, 23, 24 adalah urutan per tingkat, bukan preorder.",
      en: "Preorder prints the node first, then the whole left subtree, and only then the right subtree. So 24, which sits below 22, is printed before 23. The order 21, 22, 23, 24 is level order, not preorder.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

${helpers}
func walk(node *TreeNode) {
	if node == nil {
		return
	}
	fmt.Println(node.Value)
	walk(node.Left)
	walk(node.Right)
}

func main() {
	left := &TreeNode{Value: 22, Left: &TreeNode{Value: 24}}
	root := &TreeNode{Value: 21, Left: left, Right: &TreeNode{Value: 23}}
	walk(root)
}`,
    },
  },
  {
    ...base,
    id: "go-binary-tree-1-inorder",
    prompt: {
      id: "Urutan mana yang dihasilkan traversal inorder (kiri, node, kanan) pada tree ini? &TreeNode{...} membuat node, dan field Left atau Right yang tidak diisi bernilai nil.",
      en: "Which order does an inorder traversal (left, node, right) give for this tree? &TreeNode{...} creates a node, and a Left or Right field that is not set is nil.",
    },
    code: `package main

${helpers}
var root = &TreeNode{Value: 50,
	Left:  &TreeNode{Value: 30, Left: &TreeNode{Value: 10}, Right: &TreeNode{Value: 40}},
	Right: &TreeNode{Value: 70, Right: &TreeNode{Value: 60}},
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Urutan inorder", en: "Inorder sequence" },
        options: [
          { id: "50 30 10 40 70 60", en: "50 30 10 40 70 60" },
          { id: "10 40 30 60 70 50", en: "10 40 30 60 70 50" },
          { id: "10 30 40 50 70 60", en: "10 30 40 50 70 60" },
          { id: "50 30 70 10 40 60", en: "50 30 70 10 40 60" },
        ],
      },
    ],
    explanation: {
      id: "Inorder menyelesaikan subtree kiri (10, 30, 40), lalu akar 50, lalu subtree kanan. Node 70 tidak punya anak kiri, jadi 70 muncul sebelum 60. Tree ini bukan binary search tree, jadi hasilnya tidak harus urut. Pilihan lain adalah preorder, postorder, dan urutan per tingkat.",
      en: "Inorder finishes the left subtree (10, 30, 40), then the root 50, then the right subtree. Node 70 has no left child, so 70 comes before 60. This tree is not a binary search tree, so the result does not have to be sorted. The other options are preorder, postorder and level order.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "go-binary-tree-1-count-leaves",
    prompt: {
      id: "Lengkapi countLeaves(root) agar mengembalikan banyaknya leaf, yaitu node yang tidak punya anak kiri maupun kanan. Tree kosong (nil) punya 0 leaf. Tree berisi paling banyak 100 node.",
      en: "Complete countLeaves(root) so it returns the number of leaves, the nodes with no left and no right child. An empty tree (nil) has 0 leaves. The tree has at most 100 nodes.",
    },
    starter: `${helpers}
func countLeaves(root *TreeNode) int {
	return 0
}`,
    solution: `${helpers}
func countLeaves(root *TreeNode) int {
	if root == nil {
		return 0
	}
	if root.Left == nil && root.Right == nil {
		return 1
	}
	return countLeaves(root.Left) + countLeaves(root.Right)
}`,
    explanation: {
      id: "Ada dua base case: nil bernilai 0, dan node tanpa anak bernilai 1. Node lain menjumlahkan hasil kedua subtree. Node dengan satu anak bukan leaf.",
      en: "There are two base cases: nil is worth 0, and a node without children is worth 1. Any other node adds the results of both subtrees. A node with one child is not a leaf.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countLeaves(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 3}})", expected: "2" },
        { call: "countLeaves(&TreeNode{Value: 5})", expected: "1" },
        { call: "countLeaves(nil)", expected: "0", hidden: true },
        { call: "countLeaves(&TreeNode{Value: 1, Left: &TreeNode{Value: 2, Left: &TreeNode{Value: 3, Left: &TreeNode{Value: 4}}}})", expected: "1", hidden: true },
        { call: "countLeaves(&TreeNode{Value: 7, Left: &TreeNode{Value: 7, Left: &TreeNode{Value: 7}, Right: &TreeNode{Value: 7}}, Right: &TreeNode{Value: 7}})", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-1-level-order",
    prompt: {
      id: "Program ini menelusuri tree per tingkat memakai slice sebagai queue. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program walks a tree level by level with a slice as the queue. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "queue[0] adalah node terdepan dan queue = queue[1:] membuangnya, lalu anaknya masuk di belakang lewat append, kiri dulu. Karena itu 19 diproses sebelum 12, walaupun 12 adalah anak dari node yang lebih dulu. order mencatat urutan per tingkat.",
      en: "queue[0] is the front node and queue = queue[1:] drops it, then its children join at the back through append, left first. So 19 is processed before 12, even though 12 is a child of an earlier node. order records the level order.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

${helpers}
func main() {
	left := &TreeNode{Value: 14, Left: &TreeNode{Value: 12}}
	root := &TreeNode{Value: 16, Left: left, Right: &TreeNode{Value: 19}}
	queue := []*TreeNode{root}
	order := []int{}
	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]
		order = append(order, node.Value)
		if node.Left != nil {
			queue = append(queue, node.Left)
		}
		if node.Right != nil {
			queue = append(queue, node.Right)
		}
	}
	fmt.Println(order)
}`,
      checkpoints: [
        { line: 18, visit: 1, variables: ["order"] },
        { line: 18, visit: 3, variables: ["order"] },
        { line: 18, visit: 4, variables: ["order"] },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-1-depths",
    prompt: predict,
    explanation: {
      id: "Ini postorder: fmt.Println baru berjalan setelah kedua anak selesai. depth dihitung dalam edge, jadi akar bernilai 0 dan setiap turun satu tingkat bertambah 1. Akar dicetak paling akhir.",
      en: "This is postorder: fmt.Println runs only after both children are done. depth is counted in edges, so the root is 0 and each step down adds 1. The root is printed last.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

${helpers}
func walk(node *TreeNode, depth int) {
	if node == nil {
		return
	}
	walk(node.Left, depth+1)
	walk(node.Right, depth+1)
	fmt.Println(node.Value, "at", depth)
}

func main() {
	left := &TreeNode{Value: 2, Right: &TreeNode{Value: 4}}
	root := &TreeNode{Value: 1, Left: left, Right: &TreeNode{Value: 3}}
	walk(root, 0)
}`,
    },
  },
  {
    ...base,
    id: "go-binary-tree-1-at-depth",
    prompt: {
      id: "Lengkapi valuesAtDepth(root, depth) agar mengembalikan slice berisi Value semua node pada kedalaman depth, dari kiri ke kanan. Kedalaman dihitung dalam edge, jadi akar ada di kedalaman 0. depth bilangan bulat ≥ 0 dan tree berisi paling banyak 100 node. Jika tidak ada node di sana, kembalikan slice kosong.",
      en: "Complete valuesAtDepth(root, depth) so it returns a slice with the values of all nodes at the given depth, from left to right. Depth is counted in edges, so the root is at depth 0. depth is a whole number ≥ 0 and the tree has at most 100 nodes. Return an empty slice when no node is there.",
    },
    starter: `${helpers}
func valuesAtDepth(root *TreeNode, depth int) []int {
	return nil
}`,
    solution: `${helpers}
func valuesAtDepth(root *TreeNode, depth int) []int {
	found := []int{}
	var collect func(node *TreeNode, left int)
	collect = func(node *TreeNode, left int) {
		if node == nil {
			return
		}
		if left == 0 {
			found = append(found, node.Value)
			return
		}
		collect(node.Left, left-1)
		collect(node.Right, left-1)
	}
	collect(root, depth)
	return found
}`,
    explanation: {
      id: "Kurangi depth setiap turun satu tingkat, lalu simpan value saat depth menjadi 0. Semua pemanggilan menambah ke slice yang sama. Mengunjungi kiri sebelum kanan menghasilkan urutan dari kiri ke kanan. BFS per tingkat juga benar.",
      en: "Lower depth by one for each step down, and store the value when depth reaches 0. All calls add to the same slice. Visiting left before right gives left to right order. A level by level BFS works too.",
    },
    task: {
      type: "code",
      tests: [
        { call: "valuesAtDepth(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 3}}, 1)", expected: "[]int{2, 3}" },
        { call: "valuesAtDepth(&TreeNode{Value: 9}, 0)", expected: "[]int{9}" },
        { call: "valuesAtDepth(nil, 0)", expected: "[]int{}", hidden: true },
        { call: "valuesAtDepth(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}}, 4)", expected: "[]int{}", hidden: true },
        {
          call: "valuesAtDepth(&TreeNode{Value: 1, Left: &TreeNode{Value: 2, Right: &TreeNode{Value: 4}}, Right: &TreeNode{Value: 3, Left: &TreeNode{Value: 5}}}, 2)",
          expected: "[]int{4, 5}",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-1-move-subtree",
    prompt: predict,
    ...varying(
      [81, 62, 43, 24, 95],
      (int) => [int(80, 89), int(60, 69), int(40, 49), int(20, 29), int(90, 99)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Baris root.Right = root.Left membuat dua sisi root menunjuk node ${b}. Lalu root.Left dipindah ke anak kanan node itu, yaitu ${e}. Node ${b} sendiri tidak berubah, jadi anaknya tetap ${d} dan ${e}. Node ${c} tidak lagi terhubung ke tree.`,
          en: `The line root.Right = root.Left makes both sides of the root point to node ${b}. Then root.Left moves to the right child of that node, which is ${e}. Node ${b} itself does not change, so its children are still ${d} and ${e}. Node ${c} is no longer connected to the tree.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func main() {
	b := &TreeNode{Value: ${b}, Left: &TreeNode{Value: ${d}}, Right: &TreeNode{Value: ${e}}}
	root := &TreeNode{Value: ${r}, Left: b, Right: &TreeNode{Value: ${c}}}
	root.Right = root.Left
	root.Left = root.Right.Right
	fmt.Println(root.Left.Value)
	fmt.Println(root.Right.Left.Value)
	fmt.Println(root.Right.Value)
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-binary-tree-1-right-first",
    prompt: predict,
    ...varying(
      [35, 26, 17, 8, 49, 54],
      (int) => [int(30, 39), int(20, 29), int(10, 19), int(1, 9), int(40, 49), int(50, 59)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `walk di sini memanggil kanan dulu, lalu mencetak node, baru ke kiri. Subtree kanan memberi ${f} lalu ${c}, kemudian akar ${r}, lalu subtree kiri memberi ${e}, ${b}, ${d}. Hasilnya adalah inorder yang dibaca terbalik.`,
          en: `walk here calls the right child first, then prints the node, and only then goes left. The right subtree gives ${f} then ${c}, then comes the root ${r}, and the left subtree gives ${e}, ${b}, ${d}. The result is the inorder read backwards.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func walk(node *TreeNode) {
	if node == nil {
		return
	}
	walk(node.Right)
	fmt.Println(node.Value)
	walk(node.Left)
}

func main() {
	left := &TreeNode{Value: ${b}, Left: &TreeNode{Value: ${d}}, Right: &TreeNode{Value: ${e}}}
	right := &TreeNode{Value: ${c}, Right: &TreeNode{Value: ${f}}}
	walk(&TreeNode{Value: ${r}, Left: left, Right: right})
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-binary-tree-1-stack-walk",
    prompt: predict,
    ...varying(
      [4, 13, 22, 37, 48, 59],
      (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39), int(40, 49), int(50, 59)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `stack[len(stack)-1] mengambil node yang paling akhir masuk, jadi slice ini stack, bukan queue. Anak kanan ${c} masuk terakhir dan diambil dulu, beserta seluruh subtree-nya (${f}, lalu ${e}). Baru setelah itu ${b} dan ${d}.`,
          en: `stack[len(stack)-1] takes the node that was added last, so this slice is a stack, not a queue. The right child ${c} is added last and taken first, with its whole subtree (${f}, then ${e}). Only after that come ${b} and ${d}.`,
        },
        task: {
          type: "output",
          code: `package main

import "fmt"

${helpers}
func main() {
	left := &TreeNode{Value: ${b}, Left: &TreeNode{Value: ${d}}}
	right := &TreeNode{Value: ${c}, Left: &TreeNode{Value: ${e}}, Right: &TreeNode{Value: ${f}}}
	stack := []*TreeNode{{Value: ${r}, Left: left, Right: right}}
	for len(stack) > 0 {
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		fmt.Println(node.Value)
		if node.Left != nil {
			stack = append(stack, node.Left)
		}
		if node.Right != nil {
			stack = append(stack, node.Right)
		}
	}
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-binary-tree-1-follow-path",
    prompt: {
      id: "Program ini turun dari akar mengikuti huruf di string: R ke kanan, L ke kiri. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program goes down from the root by following the letters in a string: R goes right, L goes left. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [72, 83, 94, 15, 26],
      (int) => [int(70, 79), int(80, 89), int(90, 99), int(10, 19), int(20, 29)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Dari akar ${r}: L menuju ${b}, L menuju ${d}, lalu R menuju ${e}. depth naik satu setiap melewati satu edge, jadi node ${e} punya depth 3, walaupun ia node keempat di jalur itu.`,
          en: `From the root ${r}: L leads to ${b}, L leads to ${d}, then R leads to ${e}. depth grows by one for every edge, so node ${e} has depth 3, although it is the fourth node on that path.`,
        },
        task: {
          type: "trace",
          code: `package main

import "fmt"

${helpers}
func main() {
	d := &TreeNode{Value: ${d}, Right: &TreeNode{Value: ${e}}}
	b := &TreeNode{Value: ${b}, Left: d}
	current := &TreeNode{Value: ${r}, Left: b, Right: &TreeNode{Value: ${c}}}
	depth := 0
	seen := current.Value
	for _, step := range "LLR" {
		if step == 'L' {
			current = current.Left
		} else {
			current = current.Right
		}
		depth++
		seen = current.Value
	}
	fmt.Println(seen, depth)
}`,
          checkpoints: [
            { line: 23, visit: 1, variables: ["depth", "seen"] },
            { line: 23, visit: 2, variables: ["depth", "seen"] },
            { line: 23, visit: 3, variables: ["depth", "seen"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "go-binary-tree-1-open-calls",
    prompt: {
      id: "path dipakai untuk mencatat node yang pemanggilannya belum selesai. Isi nilai path tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
      en: "path records the nodes whose calls are not finished yet. Fill in path right after the given line has run. Write a slice like [1 2].",
    },
    explanation: {
      id: "append menambah node saat pemanggilan mulai, dan path = path[:len(path)-1] membuangnya saat selesai. Jadi path selalu berisi jalur dari akar ke node sekarang. Setelah 90 dan 70 selesai, keduanya sudah hilang ketika 80 masuk. Panjang path dikurangi 1 adalah depth node sekarang.",
      en: "append adds a node when its call starts, and path = path[:len(path)-1] removes it when the call ends. So path always holds the way from the root to the current node. After 90 and 70 finish, both are gone when 80 is added. The length of path minus 1 is the depth of the current node.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

${helpers}
var path = []int{}

func walk(node *TreeNode) {
	if node == nil {
		return
	}
	path = append(path, node.Value)
	walk(node.Left)
	walk(node.Right)
	path = path[:len(path)-1]
}

func main() {
	left := &TreeNode{Value: 70, Right: &TreeNode{Value: 90}}
	walk(&TreeNode{Value: 60, Left: left, Right: &TreeNode{Value: 80}})
	fmt.Println(len(path))
}`,
      checkpoints: [
        { line: 16, visit: 3, variables: ["path"] },
        { line: 19, visit: 1, variables: ["path"] },
        { line: 16, visit: 4, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-1-depth-height",
    prompt: {
      id: "&TreeNode{...} membuat node, dan field Left atau Right yang tidak diisi bernilai nil. Depth dan height dihitung dalam edge. Berapa depth node 70 dan height node 20?",
      en: "&TreeNode{...} creates a node, and a Left or Right field that is not set is nil. Depth and height are counted in edges. What are the depth of node 70 and the height of node 20?",
    },
    code: `package main

${helpers}
var root = &TreeNode{Value: 10,
	Left: &TreeNode{Value: 20,
		Left:  &TreeNode{Value: 40},
		Right: &TreeNode{Value: 50, Right: &TreeNode{Value: 80, Left: &TreeNode{Value: 90}}},
	},
	Right: &TreeNode{Value: 30, Left: &TreeNode{Value: 60, Right: &TreeNode{Value: 70}}},
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Depth node 70", en: "Depth of node 70" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "7", en: "7" },
          { id: "3", en: "3" },
        ],
      },
      {
        prompt: { id: "Height node 20", en: "Height of node 20" },
        options: [
          { id: "3", en: "3" },
          { id: "1", en: "1" },
          { id: "4", en: "4" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Depth node 70 dihitung dari akar: 10 ke 30, 30 ke 60, 60 ke 70, jadi 3 edge. Height node 20 dihitung ke bawah sampai leaf terjauh: 20, 50, 80, 90, jadi 3 edge. Anak 40 yang dekat tidak menentukan height.",
      en: "The depth of node 70 is counted from the root: 10 to 30, 30 to 60, 60 to 70, so 3 edges. The height of node 20 is counted down to the farthest leaf: 20, 50, 80, 90, so 3 edges. The nearby child 40 does not decide the height.",
    },
    task: { type: "choice", answers: [3, 0] },
  },
  {
    ...base,
    id: "go-binary-tree-1-memory-use",
    prompt: {
      id: "Tree ini ditelusuri dengan dua cara: per tingkat memakai queue, dan dengan fungsi rekursif yang langsung kembali saat node nil. Seberapa banyak yang harus disimpan?",
      en: "This tree is walked in two ways: level by level with a queue, and with a recursive function that returns at once for a nil node. How much has to be stored?",
    },
    code: `package main

${helpers}
var root = &TreeNode{Value: 1,
	Left: &TreeNode{Value: 2,
		Left:  &TreeNode{Value: 4, Left: &TreeNode{Value: 8, Left: &TreeNode{Value: 9}}},
		Right: &TreeNode{Value: 5},
	},
	Right: &TreeNode{Value: 3, Left: &TreeNode{Value: 6}, Right: &TreeNode{Value: 7}},
}

func main() {
}`,
    choices: [
      {
        prompt: { id: "Isi queue paling banyak, dilihat di akhir setiap putaran", en: "Largest queue size, checked at the end of each round" },
        options: [
          { id: "3", en: "3" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "9", en: "9" },
        ],
      },
      {
        prompt: { id: "Paling banyak pemanggilan untuk node (bukan nil) yang belum selesai bersamaan", en: "Most calls for nodes (not nil) unfinished at the same time" },
        options: [
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "3", en: "3" },
          { id: "9", en: "9" },
        ],
      },
    ],
    explanation: {
      id: "Setelah node 3 diproses, queue berisi 4, 5, 6, 7, jadi 4. Recursion hanya menyimpan satu jalur: paling dalam 1, 2, 4, 8, 9, jadi 5 pemanggilan. Queue mengikuti lebar tree, sedangkan recursion mengikuti tingginya.",
      en: "After node 3 is processed the queue holds 4, 5, 6 and 7, so 4. Recursion only keeps one path: the deepest is 1, 2, 4, 8, 9, so 5 calls. The queue follows the width of the tree, while recursion follows its height.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "go-binary-tree-1-fix-level-order",
    prompt: {
      id: "levelOrder(root) seharusnya mengembalikan Value dari atas ke bawah, kiri ke kanan, tetapi urutannya salah. Cari dan perbaiki bugnya. Tree kosong menghasilkan slice kosong. Tree berisi paling banyak 100 node.",
      en: "levelOrder(root) should return the values from top to bottom, left to right, but the order is wrong. Find and fix the bug. An empty tree gives an empty slice. The tree has at most 100 nodes.",
    },
    starter: `${helpers}
func levelOrder(root *TreeNode) []int {
	result := []int{}
	if root == nil {
		return result
	}
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		node := queue[len(queue)-1]
		queue = queue[:len(queue)-1]
		result = append(result, node.Value)
		if node.Left != nil {
			queue = append(queue, node.Left)
		}
		if node.Right != nil {
			queue = append(queue, node.Right)
		}
	}
	return result
}`,
    solution: `${helpers}
func levelOrder(root *TreeNode) []int {
	result := []int{}
	if root == nil {
		return result
	}
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]
		result = append(result, node.Value)
		if node.Left != nil {
			queue = append(queue, node.Left)
		}
		if node.Right != nil {
			queue = append(queue, node.Right)
		}
	}
	return result
}`,
    explanation: {
      id: "Kode awal mengambil elemen terakhir, tempat append baru saja menaruh node, jadi slice itu berperilaku sebagai stack. Queue harus diambil dari depan dengan queue[0] lalu queue = queue[1:].",
      en: "The starting code takes the last element, where append has just put a node, so the slice behaves as a stack. A queue must be read from the front with queue[0] and then queue = queue[1:].",
    },
    task: {
      type: "code",
      tests: [
        { call: "levelOrder(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 3}})", expected: "[]int{1, 2, 3}" },
        { call: "levelOrder(&TreeNode{Value: 1, Left: &TreeNode{Value: 2, Left: &TreeNode{Value: 4}}, Right: &TreeNode{Value: 3}})", expected: "[]int{1, 2, 3, 4}" },
        { call: "levelOrder(nil)", expected: "[]int{}", hidden: true },
        { call: "levelOrder(&TreeNode{Value: 6})", expected: "[]int{6}", hidden: true },
        {
          call: "levelOrder(&TreeNode{Value: 5, Left: &TreeNode{Value: 4, Right: &TreeNode{Value: 2}}, Right: &TreeNode{Value: 8, Left: &TreeNode{Value: 7}, Right: &TreeNode{Value: 9}}})",
          expected: "[]int{5, 4, 8, 2, 7, 9}",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "go-binary-tree-1-value-at-path",
    prompt: {
      id: "Lengkapi valueAt(root, path). path berisi huruf L (ke kiri) dan R (ke kanan), dibaca dari akar. Kembalikan Value node tujuan. path kosong berarti akar. Jika jalurnya keluar dari tree, atau tree kosong, kembalikan -1. Semua Value ≥ 0, dan path berisi paling banyak 100 huruf.",
      en: "Complete valueAt(root, path). path holds the letters L (go left) and R (go right), read from the root. Return the value of the node you reach. An empty path means the root. If the path leaves the tree, or the tree is empty, return -1. All values are ≥ 0, and path has at most 100 letters.",
    },
    starter: `${helpers}
func valueAt(root *TreeNode, path string) int {
	return -1
}`,
    solution: `${helpers}
func valueAt(root *TreeNode, path string) int {
	node := root
	for _, step := range path {
		if node == nil {
			return -1
		}
		if step == 'L' {
			node = node.Left
		} else {
			node = node.Right
		}
	}
	if node == nil {
		return -1
	}
	return node.Value
}`,
    explanation: {
      id: "Pindahkan pointer satu edge untuk setiap huruf. Periksa nil sebelum membaca anak, dan periksa sekali lagi setelah loop, karena langkah terakhir juga bisa berakhir di tempat kosong.",
      en: "Move the pointer one edge for every letter. Check for nil before reading a child, and check once more after the loop, because the last step can also end on an empty spot.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'valueAt(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}, Right: &TreeNode{Value: 3}}, "R")', expected: "3" },
        { call: 'valueAt(&TreeNode{Value: 1, Left: &TreeNode{Value: 2, Right: &TreeNode{Value: 4}}}, "LR")', expected: "4" },
        { call: 'valueAt(&TreeNode{Value: 9}, "")', expected: "9", hidden: true },
        { call: 'valueAt(&TreeNode{Value: 9}, "L")', expected: "-1", hidden: true },
        { call: 'valueAt(&TreeNode{Value: 1, Left: &TreeNode{Value: 2}}, "RLL")', expected: "-1", hidden: true },
        { call: 'valueAt(nil, "")', expected: "-1", hidden: true },
      ],
    },
  },
];

export const binaryTree1: LevelContent = {
  lesson: {
    level: "binary-tree-1",
    sections: [
      {
        title: { id: "Bentuk bercabang", en: "A branching shape" },
        body: {
          id: "Bayangkan bagan pertandingan atau folder di komputer. Ada satu titik paling atas, lalu setiap titik bisa bercabang ke bawah. Itulah tree.\n\nDi binary tree, setiap node punya paling banyak dua anak: `Left` dan `Right`. Node paling atas disebut root. Node tanpa anak disebut leaf. Anak yang tidak ada bernilai `nil`.\n\nDi Go, node biasanya berupa struct kecil dengan field `Value`, `Left`, dan `Right`, dan anaknya bertipe `*TreeNode`. Anak beserta semua keturunannya membentuk subtree, dan subtree itu juga sebuah tree.",
          en: "Picture a tournament bracket or the folders on a computer. There is one point at the top, and every point can branch downward. That is a tree.\n\nIn a binary tree, every node has at most two children: `Left` and `Right`. The top node is called the root. A node without children is a leaf. A missing child is `nil`.\n\nIn Go, a node is usually a small struct with the fields `Value`, `Left` and `Right`, and the children have the type `*TreeNode`. A child and all its descendants form a subtree, and that subtree is a tree too.",
        },
      },
      {
        title: { id: "Depth dan height", en: "Depth and height" },
        body: {
          id: "Depth sebuah node adalah banyaknya edge dari root ke node itu. Root punya depth 0. Sebagian buku menghitung node, bukan edge, jadi selalu cek aturannya.\n\nHeight adalah jarak terjauh ke bawah sampai leaf. Di program ini node `c` berada dua edge di bawah `a`, jadi outputnya adalah value milik `c`, yaitu `30`.",
          en: "The depth of a node is the number of edges from the root to it. The root has depth 0. Some books count nodes instead of edges, so always check the rule.\n\nThe height is the longest distance down to a leaf. In this program node `c` sits two edges below `a`, so the output is the value of `c`, which is `30`.",
        },
        code: `package main

import "fmt"

${helpers}
func main() {
	c := &TreeNode{Value: 30}
	b := &TreeNode{Value: 20, Left: c}
	a := &TreeNode{Value: 10, Left: b}
	fmt.Println(a.Left.Left.Value)
}`,
      },
      {
        title: { id: "Tiga urutan depth-first", en: "Three depth-first orders" },
        body: {
          id: "Traversal berarti mengunjungi setiap node sekali. Dengan recursion, fungsi mengurus satu node lalu memanggil dirinya untuk kedua anak.\n\nPreorder: node, kiri, kanan. Inorder: kiri, node, kanan. Postorder: kiri, kanan, node. Yang berbeda hanya letak `fmt.Println` terhadap dua pemanggilan.\n\nProgram di bawah memakai inorder pada root 2 dengan anak 1 dan 3. Ia turun ke kiri dulu, jadi mencetak `1`, `2`, `3`. Kalau `fmt.Println(node.Value)` dipindah ke atas `walk(node.Left)`, hasilnya preorder: `2`, `1`, `3`.",
          en: "Traversal means visiting every node once. With recursion, the function handles one node and then calls itself for both children.\n\nPreorder: node, left, right. Inorder: left, node, right. Postorder: left, right, node. The only difference is where `fmt.Println` sits compared with the two calls.\n\nThe program below uses inorder on root 2 with children 1 and 3. It goes left first, so it prints `1`, `2`, `3`. If `fmt.Println(node.Value)` moves above `walk(node.Left)`, you get preorder: `2`, `1`, `3`.",
        },
        code: `package main

import "fmt"

${helpers}
func walk(node *TreeNode) {
	if node == nil {
		return
	}
	walk(node.Left)
	fmt.Println(node.Value)
	walk(node.Right)
}

func main() {
	walk(&TreeNode{Value: 2, Left: &TreeNode{Value: 1}, Right: &TreeNode{Value: 3}})
}`,
      },
      {
        title: { id: "Per tingkat dengan queue", en: "Level by level with a queue" },
        body: {
          id: "Level order membaca tree dari atas ke bawah, kiri ke kanan. Pakai queue: ambil node dari depan, lalu masukkan anaknya di belakang. Slice cocok untuk ini: `append` menambah di belakang, `queue[0]` membaca yang terdepan, dan `queue = queue[1:]` membuangnya. Periksa anak dulu, supaya `nil` tidak masuk queue.\n\nSetiap traversal mengunjungi n node sekali, jadi waktunya O(n). Recursion butuh call stack sedalam height. Setiap pemanggilan yang belum selesai memakai memori. Queue bisa menampung satu tingkat penuh.",
          en: "Level order reads the tree from top to bottom, left to right. Use a queue: take a node from the front and add its children at the back. A slice fits this: `append` adds at the back, `queue[0]` reads the front and `queue = queue[1:]` drops it. Check a child first, so `nil` does not enter the queue.\n\nEvery traversal visits n nodes once, so the time is O(n). Recursion needs a call stack as deep as the height. Every unfinished call uses memory. The queue may hold a whole level.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat trace, gambar tree-nya dan beri nomor urutan kunjungan. Kesalahan umum: lupa base case `nil`, tertukar antara preorder dan level order, dan mengira `walk` pindah ke kanan sebelum seluruh subtree kiri selesai.\n\nCara melacak recursion di tree: tulis satu baris untuk setiap pemanggilan yang belum selesai. Saat pemanggilan untuk anak kiri kembali, lanjutkan baris berikutnya di node induk. Jangan langsung pindah ke node lain sebelum kamu tahu di baris mana induknya berhenti.",
          en: "When you trace, draw the tree and number the visits. Common mistakes: forgetting the `nil` base case, mixing up preorder and level order, and thinking `walk` moves right before the whole left subtree is done.\n\nTo trace recursion on a tree, write one row for every call that is not finished yet. When the call for the left child returns, continue with the next line in the parent node. Do not jump to another node before you know at which line the parent stopped.",
        },
      },
    ],
  },
  questions,
};

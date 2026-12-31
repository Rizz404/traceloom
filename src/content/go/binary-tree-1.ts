import type { LevelContent, Question } from "../types";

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

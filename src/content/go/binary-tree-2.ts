import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "binary-tree-2" };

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

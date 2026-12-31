import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "bst-2" };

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

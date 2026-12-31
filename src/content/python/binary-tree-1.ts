import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "binary-tree-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

const helpers = `class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right
`;

const questions: Question[] = [
  {
    ...base,
    id: "python-binary-tree-1-preorder",
    prompt: predict,
    explanation: {
      id: "Preorder mencetak node dulu, lalu seluruh subtree kiri, baru subtree kanan. Jadi 8, yang berada di bawah 6, dicetak sebelum 7. Urutan 5, 6, 7, 8 adalah urutan per tingkat, bukan preorder.",
      en: "Preorder prints the node first, then the whole left subtree, and only then the right subtree. So 8, which sits below 6, is printed before 7. The order 5, 6, 7, 8 is level order, not preorder.",
    },
    task: {
      type: "output",
      code: `${helpers}
def walk(node):
    if node is None:
        return
    print(node.value)
    walk(node.left)
    walk(node.right)

root = TreeNode(5, TreeNode(6, TreeNode(8)), TreeNode(7))
walk(root)`,
    },
  },
  {
    ...base,
    id: "python-binary-tree-1-inorder",
    prompt: {
      id: "Urutan mana yang dihasilkan traversal inorder (kiri, node, kanan) pada tree ini? TreeNode(value, left, right) membuat node, dan anak yang tidak ditulis bernilai None.",
      en: "Which order does an inorder traversal (left, node, right) give for this tree? TreeNode(value, left, right) creates a node, and an omitted child is None.",
    },
    code: `root = TreeNode("P",
    TreeNode("Q", TreeNode("S"), TreeNode("T")),
    TreeNode("R", None, TreeNode("U")))`,
    choices: [
      {
        prompt: { id: "Urutan inorder", en: "Inorder sequence" },
        options: [
          { id: "P Q S T R U", en: "P Q S T R U" },
          { id: "S T Q U R P", en: "S T Q U R P" },
          { id: "S Q T P R U", en: "S Q T P R U" },
          { id: "P Q R S T U", en: "P Q R S T U" },
        ],
      },
    ],
    explanation: {
      id: "Inorder menyelesaikan subtree kiri (S, Q, T), lalu akar P, lalu subtree kanan. R tidak punya anak kiri, jadi R muncul sebelum U. Pilihan lain adalah preorder, postorder, dan urutan per tingkat.",
      en: "Inorder finishes the left subtree (S, Q, T), then the root P, then the right subtree. R has no left child, so R comes before U. The other options are preorder, postorder and level order.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-binary-tree-1-count-leaves",
    prompt: {
      id: "Lengkapi count_leaves(root) agar mengembalikan banyaknya leaf, yaitu node yang tidak punya anak kiri maupun kanan. Tree kosong (None) punya 0 leaf.",
      en: "Complete count_leaves(root) so it returns the number of leaves, the nodes with no left and no right child. An empty tree (None) has 0 leaves.",
    },
    starter: `${helpers}
def count_leaves(root):
    pass`,
    solution: `${helpers}
def count_leaves(root):
    if root is None:
        return 0
    if root.left is None and root.right is None:
        return 1
    return count_leaves(root.left) + count_leaves(root.right)`,
    explanation: {
      id: "Ada dua base case: None bernilai 0, dan node tanpa anak bernilai 1. Node lain menjumlahkan hasil kedua subtree. Node dengan satu anak bukan leaf.",
      en: "There are two base cases: None is worth 0, and a node without children is worth 1. Any other node adds the results of both subtrees. A node with one child is not a leaf.",
    },
    task: {
      type: "code",
      tests: [
        { call: "count_leaves(TreeNode(1, TreeNode(2), TreeNode(3)))", expected: "2" },
        { call: "count_leaves(TreeNode(5))", expected: "1" },
        { call: "count_leaves(None)", expected: "0", hidden: true },
        { call: "count_leaves(TreeNode(1, TreeNode(2, TreeNode(3, TreeNode(4)))))", expected: "1", hidden: true },
        { call: "count_leaves(TreeNode(7, TreeNode(7, TreeNode(7), TreeNode(7)), TreeNode(7)))", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-binary-tree-1-level-order",
    prompt: {
      id: "Program ini menelusuri tree per tingkat memakai queue dari deque. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program walks a tree level by level with a deque as the queue. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "popleft() mengambil node dari depan, lalu anaknya masuk di belakang, kiri dulu. Karena itu 9 diproses sebelum 2, walaupun 2 adalah anak dari node yang lebih dulu. order mencatat urutan per tingkat.",
      en: "popleft() takes a node from the front and its children join at the back, left first. So 9 is processed before 2, even though 2 is a child of an earlier node. order records the level order.",
    },
    task: {
      type: "trace",
      code: `from collections import deque

${helpers}
root = TreeNode(6, TreeNode(4, TreeNode(2)), TreeNode(9))
queue = deque([root])
order = []
while queue:
    node = queue.popleft()
    order.append(node.value)
    if node.left is not None:
        queue.append(node.left)
    if node.right is not None:
        queue.append(node.right)
print(order)`,
      checkpoints: [
        { line: 14, visit: 1, variables: ["order"] },
        { line: 14, visit: 3, variables: ["order"] },
        { line: 14, visit: 4, variables: ["order"] },
      ],
    },
  },
  {
    ...base,
    id: "python-binary-tree-1-depths",
    prompt: predict,
    explanation: {
      id: "Ini postorder: print baru berjalan setelah kedua anak selesai. depth dihitung dalam edge, jadi akar bernilai 0 dan setiap turun satu tingkat bertambah 1. Akar dicetak paling akhir.",
      en: "This is postorder: print runs only after both children are done. depth is counted in edges, so the root is 0 and each step down adds 1. The root is printed last.",
    },
    task: {
      type: "output",
      code: `${helpers}
def walk(node, depth):
    if node is None:
        return
    walk(node.left, depth + 1)
    walk(node.right, depth + 1)
    print(node.value, depth)

left = TreeNode("k", None, TreeNode("m"))
root = TreeNode("j", left, TreeNode("n"))
walk(root, 0)`,
    },
  },
  {
    ...base,
    id: "python-binary-tree-1-at-depth",
    prompt: {
      id: "Lengkapi values_at_depth(root, depth) agar mengembalikan list berisi value semua node pada kedalaman depth, dari kiri ke kanan. Kedalaman dihitung dalam edge, jadi akar ada di kedalaman 0. depth bilangan bulat ≥ 0. Jika tidak ada node di sana, kembalikan list kosong.",
      en: "Complete values_at_depth(root, depth) so it returns a list with the values of all nodes at the given depth, from left to right. Depth is counted in edges, so the root is at depth 0. depth is a whole number ≥ 0. Return an empty list when no node is there.",
    },
    starter: `${helpers}
def values_at_depth(root, depth):
    pass`,
    solution: `${helpers}
def values_at_depth(root, depth):
    found = []
    def walk(node, level):
        if node is None:
            return
        if level == depth:
            found.append(node.value)
            return
        walk(node.left, level + 1)
        walk(node.right, level + 1)
    walk(root, 0)
    return found`,
    explanation: {
      id: "Bawa tingkat saat ini sebagai parameter dan simpan value saat tingkatnya cocok. Mengunjungi kiri sebelum kanan menghasilkan urutan dari kiri ke kanan. BFS per tingkat juga benar.",
      en: "Carry the current level as a parameter and store the value when the level matches. Visiting left before right gives left to right order. A level by level BFS works too.",
    },
    task: {
      type: "code",
      tests: [
        { call: "values_at_depth(TreeNode(1, TreeNode(2), TreeNode(3)), 1)", expected: "[2, 3]" },
        { call: "values_at_depth(TreeNode(9), 0)", expected: "[9]" },
        { call: "values_at_depth(None, 0)", expected: "[]", hidden: true },
        { call: "values_at_depth(TreeNode(1, TreeNode(2)), 4)", expected: "[]", hidden: true },
        { call: "values_at_depth(TreeNode(1, TreeNode(2, None, TreeNode(4)), TreeNode(3, TreeNode(5))), 2)", expected: "[4, 5]", hidden: true },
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
          id: "Bayangkan silsilah pertandingan atau folder di komputer. Ada satu titik paling atas, lalu setiap titik bisa bercabang ke bawah. Itulah tree.\n\nDi binary tree, setiap node punya paling banyak dua anak: `left` dan `right`. Node paling atas disebut root. Node tanpa anak disebut leaf. Anak yang tidak ada ditulis `None`.\n\nDi Python, node biasanya dibuat dengan class kecil yang mengisi `value`, `left`, dan `right` di `__init__`. Anak beserta semua keturunannya membentuk subtree, dan subtree itu juga sebuah tree.",
          en: "Picture a tournament bracket or the folders on a computer. There is one point at the top, and every point can branch downward. That is a tree.\n\nIn a binary tree, every node has at most two children: `left` and `right`. The top node is called the root. A node without children is a leaf. A missing child is written as `None`.\n\nIn Python, a node is usually made with a small class that sets `value`, `left` and `right` in `__init__`. A child and all its descendants form a subtree, and that subtree is a tree too.",
        },
      },
      {
        title: { id: "Depth dan height", en: "Depth and height" },
        body: {
          id: "Depth sebuah node adalah banyaknya edge dari root ke node itu. Root punya depth 0. Sebagian buku menghitung node, bukan edge, jadi selalu cek aturannya.\n\nHeight adalah jarak terjauh ke bawah sampai leaf. Di program ini node `c` berada dua edge di bawah `a`, jadi outputnya `c`.",
          en: "The depth of a node is the number of edges from the root to it. The root has depth 0. Some books count nodes instead of edges, so always check the rule.\n\nThe height is the longest distance down to a leaf. In this program node `c` sits two edges below `a`, so the output is `c`.",
        },
        code: `${helpers}
c = TreeNode("c")
b = TreeNode("b", c)
a = TreeNode("a", b)
print(a.left.left.value)`,
      },
      {
        title: { id: "Tiga urutan depth-first", en: "Three depth-first orders" },
        body: {
          id: "Traversal berarti mengunjungi setiap node sekali. Dengan recursion, fungsi mengurus satu node lalu memanggil dirinya untuk kedua anak.\n\nPreorder: node, kiri, kanan. Inorder: kiri, node, kanan. Postorder: kiri, kanan, node. Yang berbeda hanya letak `print` terhadap dua pemanggilan.\n\nProgram di bawah memakai inorder pada root 2 dengan anak 1 dan 3. Ia turun ke kiri dulu, jadi mencetak `1`, `2`, `3`. Kalau `print(node.value)` dipindah ke atas `walk(node.left)`, hasilnya preorder: `2`, `1`, `3`.",
          en: "Traversal means visiting every node once. With recursion, the function handles one node and then calls itself for both children.\n\nPreorder: node, left, right. Inorder: left, node, right. Postorder: left, right, node. The only difference is where `print` sits compared with the two calls.\n\nThe program below uses inorder on root 2 with children 1 and 3. It goes left first, so it prints `1`, `2`, `3`. If `print(node.value)` moves above `walk(node.left)`, you get preorder: `2`, `1`, `3`.",
        },
        code: `${helpers}
def walk(node):
    if node is None:
        return
    walk(node.left)
    print(node.value)
    walk(node.right)

walk(TreeNode(2, TreeNode(1), TreeNode(3)))`,
      },
      {
        title: { id: "Per tingkat dengan queue", en: "Level by level with a queue" },
        body: {
          id: "Level order membaca tree dari atas ke bawah, kiri ke kanan. Pakai queue: ambil node dari depan, lalu masukkan anaknya di belakang. Pakai `deque` dari `collections`, karena `popleft()` cepat, sedangkan `pop(0)` pada list harus menggeser semua elemen.\n\nSetiap traversal mengunjungi n node sekali, jadi waktunya O(n). Recursion butuh call stack sedalam height. Python membatasi kedalaman recursion, biasanya sekitar 1000. Queue bisa menampung satu tingkat penuh.",
          en: "Level order reads the tree from top to bottom, left to right. Use a queue: take a node from the front and add its children at the back. Use `deque` from `collections`, because `popleft()` is fast, while `pop(0)` on a list has to shift every element.\n\nEvery traversal visits n nodes once, so the time is O(n). Recursion needs a call stack as deep as the height. Python limits the recursion depth, usually to about 1000. The queue may hold a whole level.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat trace, gambar tree-nya dan beri nomor urutan kunjungan. Kesalahan umum: lupa base case `None`, tertukar antara preorder dan level order, dan mengira `walk` pindah ke kanan sebelum seluruh subtree kiri selesai.\n\nCara melacak recursion di tree: tulis satu baris untuk setiap pemanggilan yang belum selesai. Saat pemanggilan untuk anak kiri kembali, lanjutkan baris berikutnya di node induk. Jangan langsung pindah ke node lain sebelum kamu tahu di baris mana induknya berhenti.",
          en: "When you trace, draw the tree and number the visits. Common mistakes: forgetting the `None` base case, mixing up preorder and level order, and thinking `walk` moves right before the whole left subtree is done.\n\nTo trace recursion on a tree, write one row for every call that is not finished yet. When the call for the left child returns, continue with the next line in the parent node. Do not jump to another node before you know at which line the parent stopped.",
        },
      },
    ],
  },
  questions,
};

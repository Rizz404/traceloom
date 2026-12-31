import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "python-binary-tree-1-move-subtree",
    prompt: predict,
    ...varying(
      [61, 72, 83, 14, 25],
      (int) => [int(60, 69), int(70, 79), int(80, 89), int(10, 19), int(20, 29)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Baris root.right = root.left membuat dua sisi root menunjuk node ${b}. Lalu root.left dipindah ke anak kanan node itu, yaitu ${e}. Node ${b} sendiri tidak berubah, jadi anaknya tetap ${d} dan ${e}. Node ${c} tidak lagi terhubung ke tree.`,
          en: `The line root.right = root.left makes both sides of the root point to node ${b}. Then root.left moves to the right child of that node, which is ${e}. Node ${b} itself does not change, so its children are still ${d} and ${e}. Node ${c} is no longer connected to the tree.`,
        },
        task: {
          type: "output",
          code: `${helpers}
b = TreeNode(${b}, TreeNode(${d}), TreeNode(${e}))
root = TreeNode(${r}, b, TreeNode(${c}))
root.right = root.left
root.left = root.right.right
print(root.left.value)
print(root.right.left.value)
print(root.right.value)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-binary-tree-1-right-first",
    prompt: predict,
    ...varying(
      [51, 42, 33, 24, 15, 6],
      (int) => [int(50, 59), int(40, 49), int(30, 39), int(20, 29), int(10, 19), int(1, 9)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `walk di sini memanggil kanan dulu, lalu mencetak node, baru ke kiri. Subtree kanan memberi ${f} lalu ${c}, kemudian akar ${r}, lalu subtree kiri memberi ${e}, ${b}, ${d}. Hasilnya adalah inorder yang dibaca terbalik.`,
          en: `walk here calls the right child first, then prints the node, and only then goes left. The right subtree gives ${f} then ${c}, then comes the root ${r}, and the left subtree gives ${e}, ${b}, ${d}. The result is the inorder read backwards.`,
        },
        task: {
          type: "output",
          code: `${helpers}
def walk(node):
    if node is None:
        return
    walk(node.right)
    print(node.value)
    walk(node.left)

left = TreeNode(${b}, TreeNode(${d}), TreeNode(${e}))
right = TreeNode(${c}, None, TreeNode(${f}))
walk(TreeNode(${r}, left, right))`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-binary-tree-1-stack-walk",
    prompt: predict,
    ...varying(
      [7, 18, 29, 31, 42, 53],
      (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39), int(40, 49), int(50, 59)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `pop() mengambil node yang paling akhir masuk, jadi list ini stack, bukan queue. Anak kanan ${c} masuk terakhir dan diambil dulu, beserta seluruh subtree-nya (${f}, lalu ${e}). Baru setelah itu ${b} dan ${d}. Urutan per tingkat hanya didapat kalau node diambil dari depan.`,
          en: `pop() takes the node that was added last, so this list is a stack, not a queue. The right child ${c} is added last and taken first, with its whole subtree (${f}, then ${e}). Only after that come ${b} and ${d}. You get level order only when nodes are taken from the front.`,
        },
        task: {
          type: "output",
          code: `${helpers}
left = TreeNode(${b}, TreeNode(${d}))
right = TreeNode(${c}, TreeNode(${e}), TreeNode(${f}))
stack = [TreeNode(${r}, left, right)]
while stack:
    node = stack.pop()
    print(node.value)
    if node.left is not None:
        stack.append(node.left)
    if node.right is not None:
        stack.append(node.right)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-binary-tree-1-follow-path",
    prompt: {
      id: "Program ini turun dari akar mengikuti huruf di string: R ke kanan, L ke kiri. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program goes down from the root by following the letters in a string: R goes right, L goes left. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [64, 71, 85, 93, 17],
      (int) => [int(60, 69), int(70, 79), int(80, 89), int(90, 99), int(10, 19)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Dari akar ${r}: L menuju ${b}, R menuju ${d}, lalu L menuju ${e}. depth naik satu setiap melewati satu edge, jadi node ${e} punya depth 3, walaupun ia node keempat di jalur itu.`,
          en: `From the root ${r}: L leads to ${b}, R leads to ${d}, then L leads to ${e}. depth grows by one for every edge, so node ${e} has depth 3, although it is the fourth node on that path.`,
        },
        task: {
          type: "trace",
          code: `${helpers}
d = TreeNode(${d}, TreeNode(${e}))
b = TreeNode(${b}, None, d)
node = TreeNode(${r}, b, TreeNode(${c}))
depth = 0
seen = node.value
for step in "LRL":
    node = node.left if step == "L" else node.right
    depth += 1
    seen = node.value
print(seen, depth)`,
          checkpoints: [
            { line: 15, visit: 1, variables: ["depth", "seen"] },
            { line: 15, visit: 2, variables: ["depth", "seen"] },
            { line: 15, visit: 3, variables: ["depth", "seen"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-binary-tree-1-open-calls",
    prompt: {
      id: "path dipakai untuk mencatat node yang pemanggilannya belum selesai. Isi nilai path tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "path records the nodes whose calls are not finished yet. Fill in path right after the given line has run. Write a list like [1, 2].",
    },
    explanation: {
      id: "Baris path.append menambah node saat pemanggilan mulai, dan path.pop() membuangnya saat selesai. Jadi path selalu berisi jalur dari akar ke node sekarang. Setelah 40 dan 20 selesai, keduanya sudah hilang ketika 30 masuk. Panjang path dikurangi 1 adalah depth node sekarang.",
      en: "The path.append line adds a node when its call starts, and path.pop() removes it when the call ends. So path always holds the way from the root to the current node. After 40 and 20 finish, both are gone when 30 is added. The length of path minus 1 is the depth of the current node.",
    },
    task: {
      type: "trace",
      code: `${helpers}
path = []

def walk(node):
    if node is None:
        return
    path.append(node.value)
    walk(node.left)
    walk(node.right)
    path.pop()

left = TreeNode(20, TreeNode(40))
walk(TreeNode(10, left, TreeNode(30)))`,
      checkpoints: [
        { line: 12, visit: 3, variables: ["path"] },
        { line: 15, visit: 1, variables: ["path"] },
        { line: 12, visit: 4, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "python-binary-tree-1-depth-height",
    prompt: {
      id: "TreeNode(value, left, right) membuat node, dan anak yang tidak ditulis bernilai None. Depth dan height dihitung dalam edge. Berapa depth node Z dan height node Q?",
      en: "TreeNode(value, left, right) creates a node, and an omitted child is None. Depth and height are counted in edges. What are the depth of node Z and the height of node Q?",
    },
    code: `root = TreeNode("P",
    TreeNode("Q", TreeNode("S"), TreeNode("T", TreeNode("V"))),
    TreeNode("R", TreeNode("U", None, TreeNode("W", TreeNode("Z")))))`,
    choices: [
      {
        prompt: { id: "Depth node Z", en: "Depth of node Z" },
        options: [
          { id: "3", en: "3" },
          { id: "5", en: "5" },
          { id: "4", en: "4" },
          { id: "8", en: "8" },
        ],
      },
      {
        prompt: { id: "Height node Q", en: "Height of node Q" },
        options: [
          { id: "2", en: "2" },
          { id: "1", en: "1" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "Depth Z dihitung dari akar: P, R, U, W, Z dihubungkan oleh 4 edge. Height Q dihitung ke bawah sampai leaf terjauh: Q ke T lalu T ke V, jadi 2. Kalau menghitung node, bukan edge, hasilnya kelebihan satu.",
      en: "The depth of Z is counted from the root: P, R, U, W, Z are joined by 4 edges. The height of Q is counted down to the farthest leaf: Q to T and T to V, so 2. Counting nodes instead of edges gives one too many.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "python-binary-tree-1-memory-use",
    prompt: {
      id: "Tree ini ditelusuri dengan dua cara: per tingkat memakai queue, dan dengan fungsi rekursif yang langsung kembali saat node None. Seberapa banyak yang harus disimpan? TreeNode(value, left, right) membuat node, dan anak yang tidak ditulis bernilai None.",
      en: "This tree is walked in two ways: level by level with a queue, and with a recursive function that returns at once for a None node. How much has to be stored? TreeNode(value, left, right) creates a node, and an omitted child is None.",
    },
    code: `root = TreeNode(1,
    TreeNode(2, TreeNode(4), TreeNode(5)),
    TreeNode(3, TreeNode(6, TreeNode(8, TreeNode(9))), TreeNode(7)))`,
    choices: [
      {
        prompt: { id: "Isi queue paling banyak, dilihat di akhir setiap putaran", en: "Largest queue size, checked at the end of each round" },
        options: [
          { id: "4", en: "4" },
          { id: "2", en: "2" },
          { id: "5", en: "5" },
          { id: "9", en: "9" },
        ],
      },
      {
        prompt: { id: "Paling banyak pemanggilan untuk node (bukan None) yang belum selesai bersamaan", en: "Most calls for nodes (not None) unfinished at the same time" },
        options: [
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "5", en: "5" },
          { id: "9", en: "9" },
        ],
      },
    ],
    explanation: {
      id: "Setelah node 3 diproses, queue berisi 4, 5, 6, 7, jadi 4. Recursion hanya menyimpan satu jalur: paling dalam 1, 3, 6, 8, 9, jadi 5 pemanggilan. Queue mengikuti lebar tree, sedangkan recursion mengikuti tingginya.",
      en: "After node 3 is processed the queue holds 4, 5, 6 and 7, so 4. Recursion only keeps one path: the deepest is 1, 3, 6, 8, 9, so 5 calls. The queue follows the width of the tree, while recursion follows its height.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "python-binary-tree-1-fix-level-order",
    prompt: {
      id: "level_order(root) seharusnya mengembalikan value dari atas ke bawah, kiri ke kanan, tetapi urutannya salah. Cari dan perbaiki bugnya. Tree kosong menghasilkan list kosong.",
      en: "level_order(root) should return the values from top to bottom, left to right, but the order is wrong. Find and fix the bug. An empty tree gives an empty list.",
    },
    starter: `${helpers}
def level_order(root):
    result = []
    if root is None:
        return result
    queue = [root]
    while queue:
        node = queue.pop()
        result.append(node.value)
        if node.left is not None:
            queue.append(node.left)
        if node.right is not None:
            queue.append(node.right)
    return result`,
    solution: `from collections import deque

${helpers}
def level_order(root):
    result = []
    if root is None:
        return result
    queue = deque([root])
    while queue:
        node = queue.popleft()
        result.append(node.value)
        if node.left is not None:
            queue.append(node.left)
        if node.right is not None:
            queue.append(node.right)
    return result`,
    explanation: {
      id: "pop() mengambil dari belakang, jadi list itu berperilaku sebagai stack. Queue harus diambil dari depan. popleft() pada deque melakukannya dengan cepat, dan pop(0) pada list juga benar, hanya lebih mahal.",
      en: "pop() takes from the back, so the list behaves as a stack. A queue must be read from the front. popleft() on a deque does that fast, and pop(0) on a list is also correct, only more costly.",
    },
    task: {
      type: "code",
      tests: [
        { call: "level_order(TreeNode(1, TreeNode(2), TreeNode(3)))", expected: "[1, 2, 3]" },
        { call: "level_order(TreeNode(1, TreeNode(2, TreeNode(4)), TreeNode(3)))", expected: "[1, 2, 3, 4]" },
        { call: "level_order(None)", expected: "[]", hidden: true },
        { call: "level_order(TreeNode(6))", expected: "[6]", hidden: true },
        { call: "level_order(TreeNode(5, TreeNode(4, None, TreeNode(2)), TreeNode(8, TreeNode(7), TreeNode(9))))", expected: "[5, 4, 8, 2, 7, 9]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-binary-tree-1-value-at-path",
    prompt: {
      id: "Lengkapi value_at(root, path). path berisi huruf L (ke kiri) dan R (ke kanan), dibaca dari akar. Kembalikan value node tujuan. path kosong berarti akar. Jika jalurnya keluar dari tree, atau tree kosong, kembalikan -1. Semua value ≥ 0.",
      en: "Complete value_at(root, path). path holds the letters L (go left) and R (go right), read from the root. Return the value of the node you reach. An empty path means the root. If the path leaves the tree, or the tree is empty, return -1. All values are ≥ 0.",
    },
    starter: `${helpers}
def value_at(root, path):
    pass`,
    solution: `${helpers}
def value_at(root, path):
    node = root
    for step in path:
        if node is None:
            return -1
        node = node.left if step == "L" else node.right
    return -1 if node is None else node.value`,
    explanation: {
      id: "Pindahkan referensi satu edge untuk setiap huruf. Periksa None sebelum membaca anak, dan periksa sekali lagi setelah loop, karena langkah terakhir juga bisa berakhir di tempat kosong.",
      en: "Move the reference one edge for every letter. Check for None before reading a child, and check once more after the loop, because the last step can also end on an empty spot.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'value_at(TreeNode(1, TreeNode(2), TreeNode(3)), "R")', expected: "3" },
        { call: 'value_at(TreeNode(1, TreeNode(2, None, TreeNode(4))), "LR")', expected: "4" },
        { call: 'value_at(TreeNode(9), "")', expected: "9", hidden: true },
        { call: 'value_at(TreeNode(9), "L")', expected: "-1", hidden: true },
        { call: 'value_at(TreeNode(1, TreeNode(2)), "RLL")', expected: "-1", hidden: true },
        { call: 'value_at(None, "")', expected: "-1", hidden: true },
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
          id: "Bayangkan bagan pertandingan atau folder di komputer. Ada satu titik paling atas, lalu setiap titik bisa bercabang ke bawah. Itulah tree.\n\nDi binary tree, setiap node punya paling banyak dua anak: `left` dan `right`. Node paling atas disebut root. Node tanpa anak disebut leaf. Anak yang tidak ada ditulis `None`.\n\nDi Python, node biasanya dibuat dengan class kecil yang mengisi `value`, `left`, dan `right` di `__init__`. Anak beserta semua keturunannya membentuk subtree, dan subtree itu juga sebuah tree.",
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

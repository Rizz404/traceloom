import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bst-2" };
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

const preorder = `
def preorder(root):
    if root is None:
        return []
    return [root.value] + preorder(root.left) + preorder(root.right)
`;

const questions: Question[] = [
  {
    ...base,
    id: "python-bst-2-hidden-violation",
    prompt: {
      id: "Dalam BST, semua value di subtree kiri lebih kecil dari node, dan semua value di subtree kanan lebih besar. TreeNode(value, left, right) membuat node. Apakah tree ini BST yang valid, dan mengapa?",
      en: "In a BST, every value in the left subtree is smaller than the node, and every value in the right subtree is larger. TreeNode(value, left, right) creates a node. Is this tree a valid BST, and why?",
    },
    code: `root = TreeNode(20,
    TreeNode(10, None, TreeNode(25)),
    TreeNode(30))`,
    choices: [
      {
        prompt: { id: "Jawaban", en: "Answer" },
        options: [
          { id: "Valid, karena setiap anak cocok dengan induk langsungnya", en: "Valid, because every child fits its direct parent" },
          { id: "Tidak valid, karena 25 berada di subtree kiri dari 20", en: "Invalid, because 25 is in the left subtree of 20" },
          { id: "Tidak valid, karena 10 hanya punya satu anak", en: "Invalid, because 10 has only one child" },
          { id: "Tidak valid, karena 30 tidak punya anak", en: "Invalid, because 30 has no children" },
        ],
      },
    ],
    explanation: {
      id: "25 memang lebih besar dari induknya, 10, tetapi ia juga berada di kiri 20 dan harus lebih kecil dari 20. Aturan BST berlaku untuk seluruh subtree, bukan hanya anak langsung.",
      en: "25 is larger than its parent 10, but it is also on the left of 20 and must be smaller than 20. The BST rule covers whole subtrees, not only direct children.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-bst-2-remove-min",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "remove_min berjalan terus ke kiri sampai node 3, yang tidak punya anak kiri. Node itu diganti anak kanannya, 4, sehingga 4 tidak ikut hilang. Inorder sisanya 4, 7, 11.",
      en: "remove_min keeps going left until node 3, which has no left child. That node is replaced by its right child, 4, so 4 is not lost. The inorder of what remains is 4, 7, 11.",
    },
    task: {
      type: "output",
      code: `${helpers}
def remove_min(node):
    if node.left is None:
        return node.right
    node.left = remove_min(node.left)
    return node

def show(node):
    if node is None:
        return
    show(node.left)
    print(node.value)
    show(node.right)

root = TreeNode(7, TreeNode(3, None, TreeNode(4)), TreeNode(11))
root = remove_min(root)
show(root)`,
    },
  },
  {
    ...base,
    id: "python-bst-2-validate",
    prompt: {
      id: "Lengkapi is_valid(root) agar mengembalikan True jika tree adalah BST: semua value di subtree kiri lebih kecil dari node, dan semua value di subtree kanan lebih besar, di setiap node. Value yang sama tidak diperbolehkan. Tree kosong valid.",
      en: "Complete is_valid(root) so it returns True when the tree is a BST: at every node, all values in the left subtree are smaller and all values in the right subtree are larger. Equal values are not allowed. An empty tree is valid.",
    },
    starter: `${helpers}
def is_valid(root):
    pass`,
    solution: `${helpers}
def is_valid(root, low=float("-inf"), high=float("inf")):
    if root is None:
        return True
    if not low < root.value < high:
        return False
    return is_valid(root.left, low, root.value) and is_valid(root.right, root.value, high)`,
    explanation: {
      id: "Setiap node harus berada dalam batas yang diwariskan dari semua leluhurnya. Turun ke kiri memperketat batas atas, turun ke kanan memperketat batas bawah. Memeriksa anak langsung saja melewatkan pelanggaran yang lebih dalam.",
      en: "Every node has to stay inside the bounds inherited from all its ancestors. Going left tightens the upper bound, going right tightens the lower bound. Checking direct children only misses deeper violations.",
    },
    task: {
      type: "code",
      tests: [
        { call: "is_valid(TreeNode(5, TreeNode(3), TreeNode(8)))", expected: "True" },
        { call: "is_valid(TreeNode(5, TreeNode(6)))", expected: "False" },
        { call: "is_valid(None)", expected: "True", hidden: true },
        { call: "is_valid(TreeNode(5, TreeNode(5)))", expected: "False", hidden: true },
        { call: "is_valid(TreeNode(8, TreeNode(3), TreeNode(12, TreeNode(7))))", expected: "False", hidden: true },
        { call: "is_valid(TreeNode(0, TreeNode(-9, None, TreeNode(-4)), TreeNode(4)))", expected: "True", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bst-2-successor-trace",
    prompt: {
      id: "Program ini menghapus akar yang punya dua anak dengan memakai successor (value terkecil di subtree kanan). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program deletes a root with two children by using the successor (the smallest value in the right subtree). Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Dari anak kanan 70, loop berjalan ke kiri: 60, lalu 55. 55 tidak punya anak kiri, jadi ia successor. Value-nya disalin ke akar, dan anak kanannya, 57, menggantikan tempatnya di bawah 60.",
      en: "From the right child 70 the loop goes left: 60, then 55. 55 has no left child, so it is the successor. Its value is copied to the root, and its right child, 57, takes its place under 60.",
    },
    task: {
      type: "trace",
      code: `${helpers}
mid = TreeNode(60, TreeNode(55, None, TreeNode(57)))
root = TreeNode(50, TreeNode(40), TreeNode(70, mid))
parent = root
current = root.right
above = parent.value
below = current.value
while current.left is not None:
    parent = current
    current = current.left
    above = parent.value
    below = current.value
root.value = current.value
parent.left = current.right
print(root.value, parent.value, parent.left.value)`,
      checkpoints: [
        { line: 17, visit: 1, variables: ["above", "below"] },
        { line: 17, visit: 2, variables: ["above", "below"] },
      ],
    },
  },
  {
    ...base,
    id: "python-bst-2-delete-root",
    prompt: {
      id: "Angka 30, 20, 50, 40, 60, 45 dimasukkan berurutan ke BST kosong. Lalu 30 dihapus dengan cara ini: node diisi value successor (value terkecil di subtree kanan), kemudian node successor dihapus. Apa urutan preorder setelahnya?",
      en: "The numbers 30, 20, 50, 40, 60, 45 are inserted in order into an empty BST. Then 30 is deleted this way: the node takes the value of its successor (the smallest value in the right subtree), and the successor node is removed. What is the preorder afterwards?",
    },
    choices: [
      {
        prompt: { id: "Preorder", en: "Preorder" },
        options: [
          { id: "20, 50, 40, 45, 60", en: "20, 50, 40, 45, 60" },
          { id: "40, 20, 50, 60", en: "40, 20, 50, 60" },
          { id: "40, 20, 50, 45, 60", en: "40, 20, 50, 45, 60" },
          { id: "40, 20, 45, 50, 60", en: "40, 20, 45, 50, 60" },
        ],
      },
    ],
    explanation: {
      id: "Successor dari 30 adalah 40. Node 40 punya anak kanan 45, yang naik menggantikannya sebagai anak kiri 50. Melupakan anak itu membuat 45 hilang.",
      en: "The successor of 30 is 40. Node 40 has a right child 45, which moves up to replace it as the left child of 50. Forgetting that child loses 45.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-bst-2-delete",
    prompt: {
      id: "Lengkapi remove(root, value) pada BST tanpa value ganda, lalu kembalikan akarnya. Leaf dilepas. Node dengan satu anak diganti anaknya. Node dengan dua anak diisi value successor (terkecil di subtree kanan), lalu successor dihapus. Jika value tidak ada, tree tidak berubah. preorder hanya untuk memeriksa bentuk tree.",
      en: "Complete remove(root, value) for a BST without duplicates and return its root. A leaf is dropped. A node with one child is replaced by that child. A node with two children takes the value of its successor (the smallest in the right subtree), and the successor is then removed. If value is not there, the tree stays the same. preorder is only used to check the shape.",
    },
    starter: `${helpers}${preorder}
def remove(root, value):
    return root`,
    solution: `${helpers}${preorder}
def remove(root, value):
    if root is None:
        return None
    if value < root.value:
        root.left = remove(root.left, value)
    elif value > root.value:
        root.right = remove(root.right, value)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        successor = root.right
        while successor.left is not None:
            successor = successor.left
        root.value = successor.value
        root.right = remove(root.right, successor.value)
    return root`,
    explanation: {
      id: "Cari node dengan perbandingan, lalu tangani tiga kasus. Mengembalikan anak yang ada sekaligus menangani leaf dan node dengan satu anak. Untuk dua anak, salin successor lalu hapus successor dari subtree kanan.",
      en: "Find the node by comparing, then handle the three cases. Returning the existing child covers both a leaf and a node with one child. For two children, copy the successor and then remove it from the right subtree.",
    },
    task: {
      type: "code",
      tests: [
        { call: "preorder(remove(TreeNode(5, TreeNode(3), TreeNode(8)), 3))", expected: "[5, 8]" },
        { call: "preorder(remove(TreeNode(5, TreeNode(3), TreeNode(8, TreeNode(6))), 8))", expected: "[5, 3, 6]" },
        { call: "preorder(remove(None, 1))", expected: "[]", hidden: true },
        { call: "preorder(remove(TreeNode(4), 4))", expected: "[]", hidden: true },
        { call: "preorder(remove(TreeNode(5, TreeNode(3)), 9))", expected: "[5, 3]", hidden: true },
        {
          call: "preorder(remove(TreeNode(60, TreeNode(15), TreeNode(90, TreeNode(70, None, TreeNode(75)), TreeNode(95))), 60))",
          expected: "[70, 15, 90, 75, 95]",
          hidden: true,
        },
        { call: "preorder(remove(TreeNode(5, TreeNode(3, TreeNode(2), TreeNode(4)), TreeNode(8)), 3))", expected: "[5, 4, 2, 8]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bst-2-unlink",
    prompt: predict,
    ...varying(
      [44, 17, 66],
      (int) => [int(40, 59), int(10, 39), int(60, 99)],
      ([r, low, high]) => ({
        explanation: {
          id: `Baris target = None hanya mengubah variabel target, bukan field di tree, jadi ${low} masih terpasang. Baris root.right = target memberi None ke field milik root, sehingga ${high} lepas. Menghapus node berarti mengubah sambungan di induknya.`,
          en: `The line target = None only changes the variable target, not a field in the tree, so ${low} is still attached. The line root.right = target gives None to a field of the root, so ${high} comes off. Removing a node means changing the link in its parent.`,
        },
        task: {
          type: "output",
          code: `${helpers}
def show(t):
    if t is None:
        return
    show(t.left)
    print(t.value)
    show(t.right)

root = TreeNode(${r}, TreeNode(${low}), TreeNode(${high}))
target = root.left
target = None
root.right = target
show(root)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-2-open-slot",
    prompt: { id: "TreeNode(value, left, right) membuat node, dan anak yang tidak ditulis bernilai None. Tree ini BST. Satu node baru akan dipasang, dan tree harus tetap BST.", en: "TreeNode(value, left, right) creates a node, and an omitted child is None. This tree is a BST. One new node is going to be attached, and the tree must stay a BST." },
    code: `root = TreeNode(50,
    TreeNode(25, None, TreeNode(35)),
    TreeNode(80))`,
    choices: [
      {
        prompt: { id: "Value yang boleh menjadi anak kanan dari 35", en: "A value allowed as the right child of 35" },
        options: [
          { id: "45", en: "45" },
          { id: "30", en: "30" },
          { id: "55", en: "55" },
          { id: "85", en: "85" },
        ],
      },
      {
        prompt: { id: "Semua value v yang boleh menjadi anak kiri dari 80", en: "All values v allowed as the left child of 80" },
        options: [
          { id: "v < 80", en: "v < 80" },
          { id: "25 < v < 80", en: "25 < v < 80" },
          { id: "50 < v < 80", en: "50 < v < 80" },
          { id: "v > 35", en: "v > 35" },
        ],
      },
    ],
    explanation: { id: "Anak kanan 35 berada di kiri 50 dan di kanan 35, jadi harus di antara 35 dan 50: 45. Anak kiri 80 berada di kanan 50 dan di kiri 80, jadi 50 < v < 80. Melupakan batas dari leluhur adalah kesalahannya.", en: "The right child of 35 is left of 50 and right of 35, so it must lie between 35 and 50: 45. The left child of 80 is right of 50 and left of 80, so 50 < v < 80. Forgetting the bound from an ancestor is the mistake." },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "python-bst-2-bounds-trace",
    prompt: { id: "Program ini memeriksa apakah tree adalah BST dengan membawa batas low dan high. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.", en: "This program checks whether a tree is a BST by carrying the bounds low and high. Fill in the variables right after the given line has run, for the call that runs it." },
    ...varying(
      [56, 21, 38, 75, 41],
      (int) => [int(50, 59), int(20, 29), int(30, 39), int(70, 79), int(40, 49)],
      ([r, a, b, c, d]) => ({
        explanation: {
          id: `Batas diwariskan ke bawah. Node ${b} harus ada di antara ${a} dan ${r}, dan itu benar. Node ${d} harus ada di antara ${r} dan ${c}. Ia lebih kecil dari induknya ${c}, tetapi tidak lebih besar dari ${r}, jadi ok bernilai False.`,
          en: `The bounds are passed down. Node ${b} must lie between ${a} and ${r}, and it does. Node ${d} must lie between ${r} and ${c}. It is smaller than its parent ${c}, but not larger than ${r}, so ok is False.`,
        },
        task: {
          type: "trace",
          code: `${helpers}
def check(t, low, high):
    if t is None:
        return True
    ok = low < t.value < high
    return ok and check(t.left, low, t.value) and check(t.right, t.value, high)

a = TreeNode(${a}, None, TreeNode(${b}))
c = TreeNode(${c}, TreeNode(${d}))
print(check(TreeNode(${r}, a, c), 0, 100))`,
          checkpoints: [
            { line: 10, visit: 3, variables: ["low", "high", "ok"] },
            { line: 10, visit: 4, variables: ["low", "high", "ok"] },
            { line: 10, visit: 5, variables: ["low", "high", "ok"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-2-predecessor",
    prompt: { id: "Penghapusan juga bisa memakai predecessor: value terbesar di subtree kiri. Program ini menghapus akar dengan cara itu. Tulis semua output program, satu baris per perintah cetak.", en: "Deletion can also use the predecessor: the largest value in the left subtree. This program deletes the root that way. Write everything the program prints, one line per print statement." },
    ...varying(
      [51, 24, 37, 28, 72],
      (int) => [int(50, 59), int(20, 25), int(30, 39), int(26, 29), int(70, 79)],
      ([r, a, b, c, d]) => ({
        explanation: {
          id: `Yang dipakai adalah value terbesar di subtree kiri: dari ${a} ke kanan sampai ${b}. Value itu disalin ke akar. Anak kiri milik node ${b}, yaitu ${c}, naik menjadi anak kanan ${a}. Preorder-nya ${b}, ${a}, ${c}, ${d}.`,
          en: `The value used is the largest in the left subtree: from ${a} go right to ${b}. That value is copied to the root. The left child of node ${b}, which is ${c}, moves up to be the right child of ${a}. The preorder is ${b}, ${a}, ${c}, ${d}.`,
        },
        task: {
          type: "output",
          code: `${helpers}
def show(t):
    if t is None:
        return
    print(t.value)
    show(t.left)
    show(t.right)

a = TreeNode(${a}, None, TreeNode(${b}, TreeNode(${c})))
root = TreeNode(${r}, a, TreeNode(${d}))
parent = root
current = root.left
while current.right is not None:
    parent = current
    current = current.right
root.value = current.value
parent.right = current.left
show(root)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-2-inorder-check",
    prompt: { id: "Program ini memeriksa tree lewat traversal inorder dan menghitung berapa kali urutannya tidak naik. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.", en: "This program checks a tree with an inorder traversal and counts how often the order does not rise. Fill in the variables right after the given line has run." },
    ...varying(
      [52, 37, 61, 78],
      (int) => [int(50, 59), int(30, 39), int(60, 69), int(70, 79)],
      ([r, a, b, c]) => ({
        explanation: {
          id: `Inorder pada BST yang valid selalu naik. Urutannya di sini ${a}, ${b}, ${r}, ${c}. Turunnya baru terlihat saat akar ${r} dibandingkan dengan ${b}, walaupun node yang salah tempat adalah ${b}. Karena itu bad menjadi 1.`,
          en: `The inorder of a valid BST always rises. Here it is ${a}, ${b}, ${r}, ${c}. The drop only shows when the root ${r} is compared with ${b}, although the misplaced node is ${b}. So bad becomes 1.`,
        },
        task: {
          type: "trace",
          code: `${helpers}
prev = -1
bad = 0

def walk(t):
    global prev, bad
    if t is None:
        return
    walk(t.left)
    if t.value <= prev:
        bad += 1
    prev = t.value
    walk(t.right)

a = TreeNode(${a}, None, TreeNode(${b}))
walk(TreeNode(${r}, a, TreeNode(${c})))
print(bad)`,
          checkpoints: [
            { line: 17, visit: 2, variables: ["prev", "bad"] },
            { line: 17, visit: 3, variables: ["prev", "bad"] },
            { line: 17, visit: 4, variables: ["prev", "bad"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-2-delete-reinsert",
    prompt: { id: "Angka 60, 35, 80, 15, 45 dimasukkan berurutan ke BST kosong. Lalu 35 dihapus dengan memakai successor, yaitu value terkecil di subtree kanannya. Setelah itu 35 dimasukkan lagi. Di mana 35 sekarang?", en: "The numbers 60, 35, 80, 15, 45 are inserted in order into an empty BST. Then 35 is deleted using its successor, the smallest value in its right subtree. After that 35 is inserted again. Where is 35 now?" },
    choices: [
      {
        prompt: { id: "Posisi 35", en: "Position of 35" },
        options: [
          { id: "Anak kanan dari 15", en: "Right child of 15" },
          { id: "Anak kiri dari 60", en: "Left child of 60" },
          { id: "Anak kiri dari 45", en: "Left child of 45" },
          { id: "Anak kanan dari 45", en: "Right child of 45" },
        ],
      },
    ],
    explanation: { id: "Saat 35 dihapus, 45 naik menempati posisinya, dengan 15 sebagai anak kiri. 35 yang dimasukkan lagi lebih kecil dari 60 dan 45, tetapi lebih besar dari 15. Ia menjadi leaf baru, jadi menghapus lalu memasukkan lagi tidak mengembalikan bentuk semula.", en: "When 35 is deleted, 45 moves into its place, with 15 as its left child. The 35 inserted again is smaller than 60 and 45 but larger than 15. It becomes a new leaf, so deleting and inserting again does not restore the old shape." },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "python-bst-2-successor-above",
    prompt: { id: "Node target tidak punya subtree kanan. Dalam kasus itu successor-nya ada di atas: node terakhir tempat jalur dari akar belok ke kiri. Tulis semua output program, satu baris per perintah cetak.", en: "The target node has no right subtree. In that case its successor is higher up: the last node where the path from the root turns left. Write everything the program prints, one line per print statement." },
    ...varying(
      [58, 21, 41, 34, 38],
      (int) => [int(50, 59), int(20, 29), int(40, 45), int(30, 35), int(36, 39)],
      ([r, a, b, c, d]) => ({
        explanation: {
          id: `successor hanya berubah saat belok kiri, karena node itu lebih besar dari target. Di ${r} belok kiri, lalu di ${b} belok kiri lagi, yang lebih dekat. Belok kanan di ${a} dan ${c} tidak mengubahnya. Successor dari ${d} adalah ${b}, bukan induknya ${c}.`,
          en: `successor changes only on a left turn, because that node is larger than the target. The walk turns left at ${r}, then left again at ${b}, which is closer. The right turns at ${a} and ${c} do not change it. The successor of ${d} is ${b}, not its parent ${c}.`,
        },
        task: {
          type: "output",
          code: `${helpers}
c = TreeNode(${c}, None, TreeNode(${d}))
a = TreeNode(${a}, None, TreeNode(${b}, c))
node = TreeNode(${r}, a)
target = ${d}
successor = -1
while node.value != target:
    here = node.value
    if target < here:
        successor = here
        node = node.left
    else:
        node = node.right
    print(here, successor)
print(successor)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-2-next-larger",
    prompt: { id: "Lengkapi next_larger(root, value) agar mengembalikan value terkecil di BST yang lebih besar dari value. value belum tentu ada di tree. Semua value di tree ≥ 0. Jika tidak ada yang lebih besar, atau tree kosong, kembalikan -1.", en: "Complete next_larger(root, value) so it returns the smallest value in the BST that is larger than value. value may not be in the tree. All values in the tree are ≥ 0. If none is larger, or the tree is empty, return -1." },
    starter: `${helpers}
def next_larger(root, value):
    pass`,
    solution: `${helpers}
def next_larger(root, value):
    best = -1
    node = root
    while node is not None:
        if node.value > value:
            best = node.value
            node = node.left
        else:
            node = node.right
    return best`,
    explanation: { id: "Ikuti jalur pencarian dari akar. Jika value node lebih besar, simpan sebagai calon lalu ke kiri untuk mencari yang lebih kecil. Jika tidak, ke kanan. Cara ini juga benar saat value tidak ada di tree atau node-nya tidak punya subtree kanan.", en: "Follow the search path from the root. If the node value is larger, keep it as a candidate and go left to find a smaller one. Otherwise go right. This also works when value is not in the tree or its node has no right subtree." },
    task: {
      type: "code",
      tests: [
        { call: "next_larger(TreeNode(20, TreeNode(10), TreeNode(30)), 10)", expected: "20" },
        { call: "next_larger(TreeNode(50, TreeNode(30, TreeNode(20), TreeNode(40)), TreeNode(70, TreeNode(60))), 40)", expected: "50" },
        { call: "next_larger(None, 5)", expected: "-1", hidden: true },
        { call: "next_larger(TreeNode(20, TreeNode(10), TreeNode(30)), 30)", expected: "-1", hidden: true },
        { call: "next_larger(TreeNode(50, TreeNode(30, TreeNode(20), TreeNode(40)), TreeNode(70, TreeNode(60))), 55)", expected: "60", hidden: true },
        { call: "next_larger(TreeNode(50, TreeNode(30, TreeNode(20), TreeNode(40)), TreeNode(70, TreeNode(60))), 0)", expected: "20", hidden: true },
        { call: "next_larger(TreeNode(8, TreeNode(3, None, TreeNode(6, TreeNode(4)))), 6)", expected: "8", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bst-2-fix-trim",
    prompt: { id: "trim(root, low, high) seharusnya membuang semua node dengan value di luar low sampai high (batasnya ikut disimpan), lalu mengembalikan akar BST hasilnya. Sebagian node yang harus disimpan ikut hilang. Cari dan perbaiki bugnya. Jika tidak ada yang tersisa, hasilnya tree kosong. preorder hanya untuk memeriksa bentuk tree.", en: "trim(root, low, high) should remove every node whose value is outside low to high (the limits are kept), and return the root of the resulting BST. Some nodes that should stay are lost. Find and fix the bug. If nothing is left, the result is an empty tree. preorder is only used to check the shape." },
    starter: `${helpers}${preorder}
def trim(root, low, high):
    if root is None:
        return None
    if root.value < low or root.value > high:
        return None
    root.left = trim(root.left, low, high)
    root.right = trim(root.right, low, high)
    return root`,
    solution: `${helpers}${preorder}
def trim(root, low, high):
    if root is None:
        return None
    if root.value < low:
        return trim(root.right, low, high)
    if root.value > high:
        return trim(root.left, low, high)
    root.left = trim(root.left, low, high)
    root.right = trim(root.right, low, high)
    return root`,
    explanation: { id: "Node di bawah low memang harus dibuang, tetapi subtree kanannya berisi value yang lebih besar dan sebagian bisa masuk rentang. Jadi kembalikan hasil trim dari subtree kanan. Sebaliknya untuk node di atas high.", en: "A node below low must go, but its right subtree holds larger values and some of them may be in range. So return the trimmed right subtree. The reverse holds for a node above high." },
    task: {
      type: "code",
      tests: [
        { call: "preorder(trim(TreeNode(20, TreeNode(10), TreeNode(30)), 15, 35))", expected: "[20, 30]" },
        { call: "preorder(trim(TreeNode(10, TreeNode(4, TreeNode(2), TreeNode(8)), TreeNode(15)), 5, 20))", expected: "[10, 8, 15]" },
        { call: "preorder(trim(None, 1, 2))", expected: "[]", hidden: true },
        { call: "preorder(trim(TreeNode(20, TreeNode(10), TreeNode(30)), 40, 50))", expected: "[]", hidden: true },
        { call: "preorder(trim(TreeNode(50, TreeNode(30, TreeNode(20), TreeNode(40)), TreeNode(70, TreeNode(60))), 0, 100))", expected: "[50, 30, 20, 40, 70, 60]", hidden: true },
        { call: "preorder(trim(TreeNode(30, TreeNode(10), TreeNode(50, TreeNode(40), TreeNode(60))), 35, 45))", expected: "[40]", hidden: true },
        { call: "preorder(trim(TreeNode(50, TreeNode(30, TreeNode(20), TreeNode(40)), TreeNode(70, TreeNode(60))), 40, 60))", expected: "[50, 40, 60]", hidden: true },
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
          id: "Bayangkan setiap node menerima tiket yang berisi rentang angka yang boleh ia pakai. Root boleh berapa saja. Saat turun ke kiri, batas atas menjadi value induk. Saat turun ke kanan, batas bawah menjadi value induk.\n\nPython bisa menulis pemeriksaan ini sebagai `low < t.value < high`. Membandingkan node dengan anak langsungnya saja tidak cukup. Di program ini 7 cocok sebagai anak kanan 3, tetapi ia ada di kiri 6. Program mencetak `False`.",
          en: "Imagine every node gets a ticket with the range of numbers it may hold. The root may hold anything. Going left, the upper bound becomes the parent value. Going right, the lower bound becomes the parent value.\n\nPython can write this check as `low < t.value < high`. Comparing a node with its direct children only is not enough. In this program 7 fits as the right child of 3, but it is on the left of 6. The program prints `False`.",
        },
        code: `${helpers}
def valid(t, low, high):
    if t is None:
        return True
    if not low < t.value < high:
        return False
    return valid(t.left, low, t.value) and valid(t.right, t.value, high)

root = TreeNode(6, TreeNode(3, None, TreeNode(7)))
print(valid(root, float("-inf"), float("inf")))`,
      },
      {
        title: { id: "Minimum dan successor", en: "Minimum and successor" },
        body: {
          id: "Value terkecil ada di ujung paling kiri. Terus pindah ke `left` sampai tidak ada lagi.\n\nSuccessor adalah value berikutnya yang lebih besar. Jika node punya subtree kanan, successor-nya adalah minimum dari subtree itu: satu langkah ke kanan, lalu kiri terus. Node successor tidak pernah punya anak kiri.\n\nSuccessor berguna saat menghapus karena ia menjaga urutan. Ia lebih besar dari semua value di subtree kiri node yang dihapus. Ia juga lebih kecil dari semua value lain di subtree kanan. Jadi ia bisa menempati posisi itu tanpa melanggar aturan BST.\n\nContoh: node 20 punya anak kanan 30, dan 30 punya anak kiri 25. Successor dari 20 adalah 25, bukan 30. Jika 25 punya anak kanan, anak itu harus disambungkan ke 30 saat 25 dipindahkan.",
          en: "The smallest value is at the far left end. Keep moving to `left` until there is none.\n\nThe successor is the next larger value. If a node has a right subtree, its successor is the minimum of that subtree: one step right, then left all the way. The successor node never has a left child.\n\nThe successor is useful for deletion because it keeps the order. It is larger than every value in the left subtree of the removed node. It is also smaller than every other value in the right subtree. So it can take that position without breaking the BST rule.\n\nFor example, node 20 has the right child 30, and 30 has the left child 25. The successor of 20 is 25, not 30. If 25 has a right child, that child must be attached to 30 when 25 moves.",
        },
      },
      {
        title: { id: "Menghapus: tiga kasus", en: "Deleting: three cases" },
        body: {
          id: "Pertama, leaf: lepas saja. Kedua, satu anak: anak itu naik menggantikan node. Ketiga, dua anak: salin value successor ke node, lalu hapus successor dari subtree kanan. Karena successor paling banyak punya anak kanan, penghapusan kedua itu mudah.\n\nProgram ini menghapus root 5 yang punya dua anak. Successor-nya 8, jadi root menjadi 8 dan node 8 lama diganti anaknya, 9. Outputnya `8 3 9`.",
          en: "First, a leaf: just drop it. Second, one child: the child moves up to replace the node. Third, two children: copy the successor value into the node, then delete the successor from the right subtree. The successor has at most a right child, so that second deletion is easy.\n\nThis program deletes root 5, which has two children. Its successor is 8, so the root becomes 8 and the old node 8 is replaced by its child 9. The output is `8 3 9`.",
        },
        code: `${helpers}
root = TreeNode(5, TreeNode(3), TreeNode(8, None, TreeNode(9)))
successor = root.right
while successor.left is not None:
    successor = successor.left
root.value = successor.value
root.right = successor.right
print(root.value, root.left.value, root.right.value)`,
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
          id: "Validasi membawa batas. Penghapusan punya tiga kasus. Uji root, leaf, value yang tidak ada, dan successor yang punya anak kanan.\n\nSaat melakukan trace validasi, tulis rentang di samping setiap node sebelum memeriksanya. Misalnya root 10 punya rentang dari `-inf` sampai `inf`. Anak kirinya mendapat rentang `-inf` sampai 10, dan anak kanan dari node itu mendapat batas bawah baru, tetapi batas atas 10 tetap berlaku.\n\nSaat melakukan trace penghapusan, tentukan dulu kasusnya dengan menghitung anak dari node target. Baru setelah itu ubah gambarnya. Terakhir, baca inorder hasilnya. Jika tidak lagi urut menaik, ada langkah yang salah.",
          en: "Validation carries bounds. Deletion has three cases. Test the root, a leaf, a missing value and a successor with a right child.\n\nWhen you trace validation, write the range next to each node before you check it. For example, root 10 has the range from `-inf` to `inf`. Its left child gets `-inf` to 10, and the right child of that node gets a new lower bound, while the upper bound of 10 still holds.\n\nWhen you trace a deletion, first decide the case by counting the children of the target node. Only then change the drawing. Finally, read the result in inorder. If it is no longer ascending, one step is wrong.",
        },
      },
    ],
  },
  questions,
};

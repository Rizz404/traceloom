import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "binary-tree-2" };

const helpers = `class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right
`;

const questions: Question[] = [
  {
    ...base,
    id: "python-binary-tree-2-sizes",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Setiap node baru bisa menghitung ukurannya setelah kedua anaknya selesai. Jadi urutannya postorder: 7 (ukuran 1), 6 (ukuran 1), 8 (ukuran 2), lalu 5 (ukuran 4).",
      en: "A node can compute its size only after both children are done. So the order is postorder: 7 (size 1), 6 (size 1), 8 (size 2) and then 5 (size 4).",
    },
    task: {
      type: "output",
      code: `${helpers}
def size(node):
    if node is None:
        return 0
    total = 1 + size(node.left) + size(node.right)
    print(node.value, total)
    return total

root = TreeNode(5, TreeNode(7), TreeNode(8, TreeNode(6)))
size(root)`,
    },
  },
  {
    ...base,
    id: "python-binary-tree-2-best-path",
    prompt: {
      id: "Lengkapi best_path(root) agar mengembalikan jumlah value terbesar pada jalur dari akar ke sebuah leaf. Jalur harus berakhir di leaf (node tanpa anak). Value bisa negatif. Untuk tree kosong, kembalikan 0.",
      en: "Complete best_path(root) so it returns the largest sum of values on a path from the root to a leaf. The path must end at a leaf (a node without children). Values can be negative. Return 0 for an empty tree.",
    },
    starter: `${helpers}
def best_path(root):
    pass`,
    solution: `${helpers}
def best_path(root):
    if root is None:
        return 0
    if root.left is None:
        return root.value + best_path(root.right)
    if root.right is None:
        return root.value + best_path(root.left)
    return root.value + max(best_path(root.left), best_path(root.right))`,
    explanation: {
      id: "Node dengan satu anak harus meneruskan jalur ke anak itu. Kalau kamu mengambil max dari kedua sisi begitu saja, sisi None bernilai 0 dan mengalahkan anak yang negatif, padahal None bukan leaf.",
      en: "A node with one child has to continue the path into that child. If you just take the max of both sides, the None side is worth 0 and beats a negative child, although None is not a leaf.",
    },
    task: {
      type: "code",
      tests: [
        { call: "best_path(TreeNode(1, TreeNode(2), TreeNode(3)))", expected: "4" },
        { call: "best_path(TreeNode(5, TreeNode(4, TreeNode(1)), TreeNode(2)))", expected: "10" },
        { call: "best_path(None)", expected: "0", hidden: true },
        { call: "best_path(TreeNode(-8))", expected: "-8", hidden: true },
        { call: "best_path(TreeNode(1, TreeNode(-5)))", expected: "-4", hidden: true },
        { call: "best_path(TreeNode(-1, TreeNode(-2), TreeNode(-3)))", expected: "-3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-binary-tree-2-null-calls",
    prompt: {
      id: "work(n) membuat tree berbentuk rantai dengan n node, lalu mengunjunginya. Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds a tree shaped like a chain with n nodes and then visits it. Count only the print() calls when work(n) is called once. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "visit mencetak sekali per pemanggilan, termasuk untuk anak None. Ada n node dan n + 1 anak kosong, jadi totalnya 2n + 1. Untuk n = 7 hasilnya 15, dan tumbuhnya linear walaupun ada dua pemanggilan rekursif.",
      en: "visit prints once per call, including for None children. There are n nodes and n + 1 empty children, so the total is 2n + 1. For n = 7 that is 15, and the growth is linear even with two recursive calls.",
    },
    task: {
      type: "complexity",
      code: `${helpers}
def visit(node):
    print("visit")
    if node is None:
        return
    visit(node.left)
    visit(node.right)

def work(n):
    root = None
    for i in range(n):
        root = TreeNode(i, root)
    visit(root)`,
      call: "work(n)",
      n: 7,
      formula: "2n+1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "python-binary-tree-2-height-trace",
    prompt: {
      id: "height menghitung tinggi dalam jumlah node, jadi tree kosong bernilai 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "height counts in nodes, so an empty tree is 0. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    explanation: {
      id: "Baris h = 1 + max(l, r) pertama kali tercapai di node 7, leaf paling kiri, dengan l dan r bernilai 0. Lalu node 6, dengan r = 1. Berikutnya node 9, dan terakhir akar dengan l = 2 dan r = 1.",
      en: "The line h = 1 + max(l, r) is first reached at node 7, the leftmost leaf, with l and r both 0. Then comes node 6, with r = 1. Next is node 9, and last the root with l = 2 and r = 1.",
    },
    task: {
      type: "trace",
      code: `${helpers}
def height(node):
    if node is None:
        return 0
    l = height(node.left)
    r = height(node.right)
    h = 1 + max(l, r)
    return h

root = TreeNode(5, TreeNode(6, None, TreeNode(7)), TreeNode(9))
print(height(root))`,
      checkpoints: [
        { line: 12, visit: 1, variables: ["l", "r", "h"] },
        { line: 12, visit: 2, variables: ["l", "r", "h"] },
        { line: 12, visit: 4, variables: ["l", "r", "h"] },
      ],
    },
  },
  {
    ...base,
    id: "python-binary-tree-2-one-child",
    prompt: {
      id: "TreeNode(value, left, right) membuat node, dan anak yang tidak ditulis bernilai None. Apa yang dicetak program ini?",
      en: "TreeNode(value, left, right) creates a node, and an omitted child is None. What does this program print?",
    },
    code: `def f(t):
    if t is None:
        return 0
    only = 1 if (t.left is None) != (t.right is None) else 0
    return only + f(t.left) + f(t.right)

root = TreeNode(1,
    TreeNode(2, None, TreeNode(4, TreeNode(7))),
    TreeNode(3, TreeNode(5), TreeNode(6, TreeNode(8))))
print(f(root))`,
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
      id: "only bernilai 1 jika tepat satu anak bernilai None. Node 2, 4, dan 6 memenuhi syarat itu, jadi hasilnya 3. Node 1 dan 3 punya dua anak, sedangkan 5, 7, dan 8 tidak punya anak.",
      en: "only is 1 when exactly one child is None. Nodes 2, 4 and 6 match, so the result is 3. Nodes 1 and 3 have two children, while 5, 7 and 8 have none.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-binary-tree-2-symmetric",
    prompt: {
      id: "Lengkapi is_symmetric(root) agar mengembalikan True jika tree merupakan cermin dirinya sendiri: bentuk subtree kiri dan kanan saling mencerminkan, dan value di posisi yang berpasangan sama. Tree kosong dianggap simetris.",
      en: "Complete is_symmetric(root) so it returns True when the tree is a mirror of itself: the shapes of the left and right subtrees mirror each other, and values in paired positions are equal. An empty tree counts as symmetric.",
    },
    starter: `${helpers}
def is_symmetric(root):
    pass`,
    solution: `${helpers}
def mirrors(a, b):
    if a is None or b is None:
        return a is None and b is None
    return a.value == b.value and mirrors(a.left, b.right) and mirrors(a.right, b.left)

def is_symmetric(root):
    return root is None or mirrors(root.left, root.right)`,
    explanation: {
      id: "Buat fungsi yang membandingkan dua node sekaligus. Yang dipasangkan adalah kiri dengan kanan, dan kanan dengan kiri. Membandingkan list traversal saja tidak cukup, karena bentuk yang berbeda bisa memberi list yang sama.",
      en: "Write a function that compares two nodes at once. Pair left with right, and right with left. Comparing traversal lists alone is not enough, because different shapes can give the same list.",
    },
    task: {
      type: "code",
      tests: [
        { call: "is_symmetric(TreeNode(1, TreeNode(2), TreeNode(2)))", expected: "True" },
        { call: "is_symmetric(TreeNode(1, TreeNode(2), TreeNode(3)))", expected: "False" },
        { call: "is_symmetric(None)", expected: "True", hidden: true },
        { call: "is_symmetric(TreeNode(4))", expected: "True", hidden: true },
        { call: "is_symmetric(TreeNode(1, TreeNode(2, TreeNode(3)), TreeNode(2, TreeNode(3))))", expected: "False", hidden: true },
        { call: "is_symmetric(TreeNode(1, TreeNode(2, None, TreeNode(3)), TreeNode(2, TreeNode(3))))", expected: "True", hidden: true },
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
        code: `${helpers}
def size(t):
    if t is None:
        return 0
    return 1 + size(t.left) + size(t.right)

def height(t):
    if t is None:
        return 0
    return 1 + max(height(t.left), height(t.right))

root = TreeNode(1, TreeNode(2, TreeNode(3)), TreeNode(4))
print(size(root))
print(height(root))`,
      },
      {
        title: { id: "Jebakan satu anak", en: "The one-child trap" },
        body: {
          id: "Hati-hati saat pertanyaannya tentang leaf, misalnya kedalaman leaf terdekat. Node dengan satu anak bukan leaf. Sisi yang `None` tidak boleh dianggap sebagai jalur.\n\nDi program ini root hanya punya anak kiri. Rumus `1 + min(kiri, kanan)` memberi `1`, seolah root adalah leaf. Fungsi yang benar meneruskan ke anak yang ada dan memberi `2`.",
          en: "Be careful when the question is about leaves, such as the depth of the nearest leaf. A node with one child is not a leaf. The `None` side must not count as a path.\n\nIn this program the root only has a left child. The formula `1 + min(left, right)` gives `1`, as if the root were a leaf. The correct function continues into the existing child and gives `2`.",
        },
        code: `${helpers}
def nearest(t):
    if t is None:
        return 0
    if t.left is None:
        return 1 + nearest(t.right)
    if t.right is None:
        return 1 + nearest(t.left)
    return 1 + min(nearest(t.left), nearest(t.right))

print(nearest(TreeNode(1, TreeNode(2))))`,
      },
      {
        title: { id: "Membawa informasi ke bawah", en: "Carrying information down" },
        body: {
          id: "Kadang anak butuh tahu sesuatu dari leluhurnya, misalnya jumlah dari root sampai sini. Kirim lewat parameter. Informasi turun lewat argumen, dan hasil naik lewat return.\n\nUntuk membandingkan dua tree atau dua sisi, tulis fungsi dengan dua node sebagai parameter. Periksa dulu kasus salah satu `None`.\n\nSetiap node dikunjungi sekali, jadi waktunya O(n). Hati-hati memanggil `height` di setiap node: itu mengulang pekerjaan dan bisa menjadi O(n²).",
          en: "Sometimes a child needs to know something from its ancestors, such as the sum from the root to here. Send it as a parameter. Information goes down as arguments, and results come up as return values.\n\nTo compare two trees or two sides, write a function that takes two nodes. First handle the case where one is `None`.\n\nEvery node is visited once, so the time is O(n). Be careful about calling `height` at every node: it repeats work and can become O(n²).",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tiga pertanyaan: apa jawaban untuk `None`, apa yang diminta dari anak, dan bagaimana menggabungkannya. Uji tree kosong, satu node, dan tree yang berbentuk rantai.\n\nContoh cara berpikir untuk menjumlahkan semua value: tree kosong bernilai 0. Jawaban kiri dan kanan dianggap sudah benar. Gabungannya adalah value node sekarang ditambah kedua jawaban itu. Kamu tidak perlu membayangkan seluruh pemanggilan sekaligus.\n\nKesalahan yang sering terjadi adalah lupa memakai hasil yang dikembalikan anak. Memanggil fungsi untuk subtree tanpa menyimpan atau menggabungkan hasilnya tidak mengubah jawaban apa pun. Kesalahan lain adalah membaca atribut dari node yang `None` karena base case diletakkan terlalu bawah. Python lalu memberi `AttributeError`.",
          en: "Three questions: what is the answer for `None`, what do you ask the children, and how do you combine it. Test the empty tree, a single node and a tree shaped like a chain.\n\nAn example of this way of thinking for adding all values: an empty tree is 0. Trust that the left and right answers are correct. The combination is the value of the current node plus those two answers. You do not need to picture every call at once.\n\nA common mistake is not using the result that a child returns. Calling the function on a subtree without storing or combining the result changes nothing in the answer. Another mistake is reading an attribute of a `None` node because the base case comes too late. Python then raises `AttributeError`.",
        },
      },
    ],
  },
  questions,
};

import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "binary-tree-2" };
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
  {
    ...base,
    id: "python-binary-tree-2-lost-result",
    prompt: predict,
    ...varying(
      [8, 6, 3, 2, 7],
      (int) => [int(1, 9), int(5, 9), int(1, 4), int(1, 4), int(5, 9)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Baris total(node.left) memanggil anak kiri tetapi membuang hasilnya. Node di bawah tetap dikunjungi dan dicetak, tetapi jumlahnya tidak pernah naik lewat sisi kiri. Jadi node ${b} mencetak ${b + e}, dan akar mencetak ${r + c}.`,
          en: `The line total(node.left) calls the left child but throws the result away. The nodes there are still visited and printed, but their sum never travels up the left side. So node ${b} prints ${b + e}, and the root prints ${r + c}.`,
        },
        task: {
          type: "output",
          code: `${helpers}
def total(node):
    if node is None:
        return 0
    result = node.value
    total(node.left)
    result += total(node.right)
    print(node.value, result)
    return result

left = TreeNode(${b}, TreeNode(${d}), TreeNode(${e}))
total(TreeNode(${r}, left, TreeNode(${c})))`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-binary-tree-2-path-sums",
    prompt: predict,
    ...varying(
      [6, 7, 3, 1, 2, 5],
      (int) => [int(1, 9), int(5, 9), int(1, 4), int(1, 2), int(2, 3), int(4, 6)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `total membawa jumlah dari akar turun ke anak, dan hanya leaf yang mencetak. Jalurnya ${r} + ${b} + ${e}, lalu ${r} + ${b} + ${f}, lalu ${r} + ${c} + ${d}. Setiap cabang mendapat nilai total sendiri, jadi jalur sebelumnya tidak ikut terbawa.`,
          en: `total carries the sum from the root down to the children, and only leaves print. The paths are ${r} + ${b} + ${e}, then ${r} + ${b} + ${f}, then ${r} + ${c} + ${d}. Every branch gets its own value of total, so an earlier path is not carried along.`,
        },
        task: {
          type: "output",
          code: `${helpers}
def walk(node, total):
    if node is None:
        return
    total += node.value
    if node.left is None and node.right is None:
        print(total)
    walk(node.left, total)
    walk(node.right, total)

left = TreeNode(${b}, TreeNode(${e}), TreeNode(${f}))
right = TreeNode(${c}, None, TreeNode(${d}))
walk(TreeNode(${r}, left, right), 0)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-binary-tree-2-path-number",
    prompt: {
      id: "Setiap node berisi satu digit. Program membentuk angka dari akar ke bawah dan menyimpan angka di setiap leaf. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "Every node holds one digit. The program builds a number from the root downward and stores the number at every leaf. Fill in the variables right after the given line has run. Write a list like [1, 2].",
    },
    ...varying(
      [2, 5, 7, 9],
      (int) => [int(1, 3), int(4, 5), int(6, 7), int(8, 9)],
      ([r, b, c, d]) => ({
        explanation: {
          id: `Setiap turun, angka induk dikali 10 lalu ditambah digit anak. Leaf pertama adalah anak kiri akar, dengan angka ${10 * r + b}. Di bawah node ${c}, above bernilai ${10 * r + c}, jadi angka leaf-nya ${100 * r + 10 * c + d}. Digit ${b} dari sisi kiri tidak terbawa.`,
          en: `Going down, the parent number is multiplied by 10 and the child digit is added. The first leaf is the left child of the root, with number ${10 * r + b}. Below node ${c}, above is ${10 * r + c}, so that leaf has number ${100 * r + 10 * c + d}. The digit ${b} from the left side is not carried over.`,
        },
        task: {
          type: "trace",
          code: `${helpers}
found = []

def walk(node, above):
    if node is None:
        return
    number = above * 10 + node.value
    if node.left is None and node.right is None:
        found.append(number)
    walk(node.left, number)
    walk(node.right, number)

right = TreeNode(${c}, TreeNode(${d}))
walk(TreeNode(${r}, TreeNode(${b}), right), 0)
print(sum(found))`,
          checkpoints: [
            { line: 12, visit: 3, variables: ["above", "number"] },
            { line: 12, visit: 4, variables: ["above", "number"] },
            { line: 14, visit: 2, variables: ["found"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-binary-tree-2-diameter-trace",
    prompt: {
      id: "paths mencatat panjang jalur, dalam edge, yang berbelok di setiap node. Jawaban akhirnya adalah yang terbesar. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya. Tulis list seperti [1, 2].",
      en: "paths records the length, in edges, of the path that turns at each node. The final answer is the largest one. Fill in the variables right after the given line has run, for the call that runs it. Write a list like [1, 2].",
    },
    explanation: {
      id: "Jalur yang berbelok di sebuah node punya panjang l + r. Nilai terbesar, 4, ditemukan di anak kanan akar, bukan di akar, yang hanya punya l + r = 3. Return value tetap berupa tinggi, sedangkan jalurnya dicatat terpisah.",
      en: "A path that turns at a node has length l + r. The largest value, 4, is found at the right child of the root, not at the root, which only has l + r = 3. The return value stays the height, while the paths are recorded separately.",
    },
    task: {
      type: "trace",
      code: `${helpers}
paths = []

def height(node):
    if node is None:
        return 0
    l = height(node.left)
    r = height(node.right)
    paths.append(l + r)
    return 1 + max(l, r)

a = TreeNode(1, None, TreeNode(2))
b = TreeNode(3, TreeNode(4))
height(TreeNode(5, None, TreeNode(6, a, b)))
print(max(paths))`,
      checkpoints: [
        { line: 14, visit: 2, variables: ["l", "r", "paths"] },
        { line: 14, visit: 5, variables: ["l", "r", "paths"] },
        { line: 14, visit: 6, variables: ["l", "r", "paths"] },
      ],
    },
  },
  {
    ...base,
    id: "python-binary-tree-2-height-edges",
    prompt: {
      id: "Sekarang tinggi dihitung dalam edge: tree berisi satu node punya tinggi 0. TreeNode(value, left, right) membuat node, dan anak yang tidak ditulis bernilai None. Apa yang harus menggantikan X, dan berapa h(root) setelah diganti?",
      en: "Height is now counted in edges: a tree with one node has height 0. TreeNode(value, left, right) creates a node, and an omitted child is None. What must replace X, and what is h(root) after that?",
    },
    code: `def h(t):
    if t is None:
        return X
    return 1 + max(h(t.left), h(t.right))

root = TreeNode(4, TreeNode(8), TreeNode(5, None, TreeNode(6, TreeNode(2, TreeNode(9)))))`,
    choices: [
      {
        prompt: { id: "Pengganti X", en: "Replacement for X" },
        options: [
          { id: "-1", en: "-1" },
          { id: "0", en: "0" },
          { id: "1", en: "1" },
          { id: "None", en: "None" },
        ],
      },
      {
        prompt: { id: "h(root)", en: "h(root)" },
        options: [
          { id: "3", en: "3" },
          { id: "5", en: "5" },
          { id: "4", en: "4" },
          { id: "6", en: "6" },
        ],
      },
    ],
    explanation: {
      id: "Satu node harus memberi 0, yaitu 1 + max(X, X), jadi X = -1. Jalur terpanjang 4, 5, 6, 2, 9 punya 4 edge. Dengan X = 0 hasilnya 5, yaitu banyaknya node di jalur itu.",
      en: "A single node must give 0, which is 1 + max(X, X), so X = -1. The longest path 4, 5, 6, 2, 9 has 4 edges. With X = 0 the result is 5, the number of nodes on that path.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "python-binary-tree-2-null-max",
    prompt: {
      id: "biggest seharusnya mengembalikan value terbesar. TreeNode(value, left, right) membuat node, dan anak yang tidak ditulis bernilai None. Apa hasil kedua pemanggilan ini?",
      en: "biggest is meant to return the largest value. TreeNode(value, left, right) creates a node, and an omitted child is None. What do these two calls return?",
    },
    code: `def biggest(t):
    if t is None:
        return 0
    return max(t.value, biggest(t.left), biggest(t.right))

first = biggest(TreeNode(-7, TreeNode(-3, TreeNode(-8))))
second = biggest(TreeNode(-5, TreeNode(2), TreeNode(-1, TreeNode(6))))`,
    choices: [
      {
        prompt: { id: "first", en: "first" },
        options: [
          { id: "-3", en: "-3" },
          { id: "0", en: "0" },
          { id: "-7", en: "-7" },
          { id: "-8", en: "-8" },
        ],
      },
      {
        prompt: { id: "second", en: "second" },
        options: [
          { id: "0", en: "0" },
          { id: "2", en: "2" },
          { id: "6", en: "6" },
          { id: "-1", en: "-1" },
        ],
      },
    ],
    explanation: {
      id: "Anak None memberi 0, dan 0 lebih besar dari semua value negatif, jadi first bernilai 0 padahal tidak ada node berisi 0. second benar, 6, karena ada value positif. Bug ini hanya terlihat kalau semua value negatif.",
      en: "A None child gives 0, and 0 is larger than every negative value, so first is 0 although no node holds 0. second is correct, 6, because there is a positive value. The bug only shows when all values are negative.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "python-binary-tree-2-height-everywhere",
    prompt: {
      id: "work(n) membuat rantai n node, lalu memanggil height untuk setiap node. Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds a chain of n nodes and then calls height for every node. Count only the print() calls when work(n) is called once. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "height pada node teratas melewati n node, pada node berikutnya n - 1, dan seterusnya sampai 1. Totalnya n(n + 1) / 2, yaitu 28 untuk n = 7. Walaupun walk hanya mengunjungi setiap node sekali, height mengulang pekerjaan yang sama.",
      en: "height on the top node passes n nodes, on the next node n - 1, and so on down to 1. The total is n(n + 1) / 2, which is 28 for n = 7. Although walk visits every node only once, height repeats the same work.",
    },
    task: {
      type: "complexity",
      code: `${helpers}
def height(node):
    if node is None:
        return 0
    print("look")
    return 1 + max(height(node.left), height(node.right))

def walk(node):
    if node is None:
        return
    height(node)
    walk(node.left)
    walk(node.right)

def work(n):
    root = None
    for i in range(n):
        root = TreeNode(i, root)
    walk(root)`,
      call: "work(n)",
      n: 7,
      formula: "n*(n+1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "python-binary-tree-2-good-nodes",
    prompt: {
      id: "Sebuah node disebut baik jika value-nya tidak lebih kecil dari value mana pun pada jalur dari akar ke node itu. Akar selalu baik. Lengkapi count_good(root) agar mengembalikan banyaknya node baik. Value bisa negatif, dan tree kosong bernilai 0.",
      en: "A node is good when its value is not smaller than any value on the path from the root to it. The root is always good. Complete count_good(root) so it returns the number of good nodes. Values can be negative, and an empty tree gives 0.",
    },
    starter: `${helpers}
def count_good(root):
    pass`,
    solution: `${helpers}
def count_good(root, highest=float("-inf")):
    if root is None:
        return 0
    own = 1 if root.value >= highest else 0
    highest = max(highest, root.value)
    return own + count_good(root.left, highest) + count_good(root.right, highest)`,
    explanation: {
      id: "Bawa value terbesar sejauh ini turun sebagai parameter. Setiap node membandingkan dirinya dengan nilai itu, lalu meneruskan nilai terbesar yang baru. Membandingkan dengan induk langsung saja salah, karena leluhur yang lebih tinggi bisa lebih besar.",
      en: "Carry the largest value so far down as a parameter. Every node compares itself with it and passes on the new largest value. Comparing with the direct parent only is wrong, because a higher ancestor can be larger.",
    },
    task: {
      type: "code",
      tests: [
        { call: "count_good(TreeNode(3, TreeNode(1, TreeNode(3)), TreeNode(4, TreeNode(1), TreeNode(5))))", expected: "4" },
        { call: "count_good(TreeNode(9, TreeNode(1, TreeNode(5))))", expected: "1" },
        { call: "count_good(None)", expected: "0", hidden: true },
        { call: "count_good(TreeNode(-5))", expected: "1", hidden: true },
        { call: "count_good(TreeNode(2, TreeNode(2, TreeNode(2)), TreeNode(1)))", expected: "3", hidden: true },
        { call: "count_good(TreeNode(-3, TreeNode(-2), TreeNode(-4)))", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-binary-tree-2-fix-balanced",
    prompt: {
      id: "Tree disebut seimbang jika di setiap node, tinggi subtree kiri dan kanan berbeda paling banyak 1. is_balanced(root) kadang menjawab True untuk tree yang tidak seimbang. Cari dan perbaiki bugnya. Tree kosong seimbang.",
      en: "A tree is balanced when at every node the heights of the left and right subtrees differ by at most 1. is_balanced(root) sometimes returns True for a tree that is not balanced. Find and fix the bug. An empty tree is balanced.",
    },
    starter: `${helpers}
def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))

def is_balanced(root):
    if root is None:
        return True
    return abs(height(root.left) - height(root.right)) <= 1`,
    solution: `${helpers}
def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))

def is_balanced(root):
    if root is None:
        return True
    if abs(height(root.left) - height(root.right)) > 1:
        return False
    return is_balanced(root.left) and is_balanced(root.right)`,
    explanation: {
      id: "Kode awal hanya memeriksa akar. Dua sisi bisa sama tinggi padahal masing-masing berbentuk rantai. Syaratnya harus berlaku di setiap node, jadi periksa juga kedua subtree secara rekursif.",
      en: "The starting code only checks the root. Both sides can be equally tall while each is shaped like a chain. The condition must hold at every node, so check both subtrees recursively too.",
    },
    task: {
      type: "code",
      tests: [
        { call: "is_balanced(TreeNode(1, TreeNode(2), TreeNode(3)))", expected: "True" },
        { call: "is_balanced(TreeNode(1, TreeNode(2, TreeNode(3))))", expected: "False" },
        { call: "is_balanced(None)", expected: "True", hidden: true },
        { call: "is_balanced(TreeNode(1, TreeNode(2, TreeNode(4)), TreeNode(3)))", expected: "True", hidden: true },
        { call: "is_balanced(TreeNode(1, TreeNode(2, TreeNode(3, TreeNode(4))), TreeNode(5, None, TreeNode(6, None, TreeNode(7)))))", expected: "False", hidden: true },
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

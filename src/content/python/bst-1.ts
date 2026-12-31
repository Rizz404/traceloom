import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bst-1" };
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
    id: "python-bst-1-search-path",
    prompt: {
      id: "Program ini mencari 14 di sebuah BST (kiri lebih kecil, kanan lebih besar). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program searches for 14 in a BST (smaller to the left, larger to the right). Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "14 lebih besar dari 12 sehingga ke kanan, lebih kecil dari 17 sehingga ke kiri, dan ditemukan di node ketiga. Satu perbandingan membuang satu subtree penuh, jadi node 8 dan 20 tidak pernah dikunjungi.",
      en: "14 is larger than 12, so go right, smaller than 17, so go left, and it is found at the third node. One comparison drops a whole subtree, so nodes 8 and 20 are never visited.",
    },
    task: {
      type: "trace",
      code: `${helpers}
node = TreeNode(12, TreeNode(8), TreeNode(17, TreeNode(14), TreeNode(20)))
path = []
target = 14
while node is not None:
    path.append(node.value)
    if node.value == target:
        break
    node = node.left if target < node.value else node.right
print(path)`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["path"] },
        { line: 11, visit: 2, variables: ["path"] },
        { line: 11, visit: 3, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "python-bst-1-insert-place",
    prompt: {
      id: "Angka 60, 40, 80, 50, 70, 45 dimasukkan satu per satu, dengan urutan itu, ke BST kosong (kiri lebih kecil, kanan lebih besar, tanpa penyeimbangan). Di mana node 45 berada?",
      en: "The numbers 60, 40, 80, 50, 70, 45 are inserted one by one, in that order, into an empty BST (smaller to the left, larger to the right, no balancing). Where does node 45 end up?",
    },
    choices: [
      {
        prompt: { id: "Posisi 45", en: "Position of 45" },
        options: [
          { id: "Anak kiri dari 40", en: "Left child of 40" },
          { id: "Anak kanan dari 40", en: "Right child of 40" },
          { id: "Anak kiri dari 50", en: "Left child of 50" },
          { id: "Anak kiri dari 70", en: "Left child of 70" },
        ],
      },
    ],
    explanation: {
      id: "45 lebih kecil dari 60, lebih besar dari 40, lalu lebih kecil dari 50. Anak kiri 50 masih kosong, jadi 45 ditaruh di sana. Node baru selalu menjadi leaf.",
      en: "45 is smaller than 60, larger than 40, and then smaller than 50. The left child of 50 is empty, so 45 goes there. A new node always becomes a leaf.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-bst-1-insert",
    prompt: {
      id: "Lengkapi insert(root, value) untuk BST: value yang lebih kecil ke kiri dan yang lebih besar ke kanan. Jika value sudah ada, tree tidak berubah. Tanpa penyeimbangan. Kembalikan akar tree hasilnya. preorder hanya untuk memeriksa bentuk tree.",
      en: "Complete insert(root, value) for a BST: smaller values go left and larger values go right. If value is already there, the tree stays the same. No balancing. Return the root of the resulting tree. preorder is only used to check the shape.",
    },
    starter: `${helpers}${preorder}
def insert(root, value):
    pass`,
    solution: `${helpers}${preorder}
def insert(root, value):
    if root is None:
        return TreeNode(value)
    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)
    return root`,
    explanation: {
      id: "Turun mengikuti perbandingan sampai menemukan tempat kosong. Sambungkan hasil pemanggilan ke root.left atau root.right, kalau tidak node baru tidak menempel di tree. Jangan lupa mengembalikan root, karena fungsi tanpa return memberi None.",
      en: "Follow the comparisons down until you find an empty spot. Assign the result of the call to root.left or root.right, or the new node is never attached. Remember to return root, because a function without return gives None.",
    },
    task: {
      type: "code",
      tests: [
        { call: "preorder(insert(TreeNode(5, TreeNode(3), TreeNode(8)), 4))", expected: "[5, 3, 4, 8]" },
        { call: "preorder(insert(TreeNode(5), 9))", expected: "[5, 9]" },
        { call: "preorder(insert(None, 2))", expected: "[2]", hidden: true },
        { call: "preorder(insert(TreeNode(5, TreeNode(3)), 3))", expected: "[5, 3]", hidden: true },
        { call: "preorder(insert(TreeNode(0, TreeNode(-4)), -9))", expected: "[0, -4, -9]", hidden: true },
        { call: "preorder(insert(TreeNode(5, TreeNode(3), TreeNode(8, TreeNode(6))), 7))", expected: "[5, 3, 8, 6, 7]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bst-1-two-orders",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Inorder pada BST selalu menghasilkan urutan menaik, apa pun urutan penyisipannya. Preorder mengikuti bentuk tree: akar 9, lalu seluruh subtree kiri, lalu subtree kanan.",
      en: "Inorder on a BST always gives ascending order, whatever the insertion order was. Preorder follows the shape: the root 9, then the whole left subtree, then the right subtree.",
    },
    task: {
      type: "output",
      code: `${helpers}
def insert(node, v):
    if node is None:
        return TreeNode(v)
    if v < node.value:
        node.left = insert(node.left, v)
    else:
        node.right = insert(node.right, v)
    return node

def inorder(n):
    if n is None:
        return []
    return inorder(n.left) + [n.value] + inorder(n.right)

def preorder(n):
    if n is None:
        return []
    return [n.value] + preorder(n.left) + preorder(n.right)

root = None
for v in [9, 12, 4, 7, 15, 2]:
    root = insert(root, v)
print(inorder(root))
print(preorder(root))`,
    },
  },
  {
    ...base,
    id: "python-bst-1-sorted-insert",
    prompt: {
      id: "work(n) memasukkan 0 sampai n - 1 secara berurutan ke BST tanpa penyeimbangan. Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) inserts 0 to n - 1 in order into a BST with no balancing. Count only the print() calls when work(n) is called once. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Data yang sudah urut membuat tree menjadi rantai ke kanan. Angka i harus melewati i node, jadi totalnya 0 + 1 + ... + (n - 1) = n(n - 1) / 2, yaitu 21 untuk n = 7. BST hanya cepat jika tree-nya tidak terlalu tinggi.",
      en: "Sorted input turns the tree into a chain to the right. Number i has to pass i nodes, so the total is 0 + 1 + ... + (n - 1) = n(n - 1) / 2, which is 21 for n = 7. A BST is fast only when it is not too tall.",
    },
    task: {
      type: "complexity",
      code: `${helpers}
def work(n):
    root = TreeNode(0)
    for i in range(1, n):
        current = root
        while current.right is not None:
            print("pass")
            current = current.right
        print("attach")
        current.right = TreeNode(i)`,
      call: "work(n)",
      n: 7,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "python-bst-1-range-count",
    prompt: {
      id: "root adalah BST tanpa value ganda (kiri lebih kecil, kanan lebih besar). Lengkapi count_in_range(root, low, high) agar mengembalikan banyaknya value v dengan low <= v <= high. low tidak lebih besar dari high.",
      en: "root is a BST without duplicate values (smaller to the left, larger to the right). Complete count_in_range(root, low, high) so it returns how many values v satisfy low <= v <= high. low is not greater than high.",
    },
    starter: `${helpers}
def count_in_range(root, low, high):
    pass`,
    solution: `${helpers}
def count_in_range(root, low, high):
    if root is None:
        return 0
    if root.value < low:
        return count_in_range(root.right, low, high)
    if root.value > high:
        return count_in_range(root.left, low, high)
    return 1 + count_in_range(root.left, low, high) + count_in_range(root.right, low, high)`,
    explanation: {
      id: "Jika value node di bawah low, seluruh subtree kirinya juga di bawah low, jadi cukup cari di kanan. Sebaliknya untuk value di atas high. Jika node ada di dalam rentang, hitung 1 dan periksa kedua sisi.",
      en: "If the node value is below low, its whole left subtree is below low too, so only search right. The reverse holds above high. If the node is inside the range, count 1 and check both sides.",
    },
    task: {
      type: "code",
      tests: [
        { call: "count_in_range(TreeNode(5, TreeNode(3), TreeNode(8)), 3, 5)", expected: "2" },
        { call: "count_in_range(TreeNode(5, TreeNode(3), TreeNode(8)), 6, 7)", expected: "0" },
        { call: "count_in_range(None, 1, 2)", expected: "0", hidden: true },
        { call: "count_in_range(TreeNode(4), 4, 4)", expected: "1", hidden: true },
        { call: "count_in_range(TreeNode(0, TreeNode(-5, None, TreeNode(-2)), TreeNode(5)), -3, 0)", expected: "2", hidden: true },
        { call: "count_in_range(TreeNode(10, TreeNode(5, TreeNode(2), TreeNode(7)), TreeNode(15)), 6, 20)", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bst-1-min-max",
    prompt: predict,
    ...varying(
      [15, 26, 37, 58, 74, 85, 93],
      (int) => [int(10, 19), int(20, 29), int(30, 39), int(50, 59), int(70, 79), int(80, 89), int(90, 99)],
      ([low, a2, b, r, c, d2, high]) => ({
        explanation: {
          id: `Minimum ada di ujung jalur kiri: ${r}, ${b}, ${low}. Node ${low} masih punya anak kanan ${a2}, yang lebih besar darinya, jadi minimum tidak harus leaf. Begitu juga maksimum ${high}, yang punya anak kiri ${d2}.`,
          en: `The minimum is at the end of the left path: ${r}, ${b}, ${low}. Node ${low} still has a right child ${a2}, which is larger, so the minimum need not be a leaf. The same holds for the maximum ${high}, which has a left child ${d2}.`,
        },
        task: {
          type: "output",
          code: `${helpers}
a = TreeNode(${low}, None, TreeNode(${a2}))
d = TreeNode(${high}, TreeNode(${d2}))
root = TreeNode(${r}, TreeNode(${b}, a), TreeNode(${c}, None, d))
low = root
while low.left is not None:
    low = low.left
high = root
while high.right is not None:
    high = high.right
print(low.value)
print(high.value)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-1-duplicates",
    prompt: predict,
    ...varying(
      [24, 13, 36, 47],
      (int) => [int(20, 29), int(10, 19), int(30, 39), int(40, 49)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Value yang sudah ada tidak masuk ke cabang < maupun >, jadi add tidak membuat node baru. Dari enam angka hanya ${a}, ${b}, ${c}, dan ${d} yang tersimpan, jadi jumlahnya ${a + b + c + d}. Menjumlahkan keenam angka adalah kesalahannya.`,
          en: `A value that is already there takes neither the < nor the > branch, so add creates no new node. Of the six numbers only ${a}, ${b}, ${c} and ${d} are stored, so the sum is ${a + b + c + d}. Adding up all six numbers is the mistake.`,
        },
        task: {
          type: "output",
          code: `${helpers}
def add(t, v):
    if t is None:
        return TreeNode(v)
    if v < t.value:
        t.left = add(t.left, v)
    elif v > t.value:
        t.right = add(t.right, v)
    return t

def total(t):
    if t is None:
        return 0
    return t.value + total(t.left) + total(t.right)

root = None
for v in [${a}, ${b}, ${c}, ${b}, ${a}, ${d}]:
    root = add(root, v)
print(total(root))`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-1-lost-insert",
    prompt: predict,
    ...varying(
      [45, 30, 65, 55, 90],
      (int) => [int(40, 49), int(10, 39), int(60, 69), int(50, 59), int(70, 99)],
      ([r, small, big, middle, bigger]) => ({
        explanation: {
          id: `Cabang kiri memanggil add tetapi tidak menyimpan hasilnya ke t.left. ${small} hilang karena tempatnya di kiri ${r}. ${middle} juga hilang: ia ke kanan ${r}, lalu ke kiri ${big}. Yang tersambung hanya ${r}, ${big}, dan ${bigger}.`,
          en: `The left branch calls add but does not store the result in t.left. ${small} is lost because its place is left of ${r}. ${middle} is lost too: it goes right of ${r} and then left of ${big}. Only ${r}, ${big} and ${bigger} are attached.`,
        },
        task: {
          type: "output",
          code: `${helpers}
def add(t, v):
    if t is None:
        return TreeNode(v)
    if v < t.value:
        add(t.left, v)
    else:
        t.right = add(t.right, v)
    return t

def show(t):
    if t is None:
        return
    show(t.left)
    print(t.value)
    show(t.right)

root = None
for v in [${r}, ${small}, ${big}, ${middle}, ${bigger}]:
    root = add(root, v)
show(root)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-1-floor-trace",
    prompt: {
      id: "Program ini mencari value terbesar yang tidak melebihi target di sebuah BST. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program looks for the largest value that is not above target in a BST. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [44, 72, 51, 68, 59],
      (int) => [int(40, 49), int(70, 79), int(50, 54), int(60, 69), int(55, 59)],
      ([r, s, t, u, target]) => ({
        explanation: {
          id: `${r} tidak melebihi ${target}, jadi dicatat dan pindah ke kanan. ${s} terlalu besar, jadi ke kiri tanpa mencatat. ${t} dicatat, lalu ke kanan. ${u} terlalu besar lagi. Hasilnya ${t}, yaitu catatan terakhir, bukan node terakhir yang dikunjungi.`,
          en: `${r} is not above ${target}, so it is recorded and the walk goes right. ${s} is too large, so it goes left without recording. ${t} is recorded, then it goes right. ${u} is too large again. The result is ${t}, the last record, not the last node visited.`,
        },
        task: {
          type: "trace",
          code: `${helpers}
t = TreeNode(${t}, None, TreeNode(${u}))
node = TreeNode(${r}, None, TreeNode(${s}, t))
target = ${target}
best = -1
seen = 0
while node is not None:
    seen = node.value
    if node.value <= target:
        best = node.value
    node = node.right if node.value <= target else node.left
print(best)`,
          checkpoints: [
            { line: 16, visit: 2, variables: ["seen", "best"] },
            { line: 16, visit: 3, variables: ["seen", "best"] },
            { line: 16, visit: 4, variables: ["seen", "best"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-1-split-point",
    prompt: {
      id: "Program ini mencari node terbawah yang subtree-nya memuat p dan q sekaligus. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program looks for the lowest node whose subtree holds both p and q. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [52, 71, 65, 3, 2],
      (int) => [int(50, 59), int(70, 79), int(63, 66), int(1, 3), int(1, 3)],
      ([r, b, c, down, up]) => ({
        explanation: {
          id: `Di ${r}, p dan q sama-sama lebih besar, jadi ke kanan. Di ${b}, keduanya lebih kecil, jadi ke kiri. Di ${c}, ${c - down} ada di kiri dan ${c + up} di kanan, jadi jalur mereka berpisah dan loop berhenti. Tidak perlu turun sampai p atau q.`,
          en: `At ${r}, both p and q are larger, so go right. At ${b}, both are smaller, so go left. At ${c}, ${c - down} is on the left and ${c + up} is on the right, so their paths split and the loop stops. There is no need to walk down to p or q.`,
        },
        task: {
          type: "trace",
          code: `${helpers}
c = TreeNode(${c}, TreeNode(${c - down}), TreeNode(${c + up}))
node = TreeNode(${r}, None, TreeNode(${b}, c))
p = ${c - down}
q = ${c + up}
here = 0
while node is not None:
    here = node.value
    if p < here and q < here:
        node = node.left
    elif p > here and q > here:
        node = node.right
    else:
        break
print(here)`,
          checkpoints: [
            { line: 13, visit: 1, variables: ["here"] },
            { line: 13, visit: 2, variables: ["here"] },
            { line: 13, visit: 3, variables: ["here"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-bst-1-chain-order",
    prompt: {
      id: "Lima angka dimasukkan ke BST kosong tanpa penyeimbangan. Urutan mana yang menghasilkan rantai, yaitu tree yang setiap node-nya punya paling banyak satu anak?",
      en: "Five numbers are inserted into an empty BST with no balancing. Which order produces a chain, a tree where every node has at most one child?",
    },
    choices: [
      {
        prompt: { id: "Urutan penyisipan", en: "Insertion order" },
        options: [
          { id: "3, 1, 2, 5, 4", en: "3, 1, 2, 5, 4" },
          { id: "9, 2, 8, 3, 5", en: "9, 2, 8, 3, 5" },
          { id: "4, 2, 6, 1, 3", en: "4, 2, 6, 1, 3" },
          { id: "2, 1, 3, 4, 5", en: "2, 1, 3, 4, 5" },
        ],
      },
    ],
    explanation: {
      id: "9, 2, 8, 3, 5 selalu memilih angka terbesar atau terkecil dari yang tersisa, sehingga semua angka berikutnya ada di satu sisi. Rantainya berbelok kiri dan kanan. Jadi data tidak harus urut untuk membuat BST selambat linked list.",
      en: "9, 2, 8, 3, 5 always takes the largest or smallest of the numbers left, so all later numbers fall on one side. The chain turns left and right. So data does not have to be sorted to make a BST as slow as a linked list.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-bst-1-impossible-path",
    prompt: {
      id: "Saat mencari 55 di sebuah BST, value yang dilewati dicatat berurutan. Catatan mana yang tidak mungkin terjadi?",
      en: "While searching for 55 in a BST, the values passed are written down in order. Which record is impossible?",
    },
    choices: [
      {
        prompt: { id: "Catatan yang tidak mungkin", en: "The impossible record" },
        options: [
          { id: "20, 70, 40, 60, 55", en: "20, 70, 40, 60, 55" },
          { id: "80, 30, 70, 50, 55", en: "80, 30, 70, 50, 55" },
          { id: "40, 90, 50, 30, 55", en: "40, 90, 50, 30, 55" },
          { id: "99, 10, 65, 45, 55", en: "99, 10, 65, 45, 55" },
        ],
      },
    ],
    explanation: {
      id: "Di 50, target 55 lebih besar, jadi pencarian masuk ke subtree kanan 50. Semua value di sana lebih besar dari 50, sehingga 30 tidak mungkin muncul. Catatan lain selalu mempersempit rentang tanpa melanggarnya, walaupun angkanya melompat naik turun.",
      en: "At 50 the target 55 is larger, so the search enters the right subtree of 50. Every value there is larger than 50, so 30 cannot appear. The other records keep narrowing the range without breaking it, although their numbers jump up and down.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-bst-1-kth-smallest",
    prompt: {
      id: "Lengkapi kth_smallest(root, k) agar mengembalikan value terkecil ke-k di BST. k = 1 berarti minimum. k bilangan bulat ≥ 1 dan semua value ≥ 0. Jika tree punya kurang dari k node, kembalikan -1.",
      en: "Complete kth_smallest(root, k) so it returns the k-th smallest value in the BST. k = 1 means the minimum. k is a whole number ≥ 1 and all values are ≥ 0. Return -1 when the tree has fewer than k nodes.",
    },
    starter: `${helpers}
def kth_smallest(root, k):
    pass`,
    solution: `${helpers}
def kth_smallest(root, k):
    values = []
    def walk(node):
        if node is None:
            return
        walk(node.left)
        values.append(node.value)
        walk(node.right)
    walk(root)
    return values[k - 1] if k <= len(values) else -1`,
    explanation: {
      id: "Inorder mengunjungi BST dari value terkecil ke terbesar, jadi elemen di indeks k - 1 adalah jawabannya. Kamu juga boleh berhenti begitu sudah menghitung k node.",
      en: "Inorder visits a BST from the smallest value to the largest, so the element at index k - 1 is the answer. You may also stop as soon as k nodes are counted.",
    },
    task: {
      type: "code",
      tests: [
        { call: "kth_smallest(TreeNode(5, TreeNode(3), TreeNode(8)), 1)", expected: "3" },
        { call: "kth_smallest(TreeNode(5, TreeNode(3, TreeNode(1), TreeNode(4)), TreeNode(8)), 3)", expected: "4" },
        { call: "kth_smallest(None, 1)", expected: "-1", hidden: true },
        { call: "kth_smallest(TreeNode(7), 2)", expected: "-1", hidden: true },
        { call: "kth_smallest(TreeNode(5, TreeNode(3), TreeNode(8, TreeNode(6))), 4)", expected: "8", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-bst-1-closest",
    prompt: {
      id: "Lengkapi closest(root, target) agar mengembalikan value BST yang paling dekat dengan target. Jika dua value sama dekat, kembalikan yang lebih kecil. Semua value ≥ 0. Tree kosong menghasilkan -1.",
      en: "Complete closest(root, target) so it returns the BST value nearest to target. If two values are equally near, return the smaller one. All values are ≥ 0. An empty tree gives -1.",
    },
    starter: `${helpers}
def closest(root, target):
    pass`,
    solution: `${helpers}
def closest(root, target):
    best = -1
    node = root
    while node is not None:
        gap = abs(node.value - target)
        best_gap = abs(best - target)
        if best == -1 or gap < best_gap or (gap == best_gap and node.value < best):
            best = node.value
        node = node.left if target < node.value else node.right
    return best`,
    explanation: {
      id: "Ikuti jalur pencarian target dan simpan value terdekat sejauh ini. Value terdekat pasti ada di jalur itu. Node terakhir belum tentu yang terdekat, jadi setiap node di jalur harus dibandingkan.",
      en: "Follow the search path for target and keep the nearest value so far. The nearest value is always on that path. The last node is not always the nearest, so compare every node on the path.",
    },
    task: {
      type: "code",
      tests: [
        { call: "closest(TreeNode(10, TreeNode(5), TreeNode(15)), 14)", expected: "15" },
        { call: "closest(TreeNode(10, TreeNode(5), TreeNode(20, TreeNode(14))), 11)", expected: "10" },
        { call: "closest(None, 3)", expected: "-1", hidden: true },
        { call: "closest(TreeNode(10, TreeNode(6), TreeNode(14)), 8)", expected: "6", hidden: true },
        { call: "closest(TreeNode(10, TreeNode(6), TreeNode(14)), 12)", expected: "10", hidden: true },
        { call: "closest(TreeNode(8, TreeNode(2), TreeNode(30, TreeNode(20))), 9)", expected: "8", hidden: true },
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
          id: "Mulai dari root. Jika target sama, selesai. Jika lebih kecil, pindah ke kiri. Jika lebih besar, pindah ke kanan. Jika sampai `None`, target tidak ada.\n\nTrace program di bawah untuk mencari 7. Di root 5, 7 lebih besar, jadi ke kanan. Di 8, 7 lebih kecil, jadi ke kiri. Di 7 ditemukan. Outputnya `5`, `8`, `7`, lalu `True`.\n\nBandingkan dengan tree biasa. Di tree biasa, value yang dicari bisa berada di mana saja, jadi kamu mungkin harus mengunjungi semua node. Di BST, satu perbandingan sudah memberi tahu sisi mana yang mungkin berisi target. Sisi lainnya tidak perlu dibuka sama sekali.\n\nKarena hanya satu arah yang dipilih, pencarian bisa ditulis dengan loop biasa tanpa recursion. Variabel `node` cukup dipindahkan ke bawah, mirip penelusuran linked list. Memori tambahannya O(1).",
          en: "Start at the root. If the target matches, you are done. If it is smaller, go left. If it is larger, go right. If you reach `None`, the target is not there.\n\nTrace the program below while it searches for 7. At root 5, 7 is larger, so go right. At 8, 7 is smaller, so go left. At 7 it is found. The output is `5`, `8`, `7` and then `True`.\n\nCompare this with a plain tree. In a plain tree the value you want can be anywhere, so you may have to visit every node. In a BST, one comparison already tells which side can hold the target. You never open the other side.\n\nBecause only one direction is chosen, the search can be written with a normal loop and no recursion. The variable `node` just moves down, much like walking a linked list. The extra memory is O(1).",
        },
        code: `${helpers}
node = TreeNode(5, None, TreeNode(8, TreeNode(7)))
while node is not None and node.value != 7:
    print(node.value)
    node = node.left if 7 < node.value else node.right
print(node.value)
print(node is not None)`,
      },
      {
        title: { id: "Menyisipkan", en: "Inserting" },
        body: {
          id: "Penyisipan memakai jalan yang sama dengan pencarian. Saat sampai di tempat kosong, pasang node baru di sana. Node baru selalu menjadi leaf, dan node lama tidak dipindahkan.\n\nVersi rekursif mengembalikan akar subtree, lalu pemanggil menyambungkannya ke `left` atau `right`. Traversal inorder pada hasilnya selalu urut menaik. Program ini mencetak `2`, `4`, `9`.",
          en: "Insertion follows the same path as searching. When you reach an empty spot, attach the new node there. A new node always becomes a leaf, and old nodes do not move.\n\nThe recursive version returns the root of the subtree, and the caller assigns it to `left` or `right`. An inorder traversal of the result is always ascending. This program prints `2`, `4`, `9`.",
        },
        code: `${helpers}
def add(t, v):
    if t is None:
        return TreeNode(v)
    if v < t.value:
        t.left = add(t.left, v)
    elif v > t.value:
        t.right = add(t.right, v)
    return t

def show(t):
    if t is None:
        return
    show(t.left)
    print(t.value)
    show(t.right)

root = None
for v in [4, 9, 2]:
    root = add(root, v)
show(root)`,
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
          id: "Kiri lebih kecil, kanan lebih besar. Satu perbandingan memilih satu arah. Kesalahan umum: lupa menyambungkan hasil rekursi, dan mengira BST selalu O(log n).\n\nSebagai contoh, mencari angka yang tidak ada tetap berjalan menuruni satu jalur sampai bertemu `None`. Di tree berisi 2, 4, dan 9 dengan root 4, mencari 7 pindah ke kanan menuju 9, lalu ke kiri, dan menemukan tempat kosong. Di situlah 7 akan dipasang jika kamu menyisipkannya.\n\nSaat trace, tulis value yang dibandingkan dan arah yang dipilih pada setiap langkah. Jangan memeriksa semua node satu per satu, karena itu membuang manfaat urutan BST.",
          en: "Smaller on the left, larger on the right. One comparison picks one direction. Common mistakes: not assigning the result of the recursion, and assuming a BST is always O(log n).\n\nFor example, searching for a missing number still walks down one path until it meets `None`. In a tree holding 2, 4 and 9 with root 4, searching for 7 moves right to 9, then left, and finds an empty spot. That is where 7 would be attached if you inserted it.\n\nWhen you trace, write the value compared and the direction chosen at every step. Do not check all nodes one by one, because that throws away the benefit of the BST order.",
        },
      },
    ],
  },
  questions,
};

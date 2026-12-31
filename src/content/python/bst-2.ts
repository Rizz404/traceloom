import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "bst-2" };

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

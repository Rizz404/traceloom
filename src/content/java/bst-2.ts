import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "bst-2" };

const helpers = `class TreeNode {
    int value;
    TreeNode left, right;

    TreeNode(int value) {
        this.value = value;
    }

    TreeNode(int value, TreeNode left, TreeNode right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}
`;

const preorder = `
List<Integer> preorder(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    result.add(root.value);
    result.addAll(preorder(root.left));
    result.addAll(preorder(root.right));
    return result;
}
`;

const questions: Question[] = [
  {
    ...base,
    id: "java-bst-2-hidden-violation",
    prompt: {
      id: "Dalam BST, semua value di subtree kiri lebih kecil dari node, dan semua value di subtree kanan lebih besar. new TreeNode(value, left, right) membuat node, dan new TreeNode(value) membuat node tanpa anak. Apakah tree ini BST yang valid, dan mengapa?",
      en: "In a BST, every value in the left subtree is smaller than the node, and every value in the right subtree is larger. new TreeNode(value, left, right) creates a node, and new TreeNode(value) creates a node without children. Is this tree a valid BST, and why?",
    },
    code: `${helpers}
TreeNode root = new TreeNode(40,
    new TreeNode(20, null, new TreeNode(45)),
    new TreeNode(60));

void main() {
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
    id: "java-bst-2-remove-min",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "removeMin berjalan terus ke kiri sampai node 4, yang tidak punya anak kiri. Node itu diganti anak kanannya, 6, sehingga 6 tidak ikut hilang. Inorder sisanya 6, 8, 12.",
      en: "removeMin keeps going left until node 4, which has no left child. That node is replaced by its right child, 6, so 6 is not lost. The inorder of what remains is 6, 8, 12.",
    },
    task: {
      type: "output",
      code: `${helpers}
TreeNode removeMin(TreeNode node) {
    if (node.left == null) return node.right;
    node.left = removeMin(node.left);
    return node;
}

void show(TreeNode node) {
    if (node == null) return;
    show(node.left);
    IO.println(node.value);
    show(node.right);
}

void main() {
    TreeNode left = new TreeNode(4, null, new TreeNode(6));
    TreeNode root = new TreeNode(8, left, new TreeNode(12));
    root = removeMin(root);
    show(root);
}`,
    },
  },
  {
    ...base,
    id: "java-bst-2-validate",
    prompt: {
      id: "Lengkapi isValid(root) agar mengembalikan true jika tree adalah BST: semua value di subtree kiri lebih kecil dari node, dan semua value di subtree kanan lebih besar, di setiap node. Value yang sama tidak diperbolehkan. Tree kosong valid. Tree berisi paling banyak 100 node, dan value bisa berupa int apa pun.",
      en: "Complete isValid(root) so it returns true when the tree is a BST: at every node, all values in the left subtree are smaller and all values in the right subtree are larger. Equal values are not allowed. An empty tree is valid. The tree has at most 100 nodes, and a value can be any int.",
    },
    starter: `${helpers}
boolean isValid(TreeNode root) {
    return false;
}`,
    solution: `${helpers}
boolean within(TreeNode node, long low, long high) {
    if (node == null) return true;
    if (node.value <= low || node.value >= high) return false;
    return within(node.left, low, node.value) && within(node.right, node.value, high);
}

boolean isValid(TreeNode root) {
    return within(root, Long.MIN_VALUE, Long.MAX_VALUE);
}`,
    explanation: {
      id: "Setiap node harus berada dalam batas yang diwariskan dari semua leluhurnya. Turun ke kiri memperketat batas atas, turun ke kanan memperketat batas bawah. Batasnya memakai long, karena node boleh berisi Integer.MIN_VALUE atau Integer.MAX_VALUE. Memeriksa anak langsung saja melewatkan pelanggaran yang lebih dalam.",
      en: "Every node has to stay inside the bounds inherited from all its ancestors. Going left tightens the upper bound, going right tightens the lower bound. The bounds use long, because a node may hold Integer.MIN_VALUE or Integer.MAX_VALUE. Checking direct children only misses deeper violations.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isValid(new TreeNode(5, new TreeNode(3), new TreeNode(8)))", expected: "true" },
        { call: "isValid(new TreeNode(5, new TreeNode(6), null))", expected: "false" },
        { call: "isValid(null)", expected: "true", hidden: true },
        { call: "isValid(new TreeNode(5, new TreeNode(5), null))", expected: "false", hidden: true },
        { call: "isValid(new TreeNode(8, new TreeNode(3), new TreeNode(12, new TreeNode(7), null)))", expected: "false", hidden: true },
        { call: "isValid(new TreeNode(Integer.MAX_VALUE, new TreeNode(Integer.MIN_VALUE), null))", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-bst-2-successor-trace",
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
      code: `${helpers}
void main() {
    TreeNode mid = new TreeNode(50, new TreeNode(45, null, new TreeNode(47)), null);
    TreeNode root = new TreeNode(40, new TreeNode(30), new TreeNode(60, mid, null));
    TreeNode parent = root;
    TreeNode current = root.right;
    int above = parent.value;
    int below = current.value;
    while (current.left != null) {
        parent = current;
        current = current.left;
        above = parent.value;
        below = current.value;
    }
    root.value = current.value;
    parent.left = current.right;
    IO.println(root.value + " " + parent.value + " " + parent.left.value);
}`,
      checkpoints: [
        { line: 27, visit: 1, variables: ["above", "below"] },
        { line: 27, visit: 2, variables: ["above", "below"] },
      ],
    },
  },
  {
    ...base,
    id: "java-bst-2-delete-root",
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
    id: "java-bst-2-delete",
    prompt: {
      id: "Lengkapi remove(root, value) pada BST tanpa value ganda dengan paling banyak 100 node, lalu kembalikan akarnya. Leaf dilepas. Node dengan satu anak diganti anaknya. Node dengan dua anak diisi value successor (terkecil di subtree kanan), lalu successor dihapus. Jika value tidak ada, tree tidak berubah. preorder hanya untuk memeriksa bentuk tree.",
      en: "Complete remove(root, value) for a BST without duplicates with at most 100 nodes and return its root. A leaf is dropped. A node with one child is replaced by that child. A node with two children takes the value of its successor (the smallest in the right subtree), and the successor is then removed. If value is not there, the tree stays the same. preorder is only used to check the shape.",
    },
    starter: `${helpers}${preorder}
TreeNode remove(TreeNode root, int value) {
    return root;
}`,
    solution: `${helpers}${preorder}
TreeNode remove(TreeNode root, int value) {
    if (root == null) return null;
    if (value < root.value) {
        root.left = remove(root.left, value);
    } else if (value > root.value) {
        root.right = remove(root.right, value);
    } else {
        if (root.left == null) return root.right;
        if (root.right == null) return root.left;
        TreeNode successor = root.right;
        while (successor.left != null) {
            successor = successor.left;
        }
        root.value = successor.value;
        root.right = remove(root.right, successor.value);
    }
    return root;
}`,
    explanation: {
      id: "Cari node dengan perbandingan, lalu tangani tiga kasus. Mengembalikan anak yang ada sekaligus menangani leaf dan node dengan satu anak. Untuk dua anak, salin successor lalu hapus successor dari subtree kanan.",
      en: "Find the node by comparing, then handle the three cases. Returning the existing child covers both a leaf and a node with one child. For two children, copy the successor and then remove it from the right subtree.",
    },
    task: {
      type: "code",
      tests: [
        { call: "preorder(remove(new TreeNode(5, new TreeNode(3), new TreeNode(8)), 3))", expected: "List.of(5, 8)" },
        { call: "preorder(remove(new TreeNode(5, new TreeNode(3), new TreeNode(8, new TreeNode(6), null)), 8))", expected: "List.of(5, 3, 6)" },
        { call: "preorder(remove(null, 1))", expected: "List.of()", hidden: true },
        { call: "preorder(remove(new TreeNode(4), 4))", expected: "List.of()", hidden: true },
        { call: "preorder(remove(new TreeNode(5, new TreeNode(3), null), 9))", expected: "List.of(5, 3)", hidden: true },
        {
          call: "preorder(remove(new TreeNode(60, new TreeNode(15), new TreeNode(90, new TreeNode(70, null, new TreeNode(75)), new TreeNode(95))), 60))",
          expected: "List.of(70, 15, 90, 75, 95)",
          hidden: true,
        },
        {
          call: "preorder(remove(new TreeNode(5, new TreeNode(3, new TreeNode(2), new TreeNode(4)), new TreeNode(8)), 3))",
          expected: "List.of(5, 4, 2, 8)",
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
          id: "Bayangkan setiap node menerima tiket yang berisi rentang angka yang boleh ia pakai. Root boleh berapa saja. Saat turun ke kiri, batas atas menjadi value induk. Saat turun ke kanan, batas bawah menjadi value induk.\n\nBatasnya disimpan sebagai `long`, sehingga `Long.MIN_VALUE` dan `Long.MAX_VALUE` berada di luar semua nilai `int`. Membandingkan node dengan anak langsungnya saja tidak cukup. Di program ini 7 cocok sebagai anak kanan 3, tetapi ia ada di kiri 6. Program mencetak `false`.",
          en: "Imagine every node gets a ticket with the range of numbers it may hold. The root may hold anything. Going left, the upper bound becomes the parent value. Going right, the lower bound becomes the parent value.\n\nThe bounds are kept as `long`, so `Long.MIN_VALUE` and `Long.MAX_VALUE` lie outside every `int` value. Comparing a node with its direct children only is not enough. In this program 7 fits as the right child of 3, but it is on the left of 6. The program prints `false`.",
        },
        code: `${helpers}
boolean valid(TreeNode t, long low, long high) {
    if (t == null) return true;
    if (t.value <= low || t.value >= high) return false;
    return valid(t.left, low, t.value) && valid(t.right, t.value, high);
}

void main() {
    TreeNode root = new TreeNode(6, new TreeNode(3, null, new TreeNode(7)), null);
    IO.println(valid(root, Long.MIN_VALUE, Long.MAX_VALUE));
}`,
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
void main() {
    TreeNode root = new TreeNode(5, new TreeNode(3), new TreeNode(8, null, new TreeNode(9)));
    TreeNode successor = root.right;
    while (successor.left != null) {
        successor = successor.left;
    }
    root.value = successor.value;
    root.right = successor.right;
    IO.println(root.value + " " + root.left.value + " " + root.right.value);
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

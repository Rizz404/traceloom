import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "bst-1" };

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
    id: "java-bst-1-search-path",
    prompt: {
      id: "Program ini mencari 35 di sebuah BST (kiri lebih kecil, kanan lebih besar). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program searches for 35 in a BST (smaller to the left, larger to the right). Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "35 lebih besar dari 30 sehingga ke kanan, lebih kecil dari 45 sehingga ke kiri, dan ditemukan di node ketiga. Satu perbandingan membuang satu subtree penuh, jadi node 20 dan 50 tidak pernah dikunjungi.",
      en: "35 is larger than 30, so go right, smaller than 45, so go left, and it is found at the third node. One comparison drops a whole subtree, so nodes 20 and 50 are never visited.",
    },
    task: {
      type: "trace",
      code: `${helpers}
void main() {
    TreeNode right = new TreeNode(45, new TreeNode(35), new TreeNode(50));
    TreeNode node = new TreeNode(30, new TreeNode(20), right);
    List<Integer> path = new ArrayList<>();
    int target = 35;
    while (node != null) {
        path.add(node.value);
        if (node.value == target) break;
        node = target < node.value ? node.left : node.right;
    }
    IO.println(path);
}`,
      checkpoints: [
        { line: 22, visit: 1, variables: ["path"] },
        { line: 22, visit: 2, variables: ["path"] },
        { line: 22, visit: 3, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "java-bst-1-insert-place",
    prompt: {
      id: "Angka 80, 60, 90, 70, 85, 65 dimasukkan satu per satu, dengan urutan itu, ke BST kosong (kiri lebih kecil, kanan lebih besar, tanpa penyeimbangan). Di mana node 65 berada?",
      en: "The numbers 80, 60, 90, 70, 85, 65 are inserted one by one, in that order, into an empty BST (smaller to the left, larger to the right, no balancing). Where does node 65 end up?",
    },
    choices: [
      {
        prompt: { id: "Posisi 65", en: "Position of 65" },
        options: [
          { id: "Anak kiri dari 60", en: "Left child of 60" },
          { id: "Anak kanan dari 60", en: "Right child of 60" },
          { id: "Anak kiri dari 70", en: "Left child of 70" },
          { id: "Anak kiri dari 85", en: "Left child of 85" },
        ],
      },
    ],
    explanation: {
      id: "65 lebih kecil dari 80, lebih besar dari 60, lalu lebih kecil dari 70. Anak kiri 70 masih kosong, jadi 65 ditaruh di sana. Node baru selalu menjadi leaf.",
      en: "65 is smaller than 80, larger than 60, and then smaller than 70. The left child of 70 is empty, so 65 goes there. A new node always becomes a leaf.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "java-bst-1-insert",
    prompt: {
      id: "Lengkapi insert(root, value) untuk BST: value yang lebih kecil ke kiri dan yang lebih besar ke kanan. Jika value sudah ada, tree tidak berubah. Tanpa penyeimbangan. Kembalikan akar tree hasilnya. Tree berisi paling banyak 100 node. preorder hanya untuk memeriksa bentuk tree.",
      en: "Complete insert(root, value) for a BST: smaller values go left and larger values go right. If value is already there, the tree stays the same. No balancing. Return the root of the resulting tree. The tree has at most 100 nodes. preorder is only used to check the shape.",
    },
    starter: `${helpers}${preorder}
TreeNode insert(TreeNode root, int value) {
    return root;
}`,
    solution: `${helpers}${preorder}
TreeNode insert(TreeNode root, int value) {
    if (root == null) return new TreeNode(value);
    if (value < root.value) root.left = insert(root.left, value);
    else if (value > root.value) root.right = insert(root.right, value);
    return root;
}`,
    explanation: {
      id: "Turun mengikuti perbandingan sampai menemukan tempat kosong. Sambungkan hasil pemanggilan ke root.left atau root.right, kalau tidak node baru tidak menempel di tree. Mengubah parameter root saja tidak cukup, karena pemanggil tetap memegang referensi lamanya.",
      en: "Follow the comparisons down until you find an empty spot. Assign the result of the call to root.left or root.right, or the new node is never attached. Changing only the root parameter is not enough, because the caller still holds its old reference.",
    },
    task: {
      type: "code",
      tests: [
        { call: "preorder(insert(new TreeNode(5, new TreeNode(3), new TreeNode(8)), 4))", expected: "List.of(5, 3, 4, 8)" },
        { call: "preorder(insert(new TreeNode(5), 9))", expected: "List.of(5, 9)" },
        { call: "preorder(insert(null, 2))", expected: "List.of(2)", hidden: true },
        { call: "preorder(insert(new TreeNode(5, new TreeNode(3), null), 3))", expected: "List.of(5, 3)", hidden: true },
        { call: "preorder(insert(new TreeNode(0, new TreeNode(-4), null), -9))", expected: "List.of(0, -4, -9)", hidden: true },
        {
          call: "preorder(insert(new TreeNode(5, new TreeNode(3), new TreeNode(8, new TreeNode(6), null)), 7))",
          expected: "List.of(5, 3, 8, 6, 7)",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "java-bst-1-two-orders",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Inorder pada BST selalu menghasilkan urutan menaik, apa pun urutan penyisipannya. Preorder mengikuti bentuk tree: akar 7, lalu seluruh subtree kiri, lalu subtree kanan.",
      en: "Inorder on a BST always gives ascending order, whatever the insertion order was. Preorder follows the shape: the root 7, then the whole left subtree, then the right subtree.",
    },
    task: {
      type: "output",
      code: `${helpers}
TreeNode insert(TreeNode node, int v) {
    if (node == null) return new TreeNode(v);
    if (v < node.value) node.left = insert(node.left, v);
    else node.right = insert(node.right, v);
    return node;
}

String inorder(TreeNode n) {
    if (n == null) return "";
    return inorder(n.left) + n.value + " " + inorder(n.right);
}

String preorder(TreeNode n) {
    if (n == null) return "";
    return n.value + " " + preorder(n.left) + preorder(n.right);
}

void main() {
    TreeNode root = null;
    for (int v : new int[]{7, 11, 3, 5, 13, 1}) {
        root = insert(root, v);
    }
    IO.println(inorder(root));
    IO.println(preorder(root));
}`,
    },
  },
  {
    ...base,
    id: "java-bst-1-sorted-insert",
    prompt: {
      id: "work(n) memasukkan 0 sampai n - 1 secara berurutan ke BST tanpa penyeimbangan. Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) inserts 0 to n - 1 in order into a BST with no balancing. Count only the IO.println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Data yang sudah urut membuat tree menjadi rantai ke kanan. Angka i harus melewati i node, jadi totalnya 0 + 1 + ... + (n - 1) = n(n - 1) / 2, yaitu 28 untuk n = 8. BST hanya cepat jika tree-nya tidak terlalu tinggi.",
      en: "Sorted input turns the tree into a chain to the right. Number i has to pass i nodes, so the total is 0 + 1 + ... + (n - 1) = n(n - 1) / 2, which is 28 for n = 8. A BST is fast only when it is not too tall.",
    },
    task: {
      type: "complexity",
      code: `${helpers}
void work(int n) {
    TreeNode root = new TreeNode(0);
    for (int i = 1; i < n; i++) {
        TreeNode current = root;
        while (current.right != null) {
            IO.println("pass");
            current = current.right;
        }
        IO.println("attach");
        current.right = new TreeNode(i);
    }
}`,
      call: "work(n)",
      n: 8,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "java-bst-1-range-count",
    prompt: {
      id: "root adalah BST tanpa value ganda (kiri lebih kecil, kanan lebih besar) dengan paling banyak 100 node. Lengkapi countInRange(root, low, high) agar mengembalikan banyaknya value v dengan low <= v <= high. low tidak lebih besar dari high.",
      en: "root is a BST without duplicate values (smaller to the left, larger to the right) with at most 100 nodes. Complete countInRange(root, low, high) so it returns how many values v satisfy low <= v <= high. low is not greater than high.",
    },
    starter: `${helpers}
int countInRange(TreeNode root, int low, int high) {
    return 0;
}`,
    solution: `${helpers}
int countInRange(TreeNode root, int low, int high) {
    if (root == null) return 0;
    if (root.value < low) return countInRange(root.right, low, high);
    if (root.value > high) return countInRange(root.left, low, high);
    return 1 + countInRange(root.left, low, high) + countInRange(root.right, low, high);
}`,
    explanation: {
      id: "Jika value node di bawah low, seluruh subtree kirinya juga di bawah low, jadi cukup cari di kanan. Sebaliknya untuk value di atas high. Jika node ada di dalam rentang, hitung 1 dan periksa kedua sisi.",
      en: "If the node value is below low, its whole left subtree is below low too, so only search right. The reverse holds above high. If the node is inside the range, count 1 and check both sides.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countInRange(new TreeNode(5, new TreeNode(3), new TreeNode(8)), 3, 5)", expected: "2" },
        { call: "countInRange(new TreeNode(5, new TreeNode(3), new TreeNode(8)), 6, 7)", expected: "0" },
        { call: "countInRange(null, 1, 2)", expected: "0", hidden: true },
        { call: "countInRange(new TreeNode(4), 4, 4)", expected: "1", hidden: true },
        { call: "countInRange(new TreeNode(0, new TreeNode(-5, null, new TreeNode(-2)), new TreeNode(5)), -3, 0)", expected: "2", hidden: true },
        { call: "countInRange(new TreeNode(10, new TreeNode(5, new TreeNode(2), new TreeNode(7)), new TreeNode(15)), 6, 20)", expected: "3", hidden: true },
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
          id: "Mulai dari root. Jika target sama, selesai. Jika lebih kecil, pindah ke kiri. Jika lebih besar, pindah ke kanan. Jika sampai `null`, target tidak ada.\n\nTrace program di bawah untuk mencari 7. Di root 5, 7 lebih besar, jadi ke kanan. Di 8, 7 lebih kecil, jadi ke kiri. Di 7 ditemukan. Outputnya `5`, `8`, `7`, lalu `true`.\n\nBandingkan dengan tree biasa. Di tree biasa, value yang dicari bisa berada di mana saja, jadi kamu mungkin harus mengunjungi semua node. Di BST, satu perbandingan sudah memberi tahu sisi mana yang mungkin berisi target. Sisi lainnya tidak perlu dibuka sama sekali.\n\nKarena hanya satu arah yang dipilih, pencarian bisa ditulis dengan loop biasa tanpa recursion. Variabel `node` cukup dipindahkan ke bawah, mirip penelusuran linked list. Memori tambahannya O(1).",
          en: "Start at the root. If the target matches, you are done. If it is smaller, go left. If it is larger, go right. If you reach `null`, the target is not there.\n\nTrace the program below while it searches for 7. At root 5, 7 is larger, so go right. At 8, 7 is smaller, so go left. At 7 it is found. The output is `5`, `8`, `7` and then `true`.\n\nCompare this with a plain tree. In a plain tree the value you want can be anywhere, so you may have to visit every node. In a BST, one comparison already tells which side can hold the target. You never open the other side.\n\nBecause only one direction is chosen, the search can be written with a normal loop and no recursion. The variable `node` just moves down, much like walking a linked list. The extra memory is O(1).",
        },
        code: `${helpers}
void main() {
    TreeNode node = new TreeNode(5, null, new TreeNode(8, new TreeNode(7), null));
    while (node != null && node.value != 7) {
        IO.println(node.value);
        node = 7 < node.value ? node.left : node.right;
    }
    IO.println(node.value);
    IO.println(node != null);
}`,
      },
      {
        title: { id: "Menyisipkan", en: "Inserting" },
        body: {
          id: "Penyisipan memakai jalan yang sama dengan pencarian. Saat sampai di tempat kosong, pasang node baru di sana. Node baru selalu menjadi leaf, dan node lama tidak dipindahkan.\n\nVersi rekursif mengembalikan akar subtree, lalu pemanggil menyambungkannya ke `left` atau `right`. Traversal inorder pada hasilnya selalu urut menaik. Program ini mencetak `2`, `4`, `9`.",
          en: "Insertion follows the same path as searching. When you reach an empty spot, attach the new node there. A new node always becomes a leaf, and old nodes do not move.\n\nThe recursive version returns the root of the subtree, and the caller assigns it to `left` or `right`. An inorder traversal of the result is always ascending. This program prints `2`, `4`, `9`.",
        },
        code: `${helpers}
TreeNode add(TreeNode t, int v) {
    if (t == null) return new TreeNode(v);
    if (v < t.value) t.left = add(t.left, v);
    else if (v > t.value) t.right = add(t.right, v);
    return t;
}

void show(TreeNode t) {
    if (t == null) return;
    show(t.left);
    IO.println(t.value);
    show(t.right);
}

void main() {
    TreeNode root = null;
    for (int v : new int[]{4, 9, 2}) {
        root = add(root, v);
    }
    show(root);
}`,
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
          id: "Kiri lebih kecil, kanan lebih besar. Satu perbandingan memilih satu arah. Kesalahan umum: lupa menyambungkan hasil rekursi, dan mengira BST selalu O(log n).\n\nSebagai contoh, mencari angka yang tidak ada tetap berjalan menuruni satu jalur sampai bertemu `null`. Di tree berisi 2, 4, dan 9 dengan root 4, mencari 7 pindah ke kanan menuju 9, lalu ke kiri, dan menemukan tempat kosong. Di situlah 7 akan dipasang jika kamu menyisipkannya.\n\nSaat trace, tulis value yang dibandingkan dan arah yang dipilih pada setiap langkah. Jangan memeriksa semua node satu per satu, karena itu membuang manfaat urutan BST.",
          en: "Smaller on the left, larger on the right. One comparison picks one direction. Common mistakes: not assigning the result of the recursion, and assuming a BST is always O(log n).\n\nFor example, searching for a missing number still walks down one path until it meets `null`. In a tree holding 2, 4 and 9 with root 4, searching for 7 moves right to 9, then left, and finds an empty spot. That is where 7 would be attached if you inserted it.\n\nWhen you trace, write the value compared and the direction chosen at every step. Do not check all nodes one by one, because that throws away the benefit of the BST order.",
        },
      },
    ],
  },
  questions,
};

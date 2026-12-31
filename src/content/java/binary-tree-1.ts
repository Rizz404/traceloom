import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "binary-tree-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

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

const questions: Question[] = [
  {
    ...base,
    id: "java-binary-tree-1-preorder",
    prompt: predict,
    explanation: {
      id: "Preorder mencetak node dulu, lalu seluruh subtree kiri, baru subtree kanan. Jadi 24, yang berada di bawah 22, dicetak sebelum 23. Urutan 21, 22, 23, 24 adalah urutan per tingkat, bukan preorder.",
      en: "Preorder prints the node first, then the whole left subtree, and only then the right subtree. So 24, which sits below 22, is printed before 23. The order 21, 22, 23, 24 is level order, not preorder.",
    },
    task: {
      type: "output",
      code: `${helpers}
void walk(TreeNode node) {
    if (node == null) return;
    IO.println(node.value);
    walk(node.left);
    walk(node.right);
}

void main() {
    TreeNode left = new TreeNode(22, new TreeNode(24), null);
    TreeNode root = new TreeNode(21, left, new TreeNode(23));
    walk(root);
}`,
    },
  },
  {
    ...base,
    id: "java-binary-tree-1-inorder",
    prompt: {
      id: "Urutan mana yang dihasilkan traversal inorder (kiri, node, kanan) pada tree ini? new TreeNode(value, left, right) membuat node, new TreeNode(value) membuat node tanpa anak, dan anak yang tidak ada bernilai null.",
      en: "Which order does an inorder traversal (left, node, right) give for this tree? new TreeNode(value, left, right) creates a node, new TreeNode(value) creates a node without children, and a missing child is null.",
    },
    code: `${helpers}
TreeNode root = new TreeNode(50,
    new TreeNode(30, new TreeNode(10), new TreeNode(40)),
    new TreeNode(70, null, new TreeNode(60)));

void main() {
}`,
    choices: [
      {
        prompt: { id: "Urutan inorder", en: "Inorder sequence" },
        options: [
          { id: "50 30 10 40 70 60", en: "50 30 10 40 70 60" },
          { id: "10 40 30 60 70 50", en: "10 40 30 60 70 50" },
          { id: "10 30 40 50 70 60", en: "10 30 40 50 70 60" },
          { id: "50 30 70 10 40 60", en: "50 30 70 10 40 60" },
        ],
      },
    ],
    explanation: {
      id: "Inorder menyelesaikan subtree kiri (10, 30, 40), lalu akar 50, lalu subtree kanan. Node 70 tidak punya anak kiri, jadi 70 muncul sebelum 60. Tree ini bukan binary search tree, jadi hasilnya tidak harus urut. Pilihan lain adalah preorder, postorder, dan urutan per tingkat.",
      en: "Inorder finishes the left subtree (10, 30, 40), then the root 50, then the right subtree. Node 70 has no left child, so 70 comes before 60. This tree is not a binary search tree, so the result does not have to be sorted. The other options are preorder, postorder and level order.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "java-binary-tree-1-count-leaves",
    prompt: {
      id: "Lengkapi countLeaves(root) agar mengembalikan banyaknya leaf, yaitu node yang tidak punya anak kiri maupun kanan. Tree kosong (null) punya 0 leaf. Tree berisi paling banyak 100 node.",
      en: "Complete countLeaves(root) so it returns the number of leaves, the nodes with no left and no right child. An empty tree (null) has 0 leaves. The tree has at most 100 nodes.",
    },
    starter: `${helpers}
int countLeaves(TreeNode root) {
    return 0;
}`,
    solution: `${helpers}
int countLeaves(TreeNode root) {
    if (root == null) return 0;
    if (root.left == null && root.right == null) return 1;
    return countLeaves(root.left) + countLeaves(root.right);
}`,
    explanation: {
      id: "Ada dua base case: null bernilai 0, dan node tanpa anak bernilai 1. Node lain menjumlahkan hasil kedua subtree. Node dengan satu anak bukan leaf.",
      en: "There are two base cases: null is worth 0, and a node without children is worth 1. Any other node adds the results of both subtrees. A node with one child is not a leaf.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countLeaves(new TreeNode(1, new TreeNode(2), new TreeNode(3)))", expected: "2" },
        { call: "countLeaves(new TreeNode(5))", expected: "1" },
        { call: "countLeaves(null)", expected: "0", hidden: true },
        { call: "countLeaves(new TreeNode(1, new TreeNode(2, new TreeNode(3, new TreeNode(4), null), null), null))", expected: "1", hidden: true },
        { call: "countLeaves(new TreeNode(7, new TreeNode(7, new TreeNode(7), new TreeNode(7)), new TreeNode(7)))", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-binary-tree-1-level-order",
    prompt: {
      id: "Program ini menelusuri tree per tingkat memakai ArrayDeque sebagai queue. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program walks a tree level by level with an ArrayDeque as the queue. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "poll() mengambil node dari depan, lalu anaknya masuk di belakang lewat add(), kiri dulu. Karena itu 19 diproses sebelum 12, walaupun 12 adalah anak dari node yang lebih dulu. order mencatat urutan per tingkat.",
      en: "poll() takes a node from the front and its children join at the back through add(), left first. So 19 is processed before 12, even though 12 is a child of an earlier node. order records the level order.",
    },
    task: {
      type: "trace",
      code: `${helpers}
void main() {
    TreeNode left = new TreeNode(14, new TreeNode(12), null);
    TreeNode root = new TreeNode(16, left, new TreeNode(19));
    ArrayDeque<TreeNode> queue = new ArrayDeque<>();
    queue.add(root);
    List<Integer> order = new ArrayList<>();
    while (!queue.isEmpty()) {
        TreeNode node = queue.poll();
        order.add(node.value);
        if (node.left != null) queue.add(node.left);
        if (node.right != null) queue.add(node.right);
    }
    IO.println(order);
}`,
      checkpoints: [
        { line: 24, visit: 1, variables: ["order"] },
        { line: 24, visit: 3, variables: ["order"] },
        { line: 24, visit: 4, variables: ["order"] },
      ],
    },
  },
  {
    ...base,
    id: "java-binary-tree-1-depths",
    prompt: predict,
    explanation: {
      id: "Ini postorder: IO.println baru berjalan setelah kedua anak selesai. depth dihitung dalam edge, jadi akar bernilai 0 dan setiap turun satu tingkat bertambah 1. Akar dicetak paling akhir.",
      en: "This is postorder: IO.println runs only after both children are done. depth is counted in edges, so the root is 0 and each step down adds 1. The root is printed last.",
    },
    task: {
      type: "output",
      code: `${helpers}
void walk(TreeNode node, int depth) {
    if (node == null) return;
    walk(node.left, depth + 1);
    walk(node.right, depth + 1);
    IO.println(node.value + " at " + depth);
}

void main() {
    TreeNode left = new TreeNode(2, null, new TreeNode(4));
    TreeNode root = new TreeNode(1, left, new TreeNode(3));
    walk(root, 0);
}`,
    },
  },
  {
    ...base,
    id: "java-binary-tree-1-at-depth",
    prompt: {
      id: "Lengkapi valuesAtDepth(root, depth) agar mengembalikan list berisi value semua node pada kedalaman depth, dari kiri ke kanan. Kedalaman dihitung dalam edge, jadi akar ada di kedalaman 0. depth bilangan bulat ≥ 0 dan tree berisi paling banyak 100 node. Jika tidak ada node di sana, kembalikan list kosong.",
      en: "Complete valuesAtDepth(root, depth) so it returns a list with the values of all nodes at the given depth, from left to right. Depth is counted in edges, so the root is at depth 0. depth is a whole number ≥ 0 and the tree has at most 100 nodes. Return an empty list when no node is there.",
    },
    starter: `${helpers}
List<Integer> valuesAtDepth(TreeNode root, int depth) {
    return new ArrayList<>();
}`,
    solution: `${helpers}
List<Integer> valuesAtDepth(TreeNode root, int depth) {
    List<Integer> found = new ArrayList<>();
    collect(root, depth, found);
    return found;
}

void collect(TreeNode node, int depth, List<Integer> found) {
    if (node == null) return;
    if (depth == 0) {
        found.add(node.value);
        return;
    }
    collect(node.left, depth - 1, found);
    collect(node.right, depth - 1, found);
}`,
    explanation: {
      id: "Kurangi depth setiap turun satu tingkat, lalu simpan value saat depth menjadi 0. Semua pemanggilan menambah ke list yang sama. Mengunjungi kiri sebelum kanan menghasilkan urutan dari kiri ke kanan. BFS per tingkat juga benar.",
      en: "Lower depth by one for each step down, and store the value when depth reaches 0. All calls add to the same list. Visiting left before right gives left to right order. A level by level BFS works too.",
    },
    task: {
      type: "code",
      tests: [
        { call: "valuesAtDepth(new TreeNode(1, new TreeNode(2), new TreeNode(3)), 1)", expected: "List.of(2, 3)" },
        { call: "valuesAtDepth(new TreeNode(9), 0)", expected: "List.of(9)" },
        { call: "valuesAtDepth(null, 0)", expected: "List.of()", hidden: true },
        { call: "valuesAtDepth(new TreeNode(1, new TreeNode(2), null), 4)", expected: "List.of()", hidden: true },
        {
          call: "valuesAtDepth(new TreeNode(1, new TreeNode(2, null, new TreeNode(4)), new TreeNode(3, new TreeNode(5), null)), 2)",
          expected: "List.of(4, 5)",
          hidden: true,
        },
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
          id: "Bayangkan bagan pertandingan atau folder di komputer. Ada satu titik paling atas, lalu setiap titik bisa bercabang ke bawah. Itulah tree.\n\nDi binary tree, setiap node punya paling banyak dua anak: `left` dan `right`. Node paling atas disebut root. Node tanpa anak disebut leaf. Anak yang tidak ada bernilai `null`.\n\nDi Java, node biasanya dibuat dengan class kecil berisi field `value`, `left`, dan `right`, yang diisi lewat constructor. Anak beserta semua keturunannya membentuk subtree, dan subtree itu juga sebuah tree.",
          en: "Picture a tournament bracket or the folders on a computer. There is one point at the top, and every point can branch downward. That is a tree.\n\nIn a binary tree, every node has at most two children: `left` and `right`. The top node is called the root. A node without children is a leaf. A missing child is `null`.\n\nIn Java, a node is usually made with a small class that has the fields `value`, `left` and `right`, set through a constructor. A child and all its descendants form a subtree, and that subtree is a tree too.",
        },
      },
      {
        title: { id: "Depth dan height", en: "Depth and height" },
        body: {
          id: "Depth sebuah node adalah banyaknya edge dari root ke node itu. Root punya depth 0. Sebagian buku menghitung node, bukan edge, jadi selalu cek aturannya.\n\nHeight adalah jarak terjauh ke bawah sampai leaf. Di program ini node `c` berada dua edge di bawah `a`, jadi outputnya adalah value milik `c`, yaitu `30`.",
          en: "The depth of a node is the number of edges from the root to it. The root has depth 0. Some books count nodes instead of edges, so always check the rule.\n\nThe height is the longest distance down to a leaf. In this program node `c` sits two edges below `a`, so the output is the value of `c`, which is `30`.",
        },
        code: `${helpers}
void main() {
    TreeNode c = new TreeNode(30);
    TreeNode b = new TreeNode(20, c, null);
    TreeNode a = new TreeNode(10, b, null);
    IO.println(a.left.left.value);
}`,
      },
      {
        title: { id: "Tiga urutan depth-first", en: "Three depth-first orders" },
        body: {
          id: "Traversal berarti mengunjungi setiap node sekali. Dengan recursion, method mengurus satu node lalu memanggil dirinya untuk kedua anak.\n\nPreorder: node, kiri, kanan. Inorder: kiri, node, kanan. Postorder: kiri, kanan, node. Yang berbeda hanya letak `IO.println` terhadap dua pemanggilan.\n\nProgram di bawah memakai inorder pada root 2 dengan anak 1 dan 3. Ia turun ke kiri dulu, jadi mencetak `1`, `2`, `3`. Kalau `IO.println(node.value)` dipindah ke atas `walk(node.left)`, hasilnya preorder: `2`, `1`, `3`.",
          en: "Traversal means visiting every node once. With recursion, the method handles one node and then calls itself for both children.\n\nPreorder: node, left, right. Inorder: left, node, right. Postorder: left, right, node. The only difference is where `IO.println` sits compared with the two calls.\n\nThe program below uses inorder on root 2 with children 1 and 3. It goes left first, so it prints `1`, `2`, `3`. If `IO.println(node.value)` moves above `walk(node.left)`, you get preorder: `2`, `1`, `3`.",
        },
        code: `${helpers}
void walk(TreeNode node) {
    if (node == null) return;
    walk(node.left);
    IO.println(node.value);
    walk(node.right);
}

void main() {
    walk(new TreeNode(2, new TreeNode(1), new TreeNode(3)));
}`,
      },
      {
        title: { id: "Per tingkat dengan queue", en: "Level by level with a queue" },
        body: {
          id: "Level order membaca tree dari atas ke bawah, kiri ke kanan. Pakai queue: ambil node dari depan, lalu masukkan anaknya di belakang. `ArrayDeque` cocok untuk ini: `add` menambah di belakang dan `poll` mengambil dari depan. `ArrayDeque` tidak menerima `null`, jadi periksa anak dulu sebelum memasukkannya.\n\nSetiap traversal mengunjungi n node sekali, jadi waktunya O(n). Recursion butuh call stack sedalam height. Tree yang terlalu dalam bisa membuat `StackOverflowError`. Queue bisa menampung satu tingkat penuh.",
          en: "Level order reads the tree from top to bottom, left to right. Use a queue: take a node from the front and add its children at the back. `ArrayDeque` fits this: `add` adds at the back and `poll` takes from the front. `ArrayDeque` does not accept `null`, so check a child before adding it.\n\nEvery traversal visits n nodes once, so the time is O(n). Recursion needs a call stack as deep as the height. A tree that is too deep can cause a `StackOverflowError`. The queue may hold a whole level.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat trace, gambar tree-nya dan beri nomor urutan kunjungan. Kesalahan umum: lupa base case `null`, tertukar antara preorder dan level order, dan mengira `walk` pindah ke kanan sebelum seluruh subtree kiri selesai.\n\nCara melacak recursion di tree: tulis satu baris untuk setiap pemanggilan yang belum selesai. Saat pemanggilan untuk anak kiri kembali, lanjutkan baris berikutnya di node induk. Jangan langsung pindah ke node lain sebelum kamu tahu di baris mana induknya berhenti.",
          en: "When you trace, draw the tree and number the visits. Common mistakes: forgetting the `null` base case, mixing up preorder and level order, and thinking `walk` moves right before the whole left subtree is done.\n\nTo trace recursion on a tree, write one row for every call that is not finished yet. When the call for the left child returns, continue with the next line in the parent node. Do not jump to another node before you know at which line the parent stopped.",
        },
      },
    ],
  },
  questions,
};

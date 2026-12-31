import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "java-binary-tree-1-move-subtree",
    prompt: predict,
    ...varying(
      [31, 42, 53, 64, 75],
      (int) => [int(30, 39), int(40, 49), int(50, 59), int(60, 69), int(70, 79)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Baris root.right = root.left; membuat dua sisi root menunjuk node ${b}. Lalu root.left dipindah ke anak kanan node itu, yaitu ${e}. Node ${b} sendiri tidak berubah, jadi anaknya tetap ${d} dan ${e}. Node ${c} tidak lagi terhubung ke tree.`,
          en: `The line root.right = root.left; makes both sides of the root point to node ${b}. Then root.left moves to the right child of that node, which is ${e}. Node ${b} itself does not change, so its children are still ${d} and ${e}. Node ${c} is no longer connected to the tree.`,
        },
        task: {
          type: "output",
          code: `${helpers}
void main() {
    TreeNode b = new TreeNode(${b}, new TreeNode(${d}), new TreeNode(${e}));
    TreeNode root = new TreeNode(${r}, b, new TreeNode(${c}));
    root.right = root.left;
    root.left = root.right.right;
    IO.println(root.left.value);
    IO.println(root.right.left.value);
    IO.println(root.right.value);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-binary-tree-1-right-first",
    prompt: predict,
    ...varying(
      [45, 36, 27, 18, 9, 54],
      (int) => [int(40, 49), int(30, 39), int(20, 29), int(10, 19), int(1, 9), int(50, 59)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `walk di sini memanggil kanan dulu, lalu mencetak node, baru ke kiri. Subtree kanan memberi ${f} lalu ${c}, kemudian akar ${r}, lalu subtree kiri memberi ${e}, ${b}, ${d}. Hasilnya adalah inorder yang dibaca terbalik.`,
          en: `walk here calls the right child first, then prints the node, and only then goes left. The right subtree gives ${f} then ${c}, then comes the root ${r}, and the left subtree gives ${e}, ${b}, ${d}. The result is the inorder read backwards.`,
        },
        task: {
          type: "output",
          code: `${helpers}
void walk(TreeNode node) {
    if (node == null) return;
    walk(node.right);
    IO.println(node.value);
    walk(node.left);
}

void main() {
    TreeNode left = new TreeNode(${b}, new TreeNode(${d}), new TreeNode(${e}));
    TreeNode right = new TreeNode(${c}, null, new TreeNode(${f}));
    walk(new TreeNode(${r}, left, right));
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-binary-tree-1-stack-walk",
    prompt: predict,
    ...varying(
      [8, 17, 26, 35, 44, 53],
      (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39), int(40, 49), int(50, 59)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `push menaruh di depan ArrayDeque dan pop mengambil dari depan juga, jadi ini stack, bukan queue. Anak kanan ${c} masuk terakhir dan diambil dulu, beserta seluruh subtree-nya (${f}, lalu ${e}). Baru setelah itu ${b} dan ${d}.`,
          en: `push puts at the front of the ArrayDeque and pop takes from the front too, so this is a stack, not a queue. The right child ${c} is added last and taken first, with its whole subtree (${f}, then ${e}). Only after that come ${b} and ${d}.`,
        },
        task: {
          type: "output",
          code: `${helpers}
void main() {
    TreeNode left = new TreeNode(${b}, new TreeNode(${d}), null);
    TreeNode right = new TreeNode(${c}, new TreeNode(${e}), new TreeNode(${f}));
    ArrayDeque<TreeNode> stack = new ArrayDeque<>();
    stack.push(new TreeNode(${r}, left, right));
    while (!stack.isEmpty()) {
        TreeNode node = stack.pop();
        IO.println(node.value);
        if (node.left != null) stack.push(node.left);
        if (node.right != null) stack.push(node.right);
    }
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-binary-tree-1-follow-path",
    prompt: {
      id: "Program ini turun dari akar mengikuti huruf di path: R ke kanan, L ke kiri. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program goes down from the root by following the letters in path: R goes right, L goes left. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [21, 32, 43, 54, 65],
      (int) => [int(20, 29), int(30, 39), int(40, 49), int(50, 59), int(60, 69)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Dari akar ${r}: R menuju ${c}, R menuju ${d}, lalu L menuju ${e}. depth naik satu setiap melewati satu edge, jadi node ${e} punya depth 3, walaupun ia node keempat di jalur itu.`,
          en: `From the root ${r}: R leads to ${c}, R leads to ${d}, then L leads to ${e}. depth grows by one for every edge, so node ${e} has depth 3, although it is the fourth node on that path.`,
        },
        task: {
          type: "trace",
          code: `${helpers}
void main() {
    TreeNode d = new TreeNode(${d}, new TreeNode(${e}), null);
    TreeNode c = new TreeNode(${c}, null, d);
    TreeNode current = new TreeNode(${r}, new TreeNode(${b}), c);
    String path = "RRL";
    int depth = 0;
    int seen = current.value;
    for (int i = 0; i < path.length(); i++) {
        current = path.charAt(i) == 'L' ? current.left : current.right;
        depth++;
        seen = current.value;
    }
    IO.println(seen + " " + depth);
}`,
          checkpoints: [
            { line: 26, visit: 1, variables: ["depth", "seen"] },
            { line: 26, visit: 2, variables: ["depth", "seen"] },
            { line: 26, visit: 3, variables: ["depth", "seen"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-binary-tree-1-open-calls",
    prompt: {
      id: "path dipakai untuk mencatat node yang pemanggilannya belum selesai. Isi nilai path tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "path records the nodes whose calls are not finished yet. Fill in path right after the given line has run. Write a list like [1, 2].",
    },
    explanation: {
      id: "Baris path.add menambah node saat pemanggilan mulai, dan path.removeLast() membuangnya saat selesai. Jadi path selalu berisi jalur dari akar ke node sekarang. Setelah 8 dan 6 selesai, keduanya sudah hilang ketika 7 masuk. Panjang path dikurangi 1 adalah depth node sekarang.",
      en: "The path.add line adds a node when its call starts, and path.removeLast() removes it when the call ends. So path always holds the way from the root to the current node. After 8 and 6 finish, both are gone when 7 is added. The size of path minus 1 is the depth of the current node.",
    },
    task: {
      type: "trace",
      code: `${helpers}
List<Integer> path = new ArrayList<>();

void walk(TreeNode node) {
    if (node == null) return;
    path.add(node.value);
    walk(node.left);
    walk(node.right);
    path.removeLast();
}

void main() {
    TreeNode left = new TreeNode(6, null, new TreeNode(8));
    walk(new TreeNode(5, left, new TreeNode(7)));
}`,
      checkpoints: [
        { line: 20, visit: 3, variables: ["path"] },
        { line: 23, visit: 1, variables: ["path"] },
        { line: 20, visit: 4, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "java-binary-tree-1-depth-height",
    prompt: {
      id: "new TreeNode(value, left, right) membuat node, new TreeNode(value) membuat node tanpa anak, dan anak yang tidak ada bernilai null. Depth dan height dihitung dalam edge. Berapa depth node 9 dan height node 3?",
      en: "new TreeNode(value, left, right) creates a node, new TreeNode(value) creates a node without children, and a missing child is null. Depth and height are counted in edges. What are the depth of node 9 and the height of node 3?",
    },
    code: `${helpers}
TreeNode root = new TreeNode(1,
    new TreeNode(2, new TreeNode(4, new TreeNode(9), null), null),
    new TreeNode(3, new TreeNode(5), new TreeNode(6, null, new TreeNode(7, new TreeNode(8), null))));

void main() {
}`,
    choices: [
      {
        prompt: { id: "Depth node 9", en: "Depth of node 9" },
        options: [
          { id: "3", en: "3" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "8", en: "8" },
        ],
      },
      {
        prompt: { id: "Height node 3", en: "Height of node 3" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "Depth node 9 dihitung dari akar: 1 ke 2, 2 ke 4, 4 ke 9, jadi 3 edge. Height node 3 dihitung ke bawah sampai leaf terjauh: 3, 6, 7, 8, jadi 3 edge. Value node tidak ada hubungannya dengan depth atau height.",
      en: "The depth of node 9 is counted from the root: 1 to 2, 2 to 4, 4 to 9, so 3 edges. The height of node 3 is counted down to the farthest leaf: 3, 6, 7, 8, so 3 edges. The value of a node has nothing to do with depth or height.",
    },
    task: { type: "choice", answers: [0, 3] },
  },
  {
    ...base,
    id: "java-binary-tree-1-memory-use",
    prompt: {
      id: "Tree ini ditelusuri dengan dua cara: per tingkat memakai queue, dan dengan method rekursif yang langsung kembali saat node null. Seberapa banyak yang harus disimpan?",
      en: "This tree is walked in two ways: level by level with a queue, and with a recursive method that returns at once for a null node. How much has to be stored?",
    },
    code: `${helpers}
TreeNode root = new TreeNode(10,
    new TreeNode(20, new TreeNode(40, new TreeNode(80), null), new TreeNode(50)),
    new TreeNode(30, new TreeNode(60), new TreeNode(70)));

void main() {
}`,
    choices: [
      {
        prompt: { id: "Isi queue paling banyak, dilihat di akhir setiap putaran", en: "Largest queue size, checked at the end of each round" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "8", en: "8" },
        ],
      },
      {
        prompt: { id: "Paling banyak pemanggilan untuk node (bukan null) yang belum selesai bersamaan", en: "Most calls for nodes (not null) unfinished at the same time" },
        options: [
          { id: "3", en: "3" },
          { id: "6", en: "6" },
          { id: "4", en: "4" },
          { id: "8", en: "8" },
        ],
      },
    ],
    explanation: {
      id: "Setelah node 30 diproses, queue berisi 40, 50, 60, 70, jadi 4. Recursion hanya menyimpan satu jalur: paling dalam 10, 20, 40, 80, juga 4 pemanggilan. Tidak ada cara yang harus menyimpan semua 8 node sekaligus.",
      en: "After node 30 is processed the queue holds 40, 50, 60 and 70, so 4. Recursion only keeps one path: the deepest is 10, 20, 40, 80, which is also 4 calls. Neither way has to hold all 8 nodes at once.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "java-binary-tree-1-fix-level-order",
    prompt: {
      id: "levelOrder(root) seharusnya mengembalikan value dari atas ke bawah, kiri ke kanan, tetapi urutannya salah. Cari dan perbaiki bugnya. Tree kosong menghasilkan list kosong. Tree berisi paling banyak 100 node.",
      en: "levelOrder(root) should return the values from top to bottom, left to right, but the order is wrong. Find and fix the bug. An empty tree gives an empty list. The tree has at most 100 nodes.",
    },
    starter: `${helpers}
List<Integer> levelOrder(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    ArrayDeque<TreeNode> queue = new ArrayDeque<>();
    queue.add(root);
    while (!queue.isEmpty()) {
        TreeNode node = queue.pollLast();
        result.add(node.value);
        if (node.left != null) queue.add(node.left);
        if (node.right != null) queue.add(node.right);
    }
    return result;
}`,
    solution: `${helpers}
List<Integer> levelOrder(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    ArrayDeque<TreeNode> queue = new ArrayDeque<>();
    queue.add(root);
    while (!queue.isEmpty()) {
        TreeNode node = queue.poll();
        result.add(node.value);
        if (node.left != null) queue.add(node.left);
        if (node.right != null) queue.add(node.right);
    }
    return result;
}`,
    explanation: {
      id: "pollLast() mengambil dari belakang, tempat add baru saja menaruh node, jadi deque itu berperilaku sebagai stack. Queue harus diambil dari depan dengan poll().",
      en: "pollLast() takes from the back, where add has just put a node, so the deque behaves as a stack. A queue must be read from the front with poll().",
    },
    task: {
      type: "code",
      tests: [
        { call: "levelOrder(new TreeNode(1, new TreeNode(2), new TreeNode(3)))", expected: "List.of(1, 2, 3)" },
        { call: "levelOrder(new TreeNode(1, new TreeNode(2, new TreeNode(4), null), new TreeNode(3)))", expected: "List.of(1, 2, 3, 4)" },
        { call: "levelOrder(null)", expected: "List.of()", hidden: true },
        { call: "levelOrder(new TreeNode(6))", expected: "List.of(6)", hidden: true },
        {
          call: "levelOrder(new TreeNode(5, new TreeNode(4, null, new TreeNode(2)), new TreeNode(8, new TreeNode(7), new TreeNode(9))))",
          expected: "List.of(5, 4, 8, 2, 7, 9)",
          hidden: true,
        },
      ],
    },
  },
  {
    ...base,
    id: "java-binary-tree-1-value-at-path",
    prompt: {
      id: "Lengkapi valueAt(root, path). path berisi huruf L (ke kiri) dan R (ke kanan), dibaca dari akar. Kembalikan value node tujuan. path kosong berarti akar. Jika jalurnya keluar dari tree, atau tree kosong, kembalikan -1. Semua value ≥ 0, dan path berisi paling banyak 100 huruf.",
      en: "Complete valueAt(root, path). path holds the letters L (go left) and R (go right), read from the root. Return the value of the node you reach. An empty path means the root. If the path leaves the tree, or the tree is empty, return -1. All values are ≥ 0, and path has at most 100 letters.",
    },
    starter: `${helpers}
int valueAt(TreeNode root, String path) {
    return -1;
}`,
    solution: `${helpers}
int valueAt(TreeNode root, String path) {
    TreeNode node = root;
    for (int i = 0; i < path.length(); i++) {
        if (node == null) return -1;
        node = path.charAt(i) == 'L' ? node.left : node.right;
    }
    return node == null ? -1 : node.value;
}`,
    explanation: {
      id: "Pindahkan referensi satu edge untuk setiap huruf. Periksa null sebelum membaca anak, dan periksa sekali lagi setelah loop, karena langkah terakhir juga bisa berakhir di tempat kosong.",
      en: "Move the reference one edge for every letter. Check for null before reading a child, and check once more after the loop, because the last step can also end on an empty spot.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'valueAt(new TreeNode(1, new TreeNode(2), new TreeNode(3)), "R")', expected: "3" },
        { call: 'valueAt(new TreeNode(1, new TreeNode(2, null, new TreeNode(4)), null), "LR")', expected: "4" },
        { call: 'valueAt(new TreeNode(9), "")', expected: "9", hidden: true },
        { call: 'valueAt(new TreeNode(9), "L")', expected: "-1", hidden: true },
        { call: 'valueAt(new TreeNode(1, new TreeNode(2), null), "RLL")', expected: "-1", hidden: true },
        { call: 'valueAt(null, "")', expected: "-1", hidden: true },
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

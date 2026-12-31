import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "binary-tree-2" };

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
    id: "java-binary-tree-2-sizes",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Setiap node baru bisa menghitung ukurannya setelah kedua anaknya selesai. Jadi urutannya postorder: 12 (ukuran 1), 14 (ukuran 1), 13 (ukuran 2), lalu 11 (ukuran 4).",
      en: "A node can compute its size only after both children are done. So the order is postorder: 12 (size 1), 14 (size 1), 13 (size 2) and then 11 (size 4).",
    },
    task: {
      type: "output",
      code: `${helpers}
int size(TreeNode node) {
    if (node == null) return 0;
    int total = 1 + size(node.left) + size(node.right);
    IO.println(node.value + ": " + total);
    return total;
}

void main() {
    TreeNode right = new TreeNode(13, new TreeNode(14), null);
    TreeNode root = new TreeNode(11, new TreeNode(12), right);
    size(root);
}`,
    },
  },
  {
    ...base,
    id: "java-binary-tree-2-best-path",
    prompt: {
      id: "Lengkapi bestPath(root) agar mengembalikan jumlah value terbesar pada jalur dari akar ke sebuah leaf. Jalur harus berakhir di leaf (node tanpa anak). Tree berisi paling banyak 100 node dengan value -1000 sampai 1000. Untuk tree kosong, kembalikan 0.",
      en: "Complete bestPath(root) so it returns the largest sum of values on a path from the root to a leaf. The path must end at a leaf (a node without children). The tree has at most 100 nodes with values from -1000 to 1000. Return 0 for an empty tree.",
    },
    starter: `${helpers}
int bestPath(TreeNode root) {
    return 0;
}`,
    solution: `${helpers}
int bestPath(TreeNode root) {
    if (root == null) return 0;
    if (root.left == null) return root.value + bestPath(root.right);
    if (root.right == null) return root.value + bestPath(root.left);
    return root.value + Math.max(bestPath(root.left), bestPath(root.right));
}`,
    explanation: {
      id: "Node dengan satu anak harus meneruskan jalur ke anak itu. Kalau kamu mengambil max dari kedua sisi begitu saja, sisi null bernilai 0 dan mengalahkan anak yang negatif, padahal null bukan leaf.",
      en: "A node with one child has to continue the path into that child. If you just take the max of both sides, the null side is worth 0 and beats a negative child, although null is not a leaf.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestPath(new TreeNode(1, new TreeNode(2), new TreeNode(3)))", expected: "4" },
        { call: "bestPath(new TreeNode(5, new TreeNode(4, new TreeNode(1), null), new TreeNode(2)))", expected: "10" },
        { call: "bestPath(null)", expected: "0", hidden: true },
        { call: "bestPath(new TreeNode(-8))", expected: "-8", hidden: true },
        { call: "bestPath(new TreeNode(1, new TreeNode(-5), null))", expected: "-4", hidden: true },
        { call: "bestPath(new TreeNode(-1, new TreeNode(-2), new TreeNode(-3)))", expected: "-3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-binary-tree-2-null-calls",
    prompt: {
      id: "work(n) membuat tree berbentuk rantai dengan n node, lalu mengunjunginya. Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds a tree shaped like a chain with n nodes and then visits it. Count only the IO.println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "visit mencetak sekali per pemanggilan, termasuk untuk anak null. Ada n node dan n + 1 anak kosong, jadi totalnya 2n + 1. Untuk n = 8 hasilnya 17, dan tumbuhnya linear walaupun ada dua pemanggilan rekursif.",
      en: "visit prints once per call, including for null children. There are n nodes and n + 1 empty children, so the total is 2n + 1. For n = 8 that is 17, and the growth is linear even with two recursive calls.",
    },
    task: {
      type: "complexity",
      code: `${helpers}
void visit(TreeNode node) {
    IO.println("visit");
    if (node == null) return;
    visit(node.left);
    visit(node.right);
}

void work(int n) {
    TreeNode root = null;
    for (int i = 0; i < n; i++) {
        root = new TreeNode(i, root, null);
    }
    visit(root);
}`,
      call: "work(n)",
      n: 8,
      formula: "2n+1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "java-binary-tree-2-height-trace",
    prompt: {
      id: "height menghitung tinggi dalam jumlah node, jadi tree kosong bernilai 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "height counts in nodes, so an empty tree is 0. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    explanation: {
      id: "Baris int h = 1 + Math.max(l, r); pertama kali tercapai di node 3, dengan l dan r bernilai 0. Lalu node 2, dengan l = 1. Berikutnya node 4, dan terakhir akar dengan l = 2 dan r = 1.",
      en: "The line int h = 1 + Math.max(l, r); is first reached at node 3, with l and r both 0. Then comes node 2, with l = 1. Next is node 4, and last the root with l = 2 and r = 1.",
    },
    task: {
      type: "trace",
      code: `${helpers}
int height(TreeNode node) {
    if (node == null) return 0;
    int l = height(node.left);
    int r = height(node.right);
    int h = 1 + Math.max(l, r);
    return h;
}

void main() {
    TreeNode left = new TreeNode(2, new TreeNode(3), null);
    TreeNode root = new TreeNode(1, left, new TreeNode(4));
    IO.println(height(root));
}`,
      checkpoints: [
        { line: 20, visit: 1, variables: ["l", "r", "h"] },
        { line: 20, visit: 2, variables: ["l", "r", "h"] },
        { line: 20, visit: 4, variables: ["l", "r", "h"] },
      ],
    },
  },
  {
    ...base,
    id: "java-binary-tree-2-one-child",
    prompt: {
      id: "new TreeNode(value, left, right) membuat node, new TreeNode(value) membuat node tanpa anak, dan anak yang tidak ada bernilai null. Apa yang dicetak program ini?",
      en: "new TreeNode(value, left, right) creates a node, new TreeNode(value) creates a node without children, and a missing child is null. What does this program print?",
    },
    code: `${helpers}
int f(TreeNode t) {
    if (t == null) return 0;
    int only = (t.left == null) != (t.right == null) ? 1 : 0;
    return only + f(t.left) + f(t.right);
}

void main() {
    TreeNode left = new TreeNode(2,
        new TreeNode(4, null, new TreeNode(7)), null);
    TreeNode right = new TreeNode(3,
        new TreeNode(5, new TreeNode(8), null), new TreeNode(6));
    IO.println(f(new TreeNode(1, left, right)));
}`,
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
      id: "only bernilai 1 jika tepat satu anak bernilai null. Node 2, 4, dan 5 memenuhi syarat itu, jadi hasilnya 3. Node 1 dan 3 punya dua anak, sedangkan 6, 7, dan 8 tidak punya anak.",
      en: "only is 1 when exactly one child is null. Nodes 2, 4 and 5 match, so the result is 3. Nodes 1 and 3 have two children, while 6, 7 and 8 have none.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "java-binary-tree-2-symmetric",
    prompt: {
      id: "Lengkapi isSymmetric(root) agar mengembalikan true jika tree merupakan cermin dirinya sendiri: bentuk subtree kiri dan kanan saling mencerminkan, dan value di posisi yang berpasangan sama. Tree kosong dianggap simetris. Tree berisi paling banyak 100 node.",
      en: "Complete isSymmetric(root) so it returns true when the tree is a mirror of itself: the shapes of the left and right subtrees mirror each other, and values in paired positions are equal. An empty tree counts as symmetric. The tree has at most 100 nodes.",
    },
    starter: `${helpers}
boolean isSymmetric(TreeNode root) {
    return false;
}`,
    solution: `${helpers}
boolean mirrors(TreeNode a, TreeNode b) {
    if (a == null || b == null) return a == null && b == null;
    return a.value == b.value && mirrors(a.left, b.right) && mirrors(a.right, b.left);
}

boolean isSymmetric(TreeNode root) {
    return root == null || mirrors(root.left, root.right);
}`,
    explanation: {
      id: "Buat method yang membandingkan dua node sekaligus. Yang dipasangkan adalah kiri dengan kanan, dan kanan dengan kiri. Membandingkan list traversal saja tidak cukup, karena bentuk yang berbeda bisa memberi list yang sama.",
      en: "Write a method that compares two nodes at once. Pair left with right, and right with left. Comparing traversal lists alone is not enough, because different shapes can give the same list.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isSymmetric(new TreeNode(1, new TreeNode(2), new TreeNode(2)))", expected: "true" },
        { call: "isSymmetric(new TreeNode(1, new TreeNode(2), new TreeNode(3)))", expected: "false" },
        { call: "isSymmetric(null)", expected: "true", hidden: true },
        { call: "isSymmetric(new TreeNode(4))", expected: "true", hidden: true },
        {
          call: "isSymmetric(new TreeNode(1, new TreeNode(2, new TreeNode(3), null), new TreeNode(2, new TreeNode(3), null)))",
          expected: "false",
          hidden: true,
        },
        {
          call: "isSymmetric(new TreeNode(1, new TreeNode(2, null, new TreeNode(3)), new TreeNode(2, new TreeNode(3), null)))",
          expected: "true",
          hidden: true,
        },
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
          id: "Untuk ukuran, gabungannya `1 + kiri + kanan`. Untuk tinggi dalam jumlah node, gabungannya `1 + Math.max(kiri, kanan)`. Tree kosong bernilai 0 untuk keduanya.\n\nDi program ini root punya satu anak kiri yang juga punya satu anak, ditambah satu anak kanan. Program mencetak `4` lalu `3`.\n\nTrace `size` dari bawah. Leaf di ujung kiri bernilai 1. Anak kiri root mendapat 1 dari anaknya dan 0 dari sisi kosong, jadi bernilai 2. Anak kanan root adalah leaf, jadi bernilai 1. Root menjumlahkan 1, 2, dan 1 sehingga hasilnya 4.\n\nTinggi memakai pola yang sama, tetapi hanya mengambil sisi terbesar. Root mendapat 2 dari kiri dan 1 dari kanan, lalu memberi 3.",
          en: "For size, the combination is `1 + left + right`. For height counted in nodes, it is `1 + Math.max(left, right)`. An empty tree is worth 0 for both.\n\nIn this program the root has a left child, which has one child, plus a right child. The program prints `4` and then `3`.\n\nTrace `size` from the bottom. The leaf at the far left is worth 1. The left child of the root gets 1 from its child and 0 from the empty side, so it is worth 2. The right child of the root is a leaf, so it is worth 1. The root adds 1, 2 and 1, which gives 4.\n\nHeight uses the same pattern but only takes the larger side. The root gets 2 from the left and 1 from the right, and returns 3.",
        },
        code: `${helpers}
int size(TreeNode t) {
    if (t == null) return 0;
    return 1 + size(t.left) + size(t.right);
}

int height(TreeNode t) {
    if (t == null) return 0;
    return 1 + Math.max(height(t.left), height(t.right));
}

void main() {
    TreeNode left = new TreeNode(2, new TreeNode(3), null);
    TreeNode root = new TreeNode(1, left, new TreeNode(4));
    IO.println(size(root));
    IO.println(height(root));
}`,
      },
      {
        title: { id: "Jebakan satu anak", en: "The one-child trap" },
        body: {
          id: "Hati-hati saat pertanyaannya tentang leaf, misalnya kedalaman leaf terdekat. Node dengan satu anak bukan leaf. Sisi yang `null` tidak boleh dianggap sebagai jalur.\n\nDi program ini root hanya punya anak kiri. Rumus `1 + Math.min(kiri, kanan)` memberi `1`, seolah root adalah leaf. Method yang benar meneruskan ke anak yang ada dan memberi `2`.",
          en: "Be careful when the question is about leaves, such as the depth of the nearest leaf. A node with one child is not a leaf. The `null` side must not count as a path.\n\nIn this program the root only has a left child. The formula `1 + Math.min(left, right)` gives `1`, as if the root were a leaf. The correct method continues into the existing child and gives `2`.",
        },
        code: `${helpers}
int nearest(TreeNode t) {
    if (t == null) return 0;
    if (t.left == null) return 1 + nearest(t.right);
    if (t.right == null) return 1 + nearest(t.left);
    return 1 + Math.min(nearest(t.left), nearest(t.right));
}

void main() {
    IO.println(nearest(new TreeNode(1, new TreeNode(2), null)));
}`,
      },
      {
        title: { id: "Membawa informasi ke bawah", en: "Carrying information down" },
        body: {
          id: "Kadang anak butuh tahu sesuatu dari leluhurnya, misalnya jumlah dari root sampai sini. Kirim lewat parameter. Informasi turun lewat argumen, dan hasil naik lewat return.\n\nUntuk membandingkan dua tree atau dua sisi, tulis method dengan dua node sebagai parameter. Periksa dulu kasus salah satu `null`.\n\nSetiap node dikunjungi sekali, jadi waktunya O(n). Hati-hati memanggil `height` di setiap node: itu mengulang pekerjaan dan bisa menjadi O(n²).",
          en: "Sometimes a child needs to know something from its ancestors, such as the sum from the root to here. Send it as a parameter. Information goes down as arguments, and results come up as return values.\n\nTo compare two trees or two sides, write a method that takes two nodes. First handle the case where one is `null`.\n\nEvery node is visited once, so the time is O(n). Be careful about calling `height` at every node: it repeats work and can become O(n²).",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tiga pertanyaan: apa jawaban untuk `null`, apa yang diminta dari anak, dan bagaimana menggabungkannya. Uji tree kosong, satu node, dan tree yang berbentuk rantai.\n\nContoh cara berpikir untuk menjumlahkan semua value: tree kosong bernilai 0. Jawaban kiri dan kanan dianggap sudah benar. Gabungannya adalah value node sekarang ditambah kedua jawaban itu. Kamu tidak perlu membayangkan seluruh pemanggilan sekaligus.\n\nKesalahan yang sering terjadi adalah lupa memakai hasil yang dikembalikan anak. Memanggil method untuk subtree tanpa menyimpan atau menggabungkan hasilnya tidak mengubah jawaban apa pun. Kesalahan lain adalah membaca field dari node yang `null` karena base case diletakkan terlalu bawah. Program lalu berhenti dengan `NullPointerException`.",
          en: "Three questions: what is the answer for `null`, what do you ask the children, and how do you combine it. Test the empty tree, a single node and a tree shaped like a chain.\n\nAn example of this way of thinking for adding all values: an empty tree is 0. Trust that the left and right answers are correct. The combination is the value of the current node plus those two answers. You do not need to picture every call at once.\n\nA common mistake is not using the result that a child returns. Calling the method on a subtree without storing or combining the result changes nothing in the answer. Another mistake is reading a field of a `null` node because the base case comes too late. The program then stops with a `NullPointerException`.",
        },
      },
    ],
  },
  questions,
};

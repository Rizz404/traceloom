import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "binary-tree-2" };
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
  {
    ...base,
    id: "java-binary-tree-2-lost-result",
    prompt: predict,
    ...varying(
      [9, 8, 3, 1, 6],
      (int) => [int(1, 9), int(5, 9), int(1, 4), int(1, 4), int(5, 9)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Baris total(node.left); memanggil anak kiri tetapi membuang hasilnya. Node di bawah tetap dikunjungi dan dicetak, tetapi jumlahnya tidak pernah naik lewat sisi kiri. Jadi node ${b} mencetak ${b + e}, dan akar mencetak ${r + c}.`,
          en: `The line total(node.left); calls the left child but throws the result away. The nodes there are still visited and printed, but their sum never travels up the left side. So node ${b} prints ${b + e}, and the root prints ${r + c}.`,
        },
        task: {
          type: "output",
          code: `${helpers}
int total(TreeNode node) {
    if (node == null) return 0;
    int sum = node.value;
    total(node.left);
    sum += total(node.right);
    IO.println(node.value + " " + sum);
    return sum;
}

void main() {
    TreeNode left = new TreeNode(${b}, new TreeNode(${d}), new TreeNode(${e}));
    total(new TreeNode(${r}, left, new TreeNode(${c})));
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-binary-tree-2-path-sums",
    prompt: predict,
    ...varying(
      [3, 8, 2, 2, 3, 4],
      (int) => [int(1, 9), int(5, 9), int(1, 4), int(1, 2), int(2, 3), int(4, 6)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `sum membawa jumlah dari akar turun ke anak, dan hanya leaf yang mencetak. Jalurnya ${r} + ${b} + ${e}, lalu ${r} + ${b} + ${f}, lalu ${r} + ${c} + ${d}. Setiap pemanggilan punya here sendiri, jadi jalur sebelumnya tidak ikut terbawa.`,
          en: `sum carries the total from the root down to the children, and only leaves print. The paths are ${r} + ${b} + ${e}, then ${r} + ${b} + ${f}, then ${r} + ${c} + ${d}. Every call has its own here, so an earlier path is not carried along.`,
        },
        task: {
          type: "output",
          code: `${helpers}
void walk(TreeNode node, int sum) {
    if (node == null) return;
    int here = sum + node.value;
    if (node.left == null && node.right == null) IO.println(here);
    walk(node.left, here);
    walk(node.right, here);
}

void main() {
    TreeNode left = new TreeNode(${b}, new TreeNode(${e}), new TreeNode(${f}));
    TreeNode right = new TreeNode(${c}, new TreeNode(${d}), null);
    walk(new TreeNode(${r}, left, right), 0);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-binary-tree-2-path-number",
    prompt: {
      id: "Setiap node berisi satu digit. Program membentuk angka dari akar ke bawah dan menjumlahkan angka di setiap leaf. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Every node holds one digit. The program builds a number from the root downward and adds up the number at every leaf. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 5, 9, 7],
      (int) => [int(1, 3), int(4, 5), int(8, 9), int(6, 7)],
      ([r, b, c, d]) => ({
        explanation: {
          id: `Setiap turun, angka induk dikali 10 lalu ditambah digit anak. Di node ${d} hasilnya ${100 * r + 10 * b + d}. Saat pindah ke node ${c}, above kembali ${r}, karena tiap pemanggilan punya above sendiri. total akhir ${100 * r + 10 * b + d} + ${10 * r + c} = ${110 * r + 10 * b + c + d}.`,
          en: `Going down, the parent number is multiplied by 10 and the child digit is added. At node ${d} this gives ${100 * r + 10 * b + d}. Moving to node ${c}, above is ${r} again, because every call has its own above. The final total is ${100 * r + 10 * b + d} + ${10 * r + c} = ${110 * r + 10 * b + c + d}.`,
        },
        task: {
          type: "trace",
          code: `${helpers}
int total = 0;

void walk(TreeNode node, int above) {
    if (node == null) return;
    int number = above * 10 + node.value;
    if (node.left == null && node.right == null) {
        total += number;
    }
    walk(node.left, number);
    walk(node.right, number);
}

void main() {
    TreeNode left = new TreeNode(${b}, null, new TreeNode(${d}));
    walk(new TreeNode(${r}, left, new TreeNode(${c})), 0);
    IO.println(total);
}`,
          checkpoints: [
            { line: 20, visit: 3, variables: ["above", "number"] },
            { line: 20, visit: 4, variables: ["above", "number"] },
            { line: 22, visit: 2, variables: ["total"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-binary-tree-2-diameter-trace",
    prompt: {
      id: "best mencatat jalur terpanjang antara dua node, dihitung dalam edge. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "best records the longest path between two nodes, counted in edges. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    explanation: {
      id: "Jalur yang berbelok di sebuah node punya panjang l + r. Nilai terbesar, 4, ditemukan di anak kiri akar, bukan di akar, yang hanya punya l + r = 3. Karena itu best disimpan di luar method, sementara return value tetap berupa tinggi.",
      en: "A path that turns at a node has length l + r. The largest value, 4, is found at the left child of the root, not at the root, which only has l + r = 3. That is why best is kept outside the method, while the return value stays the height.",
    },
    task: {
      type: "trace",
      code: `${helpers}
int best = 0;

int height(TreeNode node) {
    if (node == null) return 0;
    int l = height(node.left);
    int r = height(node.right);
    best = Math.max(best, l + r);
    return 1 + Math.max(l, r);
}

void main() {
    TreeNode a = new TreeNode(1, null, new TreeNode(2));
    TreeNode b = new TreeNode(3, new TreeNode(4), null);
    height(new TreeNode(5, new TreeNode(6, a, b), null));
    IO.println(best);
}`,
      checkpoints: [
        { line: 22, visit: 2, variables: ["l", "r", "best"] },
        { line: 22, visit: 5, variables: ["l", "r", "best"] },
        { line: 22, visit: 6, variables: ["l", "r", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "java-binary-tree-2-height-edges",
    prompt: {
      id: "Sekarang tinggi dihitung dalam edge: tree berisi satu node punya tinggi 0. new TreeNode(value, left, right) membuat node, new TreeNode(value) membuat node tanpa anak, dan anak yang tidak ada bernilai null. Nilai X di kode ini salah. X seharusnya berapa, dan berapa h(root) setelah diperbaiki?",
      en: "Height is now counted in edges: a tree with one node has height 0. new TreeNode(value, left, right) creates a node, new TreeNode(value) creates a node without children, and a missing child is null. The value of X in this code is wrong. What should X be, and what is h(root) after the fix?",
    },
    code: `${helpers}
TreeNode root = new TreeNode(12,
    new TreeNode(11, new TreeNode(13, null, new TreeNode(14)), null),
    new TreeNode(15));

int h(TreeNode t) {
    int X = 0;
    if (t == null) return X;
    return 1 + Math.max(h(t.left), h(t.right));
}

void main() {
}`,
    choices: [
      {
        prompt: { id: "Nilai X yang benar", en: "The correct value of X" },
        options: [
          { id: "0", en: "0" },
          { id: "-1", en: "-1" },
          { id: "1", en: "1" },
          { id: "-2", en: "-2" },
        ],
      },
      {
        prompt: { id: "h(root) dengan X itu", en: "h(root) with that X" },
        options: [
          { id: "3", en: "3" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "Satu node harus memberi 0, yaitu 1 + max(X, X), jadi X harus -1, bukan 0 seperti di kode. Jalur terpanjang 12, 11, 13, 14 punya 3 edge. Dengan X = 0 hasilnya 4, yaitu banyaknya node.",
      en: "A single node must give 0, which is 1 + max(X, X), so X must be -1, not 0 as in the code. The longest path 12, 11, 13, 14 has 3 edges. With X = 0 the result is 4, the number of nodes.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "java-binary-tree-2-null-max",
    prompt: {
      id: "biggest seharusnya mengembalikan value terbesar. new TreeNode(value, left, right) membuat node, new TreeNode(value) membuat node tanpa anak, dan anak yang tidak ada bernilai null. Apa hasil kedua pemanggilan ini?",
      en: "biggest is meant to return the largest value. new TreeNode(value, left, right) creates a node, new TreeNode(value) creates a node without children, and a missing child is null. What do these two calls return?",
    },
    code: `${helpers}
int biggest(TreeNode t) {
    if (t == null) return 0;
    return Math.max(t.value, Math.max(biggest(t.left), biggest(t.right)));
}

void main() {
    int first = biggest(new TreeNode(-6, new TreeNode(-1), new TreeNode(-10)));
    int second = biggest(new TreeNode(-2, new TreeNode(-9, new TreeNode(5), null), new TreeNode(4)));
}`,
    choices: [
      {
        prompt: { id: "first", en: "first" },
        options: [
          { id: "-1", en: "-1" },
          { id: "-6", en: "-6" },
          { id: "0", en: "0" },
          { id: "-10", en: "-10" },
        ],
      },
      {
        prompt: { id: "second", en: "second" },
        options: [
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "0", en: "0" },
          { id: "-2", en: "-2" },
        ],
      },
    ],
    explanation: {
      id: "Anak null memberi 0, dan 0 lebih besar dari semua value negatif, jadi first bernilai 0 padahal tidak ada node berisi 0. second benar, 5, karena ada value positif. Bug ini hanya terlihat kalau semua value negatif.",
      en: "A null child gives 0, and 0 is larger than every negative value, so first is 0 although no node holds 0. second is correct, 5, because there is a positive value. The bug only shows when all values are negative.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "java-binary-tree-2-height-everywhere",
    prompt: {
      id: "work(n) membuat rantai n node, lalu memanggil height untuk setiap node. Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds a chain of n nodes and then calls height for every node. Count only the IO.println() calls when work(n) is called once. How many are there for n = 8, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "height pada node teratas melewati n node, pada node berikutnya n - 1, dan seterusnya sampai 1. Totalnya n(n + 1) / 2, yaitu 36 untuk n = 8. Walaupun walk hanya mengunjungi setiap node sekali, height mengulang pekerjaan yang sama.",
      en: "height on the top node passes n nodes, on the next node n - 1, and so on down to 1. The total is n(n + 1) / 2, which is 36 for n = 8. Although walk visits every node only once, height repeats the same work.",
    },
    task: {
      type: "complexity",
      code: `${helpers}
int height(TreeNode node) {
    if (node == null) return 0;
    IO.println("look");
    return 1 + Math.max(height(node.left), height(node.right));
}

void walk(TreeNode node) {
    if (node == null) return;
    height(node);
    walk(node.left);
    walk(node.right);
}

void work(int n) {
    TreeNode root = null;
    for (int i = 0; i < n; i++) {
        root = new TreeNode(i, root, null);
    }
    walk(root);
}`,
      call: "work(n)",
      n: 8,
      formula: "n*(n+1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "java-binary-tree-2-good-nodes",
    prompt: {
      id: "Sebuah node disebut baik jika value-nya tidak lebih kecil dari value mana pun pada jalur dari akar ke node itu. Akar selalu baik. Lengkapi countGood(root) agar mengembalikan banyaknya node baik. Tree berisi paling banyak 100 node, value bisa negatif, dan tree kosong bernilai 0.",
      en: "A node is good when its value is not smaller than any value on the path from the root to it. The root is always good. Complete countGood(root) so it returns the number of good nodes. The tree has at most 100 nodes, values can be negative, and an empty tree gives 0.",
    },
    starter: `${helpers}
int countGood(TreeNode root) {
    return 0;
}`,
    solution: `${helpers}
int countFrom(TreeNode node, int highest) {
    if (node == null) return 0;
    int own = node.value >= highest ? 1 : 0;
    int next = Math.max(highest, node.value);
    return own + countFrom(node.left, next) + countFrom(node.right, next);
}

int countGood(TreeNode root) {
    return countFrom(root, Integer.MIN_VALUE);
}`,
    explanation: {
      id: "Bawa value terbesar sejauh ini turun sebagai parameter. Setiap node membandingkan dirinya dengan nilai itu, lalu meneruskan nilai terbesar yang baru. Membandingkan dengan induk langsung saja salah, karena leluhur yang lebih tinggi bisa lebih besar.",
      en: "Carry the largest value so far down as a parameter. Every node compares itself with it and passes on the new largest value. Comparing with the direct parent only is wrong, because a higher ancestor can be larger.",
    },
    task: {
      type: "code",
      tests: [
        {
          call: "countGood(new TreeNode(3, new TreeNode(1, new TreeNode(3), null), new TreeNode(4, new TreeNode(1), new TreeNode(5))))",
          expected: "4",
        },
        { call: "countGood(new TreeNode(9, new TreeNode(1, new TreeNode(5), null), null))", expected: "1" },
        { call: "countGood(null)", expected: "0", hidden: true },
        { call: "countGood(new TreeNode(-5))", expected: "1", hidden: true },
        { call: "countGood(new TreeNode(2, new TreeNode(2, new TreeNode(2), null), new TreeNode(1)))", expected: "3", hidden: true },
        { call: "countGood(new TreeNode(-3, new TreeNode(-2), new TreeNode(-4)))", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-binary-tree-2-fix-balanced",
    prompt: {
      id: "Tree disebut seimbang jika di setiap node, tinggi subtree kiri dan kanan berbeda paling banyak 1. isBalanced(root) kadang menjawab true untuk tree yang tidak seimbang. Cari dan perbaiki bugnya. Tree kosong seimbang. Tree berisi paling banyak 100 node.",
      en: "A tree is balanced when at every node the heights of the left and right subtrees differ by at most 1. isBalanced(root) sometimes returns true for a tree that is not balanced. Find and fix the bug. An empty tree is balanced. The tree has at most 100 nodes.",
    },
    starter: `${helpers}
int height(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(height(root.left), height(root.right));
}

boolean isBalanced(TreeNode root) {
    if (root == null) return true;
    return Math.abs(height(root.left) - height(root.right)) <= 1;
}`,
    solution: `${helpers}
int height(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(height(root.left), height(root.right));
}

boolean isBalanced(TreeNode root) {
    if (root == null) return true;
    if (Math.abs(height(root.left) - height(root.right)) > 1) return false;
    return isBalanced(root.left) && isBalanced(root.right);
}`,
    explanation: {
      id: "Kode awal hanya memeriksa akar. Dua sisi bisa sama tinggi padahal masing-masing berbentuk rantai. Syaratnya harus berlaku di setiap node, jadi periksa juga kedua subtree secara rekursif.",
      en: "The starting code only checks the root. Both sides can be equally tall while each is shaped like a chain. The condition must hold at every node, so check both subtrees recursively too.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isBalanced(new TreeNode(1, new TreeNode(2), new TreeNode(3)))", expected: "true" },
        { call: "isBalanced(new TreeNode(1, new TreeNode(2, new TreeNode(3), null), null))", expected: "false" },
        { call: "isBalanced(null)", expected: "true", hidden: true },
        { call: "isBalanced(new TreeNode(1, new TreeNode(2, new TreeNode(4), null), new TreeNode(3)))", expected: "true", hidden: true },
        {
          call: "isBalanced(new TreeNode(1, new TreeNode(2, new TreeNode(3, new TreeNode(4), null), null), new TreeNode(5, null, new TreeNode(6, null, new TreeNode(7)))))",
          expected: "false",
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

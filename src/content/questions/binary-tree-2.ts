import type { Question } from "../types";

const base = { version: 1, level: "binary-tree-2" };

const helpers = `type TreeNode = { value: number; left: TreeNode | null; right: TreeNode | null };

function node(value: number, left: TreeNode | null = null, right: TreeNode | null = null): TreeNode {
  return { value, left, right };
}
`;

export const binaryTree2: Question[] = [
  {
    ...base,
    id: "binary-tree-2-sizes",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Setiap node baru bisa menghitung ukurannya setelah kedua anaknya selesai. Jadi urutannya postorder: 4 (ukuran 1), 2 (ukuran 2), 3 (ukuran 1), lalu 1 (ukuran 4).",
      en: "A node can compute its size only after both children are done. So the order is postorder: 4 (size 1), 2 (size 2), 3 (size 1) and then 1 (size 4).",
    },
    task: {
      type: "output",
      code: `const d = { value: 4, left: null, right: null };
const b = { value: 2, left: d, right: null };
const c = { value: 3, left: null, right: null };
const root = { value: 1, left: b, right: c };
function size(node: any): number {
  if (node === null) return 0;
  const total = 1 + size(node.left) + size(node.right);
  console.log(node.value, total);
  return total;
}
size(root);`,
    },
  },
  {
    ...base,
    id: "binary-tree-2-best-path",
    prompt: {
      id: "Lengkapi bestPath(root) agar mengembalikan jumlah value terbesar pada jalur dari akar ke sebuah leaf. Jalur harus berakhir di leaf (node tanpa anak). Value bisa negatif. Untuk tree kosong, kembalikan 0.",
      en: "Complete bestPath(root) so it returns the largest sum of values on a path from the root to a leaf. The path must end at a leaf (a node without children). Values can be negative. Return 0 for an empty tree.",
    },
    starter: `${helpers}
function bestPath(root: TreeNode | null): number {

}`,
    solution: `${helpers}
function bestPath(root: TreeNode | null): number {
  if (root === null) return 0;
  if (root.left === null) return root.value + bestPath(root.right);
  if (root.right === null) return root.value + bestPath(root.left);
  return root.value + Math.max(bestPath(root.left), bestPath(root.right));
}`,
    explanation: {
      id: "Node dengan satu anak harus meneruskan jalur ke anak itu. Kalau kamu mengambil max dari kedua sisi begitu saja, sisi null bernilai 0 dan mengalahkan anak yang negatif, padahal null bukan leaf.",
      en: "A node with one child has to continue the path into that child. If you just take the max of both sides, the null side is worth 0 and beats a negative child, although null is not a leaf.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestPath(node(1, node(2), node(3)))", expected: "4" },
        { call: "bestPath(node(5, node(4, node(1)), node(2)))", expected: "10" },
        { call: "bestPath(null)", expected: "0", hidden: true },
        { call: "bestPath(node(-8))", expected: "-8", hidden: true },
        { call: "bestPath(node(1, node(-5)))", expected: "-4", hidden: true },
        { call: "bestPath(node(-1, node(-2), node(-3)))", expected: "-3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "binary-tree-2-null-calls",
    prompt: {
      id: "work(n) membuat tree berbentuk rantai dengan n node, lalu mengunjunginya. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds a tree shaped like a chain with n nodes and then visits it. Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "visit mencetak sekali per pemanggilan, termasuk untuk anak null. Ada n node dan n + 1 anak kosong, jadi totalnya 2n + 1. Untuk n = 6 hasilnya 13, dan tumbuhnya linear walaupun ada dua pemanggilan rekursif.",
      en: "visit prints once per call, including for null children. There are n nodes and n + 1 empty children, so the total is 2n + 1. For n = 6 that is 13, and the growth is linear even with two recursive calls.",
    },
    task: {
      type: "complexity",
      code: `function visit(node: any): void {
  console.log("visit");
  if (node === null) return;
  visit(node.left);
  visit(node.right);
}
function work(n: number): void {
  let root = null;
  for (let i = 0; i < n; i++) root = { left: root, right: null };
  visit(root);
}`,
      call: "work(n)",
      n: 6,
      formula: "2n+1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "binary-tree-2-height-trace",
    prompt: {
      id: "height menghitung tinggi dalam jumlah node, jadi tree kosong bernilai 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "height counts in nodes, so an empty tree is 0. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    explanation: {
      id: "Baris 7 pertama kali tercapai di node 3, leaf paling kiri, dengan l dan r bernilai 0. Lalu node 2 mendapat l = 1. Berikutnya node 4, dan terakhir akar dengan l = 2 dan r = 1.",
      en: "Line 7 is first reached at node 3, the leftmost leaf, with l and r both 0. Then node 2 gets l = 1. Next comes node 4, and last the root with l = 2 and r = 1.",
    },
    task: {
      type: "trace",
      code: `const a = { value: 2, left: { value: 3, left: null, right: null }, right: null };
const root = { value: 1, left: a, right: { value: 4, left: null, right: null } };
function height(node: any): number {
  if (node === null) return 0;
  const l = height(node.left);
  const r = height(node.right);
  const h = 1 + Math.max(l, r);
  return h;
}
console.log(height(root));`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["l", "r", "h"] },
        { line: 7, visit: 2, variables: ["l", "r", "h"] },
        { line: 7, visit: 4, variables: ["l", "r", "h"] },
      ],
    },
  },
  {
    ...base,
    id: "binary-tree-2-one-child",
    prompt: {
      id: "node(value, left, right) membuat node, dan anak yang tidak ditulis bernilai null. Apa yang dicetak program ini?",
      en: "node(value, left, right) creates a node, and an omitted child is null. What does this program print?",
    },
    code: `function f(t) {
  if (t === null) return 0;
  const only = (t.left === null) !== (t.right === null) ? 1 : 0;
  return only + f(t.left) + f(t.right);
}
const root = node(1,
  node(2, node(4)),
  node(3, null, node(5, node(6))));
console.log(f(root));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "6", en: "6" },
        ],
      },
    ],
    explanation: {
      id: "only bernilai 1 jika tepat satu anak bernilai null. Node 2, 3, dan 5 memenuhi syarat itu, jadi hasilnya 3. Node 1 punya dua anak, sedangkan 4 dan 6 tidak punya anak.",
      en: "only is 1 when exactly one child is null. Nodes 2, 3 and 5 match, so the result is 3. Node 1 has two children, while 4 and 6 have none.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "binary-tree-2-symmetric",
    prompt: {
      id: "Lengkapi isSymmetric(root) agar mengembalikan true jika tree merupakan cermin dirinya sendiri: bentuk subtree kiri dan kanan saling mencerminkan, dan value di posisi yang berpasangan sama. Tree kosong dianggap simetris.",
      en: "Complete isSymmetric(root) so it returns true when the tree is a mirror of itself: the shapes of the left and right subtrees mirror each other, and values in paired positions are equal. An empty tree counts as symmetric.",
    },
    starter: `${helpers}
function isSymmetric(root: TreeNode | null): boolean {

}`,
    solution: `${helpers}
function mirrors(a: TreeNode | null, b: TreeNode | null): boolean {
  if (a === null || b === null) return a === b;
  return a.value === b.value && mirrors(a.left, b.right) && mirrors(a.right, b.left);
}

function isSymmetric(root: TreeNode | null): boolean {
  return root === null || mirrors(root.left, root.right);
}`,
    explanation: {
      id: "Buat fungsi yang membandingkan dua node sekaligus. Yang dipasangkan adalah kiri dengan kanan, dan kanan dengan kiri. Membandingkan daftar traversal saja tidak cukup, karena bentuk yang berbeda bisa memberi daftar yang sama.",
      en: "Write a function that compares two nodes at once. Pair left with right, and right with left. Comparing traversal lists alone is not enough, because different shapes can give the same list.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isSymmetric(node(1, node(2), node(2)))", expected: "true" },
        { call: "isSymmetric(node(1, node(2), node(3)))", expected: "false" },
        { call: "isSymmetric(null)", expected: "true", hidden: true },
        { call: "isSymmetric(node(4))", expected: "true", hidden: true },
        { call: "isSymmetric(node(1, node(2, node(3)), node(2, node(3))))", expected: "false", hidden: true },
        { call: "isSymmetric(node(1, node(2, null, node(3)), node(2, node(3))))", expected: "true", hidden: true },
      ],
    },
  },
];

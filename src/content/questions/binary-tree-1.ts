import type { Question } from "../types";

const base = { version: 1, level: "binary-tree-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

const helpers = `type TreeNode = { value: number; left: TreeNode | null; right: TreeNode | null };

function node(value: number, left: TreeNode | null = null, right: TreeNode | null = null): TreeNode {
  return { value, left, right };
}
`;

export const binaryTree1: Question[] = [
  {
    ...base,
    id: "binary-tree-1-preorder",
    prompt: predict,
    explanation: {
      id: "Preorder mencetak node dulu, lalu seluruh subtree kiri, baru subtree kanan. Jadi 4, yang berada di bawah 2, dicetak sebelum 3. Urutan 1, 2, 3, 4 adalah urutan per tingkat, bukan preorder.",
      en: "Preorder prints the node first, then the whole left subtree, and only then the right subtree. So 4, which sits below 2, is printed before 3. The order 1, 2, 3, 4 is level order, not preorder.",
    },
    task: {
      type: "output",
      code: `const d = { value: 4, left: null, right: null };
const b = { value: 2, left: d, right: null };
const c = { value: 3, left: null, right: null };
const root = { value: 1, left: b, right: c };
function walk(node: any): void {
  if (node === null) return;
  console.log(node.value);
  walk(node.left);
  walk(node.right);
}
walk(root);`,
    },
  },
  {
    ...base,
    id: "binary-tree-1-inorder",
    prompt: {
      id: "Urutan mana yang dihasilkan traversal inorder (kiri, node, kanan) pada tree ini? node(value, left, right) membuat node, dan anak yang tidak ditulis bernilai null.",
      en: "Which order does an inorder traversal (left, node, right) give for this tree? node(value, left, right) creates a node, and an omitted child is null.",
    },
    code: `const root = node("A",
  node("B", node("D"), node("E")),
  node("C", null, node("F")));`,
    choices: [
      {
        prompt: { id: "Urutan inorder", en: "Inorder sequence" },
        options: [
          { id: "A B D E C F", en: "A B D E C F" },
          { id: "D E B F C A", en: "D E B F C A" },
          { id: "D B E A C F", en: "D B E A C F" },
          { id: "A B C D E F", en: "A B C D E F" },
        ],
      },
    ],
    explanation: {
      id: "Inorder menyelesaikan subtree kiri (D, B, E), lalu akar A, lalu subtree kanan. C tidak punya anak kiri, jadi C muncul sebelum F. Pilihan lain adalah preorder, postorder, dan urutan per tingkat.",
      en: "Inorder finishes the left subtree (D, B, E), then the root A, then the right subtree. C has no left child, so C comes before F. The other options are preorder, postorder and level order.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "binary-tree-1-count-leaves",
    prompt: {
      id: "Lengkapi countLeaves(root) agar mengembalikan banyaknya leaf, yaitu node yang tidak punya anak kiri maupun kanan. Tree kosong (null) punya 0 leaf.",
      en: "Complete countLeaves(root) so it returns the number of leaves, the nodes with no left and no right child. An empty tree (null) has 0 leaves.",
    },
    starter: `${helpers}
function countLeaves(root: TreeNode | null): number {

}`,
    solution: `${helpers}
function countLeaves(root: TreeNode | null): number {
  if (root === null) return 0;
  if (root.left === null && root.right === null) return 1;
  return countLeaves(root.left) + countLeaves(root.right);
}`,
    explanation: {
      id: "Ada dua base case: null bernilai 0, dan node tanpa anak bernilai 1. Node lain menjumlahkan hasil kedua subtree. Node dengan satu anak bukan leaf.",
      en: "There are two base cases: null is worth 0, and a node without children is worth 1. Any other node adds the results of both subtrees. A node with one child is not a leaf.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countLeaves(node(1, node(2), node(3)))", expected: "2" },
        { call: "countLeaves(node(5))", expected: "1" },
        { call: "countLeaves(null)", expected: "0", hidden: true },
        { call: "countLeaves(node(1, node(2, node(3, node(4)))))", expected: "1", hidden: true },
        { call: "countLeaves(node(7, node(7, node(7), node(7)), node(7)))", expected: "3", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "binary-tree-1-level-order",
    prompt: {
      id: "Program ini menelusuri tree per tingkat memakai queue. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program walks a tree level by level with a queue. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Node diambil dari depan, lalu anaknya masuk di belakang, kiri dulu. Karena itu 8 diproses sebelum 1, walaupun 1 adalah anak dari node yang lebih dulu. order mencatat urutan per tingkat.",
      en: "A node is taken from the front and its children join at the back, left first. So 8 is processed before 1, even though 1 is a child of an earlier node. order records the level order.",
    },
    task: {
      type: "trace",
      code: `const two = { value: 3, left: { value: 1, left: null, right: null }, right: null };
const root = { value: 5, left: two, right: { value: 8, left: null, right: null } };
const queue = [root];
const order = [];
let head = 0;
while (head < queue.length) {
  const node = queue[head++];
  order.push(node.value);
  if (node.left !== null) queue.push(node.left);
  if (node.right !== null) queue.push(node.right);
}
console.log(order);`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["order", "head"] },
        { line: 8, visit: 3, variables: ["order", "head"] },
        { line: 8, visit: 4, variables: ["order", "head"] },
      ],
    },
  },
  {
    ...base,
    id: "binary-tree-1-depths",
    prompt: predict,
    explanation: {
      id: "Ini postorder: log baru berjalan setelah kedua anak selesai. depth dihitung dalam edge, jadi akar bernilai 0 dan setiap turun satu tingkat bertambah 1. Akar dicetak paling akhir.",
      en: "This is postorder: the log runs only after both children are done. depth is counted in edges, so the root is 0 and each step down adds 1. The root is printed last.",
    },
    task: {
      type: "output",
      code: `const leaf = { value: "x", left: null, right: null };
const left = { value: "y", left: null, right: leaf };
const right = { value: "z", left: null, right: null };
const root = { value: "w", left, right };
function walk(node: any, depth: number): void {
  if (node === null) return;
  walk(node.left, depth + 1);
  walk(node.right, depth + 1);
  console.log(node.value, depth);
}
walk(root, 0);`,
    },
  },
  {
    ...base,
    id: "binary-tree-1-at-depth",
    prompt: {
      id: "Lengkapi valuesAtDepth(root, depth) agar mengembalikan array berisi value semua node pada kedalaman depth, dari kiri ke kanan. Kedalaman dihitung dalam edge, jadi akar ada di kedalaman 0. depth bilangan bulat ≥ 0. Jika tidak ada node di sana, kembalikan array kosong.",
      en: "Complete valuesAtDepth(root, depth) so it returns an array with the values of all nodes at the given depth, from left to right. Depth is counted in edges, so the root is at depth 0. depth is a whole number ≥ 0. Return an empty array when no node is there.",
    },
    starter: `${helpers}
function valuesAtDepth(root: TreeNode | null, depth: number): number[] {

}`,
    solution: `${helpers}
function valuesAtDepth(root: TreeNode | null, depth: number): number[] {
  const found: number[] = [];
  function walk(current: TreeNode | null, level: number): void {
    if (current === null) return;
    if (level === depth) {
      found.push(current.value);
      return;
    }
    walk(current.left, level + 1);
    walk(current.right, level + 1);
  }
  walk(root, 0);
  return found;
}`,
    explanation: {
      id: "Bawa tingkat saat ini sebagai parameter dan simpan value saat tingkatnya cocok. Mengunjungi kiri sebelum kanan menghasilkan urutan dari kiri ke kanan. BFS per tingkat juga benar.",
      en: "Carry the current level as a parameter and store the value when the level matches. Visiting left before right gives left to right order. A level by level BFS works too.",
    },
    task: {
      type: "code",
      tests: [
        { call: "valuesAtDepth(node(1, node(2), node(3)), 1)", expected: "[2, 3]" },
        { call: "valuesAtDepth(node(9), 0)", expected: "[9]" },
        { call: "valuesAtDepth(null, 0)", expected: "[]", hidden: true },
        { call: "valuesAtDepth(node(1, node(2)), 4)", expected: "[]", hidden: true },
        { call: "valuesAtDepth(node(1, node(2, null, node(4)), node(3, node(5))), 2)", expected: "[4, 5]", hidden: true },
      ],
    },
  },
];

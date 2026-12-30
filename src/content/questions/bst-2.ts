import type { Question } from "../types";

const base = { version: 1, level: "bst-2" };

const helpers = `type TreeNode = { value: number; left: TreeNode | null; right: TreeNode | null };

function node(value: number, left: TreeNode | null = null, right: TreeNode | null = null): TreeNode {
  return { value, left, right };
}
`;

const preorder = `
function preorder(root: TreeNode | null): number[] {
  if (root === null) return [];
  return [root.value, ...preorder(root.left), ...preorder(root.right)];
}
`;

export const bst2: Question[] = [
  {
    ...base,
    id: "bst-2-hidden-violation",
    prompt: {
      id: "Dalam BST, semua value di subtree kiri lebih kecil dari node, dan semua value di subtree kanan lebih besar. node(value, left, right) membuat node. Apakah tree ini BST yang valid, dan mengapa?",
      en: "In a BST, every value in the left subtree is smaller than the node, and every value in the right subtree is larger. node(value, left, right) creates a node. Is this tree a valid BST, and why?",
    },
    code: `const root = node(10,
  node(5, null, node(12)),
  node(15));`,
    choices: [
      {
        prompt: { id: "Jawaban", en: "Answer" },
        options: [
          { id: "Valid, karena setiap anak cocok dengan induk langsungnya", en: "Valid, because every child fits its direct parent" },
          { id: "Tidak valid, karena 12 berada di subtree kiri dari 10", en: "Invalid, because 12 is in the left subtree of 10" },
          { id: "Tidak valid, karena 5 hanya punya satu anak", en: "Invalid, because 5 has only one child" },
          { id: "Tidak valid, karena 15 tidak punya anak", en: "Invalid, because 15 has no children" },
        ],
      },
    ],
    explanation: {
      id: "12 memang lebih besar dari induknya, 5, tetapi ia juga berada di kiri 10 dan harus lebih kecil dari 10. Aturan BST berlaku untuk seluruh subtree, bukan hanya anak langsung.",
      en: "12 is larger than its parent 5, but it is also on the left of 10 and must be smaller than 10. The BST rule covers whole subtrees, not only direct children.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "bst-2-remove-min",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "removeMin berjalan terus ke kiri sampai node 2, yang tidak punya anak kiri. Node itu diganti anak kanannya, 3, sehingga 3 tidak ikut hilang. Inorder sisanya 3, 5, 9.",
      en: "removeMin keeps going left until node 2, which has no left child. That node is replaced by its right child, 3, so 3 is not lost. The inorder of what remains is 3, 5, 9.",
    },
    task: {
      type: "output",
      code: `const two = { v: 2, left: null, right: { v: 3, left: null, right: null } };
let root = { v: 5, left: two, right: { v: 9, left: null, right: null } };
function removeMin(n: any): any {
  if (n.left === null) return n.right;
  n.left = removeMin(n.left);
  return n;
}
function show(n: any): void {
  if (n === null) return;
  show(n.left);
  console.log(n.v);
  show(n.right);
}
root = removeMin(root);
show(root);`,
    },
  },
  {
    ...base,
    id: "bst-2-validate",
    prompt: {
      id: "Lengkapi isValid(root) agar mengembalikan true jika tree adalah BST: semua value di subtree kiri lebih kecil dari node, dan semua value di subtree kanan lebih besar, di setiap node. Value yang sama tidak diperbolehkan. Tree kosong valid.",
      en: "Complete isValid(root) so it returns true when the tree is a BST: at every node, all values in the left subtree are smaller and all values in the right subtree are larger. Equal values are not allowed. An empty tree is valid.",
    },
    starter: `${helpers}
function isValid(root: TreeNode | null): boolean {

}`,
    solution: `${helpers}
function isValid(root: TreeNode | null, low: number = -Infinity, high: number = Infinity): boolean {
  if (root === null) return true;
  if (root.value <= low || root.value >= high) return false;
  return isValid(root.left, low, root.value) && isValid(root.right, root.value, high);
}`,
    explanation: {
      id: "Setiap node harus berada dalam batas yang diwariskan dari semua leluhurnya. Turun ke kiri memperketat batas atas, turun ke kanan memperketat batas bawah. Memeriksa anak langsung saja melewatkan pelanggaran yang lebih dalam.",
      en: "Every node has to stay inside the bounds inherited from all its ancestors. Going left tightens the upper bound, going right tightens the lower bound. Checking direct children only misses deeper violations.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isValid(node(5, node(3), node(8)))", expected: "true" },
        { call: "isValid(node(5, node(6)))", expected: "false" },
        { call: "isValid(null)", expected: "true", hidden: true },
        { call: "isValid(node(5, node(5)))", expected: "false", hidden: true },
        { call: "isValid(node(8, node(3), node(12, node(7))))", expected: "false", hidden: true },
        { call: "isValid(node(0, node(-9, null, node(-4)), node(4)))", expected: "true", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bst-2-successor-trace",
    prompt: {
      id: "Program ini menghapus akar yang punya dua anak dengan memakai successor (value terkecil di subtree kanan). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program deletes a root with two children by using the successor (the smallest value in the right subtree). Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Dari anak kanan 30, loop berjalan ke kiri: 25, lalu 22. 22 tidak punya anak kiri, jadi ia successor. Value-nya disalin ke akar, dan anak kanannya, 23, menggantikan tempatnya di bawah 25.",
      en: "From the right child 30 the loop goes left: 25, then 22. 22 has no left child, so it is the successor. Its value is copied to the root, and its right child, 23, takes its place under 25.",
    },
    task: {
      type: "trace",
      code: `const s = { v: 22, left: null, right: { v: 23, left: null, right: null } };
const mid = { v: 25, left: s, right: null };
const right = { v: 30, left: mid, right: null };
const root = { v: 20, left: { v: 10, left: null, right: null }, right };
let parent = root;
let current = root.right;
let above = parent.v;
let below = current.v;
while (current.left !== null) {
  parent = current;
  current = current.left;
  above = parent.v;
  below = current.v;
}
root.v = current.v;
parent.left = current.right;
console.log(root.v, parent.v, parent.left.v);`,
      checkpoints: [
        { line: 13, visit: 1, variables: ["above", "below"] },
        { line: 13, visit: 2, variables: ["above", "below"] },
      ],
    },
  },
  {
    ...base,
    id: "bst-2-delete-root",
    prompt: {
      id: "Angka 20, 10, 40, 30, 50, 35 dimasukkan berurutan ke BST kosong. Lalu 20 dihapus dengan cara ini: node diisi value successor (value terkecil di subtree kanan), kemudian node successor dihapus. Apa urutan preorder setelahnya?",
      en: "The numbers 20, 10, 40, 30, 50, 35 are inserted in order into an empty BST. Then 20 is deleted this way: the node takes the value of its successor (the smallest value in the right subtree), and the successor node is removed. What is the preorder afterwards?",
    },
    choices: [
      {
        prompt: { id: "Preorder", en: "Preorder" },
        options: [
          { id: "10, 40, 30, 35, 50", en: "10, 40, 30, 35, 50" },
          { id: "30, 10, 40, 50", en: "30, 10, 40, 50" },
          { id: "30, 10, 40, 35, 50", en: "30, 10, 40, 35, 50" },
          { id: "30, 10, 35, 40, 50", en: "30, 10, 35, 40, 50" },
        ],
      },
    ],
    explanation: {
      id: "Successor dari 20 adalah 30. Node 30 punya anak kanan 35, yang naik menggantikannya sebagai anak kiri 40. Melupakan anak itu membuat 35 hilang.",
      en: "The successor of 20 is 30. Node 30 has a right child 35, which moves up to replace it as the left child of 40. Forgetting that child loses 35.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "bst-2-delete",
    prompt: {
      id: "Lengkapi remove(root, value) pada BST tanpa value ganda, lalu kembalikan akarnya. Leaf dilepas. Node dengan satu anak diganti anaknya. Node dengan dua anak diisi value successor (terkecil di subtree kanan), lalu successor dihapus. Jika value tidak ada, tree tidak berubah. preorder hanya untuk memeriksa bentuk tree.",
      en: "Complete remove(root, value) for a BST without duplicates and return its root. A leaf is dropped. A node with one child is replaced by that child. A node with two children takes the value of its successor (the smallest in the right subtree), and the successor is then removed. If value is not there, the tree stays the same. preorder is only used to check the shape.",
    },
    starter: `${helpers}${preorder}
function remove(root: TreeNode | null, value: number): TreeNode | null {
  return root;
}`,
    solution: `${helpers}${preorder}
function remove(root: TreeNode | null, value: number): TreeNode | null {
  if (root === null) return null;
  if (value < root.value) root.left = remove(root.left, value);
  else if (value > root.value) root.right = remove(root.right, value);
  else {
    if (root.left === null) return root.right;
    if (root.right === null) return root.left;
    let next = root.right;
    while (next.left !== null) next = next.left;
    root.value = next.value;
    root.right = remove(root.right, next.value);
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
        { call: "preorder(remove(node(5, node(3), node(8)), 3))", expected: "[5, 8]" },
        { call: "preorder(remove(node(5, node(3), node(8, node(6))), 8))", expected: "[5, 3, 6]" },
        { call: "preorder(remove(null, 1))", expected: "[]", hidden: true },
        { call: "preorder(remove(node(4), 4))", expected: "[]", hidden: true },
        { call: "preorder(remove(node(5, node(3)), 9))", expected: "[5, 3]", hidden: true },
        {
          call: "preorder(remove(node(60, node(15), node(90, node(70, null, node(75)), node(95))), 60))",
          expected: "[70, 15, 90, 75, 95]",
          hidden: true,
        },
        { call: "preorder(remove(node(5, node(3, node(2), node(4)), node(8)), 3))", expected: "[5, 4, 2, 8]", hidden: true },
      ],
    },
  },
];

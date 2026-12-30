import type { Question } from "../types";

const base = { version: 1, level: "bst-1" };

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

export const bst1: Question[] = [
  {
    ...base,
    id: "bst-1-search-path",
    prompt: {
      id: "Program ini mencari 6 di sebuah BST (kiri lebih kecil, kanan lebih besar). Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program searches for 6 in a BST (smaller to the left, larger to the right). Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "6 lebih kecil dari 8 sehingga ke kiri, lebih besar dari 3 sehingga ke kanan, dan ditemukan di node ketiga. Satu perbandingan membuang satu subtree penuh, jadi node 1 dan 10 tidak pernah dikunjungi.",
      en: "6 is smaller than 8, so go left, larger than 3, so go right, and it is found at the third node. One comparison drops a whole subtree, so nodes 1 and 10 are never visited.",
    },
    task: {
      type: "trace",
      code: `const three = { value: 3, left: { value: 1, left: null, right: null }, right: { value: 6, left: null, right: null } };
let current = { value: 8, left: three, right: { value: 10, left: null, right: null } };
const path = [];
const target = 6;
while (current !== null) {
  path.push(current.value);
  if (current.value === target) break;
  current = target < current.value ? current.left : current.right;
}
console.log(path);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["path"] },
        { line: 6, visit: 2, variables: ["path"] },
        { line: 6, visit: 3, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "bst-1-insert-place",
    prompt: {
      id: "Angka 50, 30, 70, 40, 60, 35 dimasukkan satu per satu, dengan urutan itu, ke BST kosong (kiri lebih kecil, kanan lebih besar, tanpa penyeimbangan). Di mana node 35 berada?",
      en: "The numbers 50, 30, 70, 40, 60, 35 are inserted one by one, in that order, into an empty BST (smaller to the left, larger to the right, no balancing). Where does node 35 end up?",
    },
    choices: [
      {
        prompt: { id: "Posisi 35", en: "Position of 35" },
        options: [
          { id: "Anak kiri dari 30", en: "Left child of 30" },
          { id: "Anak kanan dari 30", en: "Right child of 30" },
          { id: "Anak kiri dari 40", en: "Left child of 40" },
          { id: "Anak kiri dari 60", en: "Left child of 60" },
        ],
      },
    ],
    explanation: {
      id: "35 lebih kecil dari 50, lebih besar dari 30, lalu lebih kecil dari 40. Anak kiri 40 masih kosong, jadi 35 ditaruh di sana. Node baru selalu menjadi leaf.",
      en: "35 is smaller than 50, larger than 30, and then smaller than 40. The left child of 40 is empty, so 35 goes there. A new node always becomes a leaf.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "bst-1-insert",
    prompt: {
      id: "Lengkapi insert(root, value) untuk BST: value yang lebih kecil ke kiri dan yang lebih besar ke kanan. Jika value sudah ada, tree tidak berubah. Tanpa penyeimbangan. Kembalikan akar tree hasilnya. preorder hanya untuk memeriksa bentuk tree.",
      en: "Complete insert(root, value) for a BST: smaller values go left and larger values go right. If value is already there, the tree stays the same. No balancing. Return the root of the resulting tree. preorder is only used to check the shape.",
    },
    starter: `${helpers}${preorder}
function insert(root: TreeNode | null, value: number): TreeNode {

}`,
    solution: `${helpers}${preorder}
function insert(root: TreeNode | null, value: number): TreeNode {
  if (root === null) return node(value);
  if (value < root.value) root.left = insert(root.left, value);
  else if (value > root.value) root.right = insert(root.right, value);
  return root;
}`,
    explanation: {
      id: "Turun mengikuti perbandingan sampai menemukan tempat kosong. Sambungkan hasil pemanggilan ke root.left atau root.right, kalau tidak node baru tidak menempel di tree. Jangan lupa mengembalikan root.",
      en: "Follow the comparisons down until you find an empty spot. Assign the result of the call to root.left or root.right, or the new node is never attached. Remember to return root.",
    },
    task: {
      type: "code",
      tests: [
        { call: "preorder(insert(node(5, node(3), node(8)), 4))", expected: "[5, 3, 4, 8]" },
        { call: "preorder(insert(node(5), 9))", expected: "[5, 9]" },
        { call: "preorder(insert(null, 2))", expected: "[2]", hidden: true },
        { call: "preorder(insert(node(5, node(3)), 3))", expected: "[5, 3]", hidden: true },
        { call: "preorder(insert(node(0, node(-4)), -9))", expected: "[0, -4, -9]", hidden: true },
        { call: "preorder(insert(node(5, node(3), node(8, node(6))), 7))", expected: "[5, 3, 8, 6, 7]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bst-1-two-orders",
    prompt: {
      id: "Tulis semua output program, satu baris per console.log().",
      en: "Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Inorder pada BST selalu menghasilkan urutan menaik, apa pun urutan penyisipannya. Preorder mengikuti bentuk tree: akar 8, lalu seluruh subtree kiri, lalu subtree kanan.",
      en: "Inorder on a BST always gives ascending order, whatever the insertion order was. Preorder follows the shape: the root 8, then the whole left subtree, then the right subtree.",
    },
    task: {
      type: "output",
      code: `let root = null;
function insert(node: any, v: number): any {
  if (node === null) return { v, left: null, right: null };
  if (v < node.v) node.left = insert(node.left, v);
  else node.right = insert(node.right, v);
  return node;
}
for (const v of [8, 10, 3, 6, 14, 1]) root = insert(root, v);
function inorder(n: any): string {
  return n === null ? "" : inorder(n.left) + n.v + " " + inorder(n.right);
}
function preorder(n: any): string {
  return n === null ? "" : n.v + " " + preorder(n.left) + preorder(n.right);
}
console.log(inorder(root));
console.log(preorder(root));`,
    },
  },
  {
    ...base,
    id: "bst-1-sorted-insert",
    prompt: {
      id: "work(n) memasukkan 0 sampai n - 1 secara berurutan ke BST tanpa penyeimbangan. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) inserts 0 to n - 1 in order into a BST with no balancing. Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Data yang sudah urut membuat tree menjadi rantai ke kanan. Angka i harus melewati i node, jadi totalnya 0 + 1 + ... + (n - 1) = n(n - 1) / 2, yaitu 15 untuk n = 6. BST hanya cepat jika tree-nya tidak terlalu tinggi.",
      en: "Sorted input turns the tree into a chain to the right. Number i has to pass i nodes, so the total is 0 + 1 + ... + (n - 1) = n(n - 1) / 2, which is 15 for n = 6. A BST is fast only when it is not too tall.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const root = { value: 0, right: null };
  for (let i = 1; i < n; i++) {
    let current = root;
    while (current.right !== null) {
      console.log("pass");
      current = current.right;
    }
    console.log("attach");
    current.right = { value: i, right: null };
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "bst-1-range-count",
    prompt: {
      id: "root adalah BST tanpa value ganda (kiri lebih kecil, kanan lebih besar). Lengkapi countInRange(root, low, high) agar mengembalikan banyaknya value v dengan low ≤ v ≤ high. low tidak lebih besar dari high.",
      en: "root is a BST without duplicate values (smaller to the left, larger to the right). Complete countInRange(root, low, high) so it returns how many values v satisfy low ≤ v ≤ high. low is not greater than high.",
    },
    starter: `${helpers}
function countInRange(root: TreeNode | null, low: number, high: number): number {

}`,
    solution: `${helpers}
function countInRange(root: TreeNode | null, low: number, high: number): number {
  if (root === null) return 0;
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
        { call: "countInRange(node(5, node(3), node(8)), 3, 5)", expected: "2" },
        { call: "countInRange(node(5, node(3), node(8)), 6, 7)", expected: "0" },
        { call: "countInRange(null, 1, 2)", expected: "0", hidden: true },
        { call: "countInRange(node(4), 4, 4)", expected: "1", hidden: true },
        { call: "countInRange(node(0, node(-5, null, node(-2)), node(5)), -3, 0)", expected: "2", hidden: true },
        { call: "countInRange(node(10, node(5, node(2), node(7)), node(15)), 6, 20)", expected: "3", hidden: true },
      ],
    },
  },
];

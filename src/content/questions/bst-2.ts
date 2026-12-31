import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bst-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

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
  {
    ...base,
    id: "bst-2-unlink",
    prompt: predict,
    ...varying(
      [50, 25, 80],
      (int) => [int(40, 59), int(10, 39), int(60, 99)],
      ([r, low, high]) => ({
        explanation: {
          id: `Baris target = null hanya mengubah variabel target, bukan field di tree, jadi ${low} masih terpasang. Baris root.right = target memberi null ke field milik root, sehingga ${high} lepas. Menghapus node berarti mengubah sambungan di induknya.`,
          en: `The line target = null only changes the variable target, not a field in the tree, so ${low} is still attached. The line root.right = target gives null to a field of the root, so ${high} comes off. Removing a node means changing the link in its parent.`,
        },
        task: {
          type: "output",
          code: `const root = { v: ${r}, left: { v: ${low}, left: null, right: null }, right: { v: ${high}, left: null, right: null } };
let target: any = root.left;
target = null;
root.right = target;
function show(t: any): void {
  if (t === null) return;
  show(t.left);
  console.log(t.v);
  show(t.right);
}
show(root);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-2-open-slot",
    prompt: { id: "node(value, left, right) membuat node, dan anak yang tidak ditulis bernilai null. Tree ini BST. Satu node baru akan dipasang, dan tree harus tetap BST.", en: "node(value, left, right) creates a node, and an omitted child is null. This tree is a BST. One new node is going to be attached, and the tree must stay a BST." },
    code: `const root = node(40,
  node(20, null, node(30)),
  node(60));`,
    choices: [
      {
        prompt: { id: "Value yang boleh menjadi anak kanan dari 30", en: "A value allowed as the right child of 30" },
        options: [
          { id: "25", en: "25" },
          { id: "35", en: "35" },
          { id: "45", en: "45" },
          { id: "65", en: "65" },
        ],
      },
      {
        prompt: { id: "Semua value v yang boleh menjadi anak kiri dari 60", en: "All values v allowed as the left child of 60" },
        options: [
          { id: "20 < v < 60", en: "20 < v < 60" },
          { id: "40 < v < 60", en: "40 < v < 60" },
          { id: "v < 60", en: "v < 60" },
          { id: "v > 30", en: "v > 30" },
        ],
      },
    ],
    explanation: { id: "Anak kanan 30 berada di kiri 40 dan di kanan 30, jadi harus di antara 30 dan 40: 35. Anak kiri 60 berada di kanan 40 dan di kiri 60, jadi 40 < v < 60. Melupakan batas dari leluhur adalah kesalahannya.", en: "The right child of 30 is left of 40 and right of 30, so it must lie between 30 and 40: 35. The left child of 60 is right of 40 and left of 60, so 40 < v < 60. Forgetting the bound from an ancestor is the mistake." },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "bst-2-bounds-trace",
    prompt: { id: "Program ini memeriksa apakah tree adalah BST dengan membawa batas low dan high. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.", en: "This program checks whether a tree is a BST by carrying the bounds low and high. Fill in the variables right after the given line has run, for the call that runs it." },
    ...varying(
      [53, 24, 35, 72, 44],
      (int) => [int(50, 59), int(20, 29), int(30, 39), int(70, 79), int(40, 49)],
      ([r, a, b, c, d]) => ({
        explanation: {
          id: `Batas diwariskan ke bawah. Node ${b} harus ada di antara ${a} dan ${r}, dan itu benar. Node ${d} harus ada di antara ${r} dan ${c}. Ia lebih kecil dari induknya ${c}, tetapi tidak lebih besar dari ${r}, jadi ok bernilai false.`,
          en: `The bounds are passed down. Node ${b} must lie between ${a} and ${r}, and it does. Node ${d} must lie between ${r} and ${c}. It is smaller than its parent ${c}, but not larger than ${r}, so ok is false.`,
        },
        task: {
          type: "trace",
          code: `const b = { v: ${b}, left: null, right: null };
const d = { v: ${d}, left: null, right: null };
const a = { v: ${a}, left: null, right: b };
const c = { v: ${c}, left: d, right: null };
const root = { v: ${r}, left: a, right: c };
function check(t: any, low: number, high: number): boolean {
  if (t === null) return true;
  const ok = t.v > low && t.v < high;
  return ok && check(t.left, low, t.v) && check(t.right, t.v, high);
}
console.log(check(root, 0, 100));`,
          checkpoints: [
            { line: 8, visit: 3, variables: ["low", "high", "ok"] },
            { line: 8, visit: 4, variables: ["low", "high", "ok"] },
            { line: 8, visit: 5, variables: ["low", "high", "ok"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-2-predecessor",
    prompt: { id: "Penghapusan juga bisa memakai predecessor: value terbesar di subtree kiri. Program ini menghapus akar dengan cara itu. Tulis semua output program, satu baris per perintah cetak.", en: "Deletion can also use the predecessor: the largest value in the left subtree. This program deletes the root that way. Write everything the program prints, one line per print statement." },
    ...varying(
      [55, 22, 34, 27, 74],
      (int) => [int(50, 59), int(20, 25), int(30, 39), int(26, 29), int(70, 79)],
      ([r, a, b, c, d]) => ({
        explanation: {
          id: `Yang dipakai adalah value terbesar di subtree kiri: dari ${a} ke kanan sampai ${b}. Value itu disalin ke akar. Anak kiri milik node ${b}, yaitu ${c}, naik menjadi anak kanan ${a}. Preorder-nya ${b}, ${a}, ${c}, ${d}.`,
          en: `The value used is the largest in the left subtree: from ${a} go right to ${b}. That value is copied to the root. The left child of node ${b}, which is ${c}, moves up to be the right child of ${a}. The preorder is ${b}, ${a}, ${c}, ${d}.`,
        },
        task: {
          type: "output",
          code: `const c = { v: ${c}, left: null, right: null };
const b = { v: ${b}, left: c, right: null };
const a = { v: ${a}, left: null, right: b };
const root = { v: ${r}, left: a, right: { v: ${d}, left: null, right: null } };
let parent: any = root;
let current: any = root.left;
while (current.right !== null) {
  parent = current;
  current = current.right;
}
root.v = current.v;
parent.right = current.left;
function show(t: any): void {
  if (t === null) return;
  console.log(t.v);
  show(t.left);
  show(t.right);
}
show(root);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-2-inorder-check",
    prompt: { id: "Program ini memeriksa tree lewat traversal inorder dan menghitung berapa kali urutannya tidak naik. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.", en: "This program checks a tree with an inorder traversal and counts how often the order does not rise. Fill in the variables right after the given line has run." },
    ...varying(
      [56, 33, 64, 75],
      (int) => [int(50, 59), int(30, 39), int(60, 69), int(70, 79)],
      ([r, a, b, c]) => ({
        explanation: {
          id: `Inorder pada BST yang valid selalu naik. Urutannya di sini ${a}, ${b}, ${r}, ${c}. Turunnya baru terlihat saat akar ${r} dibandingkan dengan ${b}, walaupun node yang salah tempat adalah ${b}. Karena itu bad menjadi 1.`,
          en: `The inorder of a valid BST always rises. Here it is ${a}, ${b}, ${r}, ${c}. The drop only shows when the root ${r} is compared with ${b}, although the misplaced node is ${b}. So bad becomes 1.`,
        },
        task: {
          type: "trace",
          code: `const b = { v: ${b}, left: null, right: null };
const a = { v: ${a}, left: null, right: b };
const c = { v: ${c}, left: null, right: null };
const root = { v: ${r}, left: a, right: c };
let prev = -1;
let bad = 0;
function walk(t: any): void {
  if (t === null) return;
  walk(t.left);
  if (t.v <= prev) bad++;
  prev = t.v;
  walk(t.right);
}
walk(root);
console.log(bad);`,
          checkpoints: [
            { line: 11, visit: 2, variables: ["prev", "bad"] },
            { line: 11, visit: 3, variables: ["prev", "bad"] },
            { line: 11, visit: 4, variables: ["prev", "bad"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-2-delete-reinsert",
    prompt: { id: "Angka 50, 30, 70, 20, 40 dimasukkan berurutan ke BST kosong. Lalu 30 dihapus dengan memakai successor, yaitu value terkecil di subtree kanannya. Setelah itu 30 dimasukkan lagi. Di mana 30 sekarang?", en: "The numbers 50, 30, 70, 20, 40 are inserted in order into an empty BST. Then 30 is deleted using its successor, the smallest value in its right subtree. After that 30 is inserted again. Where is 30 now?" },
    choices: [
      {
        prompt: { id: "Posisi 30", en: "Position of 30" },
        options: [
          { id: "Anak kiri dari 50", en: "Left child of 50" },
          { id: "Anak kiri dari 40", en: "Left child of 40" },
          { id: "Anak kanan dari 20", en: "Right child of 20" },
          { id: "Anak kanan dari 40", en: "Right child of 40" },
        ],
      },
    ],
    explanation: { id: "Saat 30 dihapus, 40 naik menempati posisinya, dengan 20 sebagai anak kiri. 30 yang dimasukkan lagi lebih kecil dari 50 dan 40, tetapi lebih besar dari 20. Ia menjadi leaf baru, jadi menghapus lalu memasukkan lagi tidak mengembalikan bentuk semula.", en: "When 30 is deleted, 40 moves into its place, with 20 as its left child. The 30 inserted again is smaller than 50 and 40 but larger than 20. It becomes a new leaf, so deleting and inserting again does not restore the old shape." },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "bst-2-successor-above",
    prompt: { id: "Node target tidak punya subtree kanan. Dalam kasus itu successor-nya ada di atas: node terakhir tempat jalur dari akar belok ke kiri. Tulis semua output program, satu baris per perintah cetak.", en: "The target node has no right subtree. In that case its successor is higher up: the last node where the path from the root turns left. Write everything the program prints, one line per print statement." },
    ...varying(
      [52, 23, 43, 32, 37],
      (int) => [int(50, 59), int(20, 29), int(40, 45), int(30, 35), int(36, 39)],
      ([r, a, b, c, d]) => ({
        explanation: {
          id: `next hanya berubah saat belok kiri, karena node itu lebih besar dari target. Di ${r} belok kiri, lalu di ${b} belok kiri lagi, yang lebih dekat. Belok kanan di ${a} dan ${c} tidak mengubahnya. Successor dari ${d} adalah ${b}, bukan induknya ${c}.`,
          en: `next changes only on a left turn, because that node is larger than the target. The walk turns left at ${r}, then left again at ${b}, which is closer. The right turns at ${a} and ${c} do not change it. The successor of ${d} is ${b}, not its parent ${c}.`,
        },
        task: {
          type: "output",
          code: `const d = { v: ${d}, left: null, right: null };
const c = { v: ${c}, left: null, right: d };
const b = { v: ${b}, left: c, right: null };
const a = { v: ${a}, left: null, right: b };
let current: any = { v: ${r}, left: a, right: null };
const target = ${d};
let next = -1;
while (current.v !== target) {
  const here = current.v;
  if (target < here) {
    next = here;
    current = current.left;
  } else {
    current = current.right;
  }
  console.log(here, next);
}
console.log(next);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-2-next-larger",
    prompt: { id: "Lengkapi nextLarger(root, value) agar mengembalikan value terkecil di BST yang lebih besar dari value. value belum tentu ada di tree. Semua value di tree ≥ 0. Jika tidak ada yang lebih besar, atau tree kosong, kembalikan -1.", en: "Complete nextLarger(root, value) so it returns the smallest value in the BST that is larger than value. value may not be in the tree. All values in the tree are ≥ 0. If none is larger, or the tree is empty, return -1." },
    starter: `${helpers}
function nextLarger(root: TreeNode | null, value: number): number {

}`,
    solution: `${helpers}
function nextLarger(root: TreeNode | null, value: number): number {
  let best = -1;
  let current = root;
  while (current !== null) {
    if (current.value > value) {
      best = current.value;
      current = current.left;
    } else {
      current = current.right;
    }
  }
  return best;
}`,
    explanation: { id: "Ikuti jalur pencarian dari akar. Jika value node lebih besar, simpan sebagai calon lalu ke kiri untuk mencari yang lebih kecil. Jika tidak, ke kanan. Cara ini juga benar saat value tidak ada di tree atau node-nya tidak punya subtree kanan.", en: "Follow the search path from the root. If the node value is larger, keep it as a candidate and go left to find a smaller one. Otherwise go right. This also works when value is not in the tree or its node has no right subtree." },
    task: {
      type: "code",
      tests: [
        { call: "nextLarger(node(20, node(10), node(30)), 10)", expected: "20" },
        { call: "nextLarger(node(50, node(30, node(20), node(40)), node(70, node(60))), 40)", expected: "50" },
        { call: "nextLarger(null, 5)", expected: "-1", hidden: true },
        { call: "nextLarger(node(20, node(10), node(30)), 30)", expected: "-1", hidden: true },
        { call: "nextLarger(node(50, node(30, node(20), node(40)), node(70, node(60))), 55)", expected: "60", hidden: true },
        { call: "nextLarger(node(50, node(30, node(20), node(40)), node(70, node(60))), 0)", expected: "20", hidden: true },
        { call: "nextLarger(node(8, node(3, null, node(6, node(4)))), 6)", expected: "8", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bst-2-fix-trim",
    prompt: { id: "trim(root, low, high) seharusnya membuang semua node dengan value di luar low sampai high (batasnya ikut disimpan), lalu mengembalikan akar BST hasilnya. Sebagian node yang harus disimpan ikut hilang. Cari dan perbaiki bugnya. Jika tidak ada yang tersisa, hasilnya tree kosong. preorder hanya untuk memeriksa bentuk tree.", en: "trim(root, low, high) should remove every node whose value is outside low to high (the limits are kept), and return the root of the resulting BST. Some nodes that should stay are lost. Find and fix the bug. If nothing is left, the result is an empty tree. preorder is only used to check the shape." },
    starter: `${helpers}${preorder}
function trim(root: TreeNode | null, low: number, high: number): TreeNode | null {
  if (root === null) return null;
  if (root.value < low || root.value > high) return null;
  root.left = trim(root.left, low, high);
  root.right = trim(root.right, low, high);
  return root;
}`,
    solution: `${helpers}${preorder}
function trim(root: TreeNode | null, low: number, high: number): TreeNode | null {
  if (root === null) return null;
  if (root.value < low) return trim(root.right, low, high);
  if (root.value > high) return trim(root.left, low, high);
  root.left = trim(root.left, low, high);
  root.right = trim(root.right, low, high);
  return root;
}`,
    explanation: { id: "Node di bawah low memang harus dibuang, tetapi subtree kanannya berisi value yang lebih besar dan sebagian bisa masuk rentang. Jadi kembalikan hasil trim dari subtree kanan. Sebaliknya untuk node di atas high.", en: "A node below low must go, but its right subtree holds larger values and some of them may be in range. So return the trimmed right subtree. The reverse holds for a node above high." },
    task: {
      type: "code",
      tests: [
        { call: "preorder(trim(node(20, node(10), node(30)), 15, 35))", expected: "[20, 30]" },
        { call: "preorder(trim(node(10, node(4, node(2), node(8)), node(15)), 5, 20))", expected: "[10, 8, 15]" },
        { call: "preorder(trim(null, 1, 2))", expected: "[]", hidden: true },
        { call: "preorder(trim(node(20, node(10), node(30)), 40, 50))", expected: "[]", hidden: true },
        { call: "preorder(trim(node(50, node(30, node(20), node(40)), node(70, node(60))), 0, 100))", expected: "[50, 30, 20, 40, 70, 60]", hidden: true },
        { call: "preorder(trim(node(30, node(10), node(50, node(40), node(60))), 35, 45))", expected: "[40]", hidden: true },
        { call: "preorder(trim(node(50, node(30, node(20), node(40)), node(70, node(60))), 40, 60))", expected: "[50, 40, 60]", hidden: true },
      ],
    },
  },
];

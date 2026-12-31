import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bst-1" };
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
  {
    ...base,
    id: "bst-1-min-max",
    prompt: predict,
    ...varying(
      [12, 23, 34, 55, 71, 83, 96],
      (int) => [int(10, 19), int(20, 29), int(30, 39), int(50, 59), int(70, 79), int(80, 89), int(90, 99)],
      ([low, a2, b, r, c, d2, high]) => ({
        explanation: {
          id: `Minimum ada di ujung jalur kiri: ${r}, ${b}, ${low}. Node ${low} masih punya anak kanan ${a2}, yang lebih besar darinya, jadi minimum tidak harus leaf. Begitu juga maksimum ${high}, yang punya anak kiri ${d2}.`,
          en: `The minimum is at the end of the left path: ${r}, ${b}, ${low}. Node ${low} still has a right child ${a2}, which is larger, so the minimum need not be a leaf. The same holds for the maximum ${high}, which has a left child ${d2}.`,
        },
        task: {
          type: "output",
          code: `const a = { v: ${low}, left: null, right: { v: ${a2}, left: null, right: null } };
const d = { v: ${high}, left: { v: ${d2}, left: null, right: null }, right: null };
const b = { v: ${b}, left: a, right: null };
const c = { v: ${c}, left: null, right: d };
const root = { v: ${r}, left: b, right: c };
let low: any = root;
while (low.left !== null) low = low.left;
let high: any = root;
while (high.right !== null) high = high.right;
console.log(low.v);
console.log(high.v);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-1-duplicates",
    prompt: predict,
    ...varying(
      [20, 11, 35, 42],
      (int) => [int(20, 29), int(10, 19), int(30, 39), int(40, 49)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Value yang sudah ada tidak masuk ke cabang < maupun >, jadi add tidak membuat node baru. Dari enam angka hanya ${a}, ${b}, ${c}, dan ${d} yang tersimpan, jadi jumlahnya ${a + b + c + d}. Menjumlahkan keenam angka adalah kesalahannya.`,
          en: `A value that is already there takes neither the < nor the > branch, so add creates no new node. Of the six numbers only ${a}, ${b}, ${c} and ${d} are stored, so the sum is ${a + b + c + d}. Adding up all six numbers is the mistake.`,
        },
        task: {
          type: "output",
          code: `function add(t: any, v: number): any {
  if (t === null) return { v, left: null, right: null };
  if (v < t.v) t.left = add(t.left, v);
  else if (v > t.v) t.right = add(t.right, v);
  return t;
}
function sum(t: any): number {
  return t === null ? 0 : t.v + sum(t.left) + sum(t.right);
}
let root = null;
for (const v of [${a}, ${b}, ${c}, ${b}, ${a}, ${d}]) root = add(root, v);
console.log(sum(root));`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-1-lost-insert",
    prompt: predict,
    ...varying(
      [50, 25, 70, 60, 80],
      (int) => [int(40, 49), int(10, 39), int(60, 69), int(50, 59), int(70, 99)],
      ([r, small, big, middle, bigger]) => ({
        explanation: {
          id: `Cabang kiri memanggil add tetapi tidak menyimpan hasilnya ke t.left. ${small} hilang karena tempatnya di kiri ${r}. ${middle} juga hilang: ia ke kanan ${r}, lalu ke kiri ${big}. Yang tersambung hanya ${r}, ${big}, dan ${bigger}.`,
          en: `The left branch calls add but does not store the result in t.left. ${small} is lost because its place is left of ${r}. ${middle} is lost too: it goes right of ${r} and then left of ${big}. Only ${r}, ${big} and ${bigger} are attached.`,
        },
        task: {
          type: "output",
          code: `function add(t: any, v: number): any {
  if (t === null) return { v, left: null, right: null };
  if (v < t.v) add(t.left, v);
  else t.right = add(t.right, v);
  return t;
}
function show(t: any): void {
  if (t === null) return;
  show(t.left);
  console.log(t.v);
  show(t.right);
}
let root = null;
for (const v of [${r}, ${small}, ${big}, ${middle}, ${bigger}]) root = add(root, v);
show(root);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-1-floor-trace",
    prompt: {
      id: "Program ini mencari value terbesar yang tidak melebihi target di sebuah BST. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program looks for the largest value that is not above target in a BST. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [42, 75, 52, 65, 57],
      (int) => [int(40, 49), int(70, 79), int(50, 54), int(60, 69), int(55, 59)],
      ([r, s, t, u, target]) => ({
        explanation: {
          id: `${r} tidak melebihi ${target}, jadi dicatat dan pindah ke kanan. ${s} terlalu besar, jadi ke kiri tanpa mencatat. ${t} dicatat, lalu ke kanan. ${u} terlalu besar lagi. Hasilnya ${t}, yaitu catatan terakhir, bukan node terakhir yang dikunjungi.`,
          en: `${r} is not above ${target}, so it is recorded and the walk goes right. ${s} is too large, so it goes left without recording. ${t} is recorded, then it goes right. ${u} is too large again. The result is ${t}, the last record, not the last node visited.`,
        },
        task: {
          type: "trace",
          code: `const t = { v: ${t}, left: null, right: { v: ${u}, left: null, right: null } };
const s = { v: ${s}, left: t, right: null };
let current: any = { v: ${r}, left: null, right: s };
const target = ${target};
let best = -1;
let seen = 0;
while (current !== null) {
  seen = current.v;
  if (current.v <= target) best = current.v;
  current = current.v <= target ? current.right : current.left;
}
console.log(best);`,
          checkpoints: [
            { line: 10, visit: 2, variables: ["seen", "best"] },
            { line: 10, visit: 3, variables: ["seen", "best"] },
            { line: 10, visit: 4, variables: ["seen", "best"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-1-split-point",
    prompt: {
      id: "Program ini mencari node terbawah yang subtree-nya memuat p dan q sekaligus. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program looks for the lowest node whose subtree holds both p and q. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [55, 33, 44, 2, 3],
      (int) => [int(50, 59), int(30, 39), int(43, 46), int(1, 3), int(1, 3)],
      ([r, b, c, down, up]) => ({
        explanation: {
          id: `Di ${r}, p dan q sama-sama lebih kecil, jadi ke kiri. Di ${b}, keduanya lebih besar, jadi ke kanan. Di ${c}, ${c - down} ada di kiri dan ${c + up} di kanan, jadi jalur mereka berpisah dan loop berhenti. Tidak perlu turun sampai p atau q.`,
          en: `At ${r}, both p and q are smaller, so go left. At ${b}, both are larger, so go right. At ${c}, ${c - down} is on the left and ${c + up} is on the right, so their paths split and the loop stops. There is no need to walk down to p or q.`,
        },
        task: {
          type: "trace",
          code: `const c = { v: ${c}, left: { v: ${c - down} }, right: { v: ${c + up} } };
const b = { v: ${b}, left: null, right: c };
let current: any = { v: ${r}, left: b, right: null };
const p = ${c - down};
const q = ${c + up};
let here = 0;
while (current !== null) {
  here = current.v;
  if (p < here && q < here) current = current.left;
  else if (p > here && q > here) current = current.right;
  else break;
}
console.log(here);`,
          checkpoints: [
            { line: 8, visit: 1, variables: ["here"] },
            { line: 8, visit: 2, variables: ["here"] },
            { line: 8, visit: 3, variables: ["here"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "bst-1-chain-order",
    prompt: {
      id: "Lima angka dimasukkan ke BST kosong tanpa penyeimbangan. Urutan mana yang menghasilkan rantai, yaitu tree yang setiap node-nya punya paling banyak satu anak?",
      en: "Five numbers are inserted into an empty BST with no balancing. Which order produces a chain, a tree where every node has at most one child?",
    },
    choices: [
      {
        prompt: { id: "Urutan penyisipan", en: "Insertion order" },
        options: [
          { id: "30, 10, 20, 50, 40", en: "30, 10, 20, 50, 40" },
          { id: "40, 20, 50, 10, 30", en: "40, 20, 50, 10, 30" },
          { id: "20, 10, 30, 40, 50", en: "20, 10, 30, 40, 50" },
          { id: "10, 50, 20, 40, 30", en: "10, 50, 20, 40, 30" },
        ],
      },
    ],
    explanation: {
      id: "10, 50, 20, 40, 30 selalu memilih angka terkecil atau terbesar dari yang tersisa, sehingga semua angka berikutnya ada di satu sisi. Rantainya berbelok kanan dan kiri. Jadi data tidak harus urut untuk membuat BST selambat linked list.",
      en: "10, 50, 20, 40, 30 always takes the smallest or largest of the numbers left, so all later numbers fall on one side. The chain turns right and left. So data does not have to be sorted to make a BST as slow as a linked list.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "bst-1-impossible-path",
    prompt: {
      id: "Saat mencari 45 di sebuah BST, value yang dilewati dicatat berurutan. Catatan mana yang tidak mungkin terjadi?",
      en: "While searching for 45 in a BST, the values passed are written down in order. Which record is impossible?",
    },
    choices: [
      {
        prompt: { id: "Catatan yang tidak mungkin", en: "The impossible record" },
        options: [
          { id: "10, 60, 30, 50, 45", en: "10, 60, 30, 50, 45" },
          { id: "50, 20, 60, 30, 45", en: "50, 20, 60, 30, 45" },
          { id: "90, 20, 70, 40, 45", en: "90, 20, 70, 40, 45" },
          { id: "30, 80, 40, 60, 45", en: "30, 80, 40, 60, 45" },
        ],
      },
    ],
    explanation: {
      id: "Di 50, target 45 lebih kecil, jadi pencarian masuk ke subtree kiri 50. Semua value di sana lebih kecil dari 50, sehingga 60 tidak mungkin muncul. Catatan lain selalu mempersempit rentang tanpa melanggarnya, walaupun angkanya melompat naik turun.",
      en: "At 50 the target 45 is smaller, so the search enters the left subtree of 50. Every value there is smaller than 50, so 60 cannot appear. The other records keep narrowing the range without breaking it, although their numbers jump up and down.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "bst-1-kth-smallest",
    prompt: {
      id: "Lengkapi kthSmallest(root, k) agar mengembalikan value terkecil ke-k di BST. k = 1 berarti minimum. k bilangan bulat ≥ 1 dan semua value ≥ 0. Jika tree punya kurang dari k node, kembalikan -1.",
      en: "Complete kthSmallest(root, k) so it returns the k-th smallest value in the BST. k = 1 means the minimum. k is a whole number ≥ 1 and all values are ≥ 0. Return -1 when the tree has fewer than k nodes.",
    },
    starter: `${helpers}
function kthSmallest(root: TreeNode | null, k: number): number {

}`,
    solution: `${helpers}
function kthSmallest(root: TreeNode | null, k: number): number {
  const values: number[] = [];
  function walk(current: TreeNode | null): void {
    if (current === null) return;
    walk(current.left);
    values.push(current.value);
    walk(current.right);
  }
  walk(root);
  return k <= values.length ? values[k - 1] : -1;
}`,
    explanation: {
      id: "Inorder mengunjungi BST dari value terkecil ke terbesar, jadi elemen di indeks k - 1 adalah jawabannya. Kamu juga boleh berhenti begitu sudah menghitung k node.",
      en: "Inorder visits a BST from the smallest value to the largest, so the element at index k - 1 is the answer. You may also stop as soon as k nodes are counted.",
    },
    task: {
      type: "code",
      tests: [
        { call: "kthSmallest(node(5, node(3), node(8)), 1)", expected: "3" },
        { call: "kthSmallest(node(5, node(3, node(1), node(4)), node(8)), 3)", expected: "4" },
        { call: "kthSmallest(null, 1)", expected: "-1", hidden: true },
        { call: "kthSmallest(node(7), 2)", expected: "-1", hidden: true },
        { call: "kthSmallest(node(5, node(3), node(8, node(6))), 4)", expected: "8", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "bst-1-closest",
    prompt: {
      id: "Lengkapi closest(root, target) agar mengembalikan value BST yang paling dekat dengan target. Jika dua value sama dekat, kembalikan yang lebih kecil. Semua value ≥ 0. Tree kosong menghasilkan -1.",
      en: "Complete closest(root, target) so it returns the BST value nearest to target. If two values are equally near, return the smaller one. All values are ≥ 0. An empty tree gives -1.",
    },
    starter: `${helpers}
function closest(root: TreeNode | null, target: number): number {

}`,
    solution: `${helpers}
function closest(root: TreeNode | null, target: number): number {
  let best = -1;
  let current = root;
  while (current !== null) {
    const gap = Math.abs(current.value - target);
    const bestGap = Math.abs(best - target);
    if (best === -1 || gap < bestGap || (gap === bestGap && current.value < best)) best = current.value;
    current = target < current.value ? current.left : current.right;
  }
  return best;
}`,
    explanation: {
      id: "Ikuti jalur pencarian target dan simpan value terdekat sejauh ini. Value terdekat pasti ada di jalur itu. Node terakhir belum tentu yang terdekat, jadi setiap node di jalur harus dibandingkan.",
      en: "Follow the search path for target and keep the nearest value so far. The nearest value is always on that path. The last node is not always the nearest, so compare every node on the path.",
    },
    task: {
      type: "code",
      tests: [
        { call: "closest(node(10, node(5), node(15)), 14)", expected: "15" },
        { call: "closest(node(10, node(5), node(20, node(14))), 11)", expected: "10" },
        { call: "closest(null, 3)", expected: "-1", hidden: true },
        { call: "closest(node(10, node(6), node(14)), 8)", expected: "6", hidden: true },
        { call: "closest(node(10, node(6), node(14)), 12)", expected: "10", hidden: true },
        { call: "closest(node(8, node(2), node(30, node(20))), 9)", expected: "8", hidden: true },
      ],
    },
  },
];

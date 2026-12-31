import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "binary-tree-1-move-subtree",
    prompt: predict,
    ...varying(
      [10, 20, 30, 40, 50],
      (int) => [int(10, 19), int(20, 29), int(30, 39), int(40, 49), int(50, 59)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Baris root.right = root.left; membuat dua sisi root menunjuk node ${b}. Lalu root.left dipindah ke anak kanan node itu, yaitu ${e}. Node ${b} sendiri tidak berubah, jadi anaknya tetap ${d} dan ${e}. Node ${c} tidak lagi terhubung ke tree.`,
          en: `The line root.right = root.left; makes both sides of the root point to node ${b}. Then root.left moves to the right child of that node, which is ${e}. Node ${b} itself does not change, so its children are still ${d} and ${e}. Node ${c} is no longer connected to the tree.`,
        },
        task: {
          type: "output",
          code: `const d = { value: ${d}, left: null, right: null };
const e = { value: ${e}, left: null, right: null };
const b = { value: ${b}, left: d, right: e };
const c = { value: ${c}, left: null, right: null };
const root = { value: ${r}, left: b, right: c };
root.right = root.left;
root.left = root.right.right;
console.log(root.left.value);
console.log(root.right.left.value);
console.log(root.right.value);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "binary-tree-1-right-first",
    prompt: predict,
    ...varying(
      [5, 12, 23, 31, 44, 57],
      (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39), int(40, 49), int(50, 59)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `walk di sini memanggil kanan dulu, lalu mencetak node, baru ke kiri. Subtree kanan memberi ${f} lalu ${c}, kemudian akar ${r}, lalu subtree kiri memberi ${e}, ${b}, ${d}. Hasilnya adalah inorder yang dibaca terbalik.`,
          en: `walk here calls the right child first, then prints the node, and only then goes left. The right subtree gives ${f} then ${c}, then comes the root ${r}, and the left subtree gives ${e}, ${b}, ${d}. The result is the inorder read backwards.`,
        },
        task: {
          type: "output",
          code: `const d = { value: ${d}, left: null, right: null };
const e = { value: ${e}, left: null, right: null };
const f = { value: ${f}, left: null, right: null };
const b = { value: ${b}, left: d, right: e };
const c = { value: ${c}, left: null, right: f };
const root = { value: ${r}, left: b, right: c };
function walk(node: any): void {
  if (node === null) return;
  walk(node.right);
  console.log(node.value);
  walk(node.left);
}
walk(root);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "binary-tree-1-stack-walk",
    prompt: predict,
    ...varying(
      [2, 14, 25, 33, 46, 58],
      (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39), int(40, 49), int(50, 59)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `pop mengambil node yang paling akhir masuk, jadi ini stack, bukan queue. Anak kanan ${c} masuk terakhir dan diambil dulu, beserta seluruh subtree-nya (${f}, lalu ${e}). Baru setelah itu ${b} dan ${d}. Urutan per tingkat hanya didapat kalau node diambil dari depan.`,
          en: `pop takes the node that was added last, so this is a stack, not a queue. The right child ${c} is added last and taken first, with its whole subtree (${f}, then ${e}). Only after that come ${b} and ${d}. You get level order only when nodes are taken from the front.`,
        },
        task: {
          type: "output",
          code: `const d = { value: ${d}, left: null, right: null };
const b = { value: ${b}, left: d, right: null };
const e = { value: ${e}, left: null, right: null };
const f = { value: ${f}, left: null, right: null };
const c = { value: ${c}, left: e, right: f };
const root = { value: ${r}, left: b, right: c };
const stack = [root];
while (stack.length > 0) {
  const node: any = stack.pop();
  console.log(node.value);
  if (node.left !== null) stack.push(node.left);
  if (node.right !== null) stack.push(node.right);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "binary-tree-1-follow-path",
    prompt: {
      id: "Program ini turun dari akar mengikuti huruf di path: R ke kanan, L ke kiri. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program goes down from the root by following the letters in path: R goes right, L goes left. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [15, 27, 36, 48, 52],
      (int) => [int(10, 19), int(20, 29), int(30, 39), int(40, 49), int(50, 59)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Dari akar ${r}: R menuju ${c}, L menuju ${d}, lalu R menuju ${e}. depth naik satu setiap melewati satu edge, jadi node ${e} punya depth 3, walaupun ia node keempat di jalur itu.`,
          en: `From the root ${r}: R leads to ${c}, L leads to ${d}, then R leads to ${e}. depth grows by one for every edge, so node ${e} has depth 3, although it is the fourth node on that path.`,
        },
        task: {
          type: "trace",
          code: `const e = { value: ${e}, left: null, right: null };
const d = { value: ${d}, left: null, right: e };
const c = { value: ${c}, left: d, right: null };
const b = { value: ${b}, left: null, right: null };
let current: any = { value: ${r}, left: b, right: c };
let depth = 0;
let seen = current.value;
for (const step of "RLR") {
  current = step === "L" ? current.left : current.right;
  depth++;
  seen = current.value;
}
console.log(seen, depth);`,
          checkpoints: [
            { line: 11, visit: 1, variables: ["depth", "seen"] },
            { line: 11, visit: 2, variables: ["depth", "seen"] },
            { line: 11, visit: 3, variables: ["depth", "seen"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "binary-tree-1-open-calls",
    prompt: {
      id: "path dipakai untuk mencatat node yang pemanggilannya belum selesai. Isi nilai path tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
      en: "path records the nodes whose calls are not finished yet. Fill in path right after the given line has run. Write an array like [1, 2].",
    },
    explanation: {
      id: "Baris path.push menambah node saat pemanggilan mulai, dan path.pop membuangnya saat selesai. Jadi path selalu berisi jalur dari akar ke node sekarang. Setelah 4 dan 2 selesai, keduanya sudah hilang ketika 3 masuk. Panjang path dikurangi 1 adalah depth node sekarang.",
      en: "The path.push line adds a node when its call starts, and path.pop removes it when the call ends. So path always holds the way from the root to the current node. After 4 and 2 finish, both are gone when 3 is added. The length of path minus 1 is the depth of the current node.",
    },
    task: {
      type: "trace",
      code: `const four = { value: 4, left: null, right: null };
const two = { value: 2, left: null, right: four };
const three = { value: 3, left: null, right: null };
const root = { value: 1, left: two, right: three };
const path: number[] = [];
function walk(node: any): void {
  if (node === null) return;
  path.push(node.value);
  walk(node.left);
  walk(node.right);
  path.pop();
}
walk(root);`,
      checkpoints: [
        { line: 8, visit: 3, variables: ["path"] },
        { line: 11, visit: 1, variables: ["path"] },
        { line: 8, visit: 4, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "binary-tree-1-depth-height",
    prompt: {
      id: "node(value, left, right) membuat node, dan anak yang tidak ditulis bernilai null. Depth dan height dihitung dalam edge. Berapa depth node G dan height node B?",
      en: "node(value, left, right) creates a node, and an omitted child is null. Depth and height are counted in edges. What are the depth of node G and the height of node B?",
    },
    code: `const root = node("A",
  node("B", node("D", null, node("H")), node("E")),
  node("C", null, node("F", node("G"))));`,
    choices: [
      {
        prompt: { id: "Depth node G", en: "Depth of node G" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "6", en: "6" },
        ],
      },
      {
        prompt: { id: "Height node B", en: "Height of node B" },
        options: [
          { id: "1", en: "1" },
          { id: "3", en: "3" },
          { id: "2", en: "2" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "Depth G dihitung dari akar: A ke C, C ke F, F ke G, jadi 3 edge. Height B dihitung ke bawah sampai leaf terjauh: B ke D lalu D ke H, jadi 2. Kalau menghitung node, bukan edge, hasilnya kelebihan satu.",
      en: "The depth of G is counted from the root: A to C, C to F, F to G, so 3 edges. The height of B is counted down to the farthest leaf: B to D and D to H, so 2. Counting nodes instead of edges gives one too many.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "binary-tree-1-memory-use",
    prompt: {
      id: "Tree ini ditelusuri dengan dua cara: per tingkat memakai queue, dan dengan walk rekursif yang langsung kembali saat node null. Seberapa banyak yang harus disimpan? node(value, left, right) membuat node, dan anak yang tidak ditulis bernilai null.",
      en: "This tree is walked in two ways: level by level with a queue, and with a recursive walk that returns at once for a null node. How much has to be stored? node(value, left, right) creates a node, and an omitted child is null.",
    },
    code: `const root = node("A",
  node("B", node("D", node("H")), node("E")),
  node("C", node("F"), node("G")));`,
    choices: [
      {
        prompt: { id: "Isi queue paling banyak, dilihat di akhir setiap putaran", en: "Largest queue size, checked at the end of each round" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "8", en: "8" },
        ],
      },
      {
        prompt: { id: "Paling banyak pemanggilan untuk node (bukan null) yang belum selesai bersamaan", en: "Most calls for nodes (not null) unfinished at the same time" },
        options: [
          { id: "4", en: "4" },
          { id: "3", en: "3" },
          { id: "6", en: "6" },
          { id: "8", en: "8" },
        ],
      },
    ],
    explanation: {
      id: "Setelah C diproses, queue berisi D, E, F, G, jadi 4. Recursion hanya menyimpan satu jalur: paling dalam A, B, D, H, juga 4 pemanggilan. Tidak ada cara yang harus menyimpan semua 8 node sekaligus.",
      en: "After C is processed the queue holds D, E, F and G, so 4. Recursion only keeps one path: the deepest is A, B, D, H, which is also 4 calls. Neither way has to hold all 8 nodes at once.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "binary-tree-1-fix-level-order",
    prompt: {
      id: "levelOrder(root) seharusnya mengembalikan value dari atas ke bawah, kiri ke kanan, tetapi urutannya salah. Cari dan perbaiki bugnya. Tree kosong menghasilkan array kosong.",
      en: "levelOrder(root) should return the values from top to bottom, left to right, but the order is wrong. Find and fix the bug. An empty tree gives an empty array.",
    },
    starter: `${helpers}
function levelOrder(root: TreeNode | null): number[] {
  const result: number[] = [];
  if (root === null) return result;
  const queue: TreeNode[] = [root];
  while (queue.length > 0) {
    const current = queue.pop()!;
    result.push(current.value);
    if (current.left !== null) queue.push(current.left);
    if (current.right !== null) queue.push(current.right);
  }
  return result;
}`,
    solution: `${helpers}
function levelOrder(root: TreeNode | null): number[] {
  const result: number[] = [];
  if (root === null) return result;
  const queue: TreeNode[] = [root];
  let head = 0;
  while (head < queue.length) {
    const current = queue[head++];
    result.push(current.value);
    if (current.left !== null) queue.push(current.left);
    if (current.right !== null) queue.push(current.right);
  }
  return result;
}`,
    explanation: {
      id: "pop() mengambil dari belakang, jadi array itu berperilaku sebagai stack. Queue harus diambil dari depan, misalnya dengan indeks head. shift() juga benar, hanya lebih mahal.",
      en: "pop() takes from the back, so the array behaves as a stack. A queue must be read from the front, for example with a head index. shift() is also correct, only more costly.",
    },
    task: {
      type: "code",
      tests: [
        { call: "levelOrder(node(1, node(2), node(3)))", expected: "[1, 2, 3]" },
        { call: "levelOrder(node(1, node(2, node(4)), node(3)))", expected: "[1, 2, 3, 4]" },
        { call: "levelOrder(null)", expected: "[]", hidden: true },
        { call: "levelOrder(node(6))", expected: "[6]", hidden: true },
        { call: "levelOrder(node(5, node(4, null, node(2)), node(8, node(7), node(9))))", expected: "[5, 4, 8, 2, 7, 9]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "binary-tree-1-value-at-path",
    prompt: {
      id: "Lengkapi valueAt(root, path). path berisi huruf L (ke kiri) dan R (ke kanan), dibaca dari akar. Kembalikan value node tujuan. path kosong berarti akar. Jika jalurnya keluar dari tree, atau tree kosong, kembalikan -1. Semua value ≥ 0.",
      en: "Complete valueAt(root, path). path holds the letters L (go left) and R (go right), read from the root. Return the value of the node you reach. An empty path means the root. If the path leaves the tree, or the tree is empty, return -1. All values are ≥ 0.",
    },
    starter: `${helpers}
function valueAt(root: TreeNode | null, path: string): number {

}`,
    solution: `${helpers}
function valueAt(root: TreeNode | null, path: string): number {
  let current = root;
  for (const step of path) {
    if (current === null) return -1;
    current = step === "L" ? current.left : current.right;
  }
  return current === null ? -1 : current.value;
}`,
    explanation: {
      id: "Pindahkan referensi satu edge untuk setiap huruf. Periksa null sebelum membaca anak, dan periksa sekali lagi setelah loop, karena langkah terakhir juga bisa berakhir di tempat kosong.",
      en: "Move the reference one edge for every letter. Check for null before reading a child, and check once more after the loop, because the last step can also end on an empty spot.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'valueAt(node(1, node(2), node(3)), "R")', expected: "3" },
        { call: 'valueAt(node(1, node(2, null, node(4))), "LR")', expected: "4" },
        { call: 'valueAt(node(9), "")', expected: "9", hidden: true },
        { call: 'valueAt(node(9), "L")', expected: "-1", hidden: true },
        { call: 'valueAt(node(1, node(2)), "RLL")', expected: "-1", hidden: true },
        { call: 'valueAt(null, "")', expected: "-1", hidden: true },
      ],
    },
  },
];

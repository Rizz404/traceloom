import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "binary-tree-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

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
  {
    ...base,
    id: "binary-tree-2-lost-result",
    prompt: predict,
    ...varying(
      [5, 7, 2, 4, 6],
      (int) => [int(1, 9), int(5, 9), int(1, 4), int(1, 4), int(5, 9)],
      ([r, b, c, d, e]) => ({
        explanation: {
          id: `Baris total(node.left); memanggil anak kiri tetapi membuang hasilnya. Node di bawah tetap dikunjungi dan dicetak, tetapi jumlahnya tidak pernah naik lewat sisi kiri. Jadi node ${b} mencetak ${b + e}, dan akar mencetak ${r + c}.`,
          en: `The line total(node.left); calls the left child but throws the result away. The nodes there are still visited and printed, but their sum never travels up the left side. So node ${b} prints ${b + e}, and the root prints ${r + c}.`,
        },
        task: {
          type: "output",
          code: `const d = { value: ${d}, left: null, right: null };
const e = { value: ${e}, left: null, right: null };
const b = { value: ${b}, left: d, right: e };
const c = { value: ${c}, left: null, right: null };
const root = { value: ${r}, left: b, right: c };
function total(node: any): number {
  if (node === null) return 0;
  let sum = node.value;
  total(node.left);
  sum += total(node.right);
  console.log(node.value, sum);
  return sum;
}
total(root);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "binary-tree-2-path-sums",
    prompt: predict,
    ...varying(
      [4, 7, 5, 8, 1, 4],
      (int) => [int(1, 9), int(5, 9), int(1, 5), int(6, 9), int(1, 2), int(3, 5)],
      ([r, b, c, d, e, f]) => ({
        explanation: {
          id: `sum membawa jumlah dari akar turun ke anak, dan hanya leaf yang mencetak. Jalurnya ${r} + ${b} + ${d}, lalu ${r} + ${c} + ${e}, lalu ${r} + ${c} + ${f}. Setiap cabang mendapat salinan sum sendiri, jadi jalur sebelumnya tidak ikut terbawa.`,
          en: `sum carries the total from the root down to the children, and only leaves print. The paths are ${r} + ${b} + ${d}, then ${r} + ${c} + ${e}, then ${r} + ${c} + ${f}. Every branch gets its own copy of sum, so an earlier path is not carried along.`,
        },
        task: {
          type: "output",
          code: `const d = { value: ${d}, left: null, right: null };
const e = { value: ${e}, left: null, right: null };
const f = { value: ${f}, left: null, right: null };
const b = { value: ${b}, left: d, right: null };
const c = { value: ${c}, left: e, right: f };
const root = { value: ${r}, left: b, right: c };
function walk(node: any, sum: number): void {
  if (node === null) return;
  const here = sum + node.value;
  if (node.left === null && node.right === null) console.log(here);
  walk(node.left, here);
  walk(node.right, here);
}
walk(root, 0);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "binary-tree-2-path-number",
    prompt: {
      id: "Setiap node berisi satu digit. Program membentuk angka dari akar ke bawah dan menjumlahkan angka di setiap leaf. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Every node holds one digit. The program builds a number from the root downward and adds up the number at every leaf. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [3, 4, 8, 6],
      (int) => [int(1, 3), int(4, 5), int(8, 9), int(6, 7)],
      ([r, b, c, d]) => ({
        explanation: {
          id: `Setiap turun, angka induk dikali 10 lalu ditambah digit anak. Di node ${d} hasilnya ${100 * r + 10 * b + d}. Saat pindah ke node ${c}, above kembali ${r}, karena tiap pemanggilan punya above sendiri. total akhir ${100 * r + 10 * b + d} + ${10 * r + c} = ${110 * r + 10 * b + c + d}.`,
          en: `Going down, the parent number is multiplied by 10 and the child digit is added. At node ${d} this gives ${100 * r + 10 * b + d}. Moving to node ${c}, above is ${r} again, because every call has its own above. The final total is ${100 * r + 10 * b + d} + ${10 * r + c} = ${110 * r + 10 * b + c + d}.`,
        },
        task: {
          type: "trace",
          code: `const d = { value: ${d}, left: null, right: null };
const b = { value: ${b}, left: d, right: null };
const c = { value: ${c}, left: null, right: null };
const root = { value: ${r}, left: b, right: c };
let total = 0;
function walk(node: any, above: number): void {
  if (node === null) return;
  const number = above * 10 + node.value;
  if (node.left === null && node.right === null) {
    total += number;
  }
  walk(node.left, number);
  walk(node.right, number);
}
walk(root, 0);
console.log(total);`,
          checkpoints: [
            { line: 8, visit: 3, variables: ["above", "number"] },
            { line: 8, visit: 4, variables: ["above", "number"] },
            { line: 10, visit: 2, variables: ["total"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "binary-tree-2-diameter-trace",
    prompt: {
      id: "best mencatat jalur terpanjang antara dua node, dihitung dalam edge. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "best records the longest path between two nodes, counted in edges. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    explanation: {
      id: "Jalur yang berbelok di sebuah node punya panjang l + r. Nilai terbesar, 4, ditemukan di anak kiri akar, bukan di akar, yang hanya punya l + r = 3. Karena itu best disimpan di luar, sementara return value tetap berupa tinggi.",
      en: "A path that turns at a node has length l + r. The largest value, 4, is found at the left child of the root, not at the root, which only has l + r = 3. That is why best is kept outside, while the return value stays the height.",
    },
    task: {
      type: "trace",
      code: `const c = { left: { left: null, right: null }, right: null };
const d = { left: null, right: { left: null, right: null } };
const root = { left: { left: c, right: d }, right: null };
let best = 0;
function height(node: any): number {
  if (node === null) return 0;
  const l = height(node.left);
  const r = height(node.right);
  best = Math.max(best, l + r);
  return 1 + Math.max(l, r);
}
height(root);
console.log(best);`,
      checkpoints: [
        { line: 9, visit: 2, variables: ["l", "r", "best"] },
        { line: 9, visit: 5, variables: ["l", "r", "best"] },
        { line: 9, visit: 6, variables: ["l", "r", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "binary-tree-2-height-edges",
    prompt: {
      id: "Sekarang tinggi dihitung dalam edge: tree berisi satu node punya tinggi 0. node(value, left, right) membuat node, dan anak yang tidak ditulis bernilai null. Apa yang harus menggantikan X, dan berapa h(root) setelah diganti?",
      en: "Height is now counted in edges: a tree with one node has height 0. node(value, left, right) creates a node, and an omitted child is null. What must replace X, and what is h(root) after that?",
    },
    code: `function h(t) {
  if (t === null) return X;
  return 1 + Math.max(h(t.left), h(t.right));
}
const root = node(7, node(3, node(1, null, node(2))), node(9));`,
    choices: [
      {
        prompt: { id: "Pengganti X", en: "Replacement for X" },
        options: [
          { id: "0", en: "0" },
          { id: "1", en: "1" },
          { id: "-1", en: "-1" },
          { id: "null", en: "null" },
        ],
      },
      {
        prompt: { id: "h(root)", en: "h(root)" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "Satu node harus memberi 0, yaitu 1 + max(X, X), jadi X = -1. Jalur terpanjang 7, 3, 1, 2 punya 3 edge. Dengan X = 0 hasilnya 4, yaitu banyaknya node.",
      en: "A single node must give 0, which is 1 + max(X, X), so X = -1. The longest path 7, 3, 1, 2 has 3 edges. With X = 0 the result is 4, the number of nodes.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "binary-tree-2-null-max",
    prompt: {
      id: "biggest seharusnya mengembalikan value terbesar. node(value, left, right) membuat node, dan anak yang tidak ditulis bernilai null. Apa hasil kedua pemanggilan ini?",
      en: "biggest is meant to return the largest value. node(value, left, right) creates a node, and an omitted child is null. What do these two calls return?",
    },
    code: `function biggest(t) {
  if (t === null) return 0;
  return Math.max(t.value, biggest(t.left), biggest(t.right));
}
const first = biggest(node(-4, node(-9), node(-2)));
const second = biggest(node(-6, node(8, node(-1)), node(3)));`,
    choices: [
      {
        prompt: { id: "first", en: "first" },
        options: [
          { id: "-2", en: "-2" },
          { id: "-4", en: "-4" },
          { id: "-9", en: "-9" },
          { id: "0", en: "0" },
        ],
      },
      {
        prompt: { id: "second", en: "second" },
        options: [
          { id: "8", en: "8" },
          { id: "0", en: "0" },
          { id: "3", en: "3" },
          { id: "-1", en: "-1" },
        ],
      },
    ],
    explanation: {
      id: "Anak null memberi 0, dan 0 lebih besar dari semua value negatif, jadi first bernilai 0 padahal tidak ada node berisi 0. second benar, 8, karena ada value positif. Bug ini hanya terlihat kalau semua value negatif.",
      en: "A null child gives 0, and 0 is larger than every negative value, so first is 0 although no node holds 0. second is correct, 8, because there is a positive value. The bug only shows when all values are negative.",
    },
    task: { type: "choice", answers: [3, 0] },
  },
  {
    ...base,
    id: "binary-tree-2-height-everywhere",
    prompt: {
      id: "work(n) membuat rantai n node, lalu memanggil height untuk setiap node. Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) builds a chain of n nodes and then calls height for every node. Count only the console.log() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "height pada node teratas melewati n node, pada node berikutnya n - 1, dan seterusnya sampai 1. Totalnya n(n + 1) / 2, yaitu 21 untuk n = 6. Walaupun walk hanya mengunjungi setiap node sekali, height mengulang pekerjaan yang sama.",
      en: "height on the top node passes n nodes, on the next node n - 1, and so on down to 1. The total is n(n + 1) / 2, which is 21 for n = 6. Although walk visits every node only once, height repeats the same work.",
    },
    task: {
      type: "complexity",
      code: `function height(node: any): number {
  if (node === null) return 0;
  console.log("look");
  return 1 + Math.max(height(node.left), height(node.right));
}
function walk(node: any): void {
  if (node === null) return;
  height(node);
  walk(node.left);
  walk(node.right);
}
function work(n: number): void {
  let root = null;
  for (let i = 0; i < n; i++) root = { left: root, right: null };
  walk(root);
}`,
      call: "work(n)",
      n: 6,
      formula: "n*(n+1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "binary-tree-2-good-nodes",
    prompt: {
      id: "Sebuah node disebut baik jika value-nya tidak lebih kecil dari value mana pun pada jalur dari akar ke node itu. Akar selalu baik. Lengkapi countGood(root) agar mengembalikan banyaknya node baik. Value bisa negatif, dan tree kosong bernilai 0.",
      en: "A node is good when its value is not smaller than any value on the path from the root to it. The root is always good. Complete countGood(root) so it returns the number of good nodes. Values can be negative, and an empty tree gives 0.",
    },
    starter: `${helpers}
function countGood(root: TreeNode | null): number {

}`,
    solution: `${helpers}
function countGood(root: TreeNode | null, highest: number = -Infinity): number {
  if (root === null) return 0;
  const own = root.value >= highest ? 1 : 0;
  const next = Math.max(highest, root.value);
  return own + countGood(root.left, next) + countGood(root.right, next);
}`,
    explanation: {
      id: "Bawa value terbesar sejauh ini turun sebagai parameter. Setiap node membandingkan dirinya dengan nilai itu, lalu meneruskan nilai terbesar yang baru. Membandingkan dengan induk langsung saja salah, karena leluhur yang lebih tinggi bisa lebih besar.",
      en: "Carry the largest value so far down as a parameter. Every node compares itself with it and passes on the new largest value. Comparing with the direct parent only is wrong, because a higher ancestor can be larger.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countGood(node(3, node(1, node(3)), node(4, node(1), node(5))))", expected: "4" },
        { call: "countGood(node(9, node(1, node(5))))", expected: "1" },
        { call: "countGood(null)", expected: "0", hidden: true },
        { call: "countGood(node(-5))", expected: "1", hidden: true },
        { call: "countGood(node(2, node(2, node(2)), node(1)))", expected: "3", hidden: true },
        { call: "countGood(node(-3, node(-2), node(-4)))", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "binary-tree-2-fix-balanced",
    prompt: {
      id: "Tree disebut seimbang jika di setiap node, tinggi subtree kiri dan kanan berbeda paling banyak 1. isBalanced(root) kadang menjawab true untuk tree yang tidak seimbang. Cari dan perbaiki bugnya. Tree kosong seimbang.",
      en: "A tree is balanced when at every node the heights of the left and right subtrees differ by at most 1. isBalanced(root) sometimes returns true for a tree that is not balanced. Find and fix the bug. An empty tree is balanced.",
    },
    starter: `${helpers}
function height(root: TreeNode | null): number {
  return root === null ? 0 : 1 + Math.max(height(root.left), height(root.right));
}

function isBalanced(root: TreeNode | null): boolean {
  if (root === null) return true;
  return Math.abs(height(root.left) - height(root.right)) <= 1;
}`,
    solution: `${helpers}
function height(root: TreeNode | null): number {
  return root === null ? 0 : 1 + Math.max(height(root.left), height(root.right));
}

function isBalanced(root: TreeNode | null): boolean {
  if (root === null) return true;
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
        { call: "isBalanced(node(1, node(2), node(3)))", expected: "true" },
        { call: "isBalanced(node(1, node(2, node(3))))", expected: "false" },
        { call: "isBalanced(null)", expected: "true", hidden: true },
        { call: "isBalanced(node(1, node(2, node(4)), node(3)))", expected: "true", hidden: true },
        { call: "isBalanced(node(1, node(2, node(3, node(4))), node(5, null, node(6, null, node(7)))))", expected: "false", hidden: true },
      ],
    },
  },
];

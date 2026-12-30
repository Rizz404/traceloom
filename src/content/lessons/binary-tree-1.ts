import type { Lesson } from "../types";

export const binaryTree1: Lesson = {
  level: "binary-tree-1",
  sections: [
    {
      title: { id: "Bentuk bercabang", en: "A branching shape" },
      body: {
        id: "Bayangkan silsilah pertandingan atau folder di komputer. Ada satu titik paling atas, lalu setiap titik bisa bercabang ke bawah. Itulah tree.\n\nDi binary tree, setiap node punya paling banyak dua anak: `left` dan `right`. Node paling atas disebut root. Node tanpa anak disebut leaf. Anak yang tidak ada ditulis `null`.\n\nMirip linked list, setiap node hanya menyimpan referensi ke node lain. Bedanya, di sini ada dua arah. Anak beserta semua keturunannya membentuk subtree, dan subtree itu juga sebuah tree.",
        en: "Picture a tournament bracket or the folders on a computer. There is one point at the top, and every point can branch downward. That is a tree.\n\nIn a binary tree, every node has at most two children: `left` and `right`. The top node is called the root. A node without children is a leaf. A missing child is written as `null`.\n\nAs in a linked list, a node only stores references to other nodes. The difference is that there are two directions. A child and all its descendants form a subtree, and that subtree is a tree too.",
      },
    },
    {
      title: { id: "Depth dan height", en: "Depth and height" },
      body: {
        id: "Depth sebuah node adalah banyaknya edge dari root ke node itu. Root punya depth 0. Sebagian buku menghitung node, bukan edge, jadi selalu cek aturannya.\n\nHeight adalah jarak terjauh ke bawah sampai leaf. Di program ini `c` berada dua edge di bawah `a`, jadi outputnya `c`.",
        en: "The depth of a node is the number of edges from the root to it. The root has depth 0. Some books count nodes instead of edges, so always check the rule.\n\nThe height is the longest distance down to a leaf. In this program `c` sits two edges below `a`, so the output is `c`.",
      },
      code: `const c = { value: "c", left: null, right: null };
const b = { value: "b", left: c, right: null };
const a = { value: "a", left: b, right: null };
console.log(a.left.left.value);`,
    },
    {
      title: { id: "Tiga urutan depth-first", en: "Three depth-first orders" },
      body: {
        id: "Traversal berarti mengunjungi setiap node sekali. Dengan recursion, fungsi mengurus satu node lalu memanggil dirinya untuk kedua anak.\n\nPreorder: node, kiri, kanan. Inorder: kiri, node, kanan. Postorder: kiri, kanan, node. Yang berbeda hanya letak log terhadap dua pemanggilan.\n\nProgram di bawah memakai inorder pada root 2 dengan anak 1 dan 3. Ia turun ke kiri dulu, jadi mencetak `1`, `2`, `3`. Kalau baris 7 dipindah ke atas baris 6, hasilnya preorder: `2`, `1`, `3`.",
        en: "Traversal means visiting every node once. With recursion, the function handles one node and then calls itself for both children.\n\nPreorder: node, left, right. Inorder: left, node, right. Postorder: left, right, node. The only difference is where the log sits compared with the two calls.\n\nThe program below uses inorder on root 2 with children 1 and 3. It goes left first, so it prints `1`, `2`, `3`. If line 7 moves above line 6, you get preorder: `2`, `1`, `3`.",
      },
      code: `const one = { value: 1, left: null, right: null };
const three = { value: 3, left: null, right: null };
const root = { value: 2, left: one, right: three };
function walk(node: any): void {
  if (node === null) return;
  walk(node.left);
  console.log(node.value);
  walk(node.right);
}
walk(root);`,
    },
    {
      title: { id: "Per tingkat dengan queue", en: "Level by level with a queue" },
      body: {
        id: "Level order membaca tree dari atas ke bawah, kiri ke kanan. Pakai queue: ambil node dari depan, lalu masukkan anaknya di belakang. Indeks `head` menghindari `shift` yang mahal.\n\nSetiap traversal mengunjungi n node sekali, jadi waktunya O(n). Recursion butuh call stack sedalam height. Queue bisa menampung satu tingkat penuh.",
        en: "Level order reads the tree from top to bottom, left to right. Use a queue: take a node from the front and add its children at the back. A `head` index avoids the costly `shift`.\n\nEvery traversal visits n nodes once, so the time is O(n). Recursion needs a call stack as deep as the height. The queue may hold a whole level.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Saat trace, gambar tree-nya dan beri nomor urutan kunjungan. Kesalahan umum: lupa base case `null`, tertukar antara preorder dan level order, dan mengira `walk` pindah ke kanan sebelum seluruh subtree kiri selesai.\n\nCara melacak recursion di tree: tulis satu baris untuk setiap pemanggilan yang belum selesai. Saat pemanggilan untuk anak kiri kembali, lanjutkan baris berikutnya di node induk. Jangan langsung pindah ke node lain sebelum kamu tahu di baris mana induknya berhenti.",
        en: "When you trace, draw the tree and number the visits. Common mistakes: forgetting the `null` base case, mixing up preorder and level order, and thinking `walk` moves right before the whole left subtree is done.\n\nTo trace recursion on a tree, write one row for every call that is not finished yet. When the call for the left child returns, continue with the next line in the parent node. Do not jump to another node before you know at which line the parent stopped.",
      },
    },
  ],
};

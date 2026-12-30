import type { Lesson } from "../types";

export const binaryTree2: Lesson = {
  level: "binary-tree-2",
  sections: [
    {
      title: { id: "Bertanya ke anak", en: "Ask the children" },
      body: {
        id: "Bayangkan seorang kepala divisi ingin tahu jumlah orang di bawahnya. Ia tidak menghitung sendiri. Ia bertanya ke dua wakilnya, lalu menambah dirinya.\n\nSebagian besar masalah tree diselesaikan begitu. Tentukan jawaban untuk tree kosong. Lalu anggap jawaban untuk subtree kiri dan kanan sudah benar, dan tulis cara menggabungkannya dengan node sekarang.",
        en: "Imagine a department head who wants to know how many people work below. The head does not count them all. The head asks two deputies and then adds one.\n\nMost tree problems are solved that way. Decide the answer for an empty tree. Then trust that the answers for the left and right subtrees are right, and write how to combine them with the current node.",
      },
    },
    {
      title: { id: "Ukuran dan tinggi", en: "Size and height" },
      body: {
        id: "Untuk ukuran, gabungannya `1 + kiri + kanan`. Untuk tinggi dalam jumlah node, gabungannya `1 + Math.max(kiri, kanan)`. Tree kosong bernilai 0 untuk keduanya.\n\nDi program ini root punya satu anak kiri yang juga punya satu anak, ditambah satu anak kanan. Baris 7 menghasilkan `4` dan baris 8 menghasilkan `3`.\n\nTrace `size` pada program di atas dari bawah. Kedua anak kosong dari `leaf` memberi 0, jadi `leaf` bernilai 1. Node kiri root mendapat 1 dari anaknya dan 0 dari sisi kosong, jadi bernilai 2. Sisi kanan root adalah `leaf`, jadi bernilai 1. Root menjumlahkan 1, 2, dan 1 sehingga hasilnya 4.\n\nTinggi memakai pola yang sama, tetapi hanya mengambil sisi terbesar. Root mendapat 2 dari kiri dan 1 dari kanan, lalu memberi 3.",
        en: "For size, the combination is `1 + left + right`. For height counted in nodes, it is `1 + Math.max(left, right)`. An empty tree is worth 0 for both.\n\nIn this program the root has a left child, which has one child, plus a right child. Line 7 gives `4` and line 8 gives `3`.\n\nTrace `size` in the program above from the bottom. Both empty children of `leaf` give 0, so `leaf` is worth 1. The left node of the root gets 1 from its child and 0 from the empty side, so it is worth 2. The right side of the root is `leaf`, so it is worth 1. The root adds 1, 2 and 1, which gives 4.\n\nHeight uses the same pattern but only takes the larger side. The root gets 2 from the left and 1 from the right, and returns 3.",
      },
      code: `const leaf = { left: null, right: null };
const root = { left: { left: leaf, right: null }, right: leaf };
function size(t: any): number {
  return t === null ? 0 : 1 + size(t.left) + size(t.right);
}
const height = (t: any): number => (t === null ? 0 : 1 + Math.max(height(t.left), height(t.right)));
console.log(size(root));
console.log(height(root));`,
    },
    {
      title: { id: "Jebakan satu anak", en: "The one-child trap" },
      body: {
        id: "Hati-hati saat pertanyaannya tentang leaf, misalnya kedalaman leaf terdekat. Node dengan satu anak bukan leaf. Sisi yang `null` tidak boleh dianggap sebagai jalur.\n\nDi program ini root hanya punya anak kiri. Rumus `1 + Math.min(kiri, kanan)` memberi `1`, seolah root adalah leaf. Fungsi yang benar meneruskan ke anak yang ada dan memberi `2`.",
        en: "Be careful when the question is about leaves, such as the depth of the nearest leaf. A node with one child is not a leaf. The `null` side must not count as a path.\n\nIn this program the root only has a left child. The formula `1 + Math.min(left, right)` gives `1`, as if the root were a leaf. The correct function continues into the existing child and gives `2`.",
      },
      code: `const root = { left: { left: null, right: null }, right: null };
function nearest(t: any): number {
  if (t === null) return 0;
  if (t.left === null) return 1 + nearest(t.right);
  if (t.right === null) return 1 + nearest(t.left);
  return 1 + Math.min(nearest(t.left), nearest(t.right));
}
console.log(nearest(root));`,
    },
    {
      title: { id: "Membawa informasi ke bawah", en: "Carrying information down" },
      body: {
        id: "Kadang anak butuh tahu sesuatu dari leluhurnya, misalnya jumlah dari root sampai sini. Kirim lewat parameter. Informasi turun lewat argumen, dan hasil naik lewat return.\n\nUntuk membandingkan dua tree atau dua sisi, tulis fungsi dengan dua node sebagai parameter. Periksa dulu kasus salah satu `null`.\n\nSetiap node dikunjungi sekali, jadi waktunya O(n). Hati-hati memanggil `height` di setiap node: itu mengulang pekerjaan dan bisa menjadi O(n²).",
        en: "Sometimes a child needs to know something from its ancestors, such as the sum from the root to here. Send it as a parameter. Information goes down as arguments, and results come up as return values.\n\nTo compare two trees or two sides, write a function that takes two nodes. First handle the case where one is `null`.\n\nEvery node is visited once, so the time is O(n). Be careful about calling `height` at every node: it repeats work and can become O(n²).",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Tiga pertanyaan: apa jawaban untuk `null`, apa yang diminta dari anak, dan bagaimana menggabungkannya. Uji tree kosong, satu node, dan tree yang berbentuk rantai.\n\nContoh cara berpikir untuk menjumlahkan semua value: tree kosong bernilai 0. Jawaban kiri dan kanan dianggap sudah benar. Gabungannya adalah value node sekarang ditambah kedua jawaban itu. Kamu tidak perlu membayangkan seluruh pemanggilan sekaligus.\n\nKesalahan yang sering terjadi adalah lupa memakai hasil yang dikembalikan anak. Memanggil fungsi untuk subtree tanpa menyimpan atau menggabungkan hasilnya tidak mengubah jawaban apa pun. Kesalahan lain adalah membaca properti dari node yang `null` karena base case diletakkan terlalu bawah.",
        en: "Three questions: what is the answer for `null`, what do you ask the children, and how do you combine it. Test the empty tree, a single node and a tree shaped like a chain.\n\nAn example of this way of thinking for adding all values: an empty tree is 0. Trust that the left and right answers are correct. The combination is the value of the current node plus those two answers. You do not need to picture every call at once.\n\nA common mistake is not using the result that a child returns. Calling the function on a subtree without storing or combining the result changes nothing in the answer. Another mistake is reading a property of a `null` node because the base case comes too late.",
      },
    },
  ],
};

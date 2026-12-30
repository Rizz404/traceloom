import type { Lesson } from "../types";

export const bst2: Lesson = {
  level: "bst-2",
  sections: [
    {
      title: { id: "Memeriksa dengan batas", en: "Checking with bounds" },
      body: {
        id: "Bayangkan setiap node menerima tiket yang berisi rentang angka yang boleh ia pakai. Root boleh berapa saja. Saat turun ke kiri, batas atas menjadi value induk. Saat turun ke kanan, batas bawah menjadi value induk.\n\nMembandingkan node dengan anak langsungnya saja tidak cukup. Di program ini 7 cocok sebagai anak kanan 3, tetapi ia ada di kiri 6. Program mencetak `false`.",
        en: "Imagine every node gets a ticket with the range of numbers it may hold. The root may hold anything. Going left, the upper bound becomes the parent value. Going right, the lower bound becomes the parent value.\n\nComparing a node with its direct children only is not enough. In this program 7 fits as the right child of 3, but it is on the left of 6. The program prints `false`.",
      },
      code: `const seven = { v: 7, left: null, right: null };
const three = { v: 3, left: null, right: seven };
const root = { v: 6, left: three, right: null };
function valid(t: any, low: number, high: number): boolean {
  if (t === null) return true;
  if (t.v <= low || t.v >= high) return false;
  return valid(t.left, low, t.v) && valid(t.right, t.v, high);
}
console.log(valid(root, -Infinity, Infinity));`,
    },
    {
      title: { id: "Minimum dan successor", en: "Minimum and successor" },
      body: {
        id: "Value terkecil ada di ujung paling kiri. Terus pindah ke `left` sampai tidak ada lagi.\n\nSuccessor adalah value berikutnya yang lebih besar. Jika node punya subtree kanan, successor-nya adalah minimum dari subtree itu: satu langkah ke kanan, lalu kiri terus. Node successor tidak pernah punya anak kiri.\n\nSuccessor berguna saat menghapus karena ia menjaga urutan. Ia lebih besar dari semua value di subtree kiri node yang dihapus. Ia juga lebih kecil dari semua value lain di subtree kanan. Jadi ia bisa menempati posisi itu tanpa melanggar aturan BST.\n\nContoh: node 20 punya anak kanan 30, dan 30 punya anak kiri 25. Successor dari 20 adalah 25, bukan 30. Jika 25 punya anak kanan, anak itu harus disambungkan ke 30 saat 25 dipindahkan.",
        en: "The smallest value is at the far left end. Keep moving to `left` until there is none.\n\nThe successor is the next larger value. If a node has a right subtree, its successor is the minimum of that subtree: one step right, then left all the way. The successor node never has a left child.\n\nThe successor is useful for deletion because it keeps the order. It is larger than every value in the left subtree of the removed node. It is also smaller than every other value in the right subtree. So it can take that position without breaking the BST rule.\n\nFor example, node 20 has the right child 30, and 30 has the left child 25. The successor of 20 is 25, not 30. If 25 has a right child, that child must be attached to 30 when 25 moves.",
      },
    },
    {
      title: { id: "Menghapus: tiga kasus", en: "Deleting: three cases" },
      body: {
        id: "Pertama, leaf: lepas saja. Kedua, satu anak: anak itu naik menggantikan node. Ketiga, dua anak: salin value successor ke node, lalu hapus successor dari subtree kanan. Karena successor paling banyak punya anak kanan, penghapusan kedua itu mudah.\n\nProgram ini menghapus root 5 yang punya dua anak. Successor-nya 8, jadi root menjadi 8 dan node 8 lama diganti anaknya, 9. Outputnya `8 3 9`.",
        en: "First, a leaf: just drop it. Second, one child: the child moves up to replace the node. Third, two children: copy the successor value into the node, then delete the successor from the right subtree. The successor has at most a right child, so that second deletion is easy.\n\nThis program deletes root 5, which has two children. Its successor is 8, so the root becomes 8 and the old node 8 is replaced by its child 9. The output is `8 3 9`.",
      },
      code: `const nine = { v: 9, left: null, right: null };
const root = { v: 5, left: { v: 3 }, right: { v: 8, left: null, right: nine } };
let next = root.right;
while (next.left !== null) next = next.left;
root.v = next.v;
root.right = next.right;
console.log(root.v, root.left.v, root.right.v);`,
    },
    {
      title: { id: "Catatan tentang kode", en: "About the code" },
      body: {
        id: "Program di atas sengaja singkat: successor-nya adalah anak kanan langsung. Versi umum mencari node secara rekursif dan menyambungkan hasilnya ke induk, sehingga kasus successor yang lebih dalam juga benar.\n\nMemeriksa validitas mengunjungi setiap node, jadi O(n). Menghapus mengikuti jalur ke bawah, jadi O(h).",
        en: "The program above is short on purpose: the successor is the direct right child. The general version finds the node recursively and assigns the result to the parent, so a deeper successor also works.\n\nValidation visits every node, so it is O(n). Deletion follows paths downward, so it is O(h).",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Validasi membawa batas. Penghapusan punya tiga kasus. Uji root, leaf, value yang tidak ada, dan successor yang punya anak kanan.\n\nSaat melakukan trace validasi, tulis rentang di samping setiap node sebelum memeriksanya. Misalnya root 10 punya rentang dari -Infinity sampai Infinity. Anak kirinya mendapat rentang -Infinity sampai 10, dan anak kanan dari node itu mendapat batas bawah baru, tetapi batas atas 10 tetap berlaku.\n\nSaat melakukan trace penghapusan, tentukan dulu kasusnya dengan menghitung anak dari node target. Baru setelah itu ubah gambarnya. Terakhir, baca inorder hasilnya. Jika tidak lagi urut menaik, ada langkah yang salah.",
        en: "Validation carries bounds. Deletion has three cases. Test the root, a leaf, a missing value and a successor with a right child.\n\nWhen you trace validation, write the range next to each node before you check it. For example, root 10 has the range from -Infinity to Infinity. Its left child gets -Infinity to 10, and the right child of that node gets a new lower bound, while the upper bound of 10 still holds.\n\nWhen you trace a deletion, first decide the case by counting the children of the target node. Only then change the drawing. Finally, read the result in inorder. If it is no longer ascending, one step is wrong.",
      },
    },
  ],
};

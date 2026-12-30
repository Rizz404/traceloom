import type { Lesson } from "../types";

export const bst1: Lesson = {
  level: "bst-1",
  sections: [
    {
      title: { id: "Tree yang tertata", en: "An ordered tree" },
      body: {
        id: "Bayangkan permainan tebak angka. Setiap tebakan dijawab lebih kecil atau lebih besar, sehingga banyak kemungkinan langsung gugur.\n\nBinary search tree atau BST menata node seperti itu. Untuk setiap node, semua value di subtree kiri lebih kecil, dan semua value di subtree kanan lebih besar. Di pelajaran ini tidak ada value ganda.\n\nAturannya berlaku untuk seluruh subtree, bukan hanya anak langsung.",
        en: "Picture a number guessing game. Every guess is answered with smaller or larger, so many possibilities drop out at once.\n\nA binary search tree, or BST, arranges nodes that way. For every node, all values in the left subtree are smaller, and all values in the right subtree are larger. In this lesson there are no duplicate values.\n\nThe rule covers whole subtrees, not only direct children.",
      },
    },
    {
      title: { id: "Mencari", en: "Searching" },
      body: {
        id: "Mulai dari root. Jika target sama, selesai. Jika lebih kecil, pindah ke kiri. Jika lebih besar, pindah ke kanan. Jika sampai `null`, target tidak ada.\n\nTrace program di bawah untuk mencari 7. Di root 5, 7 lebih besar, jadi ke kanan. Di 8, 7 lebih kecil, jadi ke kiri. Di 7 ditemukan. Outputnya `5`, `8`, `7`, lalu `true`.\n\nBandingkan dengan tree biasa. Di tree biasa, value yang dicari bisa berada di mana saja, jadi kamu mungkin harus mengunjungi semua node. Di BST, satu perbandingan sudah memberi tahu sisi mana yang mungkin berisi target. Sisi lainnya tidak perlu dibuka sama sekali.\n\nKarena hanya satu arah yang dipilih, pencarian bisa ditulis dengan loop biasa tanpa recursion. Variabel `node` cukup dipindahkan ke bawah, mirip penelusuran linked list. Memori tambahannya O(1).",
        en: "Start at the root. If the target matches, you are done. If it is smaller, go left. If it is larger, go right. If you reach `null`, the target is not there.\n\nTrace the program below while it searches for 7. At root 5, 7 is larger, so go right. At 8, 7 is smaller, so go left. At 7 it is found. The output is `5`, `8`, `7` and then `true`.\n\nCompare this with a plain tree. In a plain tree the value you want can be anywhere, so you may have to visit every node. In a BST, one comparison already tells which side can hold the target. You never open the other side.\n\nBecause only one direction is chosen, the search can be written with a normal loop and no recursion. The variable `node` just moves down, much like walking a linked list. The extra memory is O(1).",
      },
      code: `const seven = { value: 7, left: null, right: null };
const eight = { value: 8, left: seven, right: null };
let node = { value: 5, left: null, right: eight };
while (node !== null && node.value !== 7) {
  console.log(node.value);
  node = 7 < node.value ? node.left : node.right;
}
console.log(node.value);
console.log(node !== null);`,
    },
    {
      title: { id: "Menyisipkan", en: "Inserting" },
      body: {
        id: "Penyisipan memakai jalan yang sama dengan pencarian. Saat sampai di tempat kosong, pasang node baru di sana. Node baru selalu menjadi leaf, dan node lama tidak dipindahkan.\n\nVersi rekursif mengembalikan akar subtree, lalu pemanggil menyambungkannya ke `left` atau `right`. Traversal inorder pada hasilnya selalu urut menaik. Program ini mencetak `2`, `4`, `9`.",
        en: "Insertion follows the same path as searching. When you reach an empty spot, attach the new node there. A new node always becomes a leaf, and old nodes do not move.\n\nThe recursive version returns the root of the subtree, and the caller assigns it to `left` or `right`. An inorder traversal of the result is always ascending. This program prints `2`, `4`, `9`.",
      },
      code: `function add(t: any, v: number): any {
  if (t === null) return { v, left: null, right: null };
  if (v < t.v) t.left = add(t.left, v);
  else if (v > t.v) t.right = add(t.right, v);
  return t;
}
function show(t: any): void {
  if (t === null) return;
  show(t.left); console.log(t.v); show(t.right);
}
let root = null;
for (const v of [4, 9, 2]) root = add(root, v);
show(root);`,
    },
    {
      title: { id: "Biaya tergantung tinggi", en: "Cost depends on height" },
      body: {
        id: "Mencari dan menyisipkan melewati satu jalur, jadi biayanya O(h), dengan h tinggi tree. Pada tree yang seimbang, h sekitar log n.\n\nTetapi urutan penyisipan menentukan bentuk. Memasukkan 1, 2, 3, 4 membuat rantai ke kanan, dan pencarian menjadi O(n). BST biasa tidak menyeimbangkan dirinya.",
        en: "Searching and inserting follow one path, so they cost O(h), where h is the height. In a balanced tree, h is about log n.\n\nBut the insertion order decides the shape. Inserting 1, 2, 3, 4 makes a chain to the right, and searching becomes O(n). A plain BST does not balance itself.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Kiri lebih kecil, kanan lebih besar. Satu perbandingan memilih satu arah. Kesalahan umum: lupa menyambungkan hasil rekursi, dan mengira BST selalu O(log n).\n\nSebagai contoh, mencari angka yang tidak ada tetap berjalan menuruni satu jalur sampai bertemu `null`. Di tree berisi 2, 4, dan 9 dengan root 4, mencari 7 pindah ke kanan menuju 9, lalu ke kiri, dan menemukan tempat kosong. Di situlah 7 akan dipasang jika kamu menyisipkannya.\n\nSaat trace, tulis value yang dibandingkan dan arah yang dipilih pada setiap langkah. Jangan memeriksa semua node satu per satu, karena itu membuang manfaat urutan BST.",
        en: "Smaller on the left, larger on the right. One comparison picks one direction. Common mistakes: not assigning the result of the recursion, and assuming a BST is always O(log n).\n\nFor example, searching for a missing number still walks down one path until it meets `null`. In a tree holding 2, 4 and 9 with root 4, searching for 7 moves right to 9, then left, and finds an empty spot. That is where 7 would be attached if you inserted it.\n\nWhen you trace, write the value compared and the direction chosen at every step. Do not check all nodes one by one, because that throws away the benefit of the BST order.",
      },
    },
  ],
};

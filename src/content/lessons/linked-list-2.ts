import type { Lesson } from "../types";

export const linkedList2: Lesson = {
  level: "linked-list-2",
  sections: [
    {
      title: { id: "Menyambung ulang panah", en: "Rewiring the arrows" },
      body: {
        id: "Bayangkan barisan orang yang berpegangan tangan. Untuk memasukkan orang baru, kamu tidak menggeser seluruh barisan. Kamu hanya mengubah siapa memegang siapa.\n\nPada linked list, menyisipkan dan menghapus juga hanya mengubah `next`. Yang harus kamu jaga adalah urutannya. Jika satu-satunya referensi ke sisa list ditimpa, sisa list itu hilang.",
        en: "Picture a line of people holding hands. To let a new person in, you do not move the whole line. You only change who holds whom.\n\nIn a linked list, inserting and deleting also only change `next`. What you must protect is the order. If you overwrite the only reference to the rest of the list, the rest is gone.",
      },
    },
    {
      title: { id: "Sisipkan dan hapus", en: "Insert and delete" },
      body: {
        id: "Untuk menyisipkan `node` setelah `prev`, lakukan dua langkah. Pertama, `node.next = prev.next` supaya node baru memegang sisa list. Kedua, `prev.next = node`. Jika urutannya dibalik, `node` menunjuk dirinya sendiri.\n\nUntuk menghapus node setelah `prev`, tulis `prev.next = prev.next.next`. Node itu dilompati dan tidak lagi bisa dicapai dari `head`.\n\nHead tidak punya node sebelumnya. Untuk menghapusnya, tulis `head = head.next`. Di program ini, baris 2 dan 3 menyisipkan 2, baris 8 menghapus 1, lalu loop mencetak `2` dan `3`.",
        en: "To insert `node` after `prev`, take two steps. First, `node.next = prev.next`, so the new node holds the rest of the list. Second, `prev.next = node`. In the reverse order, `node` ends up pointing to itself.\n\nTo delete the node after `prev`, write `prev.next = prev.next.next`. That node is skipped and can no longer be reached from `head`.\n\nThe head has no node before it. To delete it, write `head = head.next`. In this program, lines 2 and 3 insert 2, line 8 deletes 1, and the loop then prints `2` and `3`.",
      },
      code: `let head = { value: 1, next: { value: 3, next: null } };
const node = { value: 2, next: head.next };
head.next = node;
function show(): void {
  for (let n = head; n !== null; n = n.next) console.log(n.value);
}
show();
head = head.next;
console.log("after delete");
show();`,
    },
    {
      title: { id: "Membalik list", en: "Reversing a list" },
      body: {
        id: "Membalik list memakai tiga variabel. `prev` adalah bagian yang sudah terbalik, `current` node yang sedang diproses, dan `next` menyimpan sisanya.\n\nDi setiap putaran: simpan `next`, arahkan `current.next` ke `prev`, majukan `prev`, lalu majukan `current`. Baris 5 harus berjalan sebelum baris 6, kalau tidak sisa list hilang.\n\nTrace: putaran pertama membuat `prev` berisi 1, putaran kedua berisi 2 lalu 1. Saat `current` menjadi `null`, `prev` adalah head baru. Baris 11 mencetak `2 1`.",
        en: "Reversing a list uses three variables. `prev` is the part already reversed, `current` is the node being processed, and `next` keeps the rest.\n\nOn every turn: save `next`, point `current.next` at `prev`, move `prev` forward, then move `current` forward. Line 5 must run before line 6, or the rest of the list is lost.\n\nTrace: after the first turn `prev` holds 1, after the second it holds 2 and then 1. When `current` becomes `null`, `prev` is the new head. Line 11 prints `2 1`.",
      },
      code: `let current = { value: 1, next: { value: 2, next: null } };
let prev = null;

while (current !== null) {
  const next = current.next;
  current.next = prev;
  prev = current;
  current = next;
}

console.log(prev.value, prev.next.value);`,
    },
    {
      title: { id: "Biaya dibanding array", en: "Cost compared with an array" },
      body: {
        id: "Jika kamu sudah memegang node yang tepat, menyisipkan atau menghapus setelahnya adalah O(1). Di depan array, `unshift` dan `shift` menggeser semua elemen, jadi O(n).\n\nTetapi mencari posisinya di linked list tetap O(n), sedangkan array membaca indeks dalam O(1). Setiap node juga menyimpan referensi tambahan. Jadi pilih sesuai operasi yang paling sering.",
        en: "If you already hold the right node, inserting or deleting after it is O(1). At the front of an array, `unshift` and `shift` move every element, so they are O(n).\n\nBut finding the position in a linked list is still O(n), while an array reads an index in O(1). Every node also stores an extra reference. So choose by the operation you do most.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Sisipkan: sambung node baru dulu, baru ubah `prev.next`. Hapus: lompati node. Balik: simpan, arahkan, majukan.\n\nUji selalu kasus list kosong, satu node, dan perubahan pada head.\n\nSaat melakukan trace, jangan hanya mengingat nilai. Gambar setiap node sebagai kotak dan setiap `next` sebagai panah. Setelah satu baris berjalan, hapus panah lama dan gambar panah baru. Lalu ikuti panah dari `head` untuk melihat isi list sekarang. Node yang tidak bisa dicapai dari `head` sudah bukan bagian dari list, walaupun variabel lain masih memegangnya.",
        en: "Insert: link the new node first, then change `prev.next`. Delete: skip the node. Reverse: save, redirect, advance.\n\nAlways test the empty list, a single node and a change at the head.\n\nWhen you trace, do not only remember values. Draw every node as a box and every `next` as an arrow. After a line runs, erase the old arrow and draw the new one. Then follow the arrows from `head` to see what the list holds now. A node that cannot be reached from `head` is no longer part of the list, even if another variable still holds it.",
      },
    },
  ],
};

import type { Lesson } from "../types";

export const linkedList1: Lesson = {
  level: "linked-list-1",
  sections: [
    {
      title: { id: "Rantai petunjuk", en: "A chain of clues" },
      body: {
        id: "Bayangkan berburu harta. Setiap petunjuk berisi satu hadiah kecil dan alamat petunjuk berikutnya. Kamu hanya tahu alamat petunjuk pertama.\n\nLinked list bekerja begitu. Setiap node menyimpan `value` dan `next`, yaitu referensi ke node berikutnya. Node pertama disebut `head`. Node terakhir punya `next` bernilai `null`, artinya tidak ada lanjutan.\n\nDi sini node dibuat dengan object. Tulisan `{ value: 3, next: null }` membuat object dengan dua properti, dan `head.next.value` membacanya berantai dengan titik.",
        en: "Think of a treasure hunt. Every clue holds a small prize and the address of the next clue. You only know the address of the first one.\n\nA linked list works like that. Every node stores a `value` and `next`, a reference to the following node. The first node is called `head`. The last node has `next` set to `null`, which means nothing follows.\n\nHere nodes are plain objects. Writing `{ value: 3, next: null }` creates an object with two properties, and `head.next.value` reads them in a chain with dots.",
      },
      code: `const third = { value: 3, next: null };
const second = { value: 2, next: third };
const head = { value: 1, next: second };
console.log(head.value);
console.log(head.next.value);
console.log(head.next.next.next);`,
    },
    {
      title: { id: "Menelusuri list", en: "Walking the list" },
      body: {
        id: "Untuk mengunjungi semua node, pakai variabel yang bergerak. Mulai dari `head`, baca nilainya, lalu pindah dengan `current = current.next`. Berhenti saat `current` bernilai `null`.\n\nTrace program di bawah. Baris 3 membuat `current` menunjuk `head`. Baris 5 mencetak 5, lalu baris 6 pindah ke node kedua. Baris 5 mencetak 7, lalu baris 6 membuat `current` menjadi `null`. Kondisi baris 4 salah, dan baris 8 mencetak `5`, karena `head` tidak pernah dipindahkan.",
        en: "To visit every node, use a moving variable. Start at `head`, read the value, then move with `current = current.next`. Stop when `current` is `null`.\n\nTrace the program below. Line 3 points `current` at `head`. Line 5 prints 5, and line 6 moves to the second node. Line 5 prints 7, and line 6 makes `current` equal `null`. The condition on line 4 is false, and line 8 prints `5`, because `head` was never moved.",
      },
      code: `const second = { value: 7, next: null };
const head = { value: 5, next: second };
let current = head;
while (current !== null) {
  console.log(current.value);
  current = current.next;
}
console.log(head.value);`,
    },
    {
      title: { id: "Tidak ada indeks", en: "No index" },
      body: {
        id: "Array bisa langsung memberi `xs[2]`. Linked list tidak bisa, karena node tidak disimpan berdasarkan nomor urut. Untuk mencapai node ketiga, kamu harus melewati yang pertama dan kedua.\n\nAkibatnya, mengambil elemen ke-k butuh k langkah. Pada kasus terburuk, kamu berjalan melewati seluruh list, jadi biayanya O(n).",
        en: "An array can give you `xs[2]` right away. A linked list cannot, because nodes are not stored by position number. To reach the third node, you have to pass the first and the second.\n\nSo getting the element at position k takes k steps. In the worst case you walk the whole list, so the cost is O(n).",
      },
    },
    {
      title: { id: "Referensi dan kehilangan head", en: "References and losing the head" },
      body: {
        id: "Variabel tidak menyalin node. Ia hanya menunjuk. Jika `a` dan `b` menunjuk node yang sama, perubahan lewat `b.value` terlihat juga dari `a.value`.\n\nSebaliknya, `b = b.next` hanya memindahkan `b`. List tidak berubah. Yang mengubah list adalah menulis ke properti, misalnya `b.next = null`.\n\nHati-hati memindahkan `head` sendiri. Kalau tidak ada variabel lain yang menyimpan node pertama, node di depan tidak bisa dicapai lagi. Karena itu kita menelusuri dengan `current`.",
        en: "A variable does not copy a node. It only refers to it. If `a` and `b` refer to the same node, a change through `b.value` also shows up in `a.value`.\n\nOn the other hand, `b = b.next` only moves `b`. The list stays the same. What changes the list is writing to a property, such as `b.next = null`.\n\nBe careful about moving `head` itself. If no other variable keeps the first node, the front nodes can no longer be reached. That is why we walk with `current`.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Saat membaca kode linked list, gambar kotak dan panah. Beri label variabel pada kotak yang ditunjuknya. Pindahkan label saat variabel diisi ulang, dan ubah panah hanya saat `next` ditulis.\n\nPeriksa `null` sebelum membaca `value` atau `next`, termasuk saat list kosong.\n\nContoh cepat: `head` menunjuk 5 yang menunjuk 7. Setelah `current = head.next`, `current.value` adalah 7, sedangkan `head.value` tetap 5.",
        en: "When you read linked list code, draw boxes and arrows. Label each box with the variables that refer to it. Move a label when a variable is assigned, and change an arrow only when `next` is written.\n\nCheck for `null` before you read `value` or `next`, including when the list is empty.\n\nA quick example: `head` refers to 5, which points to 7. After `current = head.next`, `current.value` is 7, while `head.value` is still 5.",
      },
    },
  ],
};

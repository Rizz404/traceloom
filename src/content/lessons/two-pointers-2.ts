import type { Lesson } from "../types";

export const twoPointers2: Lesson = {
  level: "two-pointers-2",
  sections: [
    {
      title: { id: "Pembaca dan penulis", en: "A reader and a writer" },
      body: {
        id: "Bayangkan dua orang merapikan rak buku. Orang pertama memeriksa setiap buku dari kiri ke kanan. Orang kedua berdiri di slot kosong berikutnya dan hanya menerima buku yang mau disimpan.\n\nKeduanya berjalan ke arah yang sama. Di kode, mereka menjadi dua index. `read` memeriksa setiap elemen. `write` menunjuk tempat untuk elemen berikutnya yang disimpan.\n\nDengan cara ini kamu bisa menyaring array di tempat, tanpa membuat array baru.",
        en: "Picture two people tidying a bookshelf. The first checks every book from left to right. The second stands at the next free slot and only takes books that are worth keeping.\n\nBoth walk in the same direction. In code, they become two indexes. `read` checks every element. `write` points at the place for the next element you keep.\n\nThis way you can filter an array in place, without building a new one.",
      },
    },
    {
      title: { id: "Contoh trace: menyaring di tempat", en: "Worked trace: filtering in place" },
      body: {
        id: "Program ini menyimpan angka genap. Pada `read = 0`, 3 ganjil, jadi `write` tetap 0. Pada `read = 1`, 4 genap, ditulis ke index 0, dan `write` menjadi 1.\n\nPada `read = 2`, 5 ganjil. Pada `read = 3`, 6 genap dan ditulis ke index 1, sehingga `write` menjadi 2.\n\nBaris 9 mencetak `4,6,5,6`. Dua elemen pertama adalah hasilnya. Sisanya nilai lama. Baris 10 membuang sisa itu, lalu baris 11 mencetak `4,6`.",
        en: "This program keeps the even numbers. At `read = 0`, 3 is odd, so `write` stays 0. At `read = 1`, 4 is even, is written to index 0, and `write` becomes 1.\n\nAt `read = 2`, 5 is odd. At `read = 3`, 6 is even and is written to index 1, so `write` becomes 2.\n\nLine 9 prints `4,6,5,6`. The first two elements are the result. The rest are old values. Line 10 removes the rest, then line 11 prints `4,6`.",
      },
      code: `const a = [3, 4, 5, 6];
let write = 0;
for (let read = 0; read < a.length; read++) {
  if (a[read] % 2 === 0) {
    a[write] = a[read];
    write++;
  }
}
console.log(a.join(","));
while (a.length > write) a.pop();
console.log(a.join(","));`,
    },
    {
      title: { id: "Duplikat di array terurut", en: "Duplicates in a sorted array" },
      body: {
        id: "Di array terurut, nilai yang sama selalu bersebelahan. Jadi kita cukup membandingkan elemen yang dibaca dengan nilai unik terakhir.\n\nPointer `slow` menunjuk nilai unik terakhir, dan `fast` mencari nilai yang berbeda. Kalau ketemu, `slow` maju satu lalu nilai itu ditulis di sana. Hasil program ini `3`.",
        en: "In a sorted array, equal values are always next to each other. So we only compare the element being read with the last unique value.\n\nThe pointer `slow` points at the last unique value, and `fast` looks for a different one. When it finds one, `slow` moves one step and the value is written there. This program prints `3`.",
      },
      code: `const a = [2, 2, 5, 9, 9];
let slow = 0;
for (let fast = 1; fast < a.length; fast++) {
  if (a[fast] !== a[slow]) {
    slow++;
    a[slow] = a[fast];
  }
}
console.log(slow + 1);`,
    },
    {
      title: { id: "Kenapa aman dan cepat", en: "Why it is safe and fast" },
      body: {
        id: "`write` tidak pernah mendahului `read`, jadi elemen yang belum dibaca tidak tertimpa. Setiap elemen dibaca sekali, sehingga waktunya O(n) dan memori tambahannya O(1).\n\nBandingkan dengan memanggil `splice` untuk setiap elemen yang dibuang. Setiap `splice` menggeser sisa array, sehingga totalnya bisa O(n²).",
        en: "`write` never gets ahead of `read`, so an element that has not been read is never overwritten. Every element is read once, so the time is O(n) and the extra memory is O(1).\n\nCompare that with calling `splice` for every element you remove. Each `splice` shifts the rest of the array, so the total can be O(n²).",
      },
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Jangan lupa bahwa panjang array tidak berubah sendiri. Cek array kosong sebelum memakai pola `slow`, karena `slow + 1` akan memberi 1. Dan tentukan arti setiap pointer sebelum menulis loop.\n\nSaat menelusuri, buat tabel dengan kolom `read`, `write`, dan isi array. Tambah satu baris untuk setiap putaran, termasuk putaran yang tidak menyimpan apa pun. Di akhir, hanya bagian sebelum `write` yang merupakan hasil. Pada pola `slow`, bagian hasil berakhir di index `slow` itu sendiri, jadi panjangnya satu lebih besar.",
        en: "Do not forget that the length of the array does not change by itself. Check for an empty array before using the `slow` pattern, because `slow + 1` would give 1. And decide what each pointer means before you write the loop.\n\nWhen you trace, make a table with columns for `read`, `write` and the array. Add one row for every round, including rounds that keep nothing. At the end, only the part before `write` is the result. In the `slow` pattern, the result ends at index `slow` itself, so its length is one larger.",
      },
    },
  ],
};

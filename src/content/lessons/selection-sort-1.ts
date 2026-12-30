import type { Lesson } from "../types";

export const selectionSort1: Lesson = {
  level: "selection-sort-1",
  sections: [
    {
      title: { id: "Pilih yang terkecil", en: "Pick the smallest" },
      body: {
        id: "Bayangkan kamu menyusun kartu angka di meja. Kamu memindai semua kartu, mengambil yang paling kecil, lalu menaruhnya di posisi pertama. Setelah itu kamu mencari yang terkecil dari sisanya untuk posisi kedua, dan seterusnya.\n\nItulah selection sort. Array terbagi dua: bagian kiri sudah final, bagian kanan belum terurut. Setiap putaran menambah satu elemen ke bagian kiri.\n\nSetelah `n - 1` putaran, elemen terakhir otomatis berada di tempat yang benar.",
        en: "Picture number cards on a table. You scan all cards, take the smallest one and put it in the first position. Then you look for the smallest of the rest for the second position, and so on.\n\nThat is selection sort. The array has two parts: the left part is final, the right part is unsorted. Each round adds one element to the left part.\n\nAfter `n - 1` rounds, the last element is in the right place by itself.",
      },
    },
    {
      title: { id: "Mencari index terkecil", en: "Finding the smallest index" },
      body: {
        id: "Yang disimpan adalah index, bukan nilai, karena kita butuh posisinya untuk swap. Mulai dengan `min` sama dengan posisi awal, lalu periksa elemen lain satu per satu.\n\nDi sini `min` mulai dari 0. Pada `j = 1`, 2 lebih kecil dari 6, jadi `min` menjadi 1. Pada `j = 2`, 5 tidak lebih kecil dari 2. Output program adalah `1 2`.",
        en: "We store the index, not the value, because we need the position to swap. Start with `min` equal to the first position, then check the other elements one by one.\n\nHere `min` starts at 0. At `j = 1`, 2 is smaller than 6, so `min` becomes 1. At `j = 2`, 5 is not smaller than 2. The program prints `1 2`.",
      },
      code: `const a = [6, 2, 5];
let min = 0;
for (let j = 1; j < a.length; j++) {
  if (a[j] < a[min]) min = j;
}
console.log(min, a[min]);`,
    },
    {
      title: { id: "Contoh trace", en: "Worked trace" },
      body: {
        id: "Program di bawah mencetak array setelah setiap putaran.\n\nPutaran `i = 0`: nilai terkecil adalah 1 di index 2. Ditukar dengan 4, hasilnya `1,3,4,2`.\n\nPutaran `i = 1`: nilai terkecil dari sisa adalah 2 di index 3. Ditukar dengan 3, hasilnya `1,2,4,3`.\n\nPutaran `i = 2`: 3 lebih kecil dari 4, lalu keduanya ditukar menjadi `1,2,3,4`.",
        en: "The program below prints the array after every round.\n\nRound `i = 0`: the smallest value is 1 at index 2. Swapped with 4, it gives `1,3,4,2`.\n\nRound `i = 1`: the smallest of the rest is 2 at index 3. Swapped with 3, it gives `1,2,4,3`.\n\nRound `i = 2`: 3 is smaller than 4, and swapping them gives `1,2,3,4`.",
      },
      code: `const a = [4, 3, 1, 2];
for (let i = 0; i < a.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < a.length; j++) {
    if (a[j] < a[min]) min = j;
  }
  const temp = a[i];
  a[i] = a[min];
  a[min] = temp;
  console.log(a.join(","));
}`,
    },
    {
      title: { id: "Biaya dan stabilitas", en: "Cost and stability" },
      body: {
        id: "Jumlah perbandingannya selalu `n(n - 1) / 2`, apa pun susunan inputnya. Jadi waktunya O(n²), bahkan untuk array yang sudah terurut. Keunggulannya, swap paling banyak `n - 1` kali. Memori tambahannya O(1).\n\nSelection sort dengan swap tidak stable. Swap bisa melempar sebuah elemen melewati elemen lain yang nilainya sama, sehingga urutan asli keduanya terbalik.",
        en: "The number of comparisons is always `n(n - 1) / 2`, whatever the input order. So the time is O(n²), even for a sorted array. Its strength is that there are at most `n - 1` swaps. The extra memory is O(1).\n\nSelection sort with swaps is not stable. A swap can throw an element past another element with the same value, so their original order is reversed.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Cari minimum, tukar, geser batas. Kesalahan umum: menyimpan nilai terkecil tanpa index, memulai `min` selalu dari 0, atau menukar di dalam inner loop sebelum pencarian selesai.\n\nSaat menelusuri, gambar garis pemisah di antara bagian final dan bagian yang belum terurut. Untuk setiap putaran, catat tiga hal: posisi awal `i`, index `min` setelah inner loop selesai, dan isi array setelah swap. Kalau `min` sama dengan `i`, swap tetap dijalankan, tetapi isi array tidak berubah.",
        en: "Find the minimum, swap, move the border. Common mistakes: storing the smallest value without its index, always starting `min` at 0, or swapping inside the inner loop before the search is over.\n\nWhen you trace, draw a line between the final part and the unsorted part. For every round, note three things: the start position `i`, the index `min` after the inner loop ends, and the array after the swap. If `min` equals `i`, the swap still runs, but the array does not change.",
      },
    },
  ],
};

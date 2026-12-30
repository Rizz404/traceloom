import type { Lesson } from "../types";

export const array1: Lesson = {
  level: "array-1",
  sections: [
    {
      title: { id: "Array seperti deretan loker", en: "An array is like a row of lockers" },
      body: {
        id: "Bayangkan deretan loker bernomor. Setiap loker menyimpan satu barang, dan kamu bisa langsung membuka loker nomor tertentu tanpa membuka yang lain.\n\nArray bekerja seperti itu. Ia menyimpan banyak nilai secara berurutan, dan setiap posisi punya nomor yang disebut index. Index dimulai dari 0, bukan 1. Karena itu index terakhir selalu `length - 1`.\n\nDi program ini ada tiga elemen. Index yang tersedia hanya 0, 1, dan 2. Membaca index di luar itu tidak membuat error. Hasilnya `undefined`, sehingga kesalahan seperti ini mudah lolos tanpa kamu sadari.",
        en: "Picture a row of numbered lockers. Each locker holds one thing, and you can open a certain locker directly without opening the others.\n\nAn array works like that. It stores many values in order, and each position has a number called an index. Indexes start at 0, not 1. So the last index is always `length - 1`.\n\nThis program has three elements. The only indexes are 0, 1 and 2. Reading an index outside that range is not an error. It gives `undefined`, so a mistake like this can easily slip past you.",
      },
      code: `const colors = ["red", "green", "blue"];
console.log(colors[0]);
console.log(colors[colors.length - 1]);
console.log(colors[3]);`,
    },
    {
      title: { id: "Mengubah dan menelusuri", en: "Updating and traversing" },
      body: {
        id: "Untuk mengubah sebuah elemen, tulis index-nya di sisi kiri, misalnya `values[1] = 8`. Elemen lain tidak berubah. Array yang dideklarasikan dengan `const` tetap bisa diubah isinya.\n\nTraversal berarti mengunjungi elemen satu per satu. Untuk maju, mulai dari `i = 0` dan lanjutkan selama `i < values.length`. Untuk mundur, mulai dari `values.length - 1` dan lanjutkan selama `i >= 0`.\n\nDua batas yang sering salah: memakai `<=` saat maju membuat loop membaca satu posisi di luar array, dan memakai `>` saat mundur membuat index 0 terlewat.",
        en: "To change an element, put its index on the left side, for example `values[1] = 8`. The other elements do not change. You can still change the contents of an array declared with `const`.\n\nTraversal means visiting the elements one by one. To go forward, start at `i = 0` and continue while `i < values.length`. To go backward, start at `values.length - 1` and continue while `i >= 0`.\n\nTwo limits often go wrong: using `<=` going forward makes the loop read one position past the end, and using `>` going backward misses index 0.",
      },
    },
    {
      title: { id: "Contoh trace: continue dan break", en: "Worked trace: continue and break" },
      body: {
        id: "`continue` melompat langsung ke putaran berikutnya. `break` mengakhiri loop. Posisi log terhadap keduanya menentukan apakah log itu berjalan.\n\nPada `i = 0`, `n` bernilai 2. Baris 4 salah, baris 5 mencetak `start 2`, baris 6 salah, lalu baris 7 mencetak `end 2`.\n\nPada `i = 1`, `n` bernilai 5. Baris 4 benar, jadi baris 5 sampai 7 dilewati. Pada `i = 2`, `n` bernilai 9. Baris 5 mencetak `start 9` dulu, baru baris 6 menghentikan loop. Elemen terakhir tidak pernah dibaca, lalu baris 9 mencetak `done`.",
        en: "`continue` jumps straight to the next round. `break` ends the loop. Where a log sits compared to these two decides whether it runs.\n\nAt `i = 0`, `n` is 2. Line 4 is false, line 5 prints `start 2`, line 6 is false, then line 7 prints `end 2`.\n\nAt `i = 1`, `n` is 5. Line 4 is true, so lines 5 to 7 are skipped. At `i = 2`, `n` is 9. Line 5 prints `start 9` first, and only then line 6 stops the loop. The last element is never read, then line 9 prints `done`.",
      },
      code: `const values = [2, 5, 9, 4];
for (let i = 0; i < values.length; i++) {
  const n = values[i];
  if (n === 5) continue;
  console.log("start", n);
  if (n === 9) break;
  console.log("end", n);
}
console.log("done");`,
    },
    {
      title: { id: "Biaya akses dan pencarian", en: "Cost of access and search" },
      body: {
        id: "Membaca `values[i]` adalah O(1). Komputer menghitung posisi elemen dari index, jadi array berisi 10 atau satu juta elemen dibaca sama cepatnya.\n\nMencari sebuah nilai berbeda. Kalau kamu tidak tahu index-nya, kamu harus memeriksa elemen satu per satu. Jika nilainya ada di akhir atau tidak ada sama sekali, semua `n` elemen diperiksa. Jadi kasus terburuknya O(n).",
        en: "Reading `values[i]` is O(1). The computer computes the position of an element from its index, so an array with 10 or a million elements is read equally fast.\n\nSearching for a value is different. If you do not know the index, you have to check the elements one by one. If the value is at the end or not there at all, all `n` elements are checked. So the worst case is O(n).",
      },
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Kesalahan pertama: menganggap elemen pertama ada di index 1. Kedua: membaca `values[values.length]`, yang selalu berada di luar array. Ketiga: tertukar antara index `i` dan nilai `values[i]`.\n\nSaat menelusuri loop, buat tabel berisi `i`, `values[i]`, dan variabel yang berubah. Tandai setiap `continue` dan `break`, lalu cek log mana yang ada sebelum dan sesudahnya.",
        en: "First mistake: thinking the first element is at index 1. Second: reading `values[values.length]`, which is always outside the array. Third: mixing up the index `i` and the value `values[i]`.\n\nWhen you trace a loop, make a table with `i`, `values[i]` and the variables that change. Mark every `continue` and `break`, then check which logs come before and after them.",
      },
    },
  ],
};

import type { Lesson } from "../types";

export const bigO2: Lesson = {
  level: "big-o-2",
  sections: [
    {
      title: { id: "Berurutan ditambah, bersarang dikali", en: "Sequence adds, nesting multiplies" },
      body: {
        id: "Bayangkan beres-beres rumah. Menyapu lalu mengepel berarti waktunya dijumlahkan. Tetapi mengelap setiap jendela di setiap lantai berarti jumlah lantai dikali jumlah jendela per lantai.\n\nKode sama. Bagian yang berjalan satu setelah yang lain dijumlahkan. Loop di dalam loop dikalikan. Setelah itu baru sederhanakan.\n\nDi program ini loop di baris 3 berjalan 3 kali. Loop bersarang di baris 4 sampai 6 menambah 3 x 3 = 9. Hasil akhirnya 12. Secara umum `n + n²`, yaitu `O(n²)`.",
        en: "Picture cleaning the house. Sweeping and then mopping means the times add up. But wiping every window on every floor means floors times windows per floor.\n\nCode is the same. Parts that run one after another are added. A loop inside a loop is multiplied. Simplify only after that.\n\nIn this program the loop on line 3 runs 3 times. The nested loops on lines 4 to 6 add 3 x 3 = 9. The final result is 12. In general it is `n + n²`, which is `O(n²)`.",
      },
      code: `const n = 3;
let steps = 0;
for (let i = 0; i < n; i++) steps++;
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) steps++;
}
console.log(steps);`,
    },
    {
      title: { id: "Dua ukuran input", en: "Two input sizes" },
      body: {
        id: "Kalau fungsi menerima dua array yang panjangnya bebas, beri dua nama: `n` dan `m`. Melewati keduanya secara berurutan adalah `O(n + m)`. Memasangkan setiap elemen keduanya adalah `O(n · m)`.\n\nJangan menyingkatnya menjadi `O(n²)`. Kalau `n` = 1000000 dan `m` = 2, `n · m` hanya 2000000, jauh dari `n²`.\n\nUntuk `O(n + m)`, jangan buang `m`, karena kamu tidak tahu mana yang lebih besar.",
        en: "When a function takes two arrays with unrelated lengths, give them two names: `n` and `m`. Walking through both one after the other is `O(n + m)`. Pairing every element of one with every element of the other is `O(n · m)`.\n\nDo not shorten it to `O(n²)`. If `n` = 1000000 and `m` = 2, then `n · m` is only 2000000, far from `n²`.\n\nIn `O(n + m)`, do not drop `m`, because you do not know which one is larger.",
      },
    },
    {
      title: { id: "Biaya yang tersembunyi", en: "Hidden costs" },
      body: {
        id: "Satu baris pendek bisa berisi loop. `includes` dan `indexOf` memeriksa elemen satu per satu, jadi worst case-nya `O(n)`. `slice` menyalin elemen, jadi biayanya sebanding dengan banyaknya yang disalin.\n\nKalau baris seperti itu ada di dalam loop, biayanya dikalikan. Loop `n` kali yang memanggil `includes` pada array berisi `n` elemen menjadi `O(n²)`.\n\nProgram ini mencari angka yang ada di kedua array. Baris 5 memanggil `includes` untuk setiap elemen `a`. Outputnya 2, tetapi pekerjaannya bisa sampai `n · m`.",
        en: "One short line can hold a loop. `includes` and `indexOf` check elements one by one, so their worst case is `O(n)`. `slice` copies elements, so its cost matches how many it copies.\n\nWhen such a line is inside a loop, the costs multiply. A loop of `n` turns that calls `includes` on an array of `n` elements becomes `O(n²)`.\n\nThis program looks for numbers that are in both arrays. Line 5 calls `includes` for every element of `a`. The output is 2, but the work can reach `n · m`.",
      },
      code: `const a = [1, 2, 3];
const b = [3, 4, 1, 9];
let shared = 0;
for (const x of a) {
  if (b.includes(x)) shared++;
}
console.log(shared);`,
    },
    {
      title: { id: "Big O lebih rendah tidak selalu lebih cepat", en: "A lower Big O is not always faster" },
      body: {
        id: "Misalkan cara A butuh `2n + 100` langkah dan cara B butuh `n²` langkah. Untuk `n` = 5, A butuh 110 dan B hanya 25. Untuk `n` = 20, A butuh 140 dan B butuh 400.\n\nBig O memberi tahu siapa yang menang saat `n` membesar. Untuk input kecil, konstanta bisa membalik urutannya. Kalau ukurannya pasti kecil, kode yang lebih sederhana sering jadi pilihan yang wajar.",
        en: "Say way A needs `2n + 100` steps and way B needs `n²` steps. For `n` = 5, A needs 110 and B only 25. For `n` = 20, A needs 140 and B needs 400.\n\nBig O tells you who wins as `n` gets bigger. On small inputs, constants can flip the order. When the size is surely small, the simpler code is often a fair choice.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Tandai setiap loop, termasuk yang tersembunyi di method. Tanyakan ukuran mana yang dilewati masing-masing. Jumlahkan bagian berurutan, kalikan bagian bersarang, lalu buang konstanta dan suku yang lebih lambat dari variabel yang sama.\n\nKesalahan umum: menghitung loop yang terlihat saja, dan memakai satu huruf untuk dua ukuran yang berbeda.",
        en: "Mark every loop, including the ones hidden in methods. Ask which size each one walks through. Add parts in sequence, multiply nested parts, then drop constants and slower terms of the same variable.\n\nCommon mistakes: counting only the visible loops, and using one letter for two different sizes.",
      },
    },
  ],
};

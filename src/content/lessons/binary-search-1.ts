import type { Lesson } from "../types";

export const binarySearch1: Lesson = {
  level: "binary-search-1",
  sections: [
    {
      title: { id: "Membuang separuh", en: "Throwing away half" },
      body: {
        id: `Bayangkan kamu menebak angka 1 sampai 100, dan setiap tebakan dijawab "terlalu kecil" atau "terlalu besar". Tebakan terbaik adalah di tengah, karena apa pun jawabannya, separuh kemungkinan hilang.

Binary search memakai ide itu pada array yang sudah urut. Lihat elemen tengah. Kalau cocok, selesai. Kalau terlalu kecil, semua di kirinya juga terlalu kecil, jadi buang. Kalau terlalu besar, buang sisi kanan.

Syaratnya satu: datanya harus urut. Pada array acak, kamu tidak bisa menyimpulkan apa pun dari elemen tengah, dan hasilnya bisa salah.`,
        en: `Imagine you guess a number from 1 to 100, and every guess is answered with "too small" or "too large". The best guess is in the middle, because whatever the answer is, half of the options disappear.

Binary search uses that idea on a sorted array. Look at the middle element. If it matches, you are done. If it is too small, everything on its left is too small too, so drop it. If it is too large, drop the right side.

There is one condition: the data must be sorted. On a random array you cannot conclude anything from the middle element, and the result can be wrong.`,
      },
    },
    {
      title: { id: "lo, hi, dan mid", en: "lo, hi and mid" },
      body: {
        id: `\`lo\` dan \`hi\` menandai rentang yang masih mungkin berisi target, keduanya termasuk. \`mid\` adalah tengahnya, dibulatkan ke bawah dengan \`Math.floor\`.

Loop berjalan selama \`lo <= hi\`. Saat keduanya sama, masih ada satu elemen yang harus diperiksa. Setelah \`mid\` ditolak, \`lo\` menjadi \`mid + 1\` atau \`hi\` menjadi \`mid - 1\`. Kalau \`lo\` melewati \`hi\`, rentangnya kosong dan target tidak ada.`,
        en: `\`lo\` and \`hi\` mark the range that may still hold the target, both included. \`mid\` is its middle, rounded down with \`Math.floor\`.

The loop runs while \`lo <= hi\`. When the two are equal there is still one element to check. After \`mid\` is rejected, \`lo\` becomes \`mid + 1\` or \`hi\` becomes \`mid - 1\`. If \`lo\` passes \`hi\`, the range is empty and the target is missing.`,
      },
    },
    {
      title: { id: "Contoh langkah demi langkah", en: "A step by step example" },
      body: {
        id: `Kita mencari 23 di array berisi tujuh angka. Awalnya \`lo\` = 0 dan \`hi\` = 6, jadi \`mid\` = 3. Nilai di sana 16, terlalu kecil, sehingga \`lo\` menjadi 4.

Sekarang \`mid\` = 5 dengan nilai 38, terlalu besar, sehingga \`hi\` menjadi 4. Lalu \`lo\` dan \`hi\` sama-sama 4, \`mid\` = 4, dan nilainya 23. Program mencetak 4 setelah tiga pemeriksaan. Linear search butuh lima.`,
        en: `We look for 23 in an array of seven numbers. At first \`lo\` = 0 and \`hi\` = 6, so \`mid\` = 3. The value there is 16, too small, so \`lo\` becomes 4.

Now \`mid\` = 5 with value 38, too large, so \`hi\` becomes 4. Then \`lo\` and \`hi\` are both 4, \`mid\` = 4, and its value is 23. The program prints 4 after three checks. Linear search needs five.`,
      },
      code: `function search(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] === target) return mid;
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
console.log(search([2, 5, 8, 16, 23, 38, 56], 23));`,
    },
    {
      title: { id: "Kenapa cepat", en: "Why it is fast" },
      body: {
        id: `Setiap putaran menyisakan paling banyak separuh rentang. Untuk 1000 elemen, paling banyak 10 pemeriksaan. Untuk sekitar satu juta elemen, paling banyak 20.

Jadi waktunya O(log n) pada worst case, dan O(1) kalau elemen tengah pertama langsung cocok. Versi dengan loop hanya memakai beberapa variabel, jadi memorinya O(1).

Kalau data belum urut, mengurutkannya dulu juga butuh biaya. Untuk satu pencarian saja, linear search lebih murah.`,
        en: `Every turn keeps at most half of the range. For 1000 elements there are at most 10 checks. For about a million elements there are at most 20.

So the time is O(log n) in the worst case, and O(1) when the first middle element already matches. The loop version uses only a few variables, so its memory is O(1).

If the data is not sorted yet, sorting it first also has a cost. For a single search, linear search is cheaper.`,
      },
    },
    {
      title: { id: "Kesalahan umum", en: "Common mistakes" },
      body: {
        id: `Memakai \`lo < hi\` pada versi ini, sehingga elemen terakhir tidak diperiksa. Menulis \`lo = mid\`, sehingga loop bisa macet. Lupa membulatkan \`mid\`. Terbalik antara menggeser \`lo\` dan \`hi\`. Uji dengan array kosong, satu elemen, target di ujung, dan target yang tidak ada.`,
        en: `Using \`lo < hi\` in this version, so the last element is not checked. Writing \`lo = mid\`, so the loop can get stuck. Forgetting to round \`mid\`. Mixing up which of \`lo\` and \`hi\` moves. Test with an empty array, one element, a target at an end and a missing target.`,
      },
    },
  ],
};

import type { Lesson } from "../types";

export const slidingWindow2: Lesson = {
  level: "sliding-window-2",
  sections: [
    {
      title: { id: "Ukuran yang berubah", en: "A size that changes" },
      body: {
        id: "Bayangkan kamu mengisi tas sambil berjalan di depan rak. Barang baru terus masuk. Kalau tas terlalu berat, kamu mengeluarkan barang yang paling lama sampai beratnya pas lagi.\n\nVariable window bekerja seperti itu. Ada dua batas: `left` dan `right`. `right` selalu maju satu per satu. `left` maju hanya kalau dibutuhkan. Ukuran window adalah `right - left + 1`.\n\nPakai cara ini untuk mencari subarray terpanjang atau terpendek yang memenuhi sebuah aturan.",
        en: "Imagine filling a bag while walking along a shelf. New items keep going in. When the bag gets too heavy, you take out the oldest items until the weight is fine again.\n\nA variable window works like that. It has two edges: `left` and `right`. `right` always moves one step at a time. `left` moves only when needed. The window size is `right - left + 1`.\n\nUse it to find the longest or shortest subarray that satisfies a rule.",
      },
    },
    {
      title: { id: "Terpanjang dan terpendek", en: "Longest and shortest" },
      body: {
        id: "Untuk mencari yang terpanjang, masukkan elemen kanan, lalu selama window melanggar aturan, buang dari kiri. Setelah window sah, catat panjangnya.\n\nUntuk mencari yang terpendek, masukkan elemen kanan, lalu selama window sudah memenuhi aturan, catat panjangnya dan buang dari kiri. Kita mencoba memperkecil window sampai tidak memenuhi lagi.\n\nPerhatikan posisi pencatatan. Pada yang terpanjang di luar `while`. Pada yang terpendek di dalam `while`.",
        en: "For the longest, add the right element, then while the window breaks the rule, drop from the left. Once the window is valid, record its length.\n\nFor the shortest, add the right element, then while the window already satisfies the rule, record its length and drop from the left. We try to shrink it until it no longer qualifies.\n\nNotice where the length is recorded. For the longest it is outside the `while`. For the shortest it is inside.",
      },
    },
    {
      title: { id: "Telusuri satu program", en: "Trace one program" },
      body: {
        id: "Program ini mencari window terpanjang dengan jumlah paling banyak 6. Tiga putaran pertama memasukkan 2, 1, dan 3, sehingga `sum` = 6 dan panjangnya 3.\n\nPada putaran keempat masuk 4 dan `sum` = 10. Baris 7 dan 8 membuang 2, lalu 1, lalu 3, sampai `sum` = 4. Sekarang `left` = 3 dan panjangnya 1.\n\nPada putaran terakhir masuk 1, `sum` = 5, panjangnya 2. Jawaban terbaik tetap 3.",
        en: "This program finds the longest window with a sum of at most 6. The first three turns add 2, 1 and 3, so `sum` = 6 and the length is 3.\n\nIn the fourth turn 4 comes in and `sum` = 10. Lines 7 and 8 drop 2, then 1, then 3, until `sum` = 4. Now `left` = 3 and the length is 1.\n\nIn the last turn 1 comes in, `sum` = 5 and the length is 2. The best answer stays 3.",
      },
      code: `const nums = [2, 1, 3, 4, 1];
let left = 0;
let sum = 0;
let best = 0;
for (let right = 0; right < nums.length; right++) {
  sum += nums[right];
  while (sum > 6) {
    sum -= nums[left++];
  }
  best = Math.max(best, right - left + 1);
}
console.log(best);`,
    },
    {
      title: { id: "Mengapa O(n), dan kapan gagal", en: "Why O(n), and when it fails" },
      body: {
        id: "Ada `while` di dalam `for`, tetapi `left` hanya bisa naik, paling banyak `n` kali sepanjang program. Jadi total kerjanya O(n). Aturan yang memakai `Set` atau `Map` juga bisa O(n) rata-rata.\n\nMetode ini butuh satu sifat: membuang elemen harus selalu membantu. Untuk jumlah, itu berlaku kalau semua angka positif. Kalau ada angka negatif, membuang elemen bisa menaikkan jumlah, sehingga window bisa melewatkan jawaban. Di kasus itu, pakai prefix sum, topik berikutnya.",
        en: "There is a `while` inside a `for`, but `left` can only go up, at most `n` times over the whole run. So the total work is O(n). Rules that use a `Set` or a `Map` can also be O(n) on average.\n\nThe method needs one property: dropping elements must always help. For sums this holds when all numbers are positive. With negative numbers, dropping an element can raise the sum, so the window may miss the answer. In that case use prefix sums, the next topic.",
      },
    },
    {
      title: { id: "Daftar periksa", en: "Checklist" },
      body: {
        id: "Apa aturan window? Apa yang ditambah saat `right` masuk, dan apa yang dibatalkan saat `left` keluar? Di mana panjang dicatat? Apa jawabannya kalau tidak ada window yang memenuhi? Coba juga jawabanmu pada array kosong dan array berisi satu elemen.",
        en: "What is the window rule? What is added when `right` enters, and what is undone when `left` leaves? Where is the length recorded? What is the answer when no window qualifies? Also try your answer on an empty array and an array with one element.",
      },
    },
  ],
};

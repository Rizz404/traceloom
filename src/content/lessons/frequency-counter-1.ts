import type { Lesson } from "../types";

export const frequencyCounter1: Lesson = {
  level: "frequency-counter-1",
  sections: [
    {
      title: { id: "Menghitung dengan turus", en: "Counting with tally marks" },
      body: {
        id: `Saat menghitung suara ketua kelas, kamu tidak membaca ulang semua kertas untuk tiap calon. Kamu membaca setiap kertas sekali, lalu menambah satu turus di samping nama yang tertulis.

Frequency counter bekerja sama persis. Kamu memakai \`Map\`: kuncinya nilai yang dihitung, isinya banyak kemunculan. Setiap elemen dibaca sekali.

Baris pentingnya adalah \`counts.set(ch, (counts.get(ch) ?? 0) + 1)\`. Jika \`ch\` belum ada, \`get\` memberi \`undefined\`, lalu \`??\` menggantinya dengan 0.

Pada program di bawah, huruf a, p, p, l, dan e dibaca berurutan. Huruf p muncul dua kali, sehingga baris 5 mencetak 2. Baris 6 mencetak 4 karena hanya ada empat huruf yang berbeda, walaupun kata itu punya lima huruf.`,
        en: `When you count votes for a class president, you do not reread every paper for each candidate. You read each paper once and add one tally mark next to the name on it.

A frequency counter works the same way. You use a \`Map\`: the key is the value being counted and the entry is how often it appears. Every element is read once.

The key line is \`counts.set(ch, (counts.get(ch) ?? 0) + 1)\`. If \`ch\` is not there yet, \`get\` gives \`undefined\`, and \`??\` replaces it with 0.

In the program below, the letters a, p, p, l and e are read in order. The letter p appears twice, so line 5 prints 2. Line 6 prints 4 because there are only four distinct letters, although the word has five.`,
      },
      code: `const counts = new Map<string, number>();
for (const ch of "apple") {
  counts.set(ch, (counts.get(ch) ?? 0) + 1);
}
console.log(counts.get("p"));
console.log(counts.size);`,
    },
    {
      title: { id: "Membandingkan dua frekuensi", en: "Comparing two frequencies" },
      body: {
        id: `Untuk memastikan dua kata memakai huruf yang sama sama banyak, hitung kata pertama, lalu kurangi hitungannya saat membaca kata kedua. Ibarat meminjam huruf dari stok.

Kalau stok sebuah huruf sudah 0 tetapi masih diminta, kedua kata tidak cocok. Kalau panjang keduanya sama dan stok tidak pernah kurang, semua hitungan pasti habis pas.

Jejaki programnya untuk \`tab\` dan \`bat\`. Stok awal t, a, b masing-masing 1. Baris 6 sampai 8 mengambil b, a, lalu t. Tidak ada yang kurang, jadi baris 10 mencetak \`true\`.`,
        en: `To check that two words use the same letters the same number of times, count the first word, then lower the counts while reading the second. It is like borrowing letters from a stock.

If a letter's stock is 0 and it is still requested, the words do not match. If both have the same length and the stock never runs short, every count ends exactly at zero.

Trace the program for \`tab\` and \`bat\`. The stock starts with t, a and b at 1 each. Lines 6 to 8 take b, then a, then t. Nothing runs short, so line 10 prints \`true\`.`,
      },
      code: `const stock = new Map<string, number>();
for (const ch of "tab") stock.set(ch, (stock.get(ch) ?? 0) + 1);
let ok = true;
for (const ch of "bat") {
  const left = stock.get(ch) ?? 0;
  if (left === 0) ok = false;
  else stock.set(ch, left - 1);
}

console.log(ok);`,
    },
    {
      title: { id: "Kesalahan umum", en: "Common mistakes" },
      body: {
        id: `Memakai \`Set\` saja tidak cukup. Set tahu huruf apa yang ada, tetapi tidak tahu jumlahnya. \`aab\` dan \`abb\` punya Set yang sama.

Lupa \`?? 0\` membuat \`undefined + 1\` menjadi \`NaN\`. Lupa memeriksa panjang membuat \`ab\` dianggap cocok dengan \`a\`.

Menghitung dengan dua loop bersarang juga benar, tetapi untuk n elemen bisa butuh sekitar n² perbandingan. Dengan \`Map\`, satu putaran cukup, rata-rata O(n). Harganya adalah memori tambahan untuk menyimpan hitungan.`,
        en: `A \`Set\` alone is not enough. A Set knows which letters exist but not how many. \`aab\` and \`abb\` have the same Set.

Forgetting \`?? 0\` turns \`undefined + 1\` into \`NaN\`. Forgetting the length check lets \`ab\` match \`a\`.

Counting with two nested loops is also correct, but for n elements it can take about n² comparisons. With a \`Map\`, one pass is enough, O(n) on average. The price is extra memory for the counts.`,
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: `Tanyakan dulu: apakah jumlah kemunculan penting? Jika ya, pakai \`Map\`, bukan \`Set\`.

Bangun hitungan dalam satu putaran. Pakai hitungan itu di putaran berikutnya untuk mencari, mengurangi, atau membandingkan.

Saat menjejaki, tulis tabel kecil berisi setiap kunci dan hitungannya, lalu perbarui satu baris per elemen.`,
        en: `Ask first: does the number of appearances matter? If so, use a \`Map\`, not a \`Set\`.

Build the counts in one pass. Use them in the next pass to search, subtract or compare.

When you trace, draw a small table with each key and its count, and update one row per element.`,
      },
    },
  ],
};

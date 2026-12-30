import type { Lesson } from "../types";

export const dynamicProgramming1: Lesson = {
  level: "dynamic-programming-1",
  sections: [
    {
      title: { id: "Menyusun dari bawah", en: "Building from the bottom" },
      body: {
        id: `Bayangkan menyusun batu bata. Bata di lapisan atas hanya bisa dipasang setelah lapisan di bawahnya ada. Kamu tidak perlu rekursi. Cukup pasang dari bawah ke atas.

Dynamic programming memecah soal menjadi soal kecil yang hasilnya dipakai berulang. Pada memoization kamu mulai dari atas dan mencatat. Di sini kamu mengisi tabel dari kasus terkecil, sehingga setiap nilai yang dibutuhkan sudah tersedia.

Tanda soal yang cocok ada dua. Jawaban besar bisa disusun dari jawaban yang lebih kecil, dan jawaban kecil yang sama dibutuhkan lebih dari sekali. Jika setiap bagian hanya dipakai sekali, seperti pada merge sort, tabel tidak menghemat apa-apa.

Untuk mulai, hitung beberapa kasus kecil dengan tangan. Pola hubungannya sering terlihat dari situ.`,
        en: `Picture laying bricks. A brick in an upper layer can be placed only after the layer under it exists. You need no recursion. Just build from the bottom up.

Dynamic programming splits a problem into smaller ones whose results are reused. With memoization you start at the top and take notes. Here you fill a table from the smallest case, so every value you need is already there.

Two signs show that a problem fits. A large answer can be built from smaller ones, and the same small answer is needed more than once. If every part is used only once, as in merge sort, a table saves nothing.

To start, work out a few small cases by hand. The relation between them often shows up there.`,
      },
    },
    {
      title: { id: "State, transition, dan kasus dasar", en: "State, transition and base case" },
      body: {
        id: `State adalah arti satu sel tabel, ditulis dengan kalimat. Contoh: \`dp[i]\` adalah banyaknya cara mencapai anak tangga i.

Transition adalah cara menghitung sel itu dari sel yang lebih kecil. Tanyakan: apa langkah terakhirnya? Jika bisa 1 atau 2 anak tangga, maka \`dp[i] = dp[i - 1] + dp[i - 2]\`.

Kasus dasar adalah sel yang tidak bisa dihitung dengan rumus itu. Di sini \`dp[0]\` dan \`dp[1]\` sama dengan 1. Jawaban akhir ada di \`dp[n]\`.

Urutan pengisian juga penting. Sel yang dibaca harus sudah terisi.`,
        en: `The state is the meaning of one table cell, written as a sentence. For example: \`dp[i]\` is the number of ways to reach step i.

The transition is how that cell is computed from smaller ones. Ask: what was the last move? If it can be 1 or 2 steps, then \`dp[i] = dp[i - 1] + dp[i - 2]\`.

A base case is a cell the formula cannot compute. Here \`dp[0]\` and \`dp[1]\` are 1. The final answer is in \`dp[n]\`.

The filling order matters too. A cell you read must already be filled.`,
      },
    },
    {
      title: { id: "Jejak tabel", en: "Tracing the table" },
      body: {
        id: `Program di bawah mencari deretan angka dengan jumlah terbesar yang bersambung. State-nya: \`dp[i]\` adalah jumlah terbaik yang berakhir di posisi i.

Baris 4 memilih: mulai baru di \`nums[i]\`, atau sambung dari sebelumnya. Untuk input ini tabelnya berisi 3, -1, 5, 4.

Perhatikan bahwa jawaban bukan sel terakhir. Baris 7 mengambil nilai terbesar dari seluruh tabel, yaitu 5. Letak jawaban ditentukan oleh arti state.`,
        en: `The program below finds the largest sum of a contiguous stretch of numbers. Its state: \`dp[i]\` is the best sum ending at position i.

Line 4 chooses: start fresh at \`nums[i]\`, or extend the previous one. For this input the table holds 3, -1, 5, 4.

Note that the answer is not the last cell. Line 7 takes the largest value in the whole table, which is 5. The meaning of the state decides where the answer is.`,
      },
      code: `const nums = [3, -4, 5, -1];
const dp = [nums[0]];
for (let i = 1; i < nums.length; i++) {
  dp.push(Math.max(nums[i], dp[i - 1] + nums[i]));
}
console.log(dp.join(" "));
console.log(Math.max(...dp));`,
    },
    {
      title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
      body: {
        id: `Kesalahan paling umum adalah state yang kabur. Jika kamu tidak bisa mengucapkan arti \`dp[i]\` dalam satu kalimat, rumusnya akan sulit benar. Kesalahan lain adalah kasus dasar yang terlewat dan batas loop yang meleset satu.

Biayanya sebanyak state dikali pekerjaan per state. Untuk contoh di atas itu O(n) waktu dan O(n) memori. Jika transition hanya melihat satu atau dua sel terakhir, tabel bisa diganti dengan beberapa variabel.`,
        en: `The most common mistake is a vague state. If you cannot say what \`dp[i]\` means in one sentence, the formula will be hard to get right. Other mistakes are a missing base case and a loop bound that is off by one.

The cost is the number of states times the work per state. For the example above that is O(n) time and O(n) memory. If the transition only looks at the last one or two cells, a few variables can replace the table.`,
      },
    },
  ],
};

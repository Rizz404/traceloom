import type { Lesson } from "../types";

export const dynamicProgramming3: Lesson = {
  level: "dynamic-programming-3",
  sections: [
    {
      title: { id: "Ambil atau lewati", en: "Take it or leave it" },
      body: {
        id: `Kamu mengemas tas dengan batas berat. Untuk setiap barang ada dua pilihan: bawa, lalu kapasitas berkurang, atau tinggalkan, lalu kapasitas tetap.

Mencoba semua kombinasi butuh sekitar 2^n langkah. Dynamic programming menyimpan hasil terbaik untuk setiap kapasitas, sehingga kombinasi yang berujung pada keadaan sama tidak dihitung ulang.

Pola ambil atau lewati muncul juga pada dua teks: pakai karakter ini, atau lewati.

Serakah sering menggoda di sini, misalnya selalu mengambil barang dengan nilai per berat tertinggi. Cara itu bisa menyisakan ruang kosong yang terbuang. Dynamic programming membandingkan kedua pilihan untuk setiap keadaan, sehingga tidak perlu menebak di awal.

Jawaban setiap keadaan adalah yang terbaik dari pilihan-pilihannya.`,
        en: `You pack a bag with a weight limit. Each item has two options: carry it, and the capacity shrinks, or leave it, and the capacity stays.

Trying every combination takes about 2^n steps. Dynamic programming stores the best result for each capacity, so combinations that lead to the same situation are not computed again.

The take-or-skip pattern also appears with two texts: use this character, or skip it.

Greedy is tempting here, for example always taking the item with the highest value per weight. That can leave wasted empty space. Dynamic programming compares both options for every situation, so there is no need to guess early.

The answer for each situation is the best of its options.`,
      },
    },
    {
      title: { id: "Knapsack dengan satu array", en: "Knapsack with one array" },
      body: {
        id: `State: \`best[cap]\` adalah nilai terbesar dengan kapasitas cap, memakai barang yang sudah diproses.

Transition untuk satu barang: bandingkan \`best[cap]\` (lewati) dengan \`best[cap - weight] + value\` (ambil).

Arah loop sangat penting. Jika setiap barang hanya boleh sekali, jalankan cap dari besar ke kecil, agar nilai yang dibaca belum memakai barang ini. Jika barang boleh berulang, jalankan dari kecil ke besar.

Program di bawah punya barang (berat 2, nilai 3) dan (berat 3, nilai 5). Setelah barang pertama, tabelnya 0 0 3 3 3 3. Barang kedua mengubahnya menjadi 0 0 3 5 5 8.`,
        en: `State: \`best[cap]\` is the largest value with capacity cap, using the items processed so far.

Transition for one item: compare \`best[cap]\` (skip) with \`best[cap - weight] + value\` (take).

The loop direction matters a lot. If each item may be used once, run cap from high to low, so the value you read does not use this item yet. If items may repeat, run from low to high.

The program below has items (weight 2, value 3) and (weight 3, value 5). After the first item the table is 0 0 3 3 3 3. The second turns it into 0 0 3 5 5 8.`,
      },
      code: `const items = [[2, 3], [3, 5]];
const best = [0, 0, 0, 0, 0, 0];
for (const [weight, value] of items) {
  for (let cap = 5; cap >= weight; cap--) {
    best[cap] = Math.max(best[cap], best[cap - weight] + value);
  }
  console.log(best.join(" "));
}`,
    },
    {
      title: { id: "Subsequence pada dua teks", en: "Subsequences of two texts" },
      body: {
        id: `Subsequence mengambil karakter sesuai urutan, boleh melompat. Substring harus bersambung.

Untuk common subsequence terpanjang, \`dp[i][j]\` melihat i karakter pertama teks A dan j karakter pertama teks B. Jika karakter terakhirnya sama, hasilnya \`dp[i - 1][j - 1] + 1\`. Jika berbeda, ambil yang lebih besar dari \`dp[i - 1][j]\` dan \`dp[i][j - 1]\`.

Baris 0 dan kolom 0 bernilai 0, karena teks kosong tidak punya kesamaan.`,
        en: `A subsequence takes characters in order and may skip. A substring must be contiguous.

For the longest common subsequence, \`dp[i][j]\` looks at the first i characters of text A and the first j of text B. If their last characters match, the result is \`dp[i - 1][j - 1] + 1\`. If not, take the larger of \`dp[i - 1][j]\` and \`dp[i][j - 1]\`.

Row 0 and column 0 are 0, because an empty text shares nothing.`,
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: `Tulis dulu pilihan di satu langkah, lalu state yang cukup untuk membedakan keadaan.

Cek apakah sesuatu boleh dipakai ulang, karena itu menentukan arah loop. Untuk mencari minimum, isi state yang mustahil dengan \`Infinity\`, bukan 0.

Biaya knapsack adalah jumlah barang kali kapasitas. Kapasitas yang sangat besar membuat tabelnya mahal walaupun barangnya sedikit.`,
        en: `First write down the choices in one step, then a state that is enough to tell situations apart.

Check whether something may be reused, because that decides the loop direction. When looking for a minimum, fill impossible states with \`Infinity\`, not 0.

Knapsack cost is the number of items times the capacity. A very large capacity makes the table expensive even with few items.`,
      },
    },
  ],
};

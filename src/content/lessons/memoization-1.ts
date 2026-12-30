import type { Lesson } from "../types";

export const memoization1: Lesson = {
  level: "memoization-1",
  sections: [
    {
      title: { id: "Catatan kecil di meja", en: "A note on the desk" },
      body: {
        id: `Seseorang bertanya berapa 37 × 48. Kamu menghitungnya, lalu menulis jawabannya di selembar catatan. Saat pertanyaan yang sama datang lagi, kamu cukup membaca catatan itu.

Memoization adalah kebiasaan yang sama untuk fungsi. Sebelum menghitung, fungsi memeriksa apakah jawaban untuk input ini sudah tersimpan. Jika sudah, ia mengembalikannya. Jika belum, ia menghitung, menyimpan, lalu mengembalikan.

Teknik ini berguna saat dua syarat terpenuhi. Pertama, input yang sama diminta berulang kali. Kedua, hasil fungsi hanya bergantung pada input itu. Jika hasilnya juga bergantung pada hal lain yang berubah, catatan lama bisa salah.

Memoization tidak mengubah jawaban fungsi. Ia hanya menghindari pekerjaan yang sudah pernah dilakukan. Karena itu, tulis dulu versi rekursif yang benar, uji dengan input kecil, baru tambahkan memo. Jika hasilnya berbeda setelah ditambah memo, hampir pasti kuncinya kurang lengkap atau pemeriksaannya keliru.`,
        en: `Someone asks what 37 × 48 is. You work it out and write the answer on a note. When the same question comes again, you just read the note.

Memoization is the same habit for functions. Before computing, the function checks whether the answer for this input is already stored. If it is, it returns it. If not, it computes, stores and returns.

This helps when two conditions hold. First, the same input is asked for again and again. Second, the result depends only on that input. If it also depends on something else that changes, the old note can be wrong.

Memoization does not change what a function answers. It only skips work that was already done. So write a correct recursive version first, test it on small inputs, and only then add the memo. If the results differ after that, the key is almost surely incomplete or the check is wrong.`,
      },
    },
    {
      title: { id: "Langkah demi langkah", en: "Step by step" },
      body: {
        id: `Biasanya memo adalah \`Map\` dari input ke hasil. Urutannya: kasus dasar, lihat memo, hitung, simpan.

Program di bawah menghitung cara menaiki n anak tangga dengan langkah 1 atau 2. Baris 4 adalah kasus dasar. Baris 5 sampai 6 memakai hasil lama. Baris 7 menghitung dan baris 8 menyimpan.

Jejaknya untuk \`climb(5)\`: rekursi turun dulu sampai 1. Hasil tersimpan berurutan untuk 2, 3, 4, lalu 5, bernilai 2, 3, 5, dan 8. Saat cabang kedua meminta nilai yang sudah ada, baris 6 langsung menjawab.`,
        en: `The memo is usually a \`Map\` from input to result. The order is: base case, check the memo, compute, store.

The program below counts the ways to climb n stairs with steps of 1 or 2. Line 4 is the base case. Lines 5 and 6 reuse an old result. Line 7 computes and line 8 stores.

The trace for \`climb(5)\`: the recursion first goes down to 1. Results are then stored for 2, 3, 4 and 5 in that order, with values 2, 3, 5 and 8. When a second branch asks for a value that exists, line 6 answers at once.`,
      },
      code: `const memo = new Map<number, number>();

function climb(n: number): number {
  if (n <= 1) return 1;
  const saved = memo.get(n);
  if (saved !== undefined) return saved;
  const value = climb(n - 1) + climb(n - 2);
  memo.set(n, value);
  return value;
}

console.log(climb(5));
console.log(climb(40));`,
    },
    {
      title: { id: "Kesalahan umum", en: "Common mistakes" },
      body: {
        id: `Memeriksa dengan \`if (saved)\` salah jika hasil yang sah bisa 0 atau \`false\`. Bandingkan dengan \`undefined\`, atau pakai \`has\`.

Lupa menyimpan sebelum \`return\` membuat memo selalu kosong. Membuat \`Map\` baru di dalam fungsi rekursif juga begitu, karena setiap panggilan mendapat catatan sendiri.

Kunci harus memuat semua yang memengaruhi hasil. Jika fungsi bergantung pada baris dan kolom, gabungkan keduanya, misalnya \`r + "," + c\`.`,
        en: `Checking with \`if (saved)\` is wrong when a valid result can be 0 or \`false\`. Compare with \`undefined\`, or use \`has\`.

Forgetting to store before \`return\` leaves the memo always empty. Creating a new \`Map\` inside the recursive function does the same, because every call gets its own note.

The key must include everything that affects the result. If the function depends on a row and a column, combine both, for example \`r + "," + c\`.`,
      },
    },
    {
      title: { id: "Berapa biayanya", en: "What it costs" },
      body: {
        id: `Tanpa memo, fungsi tangga di atas tumbuh eksponensial. Dengan memo, tiap n dihitung sekali, sehingga waktunya O(n).

Cara memperkirakannya: banyaknya input berbeda dikali pekerjaan untuk satu input. Harganya memori untuk semua hasil tersimpan, ditambah kedalaman rekursi. Rekursi yang sangat dalam tetap bisa melewati batas call stack.`,
        en: `Without a memo, the stair function above grows exponentially. With it, each n is computed once, so the time is O(n).

To estimate it: the number of different inputs times the work for one input. The price is memory for all stored results, plus the recursion depth. Very deep recursion can still exceed the call stack limit.`,
      },
    },
  ],
};

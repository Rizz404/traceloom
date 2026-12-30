import type { Lesson } from "../types";

export const combinationPermutation1: Lesson = {
  level: "combination-permutation-1",
  sections: [
    {
      title: { id: "Memilih topping", en: "Picking toppings" },
      body: {
        id: `Kamu memesan es krim dengan tiga topping yang tersedia. Boleh tanpa topping, satu, dua, atau semuanya. Setiap pilihan itu adalah subset.

Keju lalu cokelat sama saja dengan cokelat lalu keju. Pada combination, urutan tidak penting. Combination adalah subset dengan ukuran tertentu, misalnya tepat dua topping.

Tiap elemen punya dua kemungkinan, diambil atau tidak. Jadi n elemen punya 2^n subset. Untuk 3 elemen ada 8.

Angka itu muncul dari perkalian: 2 pilihan untuk topping pertama, dikali 2 untuk yang kedua, dikali 2 untuk yang ketiga. Menambah satu topping baru membuat jumlah subset berlipat dua, karena setiap subset lama bisa muncul dengan atau tanpa topping baru itu.

Subset kosong juga dihitung. Memesan tanpa topping tetap merupakan satu pilihan yang sah. Lupa menghitungnya membuat jawabanmu kurang satu. Untuk memeriksa hasil programmu, hitung jumlah subset yang tercetak lalu bandingkan dengan 2^n.`,
        en: `You order ice cream with three toppings on offer. You may take none, one, two or all. Each such pick is a subset.

Cheese then chocolate is the same as chocolate then cheese. In a combination, order does not matter. A combination is a subset of a set size, for example exactly two toppings.

Each element has two options, taken or not. So n elements have 2^n subsets. For 3 elements there are 8.

The number comes from multiplying: 2 options for the first topping, times 2 for the second, times 2 for the third. Adding one new topping doubles the number of subsets, because every old subset can appear with or without it.

The empty subset counts too. Ordering no topping is still a valid choice. Forgetting it leaves your answer one short. To check your program, count the printed subsets and compare the number with 2^n.`,
      },
    },
    {
      title: { id: "Ambil atau lewati", en: "Take or skip" },
      body: {
        id: `Cara paling langsung adalah memutuskan satu elemen per level. Cabang pertama mengambilnya, cabang kedua melewatinya.

Program di bawah memakai teks \`ab\`. Jejaknya: ambil a, ambil b, cetak \`[ab]\`. Lewati b, cetak \`[a]\`. Kembali, lewati a, ambil b, cetak \`[b]\`. Terakhir lewati keduanya, cetak \`[]\`.

Hanya ujung pohon yang mencetak, sehingga setiap subset muncul tepat sekali.`,
        en: `The most direct way decides one element per level. The first branch takes it and the second skips it.

The program below uses the text \`ab\`. The trace: take a, take b, print \`[ab]\`. Skip b, print \`[a]\`. Go back, skip a, take b, print \`[b]\`. Finally skip both and print \`[]\`.

Only the ends of the tree print, so every subset appears exactly once.`,
      },
      code: `const items = "ab";
function go(i: number, picked: string): void {
  if (i === items.length) {
    console.log("[" + picked + "]");
    return;
  }
  go(i + 1, picked + items[i]);
  go(i + 1, picked);
}
go(0, "");`,
    },
    {
      title: { id: "Combination dengan start", en: "Combinations with start" },
      body: {
        id: `Untuk memilih tepat k elemen, loop mulai dari \`start\`, dan panggilan berikutnya memakai \`i + 1\`. Artinya pilihan berikutnya selalu di sebelah kanan. Itu sebabnya \`ba\` tidak muncul setelah \`ab\`.

Program di bawah memilih 2 dari \`abc\` dan mencetak \`ab\`, \`ac\`, \`bc\`.

Kalau baris 8 memakai \`i\`, huruf yang sama boleh diulang. Kalau loop selalu mulai dari 0, urutan yang berbeda ikut dihitung.`,
        en: `To pick exactly k elements, the loop begins at \`start\` and the next call gets \`i + 1\`. So the next pick is always to the right. That is why \`ba\` never appears after \`ab\`.

The program below picks 2 from \`abc\` and prints \`ab\`, \`ac\` and \`bc\`.

If line 8 passed \`i\`, the same letter could repeat. If the loop always began at 0, different orders would be counted too.`,
      },
      code: `const items = "abc";
function go(start: number, text: string): void {
  if (text.length === 2) {
    console.log(text);
    return;
  }
  for (let i = start; i < items.length; i++) {
    go(i + 1, text + items[i]);
  }
}
go(0, "");`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: `Tanyakan dua hal: apakah urutan penting, dan bolehkah satu elemen dipakai berulang?

Untuk semua subset, pikirkan ambil atau lewati. Untuk ukuran k, pakai \`start\` dan berhenti saat panjangnya k.

Jumlah subset berlipat dua setiap tambah satu elemen, jadi cara ini hanya praktis untuk input kecil.`,
        en: `Ask two things: does order matter, and may one element be used again?

For all subsets, think take or skip. For size k, use \`start\` and stop when the length is k.

The number of subsets doubles with each extra element, so this is practical only for small inputs.`,
      },
    },
  ],
};

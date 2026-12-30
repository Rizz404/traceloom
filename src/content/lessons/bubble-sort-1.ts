import type { Lesson } from "../types";

export const bubbleSort1: Lesson = {
  level: "bubble-sort-1",
  sections: [
    {
      title: { id: "Gelembung yang naik", en: "Rising bubbles" },
      body: {
        id: "Bayangkan beberapa orang berbaris dan ingin urut dari yang pendek ke yang tinggi. Aturannya sederhana: lihat dua orang yang bersebelahan. Kalau yang kiri lebih tinggi, mereka bertukar tempat. Lalu geser perhatianmu satu langkah ke kanan.\n\nSetelah satu kali jalan sampai ujung, orang paling tinggi pasti sudah ada di paling kanan. Ia terbawa terus, seperti gelembung yang naik ke permukaan.\n\nSatu kali jalan ini disebut pass. Bubble sort mengulang pass sampai array terurut.",
        en: "Picture a few people in a line who want to stand from shortest to tallest. The rule is simple: look at two neighbors. If the left one is taller, they swap places. Then move your attention one step to the right.\n\nAfter one walk to the end, the tallest person is surely at the far right. They were carried along, like a bubble rising to the surface.\n\nOne such walk is called a pass. Bubble sort repeats passes until the array is sorted.",
      },
    },
    {
      title: { id: "Menukar dua nilai", en: "Swapping two values" },
      body: {
        id: "Untuk swap, kamu butuh variabel sementara. Tanpa itu, `a[0] = a[1]` menimpa nilai lama dan nilai itu hilang.\n\nBaris 2 menyimpan 8. Baris 3 menulis 3 ke index 0. Baris 4 menulis 8 yang disimpan ke index 1. Hasilnya `3,8`.",
        en: "To swap, you need a temporary variable. Without it, `a[0] = a[1]` overwrites the old value and that value is lost.\n\nLine 2 saves 8. Line 3 writes 3 to index 0. Line 4 writes the saved 8 to index 1. The result is `3,8`.",
      },
      code: `const a = [8, 3];
const temp = a[0];
a[0] = a[1];
a[1] = temp;
console.log(a.join(","));`,
    },
    {
      title: { id: "Contoh trace dengan early exit", en: "Worked trace with early exit" },
      body: {
        id: "Variabel `swapped` mencatat apakah pass ini menukar sesuatu. Kalau tidak ada swap, semua pasangan sudah berurutan, jadi kita boleh berhenti. Ini disebut early exit.\n\nVariabel `end` adalah index terakhir yang masih perlu dibandingkan. Ia berkurang setelah setiap pass karena ujung kanan sudah final.\n\nPass pertama: 4 dan 2 ditukar, lalu 4 dan 3 ditukar. Array menjadi `[2, 3, 4]`. Pass kedua hanya membandingkan 2 dan 3, tidak ada swap. `swapped` tetap false, loop berhenti, dan baris 15 mencetak `2,3,4`.",
        en: "The variable `swapped` records whether this pass swapped anything. If there was no swap, every pair is already in order, so we may stop. This is called early exit.\n\nThe variable `end` is the last index that still has to be compared. It goes down after every pass because the right end is final.\n\nFirst pass: 4 and 2 swap, then 4 and 3 swap. The array becomes `[2, 3, 4]`. The second pass only compares 2 and 3, with no swap. `swapped` stays false, the loop stops, and line 15 prints `2,3,4`.",
      },
      code: `const a = [4, 2, 3];
let end = a.length - 1;
let swapped = true;
while (swapped) {
  swapped = false;
  for (let i = 0; i < end; i++) {
    if (a[i] > a[i + 1]) {
      const t = a[i];
      a[i] = a[i + 1];
      a[i + 1] = t; swapped = true;
    }
  }
  end--;
}
console.log(a.join(","));`,
    },
    {
      title: { id: "Biaya", en: "Cost" },
      body: {
        id: "Pada input terbalik, setiap pass hanya menyelesaikan satu nilai. Jumlah perbandingannya `n - 1`, lalu `n - 2`, sampai 1. Totalnya sekitar setengah dari n kuadrat, jadi O(n²).\n\nPada input yang sudah terurut, satu pass tanpa swap cukup. Itu O(n). Memori tambahannya O(1) karena array diubah di tempat.",
        en: "On reversed input, each pass finishes only one value. The comparisons are `n - 1`, then `n - 2`, down to 1. The total is about half of n squared, so O(n²).\n\nOn sorted input, one pass with no swap is enough. That is O(n). The extra memory is O(1) because the array is changed in place.",
      },
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Perhatikan tiga hal. Batas inner loop harus berhenti sebelum elemen terakhir, karena kamu membaca `a[i + 1]`. `swapped` harus diatur ulang ke false di awal setiap pass. Bandingkan dengan `>`, bukan `>=`, supaya nilai yang sama tidak ditukar dan urutannya tetap.\n\nSaat menelusuri dengan tangan, tulis isi array setelah setiap swap, bukan hanya di akhir pass. Tandai juga bagian kanan yang sudah final. Dengan begitu kamu langsung tahu pasangan mana yang dibandingkan berikutnya, dan pasangan mana yang tidak perlu diperiksa lagi. Di akhir setiap pass, cek nilai `swapped` sebelum memutuskan apakah loop masih berlanjut.",
        en: "Watch three things. The inner loop must stop before the last element, because you read `a[i + 1]`. `swapped` must be reset to false at the start of every pass. Compare with `>`, not `>=`, so equal values are not swapped and keep their order.\n\nWhen you trace by hand, write the array after every swap, not only at the end of a pass. Also mark the right part that is already final. Then you know at once which pair is compared next, and which pairs never need another check. At the end of every pass, check `swapped` before you decide whether the loop goes on.",
      },
    },
  ],
};

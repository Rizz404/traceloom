import type { Lesson } from "../types";

export const quickSort1: Lesson = {
  level: "quick-sort-1",
  sections: [
    {
      title: { id: "Satu patokan, dua kelompok", en: "One reference, two groups" },
      body: {
        id: "Guru olahraga menunjuk satu siswa. Yang lebih pendek pindah ke kiri, yang lebih tinggi ke kanan. Sekarang siswa yang ditunjuk sudah berada di tempat akhirnya, walaupun kedua kelompok belum rapi.\n\nItulah partition, bagian utama quick sort. Elemen patokan disebut pivot. Setelah partition, semua yang lebih kecil ada di kiri pivot, dan sisanya di kanan.\n\nPartition tidak mengurutkan array. Ia hanya menaruh pivot di posisi yang benar.",
        en: "A sports teacher points at one student. Shorter ones move left, taller ones move right. The chosen student is now in the final spot, even though neither group is in order.\n\nThat is partitioning, the main part of quick sort. The reference element is called the pivot. After partitioning, everything smaller is left of the pivot, and the rest is on the right.\n\nPartitioning does not sort the array. It only puts the pivot in the right position.",
      },
    },
    {
      title: { id: "Skema Lomuto", en: "The Lomuto scheme" },
      body: {
        id: "Kita memakai skema Lomuto dengan pivot di elemen terakhir. Index `j` memeriksa elemen satu per satu. Index `i` menandai tempat berikutnya untuk elemen kecil.\n\nKalau `a[j] < pivot`, tukar `a[i]` dengan `a[j]`, lalu naikkan `i`. Setelah loop, tukar pivot dengan `a[i]`.\n\nIkuti program ini. Pivotnya 5. Untuk 7 tidak terjadi apa-apa. Saat `j` = 1, angka 2 ditukar ke index 0, dan `i` menjadi 1. Saat `j` = 3, angka 4 ditukar ke index 1, dan `i` menjadi 2. Baris 12 dan 13 menaruh 5 di index 2. Outputnya `2 4 5 7 9`, lalu 2.",
        en: "We use the Lomuto scheme with the last element as the pivot. Index `j` checks the elements one by one. Index `i` marks the next slot for a small element.\n\nIf `a[j] < pivot`, swap `a[i]` with `a[j]`, then raise `i`. After the loop, swap the pivot with `a[i]`.\n\nFollow this program. The pivot is 5. Nothing happens for 7. When `j` = 1, the 2 is swapped to index 0, and `i` becomes 1. When `j` = 3, the 4 is swapped to index 1, and `i` becomes 2. Lines 12 and 13 put 5 at index 2. The output is `2 4 5 7 9`, then 2.",
      },
      code: `const a = [7, 2, 9, 4, 5];
const pivot = a[4];
let i = 0;
for (let j = 0; j < 4; j++) {
  if (a[j] < pivot) {
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
    i++;
  }
}
a[4] = a[i];
a[i] = pivot;
console.log(a.join(" "));
console.log(i);`,
    },
    {
      title: { id: "Invariant dan biaya", en: "The invariant and the cost" },
      body: {
        id: "Selama loop berjalan, selalu berlaku: elemen sebelum index `i` lebih kecil dari pivot, dan elemen dari `i` sampai sebelum `j` tidak lebih kecil. Memahami ini lebih berguna daripada menghafal kode.\n\nSetiap elemen selain pivot dibandingkan sekali, jadi waktunya `O(n)`. Penukaran dilakukan di tempat, sehingga memori tambahannya `O(1)`.\n\nHasil yang seimbang tidak dijamin. Kalau pivot adalah nilai terbesar, semua elemen lain pergi ke kiri.",
        en: "While the loop runs, this always holds: elements before index `i` are smaller than the pivot, and elements from `i` up to just before `j` are not smaller. Understanding this helps more than memorizing the code.\n\nEvery element except the pivot is compared once, so the time is `O(n)`. Swaps happen in place, so the extra memory is `O(1)`.\n\nA balanced result is not guaranteed. If the pivot is the largest value, every other element goes left.",
      },
    },
    {
      title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
      body: {
        id: "Kesalahan umum: loop `j` ikut memeriksa pivot, lupa menaikkan `i`, lupa penukaran terakhir, dan menukar tanpa variabel sementara sehingga satu nilai hilang.\n\nChecklist: pilih pivot, mulai `i` di awal bagian, proses setiap elemen selain pivot, tukar pivot ke `i`, lalu kembalikan `i`. Uji juga array dengan satu elemen dan nilai yang sama.",
        en: "Common mistakes: letting the `j` loop check the pivot, forgetting to raise `i`, forgetting the last swap, and swapping without a temporary variable so one value is lost.\n\nChecklist: pick the pivot, start `i` at the beginning of the part, process every element except the pivot, swap the pivot to `i`, then return `i`. Also test a one-element array and equal values.",
      },
    },
    {
      title: { id: "Coba di kepalamu", en: "Try it in your head" },
      body: {
        id: "Coba partition `[6, 1, 8, 3]` di kertas dengan pivot 3. Hanya 1 yang lebih kecil. Angka 1 ditukar dengan 6 di index 0, sehingga `i` menjadi 1. Di akhir, pivot 3 ditukar dengan elemen di index 1. Hasilnya `[1, 3, 8, 6]` dan posisi pivot adalah 1. Perhatikan bahwa sisi kanan belum terurut.",
        en: "Try partitioning `[6, 1, 8, 3]` on paper with pivot 3. Only 1 is smaller. The 1 is swapped with the 6 at index 0, so `i` becomes 1. At the end, the pivot 3 is swapped with the element at index 1. The result is `[1, 3, 8, 6]` and the pivot position is 1. Notice that the right side is still unsorted.",
      },
    },
  ],
};

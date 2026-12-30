import type { Lesson } from "../types";

export const mergeSort1: Lesson = {
  level: "merge-sort-1",
  sections: [
    {
      title: { id: "Dua antrean yang sudah rapi", en: "Two tidy queues" },
      body: {
        id: "Bayangkan dua antrean anak yang masing-masing sudah berbaris dari yang terpendek. Kamu ingin membuat satu barisan. Kamu tidak perlu mengacak semuanya. Cukup lihat anak paling depan di tiap antrean, ambil yang lebih pendek, lalu ulangi.\n\nItulah merge: menggabungkan dua array terurut menjadi satu array terurut. Syaratnya penting. Kedua input harus sudah terurut. Kalau tidak, elemen terdepan bukan yang terkecil, dan hasilnya salah.\n\nMerge adalah bagian utama dari merge sort, yang kamu pelajari di level berikutnya.",
        en: "Picture two queues of children, each already lined up from shortest to tallest. You want a single line. You do not need to reshuffle everyone. Just look at the child at the front of each queue, take the shorter one, and repeat.\n\nThat is a merge: joining two sorted arrays into one sorted array. The condition matters. Both inputs must already be sorted. Otherwise the front element is not the smallest one, and the result is wrong.\n\nMerge is the main part of merge sort, which you learn in the next level.",
      },
    },
    {
      title: { id: "Dua penunjuk dan satu hasil", en: "Two pointers and one result" },
      body: {
        id: "Kita tidak menghapus elemen dari depan array, karena `shift` mahal. Sebagai gantinya, index `i` menunjuk elemen berikutnya di `a`, dan `j` di `b`.\n\nSelama keduanya masih punya elemen, bandingkan `a[i]` dengan `b[j]`. Masukkan yang lebih kecil ke `result`, lalu naikkan index sisi itu saja. Kalau sama, ambil dari `a`. Aturan ini membuat urutan asli nilai yang sama tetap terjaga, atau disebut stable.\n\nIkuti program ini. Baris 7 mengambil 2, lalu baris 8 mengambil 3 dan 4. Sesudahnya `b` habis dan loop berhenti, dengan `result` berisi `[2, 3, 4]`. Baris 10 menyalin sisa `a`, yaitu 7 dan 9.",
        en: "We do not remove elements from the front of an array, because `shift` is expensive. Instead, index `i` points at the next element of `a`, and `j` at the next one of `b`.\n\nWhile both still have elements, compare `a[i]` with `b[j]`. Push the smaller one into `result`, then raise only the index of that side. If they are equal, take from `a`. This rule keeps equal values in their original order, which is called stable.\n\nFollow this program. Line 7 takes 2, then line 8 takes 3 and 4. After that `b` is used up and the loop stops, with `result` equal to `[2, 3, 4]`. Line 10 copies the rest of `a`, which is 7 and 9.",
      },
      code: `const a = [2, 7, 9];
const b = [3, 4];
const result: number[] = [];
let i = 0;
let j = 0;
while (i < a.length && j < b.length) {
  if (a[i] <= b[j]) result.push(a[i++]);
  else result.push(b[j++]);
}
while (i < a.length) result.push(a[i++]);
while (j < b.length) result.push(b[j++]);
console.log(result.join(" "));`,
    },
    {
      title: { id: "Berapa biayanya", en: "What it costs" },
      body: {
        id: "Misalkan `a` berisi `n` elemen dan `b` berisi `m` elemen. Setiap putaran memasukkan tepat satu elemen ke `result`. Jadi totalnya `n + m` kali `push`, dan waktunya `O(n + m)`.\n\nPerbandingan paling banyak `n + m - 1` jika keduanya tidak kosong. Kalau semua elemen `a` lebih kecil, cukup `n` perbandingan, lalu sisanya disalin.\n\n`result` adalah memori tambahan sebesar `O(n + m)`.",
        en: "Say `a` has `n` elements and `b` has `m`. Each turn puts exactly one element into `result`. So there are `n + m` pushes in total, and the time is `O(n + m)`.\n\nThere are at most `n + m - 1` comparisons when both are non-empty. If every element of `a` is smaller, only `n` comparisons are needed, and the rest is copied.\n\n`result` is extra memory of size `O(n + m)`.",
      },
    },
    {
      title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
      body: {
        id: "Kesalahan yang sering: lupa menyalin sisa, menaikkan `i` dan `j` sekaligus, dan membaca `a[i]` setelah `a` habis. Membaca di luar array memberi `undefined`, dan perbandingan dengannya selalu `false`.\n\nChecklist: kedua input terurut, loop utama memakai `&&`, ada dua loop sisa, lalu uji dengan array kosong dan duplikat.",
        en: "Frequent mistakes: forgetting to copy the leftover, raising `i` and `j` together, and reading `a[i]` after `a` is used up. Reading outside an array gives `undefined`, and comparing with it is always `false`.\n\nChecklist: both inputs are sorted, the main loop uses `&&`, there are two leftover loops, then test with empty arrays and duplicates.",
      },
    },
    {
      title: { id: "Coba di kepalamu", en: "Try it in your head" },
      body: {
        id: "Sebelum lanjut, coba merge `[1, 6]` dengan `[2, 3, 8]` di kertas. Tulis `i`, `j`, dan `result` setiap putaran. Urutan yang diambil adalah 1, 2, 3, lalu 6. Setelah itu `a` habis, jadi loop utama berhenti dan 8 disalin oleh loop sisa. Kalau jawabanmu berbeda, cek index mana yang kamu naikkan.",
        en: "Before moving on, try merging `[1, 6]` with `[2, 3, 8]` on paper. Write `i`, `j` and `result` on every turn. The values are taken in the order 1, 2, 3, then 6. After that `a` is used up, so the main loop stops and 8 is copied by a leftover loop. If your answer differs, check which index you raised.",
      },
    },
  ],
};

import type { Lesson } from "../types";

export const heap1: Lesson = {
  level: "heap-1",
  sections: [
    {
      title: { id: "Yang terkecil selalu di atas", en: "The smallest is always on top" },
      body: {
        id: "Di ruang gawat darurat, pasien paling genting dilayani lebih dulu. Petugas tidak perlu mengurutkan seluruh antrean. Ia hanya perlu selalu tahu siapa yang berikutnya.\n\nHeap dibuat untuk itu. Min-heap adalah binary tree yang penuh dari kiri ke kanan, dengan satu aturan: parent tidak lebih besar daripada anaknya. Jadi nilai terkecil selalu ada di root.\n\nHeap tidak terurut seluruhnya. Dua anak dari node yang sama boleh berurutan apa saja. Max-heap sama, hanya aturannya dibalik.",
        en: "In an emergency room, the most urgent patient is treated first. The staff do not need to sort the whole queue. They only need to always know who is next.\n\nA heap is built for that. A min-heap is a binary tree filled from left to right, with one rule: a parent is not larger than its children. So the smallest value is always at the root.\n\nA heap is not fully sorted. The two children of a node can be in any order. A max-heap is the same with the rule flipped.",
      },
    },
    {
      title: { id: "Tree di dalam array", en: "A tree inside an array" },
      body: {
        id: "Karena tree-nya penuh dari kiri, ia bisa disimpan di array tanpa pointer. Untuk index `i`, anak kiri ada di `2i + 1`, anak kanan di `2i + 2`, dan parent di `floor((i - 1) / 2)`.\n\nContoh `[2, 5, 3, 9]`: root 2 punya anak 5 dan 3, lalu 5 punya anak 9.\n\nProgram ini mencetak setiap node beserta parent-nya. Outputnya `5 2`, `3 2`, dan `9 5`.",
        en: "Because the tree is filled from the left, it fits in an array without pointers. For index `i`, the left child is at `2i + 1`, the right child at `2i + 2`, and the parent at `floor((i - 1) / 2)`.\n\nTake `[2, 5, 3, 9]`: the root 2 has children 5 and 3, and 5 has the child 9.\n\nThis program prints each node with its parent. The output is `5 2`, `3 2`, and `9 5`.",
      },
      code: `const heap = [2, 5, 3, 9];
for (let i = 1; i < heap.length; i++) {
  const parent = Math.floor((i - 1) / 2);
  console.log(heap[i], heap[parent]);
}`,
    },
    {
      title: { id: "Push dan pop", en: "Push and pop" },
      body: {
        id: "Push: taruh elemen baru di akhir, lalu selama ia lebih kecil daripada parent, tukar. Ini disebut sift up.\n\nPop: simpan root, pindahkan elemen terakhir ke root, lalu selama ia lebih besar daripada anak terkecilnya, tukar dengan anak itu. Ini sift down.\n\nProgram ini memasukkan 1 ke `[2, 5, 3, 9]`. Angka 1 mulai di index 4, naik ke index 1, lalu ke index 0. Hasilnya `1 2 3 9 5`.",
        en: "Push: put the new element at the end, then while it is smaller than its parent, swap. This is called sift up.\n\nPop: save the root, move the last element to the root, then while it is larger than its smallest child, swap with that child. This is sift down.\n\nThis program pushes 1 into `[2, 5, 3, 9]`. The 1 starts at index 4, climbs to index 1, then to index 0. The result is `1 2 3 9 5`.",
      },
      code: `const heap = [2, 5, 3, 9];
let i = heap.push(1) - 1;
while (i > 0) {
  const p = Math.floor((i - 1) / 2);
  if (heap[p] <= heap[i]) break;
  const t = heap[i];
  heap[i] = heap[p];
  heap[p] = t;
  i = p;
}
console.log(heap.join(" "));`,
    },
    {
      title: { id: "Biaya dan checklist", en: "Cost and checklist" },
      body: {
        id: "Tinggi heap sekitar `log n`, dan push maupun pop hanya berjalan di satu jalur. Keduanya `O(log n)`. Melihat root `O(1)`. Mencari nilai sembarang tetap `O(n)`.\n\nKesalahan umum: menganggap array heap terurut, salah rumus index, dan saat sift down memilih anak yang lebih besar. Periksa juga apakah anak kanan benar-benar ada, dan tangani heap kosong.",
        en: "The height of a heap is about `log n`, and both push and pop walk only one path. Both are `O(log n)`. Reading the root is `O(1)`. Searching for an arbitrary value is still `O(n)`.\n\nCommon mistakes: assuming the heap array is sorted, using the wrong index formulas, and picking the larger child during sift down. Also check that the right child really exists, and handle the empty heap.",
      },
    },
    {
      title: { id: "Coba di kertas", en: "Try it on paper" },
      body: {
        id: "Ambil min-heap `[1, 3, 2, 7]` lalu lakukan pop. Root 1 disimpan, dan 7 pindah ke root sehingga array menjadi `[7, 3, 2]`. Anak terkecil dari 7 adalah 2, jadi keduanya ditukar. Hasil akhirnya `[2, 3, 7]` dan nilai yang dikembalikan 1.\n\nGambar tree-nya di samping array. Dengan begitu kamu cepat melihat apakah setiap parent masih tidak lebih besar daripada anaknya.",
        en: "Take the min-heap `[1, 3, 2, 7]` and pop it. The root 1 is saved, and 7 moves to the root, so the array becomes `[7, 3, 2]`. The smallest child of 7 is 2, so the two are swapped. The final array is `[2, 3, 7]` and the returned value is 1.\n\nDraw the tree next to the array. This lets you see quickly whether every parent is still not larger than its children.",
      },
    },
  ],
};

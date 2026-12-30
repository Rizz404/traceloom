import type { Lesson } from "../types";

export const quickSort2: Lesson = {
  level: "quick-sort-2",
  sections: [
    {
      title: { id: "Ulangi di kedua sisi", en: "Repeat on both sides" },
      body: {
        id: "Setelah partition, pivot sudah di tempatnya. Yang tersisa adalah dua masalah lebih kecil: urutkan sisi kiri dan urutkan sisi kanan. Caranya sama persis, seperti merapikan rak dengan membaginya terus menjadi bagian yang lebih kecil.\n\n`quickSort` memanggil dirinya sendiri, disebut rekursi. Tiap pemanggilan punya `low`, `high`, dan `p` sendiri di call stack. Base case-nya: bagian dengan 0 atau 1 elemen, yaitu `low >= high`.\n\nBerbeda dengan merge sort, tidak ada tahap gabung. Pekerjaan utama terjadi sebelum pemanggilan rekursif.",
        en: "After partitioning, the pivot is in place. What remains is two smaller problems: sort the left side and sort the right side. The method is exactly the same, like tidying a shelf by dividing it into smaller and smaller parts.\n\n`quickSort` calls itself, which is called recursion. Each call has its own `low`, `high` and `p` on the call stack. The base case: a part with 0 or 1 element, that is `low >= high`.\n\nUnlike merge sort, there is no merge step. The main work happens before the recursive calls.",
      },
    },
    {
      title: { id: "Menelusuri pemanggilan", en: "Tracing the calls" },
      body: {
        id: "Program ini memakai versi yang membuat array baru, supaya mudah diikuti. Pivotnya elemen pertama. Nilai yang sama dengan pivot dikumpulkan di `same`, sehingga duplikat tidak hilang.\n\nUntuk `[3, 5, 1, 3]`, pivot 3 membagi menjadi kiri `[1]`, sama `[3, 3]`, dan kanan `[5]`. Kedua sisi sudah base case. Hasilnya `[1, 3, 3, 5]`.\n\nVersi ini memakai memori tambahan untuk tiap array. Versi di tempat dengan `partition` hanya memakai call stack.",
        en: "This program uses a version that builds new arrays, so it is easy to follow. The pivot is the first element. Values equal to the pivot are collected in `same`, so duplicates are not lost.\n\nFor `[3, 5, 1, 3]`, pivot 3 splits into left `[1]`, same `[3, 3]`, and right `[5]`. Both sides are already base cases. The result is `[1, 3, 3, 5]`.\n\nThis version uses extra memory for every array. The in-place version with `partition` only uses the call stack.",
      },
      code: `function quickSort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const pivot = items[0];
  const left = items.filter((x) => x < pivot);
  const same = items.filter((x) => x === pivot);
  const right = items.filter((x) => x > pivot);
  return [...quickSort(left), ...same, ...quickSort(right)];
}
console.log(quickSort([3, 5, 1, 3]).join(" "));`,
    },
    {
      title: { id: "Pivot menentukan kecepatan", en: "The pivot decides the speed" },
      body: {
        id: "Kalau pivot membagi array kira-kira sama besar, ada sekitar `log n` level, dan tiap level bekerja `n`. Hasilnya `O(n log n)`. Itu juga rata-rata untuk pivot acak.\n\nKalau pivot selalu nilai terkecil atau terbesar, ukuran hanya berkurang satu tiap level. Totalnya `O(n²)`, dan call stack sedalam `n`. Pada Lomuto dengan pivot terakhir, array yang sudah terurut memicu ini. Banyak nilai yang sama juga bisa memicunya.\n\nPivot tengah atau acak mengurangi risiko. Pivot acak tidak menghapus worst case, tetapi membuatnya sangat jarang.",
        en: "If the pivot splits the array into roughly equal parts, there are about `log n` levels, and each level does `n` work. The result is `O(n log n)`. That is also the average for a random pivot.\n\nIf the pivot is always the smallest or largest value, the size drops by only one per level. The total is `O(n²)`, and the call stack is `n` deep. With Lomuto and a last pivot, a sorted array triggers this. Many equal values can trigger it too.\n\nA middle or random pivot lowers the risk. A random pivot does not remove the worst case, but makes it very unlikely.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Urutannya: cek base case, partition, rekursi kiri, lalu rekursi kanan. Jangan ikutkan pivot di rekursi berikutnya, karena ukurannya harus mengecil.\n\nKesalahan umum: memanggil `quickSort(a, low, p)` sehingga bisa tidak pernah berhenti, menganggap quick sort selalu `O(n log n)`, dan mengira quick sort stable. Versi di tempat tidak stable.",
        en: "The order is: check the base case, partition, recurse left, then recurse right. Leave the pivot out of the next calls, because the size must shrink.\n\nCommon mistakes: calling `quickSort(a, low, p)` so it may never stop, assuming quick sort is always `O(n log n)`, and thinking quick sort is stable. The in-place version is not stable.",
      },
    },
    {
      title: { id: "Cara menelusuri rekursi", en: "How to trace recursion" },
      body: {
        id: "Gambar pemanggilan sebagai pohon. Di setiap titik, tulis `low`, `high`, dan posisi pivot yang dikembalikan `partition`. Kerjakan cabang kiri sampai habis sebelum cabang kanan. Kalau `low >= high`, tandai sebagai daun dan naik lagi. Cara ini membuat kamu tahu urutan persis setiap partition dan seberapa dalam call stack-nya.",
        en: "Draw the calls as a tree. At each node, write `low`, `high` and the pivot position that `partition` returns. Finish the left branch before the right one. When `low >= high`, mark it as a leaf and climb back. This shows you the exact order of every partition and how deep the call stack gets.",
      },
    },
  ],
};

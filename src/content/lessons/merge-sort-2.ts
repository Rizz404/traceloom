import type { Lesson } from "../types";

export const mergeSort2: Lesson = {
  level: "merge-sort-2",
  sections: [
    {
      title: { id: "Bagi dulu, baru gabung", en: "Split first, merge after" },
      body: {
        id: "Mengurutkan 100 kertas ujian sendirian itu melelahkan. Lebih mudah membaginya menjadi dua tumpukan, mengurutkan tiap tumpukan, lalu menggabungkannya. Tumpukan itu juga bisa kamu bagi lagi, sampai tiap tumpukan hanya satu kertas.\n\nSatu kertas sudah pasti terurut. Dari sini kamu hanya perlu merge, yang sudah kamu pelajari.\n\nIni disebut merge sort: bagi array menjadi dua, urutkan kedua bagian dengan cara yang sama, lalu gabungkan.",
        en: "Sorting 100 exam papers alone is tiring. It is easier to split them into two piles, sort each pile, then merge them. You can split those piles again, until each pile holds just one paper.\n\nOne paper is surely sorted. From there you only need the merge you already learned.\n\nThis is called merge sort: split the array in two, sort both parts the same way, then merge them.",
      },
    },
    {
      title: { id: "Fungsi yang memanggil dirinya", en: "A function that calls itself" },
      body: {
        id: "`sort` memanggil dirinya sendiri. Ini disebut rekursi. Caranya sama dengan call stack yang kamu kenal: tiap pemanggilan punya variabel sendiri, dan pemanggil menunggu sampai yang dipanggil mengembalikan nilai.\n\nRekursi butuh base case, yaitu titik berhenti. Di sini: array dengan 0 atau 1 elemen langsung dikembalikan. Tanpa itu, pemanggilan tidak pernah berhenti.\n\nDi program ini `sort` memakai `slice` untuk menyalin tiap setengah. `merge` di sini versi ringkas dari level sebelumnya: satu loop yang juga mengambil sisa. Baris 17 mencetak setiap kali dua bagian digabung. Outputnya `1 4`, lalu `2 3`, lalu `1 2 3 4`.",
        en: "`sort` calls itself. This is called recursion. It works with the call stack you already know: each call has its own variables, and the caller waits until the called one returns.\n\nRecursion needs a base case, a point to stop. Here: an array with 0 or 1 element is returned as it is. Without it, the calls never stop.\n\nIn this program `sort` uses `slice` to copy each half. `merge` here is a compact form of the one from the last level: one loop that also takes the leftover. Line 17 prints every time two parts are joined. The output is `1 4`, then `2 3`, then `1 2 3 4`.",
      },
      code: `function merge(a: number[], b: number[]): number[] {
  const out: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    const takeA = j === b.length || a[i] <= b[j];
    out.push(takeA ? a[i++] : b[j++]);
  }
  return out;
}
function sort(items: number[]): number[] {
  if (items.length <= 1) return items;
  const mid = Math.floor(items.length / 2);
  const left = sort(items.slice(0, mid));
  const right = sort(items.slice(mid));
  const result = merge(left, right);
  console.log(result.join(" "));
  return result;
}
sort([4, 1, 3, 2]);`,
    },
    {
      title: { id: "Urutan yang terjadi", en: "The order things happen" },
      body: {
        id: "Untuk `[4, 1, 3, 2]`, sisi kiri `[4, 1]` diselesaikan penuh dulu: dipecah menjadi `[4]` dan `[1]`, lalu digabung menjadi `[1, 4]`. Baru sisi kanan `[3, 2]` menjadi `[2, 3]`. Terakhir keduanya digabung.\n\nPembagian tidak mengubah urutan apa pun. Semua pengurutan terjadi saat merge, dalam perjalanan kembali.",
        en: "For `[4, 1, 3, 2]`, the left side `[4, 1]` is finished completely first: split into `[4]` and `[1]`, then merged into `[1, 4]`. Only then the right side `[3, 2]` becomes `[2, 3]`. Last, the two are merged.\n\nSplitting does not reorder anything. All the sorting happens in the merges, on the way back.",
      },
    },
    {
      title: { id: "Biaya dan ringkasan", en: "Cost and summary" },
      body: {
        id: "Array dibagi dua sampai berukuran 1, jadi ada sekitar `log n` level. Setiap level menyalin dan menggabung total `n` elemen. Dengan merge dua penunjuk, waktunya `O(n log n)` untuk best, average, dan worst case. Memori tambahannya `O(n)`.\n\nKesalahan umum: base case hanya `length === 1`, sehingga array kosong tidak berhenti, lupa `return` hasil, dan lupa mengurutkan salah satu setengah.",
        en: "The array is halved until size 1, so there are about `log n` levels. Each level copies and merges `n` elements in total. With the two-pointer merge, the time is `O(n log n)` for the best, average and worst case. The extra memory is `O(n)`.\n\nCommon mistakes: a base case of only `length === 1`, so an empty array never stops, forgetting to `return` the result, and forgetting to sort one of the halves.",
      },
    },
    {
      title: { id: "Cara menelusuri rekursi", en: "How to trace recursion" },
      body: {
        id: "Jangan mencoba mengingat semua pemanggilan sekaligus. Gambar sebagai pohon: tulis array di atas, lalu dua setengahnya di bawah, sampai tinggal satu elemen. Setelah itu naik lagi dan tulis hasil merge di setiap titik. Kerjakan cabang kiri sampai selesai sebelum pindah ke kanan, sama seperti yang dilakukan program.",
        en: "Do not try to remember all the calls at once. Draw them as a tree: write the array at the top, then its two halves below, until one element is left. Then climb back up and write the merge result at every node. Finish the left branch before moving to the right one, just like the program does.",
      },
    },
  ],
};

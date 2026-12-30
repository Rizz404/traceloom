import type { Lesson } from "../types";

export const heap2: Lesson = {
  level: "heap-2",
  sections: [
    {
      title: { id: "Priority queue", en: "The priority queue" },
      body: {
        id: "Queue biasa melayani yang datang lebih dulu. Priority queue melayani yang paling penting lebih dulu, seperti loket yang mendahulukan penumpang dengan jadwal paling dekat.\n\nPriority queue adalah perilaku: masukkan, lihat yang terdepan, ambil yang terdepan. Heap adalah cara umum untuk membuatnya, dengan push dan pop `O(log n)` dan peek `O(1)`.\n\nTypeScript tidak punya heap bawaan. Di soal, class Heap sudah disediakan. Kamu memberi fungsi `before(a, b)` yang menentukan siapa keluar lebih dulu. `a < b` menghasilkan min-heap, `a > b` menghasilkan max-heap.",
        en: "A normal queue serves whoever came first. A priority queue serves the most important one first, like a counter that puts the passenger with the nearest departure ahead.\n\nA priority queue is a behavior: insert, look at the front, take the front. A heap is the usual way to build it, with push and pop in `O(log n)` and peek in `O(1)`.\n\nTypeScript has no built-in heap. In the questions a Heap class is provided. You give it a `before(a, b)` function that decides who leaves first. `a < b` makes a min-heap, `a > b` makes a max-heap.",
      },
    },
    {
      title: { id: "Pola top K", en: "The top K pattern" },
      body: {
        id: "Untuk menyimpan k angka terbesar, pakai min-heap. Masukkan setiap angka. Begitu ukurannya lebih dari k, buang root, yaitu yang terkecil di antara kandidat.\n\nAgar pendek, program ini menirukan heap dengan array yang diurutkan ulang setiap kali. Perilakunya sama, tetapi biayanya lebih mahal daripada heap asli.\n\nUntuk angka 4, 9, 1, 7 dengan k = 2, isi setelah tiap putaran: `4`, lalu `4 9`, lalu `4 9`, lalu `7 9`. Baris 5 membuang yang terkecil. Outputnya `7 9`.",
        en: "To keep the k largest numbers, use a min-heap. Push every number. Once the size is more than k, drop the root, which is the smallest of the candidates.\n\nTo stay short, this program imitates the heap with an array that is sorted again each time. It behaves the same, but costs more than a real heap.\n\nFor the numbers 4, 9, 1, 7 with k = 2, the contents after each turn are: `4`, then `4 9`, then `4 9`, then `7 9`. Line 5 drops the smallest. The output is `7 9`.",
      },
      code: `const top: number[] = [];
for (const x of [4, 9, 1, 7]) {
  top.push(x);
  top.sort((a, b) => b - a);
  if (top.length > 2) top.pop();
}
console.log(top.reverse().join(" "));`,
    },
    {
      title: { id: "Biaya dan seri", en: "Cost and ties" },
      body: {
        id: "Top K dengan heap berukuran k membutuhkan `O(n log k)` waktu dan `O(k)` memori tambahan. Mengurutkan semua angka butuh `O(n log n)`. Kalau k kecil, heap lebih hemat.\n\nHeap tidak menjaga urutan datang untuk prioritas yang sama. Kalau urutan itu penting, simpan nomor urut dan bandingkan sebagai penentu kedua.",
        en: "Top K with a heap of size k takes `O(n log k)` time and `O(k)` extra memory. Sorting all numbers takes `O(n log n)`. When k is small, the heap is cheaper.\n\nA heap does not keep arrival order among equal priorities. If that order matters, store a sequence number and compare it as the second rule.",
      },
    },
    {
      title: { id: "Kapan memakai heap", en: "When to use a heap" },
      body: {
        id: "Petunjuknya: kamu berulang kali butuh yang terkecil atau terbesar, sementara data terus bertambah atau berubah. Contohnya penjadwalan, menggabungkan dua ukuran terkecil berulang kali, atau menyimpan k terbaik.\n\nKesalahan umum: memakai max-heap untuk k terbesar lalu menyimpan semuanya, lupa memeriksa ukuran sebelum pop, dan menganggap isi array heap sudah terurut. Untuk hasil terurut, pop satu per satu.",
        en: "The clue: you repeatedly need the smallest or largest item while the data keeps growing or changing. Examples are scheduling, repeatedly combining the two smallest sizes, or keeping the best k.\n\nCommon mistakes: using a max-heap for the k largest and then keeping everything, forgetting to check the size before pop, and assuming the heap array is sorted. For sorted results, pop one by one.",
      },
    },
    {
      title: { id: "Coba sendiri", en: "Try it yourself" },
      body: {
        id: "Bayangkan kamu ingin 2 angka terkecil, bukan terbesar. Aturannya dibalik: pakai max-heap berukuran 2, lalu buang root setiap kali isinya menjadi 3. Root sekarang adalah kandidat terburuk, yaitu yang paling besar.\n\nUntuk angka 4, 9, 1, 7, isinya berturut-turut 4, lalu 4 dan 9, lalu 1 dan 4, lalu tetap 1 dan 4.",
        en: "Say you want the 2 smallest numbers instead of the largest. The rule flips: use a max-heap of size 2, and drop the root whenever it holds 3. The root is now the worst candidate, which is the largest one.\n\nFor the numbers 4, 9, 1, 7, the contents are 4, then 4 and 9, then 1 and 4, and then still 1 and 4.",
      },
    },
  ],
};

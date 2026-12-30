import type { Lesson } from "../types";

export const recursion1: Lesson = {
  level: "recursion-1",
  sections: [
    {
      title: { id: "Fungsi yang memanggil dirinya", en: "A function that calls itself" },
      body: {
        id: "Bayangkan kamu berdiri di antrean panjang dan ingin tahu posisimu. Kamu bertanya kepada orang di depanmu. Ia bertanya kepada orang di depannya, dan seterusnya. Orang paling depan langsung menjawab 1. Jawaban lalu kembali ke belakang, dan setiap orang menambah 1.\n\nRecursion bekerja begitu. Sebuah fungsi menyelesaikan masalah dengan memanggil dirinya untuk masalah yang sama tetapi lebih kecil. Kamu sudah mengenalnya dari merge sort dan quick sort. Sekarang kita pelajari bentuk dasarnya.",
        en: "Imagine you stand in a long line and want to know your position. You ask the person in front. That person asks the one in front, and so on. The person at the front answers 1 right away. The answer then travels back, and each person adds 1.\n\nRecursion works like that. A function solves a problem by calling itself on the same problem, only smaller. You have met it in merge sort and quick sort. Now we study its basic shape.",
      },
    },
    {
      title: { id: "Base case dan recursive case", en: "Base case and recursive case" },
      body: {
        id: "Setiap fungsi rekursif punya dua bagian. Base case dijawab langsung tanpa memanggil lagi. Recursive case memanggil fungsi itu dengan input yang lebih dekat ke base case, lalu memakai hasilnya.\n\nPada `sum(n)` di bawah, base case-nya `n === 0`. Recursive case-nya `n + sum(n - 1)`. Saat menulisnya, percayai bahwa `sum(n - 1)` sudah benar, lalu pikirkan hanya satu tambahan yang menjadi tugasmu.\n\nTrace `sum(3)`: base case belum berlaku, jadi ia memanggil `sum(2)`. Pola yang sama berlanjut sampai `sum(0)`. Hanya `sum(0)` yang langsung tahu jawabannya. Pemanggilan lain harus menunggu jawaban dari pemanggilan di bawahnya sebelum bisa menghitung.",
        en: "Every recursive function has two parts. The base case is answered directly, without another call. The recursive case calls the function with an input closer to the base case, and then uses the result.\n\nIn `sum(n)` below, the base case is `n === 0`. The recursive case is `n + sum(n - 1)`. When you write it, trust that `sum(n - 1)` is already right, and think only about the one addition that is your job.\n\nTrace `sum(3)`: the base case does not apply yet, so it calls `sum(2)`. The same pattern goes on until `sum(0)`. Only `sum(0)` knows its answer right away. Every other call has to wait for the answer from the call below it before it can compute.",
      },
      code: `function sum(n: number): number {
  if (n === 0) return 0;
  return n + sum(n - 1);
}
console.log(sum(3));`,
    },
    {
      title: { id: "Turun lalu kembali", en: "Going down and coming back" },
      body: {
        id: "`sum(3)` menunggu `sum(2)`, yang menunggu `sum(1)`, yang menunggu `sum(0)`. Belum ada penjumlahan yang terjadi. Setelah `sum(0)` mengembalikan 0, hasil kembali satu per satu: 1, lalu 3, lalu 6.\n\nKarena itu letak `console.log` penting. Log sebelum pemanggilan berjalan saat turun. Log setelah pemanggilan berjalan saat kembali, dengan urutan terbalik. Program ini mencetak `down 2`, `down 1`, `up 1`, `up 2`.",
        en: "`sum(3)` waits for `sum(2)`, which waits for `sum(1)`, which waits for `sum(0)`. No addition has happened yet. After `sum(0)` returns 0, the results come back one by one: 1, then 3, then 6.\n\nSo the place of a `console.log` matters. A log before the call runs on the way down. A log after the call runs on the way back, in reverse order. This program prints `down 2`, `down 1`, `up 1`, `up 2`.",
      },
      code: `function visit(n: number): void {
  if (n === 0) return;
  console.log("down", n);
  visit(n - 1);
  console.log("up", n);
}
visit(2);`,
    },
    {
      title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
      body: {
        id: "Kesalahan umum pertama: base case tidak pernah tercapai, misalnya `n - 2` dengan syarat `n === 0` saat `n` ganjil. Pemanggilan menumpuk sampai call stack penuh. Kedua: lupa `return` pada recursive case, sehingga hasilnya `undefined`.\n\nSebelum menulis, jawab tiga pertanyaan. Input terkecil apa yang jawabannya sudah jelas? Bagaimana membuat input lebih kecil? Bagaimana memakai jawaban dari input kecil itu?\n\nPemanggilan sedalam n juga memakai memori O(n) untuk call stack, walaupun kamu tidak membuat array.",
        en: "The first common mistake is a base case that is never reached, such as `n - 2` with the test `n === 0` when `n` is odd. Calls pile up until the call stack is full. The second is a missing `return` in the recursive case, which gives `undefined`.\n\nBefore you write, answer three questions. Which smallest input has an obvious answer? How do you make the input smaller? How do you use the answer for that smaller input?\n\nCalls that go n deep also use O(n) memory for the call stack, even if you create no array.",
      },
    },
  ],
};

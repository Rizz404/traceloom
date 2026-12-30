import type { Lesson } from "../types";

export const looping3: Lesson = {
  level: "looping-3",
  sections: [
    {
      title: { id: "Mengenal array", en: "Meet the array" },
      body: {
        id: "Bayangkan setumpuk kertas ulangan. Kamu membacanya satu per satu sambil mencatat hal yang kamu cari, misalnya berapa yang lulus atau nilai tertinggi.\n\nArray adalah daftar nilai yang berurutan, ditulis di dalam kurung siku. Posisinya disebut indeks dan mulai dari 0. Pada `[8, 5, 9]`, indeks 0 berisi 8 dan indeks 2 berisi 9. `length` memberi banyaknya elemen, yaitu 3.\n\nAda dua cara membacanya. `for...of` langsung memberi nilainya. Loop `for` dengan indeks memakai `xs[i]`, berguna saat kamu juga perlu tahu posisinya. Indeks terakhir adalah `length - 1`, jadi kondisinya `i < xs.length`.",
        en: "Imagine a stack of exam papers. You read them one by one and note what you are looking for, such as how many passed or the highest score.\n\nAn array is an ordered list of values, written inside square brackets. A position is called an index and starts at 0. In `[8, 5, 9]`, index 0 holds 8 and index 2 holds 9. `length` gives the number of elements, which is 3.\n\nThere are two ways to read it. `for...of` gives you the values directly. A `for` loop with an index uses `xs[i]`, which helps when you also need the position. The last index is `length - 1`, so the condition is `i < xs.length`.",
      },
      code: `const xs = [8, 5, 9];
for (const x of xs) {
  console.log(x);
}
for (let i = 0; i < xs.length; i++) {
  console.log(i, xs[i]);
}`,
    },
    {
      title: { id: "Count, sum, dan filter", en: "Count, sum and filter" },
      body: {
        id: "Filter berarti memilih elemen dengan `if` di dalam loop. Setelah terpilih, kamu bisa melakukan hal yang berbeda.\n\nCount menghitung banyaknya yang lolos: `count++`. Sum menjumlahkan nilainya: `sum += x`. Kalau yang diminta elemennya, simpan ke daftar baru dengan `picked.push(x)`.\n\nDi program ini hanya 12 dan 20 yang lebih besar dari 10. Jadi `count` menjadi 2, `sum` menjadi 32, dan `picked` berisi `[12, 20]`.",
        en: "Filtering means picking elements with an `if` inside the loop. Once an element is picked, you can do different things with it.\n\nCount tracks how many pass: `count++`. Sum adds up their values: `sum += x`. If you need the elements themselves, put them in a new list with `picked.push(x)`.\n\nIn this program only 12 and 20 are greater than 10. So `count` becomes 2, `sum` becomes 32, and `picked` holds `[12, 20]`.",
      },
      code: `const xs = [12, 7, 20, 10];
let count = 0;
let sum = 0;
const picked = [];
for (const x of xs) {
  if (x > 10) {
    count++;
    sum += x;
    picked.push(x);
  }
}
console.log(count, sum);
console.log(picked);`,
    },
    {
      title: { id: "Mencari min dan max", en: "Finding min and max" },
      body: {
        id: "Untuk mencari nilai terkecil, simpan juara sementara. Setiap elemen menantangnya. Kalau lebih kecil, ia menjadi juara baru. Untuk max, gunakan `>`.\n\nNilai awalnya penting. Mulai `min` dari `Infinity`, yang lebih besar dari angka mana pun, dan `max` dari `-Infinity`. Dengan begitu elemen pertama pasti menggantikannya.\n\nTrace program di bawah. Baris 4 membaca 3: `min` menjadi 3 dan `max` menjadi 3. Lalu -4 membuat `min` menjadi -4, tetapi `max` tetap 3. Lalu 8 membuat `max` menjadi 8. Terakhir, -1 tidak mengubah apa pun. Baris 8 mencetak `-4 8`.",
        en: "To find the smallest value, keep a current winner. Every element challenges it. If the element is smaller, it becomes the new winner. For max, use `>`.\n\nThe starting value matters. Start `min` at `Infinity`, which is greater than any number, and `max` at `-Infinity`. That way the first element always replaces it.\n\nTrace the program below. Line 4 reads 3: `min` becomes 3 and `max` becomes 3. Then -4 makes `min` -4, but `max` stays 3. Then 8 makes `max` 8. Finally, -1 changes nothing. Line 8 prints `-4 8`.",
      },
      code: `const xs = [3, -4, 8, -1];
let min = Infinity;
let max = -Infinity;
for (const x of xs) {
  if (x < min) min = x;
  if (x > max) max = x;
}
console.log(min, max);`,
    },
    {
      title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
      body: {
        id: "Memulai dari 0. Jika semua angka negatif, `max = 0` tidak pernah berubah. Jika semua angka positif, hal yang sama terjadi pada `min = 0`.\n\nLupa arah bilangan negatif. -2 lebih besar daripada -9, karena lebih dekat ke nol.\n\nTertukar antara indeks dan nilai. `i` adalah posisi, `xs[i]` adalah isinya.\n\nLupa array kosong. Loop tidak berjalan sama sekali, jadi `min` tetap `Infinity`. Tentukan apa yang harus dikembalikan untuk kasus itu.",
        en: "Starting at 0. If all numbers are negative, `max = 0` never changes. If all numbers are positive, the same happens to `min = 0`.\n\nForgetting the direction of negative numbers. -2 is greater than -9, because it is closer to zero.\n\nMixing up index and value. `i` is the position, `xs[i]` is what it holds.\n\nForgetting the empty array. The loop does not run at all, so `min` stays `Infinity`. Decide what to return in that case.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Buat variabel penampung sebelum loop, perbarui di dalamnya, dan baca hasilnya setelahnya. Count dan sum mulai dari 0. Min mulai dari `Infinity` dan max dari `-Infinity`.\n\nSaat melakukan trace, tulis satu baris per elemen. Periksa dulu apakah elemen itu lolos kondisi, baru ubah variabelnya.",
        en: "Create the result variable before the loop, update it inside, and read it afterwards. Count and sum start at 0. Min starts at `Infinity` and max at `-Infinity`.\n\nWhen you trace, write one row per element. First check whether the element passes the condition, and only then change the variable.",
      },
    },
  ],
};

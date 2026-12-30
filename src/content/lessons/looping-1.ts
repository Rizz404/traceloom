import type { Lesson } from "../types";

export const looping1: Lesson = {
  level: "looping-1",
  sections: [
    {
      title: { id: "Apa itu loop", en: "What a loop is" },
      body: {
        id: "Bayangkan kamu naik tangga sambil menghitung anak tangga. Kamu mulai dari bawah, melangkah, lalu memeriksa apakah sudah sampai. Kamu mengulang langkah yang sama sampai tiba di atas.\n\nLoop bekerja seperti itu. Kamu menulis satu blok kode, lalu program menjalankannya berkali-kali. Tanpa loop, kamu harus menyalin baris yang sama terus-menerus.\n\nSetiap putaran disebut satu iterasi. Loop `for` cocok saat kamu tahu dari mana mulai, kapan berhenti, dan seberapa jauh melangkah.",
        en: "Imagine you climb stairs and count the steps. You start at the bottom, take a step, and check whether you have arrived. You repeat the same move until you reach the top.\n\nA loop works like that. You write one block of code, and the program runs it many times. Without a loop, you would copy the same line again and again.\n\nEach turn is called an iteration. A `for` loop fits when you know where to start, when to stop and how big each step is.",
      },
      code: `for (let step = 1; step <= 3; step++) {
  console.log("Step", step);
}
console.log("Arrived");`,
    },
    {
      title: { id: "Empat bagian dan urutannya", en: "Four parts and their order" },
      body: {
        id: "Kepala `for` punya tiga bagian yang dipisah titik koma: inisialisasi, kondisi, dan update. Bagian keempat adalah isi loop di dalam kurung kurawal.\n\nUrutannya begini. Inisialisasi berjalan sekali. Kondisi diperiksa. Jika benar, isi berjalan, lalu update. Setelah itu kondisi diperiksa lagi. Jika salah, loop selesai dan program lanjut ke baris sesudahnya.\n\nPerhatikan bahwa update berjalan setelah isi, bukan sebelumnya. Karena itu putaran pertama memakai nilai awal. Kondisi juga diperiksa sebelum putaran pertama, jadi loop bisa berjalan nol kali.",
        en: "The head of a `for` loop has three parts split by semicolons: initialization, condition and update. The fourth part is the body inside the braces.\n\nThe order is this. The initialization runs once. The condition is checked. If it is true, the body runs, then the update. After that the condition is checked again. If it is false, the loop ends and the program moves on.\n\nNote that the update runs after the body, not before it. So the first turn uses the starting value. The condition is also checked before the first turn, so a loop can run zero times.",
      },
    },
    {
      title: { id: "Trace satu program", en: "Tracing one program" },
      body: {
        id: "`sum` di baris 1 disebut accumulator: variabel yang mengumpulkan hasil dari putaran ke putaran. Ia dibuat di luar loop supaya tidak diulang dari 0.\n\nBaris 2 membuat `i` bernilai 0. Karena 0 < 8 benar, baris 3 menambah 0, lalu `i` menjadi 2. Putaran berikutnya `sum` menjadi 2. Saat `i` bernilai 4, `sum` menjadi 6. Saat `i` bernilai 6, `sum` menjadi 12.\n\nUpdate lalu membuat `i` menjadi 8. Kondisi 8 < 8 salah, jadi loop selesai. Baris 5 berada di luar loop, sehingga mencetak `12` hanya sekali.",
        en: "`sum` on line 1 is called an accumulator: a variable that collects a result from turn to turn. It is created outside the loop, so it does not restart at 0.\n\nLine 2 sets `i` to 0. Because 0 < 8 is true, line 3 adds 0, and then `i` becomes 2. On the next turn `sum` becomes 2. When `i` is 4, `sum` becomes 6. When `i` is 6, `sum` becomes 12.\n\nThe update then makes `i` 8. The condition 8 < 8 is false, so the loop ends. Line 5 is outside the loop, so it prints `12` only once.",
      },
      code: `let sum = 0;
for (let i = 0; i < 8; i += 2) {
  sum += i;
}
console.log(sum);`,
    },
    {
      title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
      body: {
        id: "Pertama, tertukar antara `<` dan `<=`. Dengan `i < 3` yang dimulai dari 0, isi berjalan untuk 0, 1, 2. Dengan `i <= 3`, angka 3 ikut, jadi ada empat putaran.\n\nKedua, mengira hitungan selalu mulai dari 1 dan naik 1. Lihat nilai awal dan update. Langkahnya bisa `i += 2` atau bahkan turun dengan `i--`.\n\nKetiga, tertukar antara `total += i` dan `total++`. Yang pertama menambahkan nilai `i`. Yang kedua hanya menambah 1, jadi ia menghitung banyaknya putaran. Program di bawah mencetak `12 3`.",
        en: "First, mixing up `<` and `<=`. With `i < 3` starting at 0, the body runs for 0, 1, 2. With `i <= 3`, the number 3 is included, so there are four turns.\n\nSecond, assuming the count always starts at 1 and goes up by 1. Look at the starting value and the update. The step can be `i += 2`, or it can go down with `i--`.\n\nThird, mixing up `total += i` and `total++`. The first adds the value of `i`. The second only adds 1, so it counts the turns. The program below prints `12 3`.",
      },
      code: `let total = 0;
let turns = 0;
for (let i = 3; i <= 5; i++) {
  total += i;
  turns++;
}
console.log(total, turns);`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Saat membaca loop, jawab empat pertanyaan ini. Berapa nilai awalnya? Kapan kondisinya salah? Apa yang berubah di update? Baris mana yang ada di dalam kurung kurawal?\n\nLalu buat tabel kecil: satu baris per iterasi, satu kolom per variabel. Periksa kondisi sebelum mengisi baris baru. Baris setelah loop baru dijalankan sekali, setelah semua putaran selesai.",
        en: "When you read a loop, answer these four questions. What is the starting value? When does the condition become false? What changes in the update? Which lines are inside the braces?\n\nThen make a small table: one row per iteration, one column per variable. Check the condition before you fill in a new row. A line after the loop runs once, after all turns are done.",
      },
    },
  ],
};

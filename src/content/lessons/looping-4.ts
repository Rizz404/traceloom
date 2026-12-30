import type { Lesson } from "../types";

export const looping4: Lesson = {
  level: "looping-4",
  sections: [
    {
      title: { id: "Loop di dalam loop", en: "A loop inside a loop" },
      body: {
        id: "Bayangkan jam. Jarum menit berputar penuh dulu, baru jarum jam maju satu angka. Setelah itu jarum menit mulai lagi dari nol.\n\nNested loop bekerja sama. Loop luar mengatur putaran besar. Untuk setiap putaran luar, loop dalam berjalan dari awal sampai selesai. Cara ini cocok untuk data berbentuk baris dan kolom, atau untuk memeriksa pasangan.\n\nDi program ini ada 2 putaran luar dan 3 putaran dalam, jadi baris 3 berjalan 2 × 3 = 6 kali.",
        en: "Think of a clock. The minute hand goes all the way round, and only then does the hour hand move one number. After that the minute hand starts again from zero.\n\nNested loops work the same way. The outer loop drives the big turns. For each outer turn, the inner loop runs from start to finish. This suits data with rows and columns, or checking pairs.\n\nThis program has 2 outer turns and 3 inner turns, so line 3 runs 2 × 3 = 6 times.",
      },
      code: `for (let hour = 1; hour <= 2; hour++) {
  for (let part = 1; part <= 3; part++) {
    console.log(hour, part);
  }
}`,
    },
    {
      title: { id: "Urutan langkahnya", en: "The order of steps" },
      body: {
        id: "Pertama, loop luar membuat variabelnya dan memeriksa kondisi. Lalu program masuk ke loop dalam, yang membuat variabelnya sendiri.\n\nLoop dalam berulang sampai kondisinya salah. Selama itu variabel luar tidak berubah. Setelah loop dalam selesai, baris di bawahnya berjalan, lalu update loop luar.\n\nPada putaran luar berikutnya, inisialisasi loop dalam dijalankan lagi. Jadi penghitung dalam selalu kembali ke nilai awal.",
        en: "First, the outer loop creates its variable and checks its condition. Then the program enters the inner loop, which creates its own variable.\n\nThe inner loop repeats until its condition is false. During that time the outer variable does not change. After the inner loop ends, the lines below it run, and then the outer update.\n\nOn the next outer turn, the initialization of the inner loop runs again. So the inner counter always goes back to its starting value.",
      },
    },
    {
      title: { id: "Trace per baris", en: "Trace row by row" },
      body: {
        id: "Batas loop dalam boleh bergantung pada variabel luar. Di baris 3, `j` berjalan selama `j <= row`, jadi tiap baris punya panjang berbeda.\n\nBaris 2 membuat `stars` kosong di setiap putaran luar. Saat `row` 1, baris 4 berjalan sekali dan baris 6 mencetak `*`. Saat `row` 2, hasilnya `**`. Saat `row` 3, hasilnya `***`.\n\nTrace paling mudah dilakukan per baris: tulis nilai variabel luar, daftar semua nilai variabel dalam, lalu catat hasilnya. Setelah itu baru pindah ke baris berikutnya.",
        en: "The limit of the inner loop may depend on the outer variable. On line 3, `j` runs while `j <= row`, so every row has a different length.\n\nLine 2 makes `stars` empty on every outer turn. When `row` is 1, line 4 runs once and line 6 prints `*`. When `row` is 2, the result is `**`. When `row` is 3, the result is `***`.\n\nThe easiest way to trace is row by row: write the outer value, list every inner value, then note the result. Only then move to the next row.",
      },
      code: `for (let row = 1; row <= 3; row++) {
  let stars = "";
  for (let j = 1; j <= row; j++) {
    stars += "*";
  }
  console.log(stars);
}`,
    },
    {
      title: { id: "Di mana accumulator dibuat", en: "Where the accumulator is created" },
      body: {
        id: "Letak deklarasi menentukan kapan sebuah variabel diulang dari awal. `all` dibuat di luar kedua loop, jadi ia terus bertambah. `rowSum` dibuat di dalam loop luar, jadi ia kembali ke 0 di setiap baris.\n\nBaris pertama menjumlahkan 1 dan 2, jadi `rowSum` 3 dan `all` 3. Baris kedua menjumlahkan 2 dan 4, jadi `rowSum` 6 dan `all` 9.",
        en: "Where you declare a variable decides when it restarts. `all` is created outside both loops, so it keeps growing. `rowSum` is created inside the outer loop, so it goes back to 0 on every row.\n\nThe first row adds 1 and 2, so `rowSum` is 3 and `all` is 3. The second row adds 2 and 4, so `rowSum` is 6 and `all` is 9.",
      },
      code: `let all = 0;
for (let i = 1; i <= 2; i++) {
  let rowSum = 0;
  for (let j = 1; j <= 2; j++) {
    rowSum += i * j;
  }
  all += rowSum;
  console.log(rowSum, all);
}`,
    },
    {
      title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
      body: {
        id: "Kesalahan yang sering terjadi: mengira kedua variabel naik bersamaan, lupa bahwa penghitung dalam diulang, dan menganggap loop dalam selalu sama panjang padahal batasnya memakai variabel luar.\n\nPerhatikan juga `break`. Di dalam loop dalam, `break` hanya menghentikan loop dalam. Loop luar tetap berjalan.\n\nRingkasnya: selesaikan loop dalam dulu, ulang penghitungnya di setiap putaran luar, dan periksa di mana setiap variabel dibuat. Untuk menghitung total putaran, jumlahkan putaran dalam dari setiap baris.",
        en: "Common mistakes: thinking both variables go up together, forgetting that the inner counter restarts, and assuming the inner loop always has the same length when its limit uses the outer variable.\n\nAlso watch `break`. Inside the inner loop, `break` only stops the inner loop. The outer loop keeps going.\n\nIn short: finish the inner loop first, restart its counter on every outer turn, and check where each variable is created. To count all turns, add up the inner turns of every row.",
      },
    },
  ],
};

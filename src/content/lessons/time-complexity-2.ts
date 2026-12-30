import type { Lesson } from "../types";

export const timeComplexity2: Lesson = {
  level: "time-complexity-2",
  sections: [
    {
      title: { id: "Saat batas loop ikut berubah", en: "When the loop limit changes" },
      body: {
        id: `Bayangkan kamu menyusun kursi berbentuk tangga. Baris pertama 1 kursi, baris kedua 2 kursi, dan seterusnya. Kamu tidak bisa mengalikan jumlah baris dengan satu angka, karena setiap baris berbeda.

Loop juga bisa begitu. Di program ini batas loop dalam adalah \`i\`, yaitu variabel loop luar. Saat \`i\` = 1, baris 4 berjalan 1 kali. Saat \`i\` = 2, ia berjalan 2 kali. Untuk \`n\` = 4, totalnya 1 + 2 + 3 + 4 = 10.

Secara umum 1 + 2 + ... + n = \`n(n+1)/2\`. Cek dengan \`n\` = 4: 4 × 5 / 2 = 10. Jumlahnya sekitar setengah dari n², tetapi saat \`n\` dua kali lipat, jumlahnya tetap mendekati empat kali lipat. Jadi pertumbuhannya kuadratik.`,
        en: `Imagine you set out chairs like stairs. The first row has 1 chair, the second row has 2 chairs, and so on. You cannot multiply the number of rows by one number, because every row is different.

Loops can be like that too. In this program the limit of the inner loop is \`i\`, the variable of the outer loop. When \`i\` = 1, line 4 runs once. When \`i\` = 2, it runs twice. For \`n\` = 4, the total is 1 + 2 + 3 + 4 = 10.

In general 1 + 2 + ... + n = \`n(n+1)/2\`. Check with \`n\` = 4: 4 × 5 / 2 = 10. The count is about half of n², but when \`n\` doubles, the count still gets close to four times larger. So the growth is quadratic.`,
      },
      code: `const n = 4;
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= i; j++) {
    console.log(i, j);
  }
}`,
    },
    {
      title: { id: "Langkah yang lebih besar", en: "Bigger steps" },
      body: {
        id: `Tidak semua loop naik satu per satu. Dengan \`i += 2\` dan \`i\` mulai dari 0 selama \`i < n\`, nilai \`i\` adalah 0, 2, 4, dan seterusnya. Untuk \`n\` = 7 ada 4 putaran, untuk \`n\` = 8 juga 4 putaran.

Jumlahnya adalah \`n/2\` dibulatkan ke atas. Pertumbuhannya tetap linear, karena \`n\` yang dua kali lipat memberi putaran sekitar dua kali lipat.`,
        en: `Not every loop goes up by one. With \`i += 2\`, \`i\` starting at 0 and \`i < n\`, the values of \`i\` are 0, 2, 4 and so on. For \`n\` = 7 there are 4 turns, and for \`n\` = 8 there are also 4 turns.

The count is \`n/2\` rounded up. The growth is still linear, because twice the \`n\` gives about twice the turns.`,
      },
    },
    {
      title: { id: "Membagi dua", en: "Halving" },
      body: {
        id: `Sekarang bayangkan mencari halaman di buku dengan terus membuang setengahnya. Buku yang dua kali lebih tebal hanya butuh satu langkah tambahan.

Di program ini \`x\` bernilai 20, 10, 5, 2, lalu 1. Baris 3 berjalan 4 kali, yaitu untuk 20, 10, 5, dan 2. Saat \`x\` = 1, kondisi salah.

Banyaknya pembagian ini ditulis \`floor(log n)\`. Di sini \`log\` basis 2: berapa kali 2 harus dikalikan untuk mencapai \`n\`. \`floor\` membulatkan ke bawah. log 20 sekitar 4,3, jadi hasilnya 4.

Perhatikan kondisinya. Kalau kondisinya \`x >= 1\`, angka 1 ikut dihitung dan jumlahnya \`floor(log n) + 1\`. Loop yang mengalikan dua, misalnya 1, 2, 4, 8 selama \`i <= n\`, juga berjalan \`floor(log n) + 1\` kali. Pertumbuhan ini disebut logaritmik.`,
        en: `Now imagine you search for a page in a book by throwing away half of it again and again. A book twice as thick needs only one more step.

In this program \`x\` is 20, 10, 5, 2 and then 1. Line 3 runs 4 times, for 20, 10, 5 and 2. When \`x\` = 1, the condition is false.

This number of divisions is written \`floor(log n)\`. Here \`log\` is base 2: how many times 2 must be multiplied to reach \`n\`. \`floor\` rounds down. log 20 is about 4.3, so the result is 4.

Watch the condition. With \`x >= 1\`, the number 1 is counted too and the count is \`floor(log n) + 1\`. A loop that doubles, such as 1, 2, 4, 8 while \`i <= n\`, also runs \`floor(log n) + 1\` times. This growth is called logarithmic.`,
      },
      code: `let x = 20;
while (x > 1) {
  console.log(x);
  x = Math.floor(x / 2);
}`,
    },
    {
      title: { id: "Halving di dalam loop", en: "Halving inside a loop" },
      body: {
        id: `Kalau loop yang membagi dua berada di dalam loop linear, kalikan keduanya. Loop luar berjalan \`n\` kali. Setiap kali, loop dalam berjalan \`floor(log n)\` kali. Totalnya \`n * floor(log n)\`.

Untuk \`n\` = 8 hasilnya 8 × 3 = 24. Pola ini disebut n log n. Ia tumbuh lebih cepat daripada linear, tetapi jauh lebih lambat daripada kuadratik. Untuk \`n\` = 1024: linear 1024, n log n 10240, sedangkan n² sekitar satu juta.`,
        en: `When a halving loop sits inside a linear loop, multiply the two. The outer loop runs \`n\` times. Each time, the inner loop runs \`floor(log n)\` times. The total is \`n * floor(log n)\`.

For \`n\` = 8 that is 8 × 3 = 24. This pattern is called n log n. It grows faster than linear, but much slower than quadratic. For \`n\` = 1024: linear is 1024, n log n is 10240, and n² is about a million.`,
      },
    },
    {
      title: { id: "Checklist", en: "Checklist" },
      body: {
        id: `Lihat bagaimana variabel loop berubah. Ditambah angka tetap berarti linear. Dikali atau dibagi angka tetap berarti logaritmik.

Lalu lihat batas loop dalam. Kalau batasnya mengikuti variabel luar, jumlahkan baris demi baris, jangan langsung mengalikan. Terakhir, uji rumusmu dengan \`n\` kecil, termasuk \`n\` = 1 dan \`n\` yang bukan pangkat dua.`,
        en: `Look at how the loop variable changes. Adding a fixed number means linear. Multiplying or dividing by a fixed number means logarithmic.

Then look at the limit of the inner loop. If it follows the outer variable, add up row by row instead of multiplying right away. Last, test your formula with a small \`n\`, including \`n\` = 1 and an \`n\` that is not a power of two.`,
      },
    },
  ],
};

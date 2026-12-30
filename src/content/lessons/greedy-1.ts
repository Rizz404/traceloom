import type { Lesson } from "../types";

export const greedy1: Lesson = {
  level: "greedy-1",
  sections: [
    {
      title: { id: "Pilih yang terbaik sekarang", en: "Take the best for now" },
      body: {
        id: "Bayangkan kasir yang menyiapkan uang kembalian. Ia mengambil pecahan terbesar yang masih muat, lalu mengulanginya untuk sisanya. Ia tidak pernah kembali mengubah pilihan.\n\nItulah greedy. Di setiap langkah, algoritma mengambil pilihan yang terlihat paling baik saat ini, memperbarui sisa masalah, lalu lanjut.\n\nCirinya sederhana dan cepat. Biasanya data diurutkan dulu, lalu dilewati sekali. Totalnya O(n log n) karena pengurutan.",
        en: "Picture a cashier preparing change. They take the largest note or coin that still fits, then repeat for the rest. They never go back to change a choice.\n\nThat is greedy. At every step the algorithm takes the choice that looks best right now, updates what is left of the problem, and moves on.\n\nIt is simple and fast. Usually you sort the data first and then pass over it once. The total is O(n log n) because of the sorting.",
      },
    },
    {
      title: { id: "Contoh trace: kembalian", en: "Worked trace: change" },
      body: {
        id: "Program membayar 37 dengan koin 20, 10, 5, dan 1.\n\nKoin 20 muat sekali, sisa 17. Koin 10 muat sekali, sisa 7. Koin 5 muat sekali, sisa 2. Koin 1 dipakai dua kali, sisa 0.\n\nBaris 7 mencetak koin satu per satu, lalu baris 10 mencetak `5` sebagai jumlah koin.",
        en: "The program pays 37 with coins 20, 10, 5 and 1.\n\nThe 20 fits once, leaving 17. The 10 fits once, leaving 7. The 5 fits once, leaving 2. The 1 is used twice, leaving 0.\n\nLine 7 prints the coins one by one, then line 10 prints `5` as the number of coins.",
      },
      code: `let rest = 37;
let used = 0;
for (const coin of [20, 10, 5, 1]) {
  while (rest >= coin) {
    rest -= coin;
    used++;
    console.log(coin);
  }
}
console.log(used);`,
    },
    {
      title: { id: "Greedy tidak selalu benar", en: "Greedy is not always right" },
      body: {
        id: "Ganti koinnya menjadi 4, 3, dan 1, lalu bayar 6. Greedy mengambil 4, 1, 1. Jawaban terbaik adalah 3, 3. Satu contoh seperti ini sudah cukup untuk membuktikan sebuah aturan greedy salah.\n\nSebaliknya, mencoba beberapa contoh yang berhasil tidak membuktikan aturan itu benar. Kamu butuh alasan yang berlaku untuk semua input, biasanya dengan menunjukkan bahwa pilihan greedy bisa ditukar ke dalam jawaban optimal tanpa merugikan.\n\nBarang yang boleh dipecah cocok untuk greedy. Barang yang harus utuh sering tidak cocok, karena sisa ruang bisa terbuang.",
        en: "Change the coins to 4, 3 and 1, then pay 6. Greedy takes 4, 1, 1. The best answer is 3, 3. One example like this is enough to prove a greedy rule wrong.\n\nIn contrast, a few examples that work do not prove a rule right. You need a reason that holds for every input, usually by showing that the greedy choice can be swapped into an optimal answer without making it worse.\n\nItems that can be split suit greedy. Items that must stay whole often do not, because room can be left over.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Tanyakan tiga hal sebelum memakai greedy. Apa yang dipilih di setiap langkah? Berdasarkan urutan apa? Kenapa pilihan itu tidak pernah merusak jawaban akhir? Coba cari contoh yang mematahkan aturanmu, terutama input kecil dengan nilai yang hampir sama. Kalau tidak bisa menjawab pertanyaan ketiga, mungkin kamu perlu cara lain yang memeriksa lebih banyak kemungkinan.\n\nContoh lain adalah membeli barang sebanyak mungkin dengan uang terbatas. Setiap barang dihitung satu, jadi yang termurah diambil lebih dulu. Begitu barang termurah berikutnya tidak muat, semua barang yang lebih mahal juga tidak muat, sehingga kamu boleh berhenti. Saat menelusuri, catat sisa uang dan jumlah barang setelah setiap pilihan. Dengan catatan itu, kamu bisa melihat di langkah mana loop berhenti.",
        en: "Ask three things before you use greedy. What do you pick at each step? By which order? Why does that pick never ruin the final answer? Try to find an example that breaks your rule, especially small inputs with values that are close together. If you cannot answer the third question, you may need another method that checks more possibilities.\n\nAnother example is buying as many items as possible with limited money. Every item counts as one, so the cheapest goes first. Once the next cheapest item does not fit, no more expensive item fits either, so you may stop. When you trace, note the money left and the number of items after every choice. With those notes you can see at which step the loop stops.",
      },
    },
  ],
};

import type { Lesson } from "../types";

export const insertionSort1: Lesson = {
  level: "insertion-sort-1",
  sections: [
    {
      title: { id: "Seperti menyusun kartu di tangan", en: "Like sorting cards in your hand" },
      body: {
        id: "Saat menerima kartu satu per satu, kamu menyelipkan setiap kartu baru ke tempat yang pas di antara kartu yang sudah urut. Kartu yang lebih besar bergeser ke kanan untuk memberi ruang.\n\nInsertion sort bekerja sama persis. Elemen pertama dianggap sudah terurut. Mulai dari index 1, setiap elemen disisipkan ke bagian kiri.\n\nBagian kiri selalu terurut, tetapi belum final. Elemen yang datang nanti masih bisa menyelip di depan.",
        en: "When you get cards one at a time, you slide each new card into the right place among the cards that are already in order. Larger cards move right to make room.\n\nInsertion sort works exactly like that. The first element counts as sorted. From index 1 on, each element is inserted into the left part.\n\nThe left part is always sorted, but not final. A later element can still slip in front.",
      },
    },
    {
      title: { id: "Geser, lalu sisipkan", en: "Shift, then insert" },
      body: {
        id: "Simpan elemen baru di `key`. Variabel `j` berjalan ke kiri. Selama `a[j]` lebih besar dari `key`, salin `a[j]` satu posisi ke kanan.\n\nSaat loop berhenti, tempat untuk `key` ada di `j + 1`. Kondisi `j >= 0` diperiksa lebih dulu supaya kita tidak membaca di luar array.",
        en: "Store the new element in `key`. The variable `j` walks to the left. While `a[j]` is larger than `key`, copy `a[j]` one position to the right.\n\nWhen the loop stops, the place for `key` is `j + 1`. The condition `j >= 0` is checked first so that we do not read outside the array.",
      },
    },
    {
      title: { id: "Contoh trace", en: "Worked trace" },
      body: {
        id: "Array awalnya `[5, 7, 2]`.\n\nUntuk `i = 1`, `key` adalah 7. Karena 5 tidak lebih besar, tidak ada yang bergeser.\n\nUntuk `i = 2`, `key` adalah 2. Baris 6 menyalin 7 ke kanan, menghasilkan `[5, 7, 7]`. Lalu 5 disalin, menghasilkan `[5, 5, 7]`. Sekarang `j` bernilai -1, jadi loop berhenti. Baris 9 menaruh 2 di index 0.\n\nOutputnya `5,7,2`, lalu `2,5,7`.",
        en: "The array starts as `[5, 7, 2]`.\n\nFor `i = 1`, `key` is 7. Since 5 is not larger, nothing shifts.\n\nFor `i = 2`, `key` is 2. Line 6 copies 7 to the right, giving `[5, 7, 7]`. Then 5 is copied, giving `[5, 5, 7]`. Now `j` is -1, so the loop stops. Line 9 puts 2 at index 0.\n\nThe output is `5,7,2`, then `2,5,7`.",
      },
      code: `const a = [5, 7, 2];
for (let i = 1; i < a.length; i++) {
  const key = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] > key) {
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = key;
  console.log(a.join(","));
}`,
    },
    {
      title: { id: "Biaya", en: "Cost" },
      body: {
        id: "Kalau input sudah terurut, inner loop langsung berhenti setiap kali. Totalnya O(n). Kalau input hampir terurut, hanya sedikit pergeseran, sehingga tetap cepat.\n\nKalau input terbalik, setiap elemen melewati semua elemen di kirinya, sehingga waktunya O(n²). Memori tambahannya O(1). Dengan `>`, insertion sort juga stable: nilai yang sama tidak saling melewati.",
        en: "If the input is sorted, the inner loop stops at once every time. The total is O(n). If the input is almost sorted, there are few shifts, so it stays fast.\n\nIf the input is reversed, every element passes all elements on its left, so the time is O(n²). The extra memory is O(1). With `>`, insertion sort is also stable: equal values do not pass each other.",
      },
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Jangan lupa menyimpan `key` sebelum menggeser, karena `a[i]` akan tertimpa. Tulis `key` di `j + 1`, bukan di `j`. Dan ingat bahwa selama pergeseran, sebuah nilai muncul dua kali. Itu normal.\n\nSaat menelusuri, tulis `key` di samping array, terpisah dari elemen lain. Lalu untuk setiap pergeseran, salin baris array yang baru. Kamu akan melihat satu slot yang berisi nilai kembar berjalan ke kiri. Slot itulah tempat `key` berakhir saat loop berhenti. Setelah itu, cek bahwa bagian dari index 0 sampai `i` sudah terurut.",
        en: "Do not forget to save `key` before shifting, because `a[i]` gets overwritten. Write `key` at `j + 1`, not at `j`. And remember that during shifting one value appears twice. That is normal.\n\nWhen you trace, write `key` next to the array, apart from the other elements. Then copy the new array for every shift. You will see one slot with a doubled value walk to the left. That slot is where `key` ends up when the loop stops. After that, check that the part from index 0 to `i` is sorted.",
      },
    },
  ],
};

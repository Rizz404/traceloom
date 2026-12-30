import type { Lesson } from "../types";

export const slidingWindow1: Lesson = {
  level: "sliding-window-1",
  sections: [
    {
      title: { id: "Jendela yang bergeser", en: "A window that slides" },
      body: {
        id: "Bayangkan kamu duduk di kereta dan melihat deretan rumah lewat jendela. Saat kereta maju, satu rumah baru muncul di depan dan satu rumah lama hilang di belakang. Rumah di tengah tetap terlihat.\n\nSliding window memakai ide yang sama untuk subarray, yaitu elemen yang berurutan. Pada fixed window, ukurannya selalu `k`. Contoh pertanyaannya: berapa jumlah terbesar dari 3 angka berurutan?\n\nCara polos menjumlahkan ulang setiap window dari awal. Untuk `n` elemen ada `n - k + 1` window, dan tiap window butuh `k` langkah. Totalnya bisa sebesar O(n * k).",
        en: "Picture yourself on a train, watching a row of houses through the window. As the train moves, one new house appears in front and one old house disappears behind. The houses in the middle stay visible.\n\nA sliding window uses the same idea for subarrays, which are consecutive elements. In a fixed window the size is always `k`. An example question: what is the largest sum of 3 consecutive numbers?\n\nThe plain way adds up every window from scratch. For `n` elements there are `n - k + 1` windows, and each one takes `k` steps. The total can be as large as O(n * k).",
      },
    },
    {
      title: { id: "Cukup dua operasi", en: "Only two operations" },
      body: {
        id: "Dua window yang bersebelahan hampir sama. Bedanya hanya satu elemen yang masuk dan satu elemen yang keluar.\n\nJadi hitung jumlah window pertama sekali. Untuk setiap geseran, tambahkan `nums[right]` dan kurangi `nums[right - k]`. Di sini `right` adalah index ujung kanan yang baru.\n\nWindow pertama butuh `k` langkah, lalu setiap geseran butuh waktu tetap. Totalnya O(n), berapa pun `k`. Memori tambahannya O(1), karena kita hanya menyimpan jumlah dan jawaban terbaik.",
        en: "Two neighboring windows are almost the same. The only difference is one element coming in and one going out.\n\nSo compute the sum of the first window once. For every slide, add `nums[right]` and subtract `nums[right - k]`. Here `right` is the index of the new right end.\n\nThe first window takes `k` steps, and every slide takes constant time. The total is O(n), whatever `k` is. The extra memory is O(1), because we store only the sum and the best answer.",
      },
    },
    {
      title: { id: "Telusuri satu program", en: "Trace one program" },
      body: {
        id: "Pada program ini `k` bernilai 2. Baris 2 mengisi `sum` dengan window pertama, yaitu 2 + 6 = 8. Baris 3 menyalinnya ke `best`.\n\nSaat `right` bernilai 2, baris 5 menambahkan 1 dan mengurangi 2, jadi `sum` menjadi 7. Saat `right` bernilai 3, masuk 9 dan keluar 6, jadi `sum` menjadi 10. Saat `right` bernilai 4, masuk 3 dan keluar 1, jadi `sum` menjadi 12.\n\nBaris 6 menyimpan jumlah terbesar. Program mencetak 12.",
        en: "In this program `k` is 2. Line 2 fills `sum` with the first window, 2 + 6 = 8. Line 3 copies it into `best`.\n\nWhen `right` is 2, line 5 adds 1 and subtracts 2, so `sum` becomes 7. When `right` is 3, 9 comes in and 6 goes out, so `sum` becomes 10. When `right` is 4, 3 comes in and 1 goes out, so `sum` becomes 12.\n\nLine 6 keeps the largest sum. The program prints 12.",
      },
      code: `const nums = [2, 6, 1, 9, 3];
let sum = nums[0] + nums[1];
let best = sum;
for (let right = 2; right < nums.length; right++) {
  sum += nums[right] - nums[right - 2];
  best = Math.max(best, sum);
}
console.log(best);`,
    },
    {
      title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
      body: {
        id: "Pertama, salah mengambil elemen yang keluar. Yang keluar adalah index `right - k`, bukan `right - k + 1`.\n\nKedua, memulai `best` dari 0. Kalau semua angka negatif, 0 lebih besar dari semua window, padahal tidak ada window berjumlah 0. Mulai dari jumlah window pertama.\n\nKetiga, lupa kasus `k` lebih besar dari panjang array. Di situ tidak ada window sama sekali, jadi tentukan apa yang harus dikembalikan.",
        en: "First, taking the wrong leaving element. The one that leaves is at index `right - k`, not `right - k + 1`.\n\nSecond, starting `best` at 0. When all numbers are negative, 0 beats every window, yet no window adds up to 0. Start from the sum of the first window.\n\nThird, forgetting the case where `k` is larger than the array. There is no window at all, so decide what to return.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Pakai fixed window saat soal menyebut ukuran yang tetap dan elemen yang berurutan. Hitung window pertama, geser dengan satu masuk dan satu keluar, lalu perbarui jawaban setelah window berukuran `k`.",
        en: "Use a fixed window when the problem gives a set size and consecutive elements. Compute the first window, slide with one in and one out, and update the answer once the window has size `k`.",
      },
    },
  ],
};

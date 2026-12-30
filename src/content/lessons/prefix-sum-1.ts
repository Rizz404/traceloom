import type { Lesson } from "../types";

export const prefixSum1: Lesson = {
  level: "prefix-sum-1",
  sections: [
    {
      title: { id: "Penunjuk jarak di jalan", en: "Distance markers on a road" },
      body: {
        id: "Di jalan tol ada papan kilometer. Untuk tahu jarak dari kilometer 12 ke kilometer 30, kamu tidak mengukur ulang jalannya. Kamu cukup mengurangkan: 30 - 12 = 18.\n\nPrefix sum membuat papan seperti itu untuk array. Setiap entry menyimpan running total, yaitu jumlah semua elemen sampai titik tertentu. Setelah itu, jumlah bagian mana pun didapat dari satu pengurangan.\n\nIni berguna saat ada banyak pertanyaan tentang jumlah rentang pada array yang sama dan array itu tidak berubah.",
        en: "A highway has kilometer markers. To learn the distance from kilometer 12 to kilometer 30, you do not measure the road again. You just subtract: 30 - 12 = 18.\n\nA prefix sum builds such markers for an array. Each entry stores a running total, the sum of all elements up to a point. After that, the sum of any part takes one subtraction.\n\nThis helps when there are many range sum questions about the same array and the array does not change.",
      },
    },
    {
      title: { id: "Membangun dengan 0 di depan", en: "Building with a leading 0" },
      body: {
        id: "Mulai dengan `prefix = [0]`. Lalu untuk setiap index `i`, tambahkan `prefix[i] + nums[i]`. Panjang `prefix` menjadi `n + 1`.\n\nArtinya `prefix[i]` adalah jumlah `i` elemen pertama. Jumlah dari index `l` sampai `r`, keduanya termasuk, adalah `prefix[r + 1] - prefix[l]`.\n\nAngka 0 di depan membuat rumus itu juga berlaku saat `l` bernilai 0, tanpa kasus khusus.",
        en: "Start with `prefix = [0]`. Then for every index `i`, append `prefix[i] + nums[i]`. The length of `prefix` becomes `n + 1`.\n\nSo `prefix[i]` is the sum of the first `i` elements. The sum from index `l` to `r`, both included, is `prefix[r + 1] - prefix[l]`.\n\nThe leading 0 makes the formula work when `l` is 0 too, with no special case.",
      },
    },
    {
      title: { id: "Telusuri satu program", en: "Trace one program" },
      body: {
        id: "Baris 3 sampai 5 membangun `prefix`. Dari `[0]`, ia menjadi `[0, 3]`, lalu `[0, 3, 4]`, `[0, 3, 4, 8]`, dan `[0, 3, 4, 8, 13]`.\n\nBaris 6 menanyakan index 1 sampai 2, yaitu `prefix[3] - prefix[1]` = 8 - 3 = 5. Cocok dengan 1 + 4.\n\nBaris 7 menanyakan seluruh array, yaitu `prefix[4] - prefix[0]` = 13.",
        en: "Lines 3 to 5 build `prefix`. From `[0]` it becomes `[0, 3]`, then `[0, 3, 4]`, `[0, 3, 4, 8]` and `[0, 3, 4, 8, 13]`.\n\nLine 6 asks for indices 1 to 2, which is `prefix[3] - prefix[1]` = 8 - 3 = 5. That matches 1 + 4.\n\nLine 7 asks for the whole array, `prefix[4] - prefix[0]` = 13.",
      },
      code: `const nums = [3, 1, 4, 5];
const prefix = [0];
for (let i = 0; i < nums.length; i++) {
  prefix.push(prefix[i] + nums[i]);
}
console.log(prefix[3] - prefix[1]);
console.log(prefix[4] - prefix[0]);`,
    },
    {
      title: { id: "Biaya dan pilihan", en: "Cost and choices" },
      body: {
        id: "Membangun `prefix` butuh O(n) waktu dan O(n) memori tambahan. Setiap pertanyaan lalu O(1). Untuk `q` pertanyaan totalnya O(n + q). Tanpa prefix, menjumlahkan ulang bisa mencapai O(n * q).\n\nKalau kamu hanya butuh total yang sedang berjalan, misalnya memantau saldo, satu variabel sudah cukup dan memorinya O(1). Array prefix diperlukan saat total lama dibaca lagi.\n\nKalau isi `nums` diubah, `prefix` menjadi usang dan harus dibangun ulang.",
        en: "Building `prefix` takes O(n) time and O(n) extra memory. Each query is then O(1). For `q` queries the total is O(n + q). Without prefix, adding up again can reach O(n * q).\n\nIf you only need the current total, for example to watch a balance, one variable is enough and the memory is O(1). The prefix array is needed when old totals are read again.\n\nIf `nums` changes, `prefix` is out of date and must be rebuilt.",
      },
    },
    {
      title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
      body: {
        id: "Menulis `prefix[r] - prefix[l]` membuat `nums[r]` tertinggal. Lupa 0 di depan menggeser semua index. Uji rumusmu pada rentang satu elemen, rentang dari index 0, dan seluruh array. Ketiga kasus ini cepat dihitung dengan tangan, jadi kamu bisa membandingkannya dengan hasil program. Kalau salah satu berbeda, periksa index yang kamu pakai di kedua sisi pengurangan.",
        en: "Writing `prefix[r] - prefix[l]` leaves out `nums[r]`. Forgetting the leading 0 shifts every index. Test your formula on a one element range, a range from index 0 and the whole array. These three cases are quick to add by hand, so you can compare them with the program result. When one differs, check the index you use on each side of the subtraction.",
      },
    },
  ],
};

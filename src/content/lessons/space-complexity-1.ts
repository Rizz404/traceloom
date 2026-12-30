import type { Lesson } from "../types";

export const spaceComplexity1: Lesson = {
  level: "space-complexity-1",
  sections: [
    {
      title: { id: "Memori juga punya biaya", en: "Memory has a cost too" },
      body: {
        id: `Bayangkan kamu memasak. Bahan yang dibawakan tamu adalah input. Meja kerja, mangkuk, dan wadah yang kamu ambil sendiri adalah memori tambahan. Kita ingin tahu berapa banyak wadah yang dibutuhkan saat bahannya semakin banyak.

Space complexity membahas bagaimana pemakaian memori tumbuh saat ukuran input \`n\` membesar. Di level ini kita menghitung memori tambahan, yaitu yang dibuat program selain input. Output yang dibuat function juga kita hitung.

Kita tidak menghitung byte. Kita menghitung slot: satu variabel angka adalah satu slot, dan setiap elemen list adalah satu slot.`,
        en: `Imagine you are cooking. The ingredients your guests bring are the input. The table, bowls and containers you take out yourself are the extra memory. We want to know how many containers you need when there are more ingredients.

Space complexity is about how memory use grows as the input size \`n\` gets bigger. At this level we count extra memory, which is what the program creates besides the input. Output that a function creates counts too.

We do not count bytes. We count slots: one number variable is one slot, and every element of a list is one slot.`,
      },
    },
    {
      title: { id: "Konstan dan linear", en: "Constant and linear" },
      body: {
        id: `Di program ini \`sum\` di baris 2 dan \`i\` di baris 3 tetap dua variabel, berapa pun \`n\`. Nilainya berubah, tetapi jumlah slotnya tidak. Itu memori konstan.

List \`squares\` berbeda. Baris 9 menambahkan satu elemen di setiap putaran dengan \`push\`, yang menaruh nilai di akhir list. Untuk \`n\` = 4, isinya menjadi [1, 4, 9, 16]. Untuk \`n\` = 1000, isinya 1000 elemen. Memorinya linear.

Kalau kamu hanya butuh totalnya, list itu tidak perlu dibuat. Jumlahkan saja langsung di \`sum\`, dan memorinya kembali konstan.`,
        en: `In this program \`sum\` on line 2 and \`i\` on line 3 stay two variables, whatever \`n\` is. Their values change, but the number of slots does not. That is constant memory.

The list \`squares\` is different. Line 9 adds one element on every turn with \`push\`, which puts a value at the end of a list. For \`n\` = 4 it becomes [1, 4, 9, 16]. For \`n\` = 1000 it holds 1000 elements. Its memory is linear.

If you only need the total, you do not need that list. Add straight into \`sum\`, and the memory is constant again.`,
      },
      code: `const n = 4;
let sum = 0;
for (let i = 1; i <= n; i++) {
  sum += i * i;
}
console.log(sum);
const squares: number[] = [];
for (let i = 1; i <= n; i++) {
  squares.push(i * i);
}
console.log(squares);`,
    },
    {
      title: { id: "Grid tumbuh kuadratik", en: "A grid grows quadratically" },
      body: {
        id: `List bisa berisi list lain. Program ini membuat \`n\` baris, dan setiap baris berisi \`n\` angka. Untuk \`n\` = 3 ada 9 angka. Untuk \`n\` = 100 ada 10000 angka. Memorinya sebanding dengan n².

Ini terjadi karena semua baris tetap disimpan di \`grid\`. Kalau setiap baris dibuang setelah dipakai, hanya satu baris yang hidup pada satu waktu, dan memorinya linear.`,
        en: `A list can hold other lists. This program makes \`n\` rows, and every row holds \`n\` numbers. For \`n\` = 3 there are 9 numbers. For \`n\` = 100 there are 10000 numbers. The memory is in proportion to n².

This happens because every row stays stored in \`grid\`. If each row were thrown away after use, only one row would be alive at a time, and the memory would be linear.`,
      },
      code: `const n = 3;
const grid: number[][] = [];
for (let r = 0; r < n; r++) {
  const row: number[] = [];
  for (let c = 0; c < n; c++) {
    row.push(r + c);
  }
  grid.push(row);
}
console.log(grid);`,
    },
    {
      title: { id: "Puncak, bukan total", en: "Peak, not total" },
      body: {
        id: `Yang penting adalah memori terbanyak yang dipakai pada saat yang sama. Ini disebut memori puncak. Total semua yang pernah dibuat bukan ukurannya.

Misalnya sebuah loop berjalan \`n\` kali, dan setiap putaran membuat list berisi 5 angka yang tidak disimpan lagi setelah putaran selesai. Secara total dibuat 5\`n\` slot, tetapi yang dibutuhkan bersamaan hanya 5. Memori puncaknya konstan.

Sama seperti piring: satu piring yang dicuci lalu dipakai lagi cukup untuk banyak porsi.`,
        en: `What matters is the most memory in use at the same moment. This is called peak memory. The total of everything ever created is not the measure.

Say a loop runs \`n\` times, and every turn makes a list of 5 numbers that is no longer kept after the turn ends. In total 5\`n\` slots are created, but only 5 are needed at the same time. The peak memory is constant.

It is like plates: one plate that you wash and use again is enough for many servings.`,
      },
    },
    {
      title: { id: "Checklist", en: "Checklist" },
      body: {
        id: `Pertama, tentukan apa inputnya dan apa \`n\`. Kedua, cari semua yang dibuat program. Ketiga, tanyakan apakah jumlah slotnya bergantung pada \`n\`. Keempat, cek apakah semuanya hidup bersamaan.

Kesalahan yang sering terjadi: menganggap satu nama list berarti satu slot, ikut menghitung input sebagai memori tambahan, dan menyamakan memori dengan waktu. Loop yang panjang bisa saja hanya memakai memori konstan.`,
        en: `First, decide what the input is and what \`n\` is. Second, find everything the program creates. Third, ask whether the number of slots depends on \`n\`. Fourth, check whether all of it is alive at the same time.

Common mistakes: thinking that one list name means one slot, counting the input as extra memory, and treating memory like time. A long loop can still use only constant memory.`,
      },
    },
  ],
};

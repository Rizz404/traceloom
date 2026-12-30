import type { Lesson } from "../types";

export const cases1: Lesson = {
  level: "cases-1",
  sections: [
    {
      title: { id: "Ukuran sama, nasib berbeda", en: "Same size, different luck" },
      body: {
        id: "Kamu mencari satu kartu di tumpukan 50 kartu, satu per satu dari atas. Kalau beruntung, kartunya paling atas. Kalau sial, ada di paling bawah. Tumpukannya sama besar, tetapi kerjamu jauh berbeda.\n\nProgram juga begitu. Untuk ukuran `n` yang sama, best case adalah input yang membuat kerja paling sedikit. Worst case membuat kerja paling banyak. Average case adalah rata-rata kerja menurut suatu anggapan tentang input.\n\nBest case bukan berarti `n` kecil. `n` ditahan tetap, yang berubah isi inputnya.",
        en: "You look for one card in a pile of 50, one by one from the top. With luck the card is on top. Without it, the card is at the bottom. The pile is the same size, but your work is very different.\n\nPrograms are like that too. For the same size `n`, the best case is the input that causes the least work. The worst case causes the most. The average case is the mean work under an assumption about the inputs.\n\nThe best case does not mean a small `n`. `n` stays fixed, and what changes is the content of the input.",
      },
    },
    {
      title: { id: "Linear search langkah demi langkah", en: "Linear search step by step" },
      body: {
        id: "Linear search memeriksa elemen dari depan sampai target ketemu atau array habis. Di program ini `items` berisi 4 angka.\n\nMencari 7: baris 5 langsung cocok, jadi 1 perbandingan. Itu best case. Mencari 4: gagal tiga kali, lalu cocok pada elemen keempat, jadi 4 perbandingan. Mencari 5: tidak ada yang cocok, loop habis, juga 4 perbandingan. Dua yang terakhir adalah worst case.\n\nOutputnya 1, 4, lalu 4. Secara umum best case 1 perbandingan, yaitu `O(1)`, dan worst case `n` perbandingan, yaitu `O(n)`.",
        en: "Linear search checks elements from the front until the target is found or the array ends. In this program `items` holds 4 numbers.\n\nSearching for 7: line 5 matches at once, so 1 comparison. That is the best case. Searching for 4: three misses, then a match on the fourth element, so 4 comparisons. Searching for 5: nothing matches and the loop ends, also 4 comparisons. The last two are worst cases.\n\nThe output is 1, 4, then 4. In general the best case is 1 comparison, which is `O(1)`, and the worst case is `n` comparisons, which is `O(n)`.",
      },
      code: `function steps(items: number[], target: number): void {
  let count = 0;
  for (const item of items) {
    count++;
    if (item === target) break;
  }
  console.log(count);
}
const items = [7, 3, 9, 4];
steps(items, 7);
steps(items, 4);
steps(items, 5);`,
    },
    {
      title: { id: "Average case butuh anggapan", en: "The average case needs an assumption" },
      body: {
        id: "Rata-rata tidak bisa dihitung tanpa tahu input mana yang sering muncul. Misalnya kita anggap target pasti ada dan setiap posisi sama mungkinnya. Untuk `n` elemen, rata-ratanya `(1 + 2 + ... + n) / n = (n + 1) / 2`.\n\nProgram ini menghitungnya untuk `n` = 5: `(1 + 2 + 3 + 4 + 5) / 5 = 3`.\n\nKalau target sering tidak ada, rata-ratanya naik mendekati `n`. Anggapan berubah, hasil berubah. Dengan anggapan pertama, pertumbuhannya tetap `O(n)`.",
        en: "You cannot compute an average without knowing which inputs show up often. Say we assume the target is always present and every position is equally likely. For `n` elements, the average is `(1 + 2 + ... + n) / n = (n + 1) / 2`.\n\nThis program computes it for `n` = 5: `(1 + 2 + 3 + 4 + 5) / 5 = 3`.\n\nIf the target is often missing, the average moves up toward `n`. Change the assumption and the result changes. Under the first assumption, the growth is still `O(n)`.",
      },
      code: `const n = 5;
let total = 0;
for (let position = 1; position <= n; position++) {
  total += position;
}
console.log(total / n);`,
    },
    {
      title: { id: "Case bukan Big O", en: "A case is not Big O" },
      body: {
        id: "Case dan Big O menjawab pertanyaan berbeda. Case menjawab: input mana yang dibahas? Big O menjawab: seberapa cepat kerja bertambah, sebagai batas atas?\n\nJadi kamu bisa bilang best case linear search `O(1)`, average case `O(n)`, dan worst case `O(n)`. Big O tidak otomatis berarti worst case, walaupun orang sering memakainya begitu.",
        en: "Cases and Big O answer different questions. A case answers: which inputs are we talking about? Big O answers: how fast does the work grow, as an upper bound?\n\nSo you can say the best case of linear search is `O(1)`, the average case is `O(n)`, and the worst case is `O(n)`. Big O does not automatically mean worst case, although people often use it that way.",
      },
    },
    {
      title: { id: "Checklist", en: "Checklist" },
      body: {
        id: "Tetapkan `n`, lalu pilih apa yang dihitung. Cari input yang membuat program berhenti paling cepat dan paling lambat. Untuk rata-rata, tulis anggapanmu dulu.\n\nKesalahan umum: menyebut array kosong sebagai best case, lupa target yang tidak ada, dan menganggap program tanpa `break` atau `return` di tengah punya best case yang lebih cepat. Kalau loop selalu berjalan sampai habis, semua case sama.",
        en: "Fix `n`, then pick what you count. Find the input that makes the program stop soonest and latest. For an average, write your assumption first.\n\nCommon mistakes: calling the empty array the best case, forgetting the missing target, and thinking a program with no early `break` or `return` has a faster best case. If the loop always runs to the end, all cases are the same.",
      },
    },
  ],
};

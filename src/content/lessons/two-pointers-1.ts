import type { Lesson } from "../types";

export const twoPointers1: Lesson = {
  level: "two-pointers-1",
  sections: [
    {
      title: { id: "Dua penunjuk dari ujung", en: "Two markers from the ends" },
      body: {
        id: `Bayangkan dua orang memeriksa rak buku, satu mulai dari kiri dan satu dari kanan. Mereka berjalan saling mendekat dan berhenti saat bertemu.

Di program, "pointer" di sini hanyalah variabel berisi indeks. \`left\` mulai dari 0 dan \`right\` dari \`xs.length - 1\`. Setiap putaran, satu atau keduanya bergerak ke tengah. Loop berjalan selama \`left < right\`.

Karena setiap putaran mempersempit jarak, paling banyak ada sekitar \`n\` putaran.`,
        en: `Imagine two people checking a bookshelf, one starting from the left and one from the right. They walk toward each other and stop when they meet.

In a program, a "pointer" here is just a variable that holds an index. \`left\` starts at 0 and \`right\` at \`xs.length - 1\`. Every turn, one or both move toward the middle. The loop runs while \`left < right\`.

Since every turn narrows the gap, there are at most about \`n\` turns.`,
      },
    },
    {
      title: { id: "Membalik array di tempat", en: "Reversing an array in place" },
      body: {
        id: `Untuk membalik array, tukar kedua ujung, lalu geser keduanya. Variabel \`temp\` menyimpan nilai kiri supaya tidak hilang saat ditimpa.

Pada [1, 2, 3, 4], putaran pertama menukar 1 dan 4. Putaran kedua menukar 2 dan 3. Lalu \`left\` = 2 dan \`right\` = 1, sehingga loop berhenti. Memori tambahannya O(1), karena tidak ada array baru.`,
        en: `To reverse an array, swap the two ends and then move both. The variable \`temp\` keeps the left value so it is not lost when overwritten.

For [1, 2, 3, 4] the first turn swaps 1 and 4. The second turn swaps 2 and 3. Then \`left\` = 2 and \`right\` = 1, so the loop stops. The extra memory is O(1), because there is no new array.`,
      },
      code: `const xs = [1, 2, 3, 4];
let left = 0;
let right = xs.length - 1;
while (left < right) {
  const temp = xs[left];
  xs[left] = xs[right];
  xs[right] = temp;
  left++;
  right--;
}
console.log(xs);`,
    },
    {
      title: { id: "Pasangan pada array urut", en: "A pair in a sorted array" },
      body: {
        id: `Kita mencari dua nilai berjumlah 10 di [1, 3, 5, 7, 12]. Mulai dengan 1 + 12 = 13. Terlalu besar. Pasangan lain dengan 12 pasti lebih besar lagi, jadi 12 dibuang dengan \`right--\`.

Lalu 1 + 7 = 8. Terlalu kecil. Pasangan lain dengan 1 pasti lebih kecil lagi, jadi 1 dibuang dengan \`left++\`. Lalu 3 + 7 = 10, ketemu.

Setiap langkah membuang satu elemen dengan alasan yang pasti, jadi tidak ada pasangan yang terlewat. Waktunya O(n). Memeriksa semua pasangan butuh O(n²). Alasan ini hanya berlaku kalau array urut naik.`,
        en: `We look for two values that add up to 10 in [1, 3, 5, 7, 12]. Start with 1 + 12 = 13. Too large. Any other pair with 12 is larger still, so 12 is dropped with \`right--\`.

Then 1 + 7 = 8. Too small. Any other pair with 1 is smaller still, so 1 is dropped with \`left++\`. Then 3 + 7 = 10, found.

Every step drops one element for a certain reason, so no pair is missed. The time is O(n). Checking all pairs takes O(n²). This reasoning holds only when the array is sorted in ascending order.`,
      },
      code: `const xs = [1, 3, 5, 7, 12];
let left = 0;
let right = xs.length - 1;
while (left < right) {
  const sum = xs[left] + xs[right];
  if (sum === 10) break;
  if (sum < 10) left++;
  else right--;
}
console.log(xs[left], xs[right]);`,
    },
    {
      title: { id: "Kalau tidak ketemu", en: "When nothing is found" },
      body: {
        id: `Jika loop berhenti karena \`left\` bertemu \`right\`, tidak ada pasangan. Jangan membaca \`xs[left]\` dan \`xs[right]\` sebagai jawaban dalam kasus itu. Di dalam function, \`return true\` saat ketemu dan \`return false\` setelah loop.

Dua nilai yang sama boleh berpasangan asal posisinya berbeda, misalnya dua angka 5 untuk target 10.`,
        en: `If the loop stops because \`left\` meets \`right\`, there is no pair. Do not read \`xs[left]\` and \`xs[right]\` as an answer in that case. Inside a function, \`return true\` when found and \`return false\` after the loop.

Two equal values may form a pair as long as their positions differ, such as two 5s for target 10.`,
      },
    },
    {
      title: { id: "Checklist", en: "Checklist" },
      body: {
        id: `Apakah datanya perlu urut? Pointer mana yang bergerak, dan mengapa? Apakah setiap putaran pasti menggeser pointer? Uji array kosong, satu elemen, panjang genap, dan panjang ganjil.

Kalau kamu ragu, tulis nilai \`left\`, \`right\`, dan hasil perbandingan di setiap putaran. Dari tabel kecil itu kamu cepat melihat pointer yang lupa digeser.`,
        en: `Does the data need to be sorted? Which pointer moves, and why? Does every turn surely move a pointer? Test an empty array, one element, an even length and an odd length.

If you are unsure, write down \`left\`, \`right\` and the result of the comparison on every turn. That small table quickly shows a pointer you forgot to move.`,
      },
    },
  ],
};

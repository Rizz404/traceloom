import type { Lesson } from "../types";

export const binarySearch2: Lesson = {
  level: "binary-search-2",
  sections: [
    {
      title: { id: "Mencari batas", en: "Searching for a boundary" },
      body: {
        id: `Bayangkan antrean yang berdiri urut dari pendek ke tinggi. Kamu tidak mencari satu orang tertentu. Kamu mencari orang pertama yang tingginya minimal 170 cm. Di kirinya semua lebih pendek, mulai dari dia semua cukup tinggi.

Binary search bisa mencari batas seperti itu. Pertanyaannya berubah dari "di mana target" menjadi "di indeks mana kondisinya pertama kali benar". Ini berguna saat ada nilai ganda, atau saat target tidak ada tetapi kamu ingin tahu tempat menyisipkannya.`,
        en: `Imagine a line of people standing from shortest to tallest. You are not looking for one certain person. You look for the first person who is at least 170 cm tall. Everyone to the left is shorter, and from that person on everyone is tall enough.

Binary search can find such a boundary. The question changes from "where is the target" to "at which index does the condition first become true". This helps with repeated values, or when the target is missing but you want to know where to insert it.`,
      },
    },
    {
      title: { id: "Pola setengah terbuka", en: "The half open pattern" },
      body: {
        id: `Di sini \`hi\` dimulai dari \`xs.length\`, karena jawabannya boleh satu setelah indeks terakhir. Loop berjalan selama \`lo < hi\`.

Kalau \`xs[mid] < target\`, maka \`mid\` pasti bukan jawaban, jadi \`lo = mid + 1\`. Kalau tidak, \`mid\` mungkin jawabannya, jadi \`hi = mid\`, tanpa dikurangi 1. Saat \`lo\` sama dengan \`hi\`, itulah jawabannya.

Untuk target 4 di program ini, \`mid\` = 3 bernilai 4, jadi \`hi\` = 3. Lalu \`mid\` = 1 bernilai 4, jadi \`hi\` = 1. Terakhir \`mid\` = 0 bernilai 1, jadi \`lo\` = 1. Hasilnya 1.`,
        en: `Here \`hi\` starts at \`xs.length\`, because the answer may be one past the last index. The loop runs while \`lo < hi\`.

If \`xs[mid] < target\`, then \`mid\` is surely not the answer, so \`lo = mid + 1\`. Otherwise \`mid\` may be the answer, so \`hi = mid\`, without subtracting 1. When \`lo\` equals \`hi\`, that is the answer.

For target 4 in this program, \`mid\` = 3 holds 4, so \`hi\` = 3. Then \`mid\` = 1 holds 4, so \`hi\` = 1. Last, \`mid\` = 0 holds 1, so \`lo\` = 1. The result is 1.`,
      },
      code: `function lowerBound(xs: number[], target: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (xs[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
console.log(lowerBound([1, 4, 4, 4, 9, 12], 4));
console.log(lowerBound([1, 4, 4, 4, 9, 12], 20));`,
    },
    {
      title: { id: "Posisi sisip dan cek keberadaan", en: "Insert position and existence" },
      body: {
        id: `Hasil \`lowerBound\` adalah posisi sisip: menaruh target di sana menjaga array tetap urut. Untuk 20, hasilnya 6, yaitu panjang array.

Hasil itu belum berarti target ada. Periksa dulu bahwa indeksnya lebih kecil dari panjang array, lalu bandingkan nilainya dengan target.

Perhatikan bahwa mencari posisinya O(log n), tetapi benar-benar menyisipkan di tengah array tetap O(n), karena elemen setelahnya harus bergeser.`,
        en: `The result of \`lowerBound\` is the insert position: putting the target there keeps the array sorted. For 20 the result is 6, the array length.

That result does not yet mean the target exists. First check that the index is below the array length, then compare the value with the target.

Note that finding the position is O(log n), but really inserting in the middle of an array is still O(n), because the elements after it must shift.`,
      },
    },
    {
      title: { id: "Batas kedua", en: "The second boundary" },
      body: {
        id: `Ganti \`<\` menjadi \`<=\`, dan kamu mendapat indeks pertama yang lebih besar dari target. Selisih kedua batas adalah banyaknya kemunculan.

Pada [1, 4, 4, 4, 9, 12], batas pertama untuk 4 adalah 1 dan batas kedua 4, jadi 4 muncul 3 kali. Keduanya O(log n), berapa pun banyaknya nilai ganda.`,
        en: `Change \`<\` to \`<=\` and you get the first index greater than the target. The difference between the two boundaries is the number of appearances.

In [1, 4, 4, 4, 9, 12] the first boundary for 4 is 1 and the second is 4, so 4 appears 3 times. Both are O(log n), however many repeated values there are.`,
      },
    },
    {
      title: { id: "Jangan campur pola", en: "Do not mix patterns" },
      body: {
        id: `Pola ini memakai \`lo < hi\` dan \`hi = mid\`. Pola pencarian biasa memakai \`lo <= hi\` dan \`hi = mid - 1\`. Mencampurnya bisa membuat loop macet atau melewatkan jawaban. Uji array kosong, target lebih kecil dari semua nilai, lebih besar dari semua nilai, dan semua nilai sama.`,
        en: `This pattern uses \`lo < hi\` and \`hi = mid\`. The plain search pattern uses \`lo <= hi\` and \`hi = mid - 1\`. Mixing them can make the loop stick or skip the answer. Test an empty array, a target below all values, above all values, and all values equal.`,
      },
    },
  ],
};

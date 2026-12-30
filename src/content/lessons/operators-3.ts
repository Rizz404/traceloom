import type { Lesson } from "../types";

export const operators3: Lesson = {
  level: "operators-3",
  sections: [
    {
      title: { id: "Deretan sakelar", en: "A row of switches" },
      body: {
        id: "Bayangkan deretan sakelar lampu. Setiap sakelar hanya menyala atau mati. Komputer menyimpan angka seperti itu: deretan bit bernilai 1 atau 0.\n\nDalam biner, posisi paling kanan adalah bit 0 dan bernilai 1. Ke kiri nilainya 2, 4, 8, dan seterusnya. Jadi `0b1011` berarti 8 + 2 + 1 = 11. Awalan `0b` menandai angka biner, dan `toString(2)` menampilkan angka sebagai teks biner.\n\nKapan ini berguna? Saat menyimpan banyak pilihan ya/tidak dalam satu angka, mengatur permission, atau mengerjakan soal subset. Kamu tidak memerlukannya setiap hari, tetapi soal interview cukup sering memakainya.",
        en: "Picture a row of light switches. Each switch is only on or off. A computer stores numbers like that: a row of bits that are 1 or 0.\n\nIn binary, the far right position is bit 0 and is worth 1. Moving left, the positions are worth 2, 4, 8, and so on. So `0b1011` means 8 + 2 + 1 = 11. The prefix `0b` marks a binary number, and `toString(2)` shows a number as binary text.\n\nWhen is this useful? When you store many yes/no choices in one number, handle permissions, or solve subset problems. You do not need it every day, but interview questions use it fairly often.",
      },
      code: `const n = 0b1011;
console.log(n);
console.log((13).toString(2));`,
    },
    {
      title: { id: "AND, OR, XOR, dan NOT", en: "AND, OR, XOR, and NOT" },
      body: {
        id: "Operator bitwise membandingkan bit pada posisi yang sama. `&` memberi 1 jika kedua bit 1. `|` memberi 1 jika minimal satu bit 1. `^` memberi 1 jika kedua bit berbeda.\n\nIkuti program di bawah dengan 12 (`1100`) dan 10 (`1010`). Baris 3 menghasilkan `1000`, yaitu 8. Baris 4 menghasilkan `1110`, yaitu 14. Baris 5 menghasilkan `0110`, yaitu 6.\n\n`~` membalik semua bit. Hasilnya `~x` sama dengan `-x - 1`, jadi `~12` adalah -13. Jangan tertukar: `&&` menilai truthy atau falsy, sedangkan `&` bekerja per bit.",
        en: "Bitwise operators compare the bits in the same position. `&` gives 1 when both bits are 1. `|` gives 1 when at least one bit is 1. `^` gives 1 when the two bits differ.\n\nFollow the program below with 12 (`1100`) and 10 (`1010`). Line 3 gives `1000`, which is 8. Line 4 gives `1110`, which is 14. Line 5 gives `0110`, which is 6.\n\n`~` flips every bit. `~x` equals `-x - 1`, so `~12` is -13. Do not confuse them: `&&` looks at truthy or falsy, while `&` works bit by bit.",
      },
      code: `const a = 12;
const b = 10;
console.log(a & b);
console.log(a | b);
console.log(a ^ b);
console.log(~a);`,
    },
    {
      title: { id: "Shift", en: "Shifts" },
      body: {
        id: "`x << n` menggeser bit ke kiri sebanyak `n` posisi. Untuk angka kecil, hasilnya sama dengan dikali 2 pangkat `n`. `x >> n` menggeser ke kanan dan membuang bit paling kanan, seperti dibagi 2 pangkat `n` lalu dibulatkan ke bawah.\n\n`>>` mempertahankan tanda angka negatif. `>>>` mengisi 0 dari kiri, sehingga hasilnya selalu tidak negatif.",
        en: "`x << n` shifts the bits left by `n` positions. For small numbers, this equals multiplying by 2 to the power `n`. `x >> n` shifts right and drops the far right bits, like dividing by 2 to the power `n` and rounding down.\n\n`>>` keeps the sign of a negative number. `>>>` fills 0 from the left, so its result is never negative.",
      },
      code: `console.log(5 << 2);
console.log(20 >> 2);
console.log(-9 >> 1);
console.log(-1 >>> 0);`,
    },
    {
      title: { id: "Menyalakan, mematikan, dan memeriksa bit", en: "Setting, clearing, and testing a bit" },
      body: {
        id: "`1 << i` adalah mask: angka yang hanya bit ke-`i`-nya menyala. Dengan mask, kamu bisa mengubah satu bit tanpa mengganggu yang lain.\n\nNyalakan dengan `x | mask`. Matikan dengan `x & ~mask`, karena `~mask` berisi 1 di semua posisi kecuali bit itu. Balik dengan `x ^ mask`. Periksa dengan `(x & mask) !== 0`.\n\nHasil `x & mask` adalah 0 atau nilai bit tersebut, misalnya 4, bukan selalu 1. Tanda kurung juga wajib, karena `!==` dikerjakan sebelum `&`.",
        en: "`1 << i` is a mask: a number with only bit `i` on. With a mask, you can change one bit without touching the others.\n\nSet it with `x | mask`. Clear it with `x & ~mask`, because `~mask` has 1 in every position except that bit. Toggle it with `x ^ mask`. Test it with `(x & mask) !== 0`.\n\nThe result of `x & mask` is 0 or the value of that bit, such as 4, not always 1. The parentheses are required, because `!==` runs before `&`.",
      },
      code: `let x = 0b0001;
const mask = 1 << 2;
x = x | mask;
console.log(x);
console.log((x & mask) !== 0);
x = x & ~mask;
console.log(x);`,
    },
    {
      title: { id: "Batas 32 bit dan ringkasan", en: "The 32-bit limit and summary" },
      body: {
        id: "Angka biasa di TypeScript bisa sangat besar, tetapi operator bitwise mengubahnya menjadi bilangan bulat 32 bit. Bit paling kiri adalah tanda. Karena itu `1 << 31` menjadi -2147483648, dan bit di luar 32 posisi terbuang. Bagian desimal juga hilang.\n\nRingkasan: tulis kedua angka dalam biner, kerjakan per posisi, lalu ubah kembali ke desimal. Waspadai `&` yang tertukar dengan `&&`, tanda kurung yang lupa ditulis, dan angka besar yang melewati 32 bit.",
        en: "Normal numbers in TypeScript can be very large, but bitwise operators turn them into 32-bit whole numbers. The far left bit is the sign. That is why `1 << 31` becomes -2147483648, and bits beyond 32 positions are dropped. Decimal parts are lost too.\n\nSummary: write both numbers in binary, work position by position, then convert back to decimal. Watch out for `&` mixed up with `&&`, missing parentheses, and large numbers that go past 32 bits.",
      },
    },
  ],
};

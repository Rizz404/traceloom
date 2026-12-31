import type { LevelContent } from "../types";

const base = { version: 1, level: "operators-3" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const operators3: LevelContent = {
  lesson: {
    level: "operators-3",
    sections: [
      {
        title: { id: "Deretan sakelar", en: "A row of switches" },
        body: {
          id: "Bayangkan deretan sakelar lampu. Setiap sakelar hanya menyala atau mati. Komputer menyimpan angka seperti itu: deretan bit bernilai 1 atau 0. Sebuah `int` punya 32 bit.\n\nDalam biner, posisi paling kanan adalah bit 0 dan bernilai 1. Ke kiri nilainya 2, 4, 8, 16, dan seterusnya. Jadi `0b10110` berarti 16 + 4 + 2 = 22. Awalan `0b` menandai angka biner, dan `Integer.toBinaryString()` menampilkan angka sebagai teks biner.\n\nKapan ini berguna? Saat menyimpan banyak pilihan ya/tidak dalam satu angka, mengatur permission, atau mengerjakan soal subset. Kamu tidak memerlukannya setiap hari, tetapi soal interview kadang memakainya.",
          en: "Picture a row of light switches. Each switch is only on or off. A computer stores numbers like that: a row of bits that are 1 or 0. An `int` has 32 bits.\n\nIn binary, the far right position is bit 0 and is worth 1. Moving left, the positions are worth 2, 4, 8, 16, and so on. So `0b10110` means 16 + 4 + 2 = 22. The prefix `0b` marks a binary number, and `Integer.toBinaryString()` shows a number as binary text.\n\nWhen is this useful? When you store many yes/no choices in one number, handle permissions, or solve subset problems. You do not need it every day, but interview questions sometimes use it.",
        },
        code: `void main() {
  int n = 0b10110;
  IO.println(n);
  IO.println(Integer.toBinaryString(13));
}`,
      },
      {
        title: { id: "AND, OR, XOR, dan NOT", en: "AND, OR, XOR, and NOT" },
        body: {
          id: "Operator bitwise membandingkan bit pada posisi yang sama. `&` memberi 1 jika kedua bit 1. `|` memberi 1 jika minimal satu bit 1. `^` memberi 1 jika kedua bit berbeda.\n\nIkuti program di bawah dengan 14 (`1110`) dan 9 (`1001`). Baris 4 menghasilkan `1000`, yaitu 8. Baris 5 menghasilkan `1111`, yaitu 15. Baris 6 menghasilkan `0111`, yaitu 7.\n\n`~` membalik semua bit. Hasil `~x` sama dengan `-x - 1`, jadi `~14` adalah -15. Jangan tertukar: `&&` hanya menerima `boolean`, sedangkan `&` pada dua `int` bekerja per bit. `^` juga bukan pangkat.",
          en: "Bitwise operators compare the bits in the same position. `&` gives 1 when both bits are 1. `|` gives 1 when at least one bit is 1. `^` gives 1 when the two bits differ.\n\nFollow the program below with 14 (`1110`) and 9 (`1001`). Line 4 gives `1000`, which is 8. Line 5 gives `1111`, which is 15. Line 6 gives `0111`, which is 7.\n\n`~` flips every bit. `~x` equals `-x - 1`, so `~14` is -15. Do not confuse them: `&&` accepts only `boolean`, while `&` on two `int` values works bit by bit. `^` is not a power either.",
        },
        code: `void main() {
  int a = 14;
  int b = 9;
  IO.println(a & b);
  IO.println(a | b);
  IO.println(a ^ b);
  IO.println(~a);
}`,
      },
      {
        title: { id: "Tiga macam shift", en: "Three kinds of shift" },
        body: {
          id: "`x << n` menggeser bit ke kiri sebanyak `n` posisi. Selama hasilnya masih muat di `int`, ini sama dengan dikali 2 pangkat `n`. `5 << 3` adalah 5 * 8 = 40.\n\n`x >> n` menggeser ke kanan dan membuang bit paling kanan, seperti dibagi 2 pangkat `n` lalu dibulatkan ke bawah. `22 >> 2` adalah 5. `>>` mempertahankan tanda angka, jadi `-9 >> 1` adalah -5. Ini berbeda dengan `-9 / 2`, yang memberi -4.\n\n`>>>` mengisi 0 dari kiri. Untuk angka positif hasilnya sama dengan `>>`. Untuk angka negatif berbeda. -1 terdiri dari 32 bit bernilai 1, jadi `-1 >>> 28` menyisakan empat bit 1, yaitu 15.",
          en: "`x << n` shifts the bits left by `n` positions. As long as the result still fits in an `int`, this equals multiplying by 2 to the power `n`. `5 << 3` is 5 * 8 = 40.\n\n`x >> n` shifts right and drops the far right bits, like dividing by 2 to the power `n` and rounding down. `22 >> 2` is 5. `>>` keeps the sign of the number, so `-9 >> 1` is -5. This differs from `-9 / 2`, which gives -4.\n\n`>>>` fills in 0 from the left. For positive numbers the result is the same as with `>>`. For negative numbers it differs. -1 consists of 32 bits that are 1, so `-1 >>> 28` leaves four 1 bits, which is 15.",
        },
        code: `void main() {
  IO.println(5 << 3);
  IO.println(22 >> 2);
  IO.println(-9 >> 1);
  IO.println(-1 >>> 28);
}`,
      },
      {
        title: { id: "Menyalakan, mematikan, dan memeriksa bit", en: "Setting, clearing, and testing a bit" },
        body: {
          id: "`1 << i` adalah mask: angka yang hanya bit ke-`i`-nya menyala. Dengan mask, kamu bisa mengubah satu bit tanpa mengganggu yang lain.\n\nNyalakan dengan `x | mask`. Matikan dengan `x & ~mask`, karena `~mask` berisi 1 di semua posisi kecuali bit itu. Balik dengan `x ^ mask`. Periksa dengan `(x & mask) != 0`.\n\nHasil `x & mask` adalah 0 atau nilai bit tersebut, misalnya 4, bukan selalu 1. Tanda kurungnya wajib. `!=` dikerjakan sebelum `&`, jadi `x & mask != 0` tidak bisa di-compile.\n\n`+` juga dikerjakan sebelum shift. `1 << 2 + 1` berarti `1 << 3`, yaitu 8.",
          en: "`1 << i` is a mask: a number with only bit `i` on. With a mask, you can change one bit without touching the others.\n\nSet it with `x | mask`. Clear it with `x & ~mask`, because `~mask` has 1 in every position except that bit. Toggle it with `x ^ mask`. Test it with `(x & mask) != 0`.\n\nThe result of `x & mask` is 0 or the value of that bit, such as 4, not always 1. The parentheses are required. `!=` runs before `&`, so `x & mask != 0` does not compile.\n\n`+` runs before a shift too. `1 << 2 + 1` means `1 << 3`, which is 8.",
        },
        code: `void main() {
  int x = 0b0010;
  int mask = 1 << 2;
  x = x | mask;
  IO.println(x);
  IO.println((x & mask) != 0);
  x = x & ~mask;
  IO.println(x);
}`,
      },
      {
        title: { id: "Batas 32 bit dan ringkasan", en: "The 32-bit limit and summary" },
        body: {
          id: "Bit paling kiri pada `int`, yaitu bit 31, adalah tanda. Karena itu `1 << 31` memberi -2147483648. Jarak geser untuk `int` hanya dipakai dari 0 sampai 31, lalu berputar. `1 << 32` sama dengan `1 << 0`, yaitu 1.\n\nUntuk bit yang lebih tinggi, pakai `long` yang punya 64 bit. Tulis `1L << 32`, hasilnya 4294967296.\n\nKadang kamu hanya ingin 8 bit paling kanan. Pakai `x & 0xFF`. `0xFF` adalah 255, yaitu delapan bit 1. `~5` adalah -6, tetapi `~5 & 0xFF` adalah 255 - 5 = 250.\n\nRingkasan: tulis kedua angka dalam biner, kerjakan per posisi, lalu ubah kembali ke desimal. Waspadai tanda kurung yang lupa ditulis, `>>` yang tertukar dengan `>>>`, dan geseran yang melewati 32 bit.",
          en: "The far left bit of an `int`, bit 31, is the sign. That is why `1 << 31` gives -2147483648. The shift distance for an `int` only runs from 0 to 31 and then wraps around. `1 << 32` is the same as `1 << 0`, which is 1.\n\nFor higher bits, use a `long`, which has 64 bits. Write `1L << 32`, which gives 4294967296.\n\nSometimes you want only the 8 far right bits. Use `x & 0xFF`. `0xFF` is 255, which is eight 1 bits. `~5` is -6, but `~5 & 0xFF` is 255 - 5 = 250.\n\nSummary: write both numbers in binary, work position by position, then convert back to decimal. Watch out for missing parentheses, `>>` mixed up with `>>>`, and shifts that go past 32 bits.",
        },
        code: `void main() {
  IO.println(1 << 31);
  IO.println(1 << 32);
  IO.println(1L << 32);
  IO.println(~5 & 0xFF);
}`,
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-operators-3-and-or-xor",
      prompt: predict,
      explanation: {
        id: "Dalam biner, 12 adalah 1100 dan 5 adalah 0101. AND menyisakan 0100 (4), OR menghasilkan 1101 (13), dan XOR menghasilkan 1001 (9). Kesalahan umum adalah menjumlahkan kedua angka untuk OR, padahal bit yang sama-sama 1 hanya dihitung sekali.",
        en: "In binary, 12 is 1100 and 5 is 0101. AND keeps 0100 (4), OR gives 1101 (13) and XOR gives 1001 (9). A common mistake is to add the two numbers for OR, but a bit that is 1 in both counts only once.",
      },
      task: {
        type: "output",
        code: `void main() {
  IO.println(12 & 5);
  IO.println(12 | 5);
  IO.println(12 ^ 5);
}`,
      },
    },
    {
      ...base,
      id: "java-operators-3-binary-shift",
      prompt: { id: "Tentukan nilai desimal setiap ekspresi.", en: "Find the decimal value of each expression." },
      choices: [
        {
          prompt: { id: "0b1110", en: "0b1110" },
          options: [
            { id: "7", en: "7" },
            { id: "14", en: "14" },
            { id: "1110", en: "1110" },
          ],
        },
        {
          prompt: { id: "7 << 2", en: "7 << 2" },
          options: [
            { id: "28", en: "28" },
            { id: "14", en: "14" },
            { id: "9", en: "9" },
            { id: "49", en: "49" },
          ],
        },
      ],
      explanation: {
        id: "0b1110 berarti 8 + 4 + 2 + 0 = 14. Jawaban 7 muncul kalau bit dibaca dari arah yang salah. Geser kiri 2 posisi mengalikan dengan 4, jadi 7 << 2 = 28. Kesalahan umum adalah menganggap << 2 sebagai kali 2 atau pangkat 2.",
        en: "0b1110 means 8 + 4 + 2 + 0 = 14. The answer 7 comes from reading the bits in the wrong direction. Shifting left by 2 multiplies by 4, so 7 << 2 = 28. A common mistake is to read << 2 as times 2 or as squaring.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-operators-3-flags-trace",
      prompt: {
        id: "Isi nilai flags (desimal) tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in flags (in decimal) right after the given line has run.",
      },
      explanation: {
        id: "Baris 3 dan 4 menyalakan bit 4 dan bit 1, jadi flags = 16 + 2 = 18. Baris 5 mematikan bit 4 sehingga tersisa 2. Baris 6 membalik bit 3 yang tadinya mati, jadi hasilnya 2 + 8 = 10.",
        en: "Lines 3 and 4 set bit 4 and bit 1, so flags = 16 + 2 = 18. Line 5 clears bit 4 and leaves 2. Line 6 toggles bit 3, which was off, so the result is 2 + 8 = 10.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int flags = 0;
  flags |= 1 << 4;
  flags |= 1 << 1;
  flags &= ~(1 << 4);
  flags ^= 1 << 3;
}`,
        checkpoints: [
          { line: 4, visit: 1, variables: ["flags"] },
          { line: 5, visit: 1, variables: ["flags"] },
          { line: 6, visit: 1, variables: ["flags"] },
        ],
      },
    },
    {
      ...base,
      id: "java-operators-3-32-bit",
      prompt: predict,
      explanation: {
        id: "~x sama dengan -x - 1, jadi ~9 adalah -10. >> mempertahankan tanda dan membulatkan ke bawah, sehingga -5 >> 1 adalah -3. >>> mengisi 0 dari kiri, jadi dari 32 bit bernilai 1 tersisa dua bit, yaitu 3. 1 << 31 menyalakan bit tanda pada int, sehingga hasilnya negatif. Pada long, bit 31 adalah bit biasa, jadi 1L << 31 bernilai positif.",
        en: "~x equals -x - 1, so ~9 is -10. >> keeps the sign and rounds down, so -5 >> 1 is -3. >>> fills in 0 from the left, so of the 32 bits that are 1 only two are left, which is 3. 1 << 31 turns on the sign bit of an int, so the result is negative. In a long, bit 31 is an ordinary bit, so 1L << 31 is positive.",
      },
      task: {
        type: "output",
        code: `void main() {
  IO.println(~9);
  IO.println(-5 >> 1);
  IO.println(-1 >>> 30);
  IO.println(1 << 31);
  IO.println(1L << 31);
}`,
      },
    },
    {
      ...base,
      id: "java-operators-3-test-bit",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
  int flags = 0b10100;
  IO.println(flags & (1 << 4));
  IO.println((flags & (1 << 3)) != 0);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "16, lalu false", en: "16, then false" },
            { id: "1, lalu false", en: "1, then false" },
            { id: "true, lalu false", en: "true, then false" },
            { id: "16, lalu true", en: "16, then true" },
          ],
        },
      ],
      explanation: {
        id: "flags & (1 << 4) menghasilkan nilai bit itu, yaitu 16, bukan 1 atau true. Bit 3 pada 10100 mati, jadi hasil AND adalah 0 dan 0 != 0 bernilai false.",
        en: "flags & (1 << 4) gives the value of that bit, which is 16, not 1 or true. Bit 3 of 10100 is off, so the AND gives 0, and 0 != 0 is false.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-operators-3-update-bits",
      prompt: {
        id: "updateBits(value, on, off) harus mengembalikan value dengan bit nomor on menyala dan bit nomor off mati. Bit lain tidak berubah. Nomor bit dihitung dari 0 di paling kanan. on dan off berbeda, dari 0 sampai 30, dan value tidak negatif. Lengkapi isi method-nya.",
        en: "updateBits(value, on, off) must return value with bit number on turned on and bit number off turned off. All other bits stay the same. Bits are numbered from 0 at the far right. on and off are different, from 0 to 30, and value is not negative. Complete the method body.",
      },
      starter: `int updateBits(int value, int on, int off) {
  return value;
}`,
      solution: `int updateBits(int value, int on, int off) {
  return (value | (1 << on)) & ~(1 << off);
}`,
      explanation: {
        id: "value | (1 << on) menyalakan bit, baik bit itu sudah menyala atau belum. & ~(1 << off) mematikan satu bit dan membiarkan yang lain. Memakai + atau - salah jika bit sudah menyala atau sudah mati.",
        en: "value | (1 << on) turns the bit on whether or not it was already on. & ~(1 << off) turns one bit off and leaves the rest. Using + or - is wrong when the bit is already on or already off.",
      },
      task: {
        type: "code",
        tests: [
          { call: "updateBits(8, 0, 3)", expected: "1" },
          { call: "updateBits(10, 2, 1)", expected: "12" },
          { call: "updateBits(6, 1, 2)", expected: "2", hidden: true },
          { call: "updateBits(1, 3, 5)", expected: "9", hidden: true },
          { call: "updateBits(0, 30, 0)", expected: "1073741824", hidden: true },
        ],
      },
    },
  ],
};

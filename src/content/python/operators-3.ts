import type { LevelContent } from "../types";

const base = { version: 1, level: "operators-3" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

export const operators3: LevelContent = {
  lesson: {
    level: "operators-3",
    sections: [
      {
        title: { id: "Deretan sakelar", en: "A row of switches" },
        body: {
          id: "Bayangkan deretan sakelar lampu. Setiap sakelar hanya menyala atau mati. Komputer menyimpan angka seperti itu: deretan bit bernilai 1 atau 0.\n\nDalam biner, posisi paling kanan adalah bit 0 dan bernilai 1. Ke kiri nilainya 2, 4, 8, dan seterusnya. Jadi `0b1011` berarti 8 + 2 + 1 = 11. Awalan `0b` menandai angka biner, dan `bin()` menampilkan angka sebagai teks biner dengan awalan itu.\n\nKapan ini berguna? Saat menyimpan banyak pilihan ya/tidak dalam satu angka, mengatur permission, atau mengerjakan soal subset. Kamu tidak memerlukannya setiap hari, tetapi soal interview kadang memakainya.",
          en: "Picture a row of light switches. Each switch is only on or off. A computer stores numbers like that: a row of bits that are 1 or 0.\n\nIn binary, the far right position is bit 0 and is worth 1. Moving left, the positions are worth 2, 4, 8, and so on. So `0b1011` means 8 + 2 + 1 = 11. The prefix `0b` marks a binary number, and `bin()` shows a number as binary text with that prefix.\n\nWhen is this useful? When you store many yes/no choices in one number, handle permissions, or solve subset problems. You do not need it every day, but interview questions sometimes use it.",
        },
        code: `n = 0b1011
print(n)
print(bin(13))`,
      },
      {
        title: { id: "AND, OR, XOR, dan NOT", en: "AND, OR, XOR, and NOT" },
        body: {
          id: "Operator bitwise membandingkan bit pada posisi yang sama. `&` memberi 1 jika kedua bit 1. `|` memberi 1 jika minimal satu bit 1. `^` memberi 1 jika kedua bit berbeda.\n\nIkuti program di bawah dengan 13 (`1101`) dan 6 (`0110`). Baris 3 menghasilkan `0100`, yaitu 4. Baris 4 menghasilkan `1111`, yaitu 15. Baris 5 menghasilkan `1011`, yaitu 11.\n\n`~` membalik semua bit. Hasil `~x` sama dengan `-x - 1`, jadi `~13` adalah -14. Jangan tertukar: `and` menilai truthy atau falsy, sedangkan `&` bekerja per bit. Pangkat ditulis `**`, bukan `^`.",
          en: "Bitwise operators compare the bits in the same position. `&` gives 1 when both bits are 1. `|` gives 1 when at least one bit is 1. `^` gives 1 when the two bits differ.\n\nFollow the program below with 13 (`1101`) and 6 (`0110`). Line 3 gives `0100`, which is 4. Line 4 gives `1111`, which is 15. Line 5 gives `1011`, which is 11.\n\n`~` flips every bit. `~x` equals `-x - 1`, so `~13` is -14. Do not confuse them: `and` looks at truthy or falsy, while `&` works bit by bit. Power is written `**`, not `^`.",
        },
        code: `a = 13
b = 6
print(a & b)
print(a | b)
print(a ^ b)
print(~a)`,
      },
      {
        title: { id: "Shift", en: "Shifts" },
        body: {
          id: "`x << n` menggeser bit ke kiri sebanyak `n` posisi. Hasilnya sama dengan dikali 2 pangkat `n`. `3 << 2` adalah 3 * 4 = 12.\n\n`x >> n` menggeser ke kanan dan membuang bit paling kanan. Hasilnya sama dengan `x // 2 ** n`, yaitu dibagi lalu dibulatkan ke bawah. `22 >> 2` adalah 5, karena 22 / 4 adalah 5.5.\n\nUntuk angka negatif, ke bawah berarti menjauhi nol. `-9 >> 1` adalah -5, bukan -4.",
          en: "`x << n` shifts the bits left by `n` positions. This equals multiplying by 2 to the power `n`. `3 << 2` is 3 * 4 = 12.\n\n`x >> n` shifts right and drops the far right bits. This equals `x // 2 ** n`, which divides and rounds down. `22 >> 2` is 5, because 22 / 4 is 5.5.\n\nFor negative numbers, down means away from zero. `-9 >> 1` is -5, not -4.",
        },
        code: `print(3 << 2)
print(22 >> 2)
print(-9 >> 1)`,
      },
      {
        title: { id: "Menyalakan, mematikan, dan memeriksa bit", en: "Setting, clearing, and testing a bit" },
        body: {
          id: "`1 << i` adalah mask: angka yang hanya bit ke-`i`-nya menyala. Dengan mask, kamu bisa mengubah satu bit tanpa mengganggu yang lain.\n\nNyalakan dengan `x | mask`. Matikan dengan `x & ~mask`, karena `~mask` berisi 1 di semua posisi kecuali bit itu. Balik dengan `x ^ mask`. Periksa dengan `(x & mask) != 0`.\n\nHasil `x & mask` adalah 0 atau nilai bit tersebut, misalnya 8, bukan selalu 1.\n\nPerhatikan urutan pengerjaan. `+` dan `-` dikerjakan sebelum `<<` dan `>>`, jadi `1 << 2 + 1` berarti `1 << 3`. `&` dikerjakan sebelum `!=`, jadi tanda kurung pada `(x & mask) != 0` tidak wajib, tetapi membuatnya lebih jelas.",
          en: "`1 << i` is a mask: a number with only bit `i` on. With a mask, you can change one bit without touching the others.\n\nSet it with `x | mask`. Clear it with `x & ~mask`, because `~mask` has 1 in every position except that bit. Toggle it with `x ^ mask`. Test it with `(x & mask) != 0`.\n\nThe result of `x & mask` is 0 or the value of that bit, such as 8, not always 1.\n\nWatch the order. `+` and `-` run before `<<` and `>>`, so `1 << 2 + 1` means `1 << 3`. `&` runs before `!=`, so the parentheses in `(x & mask) != 0` are not required, but they make it clearer.",
        },
        code: `x = 0b0001
mask = 1 << 3
x = x | mask
print(x)
print((x & mask) != 0)
x = x & ~mask
print(x)`,
      },
      {
        title: { id: "Tanpa batas ukuran, dan ringkasan", en: "No size limit, and summary" },
        body: {
          id: "`int` di Python bisa sebesar apa pun selama memori cukup. Geser kiri tidak pernah membuang bit, jadi `1 << 40` adalah 1099511627776.\n\nKadang kamu hanya ingin bit paling kanan, misalnya 8 bit. Pakai mask yang semua bit-nya 1: `x & 0xFF`. `0xFF` adalah 255, yaitu delapan bit 1. `300 & 0xFF` menyisakan 44, karena 300 = 256 + 44. `~5` adalah -6, tetapi `~5 & 0xFF` adalah 250, yaitu 255 - 5.\n\nRingkasan: tulis kedua angka dalam biner, kerjakan per posisi, lalu ubah kembali ke desimal. Waspadai `&` yang tertukar dengan `and`, `^` yang dikira pangkat, dan `~` yang memberi angka negatif.",
          en: "An `int` in Python can be as large as memory allows. A left shift never drops bits, so `1 << 40` is 1099511627776.\n\nSometimes you want only the far right bits, for example 8 of them. Use a mask with all of those bits set to 1: `x & 0xFF`. `0xFF` is 255, which is eight 1 bits. `300 & 0xFF` leaves 44, because 300 = 256 + 44. `~5` is -6, but `~5 & 0xFF` is 250, which is 255 - 5.\n\nSummary: write both numbers in binary, work position by position, then convert back to decimal. Watch out for `&` mixed up with `and`, `^` mistaken for power, and `~` giving a negative number.",
        },
        code: `print(1 << 40)
print(300 & 0xFF)
print(~5)
print(~5 & 0xFF)`,
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-operators-3-and-or-xor",
      prompt: predict,
      explanation: {
        id: "Dalam biner, 10 adalah 1010 dan 6 adalah 0110. AND menyisakan 0010 (2), OR menghasilkan 1110 (14), dan XOR menghasilkan 1100 (12). Jangan tertukar dengan and dan or, yang tidak bekerja per bit.",
        en: "In binary, 10 is 1010 and 6 is 0110. AND keeps 0010 (2), OR gives 1110 (14) and XOR gives 1100 (12). Do not confuse them with the words \"and\" and \"or\", which do not work bit by bit.",
      },
      task: {
        type: "output",
        code: `print(10 & 6)
print(10 | 6)
print(10 ^ 6)`,
      },
    },
    {
      ...base,
      id: "python-operators-3-binary-shift",
      prompt: { id: "Tentukan nilai desimal setiap ekspresi.", en: "Find the decimal value of each expression." },
      choices: [
        {
          prompt: { id: "0b1101", en: "0b1101" },
          options: [
            { id: "11", en: "11" },
            { id: "13", en: "13" },
            { id: "1101", en: "1101" },
          ],
        },
        {
          prompt: { id: "3 << 3", en: "3 << 3" },
          options: [
            { id: "6", en: "6" },
            { id: "9", en: "9" },
            { id: "24", en: "24" },
            { id: "27", en: "27" },
          ],
        },
      ],
      explanation: {
        id: "0b1101 berarti 8 + 4 + 0 + 1 = 13. Geser kiri 3 posisi mengalikan dengan 2 * 2 * 2 = 8, jadi 3 << 3 = 24. Kesalahan umum adalah menganggap << 3 sebagai kali 3 atau pangkat 3.",
        en: "0b1101 means 8 + 4 + 0 + 1 = 13. Shifting left by 3 multiplies by 2 * 2 * 2 = 8, so 3 << 3 = 24. A common mistake is to read << 3 as times 3 or as raising to the power 3.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-operators-3-flags-trace",
      prompt: {
        id: "Isi nilai flags (desimal) tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in flags (in decimal) right after the given line has run.",
      },
      explanation: {
        id: "Baris 2 dan 3 menyalakan bit 3 dan bit 1, jadi flags = 8 + 2 = 10. Baris 4 mematikan bit 3 sehingga tersisa 2. Baris 5 membalik bit 2 yang tadinya mati, jadi hasilnya 2 + 4 = 6.",
        en: "Lines 2 and 3 set bit 3 and bit 1, so flags = 8 + 2 = 10. Line 4 clears bit 3 and leaves 2. Line 5 toggles bit 2, which was off, so the result is 2 + 4 = 6.",
      },
      task: {
        type: "trace",
        code: `flags = 0
flags |= 1 << 3
flags |= 1 << 1
flags &= ~(1 << 3)
flags ^= 1 << 2`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["flags"] },
          { line: 4, visit: 1, variables: ["flags"] },
          { line: 5, visit: 1, variables: ["flags"] },
        ],
      },
    },
    {
      ...base,
      id: "python-operators-3-no-limit",
      prompt: predict,
      explanation: {
        id: "~x sama dengan -x - 1, jadi ~8 adalah -9. >> membulatkan ke bawah, sehingga -7 >> 1 adalah -4, bukan -3. int di Python tidak punya batas ukuran, jadi 1 << 10 adalah 1024 dan bit ke-32 pada baris terakhir benar-benar ada. & 0xFF hanya menyisakan 8 bit paling kanan, yaitu 9.",
        en: "~x equals -x - 1, so ~8 is -9. >> rounds down, so -7 >> 1 is -4, not -3. An int in Python has no size limit, so 1 << 10 is 1024 and bit 32 on the last line really exists. & 0xFF keeps only the 8 far right bits, which is 9.",
      },
      task: {
        type: "output",
        code: `print(~8)
print(-7 >> 1)
print(1 << 10)
print(((1 << 32) + 9) & 0xFF)`,
      },
    },
    {
      ...base,
      id: "python-operators-3-test-bit",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `flags = 0b0110
print(flags & (1 << 2), (flags & (1 << 3)) != 0)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "1 False", en: "1 False" },
            { id: "True False", en: "True False" },
            { id: "4 False", en: "4 False" },
            { id: "4 True", en: "4 True" },
          ],
        },
      ],
      explanation: {
        id: "flags & (1 << 2) menghasilkan nilai bit itu, yaitu 4, bukan 1 atau True. Bit 3 pada 0110 mati, jadi hasil AND adalah 0 dan 0 != 0 bernilai False.",
        en: "flags & (1 << 2) gives the value of that bit, which is 4, not 1 or True. Bit 3 of 0110 is off, so the AND gives 0, and 0 != 0 is False.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-operators-3-update-bits",
      prompt: {
        id: "update_bits(value, on, off) harus mengembalikan value dengan bit nomor on menyala dan bit nomor off mati. Bit lain tidak berubah. Nomor bit dihitung dari 0 di paling kanan. on dan off berbeda, dari 0 sampai 60, dan value adalah bilangan bulat yang tidak negatif. Lengkapi isi fungsinya.",
        en: "update_bits(value, on, off) must return value with bit number on turned on and bit number off turned off. All other bits stay the same. Bits are numbered from 0 at the far right. on and off are different, from 0 to 60, and value is a whole number that is not negative. Complete the function body.",
      },
      starter: `def update_bits(value, on, off):
    return value`,
      solution: `def update_bits(value, on, off):
    return (value | (1 << on)) & ~(1 << off)`,
      explanation: {
        id: "value | (1 << on) menyalakan bit, baik bit itu sudah menyala atau belum. & ~(1 << off) mematikan satu bit dan membiarkan yang lain. Memakai + atau - salah jika bit sudah menyala atau sudah mati.",
        en: "value | (1 << on) turns the bit on whether or not it was already on. & ~(1 << off) turns one bit off and leaves the rest. Using + or - is wrong when the bit is already on or already off.",
      },
      task: {
        type: "code",
        tests: [
          { call: "update_bits(4, 0, 2)", expected: "1" },
          { call: "update_bits(9, 2, 3)", expected: "5" },
          { call: "update_bits(6, 1, 2)", expected: "2", hidden: true },
          { call: "update_bits(3, 3, 5)", expected: "11", hidden: true },
          { call: "update_bits(0, 40, 0)", expected: "1099511627776", hidden: true },
        ],
      },
    },
  ],
};

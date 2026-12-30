import type { Lesson } from "../types";

export const operators1: Lesson = {
  level: "operators-1",
  sections: [
    {
      title: { id: "Operator seperti tombol kalkulator", en: "Operators are like calculator keys" },
      body: {
        id: "Bayangkan kalkulator. Kamu memasukkan angka, menekan tombol, lalu mendapat hasil. Di program, tombol itu disebut operator, dan angka yang diolah disebut operand. Gabungan keduanya disebut expression, misalnya `3 + 4`.\n\nAda `+`, `-`, `*` untuk kali, `/` untuk bagi, `**` untuk pangkat, dan `%` untuk sisa bagi. Expression selalu menghasilkan sebuah nilai, dan nilai itu bisa disimpan di variabel atau langsung dicetak.\n\nPembagian tidak membulatkan hasil. `7 / 2` adalah 3.5, bukan 3.",
        en: "Picture a calculator. You enter numbers, press a key, and get a result. In a program, the key is called an operator, and the numbers it works on are called operands. Together they form an expression, such as `3 + 4`.\n\nThere is `+`, `-`, `*` for multiply, `/` for divide, `**` for power, and `%` for remainder. An expression always produces a value, and you can store that value in a variable or print it right away.\n\nDivision does not round the result. `7 / 2` is 3.5, not 3.",
      },
      code: `console.log(7 + 2);
console.log(7 / 2);
console.log(7 % 2);
console.log(2 ** 3);`,
    },
    {
      title: { id: "Urutan pengerjaan dan tanda kurung", en: "Order of operations and parentheses" },
      body: {
        id: "Komputer tidak selalu menghitung dari kiri ke kanan. Urutannya: tanda kurung dulu, lalu `**`, kemudian `*`, `/`, `%`, dan terakhir `+` dan `-`. Jadi `2 + 3 * 4` adalah 14, sedangkan `(2 + 3) * 4` adalah 20.\n\nOperator yang setingkat dikerjakan dari kiri ke kanan. `10 - 4 - 3` berarti `(10 - 4) - 3`, hasilnya 3. Pengecualiannya `**`, yang dikerjakan dari kanan.\n\nKalau ragu, tulis tanda kurung. Pembaca kode, termasuk kamu sendiri minggu depan, akan lebih cepat paham.",
        en: "The computer does not always work from left to right. The order is: parentheses first, then `**`, then `*`, `/`, `%`, and finally `+` and `-`. So `2 + 3 * 4` is 14, while `(2 + 3) * 4` is 20.\n\nOperators on the same level run from left to right. `10 - 4 - 3` means `(10 - 4) - 3`, which gives 3. The exception is `**`, which runs from the right.\n\nWhen in doubt, write parentheses. Anyone reading the code, including you next week, will understand it faster.",
      },
    },
    {
      title: { id: "Sisa bagi dengan %", en: "Remainders with %" },
      body: {
        id: "Misalkan kamu membagi 17 permen ke 5 anak. Tiap anak dapat 3 dan tersisa 2. Operator `%` memberi angka sisa itu, jadi `17 % 5` adalah 2.\n\nIni berguna untuk memeriksa bilangan genap (`n % 2` bernilai 0), mengambil digit terakhir (`n % 10`), atau membuat hitungan yang berputar seperti jam.\n\nHati-hati dengan angka negatif. Tanda hasilnya mengikuti angka di kiri. `-17 % 5` adalah -2, sedangkan `17 % -5` adalah 2. Untuk hasil yang selalu 0 atau lebih (dengan pembagi positif `m`), pakai `((n % m) + m) % m`.",
        en: "Say you share 17 candies among 5 children. Each child gets 3 and 2 are left over. The `%` operator gives that leftover, so `17 % 5` is 2.\n\nIt helps you check for even numbers (`n % 2` is 0), take the last digit (`n % 10`), or make a count that wraps around like a clock.\n\nBe careful with negative numbers. The sign of the result follows the left number. `-17 % 5` is -2, while `17 % -5` is 2. For a result that is always 0 or more (with a positive divisor `m`), use `((n % m) + m) % m`.",
      },
      code: `console.log(17 % 5);
console.log(-17 % 5);
console.log(17 % -5);
console.log(((-17 % 5) + 5) % 5);`,
    },
    {
      title: { id: "Compound assignment, ++ dan --", en: "Compound assignment, ++ and --" },
      body: {
        id: "`x += 5` adalah cara singkat untuk `x = x + 5`. Bentuk yang sama ada untuk `-=`, `*=`, `/=`, dan `%=`. Sisi kanan dihitung utuh dulu, jadi `x *= 2 + 3` berarti `x = x * (2 + 3)`.\n\n`x++` dan `++x` sama-sama menambah 1. Bedanya ada pada nilai yang diberikan ke expression. `x++` memberikan nilai lama, lalu menambah. `++x` menambah dulu, lalu memberikan nilai baru. `--` bekerja sama untuk mengurangi 1.\n\nIkuti program di bawah. Baris 2 membuat `x` bernilai 8. Baris 3 memberi `a` nilai lama, yaitu 8, lalu `x` menjadi 9. Baris 4 menaikkan `x` menjadi 10 dulu, jadi `b` juga 10. Output akhirnya `8 10 10`.",
        en: "`x += 5` is a short way to write `x = x + 5`. The same form exists for `-=`, `*=`, `/=`, and `%=`. The whole right side is computed first, so `x *= 2 + 3` means `x = x * (2 + 3)`.\n\n`x++` and `++x` both add 1. The difference is the value they give to the expression. `x++` gives the old value, then adds. `++x` adds first, then gives the new value. `--` works the same way for subtracting 1.\n\nFollow the program below. Line 2 makes `x` equal 8. Line 3 gives `a` the old value, 8, and then `x` becomes 9. Line 4 raises `x` to 10 first, so `b` is 10 too. The final output is `8 10 10`.",
      },
      code: `let x = 3;
x += 5;
const a = x++;
const b = ++x;
console.log(a, b, x);`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Cek ini saat membaca expression. Kerjakan tanda kurung dulu. Kerjakan `*`, `/`, `%` sebelum `+`, `-`. Untuk yang setingkat, jalan dari kiri.\n\nUntuk `%`, lihat tanda angka di kiri. Untuk `++`, tanyakan: apakah operatornya di depan atau di belakang variabel?\n\nKesalahan yang sering terjadi: mengira `/` membuang desimal, mengira `%` selalu positif, dan memakai nilai baru padahal `x++` memberikan nilai lama. Tulis nilai setiap variabel baris demi baris.",
        en: "Check this when you read an expression. Do parentheses first. Do `*`, `/`, `%` before `+`, `-`. On the same level, go from the left.\n\nFor `%`, look at the sign of the left number. For `++`, ask: is the operator before or after the variable?\n\nCommon mistakes: thinking `/` drops the decimals, thinking `%` is always positive, and using the new value when `x++` gives the old one. Write down every variable line by line.",
      },
    },
  ],
};

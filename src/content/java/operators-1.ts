import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "operators-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const operators1: LevelContent = {
  lesson: {
    level: "operators-1",
    sections: [
      {
        title: { id: "Operator seperti tombol kalkulator", en: "Operators are like calculator keys" },
        body: {
          id: "Bayangkan kalkulator. Kamu memasukkan angka, menekan tombol, lalu mendapat hasil. Di program, tombol itu disebut operator, dan angka yang diolah disebut operand. Gabungan keduanya disebut expression, misalnya `3 + 4`.\n\nAda `+`, `-`, `*` untuk kali, `/` untuk bagi, dan `%` untuk sisa bagi. Expression ini menghasilkan sebuah nilai, dan nilai itu bisa disimpan di variabel atau langsung dicetak.\n\nTipe operand menentukan hasilnya. Dua `int` memberi `int`, jadi `9 / 2` adalah 4. Kalau salah satunya `double`, hasilnya `double`, jadi `9 / 2.0` adalah 4.5.\n\nJava tidak punya operator pangkat. Pakai `Math.pow(2, 4)`, yang selalu memberi `double`, di sini 16.0.",
          en: "Picture a calculator. You enter numbers, press a key, and get a result. In a program, the key is called an operator, and the numbers it works on are called operands. Together they form an expression, such as `3 + 4`.\n\nThere is `+`, `-`, `*` for multiply, `/` for divide, and `%` for remainder. Such an expression produces a value, and you can store that value in a variable or print it right away.\n\nThe type of the operands decides the result. Two `int` values give an `int`, so `9 / 2` is 4. When one of them is a `double`, the result is a `double`, so `9 / 2.0` is 4.5.\n\nJava has no power operator. Use `Math.pow(2, 4)`, which always gives a `double`, here 16.0.",
        },
        code: `void main() {
  IO.println(9 + 2);
  IO.println(9 / 2);
  IO.println(9 / 2.0);
  IO.println(9 % 2);
  IO.println(Math.pow(2, 4));
}`,
      },
      {
        title: { id: "Urutan pengerjaan dan tanda kurung", en: "Order of operations and parentheses" },
        body: {
          id: "Komputer tidak selalu menghitung dari kiri ke kanan. Urutannya: tanda kurung dulu, lalu `*`, `/`, `%`, dan terakhir `+` dan `-`. Jadi `3 + 4 * 5` adalah 23, sedangkan `(3 + 4) * 5` adalah 35.\n\nOperator yang setingkat dikerjakan dari kiri ke kanan. `12 - 5 - 4` berarti `(12 - 5) - 4`, hasilnya 3.\n\nPada `int`, urutan ini bisa mengubah hasil. `7 / 2 * 2` adalah 6, karena 7 / 2 sudah menjadi 3 sebelum dikali. `7 * 2 / 2` adalah 7.\n\nKalau ragu, tulis tanda kurung. Pembaca kode, termasuk kamu sendiri minggu depan, akan lebih cepat paham.",
          en: "The computer does not always work from left to right. The order is: parentheses first, then `*`, `/`, `%`, and finally `+` and `-`. So `3 + 4 * 5` is 23, while `(3 + 4) * 5` is 35.\n\nOperators on the same level run from left to right. `12 - 5 - 4` means `(12 - 5) - 4`, which gives 3.\n\nWith `int`, this order can change the result. `7 / 2 * 2` is 6, because 7 / 2 is already 3 before the multiplication. `7 * 2 / 2` is 7.\n\nWhen in doubt, write parentheses. Anyone reading the code, including you next week, will understand it faster.",
        },
      },
      {
        title: { id: "Sisa bagi dengan %", en: "Remainders with %" },
        body: {
          id: "Misalkan kamu membagi 17 permen ke 5 anak. Tiap anak dapat 3 dan tersisa 2. `17 / 5` memberi 3, dan `17 % 5` memberi 2.\n\nSisa bagi berguna untuk memeriksa bilangan genap (`n % 2` bernilai 0), mengambil digit terakhir dari bilangan positif (`n % 10`), atau membuat hitungan yang berputar seperti jam.\n\nHati-hati dengan angka negatif. `/` membuang desimal ke arah nol, jadi `-17 / 5` adalah -3. Sisanya adalah -17 - (-15), yaitu -2. Tanda hasil `%` mengikuti angka di kiri, jadi `17 % -5` adalah 2.\n\nUntuk hasil yang selalu 0 atau lebih dengan pembagi positif, pakai `Math.floorMod(-17, 5)`, yang memberi 3. Membagi `int` dengan 0, juga dengan `%`, menghentikan program dengan `ArithmeticException`.",
          en: "Say you share 17 candies among 5 children. Each child gets 3 and 2 are left over. `17 / 5` gives 3, and `17 % 5` gives 2.\n\nThe remainder helps you check for even numbers (`n % 2` is 0), take the last digit of a positive number (`n % 10`), or make a count that wraps around like a clock.\n\nBe careful with negative numbers. `/` drops the decimals toward zero, so `-17 / 5` is -3. The remainder is -17 - (-15), which is -2. The sign of a `%` result follows the left number, so `17 % -5` is 2.\n\nFor a result that is always 0 or more with a positive divisor, use `Math.floorMod(-17, 5)`, which gives 3. Dividing an `int` by 0, also with `%`, stops the program with an `ArithmeticException`.",
        },
        code: `void main() {
  IO.println(17 / 5 + " " + 17 % 5);
  IO.println(-17 / 5 + " " + -17 % 5);
  IO.println(17 / -5 + " " + 17 % -5);
  IO.println(Math.floorMod(-17, 5));
}`,
      },
      {
        title: { id: "Compound assignment, ++ dan --", en: "Compound assignment, ++ and --" },
        body: {
          id: "`x += 6` adalah cara singkat untuk `x = x + 6`. Bentuk yang sama ada untuk `-=`, `*=`, `/=`, dan `%=`. Sisi kanan dihitung utuh dulu, jadi `x /= 2 + 3` berarti `x = x / (2 + 3)`.\n\n`x++` dan `++x` sama-sama menambah 1. Bedanya ada pada nilai yang diberikan ke expression. `x++` memberikan nilai lama, lalu menambah. `++x` menambah dulu, lalu memberikan nilai baru. `--` bekerja sama untuk mengurangi 1.\n\nIkuti program di bawah. Baris 3 membuat `x` bernilai 10. Baris 4 memberi `a` nilai lama, yaitu 10, lalu `x` menjadi 11. Baris 5 menaikkan `x` menjadi 12 dulu, jadi `b` juga 12. Baris 7 menghitung 12 / 5 sebagai `int`, jadi baris 8 mencetak 2.\n\nSatu jebakan: compound assignment menyimpan cast tersembunyi. Untuk `int x`, `x = x * 1.5` ditolak compiler, tetapi `x *= 1.5` diterima dan membuang desimalnya.",
          en: "`x += 6` is a short way to write `x = x + 6`. The same form exists for `-=`, `*=`, `/=` and `%=`. The whole right side is computed first, so `x /= 2 + 3` means `x = x / (2 + 3)`.\n\n`x++` and `++x` both add 1. The difference is the value they give to the expression. `x++` gives the old value, then adds. `++x` adds first, then gives the new value. `--` works the same way for subtracting 1.\n\nFollow the program below. Line 3 makes `x` equal 10. Line 4 gives `a` the old value, 10, and then `x` becomes 11. Line 5 raises `x` to 12 first, so `b` is 12 too. Line 7 computes 12 / 5 as an `int`, so line 8 prints 2.\n\nOne trap: a compound assignment contains a hidden cast. For an `int x`, `x = x * 1.5` is rejected by the compiler, but `x *= 1.5` is accepted and drops the decimals.",
        },
        code: `void main() {
  int x = 4;
  x += 6;
  int a = x++;
  int b = ++x;
  IO.println(a + " " + b + " " + x);
  x /= 2 + 3;
  IO.println(x);
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Cek ini saat membaca expression. Lihat tipenya. Kerjakan tanda kurung dulu. Kerjakan `*`, `/`, `%` sebelum `+`, `-`. Untuk yang setingkat, jalan dari kiri.\n\nUntuk `%`, lihat tanda angka di kiri. Untuk `++`, tanyakan: apakah operatornya di depan atau di belakang variabel?\n\nKesalahan yang sering terjadi: lupa bahwa `/` pada dua `int` membuang desimal, mengira `%` selalu positif, dan memakai nilai baru padahal `x++` memberikan nilai lama. Tulis nilai setiap variabel baris demi baris.",
          en: "Check this when you read an expression. Look at the types. Do parentheses first. Do `*`, `/`, `%` before `+`, `-`. On the same level, go from the left.\n\nFor `%`, look at the sign of the left number. For `++`, ask: is the operator before or after the variable?\n\nCommon mistakes: forgetting that `/` on two `int` values drops the decimals, thinking `%` is always positive, and using the new value when `x++` gives the old one. Write down every variable line by line.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-operators-1-precedence",
      prompt: predict,
      explanation: {
        id: "* dan / dikerjakan sebelum + dan -, kecuali ada tanda kurung. Operator yang setingkat dikerjakan dari kiri ke kanan, jadi 15 - 6 - 2 adalah 9 - 2. 25 / 4 menghasilkan int 6, lalu 6 * 4 adalah 24. Kesalahan umum adalah menjawab 25, seolah-olah desimalnya tidak dibuang.",
        en: "* and / run before + and -, unless parentheses say otherwise. Operators on the same level run from left to right, so 15 - 6 - 2 is 9 - 2. 25 / 4 gives the int 6, and then 6 * 4 is 24. A common mistake is to answer 25, as if the decimals were not dropped.",
      },
      task: {
        type: "output",
        code: `void main() {
  IO.println(4 + 3 * 2);
  IO.println((4 + 3) * 2);
  IO.println(15 - 6 - 2);
  IO.println(25 / 4 * 4);
}`,
      },
    },
    {
      ...base,
      id: "java-operators-1-negative-remainder",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
  IO.println(-8 / 3 + " " + -8 % 3);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "-3 1", en: "-3 1" },
            { id: "-2 -2", en: "-2 -2" },
            { id: "-2 2", en: "-2 2" },
            { id: "-3 -2", en: "-3 -2" },
          ],
        },
      ],
      explanation: {
        id: "-8 / 3 kira-kira -2.67, dan desimalnya dibuang ke arah nol, jadi hasilnya -2, bukan -3. Sisanya adalah -8 - (-2 * 3) = -8 + 6 = -2. Tanda hasil % mengikuti angka di sebelah kiri, jadi jangan mengira % selalu positif.",
        en: "-8 / 3 is about -2.67, and the decimals are dropped toward zero, so the result is -2, not -3. The remainder is -8 - (-2 * 3) = -8 + 6 = -2. The sign of % follows the number on the left, so do not assume that % is always positive.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-operators-1-prefix-postfix",
      prompt: fill,
      explanation: {
        id: "a-- memberikan nilai lama dulu, lalu menurunkan a, jadi b = 8 dan a = 7. --a menurunkan a dulu, lalu memberikan nilai baru, jadi a = 6 dan c = 6.",
        en: "a-- hands over the old value and then lowers a, so b = 8 and a = 7. --a lowers a first and hands over the new value, so a = 6 and c = 6.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int a = 8;
  int b = a--;
  int c = --a;
}`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["a", "b"] },
          { line: 4, visit: 1, variables: ["a", "b", "c"] },
        ],
      },
    },
    {
      ...base,
      id: "java-operators-1-compound",
      prompt: predict,
      explanation: {
        id: "x *= 1 + 2 berarti x = x * (1 + 2), yaitu 18, lalu x %= 7 menghasilkan 4. x++ mencetak 4 walaupun x sudah menjadi 5 setelahnya. ++x menaikkan x menjadi 6 sebelum dikali 3, sehingga hasilnya 18.",
        en: "x *= 1 + 2 means x = x * (1 + 2), which is 18, and then x %= 7 gives 4. x++ prints 4 even though x is 5 afterwards. ++x raises x to 6 before the multiplication by 3, so the result is 18.",
      },
      task: {
        type: "output",
        code: `void main() {
  int x = 6;
  x *= 1 + 2;
  x %= 7;
  IO.println(x++);
  IO.println(x);
  IO.println(++x * 3);
}`,
      },
    },
    {
      ...base,
      id: "java-operators-1-mixed-trace",
      prompt: fill,
      explanation: {
        id: "Di baris 3, i++ memberikan 3, jadi total = 12 dan i = 4. Di baris 4, ++i memberikan 5, lalu 5 % 3 = 2 ditambahkan ke total sehingga menjadi 14. Baris 5 menghitung 14 / 5 sebagai int, jadi total menjadi 2, bukan 2.8.",
        en: "On line 3, i++ hands over 3, so total = 12 and i = 4. On line 4, ++i hands over 5, then 5 % 3 = 2 is added to total, which becomes 14. Line 5 computes 14 / 5 as an int, so total becomes 2, not 2.8.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int i = 3;
  int total = i++ * 4;
  total += ++i % 3;
  total /= i;
}`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["i", "total"] },
          { line: 4, visit: 1, variables: ["i", "total"] },
          { line: 5, visit: 1, variables: ["i", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-operators-1-wrap-minute",
      prompt: {
        id: "wrapMinute(minute, shift) menggeser jarum menit sebanyak shift menit dan mengembalikan menit dari 0 sampai 59. minute adalah bilangan bulat 0 sampai 59. shift adalah bilangan bulat dari -100000 sampai 100000. Kode ini salah untuk shift negatif. Perbaiki.",
        en: "wrapMinute(minute, shift) moves the minute hand by shift minutes and returns a minute from 0 to 59. minute is a whole number from 0 to 59. shift is a whole number from -100000 to 100000. This code is wrong for a negative shift. Fix it.",
      },
      starter: `int wrapMinute(int minute, int shift) {
  return (minute + shift) % 60;
}`,
      solution: `int wrapMinute(int minute, int shift) {
  return Math.floorMod(minute + shift, 60);
}`,
      explanation: {
        id: "% bisa menghasilkan angka negatif, misalnya -5 % 60 adalah -5. Math.floorMod selalu memberi 0 sampai 59 untuk pembagi 60. Cara lain adalah ((minute + shift) % 60 + 60) % 60. Menambah 60 saja tanpa % pertama gagal untuk shift yang sangat negatif.",
        en: "% can give a negative number, for example -5 % 60 is -5. Math.floorMod always gives 0 to 59 for the divisor 60. Another way is ((minute + shift) % 60 + 60) % 60. Adding 60 without the first % fails for a very negative shift.",
      },
      task: {
        type: "code",
        tests: [
          { call: "wrapMinute(50, 20)", expected: "10" },
          { call: "wrapMinute(5, -10)", expected: "55" },
          { call: "wrapMinute(0, -60)", expected: "0", hidden: true },
          { call: "wrapMinute(59, 1)", expected: "0", hidden: true },
          { call: "wrapMinute(10, -135)", expected: "55", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-operators-1-average",
      prompt: predict,
      ...varying(
        [8, 13],
        (int) => {
          const a = int(2, 12);
          return [a, a + 2 * int(1, 6) + 1];
        },
        ([a, b]) => ({
          explanation: {
            id: `Tanpa tanda kurung, hanya b yang dibagi: ${b} / 2 adalah ${Math.floor(b / 2)}, sehingga hasilnya ${a + Math.floor(b / 2)}. (a + b) / 2 membagi ${a + b} sebagai int dan membuang desimal, hasilnya ${Math.floor((a + b) / 2)}. Membagi dengan 2.0 menghasilkan double ${((a + b) / 2).toFixed(1)}.`,
            en: `Without parentheses only b is divided: ${b} / 2 is ${Math.floor(b / 2)}, so the result is ${a + Math.floor(b / 2)}. (a + b) / 2 divides ${a + b} as an int and drops the decimals, giving ${Math.floor((a + b) / 2)}. Dividing by 2.0 gives the double ${((a + b) / 2).toFixed(1)}.`,
          },
          task: {
            type: "output",
            code: `void main() {
  int a = ${a};
  int b = ${b};
  IO.println(a + b / 2);
  IO.println((a + b) / 2);
  IO.println((a + b) / 2.0);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-operators-1-power",
      prompt: predict,
      ...varying(
        [5, 3],
        (int) => [2 * int(1, 7) + 1, int(1, 9)],
        ([side, extra]) => ({
          explanation: {
            id: `Math.pow selalu memberi double, jadi baris pertama mencetak ${side * side}.0. int ditambah double juga menjadi double, ${side * side + extra}.0. Math.pow(side, 2) / 2 menyimpan desimalnya, sedangkan side * side / 2 adalah pembagian int yang membuangnya.`,
            en: `Math.pow always gives a double, so the first line prints ${side * side}.0. An int plus a double is a double too, ${side * side + extra}.0. Math.pow(side, 2) / 2 keeps the decimals, while side * side / 2 is int division and drops them.`,
          },
          task: {
            type: "output",
            code: `void main() {
  int side = ${side};
  IO.println(Math.pow(side, 2));
  IO.println(Math.pow(side, 2) + ${extra});
  IO.println(Math.pow(side, 2) / 2);
  IO.println(side * side / 2);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-operators-1-hidden-cast",
      prompt: predict,
      ...varying(
        [7],
        (int) => [2 * int(2, 30) + 1],
        ([start]) => {
          const first = Math.trunc(start * 1.5);
          const second = Math.trunc(first + 2.9);
          const third = Math.trunc(second * 0.5);
          return {
            explanation: {
              id: `x bertipe int, jadi setiap compound assignment membuang desimal sebelum menyimpan. ${start} * 1.5 = ${start * 1.5} menjadi ${first}. ${first} + 2.9 menjadi ${second}, bukan dibulatkan ke atas. ${second} * 0.5 = ${(second * 0.5).toFixed(1)} menjadi ${third}.`,
              en: `x is an int, so every compound assignment drops the decimals before storing. ${start} * 1.5 = ${start * 1.5} becomes ${first}. ${first} + 2.9 becomes ${second}, it is not rounded up. ${second} * 0.5 = ${(second * 0.5).toFixed(1)} becomes ${third}.`,
            },
            task: {
              type: "output",
              code: `void main() {
  int x = ${start};
  x *= 1.5;
  IO.println(x);
  x += 2.9;
  IO.println(x);
  x *= 0.5;
  IO.println(x);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-operators-1-swap-trace",
      prompt: fill,
      ...varying(
        [12, 47],
        (int) => [int(2, 30), int(31, 60)],
        ([a, b]) => ({
          explanation: {
            id: `Setelah baris 4, a menyimpan jumlahnya, ${a + b}. Baris 5 menghitung ${a + b} - ${b} = ${a}, jadi b mendapat nilai awal a. Baris 6 menghitung ${a + b} - ${a} = ${b}. Kedua nilai tertukar. Kesalahan umum adalah memakai nilai lama a di baris 5.`,
            en: `After line 4, a holds the sum, ${a + b}. Line 5 computes ${a + b} - ${b} = ${a}, so b gets the first value of a. Line 6 computes ${a + b} - ${a} = ${b}. The two values are swapped. A common mistake is to use the old a on line 5.`,
          },
          task: {
            type: "trace",
            code: `void main() {
  int a = ${a};
  int b = ${b};
  a = a + b;
  b = a - b;
  a = a - b;
}`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["a", "b"] },
              { line: 5, visit: 1, variables: ["a", "b"] },
              { line: 6, visit: 1, variables: ["a", "b"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-operators-1-build-number",
      prompt: fill,
      ...varying(
        [6, 2, 9],
        (int) => [int(1, 9), int(1, 9), int(0, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Mengalikan dengan 10 menggeser digit ke kiri dan memberi tempat untuk digit baru: ${x}, lalu ${x * 10 + y}, lalu ${x * 100 + y * 10 + z}. number %= 100 mengambil dua digit terakhir, yaitu ${y * 10 + z}.`,
            en: `Multiplying by 10 moves the digits left and makes room for a new one: ${x}, then ${x * 10 + y}, then ${x * 100 + y * 10 + z}. number %= 100 keeps the last two digits, which is ${y * 10 + z}.`,
          },
          task: {
            type: "trace",
            code: `void main() {
  int number = ${x};
  number = number * 10 + ${y};
  number = number * 10 + ${z};
  number %= 100;
}`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["number"] },
              { line: 4, visit: 1, variables: ["number"] },
              { line: 5, visit: 1, variables: ["number"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-operators-1-odd-check",
      prompt: {
        id: "n adalah int apa saja, boleh negatif. == berarti sama dengan, dan != berarti tidak sama dengan. Kondisi mana yang bernilai true tepat saat n ganjil?",
        en: "n is any int and may be negative. == means equal to, and != means not equal to. Which condition is true exactly when n is odd?",
      },
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "n % 2 == 1", en: "n % 2 == 1" },
            { id: "n % 2 == -1", en: "n % 2 == -1" },
            { id: "n % 2 != 0", en: "n % 2 != 0" },
            { id: "n / 2 != 0", en: "n / 2 != 0" },
          ],
        },
      ],
      explanation: {
        id: "Untuk bilangan ganjil negatif, % memberi -1, misalnya -7 % 2 adalah -1. Jadi n % 2 == 1 gagal untuk angka negatif, dan n % 2 == -1 gagal untuk angka positif. n / 2 != 0 juga true untuk bilangan genap seperti 4.",
        en: "For a negative odd number, % gives -1, for example -7 % 2 is -1. So n % 2 == 1 fails for negative numbers, and n % 2 == -1 fails for positive ones. n / 2 != 0 is also true for even numbers such as 4.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-operators-1-percentage",
      prompt: {
        id: "int done = 3 dan int total = 4. Expression mana yang menghasilkan 75?",
        en: "int done = 3 and int total = 4. Which expression gives 75?",
      },
      choices: [
        {
          prompt: { id: "Expression", en: "Expression" },
          options: [
            { id: "done / total * 100", en: "done / total * 100" },
            { id: "done * 100 / total", en: "done * 100 / total" },
            { id: "100 * (done / total)", en: "100 * (done / total)" },
            { id: "done / (total * 100)", en: "done / (total * 100)" },
          ],
        },
      ],
      explanation: {
        id: "done * 100 / total mengalikan dulu: 300 / 4 = 75. Tiga pilihan lain menghasilkan 0, karena pembagian int yang nilainya kurang dari 1 menjadi 0, dan 0 dikali 100 tetap 0.",
        en: "done * 100 / total multiplies first: 300 / 4 = 75. The other three options give 0, because an int division with a value below 1 becomes 0, and 0 times 100 is still 0.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-operators-1-digit-sum",
      prompt: {
        id: "Tulis digitSum(n) yang mengembalikan jumlah digit dari n. n adalah bilangan bulat dari 0 sampai 999. Contoh: 472 menghasilkan 4 + 7 + 2 = 13. Tidak perlu loop.",
        en: "Write digitSum(n), which returns the sum of the digits of n. n is a whole number from 0 to 999. For example, 472 gives 4 + 7 + 2 = 13. No loop is needed.",
      },
      starter: `int digitSum(int n) {
  return n % 10;
}`,
      solution: `int digitSum(int n) {
  return n / 100 + n / 10 % 10 + n % 10;
}`,
      explanation: {
        id: "n % 10 mengambil digit satuan, n / 10 % 10 mengambil digit puluhan, dan n / 100 memberi digit ratusan. Pembagian int membuang desimal, dan di sini itu yang dibutuhkan.",
        en: "n % 10 takes the last digit, n / 10 % 10 takes the tens digit, and n / 100 gives the hundreds digit. int division drops the decimals, which is what you need here.",
      },
      task: {
        type: "code",
        tests: [
          { call: "digitSum(472)", expected: "13" },
          { call: "digitSum(7)", expected: "7" },
          { call: "digitSum(0)", expected: "0", hidden: true },
          { call: "digitSum(100)", expected: "1", hidden: true },
          { call: "digitSum(999)", expected: "27", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-operators-1-boxes",
      prompt: {
        id: "boxesNeeded(items, perBox) mengembalikan jumlah kotak yang dibutuhkan untuk semua barang. Satu kotak memuat perBox barang. items adalah bilangan bulat dari 0 sampai 100000, dan perBox dari 1 sampai 1000. Kode ini memberi satu kotak terlalu banyak pada sebagian kasus. Perbaiki.",
        en: "boxesNeeded(items, perBox) returns the number of boxes needed for all items. One box holds perBox items. items is a whole number from 0 to 100000, and perBox from 1 to 1000. This code gives one box too many in some cases. Fix it.",
      },
      starter: `int boxesNeeded(int items, int perBox) {
  return items / perBox + 1;
}`,
      solution: `int boxesNeeded(int items, int perBox) {
  return (items + perBox - 1) / perBox;
}`,
      explanation: {
        id: "Menambah 1 selalu salah saat barang pas memenuhi kotak, misalnya 12 barang dengan 3 per kotak, atau saat barang 0. Tambahkan perBox - 1 sebelum membagi, supaya hanya ada tambahan kotak kalau masih ada sisa.",
        en: "Always adding 1 is wrong when the items fill the boxes exactly, such as 12 items with 3 per box, or when there are 0 items. Add perBox - 1 before dividing, so an extra box appears only when something is left over.",
      },
      task: {
        type: "code",
        tests: [
          { call: "boxesNeeded(10, 3)", expected: "4" },
          { call: "boxesNeeded(12, 3)", expected: "4" },
          { call: "boxesNeeded(0, 5)", expected: "0", hidden: true },
          { call: "boxesNeeded(1, 5)", expected: "1", hidden: true },
          { call: "boxesNeeded(20, 20)", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

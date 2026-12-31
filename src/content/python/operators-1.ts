import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "operators-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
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
          id: "Bayangkan kalkulator. Kamu memasukkan angka, menekan tombol, lalu mendapat hasil. Di program, tombol itu disebut operator, dan angka yang diolah disebut operand. Gabungan keduanya disebut expression, misalnya `3 + 4`.\n\nAda `+`, `-`, `*` untuk kali, dan `**` untuk pangkat. Pembagian punya tiga operator: `/` memberi hasil bagi lengkap, `//` memberi hasil bagi yang dibulatkan ke bawah, dan `%` memberi sisa bagi.\n\n`/` selalu menghasilkan angka desimal. `9 / 2` adalah 4.5, dan `8 / 2` adalah 4.0. Expression selalu menghasilkan sebuah nilai, dan nilai itu bisa disimpan di variabel atau langsung dicetak.",
          en: "Picture a calculator. You enter numbers, press a key, and get a result. In a program, the key is called an operator, and the numbers it works on are called operands. Together they form an expression, such as `3 + 4`.\n\nThere is `+`, `-`, `*` for multiply, and `**` for power. Division has three operators: `/` gives the full quotient, `//` gives the quotient rounded down, and `%` gives the remainder.\n\n`/` always gives a decimal number. `9 / 2` is 4.5, and `8 / 2` is 4.0. An expression always produces a value, and you can store that value in a variable or print it right away.",
        },
        code: `print(9 + 2)
print(9 / 2)
print(9 // 2)
print(9 % 2)
print(2 ** 4)`,
      },
      {
        title: { id: "Urutan pengerjaan dan tanda kurung", en: "Order of operations and parentheses" },
        body: {
          id: "Komputer tidak selalu menghitung dari kiri ke kanan. Urutannya: tanda kurung dulu, lalu `**`, kemudian `*`, `/`, `//`, `%`, dan terakhir `+` dan `-`. Jadi `2 + 4 * 5` adalah 22, sedangkan `(2 + 4) * 5` adalah 30.\n\nOperator yang setingkat dikerjakan dari kiri ke kanan. `10 - 4 - 3` berarti `(10 - 4) - 3`, hasilnya 3. Pengecualiannya `**`, yang dikerjakan dari kanan. `2 ** 3 ** 2` berarti `2 ** 9`, yaitu 512.\n\nKalau ragu, tulis tanda kurung. Pembaca kode, termasuk kamu sendiri minggu depan, akan lebih cepat paham.",
          en: "The computer does not always work from left to right. The order is: parentheses first, then `**`, then `*`, `/`, `//`, `%`, and finally `+` and `-`. So `2 + 4 * 5` is 22, while `(2 + 4) * 5` is 30.\n\nOperators on the same level run from left to right. `10 - 4 - 3` means `(10 - 4) - 3`, which gives 3. The exception is `**`, which runs from the right. `2 ** 3 ** 2` means `2 ** 9`, which is 512.\n\nWhen in doubt, write parentheses. Anyone reading the code, including you next week, will understand it faster.",
        },
      },
      {
        title: { id: "// dan % bekerja berpasangan", en: "// and % work as a pair" },
        body: {
          id: "Misalkan kamu membagi 17 permen ke 5 anak. Tiap anak dapat 3 dan tersisa 2. `17 // 5` memberi 3, dan `17 % 5` memberi 2. Keduanya selalu cocok: `3 * 5 + 2` kembali menjadi 17.\n\nSisa bagi berguna untuk memeriksa bilangan genap (`n % 2` bernilai 0), mengambil digit terakhir dari bilangan positif (`n % 10`), atau membuat hitungan yang berputar seperti jam.\n\nHati-hati dengan angka negatif. `//` membulatkan ke bawah, jadi `-17 // 5` adalah -4, bukan -3. Sisanya mengikuti: `-4 * 5` adalah -20, dan dari -20 ke -17 ada 3. Jadi `-17 % 5` adalah 3.\n\nAturan singkatnya: hasil `%` yang bukan 0 punya tanda yang sama dengan angka di kanan. Dengan pembagi positif, hasilnya tidak pernah negatif.",
          en: "Say you share 17 candies among 5 children. Each child gets 3 and 2 are left over. `17 // 5` gives 3, and `17 % 5` gives 2. The two always fit together: `3 * 5 + 2` is 17 again.\n\nThe remainder helps you check for even numbers (`n % 2` is 0), take the last digit of a positive number (`n % 10`), or make a count that wraps around like a clock.\n\nBe careful with negative numbers. `//` rounds down, so `-17 // 5` is -4, not -3. The remainder follows from that: `-4 * 5` is -20, and from -20 to -17 is 3. So `-17 % 5` is 3.\n\nThe short rule: a `%` result that is not 0 has the same sign as the number on the right. With a positive divisor, the result is never negative.",
        },
        code: `print(17 // 5, 17 % 5)
print(-17 // 5, -17 % 5)
print(17 // -5, 17 % -5)
print(-4 * 5 + 3)`,
      },
      {
        title: { id: "Compound assignment", en: "Compound assignment" },
        body: {
          id: "`x += 5` adalah cara singkat untuk `x = x + 5`. Bentuk yang sama ada untuk operator lain, misalnya `-=`, `*=`, `//=`, dan `%=`. Sisi kanan dihitung utuh dulu, jadi `x *= 2 + 1` berarti `x = x * (2 + 1)`.\n\nPython tidak punya `++` atau `--` untuk menambah atau mengurangi 1. Tulis `x += 1` atau `x -= 1`. Menulis `x++` adalah syntax error. Menulis `++x` tidak error, tetapi hanya memberi tanda plus dua kali, jadi `x` tidak berubah.\n\nIkuti program di bawah. Baris 2 membuat `x` bernilai 8. Baris 3 menghitung 8 * 3, jadi `x` menjadi 24 dan baris 4 mencetaknya. Baris 5 menghitung `24 // 5`, sehingga baris 6 mencetak 4.",
          en: "`x += 5` is a short way to write `x = x + 5`. The same form exists for other operators, such as `-=`, `*=`, `//=` and `%=`. The whole right side is computed first, so `x *= 2 + 1` means `x = x * (2 + 1)`.\n\nPython has no `++` or `--` to add or subtract 1. Write `x += 1` or `x -= 1`. Writing `x++` is a syntax error. Writing `++x` is not an error, but it only puts a plus sign in front twice, so `x` does not change.\n\nFollow the program below. Line 2 makes `x` equal 8. Line 3 computes 8 * 3, so `x` becomes 24 and line 4 prints it. Line 5 computes `24 // 5`, so line 6 prints 4.",
        },
        code: `x = 3
x += 5
x *= 2 + 1
print(x)
x //= 5
print(x)`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Cek ini saat membaca expression. Kerjakan tanda kurung dulu, lalu `**`. Kerjakan `*`, `/`, `//`, `%` sebelum `+`, `-`. Untuk yang setingkat, jalan dari kiri, kecuali `**`.\n\nUntuk `//` dengan angka negatif, bulatkan ke bawah. Untuk `%`, lihat tanda angka di kanan.\n\nKesalahan yang sering terjadi: mengira `/` memberi bilangan bulat, mengira `//` hanya membuang desimal, dan lupa bahwa `x + 1` saja tidak mengubah `x`. Tulis nilai setiap variabel baris demi baris.",
          en: "Check this when you read an expression. Do parentheses first, then `**`. Do `*`, `/`, `//`, `%` before `+`, `-`. On the same level, go from the left, except for `**`.\n\nFor `//` with negative numbers, round down. For `%`, look at the sign of the number on the right.\n\nCommon mistakes: thinking `/` gives a whole number, thinking `//` only drops the decimals, and forgetting that `x + 1` alone does not change `x`. Write down every variable line by line.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-operators-1-precedence",
      prompt: predict,
      explanation: {
        id: "* dan / dikerjakan sebelum + dan -, kecuali ada tanda kurung. Operator yang setingkat dikerjakan dari kiri ke kanan, jadi 12 - 5 - 4 adalah 7 - 4 dan 24 / 4 * 3 adalah 6.0 * 3. Hasilnya 18.0 karena / selalu memberi float. Kesalahan umum adalah menghitung 24 / (4 * 3).",
        en: "* and / run before + and -, unless parentheses say otherwise. Operators on the same level run from left to right, so 12 - 5 - 4 is 7 - 4 and 24 / 4 * 3 is 6.0 * 3. The result is 18.0 because / always gives a float. A common mistake is to compute 24 / (4 * 3).",
      },
      task: {
        type: "output",
        code: `print(3 + 2 * 5)
print((3 + 2) * 5)
print(12 - 5 - 4)
print(24 / 4 * 3)`,
      },
    },
    {
      ...base,
      id: "python-operators-1-negative-floor",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: "print(-7 // 3, -7 % 3)",
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "-2 -1", en: "-2 -1" },
            { id: "-3 2", en: "-3 2" },
            { id: "-2 1", en: "-2 1" },
            { id: "-3 -1", en: "-3 -1" },
          ],
        },
      ],
      explanation: {
        id: "-7 / 3 kira-kira -2.33, dan // membulatkan ke bawah menjadi -3, bukan -2. Sisanya adalah jarak dari -3 * 3 = -9 ke -7, yaitu 2. Dengan pembagi positif, hasil % tidak pernah negatif.",
        en: "-7 / 3 is about -2.33, and // rounds down to -3, not -2. The remainder is the distance from -3 * 3 = -9 to -7, which is 2. With a positive divisor, the result of % is never negative.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-operators-1-hours",
      prompt: fill,
      explanation: {
        id: "135 // 60 adalah 2 dan 135 % 60 adalah 15. Baris 4 mengerjakan perkalian dulu: 2 * 60 - 15 = 105. Baris 5 memakai minutes yang baru, jadi hours menjadi 1. rest tetap 15 karena baris 3 tidak dijalankan lagi.",
        en: "135 // 60 is 2 and 135 % 60 is 15. Line 4 multiplies first: 2 * 60 - 15 = 105. Line 5 uses the new minutes, so hours becomes 1. rest stays 15 because line 3 does not run again.",
      },
      task: {
        type: "trace",
        code: `minutes = 135
hours = minutes // 60
rest = minutes % 60
minutes = hours * 60 - rest
hours = minutes // 60`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["hours", "rest"] },
          { line: 5, visit: 1, variables: ["minutes", "hours", "rest"] },
        ],
      },
    },
    {
      ...base,
      id: "python-operators-1-compound",
      prompt: predict,
      explanation: {
        id: "x *= 1 + 3 berarti x = x * (1 + 3), yaitu 20, lalu x %= 7 menghasilkan 6. x -= 2 * 4 mengurangi 8, jadi x menjadi -2. x + 1 hanya menghitung -1 untuk dicetak dan tidak mengubah x, sehingga baris terakhir tetap mencetak -2.",
        en: "x *= 1 + 3 means x = x * (1 + 3), which is 20, and then x %= 7 gives 6. x -= 2 * 4 subtracts 8, so x becomes -2. x + 1 only computes -1 for printing and does not change x, so the last line still prints -2.",
      },
      task: {
        type: "output",
        code: `x = 5
x *= 1 + 3
x %= 7
print(x)
x -= 2 * 4
print(x + 1)
print(x)`,
      },
    },
    {
      ...base,
      id: "python-operators-1-mixed-trace",
      prompt: fill,
      explanation: {
        id: "% dan * setingkat, jadi baris 2 berjalan dari kiri: 7 % 4 = 3, lalu 3 * 3 = 9. Setelah i menjadi -3, i % 4 adalah 1 karena -3 = -1 * 4 + 1, sehingga total menjadi 10. Baris 5 menghitung 10 // -3, kira-kira -3.33, yang dibulatkan ke bawah menjadi -4.",
        en: "% and * are on the same level, so line 2 runs from the left: 7 % 4 = 3, then 3 * 3 = 9. After i becomes -3, i % 4 is 1 because -3 = -1 * 4 + 1, so total becomes 10. Line 5 computes 10 // -3, about -3.33, which rounds down to -4.",
      },
      task: {
        type: "trace",
        code: `i = 7
total = i % 4 * 3
i -= 10
total += i % 4
total //= i`,
        checkpoints: [
          { line: 2, visit: 1, variables: ["i", "total"] },
          { line: 4, visit: 1, variables: ["i", "total"] },
          { line: 5, visit: 1, variables: ["i", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-operators-1-shift-hour",
      prompt: {
        id: "shift_hour(hour, shift) menggeser jam pada jam dinding 12 jam sebanyak shift jam dan mengembalikan jam dari 1 sampai 12. hour adalah bilangan bulat 1 sampai 12. shift adalah bilangan bulat apa saja, boleh negatif dan boleh lebih dari 12. Kode ini memberi 0 saat seharusnya 12. Perbaiki.",
        en: "shift_hour(hour, shift) moves a 12-hour wall clock by shift hours and returns an hour from 1 to 12. hour is a whole number from 1 to 12. shift is any whole number, it may be negative and may be more than 12. This code gives 0 where it should give 12. Fix it.",
      },
      starter: `def shift_hour(hour, shift):
    return (hour + shift) % 12`,
      solution: `def shift_hour(hour, shift):
    return (hour - 1 + shift) % 12 + 1`,
      explanation: {
        id: "% 12 memberi angka 0 sampai 11, sedangkan jam dinding memakai 1 sampai 12. Kurangi 1 dulu, ambil % 12, lalu tambah 1 kembali. shift negatif sudah aman karena % dengan pembagi positif tidak pernah memberi angka negatif.",
        en: "% 12 gives a number from 0 to 11, while a wall clock uses 1 to 12. Subtract 1 first, take % 12, then add 1 back. A negative shift is already safe because % with a positive divisor never gives a negative number.",
      },
      task: {
        type: "code",
        tests: [
          { call: "shift_hour(9, 3)", expected: "12" },
          { call: "shift_hour(11, 3)", expected: "2" },
          { call: "shift_hour(12, 0)", expected: "12", hidden: true },
          { call: "shift_hour(1, -1)", expected: "12", hidden: true },
          { call: "shift_hour(5, -30)", expected: "11", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-operators-1-average",
      prompt: predict,
      ...varying(
        [7, 12],
        (int) => {
          const a = int(2, 12);
          return [a, a + 2 * int(1, 6) + 1];
        },
        ([a, b]) => ({
          explanation: {
            id: `Tanpa tanda kurung, hanya b yang dibagi 2: ${a} + ${(b / 2).toFixed(1)} = ${(a + b / 2).toFixed(1)}. Dengan tanda kurung, penjumlahan dikerjakan dulu: ${a + b} / 2 = ${((a + b) / 2).toFixed(1)}. // membulatkan hasil itu ke bawah menjadi ${Math.floor((a + b) / 2)}.`,
            en: `Without parentheses only b is divided by 2: ${a} + ${(b / 2).toFixed(1)} = ${(a + b / 2).toFixed(1)}. With parentheses the addition runs first: ${a + b} / 2 = ${((a + b) / 2).toFixed(1)}. // rounds that result down to ${Math.floor((a + b) / 2)}.`,
          },
          task: {
            type: "output",
            code: `a = ${a}
b = ${b}
print(a + b / 2)
print((a + b) / 2)
print((a + b) // 2)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-operators-1-power",
      prompt: predict,
      ...varying(
        [3, 7],
        (int) => [int(3, 4), int(2, 13)],
        ([a, k]) => ({
          explanation: {
            id: `** dikerjakan sebelum *, jadi baris pertama adalah ${k} * ${a * a} = ${k * a * a}, sedangkan tanda kurung membuat ${k * a} dipangkatkan menjadi ${(k * a) ** 2}. ** dikerjakan dari kanan, jadi 2 ** ${a} ** 2 adalah 2 ** ${a * a} = ${2 ** (a * a)}, bukan ${2 ** a} ** 2 = ${(2 ** a) ** 2}.`,
            en: `** runs before *, so the first line is ${k} * ${a * a} = ${k * a * a}, while the parentheses make ${k * a} get squared to ${(k * a) ** 2}. ** runs from the right, so 2 ** ${a} ** 2 is 2 ** ${a * a} = ${2 ** (a * a)}, not ${2 ** a} ** 2 = ${(2 ** a) ** 2}.`,
          },
          task: {
            type: "output",
            code: `print(${k} * ${a} ** 2)
print((${k} * ${a}) ** 2)
print(2 ** ${a} ** 2)
print((2 ** ${a}) ** 2)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-operators-1-plus-plus",
      prompt: predict,
      ...varying(
        [6, 4],
        (int) => [int(3, 20), int(2, 9)],
        ([x, step]) => ({
          explanation: {
            id: `Python tidak punya ++ atau --. ++x hanyalah dua tanda plus di depan x, dan --x adalah minus dari minus x, jadi keduanya memberi ${x} tanpa mengubah x. -x memberi ${-x}, juga tanpa mengubah x. Hanya x += ${step} yang menyimpan nilai baru, ${x + step}.`,
            en: `Python has no ++ or --. ++x is only two plus signs in front of x, and --x is the minus of minus x, so both give ${x} without changing x. -x gives ${-x}, also without changing x. Only x += ${step} stores a new value, ${x + step}.`,
          },
          task: {
            type: "output",
            code: `x = ${x}
print(++x)
print(--x)
print(-x)
x += ${step}
print(x)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-operators-1-swap-trace",
      prompt: fill,
      ...varying(
        [14, 41],
        (int) => [int(2, 30), int(31, 60)],
        ([a, b]) => ({
          explanation: {
            id: `Setelah baris 3, a menyimpan jumlahnya, ${a + b}. Baris 4 menghitung ${a + b} - ${b} = ${a}, jadi b mendapat nilai awal a. Baris 5 menghitung ${a + b} - ${a} = ${b}. Kedua nilai tertukar. Kesalahan umum adalah memakai nilai lama a di baris 4.`,
            en: `After line 3, a holds the sum, ${a + b}. Line 4 computes ${a + b} - ${b} = ${a}, so b gets the first value of a. Line 5 computes ${a + b} - ${a} = ${b}. The two values are swapped. A common mistake is to use the old a on line 4.`,
          },
          task: {
            type: "trace",
            code: `a = ${a}
b = ${b}
a = a + b
b = a - b
a = a - b`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["a", "b"] },
              { line: 4, visit: 1, variables: ["a", "b"] },
              { line: 5, visit: 1, variables: ["a", "b"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-operators-1-build-number",
      prompt: fill,
      ...varying(
        [5, 8, 3],
        (int) => [int(1, 9), int(1, 9), int(0, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Mengalikan dengan 10 menggeser digit ke kiri dan memberi tempat untuk digit baru: ${x}, lalu ${x * 10 + y}, lalu ${x * 100 + y * 10 + z}. number %= 100 mengambil dua digit terakhir, yaitu ${y * 10 + z}.`,
            en: `Multiplying by 10 moves the digits left and makes room for a new one: ${x}, then ${x * 10 + y}, then ${x * 100 + y * 10 + z}. number %= 100 keeps the last two digits, which is ${y * 10 + z}.`,
          },
          task: {
            type: "trace",
            code: `number = ${x}
number = number * 10 + ${y}
number = number * 10 + ${z}
number %= 100`,
            checkpoints: [
              { line: 2, visit: 1, variables: ["number"] },
              { line: 3, visit: 1, variables: ["number"] },
              { line: 4, visit: 1, variables: ["number"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-operators-1-minus-power",
      prompt: {
        id: "Tanda minus di depan angka juga sebuah operator. Apa output program ini?",
        en: "The minus sign in front of a number is an operator too. What does this program print?",
      },
      code: "print(-4 ** 2, (-4) ** 2)",
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "16 16", en: "16 16" },
            { id: "-16 16", en: "-16 16" },
            { id: "-8 16", en: "-8 16" },
            { id: "-16 -16", en: "-16 -16" },
          ],
        },
      ],
      explanation: {
        id: "** dikerjakan sebelum tanda minus di depan angka. Jadi -4 ** 2 berarti -(4 ** 2), yaitu -16. Tanda kurung membuat -4 yang dipangkatkan, dan -4 * -4 adalah 16.",
        en: "** runs before the minus sign in front of a number. So -4 ** 2 means -(4 ** 2), which is -16. The parentheses make -4 the number being squared, and -4 * -4 is 16.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-operators-1-divide-twice",
      prompt: {
        id: "a = 36, b = 6, dan c = 3. Expression mana yang hasilnya sama dengan a / b / c?",
        en: "a = 36, b = 6 and c = 3. Which expression gives the same result as a / b / c?",
      },
      choices: [
        {
          prompt: { id: "Expression", en: "Expression" },
          options: [
            { id: "a / (b / c)", en: "a / (b / c)" },
            { id: "a * c / b", en: "a * c / b" },
            { id: "a / (b * c)", en: "a / (b * c)" },
            { id: "a / b * c", en: "a / b * c" },
          ],
        },
      ],
      explanation: {
        id: "a / b / c dikerjakan dari kiri: 36 / 6 = 6.0, lalu 6.0 / 3 = 2.0. Membagi dua kali sama dengan membagi sekali dengan hasil kali b dan c, yaitu 36 / 18 = 2.0. Tiga pilihan lain menghasilkan 18.0.",
        en: "a / b / c runs from the left: 36 / 6 = 6.0, then 6.0 / 3 = 2.0. Dividing twice is the same as dividing once by the product of b and c, which is 36 / 18 = 2.0. The other three options give 18.0.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-operators-1-digit-sum",
      prompt: {
        id: "Tulis digit_sum(n) yang mengembalikan jumlah digit dari n. n adalah bilangan bulat dari 0 sampai 999. Contoh: 472 menghasilkan 4 + 7 + 2 = 13. Tidak perlu loop.",
        en: "Write digit_sum(n), which returns the sum of the digits of n. n is a whole number from 0 to 999. For example, 472 gives 4 + 7 + 2 = 13. No loop is needed.",
      },
      starter: `def digit_sum(n):
    return n % 10`,
      solution: `def digit_sum(n):
    return n // 100 + n // 10 % 10 + n % 10`,
      explanation: {
        id: "n % 10 mengambil digit satuan, n // 10 % 10 mengambil digit puluhan, dan n // 100 memberi digit ratusan. Pakai //, karena / menghasilkan float dengan desimal.",
        en: "n % 10 takes the last digit, n // 10 % 10 takes the tens digit, and n // 100 gives the hundreds digit. Use //, because / gives a float with decimals.",
      },
      task: {
        type: "code",
        tests: [
          { call: "digit_sum(472)", expected: "13" },
          { call: "digit_sum(7)", expected: "7" },
          { call: "digit_sum(0)", expected: "0", hidden: true },
          { call: "digit_sum(100)", expected: "1", hidden: true },
          { call: "digit_sum(999)", expected: "27", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-operators-1-boxes",
      prompt: {
        id: "boxes_needed(items, per_box) mengembalikan jumlah kotak yang dibutuhkan untuk semua barang. Satu kotak memuat per_box barang. items adalah bilangan bulat 0 atau lebih, dan per_box 1 atau lebih. Kode ini memberi satu kotak terlalu banyak pada sebagian kasus. Perbaiki.",
        en: "boxes_needed(items, per_box) returns the number of boxes needed for all items. One box holds per_box items. items is a whole number, 0 or more, and per_box is 1 or more. This code gives one box too many in some cases. Fix it.",
      },
      starter: `def boxes_needed(items, per_box):
    return items // per_box + 1`,
      solution: `def boxes_needed(items, per_box):
    return (items + per_box - 1) // per_box`,
      explanation: {
        id: "Menambah 1 selalu salah saat barang pas memenuhi kotak, misalnya 12 barang dengan 3 per kotak, atau saat barang 0. Tambahkan per_box - 1 sebelum membagi, supaya hanya ada tambahan kotak kalau masih ada sisa.",
        en: "Always adding 1 is wrong when the items fill the boxes exactly, such as 12 items with 3 per box, or when there are 0 items. Add per_box - 1 before dividing, so an extra box appears only when something is left over.",
      },
      task: {
        type: "code",
        tests: [
          { call: "boxes_needed(10, 3)", expected: "4" },
          { call: "boxes_needed(12, 3)", expected: "4" },
          { call: "boxes_needed(0, 5)", expected: "0", hidden: true },
          { call: "boxes_needed(1, 5)", expected: "1", hidden: true },
          { call: "boxes_needed(20, 20)", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

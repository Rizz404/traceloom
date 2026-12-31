import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "variables-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const variables2: LevelContent = {
  lesson: {
    level: "variables-2",
    sections: [
      {
        title: { id: "Setiap variabel punya tipe", en: "Every variable has a type" },
        body: {
          id: "Botol air dan kotak telur punya bentuk yang berbeda karena isinya berbeda. Variabel di Java juga begitu. Tipenya ditentukan saat variabel dibuat, dan tidak bisa berubah.\n\nLima tipe yang sering kamu temui adalah `int` untuk bilangan bulat, `double` untuk angka desimal, `boolean` untuk `true` atau `false`, `char` untuk satu karakter dalam kutip tunggal, dan `String` untuk teks dalam kutip ganda.\n\nKamu juga bisa menulis `var`. Compiler lalu menentukan tipenya dari nilai awal. Ini disebut inference. `var year = 2025;` sama artinya dengan `int year = 2025;`. Karena butuh nilai awal, `var year;` saja ditolak.\n\n`var` tidak membuat tipenya bebas. Setelah `var year = 2025;`, baris `year = \"new\";` ditolak compiler, sama seperti untuk `int`.",
          en: "A water bottle and an egg box have different shapes because their contents differ. Variables in Java are like that too. The type is fixed when the variable is created, and it cannot change.\n\nFive types you meet often are `int` for whole numbers, `double` for decimal numbers, `boolean` for `true` or `false`, `char` for one character in single quotes, and `String` for text in double quotes.\n\nYou can also write `var`. The compiler then works out the type from the first value. This is called inference. `var year = 2025;` means the same as `int year = 2025;`. Because it needs a first value, `var year;` alone is rejected.\n\n`var` does not make the type free. After `var year = 2025;`, the line `year = \"new\";` is rejected by the compiler, just as it is for an `int`.",
        },
        code: `void main() {
  int age = 20;
  double height = 1.7;
  char grade = 'A';
  boolean ready = true;
  String city = "Bandung";
  var year = 2025;
  IO.println(city + " " + age + " " + height);
  IO.println(grade);
  IO.println(ready);
  IO.println(year + 1);
}`,
      },
      {
        title: { id: "Pembagian dan cast", en: "Division and casts" },
        body: {
          id: "Membagi dua `int` menghasilkan `int`. Angka di belakang titik dibuang, bukan dibulatkan. `17 / 5` adalah 3. Kalau salah satu sisinya `double`, hasilnya `double`, jadi `17 / 5.0` adalah 3.4.\n\n`int` boleh masuk ke `double` tanpa kode tambahan. Ini disebut widening. Perhatikan baris 4: bagian kanan dihitung dulu sebagai `int`, hasilnya 3, baru diubah menjadi 3.0. Desimalnya sudah hilang.\n\nArah sebaliknya bisa kehilangan data, jadi `int x = 3.9;` ditolak compiler. Kamu harus menulis cast, yaitu tipe tujuan dalam tanda kurung: `(int) 3.9`. Cast ke `int` membuang desimal ke arah nol, jadi baris 7 mencetak -3.\n\nCast bekerja pada nilai tepat di kanannya. `(double) 7 / 2` mengubah 7 dulu, lalu membagi, hasilnya 3.5. `(double) (7 / 2)` membagi dulu, hasilnya 3.0.",
          en: "Dividing two `int` values gives an `int`. The digits after the point are dropped, not rounded. `17 / 5` is 3. When one side is a `double`, the result is a `double`, so `17 / 5.0` is 3.4.\n\nAn `int` may go into a `double` without extra code. This is called widening. Look at line 4: the right side is computed first as an `int`, which gives 3, and only then turned into 3.0. The decimals are already gone.\n\nThe other direction can lose data, so `int x = 3.9;` is rejected by the compiler. You have to write a cast, the target type in parentheses: `(int) 3.9`. A cast to `int` drops the decimals toward zero, so line 7 prints -3.\n\nA cast works on the value right after it. `(double) 7 / 2` converts 7 first and then divides, which gives 3.5. `(double) (7 / 2)` divides first, which gives 3.0.",
        },
        code: `void main() {
  IO.println(17 / 5);
  IO.println(17 / 5.0);
  double half = 7 / 2;
  IO.println(half);
  IO.println((double) 7 / 2);
  IO.println((int) -3.9);
}`,
      },
      {
        title: { id: "int punya batas", en: "An int has a limit" },
        body: {
          id: "Penunjuk jarak di mobil lama kembali ke 000000 setelah 999999. `int` juga punya batas. Nilai terbesarnya 2147483647. Kalau hasil hitungan melewatinya, nilainya berputar dan menjadi angka yang salah, sering kali negatif. Ini disebut overflow, dan tidak menimbulkan error.\n\nUntuk angka yang lebih besar, pakai `long`. Akhiran `L` membuat angka menjadi `long`. Kalau `int` bertemu `long`, hitungannya memakai `long`.\n\nJebakannya ada di baris 5. Variabelnya `long`, tetapi `50000 * 50000` adalah hitungan dua `int`. Hasil 2500000000 tidak muat, jadi berputar menjadi -1794967296 sebelum disimpan. Di baris 7, satu sisi sudah `long`, jadi hasilnya benar.",
          en: "The distance counter in an old car goes back to 000000 after 999999. An `int` has a limit too. Its largest value is 2147483647. When a result goes past it, the value wraps around to a wrong number, often a negative one. This is called overflow, and it causes no error.\n\nFor larger numbers, use `long`. The suffix `L` makes a number a `long`. When an `int` meets a `long`, the calculation uses `long`.\n\nThe trap is on line 5. The variable is a `long`, but `50000 * 50000` is a calculation with two `int` values. The result 2500000000 does not fit, so it wraps to -1794967296 before it is stored. On line 7 one side is already a `long`, so the result is right.",
        },
        code: `void main() {
  int max = 2147483647;
  IO.println(max + 1);
  IO.println(max + 1L);
  long wrong = 50000 * 50000;
  IO.println(wrong);
  long right = 50000L * 50000;
  IO.println(right);
}`,
      },
      {
        title: { id: "Tanda plus dengan teks dan char", en: "The plus sign with text and char" },
        body: {
          id: "Operator `+` menjumlahkan dua angka. Kalau salah satu sisinya `String`, ia menggabungkan teks. Urutannya dari kiri ke kanan.\n\nBaris 3 menggabungkan `\"4\"` dengan 1 menjadi `41`. Baris 4 menjumlahkan `2 + 3` dulu menjadi 5, lalu menggabungkannya menjadi `54`. Di baris 5 teks muncul lebih awal, jadi semuanya digabung menjadi `423`.\n\n`char` terlihat seperti teks, tetapi disimpan sebagai nomor karakter. Nomor `'A'` adalah 65. Jadi `'A' + 1` menghasilkan `int` 66, bukan huruf. Untuk mendapat huruf berikutnya, beri cast ke `char`, seperti di baris 7 yang mencetak `B`.",
          en: "The `+` operator adds two numbers. When one side is a `String`, it joins text. The order is from left to right.\n\nLine 3 joins `\"4\"` with 1 into `41`. Line 4 adds `2 + 3` into 5 first, then joins it into `54`. On line 5 the text comes first, so everything is joined into `423`.\n\nA `char` looks like text, but it is stored as a character number. The number of `'A'` is 65. So `'A' + 1` gives the `int` 66, not a letter. To get the next letter, cast back to `char`, as on line 7, which prints `B`.",
        },
        code: `void main() {
  String qty = "4";
  IO.println(qty + 1);
  IO.println(2 + 3 + qty);
  IO.println(qty + 2 + 3);
  IO.println('A' + 1);
  IO.println((char) ('A' + 1));
}`,
      },
      {
        title: { id: "Dari teks ke angka", en: "From text to number" },
        body: {
          id: "Cast tidak bisa mengubah `String` menjadi angka. `(int) \"12\"` ditolak compiler. Pakai `Integer.parseInt()` untuk bilangan bulat dan `Double.parseDouble()` untuk angka desimal. Untuk arah sebaliknya, pakai `String.valueOf()`.\n\nKalau teksnya bukan angka yang cocok, program berhenti dengan `NumberFormatException` saat baris itu dijalankan. Contohnya `Integer.parseInt(\"ten\")`, `Integer.parseInt(\"\")`, dan juga `Integer.parseInt(\"12.5\")`, karena 12.5 bukan bilangan bulat.\n\nPerhatikan baris 4. `String.valueOf(7)` menghasilkan teks, jadi `+ 1` menggabungkan dan mencetak `71`.",
          en: "A cast cannot turn a `String` into a number. `(int) \"12\"` is rejected by the compiler. Use `Integer.parseInt()` for whole numbers and `Double.parseDouble()` for decimal numbers. For the other direction, use `String.valueOf()`.\n\nWhen the text is not a fitting number, the program stops with a `NumberFormatException` when that line runs. Examples are `Integer.parseInt(\"ten\")`, `Integer.parseInt(\"\")`, and also `Integer.parseInt(\"12.5\")`, because 12.5 is not a whole number.\n\nLook at line 4. `String.valueOf(7)` gives text, so `+ 1` joins and prints `71`.",
        },
        code: `void main() {
  IO.println(Integer.parseInt("12") + 1);
  IO.println((int) Double.parseDouble("12.5"));
  IO.println(String.valueOf(7) + 1);
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Sebelum menebak hasil sebuah ekspresi, tanyakan tipe setiap nilainya. Tipe variabel penampung tidak mengubah cara bagian kanan dihitung.\n\nUntuk `/`, dua `int` memberi `int`. Untuk `+`, baca dari kiri ke kanan dan perhatikan kapan `String` pertama kali muncul. Untuk angka besar, cek apakah hitungannya melewati batas `int`.\n\nWidening berjalan sendiri. Narrowing, misalnya dari `double` ke `int`, butuh cast dan bisa membuang data.",
          en: "Before you predict the result of an expression, ask for the type of each value. The type of the variable that receives the result does not change how the right side is computed.\n\nFor `/`, two `int` values give an `int`. For `+`, read from left to right and note when a `String` first appears. For large numbers, check whether the calculation goes past the limit of `int`.\n\nWidening happens by itself. Narrowing, for example from `double` to `int`, needs a cast and can drop data.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-variables-2-division",
      prompt: predict,
      explanation: {
        id: "9 / 2 adalah pembagian dua int, jadi desimalnya dibuang dan hasilnya 4. Dengan 2.0 hasilnya double, yaitu 4.5. Desimal dibuang ke arah nol, sehingga -9 / 2 adalah -4, bukan -5. Pada baris 5 pembagian selesai lebih dulu sebagai int, baru 4 menjadi 4.0. Cast membuang desimal dan tidak membulatkan, jadi 4.9 menjadi 4.",
        en: "9 / 2 divides two ints, so the decimals are dropped and the result is 4. With 2.0 the result is a double, 4.5. Decimals are dropped toward zero, so -9 / 2 is -4, not -5. On line 5 the division finishes first as an int, and only then does 4 become 4.0. A cast drops decimals and does not round, so 4.9 becomes 4.",
      },
      task: {
        type: "output",
        code: `void main() {
  IO.println(9 / 2);
  IO.println(9 / 2.0);
  IO.println(-9 / 2);
  double d = 9 / 2;
  IO.println(d);
  IO.println((int) 4.9);
}`,
      },
    },
    {
      ...base,
      id: "java-variables-2-plus",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
  String text = "6";
  int number = Integer.parseInt(text);
  IO.println(text + 2);
  IO.println(number + 2);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "8, lalu 8", en: "8, then 8" },
            { id: "62, lalu 8", en: "62, then 8" },
            { id: "62, lalu 62", en: "62, then 62" },
            { id: "Kode tidak bisa di-compile", en: "The code does not compile" },
          ],
        },
      ],
      explanation: {
        id: "text adalah String, jadi + menggabungkan dan hasilnya 62. parseInt memberi int 6, sehingga + menjumlahkan dan hasilnya 8. Mencampur String dan int dengan + boleh di Java, jadi tidak ada error.",
        en: "text is a String, so + joins and the result is 62. parseInt gives the int 6, so + adds and the result is 8. Mixing a String and an int with + is allowed in Java, so there is no error.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-variables-2-convert-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "count adalah int 25, jadi count + 1 adalah 26. String.valueOf mengubahnya menjadi teks \"26\". Setelah itu label + count menggabungkan teks menjadi \"2625\", bukan 51. Baris 6 mengubahnya kembali menjadi angka: 2625 - 25 = 2600.",
        en: "count is the int 25, so count + 1 is 26. String.valueOf turns it into the text \"26\". Then label + count joins text into \"2625\", not 51. Line 6 turns it back into a number: 2625 - 25 = 2600.",
      },
      task: {
        type: "trace",
        code: `void main() {
  String text = "25";
  int count = Integer.parseInt(text);
  String label = String.valueOf(count + 1);
  label = label + count;
  int total = Integer.parseInt(label) - count;
}`,
        checkpoints: [
          { line: 4, visit: 1, variables: ["count", "label"] },
          { line: 5, visit: 1, variables: ["label"] },
          { line: 6, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-variables-2-left-to-right",
      prompt: predict,
      explanation: {
        id: "+ dihitung dari kiri ke kanan. 4 + 5 menjadi 9 dulu, baru digabung dengan \"6\" menjadi 96. Di baris 3 teks muncul lebih awal, jadi semuanya digabung menjadi 456. Nomor 'a' adalah 97, jadi letter + 2 adalah int 99. Cast ke char mengubah 99 kembali menjadi huruf c.",
        en: "+ is evaluated from left to right. 4 + 5 becomes 9 first and then joins with \"6\" into 96. On line 3 the text comes first, so everything is joined into 456. The number of 'a' is 97, so letter + 2 is the int 99. The cast to char turns 99 back into the letter c.",
      },
      task: {
        type: "output",
        code: `void main() {
  IO.println(4 + 5 + "6");
  IO.println("4" + 5 + 6);
  char letter = 'a';
  IO.println(letter + 2);
  letter = (char) (letter + 2);
  IO.println(letter);
}`,
      },
    },
    {
      ...base,
      id: "java-variables-2-overflow",
      prompt: {
        id: "Bagian pertama: apa output program ini? Nilai int terbesar adalah 2147483647. Bagian kedua tidak terkait dengan program ini: dari empat deklarasi terpisah, mana yang ditolak compiler?",
        en: "First part: what does this program print? The largest int is 2147483647. The second part is not about this program: of four separate declarations, which one does the compiler reject?",
      },
      code: `void main() {
  int views = 2000000000;
  long total = views + views;
  IO.println(total);
}`,
      choices: [
        {
          prompt: { id: "Output program", en: "Program output" },
          options: [
            { id: "4000000000", en: "4000000000" },
            { id: "2147483647", en: "2147483647" },
            { id: "Berhenti dengan error", en: "Stops with an error" },
            { id: "-294967296", en: "-294967296" },
          ],
        },
        {
          prompt: { id: "Ditolak compiler", en: "Rejected by the compiler" },
          options: [
            { id: "double a = 5;", en: "double a = 5;" },
            { id: "var b = 5.0;", en: "var b = 5.0;" },
            { id: "int c = 5.0;", en: "int c = 5.0;" },
            { id: "long d = 5;", en: "long d = 5;" },
          ],
        },
      ],
      explanation: {
        id: "views + views menjumlahkan dua int, jadi hasilnya berputar melewati batas int menjadi -294967296 sebelum disimpan ke long. Overflow tidak menimbulkan error. Tulis (long) views + views untuk mendapat 4000000000. Pada bagian kedua, double ke int bisa kehilangan data, jadi int c = 5.0 butuh cast, walaupun 5.0 kebetulan bulat. int ke double dan int ke long adalah widening, dan var mengambil tipe double.",
        en: "views + views adds two ints, so the result wraps past the int limit to -294967296 before it is stored in the long. Overflow causes no error. Write (long) views + views to get 4000000000. In the second part, double to int can lose data, so int c = 5.0 needs a cast, even though 5.0 happens to be whole. int to double and int to long are widening, and var takes the type double.",
      },
      task: { type: "choice", answers: [3, 2] },
    },
    {
      ...base,
      id: "java-variables-2-average",
      prompt: {
        id: "average(a, b) harus mengembalikan rata-rata dua angka sebagai double, termasuk bagian desimalnya. a dan b boleh int apa saja, juga yang paling besar, 2147483647. Kode ini salah. Perbaiki.",
        en: "average(a, b) must return the average of two numbers as a double, including the decimal part. a and b may be any int, also the largest one, 2147483647. This code is wrong. Fix it.",
      },
      starter: `double average(int a, int b) {
  return (a + b) / 2;
}`,
      solution: `double average(int a, int b) {
  return ((double) a + b) / 2;
}`,
      explanation: {
        id: "Kode lama membagi dua int, jadi desimalnya hilang sebelum hasilnya menjadi double. a + b juga bisa melewati batas int. Dengan cast pada a sebelum penjumlahan, seluruh hitungan memakai double. Membagi dengan 2.0 saja memperbaiki desimalnya, tetapi tidak memperbaiki overflow.",
        en: "The old code divides two ints, so the decimals are gone before the result becomes a double. a + b can also go past the int limit. With a cast on a before the addition, the whole calculation uses double. Dividing by 2.0 alone fixes the decimals, but not the overflow.",
      },
      task: {
        type: "code",
        tests: [
          { call: "average(4, 7)", expected: "5.5" },
          { call: "average(6, 10)", expected: "8.0" },
          { call: "average(-3, 0)", expected: "-1.5", hidden: true },
          { call: "average(2147483647, 2147483647)", expected: "2147483647.0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-variables-2-division-order",
      prompt: predict,
      ...varying(
        [5, 2],
        (int) => [int(2, 12), int(2, 3)],
        ([q, r]) => {
          const cookies = q * 4 + r;
          return {
            explanation: {
              id: `Baris 3 membagi dua int lebih dulu: ${cookies} / 4 = ${q}, baru dikali 2 menjadi ${q * 2}. Baris 4 mengali dulu: ${cookies * 2} / 4 = ${q * 2 + 1}. Desimal yang sudah dibuang tidak bisa kembali.`,
              en: `Line 3 divides two ints first: ${cookies} / 4 = ${q}, and only then multiplies by 2 into ${q * 2}. Line 4 multiplies first: ${cookies * 2} / 4 = ${q * 2 + 1}. Decimals that were dropped cannot come back.`,
            },
            task: {
              type: "output",
              code: `void main() {
  int cookies = ${cookies};
  IO.println(cookies / 4 * 2);
  IO.println(cookies * 2 / 4);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-variables-2-parse-types",
      prompt: predict,
      ...varying(
        [6, 2],
        (int) => [int(1, 9), int(1, 9)],
        ([a, b]) => ({
          explanation: {
            id: `Dua int dari parseInt memberi ${a + b}. parseDouble memberi double, jadi double + int adalah ${a + b}.0. Di baris terakhir y masih String, sehingga ${a}.0 digabung dengan "${b}" menjadi ${a}.0${b}.`,
            en: `Two ints from parseInt give ${a + b}. parseDouble gives a double, so double + int is ${a + b}.0. On the last line y is still a String, so ${a}.0 is joined with "${b}" into ${a}.0${b}.`,
          },
          task: {
            type: "output",
            code: `void main() {
  String x = "${a}";
  String y = "${b}";
  IO.println(Integer.parseInt(x) + Integer.parseInt(y));
  IO.println(Double.parseDouble(x) + Integer.parseInt(y));
  IO.println(Double.parseDouble(x) + y);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-variables-2-char-position",
      prompt: predict,
      ...varying(
        [3],
        (int) => [int(2, 25)],
        ([k]) => ({
          explanation: {
            id: `start + step adalah int ${65 + k}, dan cast ke char menjadikannya ${String.fromCharCode(65 + k)}. Di baris 5 teks kosong muncul lebih dulu, jadi A dan ${k} digabung menjadi A${k}. Di baris 6 penjumlahan terjadi sebelum teks muncul, jadi yang dicetak ${65 + k}.`,
            en: `start + step is the int ${65 + k}, and the cast to char makes it ${String.fromCharCode(65 + k)}. On line 5 the empty text comes first, so A and ${k} are joined into A${k}. On line 6 the addition happens before the text appears, so ${65 + k} is printed.`,
          },
          task: {
            type: "output",
            code: `void main() {
  char start = 'A';
  int step = ${k};
  IO.println((char) (start + step));
  IO.println("" + start + step);
  IO.println(start + step + "");
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-variables-2-type-changes-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [6, 5],
        (int) => [int(1, 9), int(1, 9)],
        ([a, b]) => ({
          explanation: {
            id: `joined adalah teks "${a}${b}". parseInt mengubah kedua teks menjadi angka, jadi rest = ${a}${b} - ${a} = ${9 * a + b}. rest adalah int, tetapi second adalah String, jadi + menggabungkan menjadi "${9 * a + b}${b}".`,
            en: `joined is the text "${a}${b}". parseInt turns both texts into numbers, so rest = ${a}${b} - ${a} = ${9 * a + b}. rest is an int, but second is a String, so + joins into "${9 * a + b}${b}".`,
          },
          task: {
            type: "trace",
            code: `void main() {
  String first = "${a}";
  String second = "${b}";
  String joined = first + second;
  int rest = Integer.parseInt(joined) - Integer.parseInt(first);
  String back = rest + second;
}`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["joined"] },
              { line: 5, visit: 1, variables: ["rest"] },
              { line: 6, visit: 1, variables: ["back"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-variables-2-wrap-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Nilai int terbesar adalah 2147483647. Satu langkah di atasnya berputar ke -2147483648, lalu naik lagi dari situ.",
        en: "Fill in the variables right after the given line has run. The largest int is 2147483647. One step above it wraps to -2147483648, and counting goes up from there.",
      },
      ...varying(
        [2, 6],
        (int) => [int(0, 4), int(5, 9)],
        ([x, y]) => ({
          explanation: {
            id: `near adalah ${2147483647 - x}. Menambah ${y} melewati batas int: ${x} langkah sampai nilai terbesar, 1 langkah ke -2147483648, sisanya ${y - x - 1} langkah, jadi over = ${-2147483648 + y - x - 1}. Cast membuat near menjadi long sebelum ditambah, sehingga safe = ${2147483647 - x + y}.`,
            en: `near is ${2147483647 - x}. Adding ${y} goes past the int limit: the number of steps up to the largest value is ${x}, 1 step goes to -2147483648, and the number of steps left is ${y - x - 1}, so over = ${-2147483648 + y - x - 1}. The cast turns near into a long before the addition, so safe = ${2147483647 - x + y}.`,
          },
          task: {
            type: "trace",
            code: `void main() {
  int max = 2147483647;
  int near = max - ${x};
  int over = near + ${y};
  long safe = (long) near + ${y};
}`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["near"] },
              { line: 4, visit: 1, variables: ["over"] },
              { line: 5, visit: 1, variables: ["safe"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-variables-2-var-types",
      prompt: { id: "Tipe apa yang dipilih compiler untuk tiap var?", en: "Which type does the compiler choose for each var?" },
      code: `void main() {
  var share = 10 / 2;
  var exact = 10 / 2.0;
  var code = 'x' + 1;
  IO.println(share);
  IO.println(exact);
  IO.println(code);
}`,
      choices: [
        {
          prompt: { id: "exact", en: "exact" },
          options: [
            { id: "int", en: "int" },
            { id: "double", en: "double" },
            { id: "String", en: "String" },
          ],
        },
        {
          prompt: { id: "code", en: "code" },
          options: [
            { id: "char", en: "char" },
            { id: "String", en: "String" },
            { id: "int", en: "int" },
          ],
        },
      ],
      explanation: {
        id: "var mengambil tipe hasil bagian kanan. 10 / 2.0 punya satu double, jadi hasilnya double, walaupun nilainya bulat (5.0). char ditambah int menghasilkan int, yaitu 121, bukan huruf berikutnya. Sebagai pembanding, share adalah int karena kedua angkanya int.",
        en: "var takes the type of the result on the right. 10 / 2.0 has one double, so the result is a double, even though the value is whole (5.0). A char plus an int gives an int, 121, not the next letter. For comparison, share is an int because both numbers are ints.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-variables-2-parse-failure",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `void main() {
  IO.println(Integer.parseInt("12"));
  IO.println(Integer.parseInt("7.0"));
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 12, lalu 7", en: "Prints 12, then 7" },
            { id: "Mencetak 12, lalu 7.0", en: "Prints 12, then 7.0" },
            { id: "Mencetak 12, lalu berhenti dengan error", en: "Prints 12, then stops with an error" },
            { id: "Tidak bisa di-compile, jadi tidak mencetak apa pun", en: "Does not compile, so nothing is printed" },
          ],
        },
      ],
      explanation: {
        id: "parseInt hanya menerima teks bilangan bulat. \"7.0\" punya titik, jadi muncul NumberFormatException walaupun nilainya bulat. Isi teks baru diperiksa saat baris itu dijalankan, sehingga kodenya bisa di-compile dan 12 sudah tercetak.",
        en: "parseInt accepts only text of a whole number. \"7.0\" has a point, so a NumberFormatException is thrown even though the value is whole. The content of a text is only checked when the line runs, so the code compiles and 12 is already printed.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-variables-2-receipt",
      prompt: {
        id: "price dan qty adalah teks berisi bilangan bulat 0 sampai 1000. receipt(price, qty) harus mengembalikan teks seperti \"3 x 5 = 15\", yaitu qty, price, lalu hasil kalinya. Kode ini menghasilkan total yang salah. Perbaiki.",
        en: "price and qty are texts holding whole numbers from 0 to 1000. receipt(price, qty) must return a text like \"3 x 5 = 15\": qty, price, then their product. This code gives the wrong total. Fix it.",
      },
      starter: `String receipt(String price, String qty) {
  return qty + " x " + price + " = " + qty + price;
}`,
      solution: `String receipt(String price, String qty) {
  int total = Integer.parseInt(price) * Integer.parseInt(qty);
  return qty + " x " + price + " = " + total;
}`,
      explanation: {
        id: "Setelah String muncul, semua + berikutnya menggabungkan, jadi total tidak pernah dihitung. Ubah teks dengan parseInt, hitung total sebagai int, baru gabungkan.",
        en: "Once a String appears, every later + joins, so the total is never computed. Convert the texts with parseInt, work out the total as an int, then join it.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'receipt("5", "3")', expected: '"3 x 5 = 15"' },
          { call: 'receipt("10", "2")', expected: '"2 x 10 = 20"' },
          { call: 'receipt("7", "0")', expected: '"0 x 7 = 0"', hidden: true },
          { call: 'receipt("12", "12")', expected: '"12 x 12 = 144"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-variables-2-leftover",
      prompt: {
        id: "Tulis leftover(items, perBox): banyaknya barang yang tersisa setelah semua kotak yang penuh diisi. items adalah bilangan bulat 0 atau lebih, perBox 1 atau lebih. Contoh: 17 barang, kotak isi 5, sisanya 2.",
        en: "Write leftover(items, perBox): the number of items left after all full boxes are filled. items is a whole number of 0 or more, perBox is 1 or more. Example: 17 items in boxes of 5 leaves 2.",
      },
      starter: `int leftover(int items, int perBox) {
  return items / perBox;
}`,
      solution: `int leftover(int items, int perBox) {
  int full = items / perBox;
  return items - full * perBox;
}`,
      explanation: {
        id: "Pembagian dua int memberi banyaknya kotak penuh, bukan sisanya. Kalikan dengan perBox untuk tahu berapa barang yang sudah masuk kotak, lalu kurangkan dari items.",
        en: "Dividing two ints gives the number of full boxes, not the leftover. Multiply it by perBox to see how many items went into boxes, then subtract that from items.",
      },
      task: {
        type: "code",
        tests: [
          { call: "leftover(17, 5)", expected: "2" },
          { call: "leftover(20, 4)", expected: "0" },
          { call: "leftover(3, 8)", expected: "3", hidden: true },
          { call: "leftover(0, 6)", expected: "0", hidden: true },
          { call: "leftover(29, 10)", expected: "9", hidden: true },
        ],
      },
    },
  ],
};

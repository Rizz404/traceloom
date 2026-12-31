import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "operators-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const operators2: LevelContent = {
  lesson: {
    level: "operators-2",
    sections: [
      {
        title: { id: "Pertanyaan ya atau tidak", en: "Yes or no questions" },
        body: {
          id: "Penjaga pintu bioskop bertanya: apakah umurmu cukup? Jawabannya hanya ya atau tidak. Operator perbandingan juga begitu. Hasilnya `boolean`, yaitu `true` atau `false`.\n\nAda `>`, `<`, `>=`, `<=`, `==` untuk sama, dan `!=` untuk tidak sama. `int` dan `double` boleh dibandingkan, jadi `16 == 16.0` bernilai `true`. Membandingkan `int` dengan `String` memakai `==` ditolak compiler.\n\nPerbandingan tidak bisa dirangkai. `13 <= age < 18` tidak bisa di-compile, karena bagian pertama sudah menjadi `boolean`. Tulis dua perbandingan dengan `&&`, yang berarti \"dan\", seperti di baris 6.\n\nJangan tertukar: satu `=` menyimpan nilai, dua `==` membandingkan.",
          en: "A cinema doorkeeper asks: are you old enough? The answer is only yes or no. Comparison operators work the same way. Their result is a `boolean`, `true` or `false`.\n\nThere is `>`, `<`, `>=`, `<=`, `==` for equal, and `!=` for not equal. An `int` and a `double` may be compared, so `16 == 16.0` is `true`. Comparing an `int` with a `String` using `==` is rejected by the compiler.\n\nComparisons cannot be chained. `13 <= age < 18` does not compile, because the first part is already a `boolean`. Write two comparisons with `&&`, which means \"and\", as on line 6.\n\nDo not mix them up: one `=` stores a value, two `==` compare.",
        },
        code: `void main() {
  int age = 16;
  IO.println(age >= 17);
  IO.println(age != 18);
  IO.println(age == 16.0);
  IO.println(13 <= age && age < 18);
}`,
      },
      {
        title: { id: "AND, OR, NOT dan truth table", en: "AND, OR, NOT and truth tables" },
        body: {
          id: "`a && b` bernilai true hanya jika keduanya true. `a || b` bernilai true jika minimal satu true. `!a` membalik nilai. Ketiganya hanya menerima `boolean`. Angka atau teks tidak dianggap benar atau salah.\n\nIni truth table-nya, ditulis sebagai kalimat. Untuk `&&`: true dan true menghasilkan true, sedangkan tiga kombinasi lain menghasilkan false. Untuk `||`: false dan false menghasilkan false, sedangkan tiga kombinasi lain menghasilkan true.\n\nUrutan pengerjaannya: `!` paling dulu, lalu perbandingan, lalu `&&`, dan terakhir `||`. Jadi `true || false && false` berarti `true || (false && false)`. Karena `!` paling dulu, membalik perbandingan butuh tanda kurung: `!(2 > 1)`.",
          en: "`a && b` is true only when both are true. `a || b` is true when at least one is true. `!a` flips the value. All three accept only `boolean`. Numbers or text do not count as true or false.\n\nHere is the truth table, written as sentences. For `&&`: true with true gives true, and the other three combinations give false. For `||`: false with false gives false, and the other three combinations give true.\n\nThe order is: `!` first, then comparisons, then `&&`, and last `||`. So `true || false && false` means `true || (false && false)`. Because `!` comes first, flipping a comparison needs parentheses: `!(2 > 1)`.",
        },
        code: `void main() {
  IO.println(true || false && false);
  IO.println((true || false) && false);
  IO.println(!true || true);
  IO.println(!(2 > 1));
}`,
      },
      {
        title: { id: "Short-circuit", en: "Short-circuit" },
        body: {
          id: "Kalau sisi kiri sudah menentukan hasil, sisi kanan tidak dijalankan sama sekali. `&&` berhenti jika kiri false. `||` berhenti jika kiri true.\n\nIkuti program di bawah. Di baris 3, `n > 5` salah, jadi `++n` dilewati dan `n` tetap 4. Baris 4 harus membaca sisi kanan, sehingga `n` menjadi 5 dan `b` bernilai true. Baris 5 berhenti di `n == 5` yang benar, jadi `n` tetap 5. Output: `false true true 5`.\n\nIni sering dipakai sebagai pengaman. `n != 0 && 10 / n > 2` aman untuk `n` bernilai 0, karena pembagian tidak pernah dijalankan. Kalau kedua sisi ditukar, program berhenti dengan `ArithmeticException`.\n\nOperator `&` dan `|` dengan satu tanda juga menerima `boolean`, tetapi selalu menjalankan kedua sisi. Untuk kondisi, pakai yang dobel.",
          en: "When the left side already decides the result, the right side does not run at all. `&&` stops when the left is false. `||` stops when the left is true.\n\nFollow the program below. On line 3, `n > 5` is false, so `++n` is skipped and `n` stays 4. Line 4 has to read the right side, so `n` becomes 5 and `b` is true. Line 5 stops at `n == 5`, which is true, so `n` stays 5. Output: `false true true 5`.\n\nThis is often used as a guard. `n != 0 && 10 / n > 2` is safe when `n` is 0, because the division never runs. If you swapped the two sides, the program would stop with an `ArithmeticException`.\n\nThe operators `&` and `|` with a single sign accept `boolean` too, but always run both sides. For conditions, use the double ones.",
        },
        code: `void main() {
  int n = 4;
  boolean a = n > 5 && ++n > 0;
  boolean b = n > 5 || ++n > 0;
  boolean c = n == 5 || ++n > 0;
  IO.println(a + " " + b + " " + c + " " + n);
}`,
      },
      {
        title: { id: "Memilih nilai dengan ternary", en: "Choosing a value with the ternary" },
        body: {
          id: "Operator ternary memilih satu dari dua nilai: `kondisi ? nilaiJikaBenar : nilaiJikaSalah`. Hanya sisi yang dipilih yang dijalankan.\n\nIni cocok untuk nilai cadangan. `null` berarti variabel tidak menunjuk teks apa pun. Baris 6 memeriksa `null` lebih dulu, jadi `guest` dicetak.\n\nTernary dikerjakan setelah `+` dan perbandingan. Karena itu baris 7 butuh tanda kurung saat digabung dengan teks.\n\nKalau satu sisi `int` dan sisi lain `double`, hasilnya `double`. `true ? 1 : 2.5` memberi 1.0, bukan 1.",
          en: "The ternary operator picks one of two values: `condition ? valueIfTrue : valueIfFalse`. Only the chosen side runs.\n\nIt suits fallback values. `null` means that the variable refers to no text at all. Line 6 checks for `null` first, so `guest` is printed.\n\nThe ternary runs after `+` and comparisons. That is why line 7 needs parentheses when it is joined with text.\n\nWhen one side is an `int` and the other a `double`, the result is a `double`. `true ? 1 : 2.5` gives 1.0, not 1.",
        },
        code: `void main() {
  int stock = 0;
  String label = stock > 0 ? "ready" : "empty";
  IO.println(label);
  String name = null;
  IO.println(name != null ? name : "guest");
  IO.println("Stock: " + (stock == 0 ? "none" : "some"));
}`,
      },
      {
        title: { id: "== atau equals", en: "== or equals" },
        body: {
          id: "Dua buku dengan judul yang sama punya isi yang sama, tetapi tetap dua buku. Untuk `String`, `==` bertanya apakah keduanya benar-benar benda yang sama. `equals()` bertanya apakah teksnya sama.\n\nDi program bawah, `new String(\"tea\")` membuat benda baru dengan teks yang sama. Jadi `a == b` bernilai `false` dan `a.equals(b)` bernilai `true`. `c = a` tidak membuat benda baru, sehingga `a == c` bernilai `true`.\n\nJebakannya: dua teks yang ditulis langsung di kode, seperti `\"tea\"` dan `\"tea\"`, memakai benda yang sama. `==` jadi terlihat benar, lalu gagal untuk teks dari input atau hasil gabungan. Selalu pakai `equals()` untuk teks. Hal yang sama berlaku untuk `Integer`, tipe benda untuk angka yang kamu temui di dalam list.\n\nMemanggil `a.equals(b)` saat `a` berisi `null` menghentikan program dengan `NullPointerException`. `\"tea\".equals(a)` aman.",
          en: "Two books with the same title have the same content, but they are still two books. For a `String`, `==` asks whether both are really the same object. `equals()` asks whether the text is the same.\n\nIn the program below, `new String(\"tea\")` creates a new object with the same text. So `a == b` is `false` and `a.equals(b)` is `true`. `c = a` does not create a new object, so `a == c` is `true`.\n\nThe trap: two texts written directly in the code, such as `\"tea\"` and `\"tea\"`, use the same object. `==` then looks right, and later fails for text from input or joined text. Always use `equals()` for text. The same is true for `Integer`, the object type for numbers that you meet inside lists.\n\nCalling `a.equals(b)` when `a` is `null` stops the program with a `NullPointerException`. `\"tea\".equals(a)` is safe.",
        },
        code: `void main() {
  String a = "tea";
  String b = new String("tea");
  String c = a;
  IO.println(a == b);
  IO.println(a.equals(b));
  IO.println(a == c);
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca kondisi, kerjakan `!` dulu, lalu perbandingan, `&&`, baru `||`. Cek apakah sisi kanan benar-benar dijalankan.\n\nKesalahan yang sering terjadi: lupa tanda kurung saat mencampur `&&` dan `||`, mengira `++` di sisi kanan selalu berjalan, dan memakai `==` untuk membandingkan teks.",
          en: "When you read a condition, do `!` first, then comparisons, `&&`, and then `||`. Check whether the right side really runs.\n\nCommon mistakes: forgetting parentheses when mixing `&&` and `||`, thinking a `++` on the right side always runs, and using `==` to compare text.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-operators-2-compare",
      prompt: predict,
      explanation: {
        id: "b adalah benda baru, jadi == memberi false, sedangkan equals membandingkan teksnya dan memberi true. int 6 diubah menjadi 6.0 sebelum dibandingkan, jadi hasilnya true. 5 >= 5 benar tetapi 5 < 5 salah, sehingga && memberi false. 3 != 3 salah, lalu ! membaliknya menjadi true.",
        en: "b is a new object, so == gives false, while equals compares the text and gives true. The int 6 is turned into 6.0 before the comparison, so the result is true. 5 >= 5 is true but 5 < 5 is false, so && gives false. 3 != 3 is false, and ! flips it to true.",
      },
      task: {
        type: "output",
        code: `void main() {
  String a = "box";
  String b = new String("box");
  IO.println(a == b);
  IO.println(a.equals(b));
  IO.println(6 == 6.0);
  IO.println(5 >= 5 && 5 < 5);
  IO.println(!(3 != 3));
}`,
      },
    },
    {
      ...base,
      id: "java-operators-2-precedence",
      prompt: { id: "Tentukan nilai setiap variabel.", en: "Find the value of each variable." },
      code: `void main() {
  boolean first = true || true && false;
  boolean second = !(4 > 3) || false;
}`,
      choices: [
        {
          prompt: { id: "Nilai first", en: "Value of first" },
          options: [
            { id: "true", en: "true" },
            { id: "false", en: "false" },
            { id: "Tidak bisa di-compile", en: "Does not compile" },
          ],
        },
        {
          prompt: { id: "Nilai second", en: "Value of second" },
          options: [
            { id: "true", en: "true" },
            { id: "false", en: "false" },
            { id: "Tidak bisa di-compile", en: "Does not compile" },
          ],
        },
      ],
      explanation: {
        id: "&& dikerjakan sebelum ||, jadi first adalah true || (true && false), yaitu true. 4 > 3 benar, ! membaliknya menjadi false, dan false || false tetap false. Membaca dari kiri ke kanan saja memberi jawaban yang salah untuk first.",
        en: "&& runs before ||, so first is true || (true && false), which is true. 4 > 3 is true, ! flips it to false, and false || false is still false. Reading strictly from left to right gives the wrong answer for first.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "java-operators-2-short-circuit",
      prompt: predict,
      explanation: {
        id: "Baris 3 berhenti karena count > 20 salah, dan baris 4 berhenti karena count == 10 benar. Baris 5 harus membaca sisi kanan, jadi count menjadi 11 dan c bernilai true. | di baris 6 selalu menjalankan kedua sisi. count == 10 sekarang salah, tetapi ++count membuat count 12, dan 12 > 10 benar.",
        en: "Line 3 stops because count > 20 is false, and line 4 stops because count == 10 is true. Line 5 has to read the right side, so count becomes 11 and c is true. The | on line 6 always runs both sides. count == 10 is now false, but ++count makes count 12, and 12 > 10 is true.",
      },
      task: {
        type: "output",
        code: `void main() {
  int count = 10;
  boolean a = count > 20 && ++count > 0;
  boolean b = count == 10 || ++count > 0;
  boolean c = count == 10 && ++count > 10;
  boolean d = count == 10 | ++count > 10;
  IO.println(a + " " + b);
  IO.println(c + " " + d);
  IO.println(count);
}`,
      },
    },
    {
      ...base,
      id: "java-operators-2-ternary",
      prompt: predict,
      explanation: {
        id: "stock > 0 salah, jadi nilai setelah titik dua dipakai, yaitu 8. name berisi null, jadi guest dicetak. Tanda kurung di baris 6 membuat ternary dihitung dulu, baru digabung dengan teks. Di baris 7 kondisinya benar dan 1 dipilih, tetapi sisi lainnya double, jadi hasilnya 1.0.",
        en: "stock > 0 is false, so the value after the colon is used, which is 8. name is null, so guest is printed. The parentheses on line 6 make the ternary run first, and only then is it joined with the text. On line 7 the condition is true and 1 is chosen, but the other side is a double, so the result is 1.0.",
      },
      task: {
        type: "output",
        code: `void main() {
  int stock = 0;
  String name = null;
  IO.println(stock > 0 ? stock : 8);
  IO.println(name == null ? "guest" : name);
  IO.println("Left: " + (stock == 0 ? "none" : "some"));
  IO.println(stock == 0 ? 1 : 2.5);
}`,
      },
    },
    {
      ...base,
      id: "java-operators-2-tries-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Di baris 3 sisi kiri salah, jadi ++tries berjalan dan tries menjadi 1. Di baris 4 tries > 1 salah, jadi && berhenti dan tries tetap 1. b bernilai false, sehingga ternary menjalankan ++tries: tries dan bonus menjadi 2. Di baris 6 tries++ memberikan nilai lama 2, jadi c bernilai true, lalu tries menjadi 3.",
        en: "On line 3 the left side is false, so ++tries runs and tries becomes 1. On line 4 tries > 1 is false, so && stops and tries stays 1. b is false, so the ternary runs ++tries: tries and bonus become 2. On line 6 tries++ hands over the old value 2, so c is true, and then tries becomes 3.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int tries = 0;
  boolean a = tries > 0 || ++tries > 0;
  boolean b = tries > 1 && ++tries > 0;
  int bonus = b ? 10 : ++tries;
  boolean c = !b && tries++ == 2;
}`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["a", "tries"] },
          { line: 4, visit: 1, variables: ["b", "tries"] },
          { line: 5, visit: 1, variables: ["bonus", "tries"] },
          { line: 6, visit: 1, variables: ["c", "tries"] },
        ],
      },
    },
    {
      ...base,
      id: "java-operators-2-can-borrow",
      prompt: {
        id: "canBorrow(age, isMember, hasFine) harus mengembalikan true hanya jika umur orang itu minimal 17 atau ia anggota, dan ia tidak punya denda. Selain itu false. age adalah bilangan bulat 0 atau lebih. Kode ini salah. Perbaiki.",
        en: "canBorrow(age, isMember, hasFine) must return true only when the person is at least 17 or is a member, and has no fine. Otherwise it returns false. age is a whole number, 0 or more. This code is wrong. Fix it.",
      },
      starter: `boolean canBorrow(int age, boolean isMember, boolean hasFine) {
  return age >= 17 || isMember && !hasFine;
}`,
      solution: `boolean canBorrow(int age, boolean isMember, boolean hasFine) {
  return (age >= 17 || isMember) && !hasFine;
}`,
      explanation: {
        id: "&& dikerjakan sebelum ||, jadi kode lama hanya memeriksa denda untuk anggota. Orang berumur 17 ke atas selalu lolos. Tanda kurung membuat !hasFine berlaku untuk kedua syarat.",
        en: "&& runs before ||, so the old code only checked the fine for members. People aged 17 or more always passed. Parentheses make !hasFine apply to both conditions.",
      },
      task: {
        type: "code",
        tests: [
          { call: "canBorrow(20, false, false)", expected: "true" },
          { call: "canBorrow(20, false, true)", expected: "false" },
          { call: "canBorrow(17, false, false)", expected: "true", hidden: true },
          { call: "canBorrow(16, false, false)", expected: "false", hidden: true },
          { call: "List.of(canBorrow(10, true, false), canBorrow(10, true, true))", expected: "List.of(true, false)", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-operators-2-null-check",
      prompt: predict,
      explanation: {
        id: "city berisi null. \"Solo\".equals(city) aman dan memberi false. city == null benar. Di baris 5, city != null salah, jadi && berhenti sebelum memanggil equals. Di baris 6, city == null benar, jadi || berhenti. Tanpa pengaman itu, city.equals menghentikan program dengan NullPointerException.",
        en: "city is null. \"Solo\".equals(city) is safe and gives false. city == null is true. On line 5, city != null is false, so && stops before equals is called. On line 6, city == null is true, so || stops. Without that guard, city.equals would stop the program with a NullPointerException.",
      },
      task: {
        type: "output",
        code: `void main() {
  String city = null;
  IO.println("Solo".equals(city));
  IO.println(city == null);
  IO.println(city != null && city.equals("Solo"));
  IO.println(city == null || city.equals("Solo"));
}`,
      },
    },
    {
      ...base,
      id: "java-operators-2-ternary-sides",
      prompt: predict,
      ...varying(
        [3, 12, 70],
        (int) => [int(1, 9), int(11, 19), int(50, 80)],
        ([wins, losses, score]) => ({
          explanation: {
            id: `Ternary hanya menjalankan sisi yang dipilih. score >= ${score} benar, jadi baris 5 menjalankan ++wins saja dan a = ${wins + 1}. score > ${score} salah, jadi baris 6 menjalankan ++losses saja dan b = ${losses + 1}. Tiap variabel hanya naik sekali.`,
            en: `The ternary runs only the chosen side. score >= ${score} is true, so line 5 runs only ++wins and a = ${wins + 1}. score > ${score} is false, so line 6 runs only ++losses and b = ${losses + 1}. Each variable goes up only once.`,
          },
          task: {
            type: "output",
            code: `void main() {
  int wins = ${wins};
  int losses = ${losses};
  int score = ${score};
  int a = score >= ${score} ? ++wins : ++losses;
  int b = score > ${score} ? ++wins : ++losses;
  IO.println(a + " " + b);
  IO.println(wins + " " + losses);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-operators-2-boundaries",
      prompt: predict,
      ...varying(
        [20, 5],
        (int) => [int(1, 40), int(2, 20)],
        ([low, width]) => ({
          explanation: {
            id: `value sama dengan high, yaitu ${low + width}. < tidak menerima angka yang sama, sedangkan <= menerimanya. Karena itu baris pertama false dan baris kedua true. value tidak berada di luar rentang, dan value < high salah sehingga ! memberi true.`,
            en: `value is equal to high, which is ${low + width}. < does not accept an equal number, while <= does. So the first line is false and the second is true. value is not outside the range, and value < high is false, so ! gives true.`,
          },
          task: {
            type: "output",
            code: `void main() {
  int low = ${low};
  int high = ${low + width};
  int value = high;
  IO.println(value > low && value < high);
  IO.println(value >= low && value <= high);
  IO.println(value < low || value > high);
  IO.println(!(value < high));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-operators-2-stored-result",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [8, 4],
        (int) => {
          const x = int(1, 9);
          return [x, 10 - x + int(0, 9)];
        },
        ([x, step]) => ({
          explanation: {
            id: `big dihitung saat x masih ${x}, jadi nilainya false dan tetap false walaupun x kemudian menjadi ${x + step}. both butuh keduanya true, jadi false. either cukup satu, dan x >= 10 sekarang benar. Kesalahan umum adalah mengira big ikut berubah.`,
            en: `big is computed while x is still ${x}, so it is false and stays false even when x becomes ${x + step}. both needs the two to be true, so it is false. either needs only one, and x >= 10 is now true. A common mistake is to think big changes too.`,
          },
          task: {
            type: "trace",
            code: `void main() {
  int x = ${x};
  boolean big = x >= 10;
  x += ${step};
  boolean both = big && x >= 10;
  boolean either = big || x >= 10;
}`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["big"] },
              { line: 5, visit: 1, variables: ["x", "big", "both"] },
              { line: 6, visit: 1, variables: ["either"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-operators-2-exactly-one",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [24],
        (int) => [6 * int(1, 30)],
        ([n]) => ({
          explanation: {
            id: `${n} habis dibagi 2 dan 3, jadi even dan third true. (even || third) benar, tetapi !(even && third) salah, sehingga first false. ${n + 3} hanya habis dibagi 3, jadi kedua perbandingan berbeda dan != memberi true. Keduanya berarti "tepat satu".`,
            en: `${n} divides by both 2 and 3, so even and third are true. (even || third) is true, but !(even && third) is false, so first is false. ${n + 3} divides by 3 only, so the two comparisons differ and != gives true. Both forms mean "exactly one".`,
          },
          task: {
            type: "trace",
            code: `void main() {
  int n = ${n};
  boolean even = n % 2 == 0;
  boolean third = n % 3 == 0;
  boolean first = (even || third) && !(even && third);
  n += 3;
  boolean second = (n % 2 == 0) != (n % 3 == 0);
}`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["even", "third", "first"] },
              { line: 7, visit: 1, variables: ["n", "second"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-operators-2-opposite",
      prompt: {
        id: "Kondisi age >= 13 && age <= 19 memeriksa apakah seseorang remaja. Kondisi mana yang bernilai true tepat saat ia bukan remaja?",
        en: "The condition age >= 13 && age <= 19 checks whether someone is a teenager. Which condition is true exactly when the person is not a teenager?",
      },
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "age < 13 || age > 19", en: "age < 13 || age > 19" },
            { id: "age < 13 && age > 19", en: "age < 13 && age > 19" },
            { id: "age <= 13 || age >= 19", en: "age <= 13 || age >= 19" },
            { id: "!(age >= 13) && !(age <= 19)", en: "!(age >= 13) && !(age <= 19)" },
          ],
        },
      ],
      explanation: {
        id: "Saat membalik kondisi, && berubah menjadi || dan tiap perbandingan dibalik: >= menjadi <, dan <= menjadi >. Memakai && tidak pernah true, karena tidak ada umur yang di bawah 13 sekaligus di atas 19.",
        en: "When you flip a condition, && becomes || and every comparison is flipped: >= becomes <, and <= becomes >. With && it is never true, because no age is below 13 and above 19 at once.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-operators-2-implies",
      prompt: {
        id: "Kapan !paid || sent bernilai false?",
        en: "When is !paid || sent false?",
      },
      choices: [
        {
          prompt: { id: "Nilai paid dan sent", en: "Values of paid and sent" },
          options: [
            { id: "paid false, sent false", en: "paid false, sent false" },
            { id: "paid false, sent true", en: "paid false, sent true" },
            { id: "paid true, sent true", en: "paid true, sent true" },
            { id: "paid true, sent false", en: "paid true, sent false" },
          ],
        },
      ],
      explanation: {
        id: "|| bernilai false hanya jika kedua sisi false. !paid false berarti paid true, dan sisi kanan false berarti sent false. ! hanya berlaku untuk paid, bukan untuk seluruh ekspresi.",
        en: "|| is false only when both sides are false. !paid is false when paid is true, and the right side is false when sent is false. ! applies only to paid, not to the whole expression.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-operators-2-leap-year",
      prompt: {
        id: "Tulis isLeapYear(year) yang mengembalikan true jika year tahun kabisat. Tahun kabisat habis dibagi 4. Tetapi tahun yang habis dibagi 100 bukan kabisat, kecuali habis dibagi 400. year adalah bilangan bulat 1 atau lebih.",
        en: "Write isLeapYear(year), which returns true when year is a leap year. A leap year divides by 4. But a year that divides by 100 is not a leap year, unless it divides by 400. year is a whole number, 1 or more.",
      },
      starter: `boolean isLeapYear(int year) {
  return year % 4 == 0;
}`,
      solution: `boolean isLeapYear(int year) {
  return year % 400 == 0 || (year % 4 == 0 && year % 100 != 0);
}`,
      explanation: {
        id: "Ada dua jalan menjadi kabisat: habis dibagi 400, atau habis dibagi 4 tetapi tidak habis dibagi 100. Kesalahan umum adalah hanya memeriksa % 4, sehingga 1900 ikut dianggap kabisat.",
        en: "There are two ways to be a leap year: divide by 400, or divide by 4 but not by 100. A common mistake is to check only % 4, which also accepts 1900.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isLeapYear(2024)", expected: "true" },
          { call: "isLeapYear(1900)", expected: "false" },
          { call: "isLeapYear(2000)", expected: "true", hidden: true },
          { call: "isLeapYear(2023)", expected: "false", hidden: true },
          { call: "isLeapYear(2100)", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-operators-2-majority",
      prompt: {
        id: "Tulis majority(a, b, c) yang mengembalikan true jika minimal dua dari tiga nilai boolean itu true. Selain itu false.",
        en: "Write majority(a, b, c), which returns true when at least two of the three boolean values are true. Otherwise it returns false.",
      },
      starter: `boolean majority(boolean a, boolean b, boolean c) {
  return a && b;
}`,
      solution: `boolean majority(boolean a, boolean b, boolean c) {
  return (a && b) || (a && c) || (b && c);
}`,
      explanation: {
        id: "Ada tiga pasangan yang mungkin, dan cukup satu pasangan yang keduanya true. Hubungkan pasangan dengan ||. Memeriksa a && b saja melewatkan pasangan yang memakai c.",
        en: "There are three possible pairs, and one pair with both true is enough. Join the pairs with ||. Checking only a && b misses the pairs that use c.",
      },
      task: {
        type: "code",
        tests: [
          { call: "majority(true, true, false)", expected: "true" },
          { call: "majority(true, false, false)", expected: "false" },
          { call: "majority(true, false, true)", expected: "true", hidden: true },
          { call: "majority(false, true, true)", expected: "true", hidden: true },
          { call: "majority(false, false, false)", expected: "false", hidden: true },
        ],
      },
    },
  ],
};

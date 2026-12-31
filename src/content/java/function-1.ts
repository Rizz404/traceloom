import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "function-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function1: LevelContent = {
  lesson: {
    level: "function-1",
    sections: [
      {
        title: { id: "Function itu seperti resep", en: "A function is like a recipe" },
        body: {
          id: "Resep ditulis sekali, lalu bisa dimasak berkali-kali. Kamu bisa mengganti bahannya, dan setiap kali memasak kamu mendapat hasil. Function bekerja dengan cara yang sama. Di Java, function disebut method.\n\nKamu menulis tipe hasilnya, namanya, lalu tanda kurung berisi parameter. `int addFive(int n)` berarti method ini menerima satu `int` dan mengembalikan `int`. Menulis method belum menjalankannya. Isinya baru berjalan saat dipanggil, misalnya `addFive(3)`.\n\nProgram selalu mulai dari `main`, di mana pun letaknya di dalam file. Urutan method lain juga bebas. Program di bawah memanggil `addFive` dua kali dan mencetak `8`, lalu `15`.",
          en: "You write a recipe once and then cook it many times. You can change the ingredients, and each time you cook you get a result. A function works the same way. In Java, a function is called a method.\n\nYou write the type of its result, its name, and then parentheses with the parameters. `int addFive(int n)` means this method takes one `int` and gives back an `int`. Writing a method does not run it. Its body only runs when you call it, for example `addFive(3)`.\n\nA program always starts at `main`, wherever it stands in the file. The order of the other methods is free too. The program below calls `addFive` twice and prints `8` and then `15`.",
        },
        code: `int addFive(int n) {
    return n + 5;
}
void main() {
    IO.println(addFive(3));
    IO.println(addFive(10));
}`,
      },
      {
        title: { id: "Parameter, argument, dan return", en: "Parameters, arguments and return" },
        body: {
          id: "Parameter adalah nama di dalam tanda kurung saat method ditulis, lengkap dengan tipenya. Argument adalah nilai yang kamu kirim saat memanggilnya. Pada `addFive(3)`, parameternya `n` dan argumentnya `3`.\n\nSaat method dipanggil, urutannya begini. Pertama, setiap argument dimasukkan ke parameter sesuai posisinya. Kedua, isi method berjalan dari atas ke bawah. Ketiga, `return` mengirim sebuah nilai kembali, dan pemanggilan itu berubah menjadi nilai tersebut.\n\nUrutan penting. Jika method ditulis `subtract(int a, int b)`, maka `subtract(10, 3)` memberi `a` nilai 10 dan `b` nilai 3. Tipe dan banyaknya argument juga harus cocok. `addFive(\"3\")` tidak bisa di-compile, karena teks bukan `int`.",
          en: "A parameter is a name inside the parentheses where the method is written, together with its type. An argument is the value you pass when you call it. In `addFive(3)`, the parameter is `n` and the argument is `3`.\n\nA call happens in this order. First, each argument goes into the parameter at the same position. Second, the body runs from top to bottom. Third, `return` sends a value back, and the call turns into that value.\n\nOrder matters. If the method is written as `subtract(int a, int b)`, then `subtract(10, 3)` gives `a` the value 10 and `b` the value 3. The types and the number of arguments must fit too. `addFive(\"3\")` does not compile, because text is not an `int`.",
        },
      },
      {
        title: { id: "Contoh trace: return mengakhiri method", en: "Worked trace: return ends the method" },
        body: {
          id: "Program dimulai di `main`. Baris 11 memanggil `sign(-8)`, yang memberi `n` nilai -8 dan masuk ke baris 2. Kondisi `n < 0` benar, jadi baris 3 mengembalikan `\"negative\"`. Method selesai di situ. Baris 5 sampai 8 tidak dijalankan.\n\nDi baris 12, `n` bernilai 0. Kondisi baris 2 salah dan kondisi baris 5 benar, sehingga hasilnya `zero`. Di baris 13, `n` bernilai 5. Dua kondisi salah, jadi baris 8 mengembalikan `\"positive\"`.\n\nMethod yang punya tipe hasil harus mengembalikan nilai di setiap jalur. Jika baris 8 dihapus, program tidak bisa di-compile dan pesannya `missing return statement`.",
          en: "The program starts in `main`. Line 11 calls `sign(-8)`, which gives `n` the value -8 and goes to line 2. The condition `n < 0` is true, so line 3 returns `\"negative\"`. The method ends there. Lines 5 to 8 do not run.\n\nOn line 12, `n` is 0. The condition on line 2 is false and the one on line 5 is true, so the result is `zero`. On line 13, `n` is 5. Both conditions are false, so line 8 returns `\"positive\"`.\n\nA method with a result type must return a value on every path. If you remove line 8, the program does not compile and the message is `missing return statement`.",
        },
        code: `String sign(int n) {
    if (n < 0) {
        return "negative";
    }
    if (n == 0) {
        return "zero";
    }
    return "positive";
}
void main() {
    IO.println(sign(-8));
    IO.println(sign(0));
    IO.println(sign(5));
}`,
      },
      {
        title: { id: "Overloading: satu nama, beberapa versi", en: "Overloading: one name, several versions" },
        body: {
          id: "Dua method boleh punya nama yang sama jika daftar parameternya berbeda. Ini disebut overloading. Java memilih versi yang cocok dengan banyaknya argument dan tipenya.\n\nDi program ini, `price(10)` memakai versi dengan satu parameter. Versi itu memanggil `price(10, 3)`, jadi hasilnya 13. `price(10, 6)` langsung memakai versi dengan dua parameter dan menghasilkan 16. Cara ini berguna untuk memberi nilai bawaan pada sebuah parameter.\n\nTipe hasil saja tidak cukup untuk membedakan. `int price(int amount)` dan `double price(int amount)` tidak boleh ada bersamaan.",
          en: "Two methods may have the same name if their parameter lists differ. This is called overloading. Java picks the version that fits the number of arguments and their types.\n\nIn this program, `price(10)` uses the version with one parameter. That version calls `price(10, 3)`, so the result is 13. `price(10, 6)` uses the version with two parameters directly and gives 16. This is a handy way to give a parameter a default value.\n\nA different result type alone is not enough. `int price(int amount)` and `double price(int amount)` cannot exist together.",
        },
        code: `int price(int amount) {
    return price(amount, 3);
}
int price(int amount, int fee) {
    return amount + fee;
}
void main() {
    IO.println(price(10));
    IO.println(price(10, 6));
}`,
      },
      {
        title: { id: "return tidak sama dengan mencetak", en: "return is not printing" },
        body: {
          id: "`IO.println` menampilkan teks di layar. `return` memberikan nilai kepada kode yang memanggil. Keduanya berbeda dan tidak saling menggantikan.\n\nMethod dengan tipe `void` tidak mengembalikan nilai apa pun. Ia hanya melakukan sesuatu, seperti `show` di program ini. Karena tidak ada nilainya, `int a = show(6);` tidak bisa di-compile.\n\nBaris 8 mencetak `6`. Baris 9 menghitung 10, tetapi hasilnya dibuang karena tidak disimpan atau dicetak. Baris 10 mencetak `7`. Jadi outputnya hanya `6` dan `7`.",
          en: "`IO.println` shows text on the screen. `return` gives a value to the code that made the call. They are different, and one cannot replace the other.\n\nA method with the type `void` gives back no value at all. It only does something, like `show` in this program. Because there is no value, `int a = show(6);` does not compile.\n\nLine 8 prints `6`. Line 9 computes 10, but the result is thrown away because nothing stores or prints it. Line 10 prints `7`. So the output is only `6` and `7`.",
        },
        code: `void show(int n) {
    IO.println(n);
}
int next(int n) {
    return n + 1;
}
void main() {
    show(6);
    next(9);
    IO.println(next(6));
}`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: mencetak hasil di dalam method, padahal pemanggil membutuhkan nilainya. Kedua: menaruh `return` di dalam loop tanpa sadar bahwa method selesai pada putaran pertama yang mencapainya.\n\nBeberapa kesalahan langsung ditolak oleh compiler. Contohnya menulis kode tepat setelah `return` (`unreachable statement`), lupa `return` di salah satu jalur, dan memakai hasil method `void` sebagai nilai.\n\nSebelum lanjut, cek empat hal. Apa parameternya? Argument apa yang dikirim? `return` mana yang tercapai? Apa yang benar-benar dicetak?",
          en: "First mistake: printing the result inside the method when the caller needs the value. Second: putting `return` inside a loop without noticing that the method ends in the first round that reaches it.\n\nThe compiler refuses some mistakes right away. Examples are writing code directly after a `return` (`unreachable statement`), forgetting the `return` on one of the paths, and using the result of a `void` method as a value.\n\nBefore you go on, check four things. What are the parameters? Which arguments are passed? Which `return` is reached? What is actually printed?",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-function-1-param-argument",
      prompt: {
        id: "Perhatikan method addTip di kode ini. Mana yang parameter dan mana yang argument?",
        en: "Look at the method addTip in this code. Which one is the parameter and which one is the argument?",
      },
      code: `int addTip(int bill) {
    return bill + 8;
}
void main() {
    int lunch = 40;
    IO.println(addTip(lunch));
}`,
      choices: [
        {
          prompt: { id: "Pasangan yang benar", en: "The correct pair" },
          options: [
            { id: "Parameter: lunch. Argument: bill", en: "Parameter: lunch. Argument: bill" },
            { id: "Parameter: addTip. Argument: lunch", en: "Parameter: addTip. Argument: lunch" },
            { id: "Parameter: bill. Argument: 48", en: "Parameter: bill. Argument: 48" },
            { id: "Parameter: bill. Argument: lunch", en: "Parameter: bill. Argument: lunch" },
          ],
        },
      ],
      explanation: {
        id: "Parameter adalah nama di deklarasi method, yaitu bill. Argument adalah nilai yang dikirim saat addTip dipanggil, yaitu lunch yang bernilai 40. Angka 48 adalah hasil return, bukan argument.",
        en: "A parameter is the name in the method declaration, here bill. An argument is the value you pass when you call addTip, here lunch, which is 40. The number 48 is the returned result, not an argument.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-function-1-silent-return",
      prompt: predict,
      explanation: {
        id: "return hanya mengirim nilai kembali ke pemanggil, tidak mencetaknya. Hasil minus(9, 4) dibuang, jadi tidak ada output dari baris itu. Pada minus(4, 9), a bernilai 4 dan b bernilai 9, sehingga hasilnya -5, bukan 5.",
        en: "return only hands a value back to the caller, it does not print it. The result of minus(9, 4) is thrown away, so that line prints nothing. In minus(4, 9), a is 4 and b is 9, so the result is -5, not 5.",
      },
      task: {
        type: "output",
        code: `int minus(int a, int b) {
    return a - b;
}
void main() {
    minus(9, 4);
    int result = minus(4, 9);
    IO.println("Result");
    IO.println(result);
}`,
      },
    },
    {
      ...base,
      id: "java-function-1-early-return",
      prompt: fill,
      explanation: {
        id: "Untuk score 95, return di baris 3 langsung mengakhiri method, sehingga bonus tidak dihitung. Untuk score 50, kondisinya salah dan eksekusi lanjut ke baris 5. Pembagian int membuang bagian desimal, jadi 50 / 4 menghasilkan 12, bukan 12.5.",
        en: "For score 95, the return on line 3 ends the method at once, so no bonus is computed. For score 50, the condition is false and execution goes on to line 5. Division of int values drops the decimal part, so 50 / 4 gives 12, not 12.5.",
      },
      task: {
        type: "trace",
        code: `int reward(int score) {
    if (score >= 90) {
        return 40;
    }
    int bonus = score / 4;
    return bonus;
}
void main() {
    int first = reward(95);
    int second = reward(50);
    IO.println(first + " " + second);
}`,
        checkpoints: [
          { line: 2, visit: 1, variables: ["score"] },
          { line: 5, visit: 1, variables: ["score", "bonus"] },
          { line: 11, visit: 1, variables: ["first", "second"] },
        ],
      },
    },
    {
      ...base,
      id: "java-function-1-void-value",
      prompt: {
        id: "Program ini bisa di-compile. Baris mana yang bisa kamu tambahkan di akhir main sehingga program tetap bisa di-compile?",
        en: "This program compiles. Which line can you add at the end of main so that the program still compiles?",
      },
      code: `void greet(String name) {
    IO.println("Hello " + name);
}
int count(String name) {
    return name.length();
}
void main() {
    greet("Dewi");
    IO.println(count("Dewi"));
}`,
      choices: [
        {
          prompt: { id: "Baris tambahan", en: "The added line" },
          options: [
            { id: 'String a = greet("Rian");', en: 'String a = greet("Rian");' },
            { id: 'count("Rian");', en: 'count("Rian");' },
            { id: 'IO.println(greet("Rian"));', en: 'IO.println(greet("Rian"));' },
            { id: "int b = count(4);", en: "int b = count(4);" },
          ],
        },
      ],
      explanation: {
        id: "Memanggil count tanpa memakai hasilnya boleh, nilainya hanya dibuang. greet bertipe void, jadi tidak ada nilai yang bisa disimpan atau dicetak. Mencetak di dalam greet tidak sama dengan mengembalikan nilai. count(4) ditolak karena parameternya String, bukan int.",
        en: "Calling count without using its result is allowed, the value is simply thrown away. greet is void, so there is no value to store or print. Printing inside greet is not the same as returning a value. count(4) is refused because the parameter is a String, not an int.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-function-1-return-in-loop",
      prompt: predict,
      explanation: {
        id: "return mengakhiri seluruh method, bukan hanya satu putaran loop. Untuk limit 5, method keluar saat i menjadi 3, karena 9 > 5. Untuk limit 1, 1 > 1 salah dan loop selesai, sehingga return terakhir yang dijalankan.",
        en: "return ends the whole method, not just one round of the loop. For limit 5, the method leaves when i is 3, because 9 > 5. For limit 1, 1 > 1 is false and the loop ends, so the last return runs.",
      },
      task: {
        type: "output",
        code: `int find(int limit) {
    for (int i = 1; i <= limit; i++) {
        IO.println("check " + i);
        if (i * i > limit) {
            return i;
        }
    }
    return -1;
}
void main() {
    IO.println(find(5));
    IO.println(find(1));
}`,
      },
    },
    {
      ...base,
      id: "java-function-1-clamp",
      prompt: {
        id: "Lengkapi dua versi clamp. clamp(n, low, high) mengembalikan low jika n lebih kecil dari low, high jika n lebih besar dari high, dan selain itu n. Anggap low ≤ high. clamp(n, high) melakukan hal yang sama dengan low bernilai 0. Di versi ini, anggap high ≥ 0. Gunakan return, bukan IO.println().",
        en: "Complete two versions of clamp. clamp(n, low, high) returns low if n is smaller than low, high if n is larger than high, and otherwise n. Assume low ≤ high. clamp(n, high) does the same with 0 as low. In this version, assume high ≥ 0. Use return, not IO.println().",
      },
      starter: `int clamp(int n, int low, int high) {
    return 0;
}
int clamp(int n, int high) {
    return 0;
}`,
      solution: `int clamp(int n, int low, int high) {
    if (n < low) {
        return low;
    }
    if (n > high) {
        return high;
    }
    return n;
}
int clamp(int n, int high) {
    return clamp(n, 0, high);
}`,
      explanation: {
        id: "Setiap return mengakhiri method, jadi kamu tidak perlu else. Jika n lolos dari dua pemeriksaan, n sudah berada di dalam rentang. Versi dengan dua parameter cukup memanggil versi dengan tiga parameter, sehingga aturannya hanya ditulis sekali.",
        en: "Each return ends the method, so you do not need else. If n passes both checks, it is already inside the range. The version with two parameters only has to call the version with three, so the rule is written once.",
      },
      task: {
        type: "code",
        tests: [
          { call: "clamp(15, 1, 10)", expected: "10" },
          { call: "clamp(5, 8)", expected: "5" },
          { call: "clamp(-3, 10)", expected: "0", hidden: true },
          { call: "clamp(8, 1, 8)", expected: "8", hidden: true },
          { call: "clamp(-9, -5, 5)", expected: "-5", hidden: true },
          { call: "clamp(9, 6)", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-function-1-names-cross",
      prompt: predict,
      ...varying(
        [17, 3],
        (int) => [int(10, 20), int(1, 8)],
        ([big, small]) => ({
          explanation: {
            id: `Argument masuk ke parameter sesuai posisi, bukan sesuai nama. Pada share(people, cakes), parameter cakes menerima ${small} dan parameter people menerima ${big}, jadi ${small} / ${big} = 0. Pemanggilan kedua memberi ${big} / ${small} = ${Math.floor(big / small)}.`,
            en: `Arguments go into parameters by position, not by name. In share(people, cakes), the parameter cakes receives ${small} and the parameter people receives ${big}, so ${small} / ${big} = 0. The second call gives ${big} / ${small} = ${Math.floor(big / small)}.`,
          },
          task: {
            type: "output",
            code: `int share(int cakes, int people) {
    return cakes / people;
}
void main() {
    int cakes = ${big};
    int people = ${small};
    IO.println(share(people, cakes));
    IO.println(share(cakes, people));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-function-1-overload",
      prompt: predict,
      ...varying(
        [6, 4],
        (int) => [int(2, 9), int(2, 9)],
        ([x, y]) => ({
          explanation: {
            id: `Java memilih versi dari banyak dan tipe argument. total(${x}) memakai versi satu int: ${x + 1}. total(${x}, ${y}) memakai versi dua int: ${x * y}. total("${x}${y}") memakai versi String, karena argumentnya teks, jadi hasilnya panjang teks, yaitu 2.`,
            en: `Java picks the version by the number and types of the arguments. total(${x}) uses the version with one int: ${x + 1}. total(${x}, ${y}) uses the one with two ints: ${x * y}. total("${x}${y}") uses the String version, because the argument is text, so the result is the length of the text, 2.`,
          },
          task: {
            type: "output",
            code: `int total(int a) {
    return a + 1;
}
int total(int a, int b) {
    return a * b;
}
int total(String text) {
    return text.length();
}
void main() {
    IO.println(total(${x}));
    IO.println(total(${x}, ${y}));
    IO.println(total("${x}${y}"));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-function-1-check-order",
      prompt: predict,
      ...varying(
        [97, 6],
        (int) => [int(90, 99), int(1, 9)],
        ([high, low]) => ({
          explanation: {
            id: `Pemeriksaan berjalan dari atas, dan return pertama yang tercapai mengakhiri method. ${high} >= 30 sudah benar, jadi hasilnya pass, dan cabang top tidak pernah tercapai. ${low} tidak lolos pemeriksaan mana pun, sehingga hasilnya fail.`,
            en: `The checks run from the top, and the first return reached ends the method. ${high} >= 30 is already true, so the result is pass, and the top branch is never reached. ${low} passes no check, so the result is fail.`,
          },
          task: {
            type: "output",
            code: `String rank(int score) {
    if (score >= 30) {
        return "pass";
    }
    if (score >= 85) {
        return "top";
    }
    return "fail";
}
void main() {
    IO.println(rank(${high}));
    IO.println(rank(${low}));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-function-1-loop-calls",
      prompt: fill,
      ...varying(
        [6, 1],
        (int) => [int(2, 9), int(1, 5)],
        ([price, fee]) => ({
          explanation: {
            id: `Setiap putaran memanggil cost dari awal dengan n yang baru. Hasilnya ${price + fee}, ${2 * price + fee}, lalu ${3 * price + fee}, sehingga total menjadi ${price + fee}, ${3 * price + 2 * fee}, lalu ${6 * price + 3 * fee}. fee ikut ditambahkan di setiap pemanggilan, bukan sekali saja.`,
            en: `Every round calls cost anew with a new n. The results are ${price + fee}, ${2 * price + fee} and ${3 * price + fee}, so total becomes ${price + fee}, ${3 * price + 2 * fee} and then ${6 * price + 3 * fee}. The fee is added on every call, not just once.`,
          },
          task: {
            type: "trace",
            code: `int cost(int n) {
    return n * ${price} + ${fee};
}
void main() {
    int total = 0;
    for (int i = 1; i <= 3; i++) {
        int part = cost(i);
        total += part;
    }
    IO.println(total);
}`,
            checkpoints: [
              { line: 8, visit: 1, variables: ["i", "part", "total"] },
              { line: 8, visit: 2, variables: ["i", "part", "total"] },
              { line: 8, visit: 3, variables: ["i", "part", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-function-1-argument-expressions",
      prompt: fill,
      ...varying(
        [6, 3],
        (int) => [int(2, 8), int(2, 5)],
        ([side, k]) => ({
          explanation: {
            id: `Argument dihitung dulu, baru method berjalan. Pemanggilan pertama mengirim ${side + 3} dan ${side * k}, sehingga hasilnya ${(side + 3) * side * k}. Pemanggilan kedua mengirim ${(side + 3) * side * k} - ${side} = ${(side + 3) * side * k - side} dan 2. side sendiri tetap ${side}.`,
            en: `The arguments are computed first, and only then the method runs. The first call passes ${side + 3} and ${side * k}, so the result is ${(side + 3) * side * k}. The second call passes ${(side + 3) * side * k} - ${side} = ${(side + 3) * side * k - side} and 2. side itself stays ${side}.`,
          },
          task: {
            type: "trace",
            code: `int area(int width, int height) {
    int result = width * height;
    return result;
}
void main() {
    int side = ${side};
    int first = area(side + 3, side * ${k});
    int second = area(first - side, 2);
    IO.println(first + " " + second);
}`,
            checkpoints: [
              { line: 2, visit: 1, variables: ["width", "height", "result"] },
              { line: 2, visit: 2, variables: ["width", "height", "result"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-function-1-no-path",
      prompt: {
        id: "Program ini bisa di-compile. Perubahan mana yang membuatnya tidak bisa di-compile lagi?",
        en: "This program compiles. Which change makes it stop compiling?",
      },
      code: `String label(int n) {
    if (n > 0) {
        return "plus";
    } else if (n < 0) {
        return "minus";
    }
    return "zero";
}
void main() {
    IO.println(label(5));
}`,
      choices: [
        {
          prompt: { id: "Perubahan", en: "The change" },
          options: [
            { id: 'Mengganti label(5) dengan label(0)', en: "Replacing label(5) with label(0)" },
            { id: 'Menghapus baris return "zero";', en: 'Deleting the line return "zero";' },
            { id: 'Mengganti return "minus"; dengan return "plus";', en: 'Replacing return "minus"; with return "plus";' },
          ],
        },
      ],
      explanation: {
        id: "Compiler memeriksa semua jalur, bukan hanya nilai yang dipakai di main. Tanpa return terakhir, jalur dengan n bernilai 0 tidak mengembalikan apa pun, sehingga muncul missing return statement, walaupun label(5) sendiri menemukan return. Dua perubahan lain hanya mengubah nilai.",
        en: "The compiler checks every path, not just the value used in main. Without the last return, the path where n is 0 returns nothing, so you get a missing return statement, although label(5) itself would reach a return. The other two changes only change values.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-function-1-call-count",
      prompt: { id: "Berapa baris yang dicetak program ini?", en: "How many lines does this program print?" },
      code: `void ping() {
    IO.println("ping");
}
void pong() {
    IO.println("pong");
}
void main() {
    for (int i = 1; i <= 7; i++) {
        if (i % 2 == 0) {
            ping();
        }
    }
    IO.println("end");
}`,
      choices: [
        {
          prompt: { id: "Banyak baris", en: "Number of lines" },
          options: [
            { id: "4", en: "4" },
            { id: "3", en: "3" },
            { id: "5", en: "5" },
            { id: "8", en: "8" },
          ],
        },
      ],
      explanation: {
        id: "ping dipanggil saat i bernilai 2, 4, dan 6, jadi ada tiga baris ping, lalu satu baris end. pong hanya ditulis dan tidak pernah dipanggil, sehingga isinya tidak berjalan.",
        en: "ping is called when i is 2, 4 and 6, so there are three ping lines, and then one end line. pong is only written and never called, so its body does not run.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-function-1-can-ride",
      prompt: {
        id: "Tulis method canRide(height, age, withAdult). Kembalikan true jika height minimal 120 dan, selain itu, age minimal 12 atau withAdult bernilai true. Selain itu kembalikan false.",
        en: "Write the method canRide(height, age, withAdult). Return true if height is at least 120 and, in addition, age is at least 12 or withAdult is true. Otherwise return false.",
      },
      starter: `boolean canRide(int height, int age, boolean withAdult) {
    return false;
}`,
      solution: `boolean canRide(int height, int age, boolean withAdult) {
    return height >= 120 && (age >= 12 || withAdult);
}`,
      explanation: {
        id: "Sebuah kondisi sudah bernilai true atau false, jadi bisa langsung di-return. Tanda kurung penting: tanpa itu, withAdult true akan meloloskan anak yang terlalu pendek.",
        en: "A condition already is true or false, so you can return it directly. The parentheses matter: without them, a true withAdult would let a child who is too short pass.",
      },
      task: {
        type: "code",
        tests: [
          { call: "canRide(130, 14, false)", expected: "true" },
          { call: "canRide(130, 8, false)", expected: "false" },
          { call: "canRide(110, 8, true)", expected: "false", hidden: true },
          { call: "canRide(120, 12, false)", expected: "true", hidden: true },
          { call: "canRide(125, 9, true)", expected: "true", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-function-1-count-divisors",
      prompt: {
        id: "Tulis method countDivisors(n) yang mengembalikan banyaknya angka dari 1 sampai n yang habis membagi n. n adalah bilangan bulat dari 0 sampai 1000. Untuk n = 0 hasilnya 0.",
        en: "Write the method countDivisors(n), which returns how many numbers from 1 to n divide n without a remainder. n is a whole number from 0 to 1000. For n = 0 the result is 0.",
      },
      starter: `int countDivisors(int n) {
    return 0;
}`,
      solution: `int countDivisors(int n) {
    int count = 0;
    for (int i = 1; i <= n; i++) {
        if (n % i == 0) {
            count++;
        }
    }
    return count;
}`,
      explanation: {
        id: "Variabel count dibuat di dalam method, ditambah di dalam loop, lalu di-return setelah loop selesai. Jika return ditaruh di dalam loop, method berhenti pada putaran pertama yang mencapainya.",
        en: "The variable count is created inside the method, raised in the loop and returned after the loop ends. If the return is inside the loop, the method stops in the first round that reaches it.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countDivisors(6)", expected: "4" },
          { call: "countDivisors(7)", expected: "2" },
          { call: "countDivisors(0)", expected: "0", hidden: true },
          { call: "countDivisors(1)", expected: "1", hidden: true },
          { call: "countDivisors(36)", expected: "9", hidden: true },
        ],
      },
    },
  ],
};

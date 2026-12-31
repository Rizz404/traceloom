import type { LevelContent } from "../types";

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
  ],
};

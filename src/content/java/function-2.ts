import type { LevelContent } from "../types";

const base = { version: 1, level: "function-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function2: LevelContent = {
  lesson: {
    level: "function-2",
    sections: [
      {
        title: { id: "Fotokopi, bukan dokumen asli", en: "A photocopy, not the original" },
        body: {
          id: "Bayangkan kamu memberi temanmu fotokopi sebuah catatan. Ia boleh mencoret fotokopi itu sesukanya. Catatan aslimu tetap bersih.\n\nBegitu juga saat kamu memanggil method (sebutan Java untuk function). Parameter selalu menerima salinan nilainya. Ini disebut pass-by-value. Mengisi ulang parameter tidak mengubah variabel milik pemanggil.\n\nDi program ini, baris 7 mengirim nilai `price`, yaitu 90. Baris 2 mengubah salinannya menjadi 70. Baris 8 mencetak 70, sedangkan baris 9 tetap mencetak 90.",
          en: "Imagine you give a friend a photocopy of a note. They can scribble on the copy as much as they like. Your original note stays clean.\n\nThe same happens when you call a method (the Java word for a function). The parameter always receives a copy of the value. This is called pass-by-value. Assigning to the parameter does not change the caller's variable.\n\nIn this program, line 7 passes the value of `price`, which is 90. Line 2 changes the copy to 70. Line 8 prints 70, while line 9 still prints 90.",
        },
        code: `int discount(int value) {
    value = value - 20;
    return value;
}
void main() {
    int price = 90;
    int sale = discount(price);
    IO.println(sale);
    IO.println(price);
}`,
      },
      {
        title: { id: "Variabel lokal, field, dan shadowing", en: "Locals, fields and shadowing" },
        body: {
          id: "Parameter dan variabel yang dibuat di dalam method disebut lokal. Setiap pemanggilan membuat yang baru, dan nama itu tidak bisa dipakai di method lain. Variabel di dalam blok kurung kurawal, misalnya isi `if` atau loop, hanya ada di dalam blok itu.\n\nVariabel yang ditulis di luar semua method disebut field. Semua method di program bisa membaca dan mengubahnya.\n\nVariabel lokal boleh punya nama yang sama dengan field. Yang lokal lalu menutupi field itu. Ini disebut shadowing. Di program ini, baris 3 membuat `size` lokal baru, jadi baris 4 mencetak `inside 9`. Field tidak tersentuh, sehingga baris 8 mencetak `outside 4`.",
          en: "Parameters and variables created inside a method are called local. Every call creates new ones, and other methods cannot use those names. A variable inside a block of braces, such as the body of an `if` or a loop, exists only inside that block.\n\nA variable written outside all methods is called a field. Every method in the program can read and change it.\n\nA local variable may have the same name as a field. The local one then hides the field. This is called shadowing. In this program, line 3 creates a new local `size`, so line 4 prints `inside 9`. The field is not touched, so line 8 prints `outside 4`.",
        },
        code: `int size = 4;
void measure() {
    int size = 9;
    IO.println("inside " + size);
}
void main() {
    measure();
    IO.println("outside " + size);
}`,
      },
      {
        title: { id: "Contoh trace: mengubah field", en: "Worked trace: changing a field" },
        body: {
          id: "Di program ini, `save` tidak punya variabel lokal atau parameter bernama `total`. Jadi `total` di baris 3 adalah field dari baris 1.\n\nBaris 7 memanggil `save(7)`. Baris 3 mengubah `total` dari 0 menjadi 7, lalu baris 4 mengembalikan 7. Nilai itu disimpan di `first`.\n\nBaris 8 memanggil `save(5)`. `total` masih 7 dari pemanggilan sebelumnya, jadi sekarang menjadi 12. Baris 9 mencetak `7 12 12`. `first` tetap 7 karena ia menyimpan nilai return saat itu, bukan terhubung ke `total`.",
          en: "In this program, `save` has no local variable or parameter named `total`. So `total` on line 3 is the field from line 1.\n\nLine 7 calls `save(7)`. Line 3 changes `total` from 0 to 7, then line 4 returns 7. That value is stored in `first`.\n\nLine 8 calls `save(5)`. `total` is still 7 from the call before, so it becomes 12 now. Line 9 prints `7 12 12`. `first` stays 7 because it stores the value returned at that time and has no link to `total`.",
        },
        code: `int total = 0;
int save(int amount) {
    total += amount;
    return total;
}
void main() {
    int first = save(7);
    int second = save(5);
    IO.println(first + " " + second + " " + total);
}`,
      },
      {
        title: { id: "Mengirim array ke method", en: "Passing an array to a method" },
        body: {
          id: "Variabel array tidak berisi elemennya, melainkan referensi, semacam alamat ke array itu. Pass-by-value tetap berlaku, tetapi yang disalin adalah alamatnya, bukan isinya. Jadi parameter dan variabel pemanggil menunjuk ke array yang sama.\n\nAkibatnya, mengubah elemen lewat parameter terlihat juga di luar. Baris 2 mengubah elemen pertama dari array yang sama dengan `nums`.\n\nTetapi mengisi ulang parameter, seperti baris 3, hanya mengganti alamat yang dipegang `items`. `nums` tetap menunjuk array lama, sehingga outputnya `50 4`.",
          en: "An array variable does not hold the elements. It holds a reference, a kind of address of the array. Pass-by-value still applies, but it is the address that is copied, not the contents. So the parameter and the caller's variable point to the same array.\n\nThat is why changing an element through the parameter is visible outside too. Line 2 changes the first element of the same array that `nums` uses.\n\nAssigning to the parameter, as on line 3, only replaces the address that `items` holds. `nums` still points to the old array, so the output is `50 4`.",
        },
        code: `void edit(int[] items) {
    items[0] = 50;
    items = new int[]{8, 8};
}
void main() {
    int[] nums = {3, 4};
    edit(nums);
    IO.println(nums[0] + " " + nums[1]);
}`,
      },
      {
        title: { id: "Kembalikan array baru", en: "Return a new array" },
        body: {
          id: "Pemanggil sering tidak menyangka bahwa array miliknya berubah. Cara yang lebih aman adalah membuat array baru di dalam method, mengisinya, lalu mengembalikannya.\n\n`new int[xs.length]` membuat array dengan panjang yang sama. Semua elemennya mulai dari 0, lalu loop mengisinya satu per satu. Array ini tetap ada setelah method selesai, karena referensinya dikembalikan dan disimpan di `bigger`.\n\n`Arrays.toString` mengubah array menjadi teks yang bisa dibaca. Outputnya `[2, 5]`, lalu `[4, 10]`. Array asli tidak berubah.",
          en: "Callers often do not expect their array to change. A safer way is to create a new array inside the method, fill it and return it.\n\n`new int[xs.length]` creates an array of the same length. All its elements start at 0, and then the loop fills them one by one. This array still exists after the method ends, because its reference is returned and stored in `bigger`.\n\n`Arrays.toString` turns an array into readable text. The output is `[2, 5]` and then `[4, 10]`. The original array has not changed.",
        },
        code: `int[] doubled(int[] xs) {
    int[] result = new int[xs.length];
    for (int i = 0; i < xs.length; i++) {
        result[i] = xs[i] * 2;
    }
    return result;
}
void main() {
    int[] nums = {2, 5};
    int[] bigger = doubled(nums);
    IO.println(Arrays.toString(nums));
    IO.println(Arrays.toString(bigger));
}`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: mengira mengisi ulang parameter akan mengubah variabel pemanggil. Kedua: lupa bahwa perubahan pada field tetap ada untuk pemanggilan berikutnya.\n\nKetiga: tertukar antara mengubah elemen (`items[0] = ...`) dan mengisi ulang nama (`items = ...`). Hanya yang pertama terlihat oleh pemanggil.\n\nField yang tidak diberi nilai otomatis bernilai 0, `false`, atau `null`. Variabel lokal tidak punya nilai otomatis. Membacanya sebelum diisi ditolak oleh compiler.\n\nSaat membaca method, tanyakan untuk setiap nama: ini parameter, variabel lokal, atau field? Jika bisa, kirim data lewat parameter dan ambil hasilnya lewat `return`, supaya method mudah ditebak.",
          en: "First mistake: thinking that assigning to a parameter changes the caller's variable. Second: forgetting that a change to a field is still there for the next call.\n\nThird: mixing up changing an element (`items[0] = ...`) and assigning to the name (`items = ...`). Only the first is visible to the caller.\n\nA field without a value automatically gets 0, `false` or `null`. A local variable gets no automatic value. The compiler refuses to read it before you have assigned one.\n\nWhen you read a method, ask about each name: is it a parameter, a local variable or a field? When you can, pass data in through parameters and get the result out with `return`, so the method is easy to predict.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-function-2-copy",
      prompt: predict,
      explanation: {
        id: "Saat dipanggil, x menerima salinan nilai score. x += 4 hanya mengubah salinan itu, jadi score tetap 30. Kesalahan umum adalah mengira score ikut menjadi 34.",
        en: "In the call, x receives a copy of the value of score. x += 4 changes only that copy, so score stays 30. The common mistake is to think score becomes 34 too.",
      },
      task: {
        type: "output",
        code: `void lift(int x) {
    x += 4;
    IO.println(x);
}
void main() {
    int score = 30;
    lift(score);
    IO.println(score);
}`,
      },
    },
    {
      ...base,
      id: "java-function-2-shadow",
      prompt: { id: "Apa yang terjadi dengan program ini?", en: "What happens with this program?" },
      code: `int level = 6;
void reset(int level) {
    level = 0;
}
void main() {
    reset(level);
    IO.println(level);
}`,
      choices: [
        {
          prompt: { id: "Hasil", en: "Result" },
          options: [
            { id: "Mencetak 6", en: "It prints 6" },
            { id: "Mencetak 0", en: "It prints 0" },
            { id: "Tidak bisa di-compile karena nama level dipakai dua kali", en: "It does not compile because the name level is used twice" },
          ],
        },
      ],
      explanation: {
        id: "Parameter level menutupi (shadow) field level. Baris 3 mengubah parameter, bukan field, sehingga yang tercetak tetap 6. Parameter boleh punya nama yang sama dengan field, jadi program bisa di-compile.",
        en: "The parameter level shadows the field level. Line 3 changes the parameter, not the field, so the program still prints 6. A parameter may have the same name as a field, so the program compiles.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-function-2-field-change",
      prompt: fill,
      explanation: {
        id: "count tidak dibuat di dalam add, jadi method mengubah field. Perubahan itu tetap ada setelah method selesai, sehingga nilainya berubah dari 20 ke 24 lalu ke 15. count tidak kembali ke 20 pada pemanggilan kedua.",
        en: "count is not created inside add, so the method changes the field. That change stays after the method ends, so the value goes from 20 to 24 and then to 15. count does not go back to 20 on the second call.",
      },
      task: {
        type: "trace",
        code: `int count = 20;
void add(int step) {
    count += step;
}
void main() {
    add(4);
    add(-9);
    IO.println(count);
}`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["step", "count"] },
          { line: 3, visit: 2, variables: ["step", "count"] },
          { line: 8, visit: 1, variables: ["count"] },
        ],
      },
    },
    {
      ...base,
      id: "java-function-2-visible-names",
      prompt: {
        id: "Program ini bisa di-compile. Baris mana yang bisa kamu tambahkan di akhir main sehingga program tetap bisa di-compile?",
        en: "This program compiles. Which line can you add at the end of main so that the program still compiles?",
      },
      code: `int total = 10;
void add(int amount) {
    int before = total;
    total = before + amount;
}
void main() {
    int bonus = 5;
    add(bonus);
}`,
      choices: [
        {
          prompt: { id: "Baris tambahan", en: "The added line" },
          options: [
            { id: "IO.println(before);", en: "IO.println(before);" },
            { id: "IO.println(amount);", en: "IO.println(amount);" },
            { id: "IO.println(total);", en: "IO.println(total);" },
            { id: "int bonus = total;", en: "int bonus = total;" },
          ],
        },
      ],
      explanation: {
        id: "total adalah field, jadi main boleh membacanya, dan nilainya sudah 15. before dan amount adalah variabel lokal dan parameter milik add, sehingga main tidak mengenalnya walaupun add baru saja dijalankan. int bonus ditolak karena main sudah punya variabel lokal bernama bonus.",
        en: "total is a field, so main may read it, and its value is 15 by then. before and amount are a local variable and a parameter of add, so main does not know them, even though add has just run. int bonus is refused because main already has a local variable named bonus.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-function-2-array",
      prompt: {
        id: "nums adalah array, yaitu daftar nilai dengan indeks mulai dari 0. Tulis semua output program.",
        en: "nums is an array, which is a list of values with indexes that start at 0. Write everything the program prints.",
      },
      explanation: {
        id: "items menerima salinan referensi ke array yang sama, jadi items[1] = 7 terlihat dari nums. items = new int[]{0, 0} hanya membuat parameter menunjuk ke array baru. Setelah itu items[0] = 9 mengubah array baru, bukan nums.",
        en: "items receives a copy of the reference to the same array, so items[1] = 7 is visible through nums. items = new int[]{0, 0} only points the parameter at a new array. After that, items[0] = 9 changes the new array, not nums.",
      },
      task: {
        type: "output",
        code: `void change(int[] items) {
    items[1] = 7;
    items = new int[]{0, 0};
    items[0] = 9;
    IO.println(items[0] + " " + items[1]);
}
void main() {
    int[] nums = {4, 5};
    change(nums);
    IO.println(nums[0] + " " + nums[1]);
}`,
      },
    },
    {
      ...base,
      id: "java-function-2-pure-total",
      prompt: {
        id: "addEvens(n) harus mengembalikan jumlah n bilangan genap positif pertama, misalnya 2 + 4 + 6 = 12 untuk n = 3. n adalah bilangan bulat dari 0 sampai 1000, dan untuk n = 0 hasilnya 0. Pemanggilan kedua memberi hasil salah karena total adalah field. Perbaiki agar setiap pemanggilan menghitung dari nol.",
        en: "addEvens(n) must return the sum of the first n positive even numbers, for example 2 + 4 + 6 = 12 for n = 3. n is a whole number from 0 to 1000, and for n = 0 the result is 0. The second call gives a wrong result because total is a field. Fix it so every call counts from zero.",
      },
      starter: `int total = 0;
int addEvens(int n) {
    for (int i = 1; i <= n; i++) {
        total += 2 * i;
    }
    return total;
}`,
      solution: `int addEvens(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        total += 2 * i;
    }
    return total;
}`,
      explanation: {
        id: "Field menyimpan nilainya di antara pemanggilan. Jika total dibuat di dalam method, setiap pemanggilan mendapat variabel lokal baru yang bernilai 0.",
        en: "A field keeps its value between calls. When total is created inside the method, every call gets a new local variable that starts at 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "addEvens(3)", expected: "12" },
          { call: "List.of(addEvens(3), addEvens(3))", expected: "List.of(12, 12)" },
          { call: "addEvens(0)", expected: "0", hidden: true },
          { call: "List.of(addEvens(4), addEvens(1), addEvens(0))", expected: "List.of(20, 2, 0)", hidden: true },
        ],
      },
    },
  ],
};

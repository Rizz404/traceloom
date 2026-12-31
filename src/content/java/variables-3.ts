import type { LevelContent } from "../types";

const base = { version: 1, level: "variables-3" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Jika ada nama yang sama, isi variabel yang dipakai oleh baris itu.",
  en: "Fill in the variables right after the given line has run. If a name exists twice, give the variable that line uses.",
};

export const variables3: LevelContent = {
  lesson: {
    level: "variables-3",
    sections: [
      {
        title: { id: "Scope: ruangan di dalam rumah", en: "Scope: rooms inside a house" },
        body: {
          id: "Bayangkan sebuah rumah dengan kamar, dan di dalam kamar ada lemari. Dari dalam lemari kamu bisa memakai barang di kamar atau di ruang rumah. Sebaliknya, orang di ruang rumah tidak bisa melihat isi lemari yang tertutup.\n\nDi Java, setiap pasangan `{` dan `}` membuat ruangan baru yang disebut block. Variabel yang dibuat di dalam block disebut variabel local. Ia hidup dari baris deklarasinya sampai akhir block itu, termasuk di block yang ada di dalamnya.\n\nPada program di bawah, baris 6 berada dua level di dalam, tetapi tetap bisa membaca `house` dan `room`. Baris 9 sudah di luar block tempat `room` dibuat. Kalau baris 9 memakai `room`, compiler menolak kodenya dan program tidak berjalan sama sekali.\n\nBlock di dalam tidak boleh membuat variabel local dengan nama yang masih dipakai variabel local di luarnya. `int house` di baris 5 juga ditolak. Setelah sebuah block selesai, namanya boleh dipakai lagi.",
          en: "Picture a house with a bedroom, and a wardrobe inside the bedroom. From inside the wardrobe you can use things in the bedroom or in the rest of the house. Someone in the house cannot see inside a closed wardrobe.\n\nIn Java, each pair of `{` and `}` creates a new room called a block. A variable created inside a block is called a local variable. It lives from its declaration to the end of that block, including the blocks inside it.\n\nIn the program below, line 6 is two levels deep but can still read `house` and `room`. Line 9 is outside the block where `room` was created. If line 9 used `room`, the compiler would reject the code and the program would not run at all.\n\nAn inner block may not create a local variable with a name that an outer local variable is still using. An `int house` on line 5 would be rejected too. After a block ends, its names may be used again.",
        },
        code: `void main() {
  String house = "lamp";
  {
    String room = "bed";
    {
      IO.println(house + " " + room);
    }
  }
  IO.println(house);
}`,
      },
      {
        title: { id: "Shadowing: local menutupi field", en: "Shadowing: a local hides a field" },
        body: {
          id: "Variabel juga bisa dibuat di luar semua method. Method adalah kumpulan baris yang punya nama, dan berjalan saat dipanggil. Variabel di luar method disebut field. Semua method di program ini bisa membaca dan mengubahnya.\n\nVariabel local boleh memakai nama yang sama dengan field. Field itu lalu tertutup di dalam method. Ini disebut shadowing. Cara membedakannya: lihat apakah ada tipe di depan nama. `int hp = 1;` membuat variabel baru. `mp = 0;` mengubah variabel yang sudah ada.\n\nJejaki program di bawah. Baris 1 dan 2 membuat field `hp` 80 dan `mp` 30. Baris 11 memanggil `cast`. Baris 5 membuat `hp` local berisi 1. Baris 6 mengubah field `mp` menjadi 0. Baris 7 mencetak `1 0`. Setelah `cast` selesai, `hp` local hilang dan baris 12 mencetak `80 0`.\n\nPerhatikan bahwa perubahan pada `mp` tidak dibatalkan. Akhir method hanya membuang variabel local.",
          en: "Variables can also be created outside every method. A method is a group of lines with a name, and it runs when it is called. A variable outside the methods is called a field. Every method in this program can read and change it.\n\nA local variable may use the same name as a field. The field is then hidden inside the method. This is called shadowing. To tell them apart, check whether there is a type in front of the name. `int hp = 1;` creates a new variable. `mp = 0;` changes one that already exists.\n\nTrace the program below. Lines 1 and 2 create the fields `hp` 80 and `mp` 30. Line 11 calls `cast`. Line 5 creates a local `hp` with 1. Line 6 changes the field `mp` to 0. Line 7 prints `1 0`. When `cast` ends, the local `hp` disappears and line 12 prints `80 0`.\n\nNotice that the change to `mp` is not undone. The end of a method only throws away its local variables.",
        },
        code: `int hp = 80;
int mp = 30;

void cast() {
  int hp = 1;
  mp = 0;
  IO.println(hp + " " + mp);
}

void main() {
  cast();
  IO.println(hp + " " + mp);
}`,
      },
      {
        title: { id: "final: isi yang tidak bisa diganti", en: "final: content that cannot be replaced" },
        body: {
          id: "Tulis `final` di depan deklarasi untuk membuat variabel yang hanya bisa diisi sekali. Kalau ada baris lain yang mengisinya lagi, compiler menolak kodenya. Program tidak sempat berjalan, jadi baris sebelumnya pun tidak mencetak apa-apa.\n\nNilai tetap yang dipakai di banyak tempat disebut konstanta. Kebiasaannya, namanya ditulis dengan huruf besar, misalnya `MAX_PLAYERS`. Huruf besar hanya kebiasaan. Yang menjaga nilainya adalah `final`.\n\nPakai `final` saat nilainya memang tidak boleh berubah. Pembaca lalu tahu variabel mana yang tidak perlu diikuti.",
          en: "Write `final` in front of a declaration to create a variable that can be filled only once. If another line assigns it again, the compiler rejects the code. The program never gets to run, so even the lines before it print nothing.\n\nA fixed value that is used in many places is called a constant. By habit its name is written in uppercase, for example `MAX_PLAYERS`. Uppercase is only a habit. What protects the value is `final`.\n\nUse `final` when the value must not change. A reader then knows which variables need no following.",
        },
        code: `final int MAX_PLAYERS = 5;

void showFree(int joined) {
  IO.println(MAX_PLAYERS - joined);
}

void main() {
  showFree(3);
  showFree(1);
}`,
      },
      {
        title: { id: "Kapan sebuah variabel mulai berlaku", en: "When a variable starts to count" },
        body: {
          id: "Variabel local baru ada mulai dari baris deklarasinya. Sebelum baris itu, nama yang sama masih merujuk ke field.\n\nJejaki program di bawah. Baris 5 mencetak 1, yaitu field `level`. Baris 6 membuat `level` local, sehingga baris 7 mencetak 2. Setelah `play` selesai, baris 12 memakai field lagi. Membaca satu nama untuk dua variabel seperti ini membingungkan, jadi beri nama yang berbeda di kodemu sendiri.\n\nField yang tidak diisi mendapat nilai awal: 0 untuk `int`, `false` untuk `boolean`, dan `null` untuk `String`. Karena itu baris 12 mencetak `1 0`.\n\nVariabel local tidak mendapat nilai awal. `int lives; IO.println(lives);` di dalam method ditolak compiler, karena `lives` mungkin belum diisi.",
          en: "A local variable exists only from its declaration onward. Before that line, the same name still means the field.\n\nTrace the program below. Line 5 prints 1, which is the field `level`. Line 6 creates a local `level`, so line 7 prints 2. After `play` ends, line 12 uses the field again. Reading one name for two variables like this is confusing, so use different names in your own code.\n\nA field that is not filled gets a starting value: 0 for `int`, `false` for `boolean`, and `null` for `String`. That is why line 12 prints `1 0`.\n\nA local variable gets no starting value. `int lives; IO.println(lives);` inside a method is rejected by the compiler, because `lives` might not have a value yet.",
        },
        code: `int level = 1;
int lives;

void play() {
  IO.println(level);
  int level = 2;
  IO.println(level);
}

void main() {
  play();
  IO.println(level + " " + lives);
}`,
      },
      {
        title: { id: "Cara menelusuri tanpa bingung", en: "How to trace without getting lost" },
        body: {
          id: "Gambar satu kotak untuk setiap deklarasi, bukan untuk setiap nama. Field `x` dan `int x` di dalam method berarti dua kotak.\n\nSaat sebuah baris memakai nama, cari dulu variabel local yang sudah dideklarasikan di block sekarang atau di luarnya. Kalau tidak ada, pakai field.\n\nSaat block atau method selesai, coret hanya kotak miliknya. Semua perubahan pada kotak luar dan field tetap berlaku.",
          en: "Draw one box for each declaration, not for each name. A field `x` and an `int x` inside a method mean two boxes.\n\nWhen a line uses a name, first look for a local variable already declared in the current block or around it. If there is none, use the field.\n\nWhen a block or method ends, cross out only its own boxes. Every change to an outer box or a field stays.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-variables-3-shadow-or-assign",
      prompt: predict,
      explanation: {
        id: "first menulis int x, jadi itu variabel local baru dan field x tetap 4. second menulis x = 9 tanpa tipe, sehingga field x berubah. Perubahan itu tidak dibatalkan saat method selesai.",
        en: "first says int x, so that is a new local variable and the field x stays 4. second says x = 9 without a type, so the field x changes. That change is not undone when the method ends.",
      },
      task: {
        type: "output",
        code: `int x = 4;

void first() {
  int x = 6;
  x = x + 10;
  IO.println(x);
}

void second() {
  x = 9;
}

void main() {
  first();
  IO.println(x);
  second();
  IO.println(x);
}`,
      },
    },
    {
      ...base,
      id: "java-variables-3-lookup",
      prompt: fill,
      explanation: {
        id: "Di dalam add, step adalah variabel local berisi 7, sedangkan total tidak punya variabel local sehingga merujuk ke field. Jadi total menjadi 6 + 7 = 13. Di main, step yang terlihat adalah field, yaitu 2, sehingga total menjadi 15.",
        en: "Inside add, step is a local variable holding 7, while total has no local variable and means the field. So total becomes 6 + 7 = 13. In main, the visible step is the field, which is 2, so total becomes 15.",
      },
      task: {
        type: "trace",
        code: `int total = 6;
int step = 2;

void add() {
  int step = 7;
  total = total + step;
}

void main() {
  add();
  total = total + step;
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["total", "step"] },
          { line: 11, visit: 1, variables: ["total", "step"] },
        ],
      },
    },
    {
      ...base,
      id: "java-variables-3-final",
      prompt: {
        id: "Program ini mencetak 3, lalu 4. Apa yang terjadi kalau baris 5 diganti menjadi `limit = limit + 1;`?",
        en: "This program prints 3, then 4. What happens if you change line 5 to `limit = limit + 1;`?",
      },
      code: `void main() {
  final int limit = 3;
  int used = limit;
  IO.println(used);
  used = used + 1;
  IO.println(used);
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 3, lalu 4", en: "Prints 3, then 4" },
            { id: "Mencetak 3, lalu berhenti dengan error", en: "Prints 3, then stops with an error" },
            { id: "Tidak bisa di-compile, jadi tidak mencetak apa pun", en: "Does not compile, so nothing is printed" },
            { id: "Mencetak 3, lalu 3", en: "Prints 3, then 3" },
          ],
        },
      ],
      explanation: {
        id: "Variabel final hanya bisa diisi sekali. Compiler memeriksa seluruh kode sebelum program berjalan dan menolak limit = limit + 1. Karena itu IO.println yang pertama pun tidak pernah berjalan. Assignment itu juga tidak diam-diam diabaikan. Baris 5 yang asli boleh, karena used bukan final.",
        en: "A final variable can be filled only once. The compiler checks all the code before the program runs and rejects limit = limit + 1. That is why even the first IO.println never runs. The assignment is not silently ignored either. The original line 5 is allowed, because used is not final.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-variables-3-blocks",
      prompt: predict,
      explanation: {
        id: "Di block pertama b merujuk ke field, jadi c = 1 + 20 = 21 dan a = 42. Setelah block itu selesai, nama c boleh dibuat lagi. Block kedua membuat b local berisi 3 yang menutupi field, sehingga a = 42 + 3 + 5 = 50. Di baris terakhir b local sudah hilang, jadi field b yang masih 20 dicetak. a dibuat di luar kedua block, jadi semua perubahannya tetap ada.",
        en: "In the first block b means the field, so c = 1 + 20 = 21 and a = 42. After that block ends, the name c may be created again. The second block creates a local b with 3 that hides the field, so a = 42 + 3 + 5 = 50. On the last print the local b is gone, so the field b, still 20, is printed. a was created outside both blocks, so all its changes stay.",
      },
      task: {
        type: "output",
        code: `int b = 20;

void main() {
  int a = 1;
  {
    int c = a + b;
    a = c * 2;
    IO.println(a + " " + c);
  }
  {
    int c = 5;
    int b = 3;
    a = a + b + c;
    IO.println(a + " " + b);
  }
  IO.println(a + " " + b);
}`,
      },
    },
    {
      ...base,
      id: "java-variables-3-before-declaration",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `int n = 5;

void show() {
  IO.println(n);
  int n = 8;
  IO.println(n);
}

void main() {
  show();
  IO.println(n);
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 5, 8, lalu 5", en: "Prints 5, 8, then 5" },
            { id: "Mencetak 5, 8, lalu 8", en: "Prints 5, 8, then 8" },
            { id: "Mencetak 8, 8, lalu 5", en: "Prints 8, 8, then 5" },
            { id: "Tidak bisa di-compile, jadi tidak mencetak apa pun", en: "Does not compile, so nothing is printed" },
          ],
        },
      ],
      explanation: {
        id: "Variabel local n baru berlaku mulai baris 5. Di baris 4 nama n masih merujuk ke field, jadi 5 dicetak. Baris 6 memakai n local, yaitu 8. int n = 8 membuat variabel baru dan tidak mengubah field, sehingga main mencetak 5. Variabel local boleh menutupi field, jadi kodenya bisa di-compile.",
        en: "The local variable n counts only from line 5 onward. On line 4 the name n still means the field, so 5 is printed. Line 6 uses the local n, which is 8. int n = 8 creates a new variable and does not change the field, so main prints 5. A local variable may hide a field, so the code compiles.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-variables-3-boxes",
      prompt: fill,
      explanation: {
        id: "change tidak mendeklarasikan y, jadi semua perubahannya mengenai field y. x di dalam change adalah variabel local berisi 10, lalu 10 + 8 = 18. Setelah change selesai, x kembali merujuk ke field yang masih 3 dan menjadi 4, sedangkan y tetap 18.",
        en: "change does not declare y, so every change hits the field y. The x inside change is a local variable holding 10, then 10 + 8 = 18. After change ends, x means the field, which still holds 3 and becomes 4, while y stays 18.",
      },
      task: {
        type: "trace",
        code: `int x = 3;
int y = 4;

void change() {
  y = y * 2;
  int x = 10;
  x = x + y;
  y = x;
}

void main() {
  change();
  x = x + 1;
}`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["y"] },
          { line: 7, visit: 1, variables: ["x", "y"] },
          { line: 13, visit: 1, variables: ["x", "y"] },
        ],
      },
    },
  ],
};

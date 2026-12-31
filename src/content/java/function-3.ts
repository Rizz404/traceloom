import type { LevelContent } from "../types";

const base = { version: 1, level: "function-3" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function3: LevelContent = {
  lesson: {
    level: "function-3",
    sections: [
      {
        title: { id: "Panggilan di dalam panggilan", en: "Calls inside calls" },
        body: {
          id: "Bayangkan jalur perakitan. Satu orang memotong, orang berikutnya mengecat hasil potongannya. Setiap orang punya satu tugas, dan hasilnya diteruskan.\n\nMenggabungkan function, yang di Java disebut method, seperti ini disebut function composition. Nilai return satu method dipakai sebagai argument method lain, misalnya `label(square(7))`. Tipenya harus cocok: `square` mengembalikan `int`, dan `label` menerima `int`.\n\nKomputer menyelesaikan yang paling dalam dulu. `square(7)` berjalan lebih dulu dan menjadi 49. Baru kemudian `label(49)` berjalan. Jadi kamu membaca ekspresi seperti ini dari dalam ke luar.",
          en: "Picture an assembly line. One person cuts, and the next one paints the cut piece. Each person has one job and passes the result on.\n\nJoining functions, which Java calls methods, like this is called function composition. The return value of one method becomes the argument of another, for example `label(square(7))`. The types must fit: `square` returns an `int`, and `label` takes an `int`.\n\nThe computer finishes the innermost part first. `square(7)` runs first and turns into 49. Only then does `label(49)` run. So you read such an expression from the inside out.",
        },
        code: `int square(int n) {
    return n * n;
}
String label(int n) {
    return "Result: " + n;
}
void main() {
    IO.println(label(square(7)));
}`,
      },
      {
        title: { id: "Call stack: tumpukan piring", en: "The call stack: a pile of plates" },
        body: {
          id: "Komputer harus ingat method mana yang sedang menunggu. Ia memakai call stack, yang bekerja seperti tumpukan piring. Piring terakhir yang ditaruh adalah piring pertama yang diambil. Urutan ini disebut last in, first out.\n\nSetiap pemanggilan menaruh satu frame di atas stack. Frame itu menyimpan parameter, variabel lokal, dan posisi baris. Dari method di programmu, frame `main` ada di paling bawah. Saat `return` atau method selesai, frame paling atas dibuang.\n\nSetelah itu, method di bawahnya melanjutkan tepat di tempat ia berhenti. Ia tidak mulai dari awal lagi.",
          en: "The computer has to remember which methods are waiting. It uses the call stack, which works like a pile of plates. The last plate you put on is the first one you take off. This order is called last in, first out.\n\nEvery call puts one frame on top of the stack. The frame holds the parameters, the local variables and the current line. Of the methods in your program, the frame of `main` is at the bottom. On `return`, or when the method ends, the top frame is removed.\n\nThen the method below goes on exactly where it paused. It does not start again from the top.",
        },
      },
      {
        title: { id: "Contoh trace: siapa menunggu siapa", en: "Worked trace: who waits for whom" },
        body: {
          id: "`main` memanggil `outer` di baris 12. Stack berisi `main` dan `outer`. Baris 6 mencetak `A`.\n\nBaris 7 memanggil `inner`, jadi `inner` ditaruh di atas `outer`. `outer` menunggu. Baris 2 mencetak `B`, lalu baris 3 mengembalikan 6. Frame `inner` dibuang.\n\n`outer` melanjutkan baris 7 dan menyimpan 6 di `x`. Baris 8 mencetak `C`, lalu baris 9 mengembalikan 9. Terakhir, baris 12 mencetak 9. Outputnya `A`, `B`, `C`, `9`.",
          en: "`main` calls `outer` on line 12. The stack holds `main` and `outer`. Line 6 prints `A`.\n\nLine 7 calls `inner`, so `inner` goes on top of `outer`. `outer` waits. Line 2 prints `B`, then line 3 returns 6. The frame of `inner` is removed.\n\n`outer` goes on with line 7 and stores 6 in `x`. Line 8 prints `C`, then line 9 returns 9. Finally, line 12 prints 9. The output is `A`, `B`, `C`, `9`.",
        },
        code: `int inner() {
    IO.println("B");
    return 6;
}
int outer() {
    IO.println("A");
    int x = inner();
    IO.println("C");
    return x + 3;
}
void main() {
    IO.println(outer());
}`,
      },
      {
        title: { id: "Output dan return berjalan di waktu berbeda", en: "Output and return happen at different times" },
        body: {
          id: "`IO.println` di dalam method mencetak seketika, saat baris itu berjalan. Nilai return baru bisa dicetak setelah method selesai dan kembali ke pemanggil.\n\nKarena itu, pada `IO.println(add(load(2), load(5)))`, pesan dari `load(2)` muncul dulu, lalu pesan `load(5)`, lalu `add` berjalan. Hasil akhirnya, 70, dicetak paling terakhir. Argument dihitung dari kiri ke kanan.",
          en: "An `IO.println` inside a method prints right away, when that line runs. A return value can only be printed after the method has finished and gone back to the caller.\n\nSo in `IO.println(add(load(2), load(5)))`, the message of `load(2)` comes first, then the message of `load(5)`, and then `add` runs. The final result, 70, is printed last. Arguments are computed from left to right.",
        },
        code: `int load(int n) {
    IO.println("load " + n);
    return n * 10;
}
int add(int a, int b) {
    IO.println("add");
    return a + b;
}
void main() {
    IO.println(add(load(2), load(5)));
}`,
      },
      {
        title: { id: "Method yang memanggil dirinya sendiri", en: "A method that calls itself" },
        body: {
          id: "Method juga boleh memanggil dirinya sendiri. Ini disebut recursion dan akan dibahas khusus nanti. Aturan call stack tidak berubah: setiap pemanggilan mendapat frame sendiri dengan `n` miliknya sendiri.\n\n`count(2)` mencetak `down 2`, lalu berhenti sementara di baris 6 dan memanggil `count(1)`. `count(1)` mencetak `down 1` dan memanggil `count(0)`, yang langsung kembali. Sekarang `count(1)` lanjut ke baris 7 dan mencetak `up 1`. Terakhir `count(2)` lanjut dan mencetak `up 2`.\n\nPemeriksaan di baris 2 penting. Tanpa itu, pemanggilan tidak pernah berhenti, stack menjadi penuh, dan muncul `StackOverflowError`.",
          en: "A method may also call itself. This is called recursion and gets its own topic later. The rules of the call stack stay the same: every call gets its own frame with its own `n`.\n\n`count(2)` prints `down 2`, then pauses on line 6 and calls `count(1)`. `count(1)` prints `down 1` and calls `count(0)`, which returns at once. Now `count(1)` goes on with line 7 and prints `up 1`. Finally `count(2)` goes on and prints `up 2`.\n\nThe check on line 2 matters. Without it, the calls never stop, the stack fills up, and you get a `StackOverflowError`.",
        },
        code: `void count(int n) {
    if (n == 0) {
        return;
    }
    IO.println("down " + n);
    count(n - 1);
    IO.println("up " + n);
}
void main() {
    count(2);
}`,
      },
      {
        title: { id: "Function sebagai nilai: lambda", en: "Functions as values: lambdas" },
        body: {
          id: "Function juga bisa disimpan di variabel. `n -> n * 3` disebut lambda: parameter di kiri panah, hasil di kanan. Tipenya di sini `IntUnaryOperator`, yaitu function yang menerima `int` dan mengembalikan `int`. Menulis lambda belum menjalankannya. Ia baru berjalan saat kamu memanggil `applyAsInt`.\n\n`triple.andThen(addOne)` membuat function baru: `triple` dulu, lalu `addOne`. Untuk 4 hasilnya 12 + 1 = 13. `triple.compose(addOne)` membalik urutannya: `addOne` dulu, lalu `triple`. Untuk 4 hasilnya 5 x 3 = 15. Jadi urutan penggabungan menentukan hasil.\n\nLambda boleh membaca variabel lokal di luarnya, tetapi hanya jika variabel itu tidak pernah diisi ulang. Jika diisi ulang, program tidak bisa di-compile.",
          en: "A function can also be stored in a variable. `n -> n * 3` is called a lambda: the parameter is left of the arrow, the result is right of it. Its type here is `IntUnaryOperator`, a function that takes an `int` and returns an `int`. Writing a lambda does not run it. It only runs when you call `applyAsInt`.\n\n`triple.andThen(addOne)` makes a new function: first `triple`, then `addOne`. For 4 the result is 12 + 1 = 13. `triple.compose(addOne)` turns the order around: first `addOne`, then `triple`. For 4 the result is 5 x 3 = 15. So the order in which you join functions decides the result.\n\nA lambda may read a local variable outside it, but only if that variable is never assigned again. If it is, the program does not compile.",
        },
        code: `void main() {
    IntUnaryOperator triple = n -> n * 3;
    IntUnaryOperator addOne = n -> n + 1;
    IO.println(triple.applyAsInt(4));
    IO.println(triple.andThen(addOne).applyAsInt(4));
    IO.println(triple.compose(addOne).applyAsInt(4));
}`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: membaca panggilan bersarang dari luar ke dalam. Kedua: mengira method pemanggil selesai dulu sebelum method yang dipanggil berjalan. Ketiga: menaruh output nilai return di posisi yang salah.\n\nSaat menelusuri program, gambar stack di kertas. Tulis nama method saat dipanggil, dan coret saat ia kembali. Di samping setiap nama, catat parameternya dan baris tempat ia menunggu.\n\nIngat tiga hal: yang paling dalam berjalan dulu, yang terakhir dipanggil selesai duluan, dan output muncul sesuai urutan baris yang benar-benar dijalankan.",
          en: "First mistake: reading nested calls from the outside in. Second: thinking the caller finishes before the called method runs. Third: putting the printed return value at the wrong place in the output.\n\nWhen you trace a program, draw the stack on paper. Write the name of a method when it is called, and cross it out when it returns. Next to each name, note its parameters and the line where it waits.\n\nRemember three things: the innermost call runs first, the last call made finishes first, and output appears in the order in which lines really run.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-function-3-inner-first",
      prompt: predict,
      explanation: {
        id: "Argument harus dihitung dulu, jadi half(20) berjalan sebelum plusTwo. Hasilnya, 10, dikirim ke plusTwo, yang mengembalikan 12. Kesalahan umum adalah membaca dari luar ke dalam dan mencetak plusTwo lebih dulu.",
        en: "The argument has to be computed first, so half(20) runs before plusTwo. Its result, 10, goes into plusTwo, which returns 12. The common mistake is to read from the outside in and print plusTwo first.",
      },
      task: {
        type: "output",
        code: `int half(int n) {
    IO.println("half " + n);
    return n / 2;
}
int plusTwo(int n) {
    IO.println("plusTwo " + n);
    return n + 2;
}
void main() {
    IO.println(plusTwo(half(20)));
}`,
      },
    },
    {
      ...base,
      id: "java-function-3-stack-top",
      prompt: {
        id: "Saat baris 2 dijalankan, method mana dari program ini yang masih ada di call stack? Urutkan dari paling bawah ke paling atas.",
        en: "When line 2 runs, which methods of this program are still on the call stack? Order them from bottom to top.",
      },
      code: `void write() {
    IO.println("written");
}
void check() {
    write();
}
void main() {
    check();
}`,
      choices: [
        {
          prompt: { id: "Isi stack, bawah ke atas", en: "Stack contents, bottom to top" },
          options: [
            { id: "main, check, write", en: "main, check, write" },
            { id: "write, check, main", en: "write, check, main" },
            { id: "Hanya write", en: "Only write" },
            { id: "check, write", en: "check, write" },
          ],
        },
      ],
      explanation: {
        id: "main memanggil check, lalu check memanggil write. Belum ada yang selesai, jadi ketiganya masih di stack. write ada di paling atas karena dipanggil terakhir, dan akan selesai paling dulu. Urutan method di dalam file tidak berpengaruh.",
        en: "main calls check, then check calls write. None of them has finished yet, so all three are still on the stack. write is on top because it was called last, and it will finish first. The order of the methods in the file does not matter.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-function-3-trace-chain",
      prompt: fill,
      explanation: {
        id: "paint memanggil area dua kali. Setiap area selesai dan mengembalikan nilainya sebelum paint lanjut. Jadi front adalah 2 x 5 = 10, side adalah 5 x 5 = 25, dan total di main adalah 35. Pada panggilan kedua, w bernilai 5 karena argumentnya b, bukan a.",
        en: "paint calls area twice. Each area finishes and returns its value before paint goes on. So front is 2 x 5 = 10, side is 5 x 5 = 25, and total in main is 35. In the second call, w is 5 because the argument is b, not a.",
      },
      task: {
        type: "trace",
        code: `int area(int w, int h) {
    int result = w * h;
    return result;
}
int paint(int a, int b) {
    int front = area(a, b);
    int side = area(b, b);
    return front + side;
}
void main() {
    int total = paint(2, 5);
    IO.println(total);
}`,
        checkpoints: [
          { line: 2, visit: 1, variables: ["w", "h", "result"] },
          { line: 2, visit: 2, variables: ["w", "h", "result"] },
          { line: 8, visit: 1, variables: ["front", "side"] },
          { line: 12, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-function-3-self-call",
      prompt: predict,
      explanation: {
        id: "sum(3) berhenti sementara saat memanggil sum(2), dan sum(2) berhenti saat memanggil sum(1). sum(1) langsung mengembalikan 1, jadi tidak mencetak back. Lalu sum(2) lanjut lebih dulu karena ia ada di atas sum(3). Nilai 3 + 2 + 1 = 6 dicetak paling akhir.",
        en: "sum(3) pauses when it calls sum(2), and sum(2) pauses when it calls sum(1). sum(1) returns 1 at once, so it does not print back. Then sum(2) goes on first, because it is above sum(3). The value 3 + 2 + 1 = 6 is printed last.",
      },
      task: {
        type: "output",
        code: `int sum(int n) {
    IO.println("sum " + n);
    if (n == 1) {
        return 1;
    }
    int rest = sum(n - 1);
    IO.println("back " + n);
    return n + rest;
}
void main() {
    IO.println(sum(3));
}`,
      },
    },
    {
      ...base,
      id: "java-function-3-two-arguments",
      prompt: predict,
      explanation: {
        id: "Argument dihitung dari kiri ke kanan. Argument pertama selesai sepenuhnya dulu: get(1), lalu twice. Baru kemudian get(4) berjalan. Setelah semua argument siap, diff berjalan. Hasilnya 2 - 4 = -2, bukan 2.",
        en: "Arguments are computed from left to right. The first argument is finished completely first: get(1), then twice. Only then does get(4) run. When all arguments are ready, diff runs. The result is 2 - 4 = -2, not 2.",
      },
      task: {
        type: "output",
        code: `int get(int n) {
    IO.println("get " + n);
    return n;
}
int twice(int n) {
    IO.println("twice " + n);
    return n * 2;
}
int diff(int a, int b) {
    IO.println("diff");
    return a - b;
}
void main() {
    IO.println(diff(twice(get(1)), get(4)));
}`,
      },
    },
    {
      ...base,
      id: "java-function-3-sum-three-squares",
      prompt: {
        id: "byThree dan square sudah tersedia. Lengkapi sumThreeSquares(n) yang mengembalikan jumlah kuadrat semua kelipatan 3 dari 1 sampai n, dengan n bilangan bulat dari 0 sampai 1000. Jika tidak ada kelipatan 3, kembalikan 0. Panggil kedua method tersebut.",
        en: "byThree and square are given. Complete sumThreeSquares(n), which returns the sum of the squares of all multiples of 3 from 1 to n, where n is a whole number from 0 to 1000. If there is no multiple of 3, return 0. Call both methods.",
      },
      starter: `boolean byThree(int n) {
    return n % 3 == 0;
}
int square(int n) {
    return n * n;
}
int sumThreeSquares(int n) {
    return 0;
}`,
      solution: `boolean byThree(int n) {
    return n % 3 == 0;
}
int square(int n) {
    return n * n;
}
int sumThreeSquares(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        if (byThree(i)) {
            total += square(i);
        }
    }
    return total;
}`,
      explanation: {
        id: "Loop memeriksa setiap angka dengan byThree, lalu menambahkan hasil square ke total. Nilai return method kecil langsung bisa dipakai di kondisi dan penjumlahan. Jangan lupa memakai <= agar n ikut dihitung.",
        en: "The loop checks each number with byThree, then adds the result of square to total. The return value of a small method can be used directly in a condition or a sum. Remember to use <= so that n is included.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumThreeSquares(6)", expected: "45" },
          { call: "sumThreeSquares(8)", expected: "45" },
          { call: "sumThreeSquares(0)", expected: "0", hidden: true },
          { call: "sumThreeSquares(2)", expected: "0", hidden: true },
          { call: "sumThreeSquares(9)", expected: "126", hidden: true },
        ],
      },
    },
  ],
};

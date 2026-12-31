import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-function-3-order-matters",
      prompt: predict,
      ...varying(
        [6, 2, 4],
        (int) => [int(2, 9), int(1, 9), int(2, 5)],
        ([x, k, m]) => ({
          explanation: {
            id: `Yang paling dalam berjalan dulu. add(times(${x})) menghitung ${x} * ${m} = ${x * m}, lalu menambah ${k} menjadi ${x * m + k}. times(add(${x})) menambah dulu menjadi ${x + k}, lalu dikali ${m} menjadi ${(x + k) * m}. Urutan penggabungan mengubah hasil.`,
            en: `The innermost call runs first. add(times(${x})) works out ${x} * ${m} = ${x * m}, then adds ${k} to get ${x * m + k}. times(add(${x})) adds first to get ${x + k}, then multiplies by ${m} to get ${(x + k) * m}. The order of joining changes the result.`,
          },
          task: {
            type: "output",
            code: `int add(int n) {
    return n + ${k};
}
int times(int n) {
    return n * ${m};
}
void main() {
    IO.println(add(times(${x})));
    IO.println(times(add(${x})));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-function-3-loop-interleave",
      prompt: predict,
      ...varying(
        [4, 3],
        (int) => [int(1, 6), int(2, 9)],
        ([start, size]) => ({
          explanation: {
            id: `Di setiap putaran, make selesai dulu baru serve berjalan. Jadi barisnya bergantian: make ${start}, serve ${start * size}, make ${start + 1}, serve ${(start + 1) * size}. Kesalahan umum adalah mencetak semua make dulu, baru semua serve.`,
            en: `In every round, make finishes before serve runs. So the lines take turns: make ${start}, serve ${start * size}, make ${start + 1}, serve ${(start + 1) * size}. The common mistake is to print every make first and every serve after that.`,
          },
          task: {
            type: "output",
            code: `int make(int n) {
    IO.println("make " + n);
    return n * ${size};
}
void serve(int plate) {
    IO.println("serve " + plate);
}
void main() {
    for (int i = ${start}; i <= ${start + 1}; i++) {
        serve(make(i));
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-function-3-lambda-runs-late",
      prompt: predict,
      ...varying(
        [5, 3],
        (int) => [int(2, 20), int(2, 5)],
        ([x, m]) => ({
          explanation: {
            id: `Membuat lambda dan menggabungkannya dengan andThen belum menjalankan apa pun, jadi ready muncul lebih dulu. applyAsInt lalu menjalankan grow dua kali: pertama dengan ${x}, kemudian dengan hasilnya, ${x * m}. Nilai akhirnya ${x * m * m}.`,
            en: `Creating a lambda and joining it with andThen runs nothing yet, so ready appears first. applyAsInt then runs grow twice: first with ${x}, then with its result, ${x * m}. The final value is ${x * m * m}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    IntUnaryOperator grow = n -> {
        IO.println("grow " + n);
        return n * ${m};
    };
    IntUnaryOperator twice = grow.andThen(grow);
    IO.println("ready");
    IO.println(twice.applyAsInt(${x}));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-function-3-three-levels",
      prompt: fill,
      ...varying(
        [5, 4],
        (int) => [int(1, 6), int(1, 9)],
        ([x, k]) => ({
          explanation: {
            id: `outer mengirim ${x + 3} ke middle, dan middle mengirim ${(x + 3) * 2} ke inner. Baris 2 berjalan lebih dulu dengan hasil ${(x + 3) * 2 + k}. middle lalu menghitung ${((x + 3) * 2 + k) * 4}, dan outer menghitung ${((x + 3) * 2 + k) * 4 - x}. Setiap frame punya n dan out sendiri.`,
            en: `outer passes ${x + 3} to middle, and middle passes ${(x + 3) * 2} to inner. Line 2 runs first and gives ${(x + 3) * 2 + k}. middle then computes ${((x + 3) * 2 + k) * 4}, and outer computes ${((x + 3) * 2 + k) * 4 - x}. Every frame has its own n and out.`,
          },
          task: {
            type: "trace",
            code: `int inner(int n) {
    int out = n + ${k};
    return out;
}
int middle(int n) {
    int got = inner(n * 2);
    int out = got * 4;
    return out;
}
int outer(int n) {
    int got = middle(n + 3);
    int out = got - n;
    return out;
}
void main() {
    IO.println(outer(${x}));
}`,
            checkpoints: [
              { line: 2, visit: 1, variables: ["n", "out"] },
              { line: 7, visit: 1, variables: ["n", "got", "out"] },
              { line: 12, visit: 1, variables: ["n", "got", "out"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-function-3-feed-back",
      prompt: fill,
      ...varying(
        [3, 2],
        (int) => [int(1, 5), int(1, 5)],
        ([s, k]) => {
          const one = s * 2 + k;
          const two = one * 2 + k;
          const three = two * 2 + k;
          return {
            explanation: {
              id: `Hasil dua method di satu putaran menjadi input putaran berikutnya. x berubah dari ${s} menjadi ${one}, lalu ${two}, lalu ${three}. Setiap putaran memakai x terbaru, bukan x awal.`,
              en: `The result of the two methods in one round becomes the input of the next round. x goes from ${s} to ${one}, then ${two}, then ${three}. Every round uses the latest x, not the first one.`,
            },
            task: {
              type: "trace",
              code: `int twice(int n) {
    return n * 2;
}
int shift(int n) {
    return n + ${k};
}
void main() {
    int x = ${s};
    for (int i = 1; i <= 3; i++) {
        int d = twice(x);
        x = shift(d);
        int seen = x;
    }
    IO.println(x);
}`,
              checkpoints: [
                { line: 12, visit: 1, variables: ["i", "d", "x"] },
                { line: 12, visit: 2, variables: ["i", "d", "x"] },
                { line: 12, visit: 3, variables: ["i", "d", "x"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-function-3-finished-frame",
      prompt: {
        id: "Saat baris 2 dijalankan, method mana dari program ini yang ada di call stack? Urutkan dari paling bawah ke paling atas.",
        en: "When line 2 runs, which methods of this program are on the call stack? Order them from bottom to top.",
      },
      code: `void log() {
    IO.println("saved");
}
void load() {}
void save() {
    log();
}
void main() {
    load();
    save();
}`,
      choices: [
        {
          prompt: { id: "Isi stack, bawah ke atas", en: "Stack contents, bottom to top" },
          options: [
            { id: "main, load, save, log", en: "main, load, save, log" },
            { id: "log, save, main", en: "log, save, main" },
            { id: "main, save, log", en: "main, save, log" },
            { id: "save, log", en: "save, log" },
          ],
        },
      ],
      explanation: {
        id: "load sudah selesai sebelum save dipanggil, jadi frame-nya sudah dibuang. main masih menunggu save, dan save menunggu log.",
        en: "load has finished before save is called, so its frame is already removed. main is still waiting for save, and save is waiting for log.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-function-3-captured-variable",
      prompt: {
        id: "Program ini bisa di-compile. Baris mana yang membuatnya tidak bisa di-compile jika ditambahkan di akhir main?",
        en: "This program compiles. Which line makes it stop compiling if you add it at the end of main?",
      },
      code: `void main() {
    int bonus = 3;
    IntUnaryOperator add = n -> n + bonus;
    IO.println(add.applyAsInt(1));
}`,
      choices: [
        {
          prompt: { id: "Baris tambahan", en: "The added line" },
          options: [
            { id: "IO.println(bonus);", en: "IO.println(bonus);" },
            { id: "bonus = 4;", en: "bonus = 4;" },
            { id: "int extra = bonus + 1;", en: "int extra = bonus + 1;" },
            { id: "IO.println(add.applyAsInt(bonus));", en: "IO.println(add.applyAsInt(bonus));" },
          ],
        },
      ],
      explanation: {
        id: "Lambda boleh membaca variabel lokal luar hanya jika variabel itu tidak pernah diisi ulang. bonus = 4 mengisinya ulang, sehingga program ditolak, walaupun barisnya ada setelah lambda dipakai. Baris lain hanya membaca bonus.",
        en: "A lambda may read an outer local variable only if that variable is never assigned again. bonus = 4 assigns it again, so the program is refused, although the line comes after the lambda is used. The other lines only read bonus.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-function-3-fix-order",
      prompt: {
        id: "Harga akhir dihitung begini: diskon dulu, baru ongkos kirim ditambahkan. discount dan addFee sudah benar, tetapi checkout salah. Perbaiki. price adalah bilangan bulat dari 0 sampai 10000.",
        en: "The final price is computed like this: the discount first, and then the delivery fee is added. discount and addFee are correct, but checkout is wrong. Fix it. price is a whole number from 0 to 10000.",
      },
      starter: `int discount(int price) {
    if (price >= 50) {
        return price - 10;
    }
    return price;
}
int addFee(int price) {
    return price + 8;
}
int checkout(int price) {
    return discount(addFee(price));
}`,
      solution: `int discount(int price) {
    if (price >= 50) {
        return price - 10;
    }
    return price;
}
int addFee(int price) {
    return price + 8;
}
int checkout(int price) {
    return addFee(discount(price));
}`,
      explanation: {
        id: "Method yang paling dalam berjalan dulu. discount(addFee(price)) menambah ongkos lebih dulu, sehingga harga 45 menjadi 53 dan ikut mendapat diskon. Yang benar adalah addFee(discount(price)).",
        en: "The innermost method runs first. discount(addFee(price)) adds the fee first, so a price of 45 becomes 53 and wrongly gets the discount. The correct form is addFee(discount(price)).",
      },
      task: {
        type: "code",
        tests: [
          { call: "checkout(45)", expected: "53" },
          { call: "checkout(70)", expected: "68" },
          { call: "checkout(42)", expected: "50", hidden: true },
          { call: "checkout(50)", expected: "48", hidden: true },
          { call: "checkout(0)", expected: "8", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-function-3-count-primes",
      prompt: {
        id: "Tulis dua method. isPrime(n) mengembalikan true jika n bilangan prima, yaitu lebih besar dari 1 dan hanya habis dibagi 1 dan n. countPrimes(n) mengembalikan banyaknya bilangan prima dari 1 sampai n, dengan memanggil isPrime. n adalah bilangan bulat dari 0 sampai 1000.",
        en: "Write two methods. isPrime(n) returns true if n is a prime, which means larger than 1 and only divisible by 1 and n. countPrimes(n) returns how many primes there are from 1 to n, by calling isPrime. n is a whole number from 0 to 1000.",
      },
      starter: `boolean isPrime(int n) {
    return false;
}
int countPrimes(int n) {
    return 0;
}`,
      solution: `boolean isPrime(int n) {
    if (n < 2) {
        return false;
    }
    for (int d = 2; d < n; d++) {
        if (n % d == 0) {
            return false;
        }
    }
    return true;
}
int countPrimes(int n) {
    int count = 0;
    for (int i = 1; i <= n; i++) {
        if (isPrime(i)) {
            count++;
        }
    }
    return count;
}`,
      explanation: {
        id: "isPrime keluar dengan false begitu menemukan pembagi, dan baru mengembalikan true setelah loop selesai. countPrimes tidak perlu tahu cara memeriksanya, cukup memakai hasil isPrime.",
        en: "isPrime leaves with false as soon as it finds a divisor, and returns true only after the loop ends. countPrimes does not need to know how the check works, it just uses the result of isPrime.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countPrimes(10)", expected: "4" },
          { call: "isPrime(7)", expected: "true" },
          { call: "isPrime(1)", expected: "false", hidden: true },
          { call: "isPrime(9)", expected: "false", hidden: true },
          { call: "countPrimes(0)", expected: "0", hidden: true },
          { call: "countPrimes(2)", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

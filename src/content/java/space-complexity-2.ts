import type { LevelContent } from "../types";

const base = { version: 1, level: "space-complexity-2" };
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};
const growth = [
  { id: "Konstan", en: "Constant" },
  { id: "Linear", en: "Linear" },
  { id: "Kuadratik", en: "Quadratic" },
];
const numbers = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const spaceComplexity2: LevelContent = {
  lesson: {
    level: "space-complexity-2",
    sections: [
      {
        title: { id: "Panggilan yang menunggu", en: "Calls that wait" },
        body: {
          id: "Bayangkan tumpukan piring. Setiap kali method dipanggil, satu piring ditaruh di atas. Saat method selesai, piring teratas diambil. Piring itu disebut frame.\n\nFrame menyimpan parameter, variabel lokal, dan tempat untuk kembali. Kalau `outer` memanggil `inner`, frame `outer` belum hilang. Ia menunggu di bawah. Jadi frame juga memakai memori, walaupun kamu tidak membuat array apa pun.",
          en: "Imagine a stack of plates. Every time a method is called, one plate goes on top. When the method finishes, the top plate is taken away. That plate is called a frame.\n\nA frame holds the parameters, the local variables and the place to return to. When `outer` calls `inner`, the frame of `outer` does not disappear. It waits underneath. So frames use memory too, even if you never create an array.",
        },
      },
      {
        title: { id: "Bersarang atau berurutan", en: "Nested or in sequence" },
        body: {
          id: "Di program ini baris 11 memanggil `first`. Frame `first` ditaruh, lalu baris 6 memanggil `second`. Sekarang frame `second` ada di atas frame `first`. Setelah `second` selesai, framenya dibuang.\n\nBaris 7 memanggil `second` lagi. Frame baru dipakai, dan `first` beserta `second` kembali setinggi dua, bukan tiga. Panggilan berurutan memakai ulang tempat yang sama.\n\nJadi yang dihitung adalah tumpukan tertinggi, bukan banyaknya panggilan. Loop yang memanggil method `n` kali secara bergantian tetap memakai memori frame yang konstan.",
          en: "In this program line 11 calls `first`. The frame of `first` goes on the stack, then line 6 calls `second`. Now the frame of `second` is on top of the frame of `first`. After `second` finishes, its frame is removed.\n\nLine 7 calls `second` again. A new frame is used, and `first` with `second` is two high again, not three. Calls in sequence reuse the same space.\n\nSo what counts is the highest stack, not the number of calls. A loop that calls a method `n` times, one after another, still uses constant frame memory.",
        },
        code: `void second() {
    IO.println("second");
}

void first() {
    second();
    second();
}

void main() {
    first();
}`,
      },
      {
        title: { id: "Method yang memanggil dirinya", en: "A method that calls itself" },
        body: {
          id: "Method boleh memanggil dirinya sendiri. Ini disebut rekursi, dan kamu akan mempelajarinya lebih dalam nanti. Sekarang cukup lihat tumpukannya.\n\n`dive(3)` memanggil `dive(2)`, lalu `dive(1)`, lalu `dive(0)`. Saat `dive(0)` berjalan, tiga panggilan `dive` lain masih menunggu, jadi ada 4 frame `dive`. Kondisi di baris 2 menghentikan rantai itu.\n\nSetelah `dive(0)` selesai, yang lain melanjutkan baris 4 satu per satu. Karena itu outputnya 1, 2, 3. Untuk input `n` ada `n + 1` frame, sehingga memorinya linear. Tempat untuk frame terbatas. Rekursi yang terlalu dalam gagal dengan `StackOverflowError`.",
          en: "A method may call itself. This is called recursion, and you will study it in depth later. For now just watch the stack.\n\n`dive(3)` calls `dive(2)`, then `dive(1)`, then `dive(0)`. While `dive(0)` runs, three other `dive` calls are still waiting, so there are 4 `dive` frames. The condition on line 2 stops the chain.\n\nAfter `dive(0)` finishes, the others continue on line 4 one by one. That is why the output is 1, 2, 3. For input `n` there are `n + 1` frames, so the memory is linear. The space for frames is limited. Recursion that goes too deep fails with `StackOverflowError`.",
        },
        code: `void dive(int n) {
    if (n > 0) {
        dive(n - 1);
        IO.println(n);
    }
}

void main() {
    dive(3);
}`,
      },
      {
        title: { id: "Menukar memori dengan waktu", en: "Trading memory for time" },
        body: {
          id: "Kadang memori tambahan menghemat pekerjaan. Misalnya kamu sering butuh jumlah 1 sampai `k`. Tanpa catatan, setiap pertanyaan dihitung ulang dengan loop sepanjang `k`.\n\nDengan tabel `totals`, kamu menghitung sekali: setiap elemen adalah elemen sebelumnya ditambah satu angka. Sesudahnya, jawaban tinggal dibaca. Program ini membaca `totals[4]` dan mencetak 10.\n\nHarganya memori linear. Pertukaran ini layak kalau pertanyaannya banyak. Kalau kamu hanya bertanya sekali, satu variabel untuk jumlahnya lebih hemat.",
          en: "Sometimes extra memory saves work. Say you often need the sum from 1 to `k`. Without notes, every question is computed again with a loop of length `k`.\n\nWith the table `totals`, you compute once: every element is the one before plus one number. After that you just read the answer. This program reads `totals[4]` and prints 10.\n\nThe price is linear memory. The trade is worth it when there are many questions. If you ask only once, a single variable for the sum is cheaper.",
        },
        code: `void main() {
    int[] totals = new int[6];
    for (int i = 1; i <= 5; i++) {
        totals[i] = totals[i - 1] + i;
    }
    IO.println(totals[4]);
    IO.println(totals[5]);
}`,
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Untuk menghitung memori, tanyakan dua hal. Data apa yang tetap hidup, dan berapa frame yang menunggu bersamaan.\n\nJangan menghitung panggilan berurutan sebagai tumpukan. Jangan lupa bahwa rekursi memakai memori walaupun tidak ada array. Sebelum menyimpan hasil, pastikan hasil itu memang akan dipakai lagi.",
          en: "To work out memory, ask two things. Which data stays alive, and how many frames wait at the same time.\n\nDo not count calls in sequence as a stack. Remember that recursion uses memory even without an array. Before you save results, make sure they will really be used again.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-space-complexity-2-open-calls",
      prompt: {
        id: "running menghitung method outer dan inner yang sedang berjalan atau menunggu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "running counts the outer and inner methods that are running or waiting. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Saat inner berjalan, outer masih menunggu, jadi ada 2 frame. Panggilan inner kedua baru dimulai setelah yang pertama selesai. Karena itu peak tetap 2, bukan 3.",
        en: "While inner runs, outer is still waiting, so there are 2 frames. The second call of inner starts only after the first one has finished. So peak stays 2, not 3.",
      },
      task: {
        type: "trace",
        code: `int running = 0;
int peak = 0;
void inner() {
    running++;
    peak = Math.max(peak, running);
    running--;
}
void outer() {
    running++;
    inner();
    inner();
    running--;
}
void main() {
    outer();
    IO.println(running + " " + peak);
}`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["running", "peak"] },
          { line: 6, visit: 2, variables: ["running", "peak"] },
          { line: 12, visit: 1, variables: ["running", "peak"] },
        ],
      },
    },
    {
      ...base,
      id: "java-space-complexity-2-down-up",
      prompt: predict,
      explanation: {
        id: "Setiap panggilan mencetak down, lalu menunggu panggilan berikutnya selesai. Panggilan terdalam selesai lebih dulu, jadi urutan up terbalik: 4, 3, 2. Kesalahan yang sering terjadi adalah mengira up 2 langsung dicetak setelah down 2.",
        en: "Each call prints down and then waits for the next call to finish. The deepest call finishes first, so the up lines come in reverse: 4, 3, 2. A common mistake is to think up 2 is printed right after down 2.",
      },
      task: {
        type: "output",
        code: `void dive(int level) {
    IO.println("down " + level);
    if (level < 4) {
        dive(level + 1);
    }
    IO.println("up " + level);
}

void main() {
    dive(2);
}`,
      },
    },
    {
      ...base,
      id: "java-space-complexity-2-nested-or-sequence",
      prompt: {
        id: "Hitung frame method yang tertulis di kode ini saja, tanpa frame main. Berapa frame terbanyak yang ada pada saat yang sama?",
        en: "Count only the frames of the methods in this code, not the frame of main. What is the largest number of frames that exist at the same time?",
      },
      code: `void a() {}

void b() {
    a();
}

void c() {
    b();
}

void d() {
    c();
}

void runNested() {
    d();
}

void runSequence() {
    a();
    a();
    a();
    a();
    a();
}

void main() {}`,
      choices: [
        { prompt: { id: "Saat runNested() dipanggil", en: "When runNested() is called" }, options: numbers("1", "4", "5") },
        { prompt: { id: "Saat runSequence() dipanggil", en: "When runSequence() is called" }, options: numbers("2", "5", "6") },
      ],
      explanation: {
        id: "Pada runNested, frame runNested, d, c, b, dan a ada bersamaan, jadi 5. Pada runSequence, setiap a selesai sebelum a berikutnya dimulai, jadi paling banyak 2. Banyaknya panggilan tidak sama dengan kedalaman.",
        en: "In runNested, the frames of runNested, d, c, b and a exist together, so 5. In runSequence, each a finishes before the next one starts, so there are at most 2. The number of calls is not the same as the depth.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-space-complexity-2-reuse-totals",
      prompt: predict,
      explanation: {
        id: "Tanpa tabel, pekerjaannya 1 + 2 + 3 + 4 + 5 = 15 penjumlahan. Dengan tabel, setiap total dibuat dari total sebelumnya, jadi hanya 5 penjumlahan untuk total. Harganya adalah array berisi 6 angka, termasuk angka 0 di index 0.",
        en: "Without a table the work is 1 + 2 + 3 + 4 + 5 = 15 additions. With a table each total is built from the one before, so only 5 additions for the totals. The price is an array of 6 numbers, including the 0 at index 0.",
      },
      task: {
        type: "output",
        code: `void main() {
    int work = 0;
    for (int k = 1; k <= 5; k++) {
        int total = 0;
        for (int i = 1; i <= k; i++) {
            total += i;
            work++;
        }
    }
    IO.println(work);
    int[] totals = new int[6];
    for (int i = 1; i <= 5; i++) {
        totals[i] = totals[i - 1] + i;
    }
    IO.println((totals.length - 1) + " " + totals.length);
}`,
      },
    },
    {
      ...base,
      id: "java-space-complexity-2-depth",
      prompt: {
        id: "Memori tambahan di sini adalah frame method yang ada pada saat yang sama. n adalah bilangan bulat positif yang cukup kecil sehingga tidak terjadi StackOverflowError.",
        en: "Extra memory here means the method frames that exist at the same time. n is a positive whole number small enough that no StackOverflowError happens.",
      },
      code: `void countDown(int n) {
    if (n > 0) {
        countDown(n - 1);
    }
}

void countLoop(int n) {
    for (int i = n; i > 0; i--) {}
}

void main() {}`,
      choices: [
        { prompt: { id: "Memori tambahan countDown(n)", en: "Extra memory of countDown(n)" }, options: growth },
        { prompt: { id: "Memori tambahan countLoop(n)", en: "Extra memory of countLoop(n)" }, options: growth },
      ],
      explanation: {
        id: "countDown(n) memanggil dirinya sampai 0, sehingga n + 1 frame menunggu bersamaan. countLoop(n) hanya memakai satu frame dengan variabel yang sama. Keduanya berulang sekitar n kali, tetapi memorinya berbeda.",
        en: "countDown(n) calls itself down to 0, so n + 1 frames wait at the same time. countLoop(n) uses a single frame with the same variables. Both repeat about n times, but their memory differs.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-space-complexity-2-build-totals",
      prompt: {
        id: "Tulis buildTotals(n) untuk bilangan bulat n dari 0 sampai 1000. Kembalikan array sepanjang n + 1, dengan elemen ke-i (mulai dari 0) berisi 0 + 1 + ... + i. Contoh: buildTotals(3) menghasilkan [0, 1, 3, 6]. Buat setiap elemen dari elemen sebelumnya.",
        en: "Write buildTotals(n) for a whole number n from 0 to 1000. Return an array of length n + 1 where element i (starting at 0) is 0 + 1 + ... + i. Example: buildTotals(3) gives [0, 1, 3, 6]. Build each element from the one before.",
      },
      starter: `int[] buildTotals(int n) {
    return new int[0];
}`,
      solution: `int[] buildTotals(int n) {
    int[] totals = new int[n + 1];
    for (int i = 1; i <= n; i++) {
        totals[i] = totals[i - 1] + i;
    }
    return totals;
}`,
      explanation: {
        id: "Elemen sebelumnya sudah menyimpan jumlah sampai i - 1, jadi cukup tambahkan i. Array itu memakai memori linear, tetapi setelah jadi, setiap total bisa dibaca tanpa menghitung ulang.",
        en: "The element before already holds the sum up to i - 1, so you only add i. The array uses linear memory, but once it exists every total can be read without computing it again.",
      },
      task: {
        type: "code",
        tests: [
          { call: "buildTotals(3)", expected: "new int[]{0, 1, 3, 6}" },
          { call: "buildTotals(6)", expected: "new int[]{0, 1, 3, 6, 10, 15, 21}" },
          { call: "buildTotals(0)", expected: "new int[]{0}", hidden: true },
          { call: "buildTotals(1)", expected: "new int[]{0, 1}", hidden: true },
          { call: "buildTotals(1000)[1000]", expected: "500500", hidden: true },
        ],
      },
    },
  ],
};

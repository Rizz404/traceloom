import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-space-complexity-2-frame-lists",
      prompt: {
        id: "Setiap IO.println() menandai satu slot array yang dipakai. Hitung pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 5, apa rumusnya, dan bagaimana memorinya tumbuh?",
        en: "Every IO.println() marks one array slot that is used. Count the IO.println() calls when work(n) is called once. How many are there for n = 5, what is the formula, and how does the memory grow?",
      },
      explanation: {
        id: "Ada n frame yang membuat array, dan setiap array punya n slot. Setiap frame masih menunggu panggilan di bawahnya, jadi semua array hidup bersamaan: n x n = 25 untuk n = 5. Kedalaman linear tidak berarti memori linear.",
        en: "There are n frames that make an array, and every array has n slots. Every frame is still waiting for the call below it, so all the arrays are alive together: n x n = 25 for n = 5. Linear depth does not mean linear memory.",
      },
      task: {
        type: "complexity",
        code: `void dive(int level, int size) {
    if (level == 0) {
        return;
    }
    int[] items = new int[size];
    for (int i = 0; i < size; i++) {
        items[i] = i;
        IO.println("slot");
    }
    dive(level - 1, size);
}

void work(int n) {
    dive(n, n);
}`,
        call: "work(n)",
        n: 5,
        formula: "n^2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-space-complexity-2-ask-table",
      prompt: {
        id: "Program ini membuat tabel sekali, lalu menjawab n pertanyaan. Setiap IO.println() menandai satu penjumlahan. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pekerjaannya tumbuh saat work(n) dipanggil sekali?",
        en: "This program builds a table once and then answers n questions. Every IO.println() marks one addition. How many are there for n = 7, what is the formula, and how does the work grow when work(n) is called once?",
      },
      explanation: {
        id: "Membuat tabel butuh n penjumlahan. Setelah itu setiap pertanyaan cukup satu penjumlahan dari dua nilai tabel, jadi n lagi. Totalnya 2n = 14 untuk n = 7, linear. Harganya adalah array berisi n + 1 angka.",
        en: "Building the table takes n additions. After that every question needs just one addition of two table values, so n more. The total is 2n = 14 for n = 7, linear. The price is an array of n + 1 numbers.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[] totals = new int[n + 1];
    for (int i = 1; i <= n; i++) {
        totals[i] = totals[i - 1] + i;
        IO.println("build");
    }
    for (int q = 1; q <= n; q++) {
        int answer = totals[n] + totals[q];
        IO.println("answer " + answer);
    }
}`,
        call: "work(n)",
        n: 7,
        formula: "2n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-space-complexity-2-return-up",
      prompt: predict,
      ...varying(
        [5, 2],
        (int) => [int(3, 5), int(2, 9)],
        ([n, m]) => ({
          explanation: {
            id: `Panggilan tidak bisa mencetak sebelum panggilan di bawahnya mengembalikan nilai. Jadi baris pertama berasal dari total(1), bukan total(${n}). Setiap frame menambahkan miliknya ke hasil dari bawah, sampai ${(m * n * (n + 1)) / 2}.`,
            en: `A call cannot print before the call below it returns a value. So the first line comes from total(1), not total(${n}). Each frame adds its own part to the result from below, up to ${(m * n * (n + 1)) / 2}.`,
          },
          task: {
            type: "output",
            code: `int total(int n) {
    if (n == 0) {
        return 0;
    }
    int below = total(n - 1);
    int result = below + n * ${m};
    IO.println(n + " " + result);
    return result;
}

void main() {
    IO.println(total(${n}));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-space-complexity-2-halving-depth",
      prompt: predict,
      ...varying(
        [30],
        (int) => [int(10, 60)],
        ([a]) => {
          const depth = Math.floor(Math.log2(a)) + 1;
          return {
            explanation: {
              id: `Setiap panggilan membagi x menjadi setengah, jadi untuk ${a} ada ${depth} frame. Input dua kali lebih besar, ${2 * a}, hanya menambah satu frame: ${depth + 1}. Rekursi yang membagi dua memakai memori logaritmik.`,
              en: `Every call halves x, so for ${a} there are ${depth} frames. An input twice as large, ${2 * a}, adds only one frame: ${depth + 1}. Recursion that halves uses logarithmic memory.`,
            },
            task: {
              type: "output",
              code: `void dive(int x, int frames) {
    if (x <= 1) {
        IO.println("frames " + frames);
        return;
    }
    dive(x / 2, frames + 1);
}

void main() {
    dive(${a}, 1);
    dive(${2 * a}, 1);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-space-complexity-2-product-table",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2].",
      },
      ...varying(
        [5, 2],
        (int) => [int(1, 9), int(2, 5)],
        ([start, m]) => ({
          explanation: {
            id: `Setiap nilai baru dibuat dari nilai sebelumnya dikali ${m}, cukup satu perkalian: ${start}, ${start * m}, ${start * m * m}, ${start * m ** 3}. Posisi yang belum diisi masih 0. Tabelnya memakai memori, tetapi tidak ada nilai yang dihitung ulang dari awal.`,
            en: `Every new value is the one before times ${m}, just one multiplication: ${start}, ${start * m}, ${start * m * m}, ${start * m ** 3}. Positions not filled yet are still 0. The table uses memory, but no value is computed from the start again.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] values = new int[5];
    values[0] = ${start};
    for (int i = 1; i <= 4; i++) {
        values[i] = values[i - 1] * ${m};
    }
    IO.println(values[3]);
}`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["i", "values"] },
              { line: 5, visit: 2, variables: ["i", "values"] },
              { line: 5, visit: 3, variables: ["i", "values"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-space-complexity-2-many-dives",
      prompt: { id: "Hitung frame dive saja.", en: "Count only the frames of dive." },
      code: `void dive(int n) {
    if (n > 0) {
        dive(n - 1);
    }
}

void work(int n) {
    for (int i = 1; i <= n; i++) {
        dive(i);
    }
}

void main() {}`,
      choices: [
        { prompt: { id: "Frame dive yang dibuat seluruhnya oleh work(6)", en: "Frames of dive created in total by work(6)" }, options: numbers("7", "21", "27") },
        { prompt: { id: "Pertumbuhan memori frame puncak work(n)", en: "Growth of the peak frame memory of work(n)" }, options: [growth[1], growth[2], growth[0]] },
      ],
      explanation: {
        id: "dive(i) membuat i + 1 frame, jadi totalnya 2 + 3 + 4 + 5 + 6 + 7 = 27. Tetapi semua frame satu dive hilang sebelum dive berikutnya dimulai. Puncaknya hanya n + 1 frame dive, jadi linear.",
        en: "dive(i) creates i + 1 frames, so 2 + 3 + 4 + 5 + 6 + 7 = 27 in total. But all frames of one dive are gone before the next dive starts. The peak is only n + 1 frames of dive, so it is linear.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-space-complexity-2-table-worth",
      prompt: {
        id: "direct menghitung jumlah 1 sampai k setiap kali ditanya. makeTable membuat tabel sekali, lalu jawaban tinggal dibaca. Semua k antara 1 dan 5000.",
        en: "direct computes the sum of 1 to k every time it is asked. makeTable builds a table once, and after that answers are only read. Every k is between 1 and 5000.",
      },
      code: `int direct(int k) {
    int total = 0;
    for (int i = 1; i <= k; i++) {
        total += i;
    }
    return total;
}

int[] makeTable() {
    int[] totals = new int[5001];
    for (int i = 1; i <= 5000; i++) {
        totals[i] = totals[i - 1] + i;
    }
    return totals;
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Hanya satu pertanyaan, k = 15. Cara mana yang lebih hemat pekerjaan?", en: "Only one question, k = 15. Which way does less work?" },
          options: [
            { id: "makeTable", en: "makeTable" },
            { id: "Sama saja", en: "They are equal" },
            { id: "direct", en: "direct" },
          ],
        },
        {
          prompt: { id: "200 pertanyaan dengan k = 4000. Cara mana yang lebih hemat pekerjaan?", en: "200 questions with k = 4000. Which way does less work?" },
          options: [
            { id: "direct", en: "direct" },
            { id: "makeTable", en: "makeTable" },
            { id: "Sama saja", en: "They are equal" },
          ],
        },
      ],
      explanation: {
        id: "Untuk satu pertanyaan kecil, direct hanya menjumlahkan 15 kali, sedangkan tabel mengerjakan 5000 penjumlahan. Untuk 200 pertanyaan, direct mengerjakan 200 x 4000 = 800000 penjumlahan, tabel tetap 5000. Tabel layak jika hasilnya dipakai berkali-kali.",
        en: "For one small question, direct adds only 15 times, while the table does 5000 additions. For 200 questions, direct does 200 x 4000 = 800000 additions, the table still 5000. A table pays off when its results are used many times.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "java-space-complexity-2-count-frames",
      prompt: {
        id: "dive(n, step) memanggil dive(n - step, step) selama n lebih besar dari 0. Tulis frames(n, step) yang mengembalikan banyaknya frame dive saat paling dalam, untuk n antara 0 dan 1000 dan step antara 1 dan 1000. Panggilan pertama ikut dihitung.",
        en: "dive(n, step) calls dive(n - step, step) while n is greater than 0. Write frames(n, step), which returns the number of dive frames at the deepest point, for n between 0 and 1000 and step between 1 and 1000. The first call counts too.",
      },
      starter: `int frames(int n, int step) {
    return 0;
}`,
      solution: `int frames(int n, int step) {
    int count = 1;
    while (n > 0) {
        n -= step;
        count++;
    }
    return count;
}`,
      explanation: {
        id: "Panggilan pertama sudah satu frame, lalu setiap pengurangan step menambah satu. Loop ini menghitung kedalaman tanpa membuat frame sebanyak itu. Untuk n = 11 dan step = 5 nilainya 11, 6, 1, -4, jadi 4 frame.",
        en: "The first call is already one frame, and every subtraction of step adds one. This loop counts the depth without creating that many frames. For n = 11 and step = 5 the values are 11, 6, 1, -4, so 4 frames.",
      },
      task: {
        type: "code",
        tests: [
          { call: "frames(10, 5)", expected: "3" },
          { call: "frames(11, 5)", expected: "4" },
          { call: "frames(0, 4)", expected: "1", hidden: true },
          { call: "frames(2, 9)", expected: "2", hidden: true },
          { call: "frames(1000, 100)", expected: "11", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-space-complexity-2-fix-factorials",
      prompt: {
        id: "factorials(n) harus mengembalikan array sepanjang n + 1. Elemen ke-0 adalah 1, dan elemen ke-i adalah 1 x 2 x ... x i. n antara 0 dan 12. Kode ini salah. Perbaiki.",
        en: "factorials(n) must return an array of length n + 1. Element 0 is 1, and element i is 1 x 2 x ... x i. n is between 0 and 12. This code is wrong. Fix it.",
      },
      starter: `int[] factorials(int n) {
    int[] table = new int[n + 1];
    for (int i = 1; i <= n; i++) {
        table[i] = table[i - 1] * i;
    }
    return table;
}`,
      solution: `int[] factorials(int n) {
    int[] table = new int[n + 1];
    table[0] = 1;
    for (int i = 1; i <= n; i++) {
        table[i] = table[i - 1] * i;
    }
    return table;
}`,
      explanation: {
        id: "Array int baru berisi 0, jadi table[0] tetap 0 kalau tidak diisi. Setiap elemen dibuat dari elemen sebelumnya, dan nol dikali apa pun tetap nol. Isi table[0] dengan 1.",
        en: "A new int array holds zeros, so table[0] stays 0 unless it is set. Every element is built from the one before, and zero times anything stays zero. Set table[0] to 1.",
      },
      task: {
        type: "code",
        tests: [
          { call: "factorials(3)", expected: "new int[]{1, 1, 2, 6}" },
          { call: "factorials(4)", expected: "new int[]{1, 1, 2, 6, 24}" },
          { call: "factorials(0)", expected: "new int[]{1}", hidden: true },
          { call: "factorials(1)", expected: "new int[]{1, 1}", hidden: true },
          { call: "factorials(11)[11]", expected: "39916800", hidden: true },
        ],
      },
    },
  ],
};

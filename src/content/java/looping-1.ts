import type { LevelContent } from "../types";

const base = { version: 1, level: "looping-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const looping1: LevelContent = {
  lesson: {
    level: "looping-1",
    sections: [
      {
        title: { id: "Apa itu loop", en: "What a loop is" },
        body: {
          id: "Bayangkan kamu naik tangga sambil menghitung anak tangga. Kamu mulai dari bawah, melangkah, lalu memeriksa apakah sudah sampai. Kamu mengulang langkah yang sama sampai tiba di atas.\n\nLoop bekerja seperti itu. Kamu menulis satu blok kode, lalu program menjalankannya berkali-kali. Tanpa loop, kamu harus menyalin baris yang sama terus-menerus.\n\nSetiap putaran disebut satu iterasi. Loop `for` cocok saat kamu tahu dari mana mulai, kapan berhenti, dan seberapa jauh melangkah. Program di bawah mencetak `Step 1` sampai `Step 4`, lalu `Arrived`.",
          en: "Imagine you climb stairs and count the steps. You start at the bottom, take a step, and check whether you have arrived. You repeat the same move until you reach the top.\n\nA loop works like that. You write one block of code, and the program runs it many times. Without a loop, you would copy the same line again and again.\n\nEach turn is called an iteration. A `for` loop fits when you know where to start, when to stop and how big each step is. The program below prints `Step 1` to `Step 4` and then `Arrived`.",
        },
        code: `void main() {
    for (int step = 1; step <= 4; step++) {
        IO.println("Step " + step);
    }
    IO.println("Arrived");
}`,
      },
      {
        title: { id: "Empat bagian dan urutannya", en: "Four parts and their order" },
        body: {
          id: "Kepala `for` punya tiga bagian yang dipisah titik koma: inisialisasi, kondisi, dan update. Bagian keempat adalah isi loop di dalam kurung kurawal.\n\nUrutannya begini. Inisialisasi berjalan sekali. Kondisi diperiksa. Jika benar, isi berjalan, lalu update. Setelah itu kondisi diperiksa lagi. Jika salah, loop selesai dan program lanjut ke baris sesudahnya.\n\nPerhatikan bahwa update berjalan setelah isi, bukan sebelumnya. Karena itu putaran pertama memakai nilai awal. Kondisi juga diperiksa sebelum putaran pertama, jadi loop bisa berjalan nol kali.",
          en: "The head of a `for` loop has three parts split by semicolons: initialization, condition and update. The fourth part is the body inside the braces.\n\nThe order is this. The initialization runs once. The condition is checked. If it is true, the body runs, then the update. After that the condition is checked again. If it is false, the loop ends and the program moves on.\n\nNote that the update runs after the body, not before it. So the first turn uses the starting value. The condition is also checked before the first turn, so a loop can run zero times.",
        },
      },
      {
        title: { id: "Trace satu program", en: "Tracing one program" },
        body: {
          id: "`total` di baris 2 disebut accumulator: variabel yang mengumpulkan hasil dari putaran ke putaran. Ia dibuat sebelum loop supaya tidak diulang dari 0.\n\nBaris 3 membuat `i` bernilai 1. Karena 1 < 12 benar, baris 4 menambah 1, lalu `i` menjadi 5. Putaran berikutnya `total` menjadi 6. Saat `i` bernilai 9, `total` menjadi 15.\n\nUpdate lalu membuat `i` menjadi 13. Kondisi 13 < 12 salah, jadi loop selesai. Baris 6 berada di luar loop, sehingga mencetak `15` hanya sekali.",
          en: "`total` on line 2 is called an accumulator: a variable that collects a result from turn to turn. It is created before the loop, so it does not restart at 0.\n\nLine 3 sets `i` to 1. Because 1 < 12 is true, line 4 adds 1, and then `i` becomes 5. On the next turn `total` becomes 6. When `i` is 9, `total` becomes 15.\n\nThe update then makes `i` 13. The condition 13 < 12 is false, so the loop ends. Line 6 is outside the loop, so it prints `15` only once.",
        },
        code: `void main() {
    int total = 0;
    for (int i = 1; i < 12; i += 4) {
        total += i;
    }
    IO.println(total);
}`,
      },
      {
        title: { id: "Di mana variabel loop hidup", en: "Where the loop variable lives" },
        body: {
          id: "Variabel yang dibuat di kepala loop, seperti `for (int i = 0; ...)`, hanya ada di dalam loop itu. Memakainya setelah loop membuat program gagal di-compile dengan pesan `cannot find symbol`.\n\nJika kamu perlu nilainya setelah loop, buat variabelnya sebelum loop. Di program ini baris 2 membuat `i`, dan kepala loop hanya mengisinya dengan 3.\n\nIsi loop berjalan untuk 3, 6, dan 9. Update terakhir membuat `i` menjadi 12, lalu 12 <= 10 salah. Jadi baris 6 mencetak `After 12`. Nilai akhirnya adalah nilai pertama yang gagal di kondisi, bukan nilai terakhir yang dipakai di isi loop.",
          en: "A variable created in the head of the loop, as in `for (int i = 0; ...)`, exists only inside that loop. If you use it after the loop, the program does not compile and you get the message `cannot find symbol`.\n\nIf you need the value after the loop, create the variable before it. In this program line 2 creates `i`, and the head of the loop only sets it to 3.\n\nThe body runs for 3, 6 and 9. The last update makes `i` 12, and then 12 <= 10 is false. So line 6 prints `After 12`. The final value is the first one that fails the condition, not the last one used in the body.",
        },
        code: `void main() {
    int i;
    for (i = 3; i <= 10; i += 3) {
        IO.println("Turn " + i);
    }
    IO.println("After " + i);
}`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Pertama, tertukar antara `<` dan `<=`. Dengan `i < 3` yang dimulai dari 0, isi berjalan untuk 0, 1, 2. Dengan `i <= 3`, angka 3 ikut, jadi ada empat putaran.\n\nKedua, menulis titik koma tepat setelah kepala loop, seperti `for (...);`. Titik koma itu menjadi isi loop yang kosong. Blok di bawahnya bukan lagi isi loop.\n\nKetiga, tertukar antara `total += i` dan `turns++`. Yang pertama menambahkan nilai `i`. Yang kedua hanya menambah 1, jadi ia menghitung banyaknya putaran. Program di bawah mencetak `21 3`.",
          en: "First, mixing up `<` and `<=`. With `i < 3` starting at 0, the body runs for 0, 1, 2. With `i <= 3`, the number 3 is included, so there are four turns.\n\nSecond, writing a semicolon right after the head of the loop, as in `for (...);`. That semicolon becomes an empty body. The block below it is no longer the body of the loop.\n\nThird, mixing up `total += i` and `turns++`. The first adds the value of `i`. The second only adds 1, so it counts the turns. The program below prints `21 3`.",
        },
        code: `void main() {
    int total = 0;
    int turns = 0;
    for (int i = 6; i <= 8; i++) {
        total += i;
        turns++;
    }
    IO.println(total + " " + turns);
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca loop, jawab empat pertanyaan ini. Berapa nilai awalnya? Kapan kondisinya salah? Apa yang berubah di update? Baris mana yang ada di dalam kurung kurawal?\n\nLalu buat tabel kecil: satu baris per iterasi, satu kolom per variabel. Periksa kondisi sebelum mengisi baris baru. Baris setelah loop baru dijalankan sekali, setelah semua putaran selesai.",
          en: "When you read a loop, answer these four questions. What is the starting value? When does the condition become false? What changes in the update? Which lines are inside the braces?\n\nThen make a small table: one row per iteration, one column per variable. Check the condition before you fill in a new row. A line after the loop runs once, after all turns are done.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-looping-1-step-four",
      prompt: predict,
      explanation: {
        id: "i bernilai 3, 7, 11, lalu 15. Kondisi i <= 15 masih benar saat i sama dengan 15, jadi 15 ikut dicetak. Baris Count berada di luar loop, jadi hanya muncul sekali dengan nilai 4.",
        en: "i is 3, 7, 11 and then 15. The condition i <= 15 is still true when i equals 15, so 15 is printed too. The Count line is outside the loop, so it appears once with the value 4.",
      },
      task: {
        type: "output",
        code: `void main() {
    int count = 0;
    for (int i = 3; i <= 15; i += 4) {
        IO.println(i);
        count++;
    }
    IO.println("Count " + count);
}`,
      },
    },
    {
      ...base,
      id: "java-looping-1-add-or-count",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `void main() {
    int a = 0;
    int b = 0;
    for (int i = 2; i < 6; i++) {
        a += i;
        b++;
    }
    IO.println(a + " " + b);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "20 5", en: "20 5" },
            { id: "14 14", en: "14 14" },
            { id: "14 4", en: "14 4" },
            { id: "4 4", en: "4 4" },
          ],
        },
      ],
      explanation: {
        id: "Loop berjalan untuk i = 2, 3, 4, 5 karena 6 < 6 salah. a += i menambahkan nilai i sehingga hasilnya 14, sedangkan b++ hanya menghitung putaran sehingga hasilnya 4. Jawaban 20 5 muncul kalau < dibaca sebagai <=.",
        en: "The loop runs for i = 2, 3, 4, 5 because 6 < 6 is false. a += i adds the value of i and ends at 14, while b++ only counts the turns and ends at 4. You get 20 5 if you read < as <=.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-looping-1-subtract",
      prompt: fill,
      explanation: {
        id: "Putaran pertama memakai i = 0, jadi total tetap 30. Setelah itu total berkurang 1, 2, 3, lalu 4 sampai menjadi 20. Kesalahan yang sering terjadi adalah memulai hitungan dari i = 1.",
        en: "The first turn uses i = 0, so total stays at 30. Then total drops by 1, 2, 3 and 4 until it is 20. A common mistake is to start counting at i = 1.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int total = 30;
    for (int i = 0; i < 5; i++) {
        total -= i;
    }
    IO.println(total);
}`,
        checkpoints: [
          { line: 4, visit: 1, variables: ["i", "total"] },
          { line: 4, visit: 4, variables: ["i", "total"] },
          { line: 6, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-1-sum-fives",
      prompt: {
        id: "Lengkapi sumFives(n) agar mengembalikan jumlah semua kelipatan 5 dari 5 sampai n, termasuk n jika n kelipatan 5. n adalah bilangan bulat dari 0 sampai 1000. Jika tidak ada kelipatan seperti itu, kembalikan 0.",
        en: "Complete sumFives(n) so it returns the sum of all multiples of 5 from 5 up to n, including n when n is a multiple of 5. n is a whole number from 0 to 1000. Return 0 when there is no such multiple.",
      },
      starter: `int sumFives(int n) {
    return 0;
}`,
      solution: `int sumFives(int n) {
    int total = 0;
    for (int i = 5; i <= n; i += 5) {
        total += i;
    }
    return total;
}`,
      explanation: {
        id: "Mulai dari 5 dan naik 5 setiap putaran, lalu tambahkan i ke total. Pakai <= supaya n ikut dihitung, dan taruh return di luar loop.",
        en: "Start at 5, step by 5 and add i to total. Use <= so that n is included, and keep the return outside the loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumFives(12)", expected: "15" },
          { call: "sumFives(4)", expected: "0" },
          { call: "sumFives(15)", expected: "30", hidden: true },
          { call: "sumFives(5)", expected: "5", hidden: true },
          { call: "sumFives(0)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-1-after-loop",
      prompt: predict,
      explanation: {
        id: "Isi loop berjalan untuk i = 2, 8, dan 14. Update berikutnya membuat i menjadi 20, lalu 20 < 15 salah. Karena i dibuat sebelum loop, baris terakhir boleh memakainya dan mencetak 20, bukan 14 atau 15.",
        en: "The body runs for i = 2, 8 and 14. The next update makes i 20, and then 20 < 15 is false. i is created before the loop, so the last line may use it and prints 20, not 14 or 15.",
      },
      task: {
        type: "output",
        code: `void main() {
    int i;
    for (i = 2; i < 15; i += 6) {
        IO.println("Step " + i);
    }
    IO.println("Last " + i);
}`,
      },
    },
    {
      ...base,
      id: "java-looping-1-two-accumulators",
      prompt: fill,
      explanation: {
        id: "i bergerak 12, 8, 4, lalu menjadi 0 dan loop berhenti karena 0 > 2 salah. a dikali 2 tiap putaran, sedangkan b menjumlahkan nilai i: 12, 20, 24. Jangan tertukar antara menambah i dan menambah 1.",
        en: "i goes 12, 8, 4, then becomes 0 and the loop stops because 0 > 2 is false. a doubles on each turn, while b adds up the values of i: 12, 20, 24. Do not mix up adding i with adding 1.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int a = 1;
    int b = 0;
    for (int i = 12; i > 2; i -= 4) {
        a *= 2;
        b += i;
    }
    IO.println(a + " " + b);
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["i", "a", "b"] },
          { line: 6, visit: 3, variables: ["i", "a", "b"] },
          { line: 8, visit: 1, variables: ["a", "b"] },
        ],
      },
    },
  ],
};

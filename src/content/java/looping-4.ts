import type { LevelContent } from "../types";

const base = { version: 1, level: "looping-4" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const looping4: LevelContent = {
  lesson: {
    level: "looping-4",
    sections: [
      {
        title: { id: "Loop di dalam loop", en: "A loop inside a loop" },
        body: {
          id: "Bayangkan jam. Jarum menit berputar penuh dulu, baru jarum jam maju satu angka. Setelah itu jarum menit mulai lagi dari nol.\n\nNested loop bekerja sama. Loop luar mengatur putaran besar. Untuk setiap putaran luar, loop dalam berjalan dari awal sampai selesai. Cara ini cocok untuk data berbentuk baris dan kolom, atau untuk memeriksa pasangan.\n\nDi program ini ada 2 putaran luar dan 4 putaran dalam, jadi baris 4 berjalan 2 x 4 = 8 kali.",
          en: "Think of a clock. The minute hand goes all the way round, and only then does the hour hand move one number. After that the minute hand starts again from zero.\n\nNested loops work the same way. The outer loop drives the big turns. For each outer turn, the inner loop runs from start to finish. This suits data with rows and columns, or checking pairs.\n\nThis program has 2 outer turns and 4 inner turns, so line 4 runs 2 x 4 = 8 times.",
        },
        code: `void main() {
    for (int hour = 1; hour <= 2; hour++) {
        for (int part = 1; part <= 4; part++) {
            IO.println(hour + " " + part);
        }
    }
}`,
      },
      {
        title: { id: "Urutan langkahnya", en: "The order of steps" },
        body: {
          id: "Pertama, loop luar membuat variabelnya dan memeriksa kondisi. Lalu program masuk ke loop dalam, yang membuat variabelnya sendiri.\n\nLoop dalam berulang sampai kondisinya salah. Selama itu variabel luar tidak berubah. Setelah loop dalam selesai, baris di bawahnya berjalan, lalu update loop luar.\n\nPada putaran luar berikutnya, inisialisasi loop dalam dijalankan lagi. Jadi penghitung dalam selalu kembali ke nilai awal.",
          en: "First, the outer loop creates its variable and checks its condition. Then the program enters the inner loop, which creates its own variable.\n\nThe inner loop repeats until its condition is false. During that time the outer variable does not change. After the inner loop ends, the lines below it run, and then the outer update.\n\nOn the next outer turn, the initialization of the inner loop runs again. So the inner counter always goes back to its starting value.",
        },
      },
      {
        title: { id: "Trace per baris", en: "Trace row by row" },
        body: {
          id: "Batas loop dalam boleh bergantung pada variabel luar. Di baris 4, `j` berjalan selama `j <= row`, jadi tiap baris punya panjang berbeda.\n\nBaris 3 membuat `line` kosong di setiap putaran luar. Saat `row` 1, baris 5 berjalan sekali dan baris 7 mencetak `#`. Saat `row` 2, hasilnya `##`. Begitu seterusnya sampai `row` 4, yang mencetak `####`.\n\nTrace paling mudah dilakukan per baris: tulis nilai variabel luar, daftar semua nilai variabel dalam, lalu catat hasilnya. Setelah itu baru pindah ke baris berikutnya.",
          en: "The limit of the inner loop may depend on the outer variable. On line 4, `j` runs while `j <= row`, so every row has a different length.\n\nLine 3 makes `line` empty on every outer turn. When `row` is 1, line 5 runs once and line 7 prints `#`. When `row` is 2, the result is `##`. This goes on until `row` is 4, which prints `####`.\n\nThe easiest way to trace is row by row: write the outer value, list every inner value, then note the result. Only then move to the next row.",
        },
        code: `void main() {
    for (int row = 1; row <= 4; row++) {
        String line = "";
        for (int j = 1; j <= row; j++) {
            line += "#";
        }
        IO.println(line);
    }
}`,
      },
      {
        title: { id: "Di mana accumulator dibuat", en: "Where the accumulator is created" },
        body: {
          id: "Letak deklarasi menentukan kapan sebuah variabel diulang dari awal. `grand` dibuat di luar kedua loop, jadi ia terus bertambah. `rowSum` dibuat di dalam loop luar, jadi ada `rowSum` baru yang bernilai 0 di setiap putaran luar.\n\nPutaran luar pertama menjumlahkan 2, 3, dan 4, jadi `rowSum` 9 dan `grand` 9. Putaran luar kedua menjumlahkan 3, 4, dan 5, jadi `rowSum` 12 dan `grand` 21.\n\nVariabel hanya ada di dalam blok kurung kurawal tempat ia dibuat. Jadi `rowSum` tidak bisa dipakai setelah loop luar selesai, sedangkan `grand` bisa.",
          en: "Where you declare a variable decides when it restarts. `grand` is created outside both loops, so it keeps growing. `rowSum` is created inside the outer loop, so every outer turn gets a new `rowSum` that starts at 0.\n\nThe first outer turn adds 2, 3 and 4, so `rowSum` is 9 and `grand` is 9. The second outer turn adds 3, 4 and 5, so `rowSum` is 12 and `grand` is 21.\n\nA variable exists only inside the block of braces where it is created. So you cannot use `rowSum` after the outer loop ends, but you can use `grand`.",
        },
        code: `void main() {
    int grand = 0;
    for (int i = 1; i <= 2; i++) {
        int rowSum = 0;
        for (int j = 1; j <= 3; j++) {
            rowSum += i + j;
        }
        grand += rowSum;
        IO.println(rowSum + " " + grand);
    }
}`,
      },
      {
        title: { id: "Break, continue, dan label", en: "Break, continue and labels" },
        body: {
          id: "Di dalam loop dalam, `break` biasa hanya menghentikan loop dalam. Loop luar tetap berjalan. `continue` biasa juga hanya berlaku untuk loop dalam.\n\nUntuk keluar dari kedua loop sekaligus, beri nama pada loop luar. Nama itu disebut label dan ditulis dengan titik dua di depan loop. `break search;` menghentikan loop yang berlabel `search`. `continue search;` langsung menuju update loop luar.\n\nDi program ini, `a * b` pertama kali bernilai 4 saat `a` 2 dan `b` 2. Sebelum itu tercetak `1 x 1`, `1 x 2`, `1 x 3`, dan `2 x 1`. Lalu baris 6 keluar dari kedua loop, dan baris 11 mencetak `Done`. Dengan `break` biasa, loop luar akan lanjut ke `a` 3.",
          en: "Inside the inner loop, a plain `break` only stops the inner loop. The outer loop keeps going. A plain `continue` also applies only to the inner loop.\n\nTo leave both loops at once, give the outer loop a name. That name is called a label and is written with a colon in front of the loop. `break search;` stops the loop labeled `search`. `continue search;` goes straight to the update of the outer loop.\n\nIn this program, `a * b` is 4 for the first time when `a` is 2 and `b` is 2. Before that, `1 x 1`, `1 x 2`, `1 x 3` and `2 x 1` are printed. Then line 6 leaves both loops, and line 11 prints `Done`. With a plain `break`, the outer loop would go on with `a` as 3.",
        },
        code: `void main() {
    search:
    for (int a = 1; a <= 3; a++) {
        for (int b = 1; b <= 3; b++) {
            if (a * b == 4) {
                break search;
            }
            IO.println(a + " x " + b);
        }
    }
    IO.println("Done");
}`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan yang sering terjadi: mengira kedua variabel naik bersamaan, lupa bahwa penghitung dalam diulang, dan menganggap loop dalam selalu sama panjang padahal batasnya memakai variabel luar.\n\nKesalahan lain adalah menulis `i++` di loop dalam padahal maksudnya `j++`. Maka `j` tidak berubah, sehingga loop dalam bisa tidak pernah selesai. Membuat `int i` lagi di loop dalam ditolak oleh compiler, karena nama itu sudah dipakai.\n\nRingkasnya: selesaikan loop dalam dulu, ulang penghitungnya di setiap putaran luar, dan periksa di mana setiap variabel dibuat. Untuk menghitung total putaran, jumlahkan putaran dalam dari setiap baris.",
          en: "Common mistakes: thinking both variables go up together, forgetting that the inner counter restarts, and assuming the inner loop always has the same length when its limit uses the outer variable.\n\nAnother mistake is writing `i++` in the inner loop when you mean `j++`. Then `j` does not change, so the inner loop may never end. The compiler refuses a second `int i` in the inner loop, because that name is already in use.\n\nIn short: finish the inner loop first, restart its counter on every outer turn, and check where each variable is created. To count all turns, add up the inner turns of every row.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-looping-4-order",
      prompt: predict,
      explanation: {
        id: "Untuk setiap i, loop dalam berjalan penuh dengan j = 0 lalu 1. Setelah itu baru baris End dijalankan dan i turun. Loop luar memakai i = 3 dan 2, lalu berhenti karena 1 > 1 salah. j mulai lagi dari 0 pada putaran luar berikutnya.",
        en: "For each i, the inner loop runs completely with j = 0 and then 1. Only then does the End line run and i go down. The outer loop uses i = 3 and 2 and then stops because 1 > 1 is false. j starts at 0 again on the next outer turn.",
      },
      task: {
        type: "output",
        code: `void main() {
    for (int i = 3; i > 1; i--) {
        for (int j = 0; j < 2; j++) {
            IO.println(i + " " + j);
        }
        IO.println("End " + i);
    }
}`,
      },
    },
    {
      ...base,
      id: "java-looping-4-triangle-count",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `void main() {
    int count = 0;
    for (int i = 0; i < 6; i++) {
        for (int j = 0; j < i; j++) {
            count++;
        }
    }
    IO.println(count);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "36", en: "36" },
            { id: "21", en: "21" },
            { id: "15", en: "15" },
            { id: "6", en: "6" },
          ],
        },
      ],
      explanation: {
        id: "Batas loop dalam adalah i, jadi panjangnya berubah: 0, 1, 2, 3, 4, lalu 5 putaran. Jumlahnya 15. Jawaban 36 muncul kalau loop dalam dianggap selalu berjalan 6 kali, dan 21 muncul kalau j < i dibaca sebagai j <= i.",
        en: "The limit of the inner loop is i, so its length changes: 0, 1, 2, 3, 4 and then 5 turns. The sum is 15. You get 36 if you assume the inner loop always runs 6 times, and 21 if you read j < i as j <= i.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-looping-4-nested-sum",
      prompt: fill,
      explanation: {
        id: "total dibuat di luar kedua loop, jadi tidak pernah diulang dari 0. Untuk i = 1 yang ditambahkan adalah 2, untuk i = 2 adalah 3 dan 4, untuk i = 3 adalah 4, 5, dan 6. Yang kembali ke 1 hanya j.",
        en: "total is created outside both loops, so it never restarts at 0. For i = 1 the value added is 2, for i = 2 the values are 3 and 4, and for i = 3 they are 4, 5 and 6. Only j goes back to 1.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int total = 0;
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= i; j++) {
            total += i + j;
        }
    }
    IO.println(total);
}`,
        checkpoints: [
          { line: 5, visit: 2, variables: ["i", "j", "total"] },
          { line: 5, visit: 4, variables: ["i", "j", "total"] },
          { line: 5, visit: 6, variables: ["i", "j", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-4-continue-outer",
      prompt: predict,
      explanation: {
        id: "continue outer meninggalkan loop dalam dan langsung menuju a++, jadi baris Full ikut dilewati. Untuk a = 1 hal ini terjadi saat b = 2, dan untuk a = 2 saat b = 3. Hanya untuk a = 3 loop dalam selesai dengan normal, sehingga Full 3 dicetak. Dengan continue biasa, baris Full dicetak untuk setiap a.",
        en: "continue outer leaves the inner loop and goes straight to a++, so the Full line is skipped too. For a = 1 this happens when b is 2, and for a = 2 when b is 3. Only for a = 3 does the inner loop end normally, so Full 3 is printed. With a plain continue, the Full line would be printed for every a.",
      },
      task: {
        type: "output",
        code: `void main() {
    outer:
    for (int a = 1; a <= 3; a++) {
        for (int b = 1; b <= 3; b++) {
            if (b > a) {
                continue outer;
            }
            IO.println(a + " " + b);
        }
        IO.println("Full " + a);
    }
}`,
      },
    },
    {
      ...base,
      id: "java-looping-4-pairs-by-three",
      prompt: {
        id: "Lengkapi pairsByThree(n) agar mengembalikan banyaknya pasangan bilangan bulat (a, b) dengan 1 ≤ a < b ≤ n dan a + b habis dibagi 3. n adalah bilangan bulat dari 0 sampai 100. Setiap pasangan dihitung sekali. Jika tidak ada pasangan, kembalikan 0.",
        en: "Complete pairsByThree(n) so it returns the number of whole number pairs (a, b) with 1 ≤ a < b ≤ n where a + b is divisible by 3. n is a whole number from 0 to 100. Count each pair once. Return 0 when there is no such pair.",
      },
      starter: `int pairsByThree(int n) {
    return 0;
}`,
      solution: `int pairsByThree(int n) {
    int count = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = a + 1; b <= n; b++) {
            if ((a + b) % 3 == 0) {
                count++;
            }
        }
    }
    return count;
}`,
      explanation: {
        id: "Mulai b dari a + 1 supaya angka tidak berpasangan dengan dirinya sendiri dan pasangan tidak dihitung dua kali. count harus dibuat di luar kedua loop.",
        en: "Start b at a + 1, so a number is not paired with itself and no pair is counted twice. count must be created outside both loops.",
      },
      task: {
        type: "code",
        tests: [
          { call: "pairsByThree(4)", expected: "2" },
          { call: "pairsByThree(5)", expected: "4" },
          { call: "pairsByThree(0)", expected: "0", hidden: true },
          { call: "pairsByThree(1)", expected: "0", hidden: true },
          { call: "pairsByThree(2)", expected: "1", hidden: true },
          { call: "pairsByThree(6)", expected: "5", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-4-row-reset",
      prompt: fill,
      explanation: {
        id: "row dibuat lagi dengan nilai 0 di setiap putaran luar, sedangkan total terus bertambah. Untuk i = 0, j bernilai 0, 3, dan 6. Untuk i = 1, j bernilai 1 dan 4, karena 7 < 7 salah. Untuk i = 2, j bernilai 2 dan 5.",
        en: "row is created again with the value 0 on every outer turn, while total keeps growing. For i = 0, j is 0, 3 and 6. For i = 1, j is 1 and 4, because 7 < 7 is false. For i = 2, j is 2 and 5.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int total = 0;
    for (int i = 0; i < 3; i++) {
        int row = 0;
        for (int j = i; j < 7; j += 3) {
            row += j;
        }
        total += row;
    }
    IO.println(total);
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["i", "row", "total"] },
          { line: 8, visit: 2, variables: ["i", "row", "total"] },
          { line: 8, visit: 3, variables: ["i", "row", "total"] },
        ],
      },
    },
  ],
};

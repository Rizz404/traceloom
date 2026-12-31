import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-looping-4-inner-break",
      prompt: predict,
      ...varying(
        [2, 4, 6],
        (int) => [int(2, 3), int(2, 4), int(5, 8)],
        ([rows, stop, cols]) => ({
          explanation: {
            id: `break tanpa label hanya menghentikan loop dalam saat j bernilai ${stop}. Baris Next dan loop luar tetap berjalan, jadi i tetap sampai ${rows}. Pada setiap baris, j mulai lagi dari 1.`,
            en: `A break without a label only stops the inner loop when j is ${stop}. The Next line and the outer loop still run, so i still reaches ${rows}. On every row, j starts at 1 again.`,
          },
          task: {
            type: "output",
            code: `void main() {
    for (int i = 1; i <= ${rows}; i++) {
        for (int j = 1; j <= ${cols}; j++) {
            if (j == ${stop}) {
                break;
            }
            IO.println(i + " " + j);
        }
        IO.println("Next " + i);
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-looping-4-descending-rows",
      prompt: predict,
      ...varying(
        [3, 5],
        (int) => [int(3, 5), int(2, 9)],
        ([rows, factor]) => ({
          explanation: {
            id: `Loop dalam menghitung turun dari i ke 1, jadi angka terbesar ditulis lebih dulu. Setiap angka adalah j dikali ${factor}. line dibuat baru di setiap baris.`,
            en: `The inner loop counts down from i to 1, so the largest number is written first. Each number is j times ${factor}. line is new on every row.`,
          },
          task: {
            type: "output",
            code: `void main() {
    for (int i = 1; i <= ${rows}; i++) {
        String line = "";
        for (int j = i; j >= 1; j--) {
            line += j * ${factor} + ";";
        }
        IO.println(line);
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-looping-4-empty-inner",
      prompt: predict,
      ...varying(
        [8, 3],
        (int) => [int(1, 15), int(2, 3)],
        ([start, size]) => {
          const last = start + size - 1;
          return {
            explanation: {
              id: `b selalu mulai dari a + 1. Saat a bernilai ${last}, b mulai dari ${last + 1}, sehingga loop dalam berjalan nol kali. Baris Done tetap dijalankan untuk a tersebut.`,
              en: `b always starts at a + 1. When a is ${last}, b starts at ${last + 1}, so the inner loop runs zero times. The Done line still runs for that a.`,
            },
            task: {
              type: "output",
              code: `void main() {
    for (int a = ${start}; a <= ${last}; a++) {
        for (int b = a + 1; b <= ${last}; b++) {
            IO.println(a + " " + b);
        }
        IO.println("Done " + a);
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-looping-4-inner-continue",
      prompt: fill,
      ...varying(
        [3, 9],
        (int) => [int(3, 4), int(0, 20)],
        ([size, start]) => ({
          explanation: {
            id: `continue tanpa label hanya melewati satu putaran dalam, yaitu saat i sama dengan j. Loop dalam lalu lanjut ke j berikutnya. Kunjungan ke-${size} sudah berada di i = 2 dengan j = 1, karena j = 1 hanya dilewati saat i = 1.`,
            en: `A continue without a label only skips one inner turn, the one where i equals j. The inner loop then goes on with the next j. Visit ${size} is already at i = 2 with j = 1, because j = 1 is only skipped when i is 1.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int total = ${start};
    for (int i = 1; i <= ${size}; i++) {
        for (int j = 1; j <= ${size}; j++) {
            if (i == j) {
                continue;
            }
            total += j;
        }
    }
    IO.println(total);
}`,
            checkpoints: [1, size - 1, size].map((visit) => ({ line: 8, visit, variables: ["i", "j", "total"] })),
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-looping-4-best-difference",
      prompt: fill,
      ...varying(
        [7, 1, 6, 9],
        (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
        (xs) => {
          const best = Math.max(0, ...xs.flatMap((x, i) => xs.slice(i + 1).map((y) => y - x)));
          return {
            explanation: {
              id: `Pasangan index diperiksa berurutan: (0,1), (0,2), (0,3), lalu (1,2), (1,3), (2,3). Jadi pada kunjungan ke-4, i sudah 1. best tidak diulang untuk tiap i, dan nilai akhirnya ${best}.`,
              en: `The index pairs are checked in order: (0,1), (0,2), (0,3), then (1,2), (1,3), (2,3). So on the 4th visit, i is already 1. best is not restarted for each i, and it ends at ${best}.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] xs = {${xs.join(", ")}};
    int best = 0;
    int seen = 0;
    for (int i = 0; i < xs.length; i++) {
        for (int j = i + 1; j < xs.length; j++) {
            if (xs[j] - xs[i] > best) {
                best = xs[j] - xs[i];
            }
            seen++;
        }
    }
    IO.println(best + " " + seen);
}`,
              checkpoints: [2, 4, 6].map((visit) => ({ line: 10, visit, variables: ["i", "j", "best"] })),
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-looping-4-break-or-label",
      prompt: {
        id: "Bandingkan break biasa dengan break berlabel. Berapa nilai a dan b yang dicetak?",
        en: "Compare a plain break with a labeled break. What values of a and b are printed?",
      },
      code: `void main() {
    int a = 0;
    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 4; j++) {
            if (j == 2) {
                break;
            }
            a++;
        }
    }
    int b = 0;
    outer:
    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 4; j++) {
            if (j == 2) {
                break outer;
            }
            b++;
        }
    }
    IO.println(a + " " + b);
}`,
      choices: [
        {
          prompt: { id: "Nilai a", en: "Value of a" },
          options: [
            { id: "2", en: "2" },
            { id: "8", en: "8" },
            { id: "14", en: "14" },
          ],
        },
        {
          prompt: { id: "Nilai b", en: "Value of b" },
          options: [
            { id: "8", en: "8" },
            { id: "14", en: "14" },
            { id: "2", en: "2" },
          ],
        },
      ],
      explanation: {
        id: "Dengan break biasa, setiap putaran luar menambah a dua kali, jadi 4 x 2 = 8. break outer menghentikan kedua loop saat j pertama kali bernilai 2, jadi b hanya 2.",
        en: "With a plain break, every outer turn adds to a twice, so 4 x 2 = 8. break outer stops both loops the first time j is 2, so b is only 2.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-looping-4-counter-outside",
      prompt: { id: "Perhatikan di mana j dibuat. Apa yang dicetak?", en: "Look at where j is created. What is printed?" },
      code: `void main() {
    int count = 0;
    int j = 0;
    for (int i = 0; i < 5; i++) {
        while (j < 3) {
            count++;
            j++;
        }
    }
    IO.println(count);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "3", en: "3" },
            { id: "15", en: "15" },
            { id: "7", en: "7" },
            { id: "5", en: "5" },
          ],
        },
      ],
      explanation: {
        id: "j dibuat sekali dan tidak pernah diisi 0 lagi. Setelah putaran luar pertama j bernilai 3, sehingga loop dalam tidak berjalan lagi. count tetap 3, bukan 15.",
        en: "j is created once and never set back to 0. After the first outer turn j is 3, so the inner loop does not run again. count stays 3, not 15.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-looping-4-has-pair",
      prompt: {
        id: "Lengkapi hasPair(xs, target) agar mengembalikan true jika ada dua elemen di posisi berbeda yang jumlahnya target, dan false jika tidak ada. Satu elemen tidak boleh dipakai dua kali. Array bisa kosong. Setiap angka dan target berada antara -1000 dan 1000.",
        en: "Complete hasPair(xs, target) so it returns true if two elements at different positions add up to target, and false if not. One element may not be used twice. The array may be empty. Every number and target are between -1000 and 1000.",
      },
      starter: `boolean hasPair(int[] xs, int target) {
    return false;
}`,
      solution: `boolean hasPair(int[] xs, int target) {
    for (int i = 0; i < xs.length; i++) {
        for (int j = i + 1; j < xs.length; j++) {
            if (xs[i] + xs[j] == target) {
                return true;
            }
        }
    }
    return false;
}`,
      explanation: {
        id: "j mulai dari i + 1, sehingga sebuah elemen tidak berpasangan dengan dirinya sendiri. return true keluar dari kedua loop sekaligus. return false baru boleh dijalankan setelah semua pasangan diperiksa.",
        en: "j starts at i + 1, so an element is not paired with itself. return true leaves both loops at once. return false may only run after every pair has been checked.",
      },
      task: {
        type: "code",
        tests: [
          { call: "hasPair(new int[]{2, 7, 11}, 9)", expected: "true" },
          { call: "hasPair(new int[]{4, 1, 3}, 8)", expected: "false" },
          { call: "hasPair(new int[]{}, 0)", expected: "false", hidden: true },
          { call: "hasPair(new int[]{5, 5}, 10)", expected: "true", hidden: true },
          { call: "hasPair(new int[]{1, 8, 2, 6}, 8)", expected: "true", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-4-fix-factorials",
      prompt: {
        id: "sumFactorials(n) harus mengembalikan 1! + 2! + ... + n!, dengan i! = 1 × 2 × ... × i. n adalah bilangan bulat dari 0 sampai 8, dan hasil untuk 0 adalah 0. Cari dan perbaiki bugnya.",
        en: "sumFactorials(n) must return 1! + 2! + ... + n!, where i! = 1 × 2 × ... × i. n is a whole number from 0 to 8, and the result for 0 is 0. Find and fix the bug.",
      },
      starter: `int sumFactorials(int n) {
    int total = 0;
    int product = 1;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            product *= j;
        }
        total += product;
    }
    return total;
}`,
      solution: `int sumFactorials(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        int product = 1;
        for (int j = 1; j <= i; j++) {
            product *= j;
        }
        total += product;
    }
    return total;
}`,
      explanation: {
        id: "Setiap i! harus dihitung dari 1 lagi. Karena product dibuat di luar loop luar, hasil i sebelumnya terbawa. Pindahkan int product = 1 ke dalam loop luar.",
        en: "Every i! must be computed from 1 again. Because product is created outside the outer loop, the result of the previous i carries over. Move int product = 1 inside the outer loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumFactorials(3)", expected: "9" },
          { call: "sumFactorials(4)", expected: "33" },
          { call: "sumFactorials(0)", expected: "0", hidden: true },
          { call: "sumFactorials(1)", expected: "1", hidden: true },
          { call: "sumFactorials(6)", expected: "873", hidden: true },
        ],
      },
    },
  ],
};

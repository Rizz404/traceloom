import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-looping-1-equal-bounds",
      prompt: predict,
      ...varying(
        [12],
        (int) => [int(1, 30)],
        ([a]) => ({
          explanation: {
            id: `Loop pertama memeriksa ${a} < ${a}, yang langsung salah, jadi isinya tidak pernah berjalan. Loop kedua memeriksa ${a} <= ${a}, yang benar satu kali. Kondisi selalu diperiksa sebelum putaran pertama.`,
            en: `The first loop checks ${a} < ${a}, which is false at once, so its body never runs. The second loop checks ${a} <= ${a}, which is true one time. The condition is always checked before the first turn.`,
          },
          task: {
            type: "output",
            code: `void main() {
    IO.println("Start");
    for (int i = ${a}; i < ${a}; i++) {
        IO.println("First " + i);
    }
    for (int j = ${a}; j <= ${a}; j++) {
        IO.println("Second " + j);
    }
    IO.println("Done");
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-looping-1-loops-in-a-row",
      prompt: predict,
      ...varying(
        [3, 5],
        (int) => [int(0, 5), int(2, 9)],
        ([start, add]) => ({
          explanation: {
            id: `Loop pertama selesai dulu: ${add} ditambahkan tiga kali sehingga total ${start + 3 * add}. Baru setelah itu loop kedua mengalikan total dengan 2 sebanyak dua kali menjadi ${4 * (start + 3 * add)}. Kedua loop berurutan, bukan satu di dalam yang lain.`,
            en: `The first loop finishes first: ${add} is added three times, so total is ${start + 3 * add}. Only then does the second loop double total twice, which gives ${4 * (start + 3 * add)}. The loops run one after the other, not one inside the other.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int total = ${start};
    for (int i = 0; i < 3; i++) {
        total += ${add};
    }
    IO.println("Added " + total);
    for (int i = 0; i < 2; i++) {
        total *= 2;
    }
    IO.println("Doubled " + total);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-looping-1-moving-limit",
      prompt: predict,
      ...varying(
        [2, 11],
        (int) => [int(0, 3), int(7, 12)],
        ([start, limit]) => {
          const turns = Math.ceil((limit - start) / 2);
          return {
            explanation: {
              id: `Kondisi diperiksa ulang di setiap putaran dengan nilai limit yang terbaru. i naik 1 dan limit turun 1, jadi keduanya bertemu setelah ${turns} putaran, dengan limit ${limit - turns}. Kesalahan umum adalah mengira batasnya tetap ${limit}.`,
              en: `The condition is checked again on every turn with the newest value of limit. i goes up by 1 and limit goes down by 1, so they meet after ${turns} turns, with limit at ${limit - turns}. The common mistake is to think the limit stays ${limit}.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int limit = ${limit};
    for (int i = ${start}; i < limit; i++) {
        limit--;
        IO.println(i + " " + limit);
    }
    IO.println("End " + limit);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-looping-1-multiply-step",
      prompt: fill,
      ...varying(
        [2, 2, 1],
        (int) => [int(1, 3), int(2, 3), int(0, 9)],
        ([first, factor, start]) => {
          const values = [0, 1, 2, 3].map((p) => first * factor ** p);
          const limit = values[3] + 1;
          return {
            explanation: {
              id: `Update tidak harus menambah 1. Di sini i dikali ${factor}, jadi nilainya ${values.join(", ")}. Nilai berikutnya sudah tidak memenuhi i < ${limit}. total menjumlahkan nilai i tersebut ke ${start}.`,
              en: `The update does not have to add 1. Here i is multiplied by ${factor}, so it takes ${values.join(", ")}. The next value no longer passes i < ${limit}. total adds those values of i to ${start}.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int total = ${start};
    for (int i = ${first}; i < ${limit}; i *= ${factor}) {
        total += i;
    }
    IO.println(total);
}`,
              checkpoints: [
                { line: 4, visit: 2, variables: ["i", "total"] },
                { line: 4, visit: 4, variables: ["i", "total"] },
                { line: 6, visit: 1, variables: ["total"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-looping-1-below-zero",
      prompt: fill,
      ...varying(
        [5, 2],
        (int) => [int(2, 7), int(0, 9)],
        ([size, start]) => ({
          explanation: {
            id: `i bernilai ${size}, 0, lalu -${size}. Kondisi i >= -${size} masih benar untuk -${size}. Menambah bilangan negatif mengurangi total, sehingga total kembali ke ${start}.`,
            en: `i is ${size}, 0 and then -${size}. The condition i >= -${size} is still true for -${size}. Adding a negative number lowers total, so total returns to ${start}.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int total = ${start};
    for (int i = ${size}; i >= -${size}; i -= ${size}) {
        total += i;
    }
    IO.println(total);
}`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["i", "total"] },
              { line: 4, visit: 2, variables: ["i", "total"] },
              { line: 4, visit: 3, variables: ["i", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-looping-1-count-turns",
      prompt: { id: "Berapa kali isi tiap loop berjalan?", en: "How many times does the body of each loop run?" },
      code: `void main() {
    for (int a = 3; a <= 15; a += 4) {
        IO.println(a);
    }
    for (int b = 20; b > 5; b -= 5) {
        IO.println(b);
    }
}`,
      choices: [
        {
          prompt: { id: "Loop a", en: "Loop a" },
          options: [
            { id: "3", en: "3" },
            { id: "4", en: "4" },
            { id: "12", en: "12" },
          ],
        },
        {
          prompt: { id: "Loop b", en: "Loop b" },
          options: [
            { id: "3", en: "3" },
            { id: "4", en: "4" },
            { id: "15", en: "15" },
          ],
        },
      ],
      explanation: {
        id: "a bernilai 3, 7, 11, dan 15, jadi 4 kali karena 15 <= 15 benar. b bernilai 20, 15, dan 10. Nilai berikutnya 5, dan 5 > 5 salah, jadi 3 kali.",
        en: "a is 3, 7, 11 and 15, so 4 times, because 15 <= 15 is true. b is 20, 15 and 10. The next value is 5, and 5 > 5 is false, so 3 times.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-looping-1-check-and-update",
      prompt: { id: "Perhatikan urutan bagian for, lalu jawab.", en: "Think about the order of the for parts, then answer." },
      code: `void main() {
    for (int i = 1; i < 7; i++) {
        IO.println(i);
    }
}`,
      choices: [
        {
          prompt: { id: "Berapa kali kondisi i < 7 diperiksa?", en: "How many times is the condition i < 7 checked?" },
          options: [
            { id: "7", en: "7" },
            { id: "6", en: "6" },
            { id: "8", en: "8" },
          ],
        },
        {
          prompt: { id: "Berapa kali i++ dijalankan?", en: "How many times does i++ run?" },
          options: [
            { id: "5", en: "5" },
            { id: "7", en: "7" },
            { id: "6", en: "6" },
          ],
        },
      ],
      explanation: {
        id: "Isi berjalan untuk i = 1 sampai 6, jadi ada 6 putaran dan setiap putaran diakhiri satu i++. Kondisi diperiksa sebelum setiap putaran, ditambah satu pemeriksaan terakhir saat i = 7 yang hasilnya salah, jadi 7 kali.",
        en: "The body runs for i = 1 to 6, so there are 6 turns and each one ends with one i++. The condition is checked before every turn, plus one last check at i = 7 that is false, so 7 times.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "java-looping-1-sum-squares",
      prompt: {
        id: "Lengkapi sumSquares(n) agar mengembalikan 1*1 + 2*2 + ... + n*n. n adalah bilangan bulat dari 0 sampai 100. Untuk n = 0, kembalikan 0.",
        en: "Complete sumSquares(n) so it returns 1*1 + 2*2 + ... + n*n. n is a whole number from 0 to 100. Return 0 for n = 0.",
      },
      starter: `int sumSquares(int n) {
    return 0;
}`,
      solution: `int sumSquares(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        total += i * i;
    }
    return total;
}`,
      explanation: {
        id: "Jalankan i dari 1 sampai n dan tambahkan i * i, bukan i. total dibuat sebelum loop dan dikembalikan sesudahnya. Untuk n = 0 loop tidak berjalan, sehingga hasilnya 0.",
        en: "Run i from 1 to n and add i * i, not i. total is created before the loop and returned after it. For n = 0 the loop does not run, so the result is 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumSquares(3)", expected: "14" },
          { call: "sumSquares(1)", expected: "1" },
          { call: "sumSquares(0)", expected: "0", hidden: true },
          { call: "sumSquares(5)", expected: "55", hidden: true },
          { call: "sumSquares(100)", expected: "338350", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-1-fix-power",
      prompt: {
        id: "power(base, exp) harus mengembalikan base dikalikan sebanyak exp kali, dengan exp ≥ 0. Jika exp 0, hasilnya 1. Hasilnya selalu muat di int. Cari dan perbaiki bugnya.",
        en: "power(base, exp) must return base multiplied exp times, with exp ≥ 0. When exp is 0, the result is 1. The result always fits in an int. Find and fix the bugs.",
      },
      starter: `int power(int base, int exp) {
    int result = 0;
    for (int i = 0; i <= exp; i++) {
        result *= base;
    }
    return result;
}`,
      solution: `int power(int base, int exp) {
    int result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}`,
      explanation: {
        id: "Ada dua bug. Accumulator untuk perkalian harus mulai dari 1, karena 0 dikali apa pun tetap 0. Kondisi i <= exp memberi satu putaran lebih, jadi harus i < exp.",
        en: "There are two bugs. An accumulator for multiplication must start at 1, because 0 times anything stays 0. The condition i <= exp gives one turn too many, so it must be i < exp.",
      },
      task: {
        type: "code",
        tests: [
          { call: "power(2, 3)", expected: "8" },
          { call: "power(3, 4)", expected: "81" },
          { call: "power(5, 0)", expected: "1", hidden: true },
          { call: "power(7, 1)", expected: "7", hidden: true },
          { call: "power(-2, 3)", expected: "-8", hidden: true },
        ],
      },
    },
  ],
};

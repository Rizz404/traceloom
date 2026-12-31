import type { LevelContent } from "../types";

const base = { version: 1, level: "looping-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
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
          id: "Bayangkan kamu naik tangga sambil menghitung anak tangga. Kamu melangkah ke anak tangga 1, lalu 2, lalu 3. Kamu mengulang gerakan yang sama sampai anak tangganya habis.\n\nLoop bekerja seperti itu. Kamu menulis satu blok kode, lalu program menjalankannya berkali-kali. Tanpa loop, kamu harus menyalin baris yang sama terus-menerus.\n\nSetiap putaran disebut satu iterasi. Loop `for` di Python mengambil nilai satu per satu dari sebuah deretan. Di program ini deretannya adalah 1, 2, 3, dan `step` memegang nilai yang sedang dipakai. Baris yang menjorok ke dalam adalah isi loop.",
          en: "Imagine you climb stairs and count the steps. You go to step 1, then 2, then 3. You repeat the same move until there are no steps left.\n\nA loop works like that. You write one block of code, and the program runs it many times. Without a loop, you would copy the same line again and again.\n\nEach turn is called an iteration. A `for` loop in Python takes values one by one from a series. In this program the series is 1, 2, 3, and `step` holds the value in use. The indented lines are the body of the loop.",
        },
        code: `for step in range(1, 4):
    print("Step", step)
print("Arrived")`,
      },
      {
        title: { id: "Tiga angka di range", en: "The three numbers in range" },
        body: {
          id: "`range(start, stop, step)` membuat deretan angka. `start` adalah angka pertama. `stop` adalah batas yang tidak ikut. `step` adalah besar langkahnya.\n\n`start` boleh dihilangkan dan nilainya menjadi 0. `step` juga boleh dihilangkan dan nilainya menjadi 1. Jadi `range(3)` berisi 0, 1, 2, dan `range(1, 4)` berisi 1, 2, 3.\n\nUrutannya begini. Loop meminta angka berikutnya. Jika ada, angka itu disimpan di variabel loop, lalu isi loop berjalan. Jika sudah habis, program lanjut ke baris sesudah loop. Deretan seperti `range(5, 5)` kosong, jadi isi loop berjalan nol kali.",
          en: "`range(start, stop, step)` makes a series of numbers. `start` is the first number. `stop` is a limit that is not included. `step` is the size of each step.\n\nYou may leave out `start`, and it becomes 0. You may also leave out `step`, and it becomes 1. So `range(3)` holds 0, 1, 2, and `range(1, 4)` holds 1, 2, 3.\n\nThe order is this. The loop asks for the next number. If there is one, it is stored in the loop variable and the body runs. If there are none left, the program goes on after the loop. A series such as `range(5, 5)` is empty, so the body runs zero times.",
        },
      },
      {
        title: { id: "Trace satu program", en: "Tracing one program" },
        body: {
          id: "`total` di baris 1 disebut accumulator: variabel yang mengumpulkan hasil dari putaran ke putaran. Ia dibuat sebelum loop supaya tidak diulang dari 0.\n\nBaris 2 memberi `i` nilai 0, dan baris 3 menambah 0. Putaran berikutnya `i` bernilai 3 dan `total` menjadi 3. Saat `i` bernilai 6, `total` menjadi 9. Saat `i` bernilai 9, `total` menjadi 18.\n\nAngka berikutnya seharusnya 12, tetapi itu sudah melewati batas 10. Jadi loop selesai. Baris 4 tidak menjorok, sehingga ia berada di luar loop dan mencetak `18` hanya sekali.",
          en: "`total` on line 1 is called an accumulator: a variable that collects a result from turn to turn. It is created before the loop, so it does not restart at 0.\n\nLine 2 gives `i` the value 0, and line 3 adds 0. On the next turn `i` is 3 and `total` becomes 3. When `i` is 6, `total` becomes 9. When `i` is 9, `total` becomes 18.\n\nThe next number would be 12, but that is past the limit 10. So the loop ends. Line 4 is not indented, so it is outside the loop and prints `18` only once.",
        },
        code: `total = 0
for i in range(0, 10, 3):
    total += i
print(total)`,
      },
      {
        title: { id: "Variabel loop tetap ada", en: "The loop variable stays" },
        body: {
          id: "Loop di Python tidak membuat scope baru. Variabel loop masih ada setelah loop selesai, dan nilainya adalah angka terakhir yang dipakai.\n\nProgram di bawah memakai angka 2, 5, dan 8. Setelah loop, `i` tetap 8. Nilainya bukan 11 dan bukan 9, karena angka yang tidak ada di deretan tidak pernah disimpan ke `i`.\n\nAda satu pengecualian. Jika deretannya kosong, `i` tidak pernah dibuat oleh loop itu. Membacanya setelah loop menimbulkan `NameError`, kecuali kamu sudah membuatnya sebelumnya.",
          en: "A loop in Python does not create a new scope. The loop variable still exists after the loop, and it holds the last number that was used.\n\nThe program below uses the numbers 2, 5 and 8. After the loop, `i` is still 8. It is not 11 and not 9, because a number outside the series is never stored in `i`.\n\nThere is one exception. If the series is empty, that loop never creates `i`. Reading it after the loop gives a `NameError`, unless you created it before.",
        },
        code: `for i in range(2, 9, 3):
    print("Turn", i)
print("After", i)`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Pertama, mengira `stop` ikut dipakai. `range(4, 7)` berisi 4, 5, 6. Untuk menghitung dari 1 sampai `n` termasuk `n`, tulis `range(1, n + 1)`.\n\nKedua, lupa tanda minus saat menghitung turun. `range(5, 0, -1)` berisi 5, 4, 3, 2, 1. Tanpa `-1`, langkahnya naik, jadi `range(5, 0)` kosong.\n\nKetiga, tertukar antara `total += i` dan `turns += 1`. Yang pertama menambahkan nilai `i`. Yang kedua menghitung banyaknya putaran. Program di bawah mencetak `15 3`.",
          en: "First, thinking that `stop` is used too. `range(4, 7)` holds 4, 5, 6. To count from 1 up to and including `n`, write `range(1, n + 1)`.\n\nSecond, forgetting the minus sign when you count down. `range(5, 0, -1)` holds 5, 4, 3, 2, 1. Without the `-1` the step goes up, so `range(5, 0)` is empty.\n\nThird, mixing up `total += i` and `turns += 1`. The first adds the value of `i`. The second counts the turns. The program below prints `15 3`.",
        },
        code: `total = 0
turns = 0
for i in range(4, 7):
    total += i
    turns += 1
print(total, turns)`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca loop, jawab empat pertanyaan ini. Berapa angka pertamanya? Batas mana yang tidak ikut? Seberapa besar langkahnya? Baris mana yang menjorok ke dalam loop?\n\nLalu buat tabel kecil: satu baris per iterasi, satu kolom per variabel. Baris setelah loop baru dijalankan sekali, setelah semua putaran selesai.",
          en: "When you read a loop, answer these four questions. What is the first number? Which limit is not included? How big is the step? Which lines are indented into the loop?\n\nThen make a small table: one row per iteration, one column per variable. A line after the loop runs once, after all turns are done.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-looping-1-step-four",
      prompt: predict,
      explanation: {
        id: "range(2, 14, 4) berisi 2, 6, dan 10. Angka berikutnya adalah 14, tetapi stop tidak pernah ikut, jadi 14 tidak dicetak. print Count berada di luar loop, jadi hanya muncul sekali dengan nilai 3.",
        en: "range(2, 14, 4) holds 2, 6 and 10. The next number would be 14, but stop is never included, so 14 is not printed. The Count print is outside the loop, so it appears once with the value 3.",
      },
      task: {
        type: "output",
        code: `count = 0
for i in range(2, 14, 4):
    print(i)
    count += 1
print("Count", count)`,
      },
    },
    {
      ...base,
      id: "python-looping-1-add-or-count",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `a = 0
b = 0
for i in range(1, 5):
    a += i
    b += 1
print(a, b)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "15 5", en: "15 5" },
            { id: "10 4", en: "10 4" },
            { id: "10 10", en: "10 10" },
            { id: "4 4", en: "4 4" },
          ],
        },
      ],
      explanation: {
        id: "Loop berjalan untuk i = 1, 2, 3, 4 karena stop, yaitu 5, tidak ikut. a += i menambahkan nilai i sehingga hasilnya 10, sedangkan b += 1 hanya menghitung putaran sehingga hasilnya 4. Jawaban 15 5 muncul kalau 5 dianggap ikut.",
        en: "The loop runs for i = 1, 2, 3, 4 because stop, which is 5, is not included. a += i adds the value of i and ends at 10, while b += 1 only counts the turns and ends at 4. You get 15 5 if you include 5.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-looping-1-subtract",
      prompt: fill,
      explanation: {
        id: "range(5) mulai dari 0, jadi putaran pertama tidak mengubah total dan nilainya tetap 20. Setelah itu total berkurang 1, 2, 3, lalu 4 sampai menjadi 10. Kesalahan yang sering terjadi adalah mengira range(5) berisi 1 sampai 5.",
        en: "range(5) starts at 0, so the first turn does not change total and it stays at 20. Then total drops by 1, 2, 3 and 4 until it is 10. A common mistake is to think range(5) holds 1 to 5.",
      },
      task: {
        type: "trace",
        code: `total = 20
for i in range(5):
    total -= i
print(total)`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["i", "total"] },
          { line: 3, visit: 4, variables: ["i", "total"] },
          { line: 4, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-1-sum-fours",
      prompt: {
        id: "Lengkapi sum_fours(n) agar mengembalikan jumlah semua kelipatan 4 dari 4 sampai n, termasuk n jika n kelipatan 4. n adalah bilangan bulat ≥ 0. Jika tidak ada kelipatan seperti itu, kembalikan 0. pass tidak melakukan apa pun, jadi ganti dengan kodemu.",
        en: "Complete sum_fours(n) so it returns the sum of all multiples of 4 from 4 up to n, including n when n is a multiple of 4. n is a whole number ≥ 0. Return 0 when there is no such multiple. pass does nothing, so replace it with your code.",
      },
      starter: `def sum_fours(n):
    pass`,
      solution: `def sum_fours(n):
    total = 0
    for i in range(4, n + 1, 4):
        total += i
    return total`,
      explanation: {
        id: "Mulai dari 4 dan naik 4 setiap putaran, lalu tambahkan i ke total. Pakai n + 1 sebagai stop supaya n ikut dihitung, dan taruh return di luar loop.",
        en: "Start at 4, step by 4 and add i to total. Use n + 1 as stop so that n is included, and keep the return outside the loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sum_fours(10)", expected: "12" },
          { call: "sum_fours(3)", expected: "0" },
          { call: "sum_fours(12)", expected: "24", hidden: true },
          { call: "sum_fours(4)", expected: "4", hidden: true },
          { call: "sum_fours(0)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-1-after-loop",
      prompt: predict,
      explanation: {
        id: "Isi loop berjalan untuk i = 1, 6, dan 11. Setelah itu deretannya habis. Variabel i tetap ada setelah loop dan memegang angka terakhir yang dipakai, yaitu 11. Nilainya bukan 12 (stop) dan bukan 16 (angka berikutnya).",
        en: "The body runs for i = 1, 6 and 11. After that the series is used up. The variable i still exists after the loop and holds the last number that was used, which is 11. It is not 12 (stop) and not 16 (the next number).",
      },
      task: {
        type: "output",
        code: `for i in range(1, 12, 5):
    print("Step", i)
print("Last", i)`,
      },
    },
    {
      ...base,
      id: "python-looping-1-two-accumulators",
      prompt: fill,
      explanation: {
        id: "i bergerak 9, 6, lalu 3. Angka berikutnya, 0, sudah melewati stop yang bernilai 1, jadi loop selesai. a dikali 2 tiap putaran, sedangkan b menjumlahkan nilai i: 9, 15, 18. Jangan tertukar antara menambah i dan menambah 1.",
        en: "i goes 9, 6 and then 3. The next number, 0, is past the stop value 1, so the loop ends. a doubles on each turn, while b adds up the values of i: 9, 15, 18. Do not mix up adding i with adding 1.",
      },
      task: {
        type: "trace",
        code: `a = 1
b = 0
for i in range(9, 1, -3):
    a *= 2
    b += i
print(a, b)`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["i", "a", "b"] },
          { line: 5, visit: 3, variables: ["i", "a", "b"] },
          { line: 6, visit: 1, variables: ["a", "b"] },
        ],
      },
    },
  ],
};

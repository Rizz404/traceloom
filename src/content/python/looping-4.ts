import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "looping-4" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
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
          id: "Bayangkan jam. Jarum menit berputar penuh dulu, baru jarum jam maju satu angka. Setelah itu jarum menit mulai lagi dari nol.\n\nNested loop bekerja sama. Loop luar mengatur putaran besar. Untuk setiap putaran luar, loop dalam berjalan dari awal sampai selesai. Cara ini cocok untuk data berbentuk baris dan kolom, atau untuk memeriksa pasangan.\n\nDi program ini ada 3 putaran luar dan 2 putaran dalam, jadi baris 3 berjalan 3 x 2 = 6 kali.",
          en: "Think of a clock. The minute hand goes all the way round, and only then does the hour hand move one number. After that the minute hand starts again from zero.\n\nNested loops work the same way. The outer loop drives the big turns. For each outer turn, the inner loop runs from start to finish. This suits data with rows and columns, or checking pairs.\n\nThis program has 3 outer turns and 2 inner turns, so line 3 runs 3 x 2 = 6 times.",
        },
        code: `for hour in range(1, 4):
    for part in range(1, 3):
        print(hour, part)`,
      },
      {
        title: { id: "Urutan langkahnya", en: "The order of steps" },
        body: {
          id: "Pertama, loop luar mengambil nilai pertamanya. Lalu program masuk ke loop dalam, yang mengambil nilai pertamanya sendiri.\n\nLoop dalam berulang sampai deretannya habis. Selama itu variabel luar tidak berubah. Setelah loop dalam selesai, baris di bawahnya berjalan, lalu loop luar mengambil nilai berikutnya.\n\nPada putaran luar berikutnya, `range` milik loop dalam dibuat lagi dari awal. Jadi penghitung dalam selalu kembali ke nilai awal.",
          en: "First, the outer loop takes its first value. Then the program enters the inner loop, which takes its own first value.\n\nThe inner loop repeats until its series is used up. During that time the outer variable does not change. After the inner loop ends, the lines below it run, and then the outer loop takes its next value.\n\nOn the next outer turn, the `range` of the inner loop is made again from the start. So the inner counter always goes back to its starting value.",
        },
      },
      {
        title: { id: "Trace per baris", en: "Trace row by row" },
        body: {
          id: "Batas loop dalam boleh bergantung pada variabel luar. Di baris 3, `range(row)` berisi angka sebanyak `row`, jadi tiap baris punya panjang berbeda.\n\nBaris 2 mengosongkan `stars` di setiap putaran luar. Saat `row` 1, baris 4 berjalan sekali dan baris 5 mencetak `*`. Saat `row` 2, hasilnya `**`. Saat `row` 3, hasilnya `***`.\n\nTrace paling mudah dilakukan per baris: tulis nilai variabel luar, daftar semua nilai variabel dalam, lalu catat hasilnya. Setelah itu baru pindah ke baris berikutnya.",
          en: "The limit of the inner loop may depend on the outer variable. On line 3, `range(row)` holds `row` numbers, so every row has a different length.\n\nLine 2 makes `stars` empty on every outer turn. When `row` is 1, line 4 runs once and line 5 prints `*`. When `row` is 2, the result is `**`. When `row` is 3, the result is `***`.\n\nThe easiest way to trace is row by row: write the outer value, list every inner value, then note the result. Only then move to the next row.",
        },
        code: `for row in range(1, 4):
    stars = ""
    for j in range(row):
        stars += "*"
    print(stars)`,
      },
      {
        title: { id: "Di mana accumulator diisi 0", en: "Where the accumulator is set to 0" },
        body: {
          id: "Letak baris `= 0` menentukan kapan sebuah variabel diulang dari awal. `grand` diisi 0 di luar kedua loop, jadi ia terus bertambah. `row_sum` diisi 0 di dalam loop luar, jadi ia kembali ke 0 di setiap baris.\n\nPutaran luar pertama menjumlahkan 1, 2, dan 3, jadi `row_sum` 6 dan `grand` 6. Putaran luar kedua menjumlahkan 2, 4, dan 6, jadi `row_sum` 12 dan `grand` 18.\n\nLoop di Python tidak membuat scope. `row_sum` tetap variabel yang sama di setiap putaran. Ia kembali ke 0 hanya karena baris 3 dijalankan lagi. Tanpa baris itu, nilai lama akan terbawa.",
          en: "Where you put the `= 0` line decides when a variable restarts. `grand` is set to 0 outside both loops, so it keeps growing. `row_sum` is set to 0 inside the outer loop, so it goes back to 0 on every row.\n\nThe first outer turn adds 1, 2 and 3, so `row_sum` is 6 and `grand` is 6. The second outer turn adds 2, 4 and 6, so `row_sum` is 12 and `grand` is 18.\n\nA loop in Python does not create a scope. `row_sum` is the same variable on every turn. It goes back to 0 only because line 3 runs again. Without that line, the old value would carry over.",
        },
        code: `grand = 0
for i in range(1, 3):
    row_sum = 0
    for j in range(1, 4):
        row_sum += i * j
    grand += row_sum
    print(row_sum, grand)`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan yang sering terjadi: mengira kedua variabel naik bersamaan, lupa bahwa penghitung dalam diulang, dan menganggap loop dalam selalu sama panjang padahal batasnya memakai variabel luar.\n\nJangan memakai nama yang sama untuk kedua variabel loop. Karena loop tidak punya scope sendiri, loop dalam akan menimpa nilai milik loop luar.\n\nPerhatikan juga `break`. Di dalam loop dalam, `break` hanya menghentikan loop dalam. Loop luar tetap berjalan.\n\nRingkasnya: selesaikan loop dalam dulu, ulang penghitungnya di setiap putaran luar, dan periksa di mana setiap variabel diisi 0. Untuk menghitung total putaran, jumlahkan putaran dalam dari setiap baris.",
          en: "Common mistakes: thinking both variables go up together, forgetting that the inner counter restarts, and assuming the inner loop always has the same length when its limit uses the outer variable.\n\nDo not use the same name for both loop variables. A loop has no scope of its own, so the inner loop would overwrite the value of the outer one.\n\nAlso watch `break`. Inside the inner loop, `break` only stops the inner loop. The outer loop keeps going.\n\nIn short: finish the inner loop first, restart its counter on every outer turn, and check where each variable is set to 0. To count all turns, add up the inner turns of every row.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-looping-4-order",
      prompt: predict,
      explanation: {
        id: "Untuk setiap i, loop dalam berjalan penuh dengan j = 0, 1, lalu 2. Setelah itu baru print End dijalankan dan i naik. j mulai lagi dari 0 pada putaran luar berikutnya.",
        en: "For each i, the inner loop runs completely with j = 0, 1 and then 2. Only then does the End print run and i go up. j starts at 0 again on the next outer turn.",
      },
      task: {
        type: "output",
        code: `for i in range(1, 3):
    for j in range(3):
        print(i, j)
    print("End", i)`,
      },
    },
    {
      ...base,
      id: "python-looping-4-triangle-count",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `count = 0
for i in range(1, 6):
    for j in range(i):
        count += 1
print(count)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "25", en: "25" },
            { id: "15", en: "15" },
            { id: "10", en: "10" },
            { id: "5", en: "5" },
          ],
        },
      ],
      explanation: {
        id: "range(i) berisi i angka, jadi panjang loop dalam berubah: 1, 2, 3, 4, lalu 5 putaran. Jumlahnya 15. Jawaban 25 muncul kalau loop dalam dianggap selalu berjalan 5 kali.",
        en: "range(i) holds i numbers, so the length of the inner loop changes: 1, 2, 3, 4 and then 5 turns. The sum is 15. You get 25 if you assume the inner loop always runs 5 times.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-looping-4-nested-sum",
      prompt: fill,
      explanation: {
        id: "total diisi 0 di luar kedua loop, jadi tidak pernah diulang. Untuk i = 1 yang ditambahkan adalah 1, untuk i = 2 adalah 2 dan 4, untuk i = 3 adalah 3, 6, dan 9. Yang kembali ke 1 hanya j.",
        en: "total is set to 0 outside both loops, so it never restarts. For i = 1 the value added is 1, for i = 2 the values are 2 and 4, and for i = 3 they are 3, 6 and 9. Only j goes back to 1.",
      },
      task: {
        type: "trace",
        code: `total = 0
for i in range(1, 4):
    for j in range(1, i + 1):
        total += i * j
print(total)`,
        checkpoints: [
          { line: 4, visit: 2, variables: ["i", "j", "total"] },
          { line: 4, visit: 4, variables: ["i", "j", "total"] },
          { line: 4, visit: 6, variables: ["i", "j", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-4-rows",
      prompt: predict,
      explanation: {
        id: "col mulai dari row, bukan dari 1, sehingga setiap baris makin pendek. str(col) mengubah angka menjadi teks, jadi += menyambung teks dan tidak menjumlahkan. line dikosongkan di setiap putaran luar, jadi isinya tidak terbawa ke baris berikutnya.",
        en: "col starts at row, not at 1, so each line gets shorter. str(col) turns the number into text, so += joins text and does not add numbers. line is made empty on every outer turn, so its text does not carry over to the next line.",
      },
      task: {
        type: "output",
        code: `for row in range(1, 5):
    line = ""
    for col in range(row, 5):
        line += str(col)
    print(line)`,
      },
    },
    {
      ...base,
      id: "python-looping-4-odd-pairs",
      prompt: {
        id: "Lengkapi odd_pairs(n) agar mengembalikan banyaknya pasangan bilangan bulat (a, b) dengan 1 ≤ a < b ≤ n dan a + b ganjil. n adalah bilangan bulat ≥ 0. Setiap pasangan dihitung sekali. Jika tidak ada pasangan, kembalikan 0.",
        en: "Complete odd_pairs(n) so it returns the number of whole number pairs (a, b) with 1 ≤ a < b ≤ n and an odd a + b. n is a whole number ≥ 0. Count each pair once. Return 0 when there is no such pair.",
      },
      starter: `def odd_pairs(n):
    pass`,
      solution: `def odd_pairs(n):
    count = 0
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            if (a + b) % 2 == 1:
                count += 1
    return count`,
      explanation: {
        id: "Mulai b dari a + 1 supaya pasangan tidak dihitung dua kali. Pakai n + 1 sebagai stop supaya n ikut. count harus diisi 0 di luar kedua loop.",
        en: "Start b at a + 1, so no pair is counted twice. Use n + 1 as stop so that n is included. count must be set to 0 outside both loops.",
      },
      task: {
        type: "code",
        tests: [
          { call: "odd_pairs(4)", expected: "4" },
          { call: "odd_pairs(5)", expected: "6" },
          { call: "odd_pairs(0)", expected: "0", hidden: true },
          { call: "odd_pairs(1)", expected: "0", hidden: true },
          { call: "odd_pairs(2)", expected: "1", hidden: true },
          { call: "odd_pairs(6)", expected: "9", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-4-row-reset",
      prompt: fill,
      explanation: {
        id: "row kembali ke 0 di setiap putaran luar karena baris 3 dijalankan lagi, sedangkan total terus bertambah. Untuk i = 0, j bernilai 0, 2, dan 4. Untuk i = 1, j bernilai 1 dan 3. Untuk i = 2, j bernilai 2 dan 4. Angka 5 tidak pernah ikut karena itu stop.",
        en: "row goes back to 0 on every outer turn because line 3 runs again, while total keeps growing. For i = 0, j is 0, 2 and 4. For i = 1, j is 1 and 3. For i = 2, j is 2 and 4. The number 5 is never included because it is the stop.",
      },
      task: {
        type: "trace",
        code: `total = 0
for i in range(3):
    row = 0
    for j in range(i, 5, 2):
        row += j
    total += row
print(total)`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["i", "row", "total"] },
          { line: 6, visit: 2, variables: ["i", "row", "total"] },
          { line: 6, visit: 3, variables: ["i", "row", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-4-inner-break",
      prompt: predict,
      ...varying(
        [3, 3, 6],
        (int) => [int(2, 3), int(2, 4), int(5, 8)],
        ([rows, stop, cols]) => ({
          explanation: {
            id: `break hanya menghentikan loop dalam saat j bernilai ${stop}. print Next dan loop luar tetap berjalan, jadi i tetap sampai ${rows}. Pada setiap baris, j mulai lagi dari 1.`,
            en: `break only stops the inner loop when j is ${stop}. The Next print and the outer loop still run, so i still reaches ${rows}. On every row, j starts at 1 again.`,
          },
          task: {
            type: "output",
            code: `for i in range(1, ${rows + 1}):
    for j in range(1, ${cols + 1}):
        if j == ${stop}:
            break
        print(i, j)
    print("Next", i)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-looping-4-descending-rows",
      prompt: predict,
      ...varying(
        [4, 3],
        (int) => [int(3, 5), int(2, 9)],
        ([rows, factor]) => ({
          explanation: {
            id: `Loop dalam menghitung turun dari i ke 1, jadi angka terbesar ditulis lebih dulu. Setiap angka adalah j dikali ${factor}. line dikosongkan di setiap baris.`,
            en: `The inner loop counts down from i to 1, so the largest number is written first. Each number is j times ${factor}. line is made empty on every row.`,
          },
          task: {
            type: "output",
            code: `for i in range(1, ${rows + 1}):
    line = ""
    for j in range(i, 0, -1):
        line += str(j * ${factor}) + ";"
    print(line)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-looping-4-empty-inner",
      prompt: predict,
      ...varying(
        [6, 3],
        (int) => [int(1, 15), int(2, 3)],
        ([start, size]) => {
          const last = start + size - 1;
          return {
            explanation: {
              id: `b selalu mulai dari a + 1. Saat a bernilai ${last}, range(${last + 1}, ${last + 1}) kosong, sehingga loop dalam berjalan nol kali. print Done tetap dijalankan untuk a tersebut.`,
              en: `b always starts at a + 1. When a is ${last}, range(${last + 1}, ${last + 1}) is empty, so the inner loop runs zero times. The Done print still runs for that a.`,
            },
            task: {
              type: "output",
              code: `for a in range(${start}, ${last + 1}):
    for b in range(a + 1, ${last + 1}):
        print(a, b)
    print("Done", a)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-4-inner-continue",
      prompt: fill,
      ...varying(
        [4, 7],
        (int) => [int(3, 4), int(0, 20)],
        ([size, start]) => ({
          explanation: {
            id: `continue di loop dalam hanya melewati satu putaran dalam, yaitu saat i sama dengan j. Loop dalam lalu lanjut ke j berikutnya. Kunjungan ke-${size} sudah berada di i = 2 dengan j = 1, karena j = 1 hanya dilewati saat i = 1.`,
            en: `continue in the inner loop only skips one inner turn, the one where i equals j. The inner loop then goes on with the next j. Visit ${size} is already at i = 2 with j = 1, because j = 1 is only skipped when i is 1.`,
          },
          task: {
            type: "trace",
            code: `total = ${start}
for i in range(1, ${size + 1}):
    for j in range(1, ${size + 1}):
        if i == j:
            continue
        total += j
print(total)`,
            checkpoints: [1, size - 1, size].map((visit) => ({ line: 6, visit, variables: ["i", "j", "total"] })),
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-looping-4-best-difference",
      prompt: fill,
      ...varying(
        [6, 3, 8, 7],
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
              code: `xs = [${xs.join(", ")}]
best = 0
seen = 0
for i in range(len(xs)):
    for j in range(i + 1, len(xs)):
        if xs[j] - xs[i] > best:
            best = xs[j] - xs[i]
        seen += 1
print(best, seen)`,
              checkpoints: [2, 4, 6].map((visit) => ({ line: 8, visit, variables: ["i", "j", "best"] })),
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-4-after-both",
      prompt: {
        id: "Loop di Python tidak membuat scope, jadi variabel loop masih ada setelah loop. Apa yang dicetak?",
        en: "A loop in Python does not create a scope, so loop variables still exist after the loops. What is printed?",
      },
      code: `total = 0
for i in range(4):
    for j in range(i + 3):
        total += 1
print(i, j)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "4 6", en: "4 6" },
            { id: "3 5", en: "3 5" },
            { id: "3 6", en: "3 6" },
            { id: "3 2", en: "3 2" },
          ],
        },
      ],
      explanation: {
        id: "i terakhir bernilai 3. Pada putaran itu loop dalam memakai range(6), jadi angka terakhir j adalah 5. Kedua variabel menyimpan nilai terakhir yang dipakai, bukan stop.",
        en: "The last value of i is 3. On that turn the inner loop uses range(6), so the last number in j is 5. Both variables keep the last value used, not the stop.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-looping-4-counter-outside",
      prompt: { id: "Perhatikan di mana j diisi 0. Apa yang dicetak?", en: "Look at where j is set to 0. What is printed?" },
      code: `count = 0
j = 0
for i in range(4):
    while j < 5:
        count += 1
        j += 1
print(count)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "20", en: "20" },
            { id: "8", en: "8" },
            { id: "5", en: "5" },
            { id: "4", en: "4" },
          ],
        },
      ],
      explanation: {
        id: "j diisi 0 sekali saja. Setelah putaran luar pertama j bernilai 5, sehingga loop dalam tidak berjalan lagi. count tetap 5, bukan 20.",
        en: "j is set to 0 only once. After the first outer turn j is 5, so the inner loop does not run again. count stays 5, not 20.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-looping-4-has-pair",
      prompt: {
        id: "Lengkapi has_pair(xs, target) agar mengembalikan True jika ada dua elemen di posisi berbeda yang jumlahnya target, dan False jika tidak ada. Satu elemen tidak boleh dipakai dua kali. List bisa kosong.",
        en: "Complete has_pair(xs, target) so it returns True if two elements at different positions add up to target, and False if not. One element may not be used twice. The list may be empty.",
      },
      starter: `def has_pair(xs, target):
    pass`,
      solution: `def has_pair(xs, target):
    for i in range(len(xs)):
        for j in range(i + 1, len(xs)):
            if xs[i] + xs[j] == target:
                return True
    return False`,
      explanation: {
        id: "j mulai dari i + 1, sehingga sebuah elemen tidak berpasangan dengan dirinya sendiri. return True keluar dari kedua loop sekaligus. return False baru boleh dijalankan setelah semua pasangan diperiksa.",
        en: "j starts at i + 1, so an element is not paired with itself. return True leaves both loops at once. return False may only run after every pair has been checked.",
      },
      task: {
        type: "code",
        tests: [
          { call: "has_pair([2, 7, 11], 9)", expected: "True" },
          { call: "has_pair([4, 1, 3], 8)", expected: "False" },
          { call: "has_pair([], 0)", expected: "False", hidden: true },
          { call: "has_pair([5, 5], 10)", expected: "True", hidden: true },
          { call: "has_pair([1, 8, 2, 6], 8)", expected: "True", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-4-fix-factorials",
      prompt: {
        id: "sum_factorials(n) harus mengembalikan 1! + 2! + ... + n!, dengan i! = 1 × 2 × ... × i. n adalah bilangan bulat dari 0 sampai 8, dan hasil untuk 0 adalah 0. Cari dan perbaiki bugnya.",
        en: "sum_factorials(n) must return 1! + 2! + ... + n!, where i! = 1 × 2 × ... × i. n is a whole number from 0 to 8, and the result for 0 is 0. Find and fix the bug.",
      },
      starter: `def sum_factorials(n):
    total = 0
    product = 1
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            product *= j
        total += product
    return total`,
      solution: `def sum_factorials(n):
    total = 0
    for i in range(1, n + 1):
        product = 1
        for j in range(1, i + 1):
            product *= j
        total += product
    return total`,
      explanation: {
        id: "Setiap i! harus dihitung dari 1 lagi. Karena product = 1 ada di luar loop luar, hasil i sebelumnya terbawa. Pindahkan baris itu ke dalam loop luar.",
        en: "Every i! must be computed from 1 again. Because product = 1 is outside the outer loop, the result of the previous i carries over. Move that line inside the outer loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sum_factorials(3)", expected: "9" },
          { call: "sum_factorials(4)", expected: "33" },
          { call: "sum_factorials(0)", expected: "0", hidden: true },
          { call: "sum_factorials(1)", expected: "1", hidden: true },
          { call: "sum_factorials(6)", expected: "873", hidden: true },
        ],
      },
    },
  ],
};

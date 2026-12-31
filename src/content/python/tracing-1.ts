import type { LevelContent } from "../types";

const base = { version: 1, level: "tracing-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const tracing1: LevelContent = {
  lesson: {
    level: "tracing-1",
    sections: [
      {
        title: { id: "Kamu yang jadi komputer", en: "You are the computer" },
        body: {
          id: "Bayangkan kamu kasir yang mencatat belanjaan di kertas. Setiap ada barang, kamu lihat total terakhir, hitung total baru, lalu coret yang lama. Kamu tidak menebak total dari ingatan.\n\nTracing atau dry run bekerja seperti itu. Kamu menjalankan program dengan tangan, satu instruksi demi satu instruksi, sambil mencatat nilai setiap variabel. Semua yang sudah kamu pelajari bertemu di sini: variabel, kondisi, loop, dan function.\n\nSiapkan dua tempat catatan yang terpisah. Tempat pertama berisi state, yaitu nilai variabel saat ini. Tempat kedua berisi output, yaitu teks yang sudah dicetak. State bisa berubah berkali-kali tanpa mencetak apa pun. Sebaliknya, baris yang sudah tercetak tidak berubah walaupun variabelnya berubah.",
          en: "Imagine you are a cashier who notes purchases on paper. For every item you look at the latest total, work out the new total and cross out the old one. You do not guess the total from memory.\n\nTracing, or a dry run, works the same way. You run the program by hand, one instruction at a time, and note the value of every variable. Everything you have learned meets here: variables, conditions, loops and functions.\n\nKeep two separate places for your notes. The first holds the state, which is the current value of the variables. The second holds the output, which is the text printed so far. The state can change many times without printing anything. A printed line, however, does not change even when the variable changes.",
        },
      },
      {
        title: { id: "Rutinitas enam langkah", en: "The six step routine" },
        body: {
          id: "Pakai urutan yang sama untuk setiap instruksi. Pertama, cari instruksi yang sedang aktif. Kedua, baca state terbaru, bukan nilai awal.\n\nKetiga, hitung ekspresinya, misalnya sisi kanan assignment atau sebuah kondisi. Keempat, kalau ada assignment, tulis nilai baru dan coret nilai lama. Baris `for` juga mengisi variabel, yaitu variabel loopnya.\n\nKelima, catat output hanya jika instruksi itu menjalankan `print`. `return`, assignment, dan kondisi sendiri tidak mencetak apa pun. Keenam, tentukan instruksi berikutnya. Jangan langsung turun satu baris: `if` bisa melompati blok, loop bisa kembali ke atas, dan `return` keluar dari function. Indentasi baris menunjukkan blok mana yang memilikinya.",
          en: "Use the same order for every instruction. First, find the active instruction. Second, read the latest state, not the starting values.\n\nThird, evaluate the expression, such as the right side of an assignment or a condition. Fourth, if there is an assignment, write the new value and cross out the old one. A `for` line also assigns a variable: its loop variable.\n\nFifth, record output only if that instruction runs `print`. `return`, assignments and conditions print nothing by themselves. Sixth, find the next instruction. Do not just move one line down: an `if` can skip a block, a loop can go back to the top, and `return` leaves the function. The indentation of a line shows which block it belongs to.",
        },
      },
      {
        title: { id: "Contoh: loop dan kondisi", en: "Example: a loop and a condition" },
        body: {
          id: "State awal setelah baris 1 dan 2: `coins` bernilai 8 dan `day` bernilai 1. Baris 3 memeriksa 1 <= 3, hasilnya `True`, jadi masuk ke loop.\n\nHari ke-1: kondisi di baris 4 salah karena 1 bukan 2. Baris 7 mengubah `coins` menjadi 12. Baris 8 mencetak `1 12`. Lalu `day` naik menjadi 2.\n\nHari ke-2: kondisi di baris 4 benar, jadi baris 5 mengubah `coins` menjadi 7. Baris 7 dilewati. Baris 8 mencetak `2 7`.\n\nHari ke-3: baris 7 mengubah `coins` menjadi 11 dan baris 8 mencetak `3 11`. Setelah itu `day` menjadi 4, kondisi loop salah, dan baris 10 mencetak `11`.",
          en: "The starting state after lines 1 and 2: `coins` is 8 and `day` is 1. Line 3 checks 1 <= 3, which is `True`, so the loop body runs.\n\nDay 1: the condition on line 4 is false because 1 is not 2. Line 7 changes `coins` to 12. Line 8 prints `1 12`. Then `day` goes up to 2.\n\nDay 2: the condition on line 4 is true, so line 5 changes `coins` to 7. Line 7 is skipped. Line 8 prints `2 7`.\n\nDay 3: line 7 changes `coins` to 11 and line 8 prints `3 11`. After that `day` becomes 4, the loop condition is false, and line 10 prints `11`.",
        },
        code: `coins = 8
day = 1
while day <= 3:
    if day == 2:
        coins -= 5
    else:
        coins += 4
    print(day, coins)
    day += 1
print(coins)`,
      },
      {
        title: { id: "Saat function dipanggil", en: "When a function is called" },
        body: {
          id: "Function punya catatan sendiri. Saat baris 5 memanggil `triple`, tandai dulu posisimu di baris itu. Buat catatan baru berisi parameter `x` dengan nilai 5.\n\nBaris 2 mengubah `x` di catatan itu menjadi 15. Baris 3 mengembalikan 15. Sekarang buang catatan function, kembali ke baris 5, dan simpan 15 ke `result`.\n\nVariabel `x` di luar tetap 5, karena parameter `x` adalah variabel lain yang kebetulan bernama sama. Jadi baris 6 mencetak `5 15`.",
          en: "A function has its own notes. When line 5 calls `triple`, first mark your place on that line. Start a new note with the parameter `x` set to 5.\n\nLine 2 changes the `x` in that note to 15. Line 3 returns 15. Now throw away the function note, go back to line 5 and store 15 in `result`.\n\nThe outer `x` is still 5, because the parameter `x` is a different variable that happens to have the same name. So line 6 prints `5 15`.",
        },
        code: `def triple(x):
    x = x * 3
    return x
x = 5
result = triple(x)
print(x, result)`,
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: "Kesalahan yang sering muncul: menganggap angka terakhir yang dicetak sama dengan nilai akhir variabel, menganggap `return` mencetak sesuatu, memasukkan `stop` ke dalam `range`, dan tertukar antara variabel luar dengan parameter yang namanya sama.\n\nPeriksa juga batas loop. Uji putaran pertama dan putaran terakhir dengan teliti. Pada `while`, sertakan pemeriksaan kondisi yang akhirnya bernilai `False`. Pada `for`, ingat bahwa variabel loop tetap memegang nilai terakhirnya setelah loop.\n\nChecklist: baris mana yang aktif, apa state terbarunya, apa hasil evaluasinya, variabel mana yang berubah, apakah ada `print`, dan ke mana langkah berikutnya.",
          en: "Common mistakes: assuming the last printed number equals the final value of a variable, assuming `return` prints something, including `stop` in a `range`, and mixing up an outer variable with a parameter of the same name.\n\nAlso check the loop limits. Test the first turn and the last turn with care. For a `while`, include the condition check that finally becomes `False`. For a `for`, remember that the loop variable keeps its last value after the loop.\n\nChecklist: which line is active, what is the latest state, what does it evaluate to, which variable changes, is there a `print`, and where do you go next.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-tracing-1-even-odd-total",
      prompt: fill,
      explanation: {
        id: "total mulai dari 2. Angka ganjil ditambahkan apa adanya, angka genap dikali 5 dulu. Jadi total berubah menjadi 3, 13, 16, lalu 36. Kesalahan yang sering terjadi adalah menjalankan kedua cabang if dalam satu putaran.",
        en: "total starts at 2. Odd numbers are added as they are, even numbers are multiplied by 5 first. So total becomes 3, 13, 16 and then 36. A common mistake is to run both branches of the if in one turn.",
      },
      task: {
        type: "trace",
        code: `total = 2
for i in range(1, 5):
    if i % 2 == 0:
        total += i * 5
    else:
        total += i
print(total)`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["i", "total"] },
          { line: 4, visit: 1, variables: ["i", "total"] },
          { line: 6, visit: 2, variables: ["i", "total"] },
          { line: 4, visit: 2, variables: ["i", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-tracing-1-step-until",
      prompt: predict,
      explanation: {
        id: "step mencetak argumentnya, lalu mengembalikan nilai yang tiga lebih besar. return tidak mencetak apa pun, jadi hasilnya hanya disimpan ke value. Loop berhenti saat value bernilai 11, dan print terakhir mencetaknya.",
        en: "step prints its argument and then returns a value that is three larger. return prints nothing, so the result is only stored in value. The loop stops when value is 11, and the last print shows it.",
      },
      task: {
        type: "output",
        code: `def step(x):
    print("in", x)
    return x + 3
value = 2
while value < 10:
    value = step(value)
print("out", value)`,
      },
    },
    {
      ...base,
      id: "python-tracing-1-boost",
      prompt: fill,
      explanation: {
        id: "Parameter score adalah variabel lokal di dalam boost, jadi score di luar tetap 3. Panggilan pertama menghasilkan 9. Panggilan kedua memulai score dari 9, mengubahnya menjadi 18, lalu mengembalikan 21.",
        en: "The parameter score is a local variable inside boost, so the outer score stays 3. The first call returns 9. The second call starts score at 9, changes it to 18 and returns 21.",
      },
      task: {
        type: "trace",
        code: `score = 3
def boost(score):
    score = score * 2
    return score + 3
first = boost(score)
second = boost(first)
print(score, first, second)`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["score"] },
          { line: 3, visit: 2, variables: ["score", "first"] },
          { line: 7, visit: 1, variables: ["score", "first", "second"] },
        ],
      },
    },
    {
      ...base,
      id: "python-tracing-1-printed-or-stored",
      prompt: {
        id: "Telusuri program ini. Bedakan angka yang dicetak dengan nilai yang hanya disimpan.",
        en: "Trace this program. Keep the printed numbers apart from the values that are only stored.",
      },
      code: `count = 0
last = 0
for i in range(1, 9):
    if i == 7:
        break
    if i % 3 != 0:
        continue
    count += 1
    print(i)
    last = i * count`,
      choices: [
        {
          prompt: { id: "Angka terakhir yang dicetak", en: "The last number printed" },
          options: [
            { id: "12", en: "12" },
            { id: "7", en: "7" },
            { id: "6", en: "6" },
          ],
        },
        {
          prompt: { id: "Nilai last setelah loop", en: "The value of last after the loop" },
          options: [
            { id: "12", en: "12" },
            { id: "6", en: "6" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "Hanya i = 3 dan i = 6 yang sampai ke print, lalu i = 7 menjalankan break. Angka terakhir yang dicetak adalah 6. last bernilai 6 x 2 = 12 dan tidak pernah dicetak. Angka 7 menghentikan loop sebelum sempat dicetak.",
        en: "Only i = 3 and i = 6 reach the print, then i = 7 runs break. The last number printed is 6. last is 6 x 2 = 12 and is never printed. The number 7 stops the loop before it can be printed.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "python-tracing-1-small-and-large",
      prompt: fill,
      explanation: {
        id: "is_small bernilai False untuk 8 dan 5, jadi keduanya masuk ke right. Angka 5 tidak lolos karena 5 < 5 salah. Angka 2 masuk ke left. Setelah putaran ketiga n menjadi -1, sehingga kondisi n > 0 salah.",
        en: "is_small is False for 8 and 5, so both go into right. The number 5 does not pass because 5 < 5 is false. The number 2 goes into left. After the third turn n is -1, so the condition n > 0 is false.",
      },
      task: {
        type: "trace",
        code: `def is_small(x):
    return x < 5
left = 0
right = 0
n = 8
while n > 0:
    if is_small(n):
        left += n
    else:
        right += n
    n -= 3
print(left, right)`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["n", "left", "right"] },
          { line: 11, visit: 2, variables: ["n", "left", "right"] },
          { line: 11, visit: 3, variables: ["n", "left", "right"] },
        ],
      },
    },
    {
      ...base,
      id: "python-tracing-1-final-score",
      prompt: {
        id: "Tulis final_score(start, rounds). Keduanya bilangan bulat ≥ 0. score mulai dari start. Untuk putaran i = 1 sampai rounds: jika score genap, tambahkan i; jika ganjil, kalikan score dengan 2. Setelah perubahan pada sebuah putaran, jika score lebih dari 40, berhenti. Kembalikan score. Jika rounds 0, hasilnya start.",
        en: "Write final_score(start, rounds). Both are whole numbers ≥ 0. score begins at start. For each round i = 1 to rounds: if score is even, add i; if it is odd, multiply score by 2. After the change in a round, if score is more than 40, stop. Return score. If rounds is 0, the result is start.",
      },
      starter: `def final_score(start, rounds):
    pass`,
      solution: `def final_score(start, rounds):
    score = start
    for i in range(1, rounds + 1):
        if score % 2 == 0:
            score += i
        else:
            score *= 2
        if score > 40:
            break
    return score`,
      explanation: {
        id: "Satu putaran hanya menjalankan satu cabang, jadi pakai if dan else. Dua if terpisah bisa mengubah score dua kali. Pemeriksaan lebih dari 40 dilakukan setelah score diubah, dan nilai tepat 40 belum menghentikan loop.",
        en: "One round runs only one branch, so use if and else. Two separate if statements can change score twice. The check for more than 40 comes after the change, and exactly 40 does not stop the loop yet.",
      },
      task: {
        type: "code",
        tests: [
          { call: "final_score(3, 3)", expected: "11" },
          { call: "final_score(4, 2)", expected: "10" },
          { call: "final_score(5, 0)", expected: "5", hidden: true },
          { call: "final_score(25, 4)", expected: "50", hidden: true },
          { call: "final_score(19, 5)", expected: "43", hidden: true },
        ],
      },
    },
  ],
};

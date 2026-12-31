import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "python-tracing-1-rotate",
      prompt: predict,
      ...varying(
        [3, 8, 6],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Sisi kanan baris 5 dihitung semuanya dulu, baru diisi ke a, b, dan c. Putaran 1 menghasilkan ${b} ${c} ${a + 1}, putaran 2 menghasilkan ${c} ${a + 1} ${b + 2}, dan putaran 3 menghasilkan ${a + 1} ${b + 2} ${c + 3}.`,
            en: `The whole right side of line 5 is computed first, and only then assigned to a, b and c. Round 1 gives ${b} ${c} ${a + 1}, round 2 gives ${c} ${a + 1} ${b + 2}, and round 3 gives ${a + 1} ${b + 2} ${c + 3}.`,
          },
          task: {
            type: "output",
            code: `a = ${a}
b = ${b}
c = ${c}
for i in range(1, 4):
    a, b, c = b, c, a + i
    print(a, b, c)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-tracing-1-two-ifs",
      prompt: predict,
      ...varying(
        [3, 2],
        (int) => [int(1, 9), int(1, 3)],
        ([q, j]) => {
          const start = 4 * q + 2;
          const add = 2 * j + 1;
          const step = (x: number) => {
            const half = x % 2 === 0 ? x / 2 : x;
            return half % 2 === 1 ? half + add : half;
          };
          const one = step(start);
          const two = step(one);
          const three = step(two);
          return {
            explanation: {
              id: `Ini dua if terpisah, jadi if kedua memeriksa x yang mungkin baru saja diubah. Di putaran 1, x menjadi ${2 * q + 1}, nilainya ganjil, sehingga langsung ditambah ${add} menjadi ${one}. Putaran berikutnya menghasilkan ${two}, lalu ${three}.`,
              en: `These are two separate ifs, so the second one checks an x that may have just changed. In round 1, x becomes ${2 * q + 1}, which is odd, so ${add} is added right away, giving ${one}. The next rounds give ${two} and then ${three}.`,
            },
            task: {
              type: "output",
              code: `x = ${start}
for i in range(1, 4):
    if x % 2 == 0:
        x = x // 2
    if x % 2 == 1:
        x += ${add}
    print(i, x)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-tracing-1-row-reset",
      prompt: predict,
      ...varying(
        [5, 3],
        (int) => [int(3, 7), int(1, 6)],
        ([n, k]) => {
          const all = (n * (n + 1)) / 2;
          const rows = [all * k, (all - 1) * k, (all - 3) * k];
          return {
            explanation: {
              id: `row diisi 0 lagi di setiap putaran luar, sedangkan total terus menumpuk. row bernilai ${rows[0]}, ${rows[1]}, lalu ${rows[2]}. Karena itu total menjadi ${rows[0]}, ${rows[0] + rows[1]}, lalu ${rows[0] + rows[1] + rows[2]}. Loop dalam mulai dari i, bukan dari 1.`,
              en: `row is set to 0 again in every outer round, while total keeps adding up. row is ${rows[0]}, ${rows[1]} and then ${rows[2]}. So total becomes ${rows[0]}, ${rows[0] + rows[1]} and then ${rows[0] + rows[1] + rows[2]}. The inner loop starts at i, not at 1.`,
            },
            task: {
              type: "output",
              code: `total = 0
for i in range(1, 4):
    row = 0
    for j in range(i, ${n + 1}):
        row += j * ${k}
    total += row
    print(row, total)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-tracing-1-reverse-digits",
      prompt: fill,
      ...varying(
        [5, 1, 8],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `n % 10 mengambil digit terakhir, dan n //= 10 membuang digit itu. digit bernilai ${c}, ${b}, lalu ${a}, sehingga result tumbuh menjadi ${c}, ${c * 10 + b}, lalu ${c * 100 + b * 10 + a}. result lama digeser dengan dikali 10 sebelum ditambah.`,
            en: `n % 10 takes the last digit, and n //= 10 removes it. digit is ${c}, ${b} and then ${a}, so result grows to ${c}, ${c * 10 + b} and then ${c * 100 + b * 10 + a}. The old result is shifted by multiplying by 10 before adding.`,
          },
          task: {
            type: "trace",
            code: `n = ${a * 100 + b * 10 + c}
result = 0
while n > 0:
    digit = n % 10
    result = result * 10 + digit
    n //= 10
print(result)`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["digit", "result", "n"] },
              { line: 6, visit: 2, variables: ["digit", "result", "n"] },
              { line: 6, visit: 3, variables: ["digit", "result", "n"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-tracing-1-best-so-far",
      prompt: fill,
      ...varying(
        [5, 2],
        (int) => [int(2, 6), int(0, 4)],
        ([k, c]) => {
          const values = [1, 2, 3, 4, 5, 6].map((i) => (i * k + c) % 7);
          const at = (n: number) => values.indexOf(Math.max(...values.slice(0, n))) + 1;
          return {
            explanation: {
              id: `v berturut-turut bernilai ${values.join(", ")}. best dan best_at hanya berubah saat v lebih besar dari best. Setelah putaran 2, 4, dan 6, best adalah ${values[at(2) - 1]}, ${values[at(4) - 1]}, dan ${values[at(6) - 1]}, dengan best_at ${at(2)}, ${at(4)}, dan ${at(6)}.`,
              en: `v takes the values ${values.join(", ")}. best and best_at only change when v is larger than best. After rounds 2, 4 and 6, best is ${values[at(2) - 1]}, ${values[at(4) - 1]} and ${values[at(6) - 1]}, with best_at ${at(2)}, ${at(4)} and ${at(6)}.`,
            },
            task: {
              type: "trace",
              code: `best = -1
best_at = 0
checked = 0
for i in range(1, 7):
    v = (i * ${k} + ${c}) % 7
    if v > best:
        best = v
        best_at = i
    checked += 1
print(best, best_at, checked)`,
              checkpoints: [
                { line: 9, visit: 2, variables: ["v", "best", "best_at"] },
                { line: 9, visit: 4, variables: ["v", "best", "best_at"] },
                { line: 9, visit: 6, variables: ["v", "best", "best_at"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-tracing-1-condition-checks",
      prompt: {
        id: "Telusuri loop ini sampai selesai.",
        en: "Trace this loop until it ends.",
      },
      code: `x = 2
while x < 50:
    x = x * 3 - 1
print(x)`,
      choices: [
        {
          prompt: { id: "Berapa kali kondisi x < 50 diperiksa?", en: "How many times is the condition x < 50 checked?" },
          options: [
            { id: "5", en: "5" },
            { id: "4", en: "4" },
            { id: "3", en: "3" },
          ],
        },
        {
          prompt: { id: "Apa yang dicetak?", en: "What is printed?" },
          options: [
            { id: "41", en: "41" },
            { id: "122", en: "122" },
            { id: "50", en: "50" },
          ],
        },
      ],
      explanation: {
        id: "x berubah dari 2 ke 5, 14, 41, lalu 122. Isi loop berjalan 4 kali, tetapi kondisi diperiksa 5 kali karena pemeriksaan terakhir yang bernilai False juga dihitung. Loop tidak berhenti tepat di 50.",
        en: "x goes from 2 to 5, 14, 41 and then 122. The body runs 4 times, but the condition is checked 5 times, because the last check that is False counts too. The loop does not stop exactly at 50.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "python-tracing-1-counter-moved",
      prompt: {
        id: "Perhatikan bahwa isi loop juga mengubah i. Telusuri program ini.",
        en: "Note that the loop body changes i too. Trace this program.",
      },
      code: `count = 0
for i in range(7):
    count += 1
    if i % 3 == 0:
        i += 1
print(count, i)`,
      choices: [
        {
          prompt: { id: "count", en: "count" },
          options: [
            { id: "5", en: "5" },
            { id: "7", en: "7" },
            { id: "4", en: "4" },
          ],
        },
        {
          prompt: { id: "i setelah loop", en: "i after the loop" },
          options: [
            { id: "6", en: "6" },
            { id: "8", en: "8" },
            { id: "7", en: "7" },
          ],
        },
      ],
      explanation: {
        id: "for di Python mengambil nilai berikutnya dari range, bukan dari i yang kamu ubah. Jadi loop tetap berjalan 7 kali. Pada putaran terakhir i bernilai 6, lalu i += 1 membuatnya 7, dan nilai itu yang tersisa setelah loop.",
        en: "A for in Python takes the next value from range, not from the i that you changed. So the loop still runs 7 times. In the last round i is 6, then i += 1 makes it 7, and that value is what remains after the loop.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-tracing-1-steps-to-zero",
      prompt: {
        id: "Tulis steps_to_zero(n). Selama n lebih besar dari 0: jika n genap, bagi dua; jika ganjil, kurangi 1. Kembalikan banyaknya langkah. n adalah bilangan bulat ≥ 0. Untuk n = 0 hasilnya 0.",
        en: "Write steps_to_zero(n). While n is larger than 0: if n is even, halve it; if it is odd, subtract 1. Return the number of steps. n is a whole number ≥ 0. For n = 0 the result is 0.",
      },
      starter: `def steps_to_zero(n):
    pass`,
      solution: `def steps_to_zero(n):
    steps = 0
    while n > 0:
        if n % 2 == 0:
            n //= 2
        else:
            n -= 1
        steps += 1
    return steps`,
      explanation: {
        id: "Setiap putaran melakukan tepat satu operasi, jadi pakai if dan else, lalu tambah steps sekali. Dua if terpisah bisa melakukan dua operasi tetapi hanya menghitung satu.",
        en: "Every round does exactly one operation, so use if and else, then add to steps once. Two separate ifs could do two operations but count only one.",
      },
      task: {
        type: "code",
        tests: [
          { call: "steps_to_zero(12)", expected: "5" },
          { call: "steps_to_zero(7)", expected: "5" },
          { call: "steps_to_zero(0)", expected: "0", hidden: true },
          { call: "steps_to_zero(1)", expected: "1", hidden: true },
          { call: "steps_to_zero(64)", expected: "7", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-tracing-1-fix-bounce",
      prompt: {
        id: "Sebuah bola mulai di posisi 0 dan bergerak 1 per langkah. Ia berbalik arah setiap kali sampai di limit atau kembali di 0. bounce(steps, limit) mengembalikan posisinya setelah steps langkah, dengan steps ≥ 0 dan limit ≥ 1. Kode ini salah. Telusuri, lalu perbaiki.",
        en: "A ball starts at position 0 and moves 1 per step. It turns around every time it reaches limit or gets back to 0. bounce(steps, limit) returns its position after steps steps, with steps ≥ 0 and limit ≥ 1. This code is wrong. Trace it and fix it.",
      },
      starter: `def bounce(steps, limit):
    position = 0
    direction = 1
    for i in range(steps):
        position += direction
        if position == limit:
            direction = -direction
    return position`,
      solution: `def bounce(steps, limit):
    position = 0
    direction = 1
    for i in range(steps):
        position += direction
        if position == limit or position == 0:
            direction = -direction
    return position`,
      explanation: {
        id: "Kode awal hanya berbalik di limit, jadi setelah turun ia melewati 0 dan menjadi negatif. Kondisinya harus memeriksa kedua ujung. Kesalahan ini baru terlihat kalau langkahnya cukup banyak.",
        en: "The starting code only turns at limit, so on the way down it passes 0 and becomes negative. The condition has to check both ends. This mistake only shows when there are enough steps.",
      },
      task: {
        type: "code",
        tests: [
          { call: "bounce(3, 4)", expected: "3" },
          { call: "bounce(11, 4)", expected: "3" },
          { call: "bounce(0, 4)", expected: "0", hidden: true },
          { call: "bounce(8, 4)", expected: "0", hidden: true },
          { call: "bounce(7, 1)", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

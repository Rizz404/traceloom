import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "looping-2" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

export const looping2: LevelContent = {
  lesson: {
    level: "looping-2",
    sections: [
      {
        title: { id: "While: ulangi selama benar", en: "While: repeat as long as it is true" },
        body: {
          id: "Bayangkan kamu mengisi ember. Kamu melihat dulu apakah embernya sudah penuh. Kalau belum, kamu tuang satu gayung, lalu melihat lagi.\n\nLoop `while` sama. Ia hanya punya kondisi. Selama kondisinya benar, isinya diulang. Nilai awal kamu tulis sebelum loop, dan perubahan nilai kamu tulis sendiri di dalam isi.\n\nKondisi diperiksa hanya di awal setiap putaran. Jika kondisi menjadi salah di tengah isi, sisa isi tetap dijalankan. Jika tidak ada yang membuat kondisi salah atau menghentikan loop, loop tidak pernah selesai.",
          en: "Imagine you fill a bucket. First you look whether it is full. If not, you pour one scoop and look again.\n\nA `while` loop is the same. It only has a condition. As long as the condition is true, the body repeats. You write the starting value before the loop, and you change the value yourself inside the body.\n\nThe condition is checked only at the start of each turn. If it becomes false in the middle of the body, the rest of the body still runs. If nothing makes it false or stops the loop, the loop never ends.",
        },
      },
      {
        title: { id: "Nilai cetakan terakhir dan nilai akhir", en: "Last printed value and final value" },
        body: {
          id: "Di program ini, baris 3 mencetak `water` dulu, lalu baris 4 menaikkannya. Jadi output di dalam loop adalah `0`, `5`, dan `10`.\n\nSetelah mencetak 10, `water` menjadi 15. Kondisi di baris 2 diperiksa: 15 < 12 salah. Loop berhenti, dan baris 5 mencetak `15`.\n\nAngka terakhir yang dicetak di dalam loop adalah 10, tetapi nilai akhirnya 15. Nilai `water` juga boleh melewati 12, karena kondisi tidak memotong putaran yang sedang berjalan. Coba tukar baris 3 dan 4: outputnya menjadi `5`, `10`, `15`, lalu `15`.",
          en: "In this program, line 3 prints `water` first, and then line 4 raises it. So the output inside the loop is `0`, `5` and `10`.\n\nAfter printing 10, `water` becomes 15. The condition on line 2 is checked: 15 < 12 is false. The loop stops, and line 5 prints `15`.\n\nThe last number printed inside the loop is 10, but the final value is 15. `water` can also pass 12, because the condition does not cut off a turn that is running. Try swapping lines 3 and 4: the output becomes `5`, `10`, `15` and then `15`.",
        },
        code: `water = 0
while water < 12:
    print(water)
    water += 5
print(water)`,
      },
      {
        title: { id: "Pengganti do-while: while True dan break", en: "Instead of do-while: while True and break" },
        body: {
          id: "Beberapa bahasa punya loop do-while, yang menjalankan isi dulu lalu memeriksa kondisi di bawah. Python tidak punya bentuk itu. Gantinya adalah `while True` dengan `if` dan `break` di bagian bawah isi. Isinya selalu berjalan minimal sekali.\n\n`break` menghentikan loop saat itu juga. Baris setelah `break` di dalam loop dilewati, dan kondisi `while` tidak diperiksa lagi. Perubahan yang sudah terjadi tidak dibatalkan. Perhatikan arahnya: di sini kamu menulis kapan loop berhenti, bukan kapan ia lanjut.\n\nDi program di bawah, `print` ada sebelum `break`, jadi outputnya `1`, `2`, `3`, lalu `End 3`. Saat `n` bernilai 3, angka itu sempat dicetak sebelum loop berhenti.",
          en: "Some languages have a do-while loop, which runs the body first and checks a condition at the bottom. Python has no such form. The equivalent is `while True` with an `if` and a `break` at the bottom of the body. The body always runs at least once.\n\n`break` stops the loop right away. The lines after `break` inside the loop are skipped, and the `while` condition is not checked again. Changes that already happened are not undone. Mind the direction: here you write when the loop stops, not when it goes on.\n\nIn the program below, the `print` comes before the `break`, so the output is `1`, `2`, `3` and then `End 3`. When `n` is 3, it gets printed before the loop stops.",
        },
        code: `n = 0
while True:
    n += 1
    print(n)
    if n == 3:
        break
print("End", n)`,
      },
      {
        title: { id: "Pindahkan print ke bawah break", en: "Move the print below break" },
        body: {
          id: "Ini program yang sama dengan satu perubahan: `print(n)` pindah ke bawah `if`.\n\nSekarang saat `n` bernilai 3, `break` di baris 5 berjalan lebih dulu. Baris 6 tidak sempat dijalankan. Outputnya `1`, `2`, lalu `End 3`.\n\nNilai akhir `n` tetap 3 di kedua program. Yang berbeda hanya apa yang sempat dicetak. Lakukan trace baris demi baris.",
          en: "This is the same program with one change: `print(n)` moved below the `if`.\n\nNow when `n` is 3, the `break` on line 5 runs first. Line 6 never gets its turn. The output is `1`, `2` and then `End 3`.\n\n`n` ends at 3 in both programs. Only what got printed differs. Trace line by line.",
        },
        code: `n = 0
while True:
    n += 1
    if n == 3:
        break
    print(n)
print("End", n)`,
      },
      {
        title: { id: "Continue di for dan while", en: "Continue in for and while" },
        body: {
          id: "`continue` tidak menghentikan loop. Ia hanya melewati sisa isi pada putaran itu, lalu lanjut ke putaran berikutnya.\n\nPada `for`, loop sendiri yang mengambil nilai berikutnya, jadi `continue` aman. Program di bawah mencetak `1`, `2`, dan `4`, karena 3 dilewati.\n\nPada `while`, `continue` langsung menuju kondisi. Jika `i += 1` ditulis di bawah `continue`, baris itu ikut terlewati, `i` tidak berubah, dan loop tidak pernah selesai. Naikkan `i` sebelum `continue`.",
          en: "`continue` does not stop the loop. It only skips the rest of the body in that turn, and then goes to the next turn.\n\nIn a `for` loop, the loop itself takes the next value, so `continue` is safe. The program below prints `1`, `2` and `4`, because 3 is skipped.\n\nIn a `while` loop, `continue` goes straight to the condition. If `i += 1` is written below the `continue`, that line is skipped too, `i` does not change, and the loop never ends. Raise `i` before the `continue`.",
        },
        code: `for i in range(1, 5):
    if i == 3:
        continue
    print(i)`,
      },
      {
        title: { id: "Else milik loop", en: "The else of a loop" },
        body: {
          id: "Di Python, loop boleh punya `else`. Blok itu berjalan jika loop selesai tanpa `break`. Bacalah sebagai \"kalau tidak ada break\".\n\nProgram di bawah mencari kelipatan 4 di antara 5, 6, dan 7. Tidak ada, jadi `break` tidak pernah berjalan dan baris 6 mencetak `Not found`. Jika `range(5, 8)` diganti `range(5, 10)`, angka 8 ditemukan. Outputnya menjadi `Found 8`, dan `else` dilewati.\n\nPerhatikan indentasinya. `else` di baris 5 sejajar dengan `for`, bukan dengan `if`. Jika kamu menjorokkannya sejajar `if`, `Not found` akan dicetak untuk setiap angka yang tidak cocok.",
          en: "In Python a loop may have an `else`. That block runs if the loop ends without a `break`. Read it as \"if there was no break\".\n\nThe program below looks for a multiple of 4 among 5, 6 and 7. There is none, so `break` never runs and line 6 prints `Not found`. If you change `range(5, 8)` to `range(5, 10)`, the number 8 is found. The output becomes `Found 8`, and the `else` is skipped.\n\nMind the indentation. The `else` on line 5 lines up with `for`, not with `if`. If you indent it to match the `if`, `Not found` is printed for every number that does not match.",
        },
        code: `for n in range(5, 8):
    if n % 4 == 0:
        print("Found", n)
        break
else:
    print("Not found")`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "`while` memeriksa dulu. `while True` dengan `break` di bawah menjalankan isi dulu. `break` keluar dari loop dan melewati `else` milik loop. `continue` hanya melewati sisa putaran.\n\nSaat membaca loop, tanyakan: kapan kondisi diperiksa, baris mana yang sudah jalan sebelum `break` atau `continue`, dan berapa nilai variabel setelah loop. Jangan menebak nilai akhir dari output terakhir.",
          en: "`while` checks first. `while True` with a `break` at the bottom runs the body first. `break` leaves the loop and skips the `else` of the loop. `continue` only skips the rest of the turn.\n\nWhen you read a loop, ask: when is the condition checked, which lines ran before the `break` or `continue`, and what is the variable after the loop. Do not guess the final value from the last output.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-looping-2-countdown",
      prompt: predict,
      explanation: {
        id: "Saat n bernilai 2, angka 2 dicetak lalu n turun menjadi 0. Kondisi n > 0 kini salah, jadi loop selesai. print terakhir mencetak nilai n setelah loop, yaitu 0, bukan angka terakhir yang dicetak di dalam loop.",
        en: "When n is 2, the loop prints 2 and n drops to 0. The condition n > 0 is now false, so the loop ends. The last print shows n after the loop, which is 0, not the last number printed inside it.",
      },
      task: {
        type: "output",
        code: `n = 6
while n > 0:
    print(n)
    n -= 2
print("End", n)`,
      },
    },
    {
      ...base,
      id: "python-looping-2-check-at-bottom",
      prompt: predict,
      explanation: {
        id: "Pemeriksaan ada di bawah, jadi isi loop berjalan sekali walaupun k sudah 9 sejak awal. k menjadi 12 dan dicetak, lalu 12 >= 9 benar sehingga break menghentikan loop. print di luar loop mencetak 12 sekali lagi.",
        en: "The check is at the bottom, so the body runs once even though k is already 9 at the start. k becomes 12 and is printed, then 12 >= 9 is true and break stops the loop. The print outside the loop shows 12 once more.",
      },
      task: {
        type: "output",
        code: `k = 9
while True:
    k += 3
    print(k)
    if k >= 9:
        break
print(k)`,
      },
    },
    {
      ...base,
      id: "python-looping-2-break-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Saat i menjadi 5, break menghentikan loop sebelum baris 7. Jadi 5 tidak pernah ditambahkan dan total tetap 1 + 2 + 3 + 4 = 10. Perubahan i menjadi 5 tidak dibatalkan.",
        en: "When i becomes 5, break ends the loop before line 7. So 5 is never added and total stays at 1 + 2 + 3 + 4 = 10. The change of i to 5 is not undone.",
      },
      task: {
        type: "trace",
        code: `total = 0
i = 0
while i < 8:
    i += 1
    if i == 5:
        break
    total += i`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["i", "total"] },
          { line: 7, visit: 4, variables: ["i", "total"] },
          { line: 6, visit: 1, variables: ["i", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-2-stuck",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `i = 0
while i < 4:
    if i == 2:
        continue
    print(i)
    i += 1`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 0, 1, dan 3, lalu selesai", en: "Prints 0, 1 and 3, then ends" },
            { id: "Mencetak 0 dan 1, lalu selesai", en: "Prints 0 and 1, then ends" },
            { id: "Mencetak 0 dan 1, lalu tidak pernah selesai", en: "Prints 0 and 1, then never ends" },
            { id: "Mencetak 0, 1, 2, dan 3, lalu selesai", en: "Prints 0, 1, 2 and 3, then ends" },
          ],
        },
      ],
      explanation: {
        id: "Saat i bernilai 2, continue kembali ke pemeriksaan kondisi dan melewati i += 1. Nilai i tetap 2 selamanya, jadi loop tidak pernah selesai. Dengan for i in range(4), loop sendiri yang mengambil nilai berikutnya, sehingga hasilnya 0, 1, dan 3.",
        en: "When i is 2, continue jumps back to the condition and skips i += 1. i stays 2 forever, so the loop never ends. With for i in range(4), the loop itself takes the next value, so the result would be 0, 1 and 3.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-looping-2-first-odd",
      prompt: {
        id: "xs adalah list bilangan bulat, yaitu daftar nilai. first_odd harus mengembalikan bilangan ganjil pertama di xs, atau None jika tidak ada. Kode ini mengembalikan yang terakhir. Perbaiki.",
        en: "xs is a list, which is a series of values, and holds whole numbers. first_odd must return the first odd number in xs, or None when there is none. This code returns the last one. Fix it.",
      },
      starter: `def first_odd(xs):
    found = None
    for x in xs:
        if x % 2 == 1:
            found = x
    return found`,
      solution: `def first_odd(xs):
    for x in xs:
        if x % 2 == 1:
            return x
    return None`,
      explanation: {
        id: "Loop asli terus berjalan setelah menemukan bilangan ganjil, sehingga found tertimpa. Berhenti begitu ketemu, dengan return atau break.",
        en: "The original loop keeps going after it finds an odd number, so found is overwritten. Stop as soon as one is found, with return or break.",
      },
      task: {
        type: "code",
        tests: [
          { call: "first_odd([2, 7, 9])", expected: "7" },
          { call: "first_odd([4, 8])", expected: "None" },
          { call: "first_odd([])", expected: "None", hidden: true },
          { call: "first_odd([5, 3])", expected: "5", hidden: true },
          { call: "first_odd([-3, 4, 1])", expected: "-3", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-2-count-digits",
      prompt: {
        id: "Tulis count_digits(n) yang mengembalikan banyaknya digit bilangan bulat n, dengan n ≥ 0. Angka 0 punya satu digit. Gunakan loop, bukan str().",
        en: "Write count_digits(n), which returns how many digits the whole number n has, with n ≥ 0. The number 0 has one digit. Use a loop, not str().",
      },
      starter: `def count_digits(n):
    pass`,
      solution: `def count_digits(n):
    count = 0
    while True:
        count += 1
        n //= 10
        if n == 0:
            break
    return count`,
      explanation: {
        id: "Setiap pembagian bulat dengan 10 membuang satu digit. Pemeriksaan di bawah cocok karena angka 0 tetap memiliki satu digit, sehingga isinya perlu berjalan minimal sekali. Dengan while n > 0 saja, hasil untuk 0 menjadi 0.",
        en: "Each floor division by 10 drops one digit. A check at the bottom fits because the number 0 still has one digit, so the body has to run at least once. With only while n > 0, the result for 0 would be 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_digits(8)", expected: "1" },
          { call: "count_digits(40213)", expected: "5" },
          { call: "count_digits(0)", expected: "1", hidden: true },
          { call: "count_digits(1000)", expected: "4", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-2-change-then-print",
      prompt: predict,
      ...varying(
        [2, 5, 16],
        (int) => [int(0, 4), int(3, 6), int(12, 20)],
        ([start, step, limit]) => {
          const last = start + Math.ceil((limit - start) / step) * step;
          return {
            explanation: {
              id: `n diubah dulu baru dicetak, jadi ${start} tidak pernah muncul dan angka pertama adalah ${start + step}. Angka ${last} sudah tidak kurang dari ${limit}, tetapi tetap dicetak karena kondisi baru diperiksa sesudahnya.`,
              en: `n is changed first and printed after, so ${start} never appears and the first number is ${start + step}. ${last} is no longer below ${limit}, but it is still printed because the condition is only checked afterwards.`,
            },
            task: {
              type: "output",
              code: `n = ${start}
while n < ${limit}:
    n += ${step}
    print(n)
print("End", n)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-2-around-break",
      prompt: predict,
      ...varying(
        [2, 3],
        (int) => [int(0, 9), int(2, 4)],
        ([start, turns]) => {
          const stop = start + turns;
          return {
            explanation: {
              id: `Saat n bernilai ${stop}, print Before masih dijalankan karena ada di atas break. print After ada di bawahnya, jadi After ${stop} tidak pernah dicetak.`,
              en: `When n is ${stop}, the Before print still runs because it is above the break. The After print is below it, so After ${stop} is never printed.`,
            },
            task: {
              type: "output",
              code: `n = ${start}
while True:
    n += 1
    print("Before", n)
    if n == ${stop}:
        break
    print("After", n)
print("End", n)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-2-halving",
      prompt: predict,
      ...varying(
        [53],
        (int) => [int(20, 120)],
        ([start]) => {
          const values: number[] = [];
          for (let n = start; n > 1; ) values.push((n = Math.trunc(n / 2)));
          return {
            explanation: {
              id: `n //= 2 membagi n dengan 2 lalu membuang sisanya, sehingga nilainya ${values.join(", ")}. Saat n menjadi 1, kondisi n > 1 salah. Jadi ada ${values.length} putaran.`,
              en: `n //= 2 halves n and drops the remainder, so it takes ${values.join(", ")}. When n becomes 1, the condition n > 1 is false. So there are ${values.length} turns.`,
            },
            task: {
              type: "output",
              code: `n = ${start}
steps = 0
while n > 1:
    n //= 2
    steps += 1
    print(n)
print("Steps", steps)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-2-skip-even",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [4, 6],
        (int) => [int(0, 9), int(5, 8)],
        ([start, limit]) => ({
          explanation: {
            id: `i dinaikkan sebelum continue, jadi loop tetap maju. Untuk i genap, total tidak berubah. Yang ditambahkan ke ${start} hanya angka ganjil sampai ${limit}.`,
            en: `i is raised before the continue, so the loop still moves on. For an even i, total does not change. Only the odd numbers up to ${limit} are added to ${start}.`,
          },
          task: {
            type: "trace",
            code: `total = ${start}
i = 0
while i < ${limit}:
    i += 1
    if i % 2 == 0:
        continue
    total += i
print(total)`,
            checkpoints: [
              { line: 7, visit: 2, variables: ["i", "total"] },
              { line: 6, visit: 2, variables: ["i", "total"] },
              { line: 7, visit: 3, variables: ["i", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-looping-2-moving-together",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 19],
        (int) => [int(0, 5), int(14, 24)],
        ([low, high]) => {
          const turns = Math.ceil((high - low) / 5);
          return {
            explanation: {
              id: `Kondisi membandingkan dua variabel yang sama-sama berubah. Jaraknya berkurang 5 setiap putaran, dari ${high - low}, sehingga loop berhenti setelah ${turns} putaran dengan low ${low + 3 * turns} dan high ${high - 2 * turns}.`,
              en: `The condition compares two variables that both change. The gap shrinks by 5 on every turn, starting at ${high - low}, so the loop stops after ${turns} turns with low at ${low + 3 * turns} and high at ${high - 2 * turns}.`,
            },
            task: {
              type: "trace",
              code: `low = ${low}
high = ${high}
while low < high:
    low += 3
    high -= 2
print(low, high)`,
              checkpoints: [
                { line: 5, visit: 1, variables: ["low", "high"] },
                { line: 5, visit: 2, variables: ["low", "high"] },
                { line: 6, visit: 1, variables: ["low", "high"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-2-jumps-over",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `n = 0
while n != 10:
    n += 3
print("Done", n)`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak Done 9", en: "Prints Done 9" },
            { id: "Tidak pernah selesai dan tidak mencetak apa pun", en: "Never ends and prints nothing" },
            { id: "Mencetak Done 12", en: "Prints Done 12" },
            { id: "Mencetak Done 10", en: "Prints Done 10" },
          ],
        },
      ],
      explanation: {
        id: "n bernilai 0, 3, 6, 9, 12, dan seterusnya. Angka 10 terlewati, jadi n != 10 selalu benar. Kondisi n < 10 akan menghentikan loop ini.",
        en: "n takes 0, 3, 6, 9, 12 and so on. 10 is jumped over, so n != 10 is always true. The condition n < 10 would stop this loop.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-looping-2-which-else",
      prompt: { id: "Perhatikan else milik loop. Apa yang dicetak?", en: "Look at the else of each loop. What is printed?" },
      code: `for a in range(2, 9, 2):
    if a == 4:
        continue
else:
    print("A")
for b in range(1, 6):
    if b == 3:
        break
else:
    print("B")`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "Hanya B", en: "Only B" },
            { id: "A lalu B", en: "A and then B" },
            { id: "Hanya A", en: "Only A" },
            { id: "Tidak ada yang dicetak", en: "Nothing is printed" },
          ],
        },
      ],
      explanation: {
        id: "else dilewati hanya kalau loopnya berhenti karena break. Loop pertama hanya memakai continue, jadi A dicetak. Loop kedua berhenti dengan break saat b bernilai 3, jadi B tidak dicetak.",
        en: "The else is skipped only when its loop stops because of break. The first loop only uses continue, so A is printed. The second loop stops with break when b is 3, so B is not printed.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-looping-2-days-to-save",
      prompt: {
        id: "Kamu menabung 1 pada hari pertama, 2 pada hari kedua, 3 pada hari ketiga, dan seterusnya. Tulis days_to_save(goal) yang mengembalikan banyaknya hari sampai total tabungan minimal goal. goal adalah bilangan bulat ≥ 0. Untuk goal 0, kembalikan 0.",
        en: "You save 1 on the first day, 2 on the second day, 3 on the third day, and so on. Write days_to_save(goal), which returns how many days it takes until the total savings are at least goal. goal is a whole number ≥ 0. Return 0 for goal 0.",
      },
      starter: `def days_to_save(goal):
    pass`,
      solution: `def days_to_save(goal):
    day = 0
    total = 0
    while total < goal:
        day += 1
        total += day
    return day`,
      explanation: {
        id: "Banyaknya putaran belum diketahui, jadi while cocok. Ulangi selama total < goal. Karena kondisi diperiksa dulu, goal 0 langsung menghasilkan 0.",
        en: "The number of turns is not known in advance, so while fits. Repeat while total < goal. The condition is checked first, so a goal of 0 gives 0 at once.",
      },
      task: {
        type: "code",
        tests: [
          { call: "days_to_save(10)", expected: "4" },
          { call: "days_to_save(11)", expected: "5" },
          { call: "days_to_save(0)", expected: "0", hidden: true },
          { call: "days_to_save(1)", expected: "1", hidden: true },
          { call: "days_to_save(100)", expected: "14", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-2-stop-at-zero",
      prompt: {
        id: "xs adalah list, yaitu daftar angka, dan for x in xs membacanya satu per satu. sum_before_zero harus menjumlahkan angka sampai bertemu 0 pertama. Angka setelah 0 itu tidak dihitung. Jika tidak ada 0, semua dijumlahkan. List kosong menghasilkan 0. Perbaiki.",
        en: "xs is a list, which is a series of numbers, and for x in xs reads them one by one. sum_before_zero must add the numbers up to the first 0. Numbers after that 0 do not count. Without a 0, all are added. An empty list gives 0. Fix it.",
      },
      starter: `def sum_before_zero(xs):
    total = 0
    for x in xs:
        if x == 0:
            continue
        total += x
    return total`,
      solution: `def sum_before_zero(xs):
    total = 0
    for x in xs:
        if x == 0:
            break
        total += x
    return total`,
      explanation: {
        id: "continue hanya melewati angka 0 itu, lalu loop tetap membaca angka sesudahnya. break menghentikan loop, sehingga sisanya tidak pernah dibaca.",
        en: "continue only skips that 0, and the loop still reads the numbers after it. break stops the loop, so the rest is never read.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sum_before_zero([3, 4, 0, 5])", expected: "7" },
          { call: "sum_before_zero([2, 5])", expected: "7" },
          { call: "sum_before_zero([])", expected: "0", hidden: true },
          { call: "sum_before_zero([0, 8])", expected: "0", hidden: true },
          { call: "sum_before_zero([-2, 6, 0, 0, 1])", expected: "4", hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";

const base = { version: 1, level: "conditional-2" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional2: LevelContent = {
  lesson: {
    level: "conditional-2",
    sections: [
      {
        title: { id: "Pemeriksaan bertingkat", en: "Checks inside checks" },
        body: {
          id: "Di bandara, petugas memeriksa tiket dulu. Hanya orang yang punya tiket yang sampai ke pemeriksaan bagasi. Orang tanpa tiket tidak pernah ditanya soal bagasi.\n\n`if` di dalam `if` bekerja seperti itu. Kondisi dalam hanya diperiksa kalau program masuk ke blok luar. Kalau kondisi luar salah, seluruh isi blok luar dilewati, termasuk semua `else` di dalamnya.\n\n`else` berpasangan dengan `if` yang jarak menjoroknya sama. Pada contoh, `else` di baris 6 milik `if` di baris 4, dan `else` di baris 8 milik `if` di baris 3.\n\n`has_ticket` bernilai `False`. Baris 3 salah, jadi program lompat ke `else` di baris 8 dan mencetak Buy a ticket. `bag_weight` tidak pernah diperiksa.",
          en: "At an airport, staff check your ticket first. Only people with a ticket reach the baggage check. Someone without a ticket is never asked about bags.\n\nAn `if` inside an `if` works like that. The inner condition is checked only when the program enters the outer block. When the outer condition is false, everything inside the outer block is skipped, including every `else` in it.\n\nAn `else` belongs to the `if` with the same indentation. In the example, the `else` on line 6 belongs to the `if` on line 4, and the `else` on line 8 belongs to the `if` on line 3.\n\n`has_ticket` is `False`. Line 3 is false, so the program jumps to the `else` on line 8 and prints Buy a ticket. `bag_weight` is never checked.",
        },
        code: `has_ticket = False
bag_weight = 30
if has_ticket:
    if bag_weight > 20:
        print("Pay extra")
    else:
        print("Board")
else:
    print("Buy a ticket")`,
      },
      {
        title: { id: "and, or, dan not", en: "and, or and not" },
        body: {
          id: "`and` membuat kondisi benar kalau kedua sisi benar. `or` cukup dengan salah satu sisi benar. `not` membalik benar menjadi salah, dan sebaliknya.\n\nUrutan hitungnya adalah `not` dulu, lalu `and`, lalu `or`. Jadi `a or b and c` dibaca sebagai `a or (b and c)`. Pakai tanda kurung kalau kamu ingin urutan lain, atau kalau ingin kodenya mudah dibaca.\n\nProgram juga berhenti lebih awal. Pada `and`, kalau sisi kiri salah, sisi kanan tidak dihitung. Pada `or`, kalau sisi kiri benar, sisi kanan tidak dihitung.",
          en: "`and` makes a condition true when both sides are true. `or` needs only one true side. `not` turns true into false, and the other way around.\n\nThe order is `not` first, then `and`, then `or`. So `a or b and c` is read as `a or (b and c)`. Use parentheses when you want another order, or when you want the code to be easy to read.\n\nThe program also stops early. With `and`, when the left side is false, the right side is not evaluated. With `or`, when the left side is true, the right side is not evaluated.",
        },
        code: `a = True
b = False
c = False
print(a or b and c)
print((a or b) and c)
print(not a or b)
print(not (a and b))`,
      },
      {
        title: { id: "Hukum De Morgan dan rentang", en: "De Morgan's laws and ranges" },
        body: {
          id: "Membalik kondisi gabungan punya aturan. `not (a and b)` sama dengan `not a or not b`. `not (a or b)` sama dengan `not a and not b`. Setiap bagian dibalik, lalu `and` dan `or` ditukar.\n\nPerbandingan juga punya kebalikan. Untuk angka biasa, kebalikan `x > 10` adalah `x <= 10`, dan kebalikan `x == 3` adalah `x != 3`.\n\nIni berguna untuk rentang. `10 <= x <= 20` berarti `x >= 10 and x <= 20`. Kebalikannya, di luar rentang, adalah `x < 10 or x > 20`.\n\nPada program di bawah, `x` bernilai 25, jadi ada di luar rentang. Baris 2 mencetak `False`, sedangkan baris 3 dan 4 sama-sama mencetak `True`.",
          en: "Negating a combined condition follows a rule. `not (a and b)` equals `not a or not b`. `not (a or b)` equals `not a and not b`. Negate each part, then swap `and` and `or`.\n\nComparisons have opposites too. For ordinary numbers, the opposite of `x > 10` is `x <= 10`, and the opposite of `x == 3` is `x != 3`.\n\nThis is useful for ranges. `10 <= x <= 20` means `x >= 10 and x <= 20`. The opposite, outside the range, is `x < 10 or x > 20`.\n\nIn the program below, `x` is 25, so it is outside the range. Line 2 prints `False`, while lines 3 and 4 both print `True`.",
        },
        code: `x = 25
print(10 <= x <= 20)
print(not (10 <= x <= 20))
print(x < 10 or x > 20)`,
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Baris 3 memeriksa `balance >= 50 and not is_locked`. Keduanya benar, jadi program masuk. Baris 4 mengurangi `balance` dari 65 menjadi 15.\n\nBaris 5 adalah kondisi dalam. Ia memakai nilai baru, yaitu 15, jadi `balance < 20` benar dan `is_locked` menjadi `True`.\n\nBaris 7 ada di luar blok. Nilai `is_locked` sekarang `True`, sehingga `not is_locked` salah. Kondisi `balance >= 10 and not is_locked` salah, dan yang dicetak adalah Stop 15.",
          en: "Line 3 checks `balance >= 50 and not is_locked`. Both are true, so the program enters. Line 4 lowers `balance` from 65 to 15.\n\nLine 5 is the inner condition. It uses the new value, 15, so `balance < 20` is true and `is_locked` becomes `True`.\n\nLine 7 is outside the block. `is_locked` is now `True`, so `not is_locked` is false. The condition `balance >= 10 and not is_locked` is false, and Stop 15 is printed.",
        },
        code: `balance = 65
is_locked = False
if balance >= 50 and not is_locked:
    balance = balance - 50
    if balance < 20:
        is_locked = True
if balance >= 10 and not is_locked:
    print("Go", balance)
else:
    print("Stop", balance)`,
      },
      {
        title: { id: "Kesalahan dan daftar periksa", en: "Mistakes and checklist" },
        body: {
          id: "Jebakan yang sering muncul: `if day == \"Sat\" or \"Sun\":` selalu benar. Python membacanya sebagai `(day == \"Sat\") or \"Sun\"`, dan teks `\"Sun\"` tidak kosong, jadi dianggap benar. Tulis `day == \"Sat\" or day == \"Sun\"`, atau `day in (\"Sat\", \"Sun\")`.\n\nKesalahan lain: melewatkan satu `not`, lupa tanda kurung saat mencampur `and` dan `or`, dan memakai nilai lama setelah sebuah blok mengubahnya.\n\nSaat menelusuri, hitung setiap bagian kondisi menjadi benar atau salah dulu, lalu gabungkan. Lihat jarak menjoroknya untuk tahu `else` itu milik `if` yang mana. Setelah blok selesai, catat nilai terbaru sebelum membaca baris berikutnya.",
          en: "A trap that appears often: `if day == \"Sat\" or \"Sun\":` is always true. Python reads it as `(day == \"Sat\") or \"Sun\"`, and the text `\"Sun\"` is not empty, so it counts as true. Write `day == \"Sat\" or day == \"Sun\"`, or `day in (\"Sat\", \"Sun\")`.\n\nOther mistakes: missing one `not`, forgetting parentheses when mixing `and` and `or`, and using an old value after a block has changed it.\n\nWhen you trace, turn each part of a condition into true or false first, then combine them. Look at the indentation to see which `if` an `else` belongs to. After a block ends, write down the latest values before reading the next line.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-conditional-2-cinema",
      prompt: predict,
      explanation: {
        id: "age >= 12 benar, jadi program masuk ke blok luar. Di dalamnya age >= 18 salah sehingga Teen dicetak. has_ticket bernilai False, jadi not has_ticket benar dan Buy ticket juga dicetak. else di baris 10 sejajar dengan if di baris 3, jadi dilewati. Next berada di luar semua blok.",
        en: "age >= 12 is true, so the program enters the outer block. Inside it age >= 18 is false, so Teen is printed. has_ticket is False, so not has_ticket is true and Buy ticket is printed too. The else on line 10 lines up with the if on line 3, so it is skipped. Next is outside every block.",
      },
      task: {
        type: "output",
        code: `age = 15
has_ticket = False
if age >= 12:
    if age >= 18:
        print("Adult")
    else:
        print("Teen")
    if not has_ticket:
        print("Buy ticket")
else:
    print("Child")
print("Next")`,
      },
    },
    {
      ...base,
      id: "python-conditional-2-de-morgan",
      prompt: {
        id: "Kondisi mana yang selalu bernilai sama dengan kondisi pada kode ini? speed adalah bilangan bulat.",
        en: "Which condition always has the same value as the one in this code? speed is a whole number.",
      },
      code: "not (speed < 10 or speed > 20)",
      choices: [
        {
          prompt: { id: "Kondisi yang setara", en: "Equivalent condition" },
          options: [
            { id: "speed >= 10 or speed <= 20", en: "speed >= 10 or speed <= 20" },
            { id: "10 < speed < 20", en: "10 < speed < 20" },
            { id: "not speed < 10 or speed > 20", en: "not speed < 10 or speed > 20" },
            { id: "10 <= speed <= 20", en: "10 <= speed <= 20" },
          ],
        },
      ],
      explanation: {
        id: "Menurut hukum De Morgan, not (A or B) sama dengan not A and not B. Kebalikan speed < 10 adalah speed >= 10, dan kebalikan speed > 20 adalah speed <= 20. Digabung dengan and, hasilnya 10 <= speed <= 20, termasuk 10 dan 20. Kesalahan yang umum adalah membiarkan or, yang membuat kondisinya selalu benar.",
        en: "By De Morgan's law, not (A or B) equals not A and not B. The opposite of speed < 10 is speed >= 10, and the opposite of speed > 20 is speed <= 20. Joined with and, that is 10 <= speed <= 20, including 10 and 20. A common mistake is to keep or, which makes the condition always true.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-conditional-2-stock",
      prompt: fill,
      explanation: {
        id: "Pesanan 9 lebih besar dari stok 4, jadi sent menjadi 4 dan stock menjadi 0. Setelah blok, left memakai nilai sent yang terbaru, yaitu 9 - 4 = 5. reorder bernilai True karena stock == 0 sudah benar, walaupun left > 5 salah.",
        en: "The order of 9 is larger than the stock of 4, so sent becomes 4 and stock becomes 0. After the block, left uses the latest sent, so 9 - 4 = 5. reorder is True because stock == 0 is true, even though left > 5 is false.",
      },
      task: {
        type: "trace",
        code: `stock = 4
order = 9
sent = 0
if order > 0 and stock > 0:
    if order > stock:
        sent = stock
    else:
        sent = order
    stock = stock - sent
left = order - sent
reorder = stock == 0 or left > 5`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["stock", "sent"] },
          { line: 9, visit: 1, variables: ["stock", "sent"] },
          { line: 11, visit: 1, variables: ["left", "reorder"] },
        ],
      },
    },
    {
      ...base,
      id: "python-conditional-2-shop",
      prompt: predict,
      explanation: {
        id: "and dihitung sebelum or, jadi kondisi pertama benar lewat is_open saja. Pada kondisi kedua, tanda kurung membuat not is_late wajib benar, padahal salah. Kondisi ketiga benar karena kedua bagian di dalam kurung salah. Kondisi terakhir dibaca sebagai (day == \"Sat\") or \"Sun\", dan teks \"Sun\" dianggap benar, jadi Weekend dicetak walaupun day adalah \"Mon\".",
        en: "and is evaluated before or, so the first condition is true through is_open alone. In the second one the parentheses make not is_late required, and it is false. The third is true because both parts inside the parentheses are false. The last one is read as (day == \"Sat\") or \"Sun\", and the text \"Sun\" counts as true, so Weekend is printed even though day is \"Mon\".",
      },
      task: {
        type: "output",
        code: `is_open = True
has_key = False
is_late = True
day = "Mon"
if is_open or has_key and not is_late:
    print("Enter")
if (is_open or has_key) and not is_late:
    print("Browse")
if not (has_key or not is_late):
    print("Hurry")
if day == "Sat" or "Sun":
    print("Weekend")`,
      },
    },
    {
      ...base,
      id: "python-conditional-2-gate",
      prompt: fill,
      explanation: {
        id: "Blok pertama dilewati karena lives > 1 salah, jadi kondisi di dalamnya tidak pernah diperiksa. Blok kedua berjalan, sehingga coins menjadi 5 dan lives menjadi 2. Pada blok terakhir coins >= 10 salah, tetapi lives == 2 benar, jadi gate menjadi True.",
        en: "The first block is skipped because lives > 1 is false, so the condition inside it is never checked. The second block runs, so coins becomes 5 and lives becomes 2. In the last block coins >= 10 is false but lives == 2 is true, so gate becomes True.",
      },
      task: {
        type: "trace",
        code: `coins = 15
lives = 1
gate = False
if lives > 1:
    if coins >= 10:
        coins = 0
if coins >= 10 and not lives > 2:
    coins = coins - 10
    lives = lives + 1
if lives > 1:
    if coins >= 10 or lives == 2:
        gate = True`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["coins", "lives"] },
          { line: 9, visit: 1, variables: ["coins", "lives"] },
          { line: 12, visit: 1, variables: ["coins", "lives", "gate"] },
        ],
      },
    },
    {
      ...base,
      id: "python-conditional-2-can-ride",
      prompt: {
        id: "Lengkapi can_ride(height, with_adult, is_closed). Hasilnya True jika wahana tidak tutup, dan tinggi orang itu minimal 140, atau tingginya minimal 110 dan ia datang bersama orang dewasa. Selain itu False. height adalah bilangan bulat positif. with_adult dan is_closed adalah boolean.",
        en: "Complete can_ride(height, with_adult, is_closed). It returns True when the ride is not closed, and the person is at least 140 tall, or is at least 110 tall and comes with an adult. Otherwise it returns False. height is a positive whole number. with_adult and is_closed are booleans.",
      },
      starter: `def can_ride(height, with_adult, is_closed):
    return height >= 140`,
      solution: `def can_ride(height, with_adult, is_closed):
    return not is_closed and (height >= 140 or height >= 110 and with_adult)`,
      explanation: {
        id: "Wahana yang tutup berlaku untuk semua orang, jadi not is_closed digabung dengan and ke seluruh syarat tinggi. Tanda kurung di sekitar bagian or wajib ada. Tanpa kurung, orang yang datang bersama orang dewasa masih bisa lolos saat wahana tutup.",
        en: "A closed ride applies to everyone, so not is_closed is joined with and to the whole height rule. The parentheses around the or part are required. Without them, someone who comes with an adult could still get in while the ride is closed.",
      },
      task: {
        type: "code",
        tests: [
          { call: "can_ride(150, False, False)", expected: "True" },
          { call: "can_ride(120, True, False)", expected: "True" },
          { call: "[can_ride(170, False, True), can_ride(120, True, True)]", expected: "[False, False]", hidden: true },
          { call: "[can_ride(110, True, False), can_ride(109, True, False)]", expected: "[True, False]", hidden: true },
          { call: "[can_ride(140, False, False), can_ride(139, False, False)]", expected: "[True, False]", hidden: true },
        ],
      },
    },
  ],
};

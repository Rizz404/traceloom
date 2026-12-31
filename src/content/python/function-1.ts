import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "function-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function1: LevelContent = {
  lesson: {
    level: "function-1",
    sections: [
      {
        title: { id: "Function itu seperti resep", en: "A function is like a recipe" },
        body: {
          id: "Resep ditulis sekali, lalu bisa dimasak berkali-kali. Kamu bisa mengganti bahannya, dan setiap kali memasak kamu mendapat hasil. Function bekerja dengan cara yang sama.\n\nKamu menulis langkahnya sekali dengan kata kunci `def`, sebuah nama, tanda kurung, dan titik dua. Isi function menjorok ke dalam. Menulis function belum menjalankan isinya. Isinya baru berjalan saat dipanggil dengan tanda kurung, misalnya `triple(4)`.\n\nProgram di bawah memanggil `triple` dua kali dan mencetak `12`, lalu `21`. Tanpa function, kamu harus menulis rumusnya dua kali.",
          en: "You write a recipe once and then cook it many times. You can change the ingredients, and each time you cook you get a result. A function works the same way.\n\nYou write the steps once with the keyword `def`, a name, parentheses and a colon. The body of the function is indented. Writing a function does not run its body. The body only runs when you call the function with parentheses, for example `triple(4)`.\n\nThe program below calls `triple` twice and prints `12` and then `21`. Without a function, you would have to write the formula twice.",
        },
        code: `def triple(n):
    return n * 3
print(triple(4))
print(triple(7))`,
      },
      {
        title: { id: "Parameter, argument, dan return", en: "Parameters, arguments and return" },
        body: {
          id: "Parameter adalah nama di dalam tanda kurung saat function ditulis. Argument adalah nilai yang kamu kirim saat memanggilnya. Pada `triple(4)`, parameternya `n` dan argumentnya `4`.\n\nSaat function dipanggil, urutannya begini. Pertama, setiap argument dimasukkan ke parameter sesuai posisinya. Kedua, isi function berjalan dari atas ke bawah. Ketiga, `return` mengirim sebuah nilai kembali, dan pemanggilan itu berubah menjadi nilai tersebut.\n\nUrutan penting. Jika function ditulis `subtract(a, b)`, maka `subtract(10, 3)` memberi `a` nilai 10 dan `b` nilai 3.",
          en: "A parameter is a name inside the parentheses where the function is written. An argument is the value you pass when you call it. In `triple(4)`, the parameter is `n` and the argument is `4`.\n\nA call happens in this order. First, each argument goes into the parameter at the same position. Second, the body runs from top to bottom. Third, `return` sends a value back, and the call turns into that value.\n\nOrder matters. If the function is written as `subtract(a, b)`, then `subtract(10, 3)` gives `a` the value 10 and `b` the value 3.",
        },
      },
      {
        title: { id: "Contoh trace: return mengakhiri function", en: "Worked trace: return ends the function" },
        body: {
          id: "Baris 1 hanya membuat function `sign`, tanpa menjalankan isinya. Pemanggilan pertama ada di baris 7. `sign(-6)` memberi `n` nilai -6 dan masuk ke baris 2.\n\nKondisi `n < 0` benar, jadi baris 3 mengembalikan `\"negative\"`. Function selesai di situ. Baris 4 sampai 6 tidak dijalankan, lalu baris 7 mencetak `negative`.\n\nDi baris 8, `n` bernilai 0. Kondisi baris 2 salah dan kondisi baris 4 benar, sehingga hasilnya `zero`. Di baris 9, `n` bernilai 3. Dua kondisi salah, jadi baris 6 mengembalikan `\"positive\"`.",
          en: "Line 1 only creates the function `sign`, without running its body. The first call is on line 7. `sign(-6)` gives `n` the value -6 and goes to line 2.\n\nThe condition `n < 0` is true, so line 3 returns `\"negative\"`. The function ends there. Lines 4 to 6 do not run, and line 7 prints `negative`.\n\nOn line 8, `n` is 0. The condition on line 2 is false and the one on line 4 is true, so the result is `zero`. On line 9, `n` is 3. Both conditions are false, so line 6 returns `\"positive\"`.",
        },
        code: `def sign(n):
    if n < 0:
        return "negative"
    if n == 0:
        return "zero"
    return "positive"
print(sign(-6))
print(sign(0))
print(sign(3))`,
      },
      {
        title: { id: "Nilai default dan nama argument", en: "Default values and argument names" },
        body: {
          id: "Parameter boleh punya nilai default, ditulis dengan `=`. Nilai itu dipakai jika pemanggil tidak mengirim argumentnya. Pada `price(10)`, `fee` bernilai 2, jadi hasilnya 12. Pada `price(10, 5)`, `fee` bernilai 5 dan hasilnya 15.\n\nKamu juga boleh menyebut nama parameternya saat memanggil. `price(10, fee=0)` menghasilkan 10. Dengan nama, urutannya bebas: `price(fee=1, amount=20)` menghasilkan 21.\n\nParameter tanpa default wajib diisi. `price()` menimbulkan `TypeError`, karena `amount` tidak punya nilai.",
          en: "A parameter may have a default value, written with `=`. That value is used when the caller does not pass the argument. In `price(10)`, `fee` is 2, so the result is 12. In `price(10, 5)`, `fee` is 5 and the result is 15.\n\nYou may also name the parameter in the call. `price(10, fee=0)` gives 10. With names, the order is free: `price(fee=1, amount=20)` gives 21.\n\nA parameter without a default must be filled. `price()` gives a `TypeError`, because `amount` has no value.",
        },
        code: `def price(amount, fee=2):
    return amount + fee
print(price(10))
print(price(10, 5))
print(price(10, fee=0))
print(price(fee=1, amount=20))`,
      },
      {
        title: { id: "return tidak sama dengan mencetak", en: "return is not printing" },
        body: {
          id: "`print` menampilkan teks di layar. `return` memberikan nilai kepada kode yang memanggil. Keduanya berbeda dan tidak saling menggantikan.\n\nFunction tanpa `return` tetap mengembalikan sesuatu, yaitu `None`. Di program ini, baris 5 menjalankan `show` yang mencetak `6`, tetapi `a` berisi `None`. Baris 7 hanya menghitung dan tidak mencetak apa pun.\n\nJadi outputnya `6`, lalu `None`, lalu `7`. Angka 10 dari `give(9)` di baris 7 dibuang karena tidak disimpan atau dicetak.",
          en: "`print` shows text on the screen. `return` gives a value to the code that made the call. They are different, and one cannot replace the other.\n\nA function without `return` still gives something back: `None`. In this program, line 5 runs `show`, which prints `6`, but `a` holds `None`. Line 7 only computes and prints nothing.\n\nSo the output is `6`, then `None`, then `7`. The 10 from `give(9)` on line 7 is thrown away because nothing stores or prints it.",
        },
        code: `def show(n):
    print(n)
def give(n):
    return n + 1
a = show(6)
print(a)
give(9)
print(give(6))`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: mencetak hasil di dalam function, padahal pemanggil membutuhkan nilainya. Kedua: menulis kode setelah `return` dan mengira kode itu akan berjalan. Ketiga: menaruh `return` di dalam loop tanpa sadar bahwa function selesai pada putaran pertama yang mencapainya.\n\nKeempat: lupa bahwa ada jalur tanpa `return`. Jika semua `if` salah dan tidak ada `return` di akhir, hasilnya `None`. Kelima: memanggil function di atas baris `def`-nya. Saat itu namanya belum ada, sehingga muncul `NameError`.\n\nSebelum lanjut, cek empat hal. Apa parameternya? Argument apa yang dikirim? `return` mana yang tercapai? Apa yang benar-benar dicetak?",
          en: "First mistake: printing the result inside the function when the caller needs the value. Second: writing code after `return` and expecting it to run. Third: putting `return` inside a loop without noticing that the function ends in the first round that reaches it.\n\nFourth: forgetting a path with no `return`. If every `if` is false and there is no `return` at the end, the result is `None`. Fifth: calling a function above its `def` line. The name does not exist yet at that point, so you get a `NameError`.\n\nBefore you go on, check four things. What are the parameters? Which arguments are passed? Which `return` is reached? What is actually printed?",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-function-1-param-argument",
      prompt: {
        id: "Perhatikan kode ini. Mana yang parameter dan mana yang argument?",
        en: "Look at this code. Which one is the parameter and which one is the argument?",
      },
      code: `def add_tax(price):
    return price + 5
cost = 60
print(add_tax(cost))`,
      choices: [
        {
          prompt: { id: "Pasangan yang benar", en: "The correct pair" },
          options: [
            { id: "Parameter: cost. Argument: price", en: "Parameter: cost. Argument: price" },
            { id: "Parameter: price. Argument: cost", en: "Parameter: price. Argument: cost" },
            { id: "Parameter: add_tax. Argument: cost", en: "Parameter: add_tax. Argument: cost" },
            { id: "Parameter: price. Argument: 65", en: "Parameter: price. Argument: 65" },
          ],
        },
      ],
      explanation: {
        id: "Parameter adalah nama di baris def, yaitu price. Argument adalah nilai yang dikirim saat add_tax dipanggil, yaitu cost yang bernilai 60. Angka 65 adalah hasil return, bukan argument.",
        en: "A parameter is the name on the def line, here price. An argument is the value you pass when you call add_tax, here cost, which is 60. The number 65 is the returned result, not an argument.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-function-1-silent-return",
      prompt: predict,
      explanation: {
        id: "return hanya mengirim nilai kembali ke pemanggil, tidak mencetaknya. Pemanggilan pertama membuang hasilnya, yaitu 10, jadi tidak ada output dari baris itu. Hanya dua print yang mencetak.",
        en: "return only hands a value back to the caller, it does not print it. The first call throws its result, 10, away, so that line prints nothing. Only the two print calls print.",
      },
      task: {
        type: "output",
        code: `def multiply(a, b):
    return a * b
multiply(2, 5)
result = multiply(3, 4)
print("Result")
print(result)`,
      },
    },
    {
      ...base,
      id: "python-function-1-early-return",
      prompt: fill,
      explanation: {
        id: "Untuk score 85, return di baris 3 langsung mengakhiri function, sehingga bonus tidak dihitung. Untuk score 46, kondisinya salah dan eksekusi lanjut ke baris 4. Kesalahan umum adalah mengira baris setelah if selalu dijalankan.",
        en: "For score 85, the return on line 3 ends the function at once, so no bonus is computed. For score 46, the condition is false and execution goes on to line 4. The common mistake is to think the lines after the if always run.",
      },
      task: {
        type: "trace",
        code: `def reward(score):
    if score >= 70:
        return 50
    bonus = score // 2
    return bonus
first = reward(85)
second = reward(46)
print(first, second)`,
        checkpoints: [
          { line: 2, visit: 1, variables: ["score"] },
          { line: 4, visit: 1, variables: ["score", "bonus"] },
          { line: 8, visit: 1, variables: ["first", "second"] },
        ],
      },
    },
    {
      ...base,
      id: "python-function-1-missing-return",
      prompt: predict,
      explanation: {
        id: "greet mencetak teks, tetapi tidak punya return, jadi hasil pemanggilannya None. Teks muncul saat function berjalan, lalu print di luar mencetak None. Mencetak sebuah nilai tidak sama dengan mengembalikannya.",
        en: "greet prints a text but has no return, so the call gives None. The text appears while the function runs, then the print outside shows None. Printing a value is not the same as returning it.",
      },
      task: {
        type: "output",
        code: `def greet(name):
    print("Hello " + name)
result = greet("Dewi")
print(result)
print(greet("Rian"))`,
      },
    },
    {
      ...base,
      id: "python-function-1-return-in-loop",
      prompt: predict,
      explanation: {
        id: "return mengakhiri seluruh function, bukan hanya satu putaran loop. Untuk limit 9, function keluar saat i menjadi 4. Untuk limit 2, loop selesai tanpa menemukan kelipatan 4, sehingga return terakhir yang dijalankan.",
        en: "return ends the whole function, not just one round of the loop. For limit 9, the function leaves when i is 4. For limit 2, the loop ends without finding a multiple of 4, so the last return runs.",
      },
      task: {
        type: "output",
        code: `def find(limit):
    for i in range(1, limit + 1):
        print("check", i)
        if i % 4 == 0:
            return i
    return -1
print(find(9))
print(find(2))`,
      },
    },
    {
      ...base,
      id: "python-function-1-clamp",
      prompt: {
        id: "Lengkapi clamp(n, low, high). Jika n lebih kecil dari low, kembalikan low. Jika n lebih besar dari high, kembalikan high. Selain itu kembalikan n. Nilai default low adalah 0 dan high adalah 10. Semua angka adalah bilangan bulat, dan anggap low ≤ high. Gunakan return, bukan print().",
        en: "Complete clamp(n, low, high). If n is smaller than low, return low. If n is larger than high, return high. Otherwise return n. The default of low is 0 and the default of high is 10. All numbers are whole numbers, and you can assume low ≤ high. Use return, not print().",
      },
      starter: `def clamp(n, low=0, high=10):
    pass`,
      solution: `def clamp(n, low=0, high=10):
    if n < low:
        return low
    if n > high:
        return high
    return n`,
      explanation: {
        id: "Setiap return mengakhiri function, jadi kamu tidak perlu else. Jika n lolos dari dua pemeriksaan, n sudah berada di dalam rentang. Bandingkan dengan low dan high, bukan dengan 0 dan 10, karena pemanggil boleh mengirim batas lain.",
        en: "Each return ends the function, so you do not need else. If n passes both checks, it is already inside the range. Compare with low and high, not with 0 and 10, because the caller may pass other limits.",
      },
      task: {
        type: "code",
        tests: [
          { call: "clamp(15)", expected: "10" },
          { call: "clamp(5, 1, 8)", expected: "5" },
          { call: "clamp(-3)", expected: "0", hidden: true },
          { call: "clamp(8, 1, 8)", expected: "8", hidden: true },
          { call: "clamp(-9, -5, 5)", expected: "-5", hidden: true },
          { call: "clamp(7, high=6)", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-function-1-names-cross",
      prompt: predict,
      ...varying(
        [18, 5],
        (int) => [int(10, 20), int(1, 8)],
        ([big, small]) => ({
          explanation: {
            id: `Argument masuk ke parameter sesuai posisi, bukan sesuai nama. Pada gap(low, high), parameter high menerima ${small} dan parameter low menerima ${big}, jadi hasilnya ${small - big}. Pemanggilan kedua kebalikannya: ${big - small}.`,
            en: `Arguments go into parameters by position, not by name. In gap(low, high), the parameter high receives ${small} and the parameter low receives ${big}, so the result is ${small - big}. The second call is the other way round: ${big - small}.`,
          },
          task: {
            type: "output",
            code: `def gap(high, low):
    return high - low
high = ${big}
low = ${small}
print(gap(low, high))
print(gap(high, low))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-1-default-mix",
      prompt: predict,
      ...varying(
        [4, 7],
        (int) => [int(1, 9), int(4, 9)],
        ([a, b]) => ({
          explanation: {
            id: `box(${a}) memakai kedua default, jadi hasilnya ${a * 100 + 23}. box(${a}, ${b}) mengisi height karena posisinya kedua, sehingga hasilnya ${a * 100 + b * 10 + 3}. box(${a}, depth=${b}) melompati height dengan menyebut nama, jadi height tetap 2 dan hasilnya ${a * 100 + 20 + b}.`,
            en: `box(${a}) uses both defaults, so the result is ${a * 100 + 23}. box(${a}, ${b}) fills height because it is in the second position, giving ${a * 100 + b * 10 + 3}. box(${a}, depth=${b}) skips height by naming the parameter, so height stays 2 and the result is ${a * 100 + 20 + b}.`,
          },
          task: {
            type: "output",
            code: `def box(width, height=2, depth=3):
    return width * 100 + height * 10 + depth
print(box(${a}))
print(box(${a}, ${b}))
print(box(${a}, depth=${b}))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-1-check-order",
      prompt: predict,
      ...varying(
        [96, 4],
        (int) => [int(90, 99), int(1, 9)],
        ([high, low]) => ({
          explanation: {
            id: `Pemeriksaan berjalan dari atas, dan return pertama yang tercapai mengakhiri function. ${high} >= 20 sudah benar, jadi hasilnya warm, dan cabang hot tidak pernah tercapai. ${low} tidak lolos pemeriksaan mana pun, sehingga hasilnya cold.`,
            en: `The checks run from the top, and the first return reached ends the function. ${high} >= 20 is already true, so the result is warm, and the hot branch is never reached. ${low} passes no check, so the result is cold.`,
          },
          task: {
            type: "output",
            code: `def feel(temp):
    if temp >= 20:
        return "warm"
    if temp >= 80:
        return "hot"
    return "cold"
print(feel(${high}))
print(feel(${low}))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-1-loop-calls",
      prompt: fill,
      ...varying(
        [5, 3],
        (int) => [int(2, 9), int(1, 5)],
        ([price, fee]) => ({
          explanation: {
            id: `Setiap putaran memanggil cost dari awal dengan n yang baru. Hasilnya ${price + fee}, ${2 * price + fee}, lalu ${3 * price + fee}, sehingga total menjadi ${price + fee}, ${3 * price + 2 * fee}, lalu ${6 * price + 3 * fee}. fee ikut ditambahkan di setiap pemanggilan, bukan sekali saja.`,
            en: `Every round calls cost anew with a new n. The results are ${price + fee}, ${2 * price + fee} and ${3 * price + fee}, so total becomes ${price + fee}, ${3 * price + 2 * fee} and then ${6 * price + 3 * fee}. The fee is added on every call, not just once.`,
          },
          task: {
            type: "trace",
            code: `def cost(n):
    return n * ${price} + ${fee}
total = 0
for i in range(1, 4):
    part = cost(i)
    total += part
print(total)`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["i", "part", "total"] },
              { line: 6, visit: 2, variables: ["i", "part", "total"] },
              { line: 6, visit: 3, variables: ["i", "part", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-1-argument-expressions",
      prompt: fill,
      ...varying(
        [5, 2],
        (int) => [int(2, 8), int(2, 5)],
        ([side, k]) => ({
          explanation: {
            id: `Argument dihitung dulu, baru function berjalan. Pemanggilan pertama mengirim ${side + 2} dan ${side * k}, sehingga hasilnya ${(side + 2) * side * k}. Pemanggilan kedua mengirim ${(side + 2) * side * k} - ${side} = ${(side + 2) * side * k - side} dan 3. side sendiri tetap ${side}.`,
            en: `The arguments are computed first, and only then the function runs. The first call passes ${side + 2} and ${side * k}, so the result is ${(side + 2) * side * k}. The second call passes ${(side + 2) * side * k} - ${side} = ${(side + 2) * side * k - side} and 3. side itself stays ${side}.`,
          },
          task: {
            type: "trace",
            code: `def area(width, height):
    result = width * height
    return result
side = ${side}
first = area(side + 2, side * ${k})
second = area(first - side, 3)
print(first, second)`,
            checkpoints: [
              { line: 2, visit: 1, variables: ["width", "height", "result"] },
              { line: 2, visit: 2, variables: ["width", "height", "result"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-1-no-path",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `def parity(n):
    if n > 0 and n % 2 == 0:
        return "even"
    elif n > 0:
        return "odd"
print(parity(-4))`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "even", en: "even" },
            { id: "None", en: "None" },
            { id: "odd", en: "odd" },
            { id: "Tidak ada output sama sekali", en: "No output at all" },
          ],
        },
      ],
      explanation: {
        id: "Untuk -4, kedua kondisi salah karena -4 tidak lebih besar dari 0. Function sampai di akhir tanpa return, sehingga pemanggilan menghasilkan None. print tetap berjalan dan mencetaknya.",
        en: "For -4, both conditions are false because -4 is not larger than 0. The function reaches its end without a return, so the call gives None. print still runs and shows it.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-function-1-call-count",
      prompt: { id: "Berapa baris yang dicetak program ini?", en: "How many lines does this program print?" },
      code: `def ping():
    print("ping")
def pong():
    print("pong")
for i in range(6):
    if i % 3 == 0:
        ping()
print("end")`,
      choices: [
        {
          prompt: { id: "Banyak baris", en: "Number of lines" },
          options: [
            { id: "2", en: "2" },
            { id: "5", en: "5" },
            { id: "3", en: "3" },
            { id: "7", en: "7" },
          ],
        },
      ],
      explanation: {
        id: "ping dipanggil saat i bernilai 0 dan 3, jadi ada dua baris ping, lalu satu baris end. pong hanya ditulis dan tidak pernah dipanggil, sehingga isinya tidak berjalan.",
        en: "ping is called when i is 0 and 3, so there are two ping lines, and then one end line. pong is only written and never called, so its body does not run.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-function-1-can-ride",
      prompt: {
        id: "Tulis function can_ride(height, age, with_adult). Kembalikan True jika height minimal 120 dan, selain itu, age minimal 12 atau with_adult bernilai True. Selain itu kembalikan False.",
        en: "Write the function can_ride(height, age, with_adult). Return True if height is at least 120 and, in addition, age is at least 12 or with_adult is True. Otherwise return False.",
      },
      starter: `def can_ride(height, age, with_adult):
    pass`,
      solution: `def can_ride(height, age, with_adult):
    return height >= 120 and (age >= 12 or with_adult)`,
      explanation: {
        id: "Sebuah kondisi sudah bernilai True atau False, jadi bisa langsung di-return. Tanda kurung penting: tanpa itu, with_adult True akan meloloskan anak yang terlalu pendek.",
        en: "A condition already is True or False, so you can return it directly. The parentheses matter: without them, a True with_adult would let a child who is too short pass.",
      },
      task: {
        type: "code",
        tests: [
          { call: "can_ride(130, 14, False)", expected: "True" },
          { call: "can_ride(130, 8, False)", expected: "False" },
          { call: "can_ride(110, 8, True)", expected: "False", hidden: true },
          { call: "can_ride(120, 12, False)", expected: "True", hidden: true },
          { call: "can_ride(125, 9, True)", expected: "True", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-function-1-repeat",
      prompt: {
        id: "Lengkapi repeat(word, times, sep) yang mengembalikan word sebanyak times kali, dipisahkan oleh sep. Nilai default times adalah 2 dan sep adalah \"-\". times adalah bilangan bulat ≥ 0. Untuk times = 0 hasilnya string kosong. Contoh: repeat(\"go\") menghasilkan \"go-go\".",
        en: "Complete repeat(word, times, sep), which returns word written times times, separated by sep. The default of times is 2 and the default of sep is \"-\". times is a whole number ≥ 0. For times = 0 the result is an empty string. Example: repeat(\"go\") gives \"go-go\".",
      },
      starter: `def repeat(word, times=2, sep="-"):
    pass`,
      solution: `def repeat(word, times=2, sep="-"):
    result = ""
    for i in range(times):
        if i > 0:
            result += sep
        result += word
    return result`,
      explanation: {
        id: "Pemisah hanya ditambahkan sebelum kata kedua dan seterusnya, sehingga tidak ada sep di awal atau di akhir. Jika times 0, loop tidak berjalan dan result tetap kosong.",
        en: "The separator is only added before the second word and later ones, so there is no sep at the start or the end. If times is 0, the loop does not run and result stays empty.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'repeat("go")', expected: '"go-go"' },
          { call: 'repeat("ha", 3)', expected: '"ha-ha-ha"' },
          { call: 'repeat("x", 0)', expected: '""', hidden: true },
          { call: 'repeat("a", 1)', expected: '"a"', hidden: true },
          { call: 'repeat("no", sep=" ")', expected: '"no no"', hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";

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
  ],
};

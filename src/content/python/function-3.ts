import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "function-3" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function3: LevelContent = {
  lesson: {
    level: "function-3",
    sections: [
      {
        title: { id: "Function di dalam function", en: "Functions inside functions" },
        body: {
          id: "Bayangkan jalur perakitan. Satu orang memotong, orang berikutnya mengecat hasil potongannya. Setiap orang punya satu tugas, dan hasilnya diteruskan.\n\nMenggabungkan function seperti ini disebut function composition. Nilai return satu function dipakai sebagai argument function lain, misalnya `label(square(6))`.\n\nKomputer menyelesaikan yang paling dalam dulu. `square(6)` berjalan lebih dulu dan menjadi 36. Baru kemudian `label(36)` berjalan. Jadi kamu membaca ekspresi seperti ini dari dalam ke luar.",
          en: "Picture an assembly line. One person cuts, and the next one paints the cut piece. Each person has one job and passes the result on.\n\nJoining functions like this is called function composition. The return value of one function becomes the argument of another, for example `label(square(6))`.\n\nThe computer finishes the innermost part first. `square(6)` runs first and turns into 36. Only then does `label(36)` run. So you read such an expression from the inside out.",
        },
        code: `def square(n):
    return n * n
def label(n):
    return "Result: " + str(n)
print(label(square(6)))`,
      },
      {
        title: { id: "Call stack: tumpukan piring", en: "The call stack: a pile of plates" },
        body: {
          id: "Komputer harus ingat function mana yang sedang menunggu. Ia memakai call stack, yang bekerja seperti tumpukan piring. Piring terakhir yang ditaruh adalah piring pertama yang diambil. Urutan ini disebut last in, first out.\n\nSetiap pemanggilan menaruh satu frame di atas stack. Frame itu menyimpan parameter, variabel lokal, dan posisi baris. Saat `return` atau function selesai, frame paling atas dibuang.\n\nSetelah itu, function di bawahnya melanjutkan tepat di tempat ia berhenti. Ia tidak mulai dari awal lagi.",
          en: "The computer has to remember which functions are waiting. It uses the call stack, which works like a pile of plates. The last plate you put on is the first one you take off. This order is called last in, first out.\n\nEvery call puts one frame on top of the stack. The frame holds the parameters, the local variables and the current line. On `return`, or when the function ends, the top frame is removed.\n\nThen the function below goes on exactly where it paused. It does not start again from the top.",
        },
      },
      {
        title: { id: "Contoh trace: siapa menunggu siapa", en: "Worked trace: who waits for whom" },
        body: {
          id: "Pemanggilan pertama ada di baris 9, yaitu `outer()`. Stack berisi `outer`. Baris 5 mencetak `A`.\n\nBaris 6 memanggil `inner`, jadi `inner` ditaruh di atas `outer`. `outer` menunggu. Baris 2 mencetak `B`, lalu baris 3 mengembalikan 4. Frame `inner` dibuang.\n\n`outer` melanjutkan baris 6 dan menyimpan 4 di `x`. Baris 7 mencetak `C`, lalu baris 8 mengembalikan 8. Terakhir, baris 9 mencetak 8. Outputnya `A`, `B`, `C`, `8`.",
          en: "The first call is on line 9: `outer()`. The stack holds `outer`. Line 5 prints `A`.\n\nLine 6 calls `inner`, so `inner` goes on top of `outer`. `outer` waits. Line 2 prints `B`, then line 3 returns 4. The frame of `inner` is removed.\n\n`outer` goes on with line 6 and stores 4 in `x`. Line 7 prints `C`, then line 8 returns 8. Finally, line 9 prints 8. The output is `A`, `B`, `C`, `8`.",
        },
        code: `def inner():
    print("B")
    return 4
def outer():
    print("A")
    x = inner()
    print("C")
    return x * 2
print(outer())`,
      },
      {
        title: { id: "Output dan return berjalan di waktu berbeda", en: "Output and return happen at different times" },
        body: {
          id: "`print` di dalam function mencetak seketika, saat baris itu berjalan. Nilai return baru bisa dicetak setelah function selesai dan kembali ke pemanggil.\n\nKarena itu, pada `print(add(load(3), load(1)))`, pesan dari `load(3)` muncul dulu, lalu pesan `load(1)`, lalu `add` berjalan. Hasil akhirnya, 40, dicetak paling terakhir. Argument dihitung dari kiri ke kanan.",
          en: "A `print` inside a function prints right away, when that line runs. A return value can only be printed after the function has finished and gone back to the caller.\n\nSo in `print(add(load(3), load(1)))`, the message of `load(3)` comes first, then the message of `load(1)`, and then `add` runs. The final result, 40, is printed last. Arguments are computed from left to right.",
        },
        code: `def load(n):
    print("load", n)
    return n * 10
def add(a, b):
    print("add")
    return a + b
print(add(load(3), load(1)))`,
      },
      {
        title: { id: "Variabel luar dibaca saat dipanggil", en: "Outer variables are read at call time" },
        body: {
          id: "Function juga sebuah nilai. `show` tanpa tanda kurung adalah function itu sendiri dan bisa disimpan di list. `show()` dengan tanda kurung menjalankannya.\n\nDi program ini, loop membuat tiga function dan menyimpannya tanpa menjalankannya. Isi function baru berjalan di baris 7. Saat itulah `i` dibaca, dan nilainya sudah 2. Jadi outputnya `2`, `2`, `2`, bukan `0`, `1`, `2`.\n\nPenyebabnya ada dua. Function menyimpan nama `i`, bukan nilainya saat dibuat. Lalu loop tidak membuat scope, jadi hanya ada satu `i`. Jika kamu perlu nilai saat function dibuat, tulis `def show(i=i):`. Nilai default dihitung saat `def` dijalankan, jadi hasilnya `0`, `1`, `2`.",
          en: "A function is a value too. `show` without parentheses is the function itself, and you can store it in a list. `show()` with parentheses runs it.\n\nIn this program, the loop creates three functions and stores them without running them. The bodies only run on line 7. That is when `i` is read, and by then it is 2. So the output is `2`, `2`, `2`, not `0`, `1`, `2`.\n\nThere are two causes. A function remembers the name `i`, not the value it had when the function was created. And a loop does not create a scope, so there is only one `i`. If you need the value from the time of creation, write `def show(i=i):`. A default value is computed when the `def` runs, so the result is `0`, `1`, `2`.",
        },
        code: `actions = []
for i in range(3):
    def show():
        return i
    actions.append(show)
for action in actions:
    print(action())`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: membaca panggilan bersarang dari luar ke dalam. Kedua: mengira function pemanggil selesai dulu sebelum function yang dipanggil berjalan. Ketiga: menaruh output nilai return di posisi yang salah. Keempat: lupa tanda kurung, sehingga function tidak pernah dipanggil.\n\nSaat menelusuri program, gambar stack di kertas. Tulis nama function saat dipanggil, dan coret saat ia kembali. Di samping setiap nama, catat parameternya dan baris tempat ia menunggu.\n\nIngat tiga hal: yang paling dalam berjalan dulu, yang terakhir dipanggil selesai duluan, dan output muncul sesuai urutan baris yang benar-benar dijalankan.",
          en: "First mistake: reading nested calls from the outside in. Second: thinking the caller finishes before the called function runs. Third: putting the printed return value at the wrong place in the output. Fourth: forgetting the parentheses, so the function is never called.\n\nWhen you trace a program, draw the stack on paper. Write the name of a function when it is called, and cross it out when it returns. Next to each name, note its parameters and the line where it waits.\n\nRemember three things: the innermost call runs first, the last call made finishes first, and output appears in the order in which lines really run.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-function-3-inner-first",
      prompt: predict,
      explanation: {
        id: "Argument harus dihitung dulu, jadi triple(4) berjalan sebelum minus_one. Hasilnya, 12, dikirim ke minus_one, yang mengembalikan 11. Kesalahan umum adalah membaca dari luar ke dalam dan mencetak minus_one lebih dulu.",
        en: "The argument has to be computed first, so triple(4) runs before minus_one. Its result, 12, goes into minus_one, which returns 11. The common mistake is to read from the outside in and print minus_one first.",
      },
      task: {
        type: "output",
        code: `def triple(n):
    print("triple", n)
    return n * 3
def minus_one(n):
    print("minus_one", n)
    return n - 1
print(minus_one(triple(4)))`,
      },
    },
    {
      ...base,
      id: "python-function-3-stack-top",
      prompt: {
        id: "Saat baris 2 dijalankan, function mana dari program ini yang masih ada di call stack? Urutkan dari paling bawah ke paling atas.",
        en: "When line 2 runs, which functions of this program are still on the call stack? Order them from bottom to top.",
      },
      code: `def save():
    print("saved")
def check():
    save()
def submit():
    check()
submit()`,
      choices: [
        {
          prompt: { id: "Isi stack, bawah ke atas", en: "Stack contents, bottom to top" },
          options: [
            { id: "save, check, submit", en: "save, check, submit" },
            { id: "Hanya save", en: "Only save" },
            { id: "submit, check, save", en: "submit, check, save" },
            { id: "check, save", en: "check, save" },
          ],
        },
      ],
      explanation: {
        id: "submit memanggil check, lalu check memanggil save. Belum ada yang selesai, jadi ketiganya masih di stack. save ada di paling atas karena dipanggil terakhir, dan akan selesai paling dulu. Urutan def di dalam file tidak berpengaruh.",
        en: "submit calls check, then check calls save. None of them has finished yet, so all three are still on the stack. save is on top because it was called last, and it will finish first. The order of the defs in the file does not matter.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-function-3-trace-chain",
      prompt: fill,
      explanation: {
        id: "add_cubes memanggil cube dua kali. Setiap cube selesai dan mengembalikan nilainya sebelum add_cubes lanjut. Jadi a adalah 8, b adalah 27, dan total di luar adalah 35.",
        en: "add_cubes calls cube twice. Each cube finishes and returns its value before add_cubes goes on. So a is 8, b is 27, and total outside is 35.",
      },
      task: {
        type: "trace",
        code: `def cube(n):
    result = n * n * n
    return result
def add_cubes(x, y):
    a = cube(x)
    b = cube(y)
    return a + b
total = add_cubes(2, 3)
print(total)`,
        checkpoints: [
          { line: 2, visit: 1, variables: ["n", "result"] },
          { line: 2, visit: 2, variables: ["n", "result"] },
          { line: 7, visit: 1, variables: ["a", "b"] },
          { line: 9, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-function-3-around-call",
      prompt: predict,
      explanation: {
        id: "Saat serve memanggil cook, serve berhenti sementara di baris itu. Setelah cook selesai, serve melanjutkan dari sana. Karena itu \"serve end\" muncul setelah semua output cook, dan nilai 12 dicetak paling akhir.",
        en: "When serve calls cook, serve pauses on that line. After cook finishes, serve goes on from there. So \"serve end\" comes after all output of cook, and the value 12 is printed last.",
      },
      task: {
        type: "output",
        code: `def cook():
    print("cook start")
    print("cook end")
    return 12
def serve():
    print("serve start")
    minutes = cook()
    print("serve end")
    return minutes
print(serve())`,
      },
    },
    {
      ...base,
      id: "python-function-3-two-arguments",
      prompt: predict,
      explanation: {
        id: "Argument dihitung dari kiri ke kanan: get(3) dulu, lalu get(5), lalu twice untuk hasil get(5). Baru setelah semua argument siap, diff berjalan. Hasilnya 3 - 10 = -7, bukan 7.",
        en: "Arguments are computed from left to right: get(3) first, then get(5), then twice for the result of get(5). Only when all arguments are ready does diff run. The result is 3 - 10 = -7, not 7.",
      },
      task: {
        type: "output",
        code: `def get(n):
    print("get", n)
    return n
def twice(n):
    print("twice", n)
    return n * 2
def diff(a, b):
    print("diff")
    return a - b
print(diff(get(3), twice(get(5))))`,
      },
    },
    {
      ...base,
      id: "python-function-3-sum-odd-squares",
      prompt: {
        id: "is_odd dan square sudah tersedia. Lengkapi sum_odd_squares(n) yang mengembalikan jumlah kuadrat semua bilangan ganjil dari 1 sampai n, dengan n bilangan bulat ≥ 0. Jika tidak ada bilangan ganjil, kembalikan 0. Panggil kedua function tersebut.",
        en: "is_odd and square are given. Complete sum_odd_squares(n), which returns the sum of the squares of all odd numbers from 1 to n, where n is a whole number ≥ 0. If there is no odd number, return 0. Call both functions.",
      },
      starter: `def is_odd(n):
    return n % 2 == 1
def square(n):
    return n * n
def sum_odd_squares(n):
    pass`,
      solution: `def is_odd(n):
    return n % 2 == 1
def square(n):
    return n * n
def sum_odd_squares(n):
    total = 0
    for i in range(1, n + 1):
        if is_odd(i):
            total += square(i)
    return total`,
      explanation: {
        id: "Loop memeriksa setiap angka dengan is_odd, lalu menambahkan hasil square ke total. Nilai return function kecil langsung bisa dipakai di kondisi dan penjumlahan. Jangan lupa memakai n + 1 sebagai stop agar n ikut dihitung.",
        en: "The loop checks each number with is_odd, then adds the result of square to total. The return value of a small function can be used directly in a condition or a sum. Remember to use n + 1 as stop so that n is included.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sum_odd_squares(3)", expected: "10" },
          { call: "sum_odd_squares(4)", expected: "10" },
          { call: "sum_odd_squares(0)", expected: "0", hidden: true },
          { call: "sum_odd_squares(1)", expected: "1", hidden: true },
          { call: "sum_odd_squares(5)", expected: "35", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-function-3-order-matters",
      prompt: predict,
      ...varying(
        [4, 6, 3],
        (int) => [int(2, 9), int(1, 9), int(2, 5)],
        ([x, k, m]) => ({
          explanation: {
            id: `Yang paling dalam berjalan dulu. add(times(${x})) menghitung ${x} * ${m} = ${x * m}, lalu menambah ${k} menjadi ${x * m + k}. times(add(${x})) menambah dulu menjadi ${x + k}, lalu dikali ${m} menjadi ${(x + k) * m}. Urutan penggabungan mengubah hasil.`,
            en: `The innermost call runs first. add(times(${x})) works out ${x} * ${m} = ${x * m}, then adds ${k} to get ${x * m + k}. times(add(${x})) adds first to get ${x + k}, then multiplies by ${m} to get ${(x + k) * m}. The order of joining changes the result.`,
          },
          task: {
            type: "output",
            code: `def add(n):
    return n + ${k}
def times(n):
    return n * ${m}
print(add(times(${x})))
print(times(add(${x})))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-3-loop-interleave",
      prompt: predict,
      ...varying(
        [3, 5],
        (int) => [int(1, 6), int(2, 9)],
        ([start, size]) => ({
          explanation: {
            id: `Di setiap putaran, make selesai dulu baru serve berjalan. Jadi barisnya bergantian: make ${start}, serve ${start * size}, make ${start + 1}, serve ${(start + 1) * size}. Kesalahan umum adalah mencetak semua make dulu, baru semua serve.`,
            en: `In every round, make finishes before serve runs. So the lines take turns: make ${start}, serve ${start * size}, make ${start + 1}, serve ${(start + 1) * size}. The common mistake is to print every make first and every serve after that.`,
          },
          task: {
            type: "output",
            code: `def make(n):
    print("make", n)
    return n * ${size}
def serve(plate):
    print("serve", plate)
for i in range(${start}, ${start + 2}):
    serve(make(i))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-3-late-or-kept",
      prompt: predict,
      ...varying(
        [3, 10, 2],
        (int) => [int(3, 6), int(2, 10), int(1, 9)],
        ([rounds, m, k]) => ({
          explanation: {
            id: `Kedua function yang disimpan dibuat pada putaran pertama dan memakai rumus yang sama. late membaca i saat dipanggil, dan saat itu loop sudah selesai dengan i = ${rounds}, jadi hasilnya ${rounds * m + k}. kept menyimpan i = 1 sebagai nilai default saat def dijalankan, jadi hasilnya ${m + k}.`,
            en: `Both stored functions are created in the first round and use the same formula. late reads i when it is called, and by then the loop has ended with i = ${rounds}, so the result is ${rounds * m + k}. kept stored i = 1 as a default value when its def ran, so the result is ${m + k}.`,
          },
          task: {
            type: "output",
            code: `actions = []
for i in range(1, ${rounds + 1}):
    def late():
        return i * ${m} + ${k}
    def kept(i=i):
        return i * ${m} + ${k}
    if i == 1:
        actions.append(late)
        actions.append(kept)
for action in actions:
    print(action())`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-3-three-levels",
      prompt: fill,
      ...varying(
        [3, 2],
        (int) => [int(1, 6), int(1, 9)],
        ([x, k]) => ({
          explanation: {
            id: `outer mengirim ${x + 2} ke middle, dan middle mengirim ${(x + 2) * 3} ke inner. Baris 2 berjalan lebih dulu dengan hasil ${(x + 2) * 3 + k}. middle lalu menghitung ${((x + 2) * 3 + k) * 2}, dan outer menghitung ${((x + 2) * 3 + k) * 2 - x}. Setiap frame punya n dan out sendiri.`,
            en: `outer passes ${x + 2} to middle, and middle passes ${(x + 2) * 3} to inner. Line 2 runs first and gives ${(x + 2) * 3 + k}. middle then computes ${((x + 2) * 3 + k) * 2}, and outer computes ${((x + 2) * 3 + k) * 2 - x}. Every frame has its own n and out.`,
          },
          task: {
            type: "trace",
            code: `def inner(n):
    out = n + ${k}
    return out
def middle(n):
    got = inner(n * 3)
    out = got * 2
    return out
def outer(n):
    got = middle(n + 2)
    out = got - n
    return out
print(outer(${x}))`,
            checkpoints: [
              { line: 2, visit: 1, variables: ["n", "out"] },
              { line: 6, visit: 1, variables: ["n", "got", "out"] },
              { line: 10, visit: 1, variables: ["n", "got", "out"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-3-feed-back",
      prompt: fill,
      ...varying(
        [1, 4],
        (int) => [int(1, 5), int(1, 5)],
        ([s, k]) => {
          const one = s * 2 + k;
          const two = one * 2 + k;
          const three = two * 2 + k;
          return {
            explanation: {
              id: `Hasil dua function di satu putaran menjadi input putaran berikutnya. x berubah dari ${s} menjadi ${one}, lalu ${two}, lalu ${three}. Setiap putaran memakai x terbaru, bukan x awal.`,
              en: `The result of the two functions in one round becomes the input of the next round. x goes from ${s} to ${one}, then ${two}, then ${three}. Every round uses the latest x, not the first one.`,
            },
            task: {
              type: "trace",
              code: `def double(n):
    return n * 2
def shift(n):
    return n + ${k}
x = ${s}
for i in range(1, 4):
    d = double(x)
    x = shift(d)
    seen = x
print(x)`,
              checkpoints: [
                { line: 9, visit: 1, variables: ["i", "d", "x"] },
                { line: 9, visit: 2, variables: ["i", "d", "x"] },
                { line: 9, visit: 3, variables: ["i", "d", "x"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-function-3-finished-frame",
      prompt: {
        id: "Saat baris 2 dijalankan, function mana dari program ini yang ada di call stack? Urutkan dari paling bawah ke paling atas.",
        en: "When line 2 runs, which functions of this program are on the call stack? Order them from bottom to top.",
      },
      code: `def log():
    print("saved")
def load():
    pass
def save():
    log()
def run():
    load()
    save()
run()`,
      choices: [
        {
          prompt: { id: "Isi stack, bawah ke atas", en: "Stack contents, bottom to top" },
          options: [
            { id: "run, load, save, log", en: "run, load, save, log" },
            { id: "run, save, log", en: "run, save, log" },
            { id: "log, save, run", en: "log, save, run" },
            { id: "save, log", en: "save, log" },
          ],
        },
      ],
      explanation: {
        id: "load sudah selesai sebelum save dipanggil, jadi frame-nya sudah dibuang. run masih menunggu save, dan save menunggu log.",
        en: "load has finished before save is called, so its frame is already removed. run is still waiting for save, and save is waiting for log.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-function-3-no-parentheses",
      prompt: { id: "Berapa kali program ini mencetak ring?", en: "How many times does this program print ring?" },
      code: `def ring():
    print("ring")
first = ring
second = first
print("ready")
second()`,
      choices: [
        {
          prompt: { id: "Banyaknya ring", en: "Number of times" },
          options: [
            { id: "0", en: "0" },
            { id: "2", en: "2" },
            { id: "1", en: "1" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "ring tanpa tanda kurung adalah function itu sendiri. Baris 3 dan 4 hanya memberinya nama lain dan tidak menjalankannya. Hanya second() di baris terakhir yang memanggilnya.",
        en: "ring without parentheses is the function itself. Lines 3 and 4 only give it other names and do not run it. Only second() on the last line calls it.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-function-3-fix-order",
      prompt: {
        id: "Harga akhir dihitung begini: diskon dulu, baru ongkos kirim ditambahkan. discount dan add_fee sudah benar, tetapi checkout salah. Perbaiki. price adalah bilangan bulat ≥ 0.",
        en: "The final price is computed like this: the discount first, and then the delivery fee is added. discount and add_fee are correct, but checkout is wrong. Fix it. price is a whole number ≥ 0.",
      },
      starter: `def discount(price):
    if price >= 200:
        return price - 40
    return price
def add_fee(price):
    return price + 25
def checkout(price):
    return discount(add_fee(price))`,
      solution: `def discount(price):
    if price >= 200:
        return price - 40
    return price
def add_fee(price):
    return price + 25
def checkout(price):
    return add_fee(discount(price))`,
      explanation: {
        id: "Function yang paling dalam berjalan dulu. discount(add_fee(price)) menambah ongkos lebih dulu, sehingga harga 180 menjadi 205 dan ikut mendapat diskon. Yang benar adalah add_fee(discount(price)).",
        en: "The innermost function runs first. discount(add_fee(price)) adds the fee first, so a price of 180 becomes 205 and wrongly gets the discount. The correct form is add_fee(discount(price)).",
      },
      task: {
        type: "code",
        tests: [
          { call: "checkout(180)", expected: "205" },
          { call: "checkout(240)", expected: "225" },
          { call: "checkout(175)", expected: "200", hidden: true },
          { call: "checkout(200)", expected: "185", hidden: true },
          { call: "checkout(0)", expected: "25", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-function-3-count-primes",
      prompt: {
        id: "Tulis dua function. is_prime(n) mengembalikan True jika n bilangan prima, yaitu lebih besar dari 1 dan hanya habis dibagi 1 dan n. count_primes(n) mengembalikan banyaknya bilangan prima dari 1 sampai n, dengan memanggil is_prime. n adalah bilangan bulat dari 0 sampai 1000.",
        en: "Write two functions. is_prime(n) returns True if n is a prime, which means larger than 1 and only divisible by 1 and n. count_primes(n) returns how many primes there are from 1 to n, by calling is_prime. n is a whole number from 0 to 1000.",
      },
      starter: `def is_prime(n):
    pass
def count_primes(n):
    pass`,
      solution: `def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True
def count_primes(n):
    count = 0
    for i in range(1, n + 1):
        if is_prime(i):
            count += 1
    return count`,
      explanation: {
        id: "is_prime keluar dengan False begitu menemukan pembagi, dan baru mengembalikan True setelah loop selesai. count_primes tidak perlu tahu cara memeriksanya, cukup memakai hasil is_prime.",
        en: "is_prime leaves with False as soon as it finds a divisor, and returns True only after the loop ends. count_primes does not need to know how the check works, it just uses the result of is_prime.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_primes(10)", expected: "4" },
          { call: "is_prime(7)", expected: "True" },
          { call: "is_prime(1)", expected: "False", hidden: true },
          { call: "is_prime(9)", expected: "False", hidden: true },
          { call: "count_primes(0)", expected: "0", hidden: true },
          { call: "count_primes(2)", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

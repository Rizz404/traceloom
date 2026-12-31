import type { LevelContent } from "../types";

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
  ],
};

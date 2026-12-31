import type { LevelContent } from "../types";

const base = { version: 1, level: "variables-3" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Jika ada nama yang sama, isi variabel yang dipakai oleh baris itu.",
  en: "Fill in the variables right after the given line has run. If a name exists twice, give the variable that line uses.",
};
const happens = { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" };
const behavior = { id: "Perilaku program", en: "Program behavior" };

export const variables3: LevelContent = {
  lesson: {
    level: "variables-3",
    sections: [
      {
        title: { id: "Scope: ruangan di dalam rumah", en: "Scope: rooms inside a house" },
        body: {
          id: "Bayangkan sebuah rumah dengan kamar yang jendelanya satu arah. Dari dalam kamar kamu bisa melihat barang di ruang tengah. Orang di ruang tengah tidak bisa melihat isi kamar.\n\nDi Python, yang membuat ruangan baru adalah function. Kamu menulisnya dengan `def`, nama, dan tanda kurung. Isinya menjorok ke dalam, dan baru berjalan saat function itu dipanggil, misalnya `visit()`. Variabel yang diisi di dalam function disebut local, dan hanya hidup selama panggilan itu. Variabel yang diisi di luar semua function disebut global.\n\nPada program di bawah, baris 7 memanggil `visit`. Baris 5 bisa membaca `house` dari luar dan `room` miliknya sendiri. Setelah function selesai, `room` hilang. Kalau baris 8 mencoba membaca `room`, program berhenti dengan `NameError`.\n\nBlok `if` dan loop tidak membuat ruangan baru. Variabel yang diisi di dalam `if` tetap bisa dipakai setelah blok itu, asalkan bloknya memang berjalan.",
          en: "Picture a house with a bedroom that has a one-way window. From inside the bedroom you can see things in the living room. Someone in the living room cannot see inside the bedroom.\n\nIn Python, what creates a new room is a function. You write it with `def`, a name and parentheses. Its body is indented, and runs only when the function is called, for example `visit()`. A variable assigned inside a function is called local, and lives only during that call. A variable assigned outside every function is called global.\n\nIn the program below, line 7 calls `visit`. Line 5 can read `house` from outside and its own `room`. When the function ends, `room` is gone. If line 8 tried to read `room`, the program would stop with a `NameError`.\n\nAn `if` block or a loop does not create a new room. A variable assigned inside an `if` can still be used after that block, as long as the block really ran.",
        },
        code: `house = "lamp"

def visit():
    room = "bed"
    print(house, room)

visit()
print(house)`,
      },
      {
        title: { id: "Shadowing atau mengubah yang global?", en: "Shadowing or changing the global?" },
        body: {
          id: "Saat function mengisi sebuah nama dengan `=`, Python membuat variabel local. Kalau ada variabel global dengan nama yang sama, variabel global itu tertutup selama function berjalan. Ini disebut shadowing.\n\nUntuk mengubah variabel global, tulis dulu `global` dan namanya di dalam function. Jadi pertanyaannya: apakah nama ini diisi di dalam function, dan apakah ada `global` untuknya?\n\nJejaki program di bawah. Baris 1 dan 2 membuat `hp` 90 dan `mp` 40. Baris 10 memanggil `cast`. Baris 6 membuat `hp` local berisi 1. Baris 7 mengubah `mp` global menjadi 0. Baris 8 mencetak `1 0`. Setelah function selesai, `hp` local hilang dan baris 11 mencetak `90 0`.\n\nPerhatikan bahwa perubahan pada `mp` tidak dibatalkan. Akhir function hanya membuang variabel local.",
          en: "When a function assigns a name with `=`, Python creates a local variable. If a global variable has the same name, that global one is hidden while the function runs. This is called shadowing.\n\nTo change the global variable, first write `global` and its name inside the function. So the question is: is this name assigned inside the function, and is there a `global` for it?\n\nTrace the program below. Lines 1 and 2 create `hp` 90 and `mp` 40. Line 10 calls `cast`. Line 6 creates a local `hp` with 1. Line 7 changes the global `mp` to 0. Line 8 prints `1 0`. When the function ends, the local `hp` disappears and line 11 prints `90 0`.\n\nNotice that the change to `mp` is not undone. The end of a function only throws away its local variables.",
        },
        code: `hp = 90
mp = 40

def cast():
    global mp
    hp = 1
    mp = 0
    print(hp, mp)

cast()
print(hp, mp)`,
      },
      {
        title: { id: "Konstanta adalah kesepakatan", en: "Constants are an agreement" },
        body: {
          id: "Konstanta adalah nilai yang tidak boleh berubah selama program berjalan. Python tidak punya kata khusus untuk itu. Kesepakatannya: tulis namanya dengan huruf besar, misalnya `MAX_PLAYERS = 4`.\n\nHuruf besar hanya pesan untuk pembaca kode. Kalau kamu menulis `MAX_PLAYERS = 5` di baris lain, Python tetap menjalankannya tanpa error. Menjaga nilainya adalah tugasmu.\n\nTaruh konstanta di bagian atas file. Function boleh membacanya tanpa `global`, karena `global` hanya perlu saat kamu mengisi ulang nama itu.",
          en: "A constant is a value that must not change while the program runs. Python has no special word for it. The agreement is to write the name in uppercase, for example `MAX_PLAYERS = 4`.\n\nUppercase is only a message to people who read the code. If you write `MAX_PLAYERS = 5` on another line, Python runs it without an error. Keeping the value unchanged is your job.\n\nPut constants at the top of the file. A function may read them without `global`, because `global` is only needed when you assign the name again.",
        },
        code: `MAX_PLAYERS = 4

def show_free(joined):
    print(MAX_PLAYERS - joined)

show_free(3)
show_free(1)`,
      },
      {
        title: { id: "UnboundLocalError", en: "UnboundLocalError" },
        body: {
          id: "Python menentukan nama mana yang local dengan melihat seluruh isi function, bukan baris demi baris. Kalau ada `level = ...` di mana pun dalam function dan tidak ada `global level`, nama `level` di seluruh function itu adalah local.\n\nJadi membaca `level` sebelum baris yang mengisinya menimbulkan `UnboundLocalError`. Python tidak meminjam `level` dari luar. Contoh yang sering terjadi adalah `level = level + 1` di dalam function: ruas kanan membaca `level` local yang belum ada isinya.\n\nPerbaikannya: isi dulu sebelum membaca, pakai nama lain, atau tulis `global level` kalau kamu memang ingin mengubah yang global.\n\nPada program di bawah, baris 5 aman karena baris 4 sudah mengisi `level` local. Kalau baris 4 dan 5 ditukar, program akan error.",
          en: "Python decides which names are local by looking at the whole function body, not line by line. If there is a `level = ...` anywhere in the function and no `global level`, the name `level` is local in the entire function.\n\nSo reading `level` before the line that assigns it raises an `UnboundLocalError`. Python does not borrow the outer `level`. A common example is `level = level + 1` inside a function: the right side reads the local `level`, which has no value yet.\n\nThe fix: assign before you read, use another name, or write `global level` if you really want to change the global one.\n\nIn the program below, line 5 is safe because line 4 has already assigned the local `level`. If you swapped lines 4 and 5, the program would fail.",
        },
        code: `level = 1

def play():
    level = 2
    print(level)

play()
print(level)`,
      },
      {
        title: { id: "Cara menelusuri tanpa bingung", en: "How to trace without getting lost" },
        body: {
          id: "Buat satu tabel untuk variabel global, dan satu tabel baru setiap kali sebuah function dipanggil. Lewati isi `def` sampai function itu dipanggil.\n\nSebelum menelusuri isi function, cari dulu semua nama yang diisi di dalamnya. Nama itu local, kecuali ada `global`. Nama lain dicari di luar.\n\nSaat function selesai, coret hanya tabel local-nya. Semua perubahan pada variabel global tetap berlaku.",
          en: "Make one table for the global variables, and a new table each time a function is called. Skip the body of a `def` until the function is called.\n\nBefore you trace a function body, find every name that is assigned in it. Those names are local, unless there is a `global`. Other names are looked up outside.\n\nWhen the function ends, cross out only its local table. Every change to a global variable stays.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-variables-3-shadow-or-global",
      prompt: predict,
      explanation: {
        id: "first mengisi x tanpa global, jadi x di sana adalah variabel local dan x global tetap 3. second menulis global x, sehingga x = 5 mengubah x global. Perubahan itu tidak dibatalkan saat function selesai.",
        en: "first assigns x without global, so x is a local variable there and the global x stays 3. second says global x, so x = 5 changes the global x. That change is not undone when the function ends.",
      },
      task: {
        type: "output",
        code: `x = 3

def first():
    x = 7
    x = x + 10
    print(x)

def second():
    global x
    x = 5

first()
print(x)
second()
print(x)`,
      },
    },
    {
      ...base,
      id: "python-variables-3-lookup",
      prompt: fill,
      explanation: {
        id: "Di dalam add, step adalah variabel local berisi 5, sedangkan total merujuk ke variabel global karena ada global total. Jadi total menjadi 4 + 5 = 9. Setelah function selesai, step yang terlihat adalah step global, yaitu 1, sehingga total menjadi 10.",
        en: "Inside add, step is a local variable holding 5, while total means the global variable because of global total. So total becomes 4 + 5 = 9. After the function ends, the visible step is the global one, which is 1, so total becomes 10.",
      },
      task: {
        type: "trace",
        code: `total = 4
step = 1

def add():
    global total
    step = 5
    total = total + step

add()
total = total + step`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["total", "step"] },
          { line: 10, visit: 1, variables: ["total", "step"] },
        ],
      },
    },
    {
      ...base,
      id: "python-variables-3-constant",
      prompt: happens,
      code: `LIMIT = 4
print(LIMIT)
LIMIT = LIMIT + 1
print(LIMIT)`,
      choices: [
        {
          prompt: behavior,
          options: [
            { id: "Mencetak 4, lalu berhenti dengan error", en: "Prints 4, then stops with an error" },
            { id: "Mencetak 4, lalu 4", en: "Prints 4, then 4" },
            { id: "Mencetak 4, lalu 5", en: "Prints 4, then 5" },
            { id: "Error sebelum mencetak apa pun", en: "Fails before printing anything" },
          ],
        },
      ],
      explanation: {
        id: "Nama dengan huruf besar hanya kesepakatan bahwa nilainya tidak boleh diubah. Python tidak menjaganya, jadi baris 3 berjalan seperti assignment biasa dan LIMIT menjadi 5. Tidak ada error yang memberi tahu kesalahan ini.",
        en: "An uppercase name is only an agreement that the value must not change. Python does not enforce it, so line 3 runs like any other assignment and LIMIT becomes 5. No error tells you about this mistake.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-variables-3-if-block",
      prompt: predict,
      explanation: {
        id: "Blok if tidak membuat scope baru, jadi a = 10 mengubah a global dan c tetap ada setelah blok itu. Function show punya b sendiri berisi 20, tetapi membaca a dari luar. Setelah show selesai, b global masih 2.",
        en: "An if block does not create a new scope, so a = 10 changes the global a, and c still exists after the block. The function show has its own b with 20, but reads a from outside. After show ends, the global b is still 2.",
      },
      task: {
        type: "output",
        code: `a = 1
b = 2
if b > a:
    a = 10
    c = a + b
print(a, c)

def show():
    b = 20
    print(a, b)

show()
print(a, b)`,
      },
    },
    {
      ...base,
      id: "python-variables-3-unbound",
      prompt: happens,
      code: `n = 1

def show():
    print(n)
    n = 2

show()
print(n)`,
      choices: [
        {
          prompt: behavior,
          options: [
            { id: "Mencetak 1, lalu 1", en: "Prints 1, then 1" },
            { id: "Berhenti dengan error tanpa mencetak apa pun", en: "Stops with an error and prints nothing" },
            { id: "Mencetak 1, lalu 2", en: "Prints 1, then 2" },
            { id: "Mencetak None, lalu 1", en: "Prints None, then 1" },
          ],
        },
      ],
      explanation: {
        id: "Karena baris 5 mengisi n, nama n di seluruh function adalah variabel local, termasuk di baris 4. Saat baris 4 dijalankan, n local belum punya isi, sehingga muncul UnboundLocalError. Python tidak memakai n global sebagai gantinya.",
        en: "Because line 5 assigns n, the name n is a local variable in the whole function, including line 4. When line 4 runs, the local n has no value yet, so an UnboundLocalError is raised. Python does not use the global n instead.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-variables-3-two-tables",
      prompt: fill,
      explanation: {
        id: "Karena ada global y, semua perubahan y di dalam function mengenai y global. x di dalam function adalah variabel local berisi 10, lalu 10 + 9 = 19. Setelah function selesai, x kembali merujuk ke x global yang masih 2, sedangkan y tetap 19.",
        en: "Because of global y, every change to y inside the function hits the global y. The x inside the function is a local variable holding 10, then 10 + 9 = 19. After the function ends, x means the global x that still holds 2, while y stays 19.",
      },
      task: {
        type: "trace",
        code: `x = 2
y = x + 1

def change():
    global y
    y = y * 3
    x = 10
    x = x + y
    y = x

change()
x = x + 1`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["y"] },
          { line: 8, visit: 1, variables: ["x", "y"] },
          { line: 12, visit: 1, variables: ["x", "y"] },
        ],
      },
    },
  ],
};

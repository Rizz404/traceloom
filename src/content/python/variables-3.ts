import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "python-variables-3-fresh-local",
      prompt: predict,
      ...varying(
        [4],
        (int) => [int(2, 30)],
        ([a]) => ({
          explanation: {
            id: `count adalah local, jadi setiap panggilan mulai lagi dari ${a} dan menjadi ${a + 1}. total adalah global, jadi nilainya bertahan: ${a + 1} setelah panggilan pertama, lalu ${2 * a + 2}. Kesalahan umum adalah mengira count melanjutkan dari panggilan sebelumnya.`,
            en: `count is local, so each call starts again from ${a} and it becomes ${a + 1}. total is global, so its value survives: ${a + 1} after the first call, then ${2 * a + 2}. The common mistake is to think that count continues from the call before.`,
          },
          task: {
            type: "output",
            code: `total = 0

def add():
    global total
    count = ${a}
    count = count + 1
    total = total + count
    print(count, total)

add()
add()`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-3-read-at-call",
      prompt: predict,
      ...varying(
        [2, 3, 4],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, up, more]) => {
          const b = a + up;
          const c = b + more;
          return {
            explanation: {
              id: `Isi function baru berjalan saat dipanggil, dan rate dibaca pada saat itu. Panggilan pertama melihat ${b}, jadi mencetak ${b * 2}. Panggilan kedua melihat ${c}, jadi ${c * 2}. Nilai ${a} yang ada saat def ditulis tidak pernah dipakai.`,
              en: `The body of a function runs only when it is called, and rate is read at that moment. The first call sees ${b}, so it prints ${b * 2}. The second call sees ${c}, so ${c * 2}. The value ${a} that existed where def was written is never used.`,
            },
            task: {
              type: "output",
              code: `rate = ${a}

def show():
    print(rate * 2)

rate = ${b}
show()
rate = ${c}
show()`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-variables-3-caller-locals",
      prompt: predict,
      ...varying(
        [3, 14],
        (int) => [int(1, 9), int(10, 19)],
        ([a, b]) => ({
          explanation: {
            id: `n di outer adalah local milik outer saja. inner tidak punya n sendiri, jadi ia mencari di luar semua function, bukan di function yang memanggilnya, dan mencetak ${a}. Setelah itu outer mencetak n miliknya, ${b}.`,
            en: `The n in outer is local to outer only. inner has no n of its own, so it looks outside every function, not in the function that called it, and prints ${a}. After that outer prints its own n, ${b}.`,
          },
          task: {
            type: "output",
            code: `n = ${a}

def inner():
    print(n)

def outer():
    n = ${b}
    inner()
    print(n)

outer()`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-3-function-swap",
      prompt: fill,
      ...varying(
        [4, 5],
        (int) => [int(1, 9), int(1, 9)],
        ([a, gap]) => {
          const b = a + gap;
          return {
            explanation: {
              id: `temp adalah local, sedangkan a dan b adalah global karena baris global a, b. Pertukarannya tetap berlaku setelah swap selesai: a = ${b} dan b = ${a}. Lalu a menjadi ${b + 1}.`,
              en: `temp is local, while a and b are global because of global a, b. The swap stays after swap ends: a = ${b} and b = ${a}. Then a becomes ${b + 1}.`,
            },
            task: {
              type: "trace",
              code: `a = ${a}
b = ${b}

def swap():
    global a, b
    temp = a
    a = b
    b = temp

swap()
a = a + 1`,
              checkpoints: [
                { line: 8, visit: 1, variables: ["temp", "a", "b"] },
                { line: 11, visit: 1, variables: ["a", "b"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-variables-3-two-calls",
      prompt: fill,
      ...varying(
        [3],
        (int) => [int(2, 30)],
        ([r]) => ({
          explanation: {
            id: `Panggilan pertama: amount = 0 + ${r} = ${r}, lalu total menjadi ${2 * r}. Panggilan kedua membuat amount baru dari total yang sekarang: ${2 * r} + ${r} = ${3 * r}, lalu total menjadi ${6 * r}. total bertahan antar panggilan, amount tidak.`,
            en: `First call: amount = 0 + ${r} = ${r}, then total becomes ${2 * r}. The second call creates a new amount from the current total: ${2 * r} + ${r} = ${3 * r}, then total becomes ${6 * r}. total survives between calls, amount does not.`,
          },
          task: {
            type: "trace",
            code: `RATE = ${r}
total = 0

def add():
    global total
    amount = total + RATE
    total = amount * 2

add()
add()`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["amount", "total"] },
              { line: 6, visit: 2, variables: ["amount", "total"] },
              { line: 7, visit: 2, variables: ["total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-3-which-body",
      prompt: {
        id: "Di luar function ada LIMIT = 5. Isi function yang mana yang mengubah LIMIT global saat function itu dipanggil?",
        en: "Outside the function there is LIMIT = 5. Which function body changes the global LIMIT when the function is called?",
      },
      choices: [
        {
          prompt: { id: "Isi function", en: "Function body" },
          options: [
            { id: "LIMIT = 9", en: "LIMIT = 9" },
            { id: "global LIMIT, lalu LIMIT = 9", en: "global LIMIT, then LIMIT = 9" },
            { id: "copy = LIMIT, lalu copy = 9", en: "copy = LIMIT, then copy = 9" },
            { id: "LIMIT = LIMIT + 4", en: "LIMIT = LIMIT + 4" },
          ],
        },
      ],
      explanation: {
        id: "Hanya global LIMIT yang membuat assignment mengenai nama global, walaupun huruf besar berarti sebaiknya tidak diubah. LIMIT = 9 saja membuat variabel local. copy adalah variabel lain. LIMIT = LIMIT + 4 tanpa global menimbulkan UnboundLocalError.",
        en: "Only global LIMIT makes the assignment reach the global name, even though uppercase means it should not be changed. LIMIT = 9 alone creates a local variable. copy is another variable. LIMIT = LIMIT + 4 without global raises an UnboundLocalError.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-variables-3-skipped-if",
      prompt: happens,
      code: `score = 3
if score > 5:
    bonus = 10
print(score)
print(bonus)`,
      choices: [
        {
          prompt: behavior,
          options: [
            { id: "Mencetak 3, lalu 10", en: "Prints 3, then 10" },
            { id: "Mencetak 3, lalu None", en: "Prints 3, then None" },
            { id: "Error sebelum mencetak apa pun", en: "Fails before printing anything" },
            { id: "Mencetak 3, lalu berhenti dengan error", en: "Prints 3, then stops with an error" },
          ],
        },
      ],
      explanation: {
        id: "if tidak membuat scope baru, tetapi 3 > 5 salah sehingga bonus = 10 tidak pernah dijalankan. Nama bonus tidak pernah diisi, jadi baris 5 menimbulkan NameError. Python tidak memberinya None.",
        en: "An if creates no new scope, but 3 > 5 is false, so bonus = 10 never runs. The name bonus is never assigned, so line 5 raises a NameError. Python does not give it None.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-variables-3-spend",
      prompt: {
        id: "spend(cost) harus mengurangi variabel global balance. balance_after memanggil spend dua kali, lalu mengembalikan balance. Sekarang balance tidak pernah berubah. Perbaiki spend. balance boleh menjadi negatif, dan cost bisa 0.",
        en: "spend(cost) must lower the global variable balance. balance_after calls spend twice and then returns balance. Right now balance never changes. Fix spend. balance may become negative, and cost can be 0.",
      },
      starter: `balance = 100

def spend(cost):
    balance = 100 - cost

def balance_after(first, second):
    spend(first)
    spend(second)
    return balance`,
      solution: `balance = 100

def spend(cost):
    global balance
    balance = balance - cost

def balance_after(first, second):
    spend(first)
    spend(second)
    return balance`,
      explanation: {
        id: "Tanpa global, assignment di dalam spend membuat variabel local yang hilang saat function selesai. Tulis global balance, dan baca balance di ruas kanan supaya pengurangan kedua memakai hasil yang pertama.",
        en: "Without global, the assignment inside spend creates a local variable that is gone when the function ends. Write global balance, and read balance on the right side so that the second spend uses the result of the first.",
      },
      task: {
        type: "code",
        tests: [
          { call: "balance_after(10, 20)", expected: "70" },
          { call: "balance_after(5, 5)", expected: "90" },
          { call: "balance_after(0, 0)", expected: "100", hidden: true },
          { call: "balance_after(60, 50)", expected: "-10", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-variables-3-preview",
      prompt: {
        id: "preview(extra) harus mengembalikan total + extra tanpa mengubah variabel global total. extra bisa 0 atau negatif. Kode ini ikut mengubah total. Perbaiki. Test seperti (preview(5), total) memeriksa hasil dan total sekaligus.",
        en: "preview(extra) must return total + extra without changing the global variable total. extra can be 0 or negative. This code changes total as well. Fix it. A test such as (preview(5), total) checks the result and total at once.",
      },
      starter: `total = 10

def preview(extra):
    global total
    total = total + extra
    return total`,
      solution: `total = 10

def preview(extra):
    return total + extra`,
      explanation: {
        id: "global total membuat assignment mengubah variabel global, dan perubahan itu tetap ada setelah function selesai. Untuk hanya menghitung, cukup baca total. Membaca tidak butuh global.",
        en: "global total makes the assignment change the global variable, and that change stays after the function ends. To only calculate, just read total. Reading needs no global.",
      },
      task: {
        type: "code",
        tests: [
          { call: "(preview(5), total)", expected: "(15, 10)" },
          { call: "preview(3) + preview(4)", expected: "27" },
          { call: "preview(0)", expected: "10", hidden: true },
          { call: "(preview(-10), total)", expected: "(0, 10)", hidden: true },
          { call: "(preview(90), total)", expected: "(100, 10)", hidden: true },
        ],
      },
    },
  ],
};

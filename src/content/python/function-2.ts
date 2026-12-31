import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "function-2" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const function2: LevelContent = {
  lesson: {
    level: "function-2",
    sections: [
      {
        title: { id: "Label baru pada nilai yang sama", en: "A new label on the same value" },
        body: {
          id: "Bayangkan variabel sebagai label yang ditempel pada sebuah nilai. Saat kamu memanggil function, parameter menjadi label kedua pada nilai yang sama.\n\nMenulis `value = ...` di dalam function memindahkan label `value` ke nilai lain. Label milik pemanggil tidak ikut pindah. Jadi mengisi ulang parameter tidak mengubah variabel milik pemanggil.\n\nDi program ini, baris 5 mengirim nilai `price`, yaitu 80. Baris 2 memindahkan `value` ke 65. Baris 6 mencetak 65, sedangkan baris 7 tetap mencetak 80.",
          en: "Think of a variable as a label stuck on a value. When you call a function, the parameter becomes a second label on the same value.\n\nWriting `value = ...` inside the function moves the label `value` to another value. The caller's label does not move with it. So assigning to a parameter does not change the caller's variable.\n\nIn this program, line 5 passes the value of `price`, which is 80. Line 2 moves `value` to 65. Line 6 prints 65, while line 7 still prints 80.",
        },
        code: `def discount(value):
    value = value - 15
    return value
price = 80
sale = discount(price)
print(sale)
print(price)`,
      },
      {
        title: { id: "Scope dan shadowing", en: "Scope and shadowing" },
        body: {
          id: "Parameter dan variabel yang dibuat di dalam function disebut lokal. Setiap pemanggilan membuat yang baru, dan nama itu tidak bisa dipakai di luar function. `if` dan loop berbeda: keduanya tidak membuat scope, jadi variabel di dalamnya milik function atau program di sekitarnya.\n\nSaat function membaca sebuah nama, Python melihat ke dalam function dulu. Kalau tidak ada, barulah ia melihat ke luar. Jika nama lokal sama dengan nama luar, yang lokal menutupi yang luar. Ini disebut shadowing.\n\nDi program ini, baris 3 membuat `size` lokal baru. Baris 4 mencetak `inside 8`. Variabel luar tidak tersentuh, jadi baris 6 mencetak `outside 5`.",
          en: "Parameters and variables created inside a function are called local. Every call creates new ones, and you cannot use those names outside the function. `if` and loops are different: they do not create a scope, so variables inside them belong to the function or program around them.\n\nWhen a function reads a name, Python looks inside the function first. Only if the name is not there does it look outside. If a local name equals an outer name, the local one hides the outer one. This is called shadowing.\n\nIn this program, line 3 creates a new local `size`. Line 4 prints `inside 8`. The outer variable is not touched, so line 6 prints `outside 5`.",
        },
        code: `size = 5
def measure():
    size = 8
    print("inside", size)
measure()
print("outside", size)`,
      },
      {
        title: { id: "Contoh trace: mengubah variabel luar", en: "Worked trace: changing an outer variable" },
        body: {
          id: "Membaca variabel luar boleh langsung. Untuk mengisinya, function harus menulis `global` dulu. Aturannya: nama yang diisi di mana pun di dalam function dianggap lokal, kecuali ada `global`. Tanpa baris 3, `total += amount` mencoba membaca `total` lokal yang belum punya nilai, dan muncul `UnboundLocalError`.\n\nBaris 6 memanggil `save(4)`. Baris 4 mengubah `total` dari 0 menjadi 4, lalu baris 5 mengembalikan 4. Nilai itu disimpan di `first`.\n\nBaris 7 memanggil `save(9)`. `total` masih 4 dari pemanggilan sebelumnya, jadi sekarang menjadi 13. Baris 8 mencetak `4 13 13`. `first` tetap 4 karena ia menyimpan nilai return saat itu, bukan terhubung ke `total`.",
          en: "You can read an outer variable directly. To assign to it, the function must first say `global`. The rule: a name that is assigned anywhere in a function counts as local, unless there is a `global`. Without line 3, `total += amount` tries to read a local `total` that has no value yet, and you get an `UnboundLocalError`.\n\nLine 6 calls `save(4)`. Line 4 changes `total` from 0 to 4, then line 5 returns 4. That value is stored in `first`.\n\nLine 7 calls `save(9)`. `total` is still 4 from the call before, so it becomes 13 now. Line 8 prints `4 13 13`. `first` stays 4 because it stores the value returned at that time and has no link to `total`.",
        },
        code: `total = 0
def save(amount):
    global total
    total += amount
    return total
first = save(4)
second = save(9)
print(first, second, total)`,
      },
      {
        title: { id: "Mengirim list ke function", en: "Passing a list to a function" },
        body: {
          id: "List adalah wadah berisi banyak nilai, dan isinya bisa diubah. Saat list dikirim ke function, tidak ada salinan yang dibuat. Parameter dan variabel pemanggil menunjuk ke list yang sama.\n\nAkibatnya, mengubah isi list lewat parameter terlihat juga di luar. Baris 2 menambah 7 ke list yang sama dengan `nums`.\n\nTetapi mengisi ulang parameter, seperti baris 3, hanya memindahkan label `items` ke list baru. `nums` tetap menunjuk list lama, sehingga outputnya `[3, 7]`.",
          en: "A list is a container that holds many values, and its contents can change. When you pass a list to a function, no copy is made. The parameter and the caller's variable point to the same list.\n\nSo changing the contents through the parameter is visible outside too. Line 2 adds 7 to the same list that `nums` uses.\n\nAssigning to the parameter, as on line 3, only moves the label `items` to a new list. `nums` still points to the old list, so the output is `[3, 7]`.",
        },
        code: `def edit(items):
    items.append(7)
    items = [50]
nums = [3]
edit(nums)
print(nums)`,
      },
      {
        title: { id: "Default berupa list dibuat sekali", en: "A default list is created once" },
        body: {
          id: "Nilai default dihitung sekali, saat baris `def` dijalankan. Ia tidak dibuat ulang di setiap pemanggilan. Untuk angka dan string hal ini tidak terasa. Untuk list, akibatnya mengejutkan.\n\nDi program ini kedua pemanggilan memakai list default yang sama. Pemanggilan pertama mengisinya dengan `\"a\"`. Pemanggilan kedua menambah `\"b\"` ke list yang sudah berisi, jadi outputnya `['a']`, lalu `['a', 'b']`.\n\nCara yang aman: tulis `box=None`, lalu di dalam function tulis `if box is None:` dan isi `box = []`. Dengan begitu setiap pemanggilan tanpa argument mendapat list baru.",
          en: "A default value is computed once, when the `def` line runs. It is not created again on every call. With numbers and strings you do not notice this. With a list, the effect is surprising.\n\nIn this program both calls use the same default list. The first call puts `\"a\"` in it. The second call adds `\"b\"` to a list that already has something in it, so the output is `['a']` and then `['a', 'b']`.\n\nThe safe way: write `box=None`, and inside the function write `if box is None:` and set `box = []`. That way every call without the argument gets a new list.",
        },
        code: `def add_item(item, box=[]):
    box.append(item)
    return box
print(add_item("a"))
print(add_item("b"))`,
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: mengira mengisi ulang parameter akan mengubah variabel luar. Kedua: mengisi variabel luar tanpa `global`. Ketiga: lupa bahwa perubahan pada variabel luar tetap ada untuk pemanggilan berikutnya.\n\nKeempat: tertukar antara mengubah isi list (`items.append(...)`) dan mengisi ulang nama (`items = ...`). Hanya yang pertama terlihat oleh pemanggil.\n\nSaat membaca function, tanyakan untuk setiap nama: ini parameter, variabel lokal, atau variabel luar? Jawabannya menentukan apa yang berubah. Jika bisa, kirim data lewat parameter dan ambil hasilnya lewat `return`, supaya function mudah ditebak.",
          en: "First mistake: thinking that assigning to a parameter changes the outer variable. Second: assigning to an outer variable without `global`. Third: forgetting that a change to an outer variable is still there for the next call.\n\nFourth: mixing up changing the contents of a list (`items.append(...)`) and assigning to the name (`items = ...`). Only the first is visible to the caller.\n\nWhen you read a function, ask about each name: is it a parameter, a local variable or an outer variable? The answer decides what changes. When you can, pass data in through parameters and get the result out with `return`, so the function is easy to predict.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-function-2-rebind",
      prompt: predict,
      explanation: {
        id: "Saat dipanggil, x menunjuk ke nilai yang sama dengan score, yaitu 20. x += 5 membuat x menunjuk ke 25, tetapi score tetap menunjuk ke 20. Kesalahan umum adalah mengira score ikut menjadi 25.",
        en: "In the call, x points to the same value as score, which is 20. x += 5 makes x point to 25, but score still points to 20. The common mistake is to think score becomes 25 too.",
      },
      task: {
        type: "output",
        code: `def lift(x):
    x += 5
    print(x)
    return x
score = 20
lift(score)
print(score)`,
      },
    },
    {
      ...base,
      id: "python-function-2-shadow",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `level = 7
def reset(level):
    level = 0
reset(level)
print(level)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "0", en: "0" },
            { id: "None", en: "None" },
            { id: "7", en: "7" },
            { id: "Error karena nama level dipakai dua kali", en: "An error because the name level is used twice" },
          ],
        },
      ],
      explanation: {
        id: "Parameter level menutupi (shadow) variabel level di luar. Baris 3 mengisi parameter, bukan variabel luar, sehingga yang tercetak tetap 7. Nama yang sama di scope berbeda tidak menimbulkan error.",
        en: "The parameter level shadows the outer variable level. Line 3 assigns to the parameter, not to the outer variable, so the program still prints 7. The same name in a different scope is not an error.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-function-2-outer-change",
      prompt: fill,
      explanation: {
        id: "Karena ada global count, baris 4 mengubah variabel luar. Perubahan itu tetap ada setelah function selesai, sehingga nilainya naik dari 10 ke 13 lalu ke 19. count tidak kembali ke 10 pada pemanggilan kedua.",
        en: "Because of global count, line 4 changes the outer variable. That change stays after the function ends, so the value goes from 10 to 13 and then to 19. count does not go back to 10 on the second call.",
      },
      task: {
        type: "trace",
        code: `count = 10
def add(step):
    global count
    count += step
add(3)
add(6)
print(count)`,
        checkpoints: [
          { line: 4, visit: 1, variables: ["step", "count"] },
          { line: 4, visit: 2, variables: ["step", "count"] },
          { line: 7, visit: 1, variables: ["count"] },
        ],
      },
    },
    {
      ...base,
      id: "python-function-2-no-global",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `count = 5
def add_one():
    count += 1
    return count
print(add_one())`,
      choices: [
        {
          prompt: { id: "Hasil", en: "Result" },
          options: [
            { id: "Mencetak 6", en: "It prints 6" },
            { id: "Mencetak 5", en: "It prints 5" },
            { id: "Mencetak 1", en: "It prints 1" },
            { id: "Error, karena count lokal belum punya nilai", en: "An error, because the local count has no value yet" },
          ],
        },
      ],
      explanation: {
        id: "count diisi di dalam add_one tanpa global, jadi Python menganggapnya lokal di seluruh function. count += 1 harus membaca count lokal dulu, padahal belum ada nilainya, sehingga muncul UnboundLocalError. Hanya membaca count tanpa mengisinya tidak menimbulkan error.",
        en: "count is assigned inside add_one without global, so Python treats it as local in the whole function. count += 1 has to read the local count first, but it has no value yet, so you get an UnboundLocalError. Only reading count, without assigning to it, would not be an error.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-function-2-list",
      prompt: {
        id: "nums adalah list, yaitu daftar nilai. append() menambah nilai di akhir list. Tulis semua output program.",
        en: "nums is a list, which is a series of values. append() adds a value at the end of the list. Write everything the program prints.",
      },
      explanation: {
        id: "items menunjuk ke list yang sama dengan nums, jadi append(6) terlihat dari nums. items = [9] hanya membuat parameter menunjuk ke list baru. Setelah itu append(1) masuk ke list baru, bukan ke nums.",
        en: "items points to the same list as nums, so append(6) is visible through nums. items = [9] only points the parameter at a new list. After that, append(1) goes into the new list, not into nums.",
      },
      task: {
        type: "output",
        code: `def change(items):
    items.append(6)
    items = [9]
    items.append(1)
    print(items)
nums = [4, 5]
change(nums)
print(nums)`,
      },
    },
    {
      ...base,
      id: "python-function-2-pure-total",
      prompt: {
        id: "add_squares(n) harus mengembalikan jumlah kuadrat 1 sampai n, dengan n bilangan bulat ≥ 0. Untuk n = 0 hasilnya 0. Pemanggilan kedua memberi hasil salah karena total berada di luar function. Perbaiki agar setiap pemanggilan menghitung dari nol.",
        en: "add_squares(n) must return the sum of the squares of 1 to n, where n is a whole number ≥ 0. For n = 0 the result is 0. The second call gives a wrong result because total lives outside the function. Fix it so every call counts from zero.",
      },
      starter: `total = 0
def add_squares(n):
    global total
    for i in range(1, n + 1):
        total += i * i
    return total`,
      solution: `def add_squares(n):
    total = 0
    for i in range(1, n + 1):
        total += i * i
    return total`,
      explanation: {
        id: "Variabel di luar function menyimpan nilainya di antara pemanggilan. Jika total = 0 ditulis di dalam function tanpa global, setiap pemanggilan mendapat total lokal baru yang bernilai 0.",
        en: "A variable outside the function keeps its value between calls. When total = 0 is written inside the function without global, every call gets a new local total that starts at 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "add_squares(3)", expected: "14" },
          { call: "[add_squares(3), add_squares(3)]", expected: "[14, 14]" },
          { call: "add_squares(0)", expected: "0", hidden: true },
          { call: "[add_squares(4), add_squares(1), add_squares(0)]", expected: "[30, 1, 0]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-function-2-swap",
      prompt: predict,
      ...varying(
        [2, 6],
        (int) => [int(1, 9), int(1, 9)],
        ([x, gap]) => ({
          explanation: {
            id: `swap hanya menukar label parameternya. Di dalam function hasilnya ${x + gap} dan ${x}, tetapi label milik pemanggil tidak ikut pindah, sehingga tetap ${x} dan ${x + gap}. Nama yang sama tidak membuat keduanya terhubung.`,
            en: `swap only moves the labels of its parameters. Inside the function they are ${x + gap} and ${x}, but the caller's labels do not move, so they are still ${x} and ${x + gap}. Equal names do not link them.`,
          },
          task: {
            type: "output",
            code: `def swap(a, b):
    a, b = b, a
    print("inside", a, b)
a = ${x}
b = ${x + gap}
swap(a, b)
print("outside", a, b)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-2-read-at-call",
      prompt: predict,
      ...varying(
        [6, 2, 3],
        (int) => [int(2, 9), int(2, 9), int(1, 5)],
        ([rate, hours, extra]) => ({
          explanation: {
            id: `bill membaca rate saat ia dipanggil, bukan saat def dijalankan. Pemanggilan pertama memakai ${rate}, hasilnya ${hours * rate}. Setelah rate menjadi ${rate + extra}, pemanggilan baru menghasilkan ${hours * (rate + extra)}. before tidak ikut berubah.`,
            en: `bill reads rate when it is called, not when the def runs. The first call uses ${rate} and gives ${hours * rate}. After rate becomes ${rate + extra}, a new call gives ${hours * (rate + extra)}. before does not change with it.`,
          },
          task: {
            type: "output",
            code: `rate = ${rate}
def bill(hours):
    return hours * rate
before = bill(${hours})
rate += ${extra}
print(before)
print(bill(${hours}))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-2-plus-equals",
      prompt: {
        id: "Pada list, items += [x] menambah x ke list yang sama. items + [x] membuat list baru. Tulis semua output program.",
        en: "For a list, items += [x] adds x to the same list. items + [x] creates a new list. Write everything the program prints.",
      },
      ...varying(
        [1, 5, 8],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([start, x, y]) => ({
          explanation: {
            id: `grow memakai +=, jadi list milik first sendiri yang bertambah menjadi [${start}, ${x}]. copy_grow mengisi items dengan list baru, sehingga hanya labelnya yang pindah dan second tetap [${start}].`,
            en: `grow uses +=, so the list of first itself grows to [${start}, ${x}]. copy_grow assigns a new list to items, so only that label moves and second stays [${start}].`,
          },
          task: {
            type: "output",
            code: `def grow(items):
    items += [${x}]
def copy_grow(items):
    items = items + [${y}]
first = [${start}]
second = [${start}]
grow(first)
copy_grow(second)
print(first)
print(second)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-2-same-name-trace",
      prompt: fill,
      ...varying(
        [7, 2],
        (int) => [int(2, 9), int(1, 9)],
        ([start, extra]) => ({
          explanation: {
            id: `Di baris 3, total adalah parameter, dan nilainya menjadi ${start * 3}. total di luar masih ${start} saat before dibuat. Baru baris 7 yang mengubah variabel luar, menjadi ${start * 3 + extra}. kept tetap ${start * 3}.`,
            en: `On line 3, total is the parameter, and it becomes ${start * 3}. The outer total is still ${start} when before is created. Only line 7 changes the outer variable, to ${start * 3 + extra}. kept stays ${start * 3}.`,
          },
          task: {
            type: "trace",
            code: `total = ${start}
def grow(total):
    total = total * 3
    return total
kept = grow(total)
before = total
total = kept + ${extra}
print(total, before)`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["total"] },
              { line: 6, visit: 1, variables: ["total", "kept", "before"] },
              { line: 7, visit: 1, variables: ["total", "kept"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-2-fresh-local",
      prompt: fill,
      ...varying(
        [5, 3],
        (int) => [int(2, 9), int(2, 9)],
        ([x, y]) => ({
          explanation: {
            id: `total_points dibuat baru di setiap pemanggilan, jadi pemanggilan kedua mulai dari 0 lagi dan baris 5 memberinya ${y}, bukan ${2 * x + y}. calls ada di luar function, sehingga nilainya terus bertambah.`,
            en: `total_points is created anew on every call, so the second call starts at 0 again and line 5 gives it ${y}, not ${2 * x + y}. calls lives outside the function, so it keeps growing.`,
          },
          task: {
            type: "trace",
            code: `calls = 0
def add_twice(x):
    global calls
    total_points = 0
    total_points += x
    total_points += x
    calls += 1
    return total_points
first = add_twice(${x})
second = add_twice(${y})
print(calls, first, second)`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["total_points", "calls"] },
              { line: 5, visit: 2, variables: ["total_points", "calls"] },
              { line: 7, visit: 2, variables: ["total_points", "calls"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-function-2-local-outside",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `def reveal():
    secret = 5
    return secret * 2
print(reveal())
print(secret)`,
      choices: [
        {
          prompt: { id: "Hasil", en: "Result" },
          options: [
            { id: "Mencetak 10, lalu 5", en: "It prints 10, then 5" },
            { id: "Mencetak 10, lalu berhenti dengan NameError", en: "It prints 10, then stops with a NameError" },
            { id: "Mencetak 10, lalu None", en: "It prints 10, then None" },
            { id: "Mencetak 10, lalu 10", en: "It prints 10, then 10" },
          ],
        },
      ],
      explanation: {
        id: "secret hanya ada di dalam reveal, dan hilang saat function selesai. Di luar, nama itu tidak dikenal, sehingga baris terakhir menimbulkan NameError. Yang keluar dari function hanya nilai return.",
        en: "secret only exists inside reveal and is gone when the function ends. Outside, the name is unknown, so the last line gives a NameError. Only the return value comes out of the function.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-function-2-default-once",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `step = 5
def jump(position, size=step):
    return position + size
step = 100
print(jump(1))`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "101", en: "101" },
            { id: "105", en: "105" },
            { id: "6", en: "6" },
            { id: "Error karena step diisi dua kali", en: "An error because step is assigned twice" },
          ],
        },
      ],
      explanation: {
        id: "Nilai default dihitung sekali, saat baris def dijalankan. Saat itu step bernilai 5, jadi size selalu 5 jika tidak dikirim. Mengganti step sesudahnya tidak mengubah default.",
        en: "A default value is computed once, when the def line runs. At that moment step is 5, so size is always 5 when it is not passed. Changing step afterwards does not change the default.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-function-2-keep-score",
      prompt: {
        id: "add_points(points) harus menambahkan points ke score di luar function dan mengembalikan totalnya. Sekarang setiap pemanggilan mulai dari 0 lagi. Perbaiki. points adalah bilangan bulat ≥ 0.",
        en: "add_points(points) must add points to the score outside the function and return the total. Right now every call starts at 0 again. Fix it. points is a whole number ≥ 0.",
      },
      starter: `score = 0
def add_points(points):
    score = 0
    score += points
    return score`,
      solution: `score = 0
def add_points(points):
    global score
    score += points
    return score`,
      explanation: {
        id: "score = 0 di dalam function membuat variabel lokal baru di setiap pemanggilan. Hapus baris itu dan tulis global score, agar yang diubah adalah variabel luar. Menghapusnya tanpa global menimbulkan UnboundLocalError.",
        en: "score = 0 inside the function creates a new local variable on every call. Remove that line and write global score, so the outer variable is changed. Removing it without global gives an UnboundLocalError.",
      },
      task: {
        type: "code",
        tests: [
          { call: "add_points(5)", expected: "5" },
          { call: "[add_points(5), add_points(3)]", expected: "[5, 8]" },
          { call: "[add_points(2), add_points(0), add_points(4)]", expected: "[2, 2, 6]", hidden: true },
          { call: "[add_points(7), score]", expected: "[7, 7]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-function-2-lowest",
      prompt: {
        id: "Tulis lowest(price) yang mengembalikan harga terkecil di antara semua harga yang sudah pernah dikirim, termasuk price. Harga adalah bilangan bulat ≥ 0. Simpan yang terkecil di variabel best di luar function. best mulai dari None, artinya belum ada harga.",
        en: "Write lowest(price), which returns the smallest of all prices passed so far, including price. Prices are whole numbers ≥ 0. Keep the smallest one in the variable best outside the function. best starts as None, which means there is no price yet.",
      },
      starter: `best = None
def lowest(price):
    return price`,
      solution: `best = None
def lowest(price):
    global best
    if best is None or price < best:
        best = price
    return best`,
      explanation: {
        id: "best harus berada di luar function agar bertahan di antara pemanggilan, dan global diperlukan karena best diisi ulang. Periksa None lebih dulu. Pakai is None, bukan not best, karena harga 0 juga dianggap False.",
        en: "best has to live outside the function so that it stays between calls, and global is needed because best is assigned. Check for None first. Check with is None instead of not best, because a price of 0 also counts as False.",
      },
      task: {
        type: "code",
        tests: [
          { call: "lowest(7)", expected: "7" },
          { call: "[lowest(8), lowest(3), lowest(5)]", expected: "[8, 3, 3]" },
          { call: "[lowest(0), lowest(4)]", expected: "[0, 0]", hidden: true },
          { call: "[lowest(2), lowest(2), lowest(9)]", expected: "[2, 2, 2]", hidden: true },
          { call: "[lowest(6), lowest(9), lowest(1)]", expected: "[6, 6, 1]", hidden: true },
        ],
      },
    },
  ],
};

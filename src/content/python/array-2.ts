import type { LevelContent } from "../types";

const base = { version: 1, level: "array-2" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

export const array2: LevelContent = {
  lesson: {
    level: "array-2",
    sections: [
      {
        title: { id: "Antrean orang", en: "A line of people" },
        body: {
          id: "Bayangkan antrean dengan nomor posisi. Kalau seseorang datang di belakang, yang lain diam saja. Kalau seseorang menyelip di depan, semua orang harus mundur satu posisi.\n\nList juga begitu. `append` menambah dan `pop()` membuang di akhir. Keduanya tidak menggeser elemen lain, jadi biasanya O(1). `insert(0, x)` menambah dan `pop(0)` membuang di awal. Elemen lain mendapat index baru, jadi biayanya O(n).\n\n`pop` mengembalikan elemen yang dibuang. `append` dan `insert` mengembalikan `None`, jadi jangan tulis `line = line.append(x)`.",
          en: "Picture a line with numbered positions. If someone arrives at the back, the others stay put. If someone squeezes in at the front, everyone has to move back one position.\n\nA list is the same. `append` adds and `pop()` removes at the end. Neither moves other elements, so they are usually O(1). `insert(0, x)` adds and `pop(0)` removes at the front. The other elements get new indexes, so the cost is O(n).\n\n`pop` returns the removed element. `append` and `insert` return `None`, so never write `line = line.append(x)`.",
        },
        code: `line = ["B", "C"]
line.append("D")
line.insert(0, "A")
print(line)
first = line.pop(0)
last = line.pop()
print(first, last)
print(line)`,
      },
      {
        title: { id: "Menyalin potongan dan menghapus", en: "Slicing and removing" },
        body: {
          id: "Slice `items[start:end]` membuat list baru dari index `start` sampai sebelum `end`. List asal tidak berubah.\n\n`items.pop(i)` membuang satu elemen di index `i` dan mengembalikannya. `del items[start:end]` membuang satu potongan dari list asal.\n\nHati-hati saat membuang elemen di dalam loop yang berjalan maju. Setelah `pop(i)`, elemen berikutnya pindah ke index `i`, lalu kenaikan `i` melewatinya. Cara paling mudah: telusuri dari belakang.",
          en: "The slice `items[start:end]` makes a new list from index `start` up to but not including `end`. The original list does not change.\n\n`items.pop(i)` removes one element at index `i` and returns it. `del items[start:end]` removes a whole piece from the original list.\n\nBe careful when you remove elements inside a forward loop. After `pop(i)`, the next element moves to index `i`, and increasing `i` skips it. The easiest fix is to walk from the back.",
        },
      },
      {
        title: { id: "Contoh trace: dua nama, satu list", en: "Worked trace: two names, one list" },
        body: {
          id: "Variabel menunjuk ke sebuah list, bukan menyimpan salinannya. Baris 2 membuat `b` menunjuk list yang sama dengan `a`. Baris 3 memakai `copy` untuk membuat list baru dengan isi yang sama.\n\nBaris 4 menambah 3 lewat `b`. Perubahan itu terlihat dari `a`. Baris 5 menambah 4 ke `c`, yang berdiri sendiri. Karena itu baris 6 mencetak `[1, 2, 3]` dan baris 7 mencetak `[1, 2, 4]`.\n\nMengirim list ke function sama saja. Mengubah isinya terlihat oleh pemanggil. Mengisi ulang parameter dengan list lain tidak berpengaruh ke luar.",
          en: "A variable points to a list, it does not hold a copy of it. Line 2 makes `b` point to the same list as `a`. Line 3 uses `copy` to make a new list with the same contents.\n\nLine 4 adds 3 through `b`. That change is visible through `a`. Line 5 adds 4 to `c`, which stands on its own. So line 6 prints `[1, 2, 3]` and line 7 prints `[1, 2, 4]`.\n\nPassing a list to a function is the same. Changing its contents is visible to the caller. Assigning another list to the parameter has no effect outside.",
        },
        code: `a = [1, 2]
b = a
c = a.copy()
b.append(3)
c.append(4)
print(a)
print(c)`,
      },
      {
        title: { id: "Salinan dangkal", en: "Shallow copies" },
        body: {
          id: "`copy` dan `[:]` hanya menyalin satu lapisan. Pada list bersarang, list luarnya baru, tetapi list di dalamnya masih sama. Di sini `copy[0]` dan `grid[0]` adalah list yang sama, sedangkan `copy[1] = [9]` hanya mengganti isi slot pada list luar `copy`.\n\nJebakan yang mirip: `[[0] * 2] * 3` berisi tiga referensi ke satu baris yang sama. Mengubah satu baris terlihat di semua baris.\n\nPakai `[[0] * 2 for _ in range(3)]`. Bentuk ini menjalankan `[0] * 2` sekali per putaran dan mengumpulkan hasilnya, jadi setiap baris dibuat sendiri.",
          en: "`copy` and `[:]` copy only one layer. With nested lists, the outer list is new, but the inner lists are still the same ones. Here `copy[0]` and `grid[0]` are the same list, while `copy[1] = [9]` only replaces a slot in the outer list of `copy`.\n\nA similar trap: `[[0] * 2] * 3` holds three references to one row. Changing one row shows up in all rows.\n\nUse `[[0] * 2 for _ in range(3)]`. This form runs `[0] * 2` once per turn and collects the results, so every row is made separately.",
        },
        code: `grid = [[1], [2]]
copy = grid[:]
copy[0].append(5)
copy[1] = [9]
print(grid[0])
print(grid[1])

rows = [[0] * 2] * 3
rows[0][0] = 1
print(rows)
good = [[0] * 2 for _ in range(3)]
good[0][0] = 1
print(good)`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Ujung belakang murah, ujung depan mahal. Slice menyalin, `pop` dan `del` mengubah. Tanda `=` tidak menyalin list.\n\nSaat menelusuri, gambar setiap list sebagai kotak, lalu tarik panah dari setiap nama ke kotaknya. Dua panah ke satu kotak berarti satu perubahan terlihat dari dua nama.",
          en: "The back end is cheap, the front end is costly. A slice copies, `pop` and `del` change. The `=` sign does not copy a list.\n\nWhen you trace, draw each list as a box, then draw an arrow from each name to its box. Two arrows to one box means one change is visible through two names.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-array-2-both-ends",
      prompt: predict,
      explanation: {
        id: "`append` dan `pop()` bekerja di akhir list, `insert(0, x)` dan `pop(0)` di awal. Jadi `a` adalah 7 dan `b` adalah 4. `append` mengubah list tetapi mengembalikan `None`, sehingga `result` bernilai `None` dan panjang list menjadi 3.",
        en: "`append` and `pop()` work at the end of the list, `insert(0, x)` and `pop(0)` at the front. So `a` is 7 and `b` is 4. `append` changes the list but returns `None`, so `result` is `None` and the length becomes 3.",
      },
      task: {
        type: "output",
        code: `line = [5, 6]
line.append(7)
line.insert(0, 4)
a = line.pop()
b = line.pop(0)
print(a, b)
print(line)
result = line.append(8)
print(result, len(line))`,
      },
    },
    {
      ...base,
      id: "python-array-2-front-cost",
      prompt: {
        id: "List `items` berisi n elemen. Mana yang perlu menggeser semua elemen lama ke index baru?",
        en: "The list `items` holds n elements. Which statement has to move all the old elements to new indexes?",
      },
      choices: [
        {
          prompt: { id: "Perintah", en: "Statement" },
          options: [
            { id: "`items.append(0)`", en: "`items.append(0)`" },
            { id: "`items.pop()`", en: "`items.pop()`" },
            { id: "`items.insert(0, 0)`", en: "`items.insert(0, 0)`" },
            { id: "`items[0] = 0`", en: "`items[0] = 0`" },
          ],
        },
      ],
      explanation: {
        id: "`insert(0, 0)` menaruh elemen di index 0, sehingga setiap elemen lama harus pindah satu posisi. Biayanya O(n). `append` dan `pop()` hanya menyentuh ujung belakang, dan `items[0] = 0` hanya menimpa satu nilai.",
        en: "`insert(0, 0)` puts an element at index 0, so every old element has to move one position. It costs O(n). `append` and `pop()` only touch the back end, and `items[0] = 0` just overwrites one value.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-array-2-slice-remove",
      prompt: predict,
      explanation: {
        id: "`nums[1:3]` menyalin index 1 dan 2 tanpa mengubah list asal. `pop(1)` membuang elemen di index 1 dan mengembalikannya, yaitu 20. Setelah itu index bergeser, sehingga `del nums[1:3]` membuang 30 dan 40. Batas akhir slice tidak ikut diambil.",
        en: "`nums[1:3]` copies indexes 1 and 2 and leaves the original list alone. `pop(1)` removes the element at index 1 and returns it, which is 20. The indexes then shift, so `del nums[1:3]` removes 30 and 40. The end of a slice is not included.",
      },
      task: {
        type: "output",
        code: `nums = [10, 20, 30, 40, 50]
part = nums[1:3]
print(part)
print(nums)
cut = nums.pop(1)
print(cut)
print(nums)
del nums[1:3]
print(nums)`,
      },
    },
    {
      ...base,
      id: "python-array-2-remove-loop",
      prompt: {
        id: "Kode ini ingin membuang semua 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "This code tries to remove every 0. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      explanation: {
        id: "Setelah `pop(i)`, elemen di kanan bergeser ke index `i`, lalu `i += 1` melewatinya. Akibatnya 0 kedua tidak pernah diperiksa dan tetap ada. Perbaikannya adalah menelusuri mundur, atau tidak menaikkan `i` setelah membuang.",
        en: "After `pop(i)`, the element to the right moves into index `i`, and then `i += 1` skips it. So the second 0 is never checked and stays. The fix is to walk backward, or not to increase `i` after removing.",
      },
      task: {
        type: "trace",
        code: `data = [5, 0, 0, 7]
i = 0
while i < len(data):
    if data[i] == 0:
        data.pop(i)
    i += 1
print(len(data))`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["i", "data"] },
          { line: 4, visit: 3, variables: ["i", "data"] },
          { line: 7, visit: 1, variables: ["data"] },
        ],
      },
    },
    {
      ...base,
      id: "python-array-2-shallow-copy",
      prompt: predict,
      explanation: {
        id: "`copy` hanya menyalin list luar. List di dalamnya masih dipakai bersama, jadi `table[0].append(9)` terlihat dari `grid`. Mengganti `table[1]` atau menambah elemen ke `table` hanya mengubah list luar milik `copy`.",
        en: "`copy` copies only the outer list. The inner lists are still shared, so `table[0].append(9)` is visible through `grid`. Replacing `table[1]` or adding an element to `table` changes only the outer list of `copy`.",
      },
      task: {
        type: "output",
        code: `def change(table):
    table[0].append(9)
    table[1] = [7]
    table.append([8])

grid = [[1], [2]]
copy = grid.copy()
change(copy)
print(len(grid), len(copy))
print(grid[0])
print(grid[1])`,
      },
    },
    {
      ...base,
      id: "python-array-2-remove-negatives",
      prompt: {
        id: "Tulis `remove_negatives(values)` yang membuang semua angka di bawah 0 dari list yang diberikan. Ubah list itu sendiri, jangan membuat list baru sebagai pengganti. Urutan angka lain tetap sama, 0 tidak dibuang, dan function tidak perlu mengembalikan apa pun.",
        en: "Write `remove_negatives(values)`, which removes every number below 0 from the given list. Change that list itself, do not build a new one to replace it. The other numbers keep their order, 0 stays, and the function does not need to return anything.",
      },
      starter: `def remove_negatives(values):
    pass`,
      solution: `def remove_negatives(values):
    for i in range(len(values) - 1, -1, -1):
        if values[i] < 0:
            values.pop(i)`,
      explanation: {
        id: "Menelusuri mundur aman, karena `pop(i)` hanya menggeser elemen yang sudah diperiksa. Menulis `values = [...]` di dalam function hanya membuat nama lokal menunjuk list baru, sehingga list milik pemanggil tidak berubah.",
        en: "Walking backward is safe, because `pop(i)` only moves elements that were already checked. Writing `values = [...]` inside the function only points the local name at a new list, so the caller's list does not change.",
      },
      task: {
        type: "code",
        tests: [
          { call: "(lambda a: [remove_negatives(a), a][1])([3, -1, 4])", expected: "[3, 4]" },
          { call: "(lambda a: [remove_negatives(a), a][1])([1, 2])", expected: "[1, 2]" },
          { call: "(lambda a: [remove_negatives(a), a][1])([-1, -2, 5, -3, -4])", expected: "[5]", hidden: true },
          { call: "(lambda a: [remove_negatives(a), a][1])([0, -5, 0])", expected: "[0, 0]", hidden: true },
          { call: "(lambda a: [remove_negatives(a), a][1])([])", expected: "[]", hidden: true },
        ],
      },
    },
  ],
};

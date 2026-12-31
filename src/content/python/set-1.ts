import type { LevelContent } from "../types";

const base = { version: 1, level: "set-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const set1: LevelContent = {
  lesson: {
    level: "set-1",
    sections: [
      {
        title: { id: "Set seperti daftar tamu", en: "A set is like a guest list" },
        body: {
          id: "Daftar tamu di pintu pesta hanya mencatat setiap nama sekali. Kalau orang yang sama datang lagi, daftarnya tidak bertambah. Penjaga cukup menjawab: nama ini ada atau tidak?\n\n`set` adalah kumpulan nilai unik. Set kosong dibuat dengan `set()`, karena `{}` adalah dictionary kosong. `add` menambah nilai, `in` mengecek keanggotaan, dan `len` memberi banyaknya nilai.\n\nUntuk menghapus ada `remove`, yang menimbulkan `KeyError` kalau nilainya tidak ada, dan `discard`, yang diam saja. Set tidak punya index, jadi `guests[0]` menimbulkan `TypeError`.",
          en: "The guest list at a party door records each name only once. If the same person arrives again, the list does not grow. The guard only answers: is this name on it or not?\n\nA `set` is a collection of unique values. You create an empty one with `set()`, because `{}` is an empty dictionary. `add` adds a value, `in` checks membership, and `len` gives the number of values.\n\nTo delete there is `remove`, which raises `KeyError` when the value is missing, and `discard`, which does nothing then. A set has no indexes, so `guests[0]` raises `TypeError`.",
        },
        code: `guests = set()
guests.add("Ana")
guests.add("Budi")
guests.add("Ana")
print(len(guests))
print("Ana" in guests)
guests.remove("Ana")
guests.discard("Cici")
print("Ana" in guests, len(guests))`,
      },
      {
        title: { id: "Duplikat dan urutan", en: "Duplicates and order" },
        body: {
          id: "Set tidak menjanjikan urutan. Jangan mengandalkan urutan saat meloop atau mencetak set. Kalau butuh urutan yang pasti, tulis `sorted(my_set)`, yang mengembalikan list terurut.\n\n`set(items)` membuang pengulangan dengan singkat. List asli tidak berubah.\n\nPada program di bawah, baris 3 mencetak nilai unik secara terurut, dan baris 4 membuktikan bahwa `items` masih berisi lima nilai. Kalau urutan kemunculan pertama harus dijaga, loop list-nya dan catat di set nilai yang sudah dilihat.",
          en: "A set does not promise any order. Do not rely on the order when you loop over a set or print it. When you need a fixed order, write `sorted(my_set)`, which returns a sorted list.\n\n`set(items)` removes repeats in one short step. The original list does not change.\n\nIn the program below, line 3 prints the unique values sorted, and line 4 shows that `items` still holds five values. If the order of first appearance must be kept, loop over the list and record the values you have seen in a set.",
        },
        code: `items = [5, 2, 5, 9, 2]
unique = set(items)
print(sorted(unique))
print(len(items))`,
      },
      {
        title: { id: "Mencari nilai yang sudah dilihat", en: "Finding values you have seen" },
        body: {
          id: "Untuk tahu apakah sebuah nilai ada di list, `in` memeriksa elemen satu per satu. Makin panjang list, makin banyak pemeriksaan. `in` pada set menemukan nilai lewat hash, yaitu angka yang dihitung dari nilai itu, tanpa menyisir semuanya, sehingga rata-rata waktunya hampir sama walau isinya banyak.\n\nPola yang sering dipakai: selama meloop, cek dulu dengan `in`, lalu `add`. Temuan pertama yang sudah ada adalah nilai berulang pertama.\n\nJejaki programnya. `k` ditambah, lalu `o`, lalu `d`. Saat `o` muncul lagi, baris 4 mencetak `o` dan `break` menghentikan loop.",
          en: "To find out whether a value is in a list, `in` checks the elements one by one. The longer the list, the more checks. `in` on a set finds a value by its hash, a number computed from the value, without scanning everything, so on average it takes about the same time even with many values.\n\nA common pattern: while looping, check with `in` first, then `add`. The first value that is already there is the first repeated value.\n\nTrace the program. `k` is added, then `o`, then `d`. When `o` appears again, line 4 prints `o` and `break` stops the loop.",
        },
        code: `seen = set()
for ch in "kodok":
    if ch in seen:
        print(ch)
        break
    seen.add(ch)`,
      },
      {
        title: { id: "Apa yang dianggap sama", en: "What counts as the same" },
        body: {
          id: "Angka, string, dan tuple dibandingkan dari isinya. Tuple adalah deretan nilai yang tidak bisa diubah, ditulis dalam kurung. Dua tuple `(1, 2)` dianggap satu nilai.\n\nList tidak bisa dimasukkan ke set, karena isinya bisa berubah. Python menimbulkan `TypeError`.\n\nClass adalah cetakan untuk membuat object, misalnya `Tag()`. Kalau class punya `__init__`, isinya berjalan saat object dibuat, dan `self` adalah object itu. Object dari class buatanmu, kalau class itu tidak mengatur kesamaan sendiri, dibandingkan dari identitasnya. Dua object dengan isi sama tetap dua nilai. Pada program di bawah, baris 9 mencetak `True` dan baris 10 mencetak `False`, karena `Tag()` membuat object baru.",
          en: "Numbers, strings and tuples are compared by content. A tuple is a series of values that cannot be changed, written in parentheses. Two tuples `(1, 2)` count as one value.\n\nA list cannot go into a set, because its content can change. Python raises `TypeError`.\n\nA class is a template for making objects, for example `Tag()`. If a class has `__init__`, its body runs when an object is created, and `self` is that object. Objects of your own class, when the class does not define equality itself, are compared by identity. Two objects with the same content are still two values. In the program below, line 9 prints `True` and line 10 prints `False`, because `Tag()` creates a new object.",
        },
        code: `pairs = {(1, 2)}
print((1, 2) in pairs)

class Tag:
    pass

first = Tag()
tags = {first}
print(first in tags)
print(Tag() in tags)`,
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-set-1-add-delete",
      prompt: predict,
      explanation: {
        id: "Menambah `\"red\"` untuk kedua kalinya tidak berpengaruh, jadi panjangnya 2. `remove` menghapus red, dan `discard` pada nilai yang tidak ada tidak melakukan apa pun. `add` selalu mengembalikan `None`, bukan `True` atau `False`.",
        en: "Adding `\"red\"` a second time does nothing, so the length is 2. `remove` deletes red, and `discard` on a missing value does nothing. `add` always returns `None`, not `True` or `False`.",
      },
      task: {
        type: "output",
        code: `colors = set()
colors.add("red")
colors.add("blue")
colors.add("red")
print(len(colors))
colors.remove("red")
colors.discard("green")
print("red" in colors, len(colors))
print(colors.add("blue"))
print(sorted(colors))`,
      },
    },
    {
      ...base,
      id: "python-set-1-sorted",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `seen = {3, 1, 3, 2, 1}
seen.add(3)
print(len(seen), sorted(seen))`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "6 [1, 1, 2, 3, 3, 3]", en: "6 [1, 1, 2, 3, 3, 3]" },
            { id: "3 [3, 1, 2]", en: "3 [3, 1, 2]" },
            { id: "3 [1, 2, 3]", en: "3 [1, 2, 3]" },
            { id: "4 [1, 2, 3, 3]", en: "4 [1, 2, 3, 3]" },
          ],
        },
      ],
      explanation: {
        id: "Set menyimpan tiap nilai sekali, jadi menambah 3 lagi tidak mengubah apa pun. `sorted` mengembalikan list baru yang terurut dari kecil ke besar, bukan sesuai urutan penulisan.",
        en: "A set keeps each value once, so adding 3 again changes nothing. `sorted` returns a new list ordered from small to large, not in the order the values were written.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-set-1-first-repeat",
      prompt: fill,
      explanation: {
        id: "Sebelum menambah, loop memeriksa apakah nilainya sudah pernah dilihat. Nilai 8 muncul lagi pada putaran ketiga, jadi `repeat = 8` dan `break` berjalan. Nilai 5 yang juga berulang tidak pernah dicapai.",
        en: "Before adding, the loop checks whether the value was seen already. 8 shows up again on the third pass, so `repeat = 8` and `break` runs. The repeated 5 is never reached.",
      },
      task: {
        type: "trace",
        code: `numbers = [8, 5, 8, 5]
seen = set()
repeat = -1
for x in numbers:
    if x in seen:
        repeat = x
        break
    seen.add(x)
size = len(seen)`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["x", "repeat"] },
          { line: 6, visit: 1, variables: ["x", "repeat"] },
          { line: 9, visit: 1, variables: ["repeat", "size"] },
        ],
      },
    },
    {
      ...base,
      id: "python-set-1-identity",
      prompt: predict,
      explanation: {
        id: "`Box` tidak mengatur kesamaan sendiri, jadi set membandingkan identitas. `a` dan `b` adalah dua object, sedangkan `c` adalah object yang sama dengan `a`. `Box(1)` yang baru tidak ada di set. Tuple dibandingkan dari isinya, sehingga `(1, 2)` hanya tersimpan sekali.",
        en: "`Box` does not define equality itself, so the set compares identity. `a` and `b` are two objects, while `c` is the same object as `a`. A new `Box(1)` is not in the set. Tuples are compared by content, so `(1, 2)` is stored only once.",
      },
      task: {
        type: "output",
        code: `class Box:
    def __init__(self, number):
        self.number = number

a = Box(1)
b = Box(1)
c = a
boxes = {a, b, c}
print(len(boxes))
print(c in boxes)
print(Box(1) in boxes)
points = {(1, 2), (1, 2)}
print(len(points), (1, 2) in points)`,
      },
    },
    {
      ...base,
      id: "python-set-1-has-cost",
      prompt: {
        id: "Hitung hanya pemanggilan `print()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `print()` calls when `work(n)` is called once. How many are there for n = 6, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Loop pertama mencetak sekali per putaran, walaupun set hanya pernah berisi 0, 1, dan 2. Loop kedua berjalan `n` kali dan mencetak sekali per putaran, apa pun hasil `in`. Totalnya 2n, linear.",
        en: "The first loop prints once per pass, although the set only ever holds 0, 1 and 2. The second loop runs `n` times and prints once per pass, whatever `in` returns. The total is 2n, linear.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    seen = set()
    for i in range(n):
        seen.add(i % 3)
        print("add", i)
    for i in range(n):
        print(i in seen)`,
        call: "work(n)",
        n: 6,
        formula: "2n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "python-set-1-unique",
      prompt: {
        id: "`unique(xs)` harus mengembalikan list baru berisi nilai `xs` tanpa duplikat, sesuai urutan kemunculan pertama. `xs` boleh kosong dan tidak boleh diubah.",
        en: "`unique(xs)` must return a new list with the values of `xs` without duplicates, in the order of first appearance. `xs` may be empty and must not be changed.",
      },
      starter: `def unique(xs):
    return xs`,
      solution: `def unique(xs):
    seen = set()
    result = []
    for x in xs:
        if x not in seen:
            seen.add(x)
            result.append(x)
    return result`,
      explanation: {
        id: "Set mencatat nilai yang sudah dilihat, dan list `result` menjaga urutannya. `list(set(xs))` memang membuang duplikat, tetapi urutan kemunculan pertama tidak dijamin.",
        en: "The set records the values already seen, and the list `result` keeps the order. `list(set(xs))` does remove duplicates, but the order of first appearance is not guaranteed.",
      },
      task: {
        type: "code",
        tests: [
          { call: "unique([2, 1, 2, 3, 1])", expected: "[2, 1, 3]" },
          { call: "unique([5, 5, 5])", expected: "[5]" },
          { call: "unique([])", expected: "[]", hidden: true },
          { call: "unique([0, -1, 0])", expected: "[0, -1]", hidden: true },
          { call: "(lambda xs: [unique(xs), xs])([3, 1, 3])", expected: "[[3, 1], [3, 1, 3]]", hidden: true },
        ],
      },
    },
  ],
};

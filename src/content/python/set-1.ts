import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "python-set-1-copy",
      prompt: predict,
      ...varying(
        [6, 12, 28, 33],
        (int) => [int(1, 9), int(11, 19), int(21, 29), int(31, 39)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `\`set(items)\` menyalin nilai yang ada saat itu, yaitu ${a} dan ${b}. Menambah ${c} ke list sesudahnya tidak masuk ke set. \`sorted\` juga membuat list baru, jadi \`append\` ke sana tidak mengubah set.`,
            en: `\`set(items)\` copies the values that exist at that moment, ${a} and ${b}. Adding ${c} to the list afterwards does not reach the set. \`sorted\` makes a new list too, so \`append\` on it does not change the set.`,
          },
          task: {
            type: "output",
            code: `items = [${a}, ${b}, ${a}]
unique = set(items)
items.append(${c})
print(len(items), len(unique))
print(${c} in unique)
ordered = sorted(unique)
ordered.append(${d})
print(len(ordered), len(unique))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-set-1-guest-check",
      prompt: predict,
      ...varying(
        [5, 14, 21, 36],
        (int) => [int(1, 9), int(11, 19), int(21, 29), int(31, 39)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Loop berjalan atas \`arrivals\`, bukan atas set. Jadi ${b} dicetak dua kali karena muncul dua kali di \`arrivals\`, dan ${d} dilewati karena tidak diundang. \`in\` tidak mengubah set, jadi panjangnya tetap 3.`,
            en: `The loop runs over \`arrivals\`, not over the set. So ${b} is printed twice because it appears twice in \`arrivals\`, and ${d} is skipped because it was not invited. \`in\` does not change the set, so its length stays 3.`,
          },
          task: {
            type: "output",
            code: `invited = {${a}, ${b}, ${c}}
arrivals = [${b}, ${d}, ${b}, ${a}]
for guest in arrivals:
    if guest in invited:
        print(guest)
print(len(invited))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-set-1-toggle",
      prompt: predict,
      ...varying(
        [7, 11, 24],
        (int) => [int(1, 9), int(11, 19), int(21, 29)],
        ([a, b, c]) => ({
          explanation: {
            id: `Setiap nilai dihapus kalau sudah ada, dan ditambah kalau belum. Jadi panjangnya naik turun: 1, 2, 1, 2, 1, 2. ${a} muncul tiga kali sehingga akhirnya ada. ${b} muncul dua kali sehingga akhirnya tidak ada.`,
            en: `Each value is removed when it is there and added when it is not. So the length goes up and down: 1, 2, 1, 2, 1, 2. ${a} appears three times, so it ends up inside. ${b} appears twice, so it ends up gone.`,
          },
          task: {
            type: "output",
            code: `lit = set()
for room in [${a}, ${b}, ${a}, ${c}, ${b}, ${a}]:
    if room in lit:
        lit.remove(room)
    else:
        lit.add(room)
    print(len(lit))
print(${a} in lit, ${b} in lit)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-set-1-remove-missing",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `tags = {"a", "b"}
tags.discard("z")
print(len(tags))
tags.remove("z")
print("done")`,
      choices: [
        {
          prompt: { id: "Hasil", en: "Result" },
          options: [
            { id: "Mencetak 2 lalu done", en: "Prints 2, then done" },
            { id: "KeyError sebelum mencetak apa pun", en: "KeyError before anything is printed" },
            { id: "Mencetak 2, lalu KeyError", en: "Prints 2, then KeyError" },
            { id: "Mencetak 1 lalu done", en: "Prints 1, then done" },
          ],
        },
      ],
      explanation: {
        id: "`discard` pada nilai yang tidak ada diam saja, jadi 2 tercetak. `remove` pada nilai yang tidak ada menimbulkan `KeyError`, sehingga done tidak pernah tercetak.",
        en: "`discard` on a missing value does nothing, so 2 is printed. `remove` on a missing value raises `KeyError`, so done is never printed.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-set-1-count-repeats",
      prompt: fill,
      ...varying(
        [3, 17, 22],
        (int) => [int(1, 9), int(11, 19), int(21, 29)],
        ([a, b, c]) => ({
          explanation: {
            id: `Setiap nilai yang sudah ada menambah \`repeats\`, tanpa berhenti. Itu terjadi untuk ${a} (dua kali) dan ${b} (sekali), jadi \`repeats\` = 3. Set hanya berisi ${a}, ${b}, dan ${c}, jadi \`unique\` = 3.`,
            en: `Every value that is already there raises \`repeats\`, without stopping. That happens for ${a} (twice) and ${b} (once), so \`repeats\` = 3. The set only holds ${a}, ${b} and ${c}, so \`unique\` = 3.`,
          },
          task: {
            type: "trace",
            code: `nums = [${a}, ${b}, ${a}, ${c}, ${a}, ${b}]
seen = set()
repeats = 0
for x in nums:
    if x in seen:
        repeats += 1
    else:
        seen.add(x)
unique = len(seen)`,
            checkpoints: [
              { line: 6, visit: 2, variables: ["x", "repeats"] },
              { line: 9, visit: 1, variables: ["repeats", "unique"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-set-1-mutated-object",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `class User:
    def __init__(self, name):
        self.name = name

user = User("Ana")
online = {user}
user.name = "Budi"
online.add(user)
print(user in online, len(online))`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "True 1", en: "True 1" },
            { id: "True 2", en: "True 2" },
            { id: "False 1", en: "False 1" },
            { id: "False 2", en: "False 2" },
          ],
        },
      ],
      explanation: {
        id: "`User` tidak mengatur kesamaan sendiri, jadi set melihat identitas object. Mengubah `name` tidak membuat object baru, jadi `user` tetap ditemukan dan `add` tidak menambah apa pun.",
        en: "`User` does not define equality itself, so the set looks at object identity. Changing `name` does not create a new object, so `user` is still found and `add` adds nothing.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-set-1-fix-duplicate",
      prompt: {
        id: "Perbaiki `has_duplicate(xs)`. Fungsi ini harus mengembalikan `True` hanya kalau ada nilai yang muncul lebih dari sekali. Untuk list kosong, kembalikan `False`.",
        en: "Fix `has_duplicate(xs)`. It must return `True` only when some value appears more than once. For an empty list, return `False`.",
      },
      starter: `def has_duplicate(xs):
    seen = set()
    for x in xs:
        seen.add(x)
        if x in seen:
            return True
    return False`,
      solution: `def has_duplicate(xs):
    seen = set()
    for x in xs:
        if x in seen:
            return True
        seen.add(x)
    return False`,
      explanation: {
        id: "Kalau nilai ditambah dulu, `x in seen` pasti `True`, bahkan pada kemunculan pertama. Periksa dulu, baru tambah.",
        en: "When the value is added first, `x in seen` is always `True`, even on its first appearance. Check first, then add.",
      },
      task: {
        type: "code",
        tests: [
          { call: "has_duplicate([1, 2, 1])", expected: "True" },
          { call: "has_duplicate([1, 2, 3])", expected: "False" },
          { call: "has_duplicate([])", expected: "False", hidden: true },
          { call: "has_duplicate([4, 5, 6, 6])", expected: "True", hidden: true },
          { call: "has_duplicate([0])", expected: "False", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-set-1-jumps",
      prompt: fill,
      ...varying(
        [2, 0, 1],
        (int) => [int(0, 3), int(0, 2), int(0, 1)],
        (picks) => {
          const free = [1, 2, 3, 4];
          const [p, q, r] = picks.map((i) => free.splice(i, 1)[0]);
          const jumps = [0, 0, 0, 0, 0];
          jumps[0] = p;
          jumps[p] = q;
          jumps[q] = r;
          jumps[r] = p;
          return {
            explanation: {
              id: `Program melompat 0, ${p}, ${q}, ${r}, lalu kembali ke ${p}. ${p} sudah ada di \`visited\`, jadi loop berhenti dengan \`i\` = ${p}. Ada 4 posisi yang dikunjungi. Posisi ${free[0]} tidak pernah dicapai. Tanpa set, loop ini tidak akan berhenti.`,
              en: `The program jumps 0, ${p}, ${q}, ${r}, then back to ${p}. ${p} is already in \`visited\`, so the loop stops with \`i\` = ${p}. 4 positions were visited. Position ${free[0]} is never reached. Without the set this loop would not end.`,
            },
            task: {
              type: "trace",
              code: `jumps = [${jumps.join(", ")}]
visited = set()
i = 0
while i not in visited:
    visited.add(i)
    i = jumps[i]
count = len(visited)`,
              checkpoints: [
                { line: 6, visit: 2, variables: ["i"] },
                { line: 6, visit: 4, variables: ["i"] },
                { line: 7, visit: 1, variables: ["count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-set-1-missing",
      prompt: {
        id: "Tulis `missing(n, xs)`. Kembalikan list berisi angka dari 1 sampai `n` yang tidak ada di `xs`, dari kecil ke besar. `xs` boleh berisi duplikat dan angka di luar 1 sampai `n`. Kalau `n` adalah 0, kembalikan list kosong.",
        en: "Write `missing(n, xs)`. Return a list of the numbers from 1 to `n` that are not in `xs`, from small to large. `xs` may hold duplicates and numbers outside 1 to `n`. When `n` is 0, return an empty list.",
      },
      starter: `def missing(n, xs):
    return []`,
      solution: `def missing(n, xs):
    present = set(xs)
    result = []
    for value in range(1, n + 1):
        if value not in present:
            result.append(value)
    return result`,
      explanation: {
        id: "Masukkan `xs` ke set sekali, lalu periksa setiap angka 1 sampai `n` dengan `in`. Meloop `xs` saja tidak cukup, karena angka yang hilang tidak ada di `xs`.",
        en: "Put `xs` into a set once, then check every number from 1 to `n` with `in`. Looping over `xs` alone is not enough, because the missing numbers are not in `xs`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "missing(5, [2, 4])", expected: "[1, 3, 5]" },
          { call: "missing(3, [3, 1, 2])", expected: "[]" },
          { call: "missing(0, [1])", expected: "[]", hidden: true },
          { call: "missing(4, [])", expected: "[1, 2, 3, 4]", hidden: true },
          { call: "missing(3, [2, 2, 9, -1])", expected: "[1, 3]", hidden: true },
        ],
      },
    },
  ],
};

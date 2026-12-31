import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "hash-map-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const hashMap1: LevelContent = {
  lesson: {
    level: "hash-map-1",
    sections: [
      {
        title: { id: "Mencari lewat nama", en: "Looking up by name" },
        body: {
          id: "Di penitipan tas, kamu memberi nomor tiket dan petugas langsung mengambil tasmu. Petugas tidak membuka semua tas satu per satu. Hash map bekerja dengan ide yang sama: kamu memberi key, lalu mendapat value yang berpasangan dengannya.\n\nDi Python, hash map bernama `dict`. `ages[\"Ana\"] = 20` menyimpan pasangan, `ages[\"Ana\"]` mengambil value, `in` memeriksa apakah sebuah key ada, `del` menghapus pasangan, dan `len` memberi jumlah pasangan.\n\nSatu key hanya punya satu value. Kalau kamu menyimpan ke key yang sudah ada, value lama diganti. Jumlah pasangan tidak bertambah.",
          en: "At a bag counter, you hand over a ticket number and the clerk fetches your bag directly. The clerk does not open every bag one by one. A hash map uses the same idea: you give a key and get back the value paired with it.\n\nIn Python, the hash map is called `dict`. `ages[\"Ana\"] = 20` stores a pair, `ages[\"Ana\"]` reads a value, `in` checks whether a key exists, `del` removes a pair, and `len` gives the number of pairs.\n\nOne key has only one value. When you store into a key that already exists, the old value is replaced. The number of pairs does not grow.",
        },
        code: `ages = {}
ages["Ana"] = 20
ages["Budi"] = 25
ages["Ana"] = 21
print(ages["Ana"], len(ages))
del ages["Budi"]
print("Budi" in ages, len(ages))`,
      },
      {
        title: { id: "Key yang tidak ada", en: "A missing key" },
        body: {
          id: "Membaca `notes[\"z\"]` untuk key yang tidak ada menimbulkan `KeyError`. `notes.get(\"z\")` tidak menimbulkan error dan mengembalikan `None`. Kamu juga bisa memberi nilai cadangan: `notes.get(\"z\", -1)`.\n\nMasalahnya, sebuah key juga bisa menyimpan `None` sebagai value. `get` tanpa nilai cadangan tidak bisa membedakan keduanya, tetapi `in` bisa.\n\nValue `0` juga sah. Kalau kamu menulis `if notes.get(key):`, angka `0` dianggap salah, seolah key itu tidak ada.",
          en: "Reading `notes[\"z\"]` for a missing key raises `KeyError`. `notes.get(\"z\")` raises no error and returns `None`. You can also give a fallback value: `notes.get(\"z\", -1)`.\n\nThe catch is that a key can also store `None` as its value. `get` without a fallback cannot tell the two apart, but `in` can.\n\nThe value `0` is real too. If you write `if notes.get(key):`, the number `0` counts as false, as if the key were missing.",
        },
        code: `notes = {"x": None, "y": 0}
print(notes.get("x"), "x" in notes)
print(notes.get("z"), "z" in notes)
print(notes.get("y"), "y" in notes)
print(notes.get("z", -1))`,
      },
      {
        title: { id: "Dari key ke tempat", en: "From key to place" },
        body: {
          id: "Di balik layar, ada fungsi hash. Fungsi ini mengubah key menjadi sebuah angka, lalu angka itu menunjuk ke sebuah tempat di dalam tabel. Saat mencari, program menghitung angka yang sama dan langsung pergi ke tempat itu.\n\nDua key berbeda kadang mendapat tempat yang sama. Ini disebut collision. Program lalu harus memeriksa lebih dari satu tempat.\n\nKarena itu lookup disebut O(1) rata-rata. Kalau key tersebar merata, pencarian hanya memeriksa sedikit key, berapa pun besar `dict`. Dalam kasus buruk, banyak key bertabrakan dan pencarian menjadi O(n).",
          en: "Behind the scenes there is a hash function. It turns a key into a number, and that number points to a place in a table. When searching, the program computes the same number and goes straight to that place.\n\nTwo different keys sometimes get the same place. This is called a collision. The program then has to check more than one place.\n\nThat is why lookup is called O(1) on average. When keys are spread evenly, a search checks only a few keys, however large the `dict` is. In a bad case many keys collide and a search becomes O(n).",
        },
      },
      {
        title: { id: "Jenis key", en: "Kinds of keys" },
        body: {
          id: "`dict` membandingkan key dari nilainya. Angka `1` dan string `\"1\"` adalah dua key yang berbeda. Sebaliknya, `1` dan `1.0` sama nilainya, sehingga menjadi satu key.\n\nKey harus bisa di-hash. String, angka, dan tuple boleh. List tidak boleh, karena isinya bisa berubah, dan Python menimbulkan `TypeError`.\n\nDi program ini, baris 4 mengganti value milik key `1`. Baris 5 mencetak `2 c`.",
          en: "A `dict` compares keys by value. The number `1` and the string `\"1\"` are two different keys. On the other hand, `1` and `1.0` are equal, so they are one key.\n\nA key must be hashable. Strings, numbers and tuples are fine. A list is not, because its content can change, and Python raises `TypeError`.\n\nIn this program, line 4 replaces the value of key `1`. Line 5 prints `2 c`.",
        },
        code: `table = {}
table[1] = "a"
table["1"] = "b"
table[1.0] = "c"
print(len(table), table[1])`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "`dict` mengingat urutan key pertama kali dimasukkan. Mengganti value tidak memindahkan key, tetapi menghapus lalu memasukkan lagi memindahkannya ke akhir. Loop `for key, value in ages.items():` memberi satu pasangan per putaran, sesuai urutan itu.\n\nSaat menelusuri program, catat isi `dict` setelah setiap penyimpanan dan `del`. Tanyakan: apakah key ini sudah ada? Apa type-nya? Apakah value `0` atau `None` mungkin muncul?",
          en: "A `dict` remembers the order in which keys were first inserted. Replacing a value does not move the key, but deleting it and inserting it again moves it to the end. The loop `for key, value in ages.items():` gives one pair per turn, in that order.\n\nWhen you trace a program, write down the `dict` after every store and `del`. Ask: does this key already exist? What is its type? Can the value be `0` or `None`?",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-hash-map-1-overwrite",
      prompt: predict,
      explanation: {
        id: "Menyimpan ke key `\"apple\"` yang sudah ada mengganti nilainya menjadi 8, bukan menambah pasangan baru. Jadi panjangnya tetap 2. Key `\"kiwi\"` tidak pernah disimpan, sehingga `get` mengembalikan `None`, atau 0 jika itu nilai cadangannya. `stock[\"kiwi\"]` justru akan menimbulkan `KeyError`.",
        en: "Storing into the existing key `\"apple\"` replaces its value with 8 instead of adding a pair. So the length stays 2. The key `\"kiwi\"` was never stored, so `get` returns `None`, or 0 when that is the fallback. `stock[\"kiwi\"]` would raise `KeyError` instead.",
      },
      task: {
        type: "output",
        code: `stock = {}
stock["apple"] = 3
stock["banana"] = 5
stock["apple"] = 8
print(len(stock))
print(stock["apple"])
print(stock.get("kiwi"))
print(stock.get("kiwi", 0))`,
      },
    },
    {
      ...base,
      id: "python-hash-map-1-key-types",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `names = {}
names[1] = "number"
names["1"] = "string"
print(len(names), names[1])`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "1 string", en: "1 string" },
            { id: "2 number", en: "2 number" },
            { id: "2 string", en: "2 string" },
            { id: "1 number", en: "1 number" },
          ],
        },
      ],
      explanation: {
        id: "Angka `1` dan string `\"1\"` tidak sama, jadi keduanya adalah key yang berbeda. Panjangnya 2 dan `names[1]` tetap `\"number\"`.",
        en: "The number `1` and the string `\"1\"` are not equal, so they are different keys. The length is 2 and `names[1]` is still `\"number\"`.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-hash-map-1-zero",
      prompt: fill,
      explanation: {
        id: "Nilai milik `\"Ana\"` adalah 0, yaitu nilai yang sah. `\"Ana\" in scores` tetap `True` karena key itu ada. `del` menghapus seluruh pasangan `\"Budi\"`, sehingga panjangnya turun menjadi 1 dan `get` memberi `None`.",
        en: "The value of `\"Ana\"` is 0, which is a real value. `\"Ana\" in scores` is still `True` because the key exists. `del` removes the whole `\"Budi\"` pair, so the length drops to 1 and `get` gives `None`.",
      },
      task: {
        type: "trace",
        code: `scores = {}
scores["Ana"] = 0
scores["Budi"] = 8
found = "Ana" in scores
first = scores["Ana"]
del scores["Budi"]
left = len(scores)
gone = scores.get("Budi")`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["found", "first"] },
          { line: 8, visit: 1, variables: ["left", "gone"] },
        ],
      },
    },
    {
      ...base,
      id: "python-hash-map-1-order",
      prompt: predict,
      explanation: {
        id: "`dict` mengingat urutan key pertama kali dimasukkan. Mengganti nilai `\"a\"` tidak memindahkannya. Sebaliknya, `\"b\"` dihapus lalu dimasukkan lagi, sehingga ia pindah ke urutan terakhir.",
        en: "A `dict` remembers the order in which keys were first inserted. Replacing the value of `\"a\"` does not move it. `\"b\"` is deleted and inserted again, so it moves to the end.",
      },
      task: {
        type: "output",
        code: `jobs = {}
jobs["a"] = 1
jobs["b"] = 2
jobs["c"] = 3
jobs["a"] = 10
del jobs["b"]
jobs["b"] = 20
for key, value in jobs.items():
    print(key, value)`,
      },
    },
    {
      ...base,
      id: "python-hash-map-1-bucket",
      prompt: {
        id: "Ini tabel hash sederhana: nomor tempat sebuah key adalah panjang key modulo 4. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This is a toy hash table: the slot of a key is its length modulo 4. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "`\"bee\"` punya panjang 3, jadi tempatnya 3. `\"zebra\"` punya panjang 5, jadi tempatnya 1. `\"ant\"` juga 3, sehingga bertabrakan dengan `\"bee\"` dan tempat itu berisi dua key. Tabrakan seperti ini alasan lookup disebut O(1) rata-rata, bukan selalu.",
        en: "`\"bee\"` has length 3, so its slot is 3. `\"zebra\"` has length 5, so its slot is 1. `\"ant\"` also gives 3, so it collides with `\"bee\"` and that slot holds two keys. Collisions like this are why lookup is O(1) on average, not always.",
      },
      task: {
        type: "trace",
        code: `table = {}
slot = 0
size = 0
for key in ["bee", "zebra", "ant"]:
    slot = len(key) % 4
    if slot not in table:
        table[slot] = []
    table[slot].append(key)
    size = len(table)`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["slot", "size"] },
          { line: 9, visit: 2, variables: ["slot", "size"] },
          { line: 9, visit: 3, variables: ["slot", "size"] },
        ],
      },
    },
    {
      ...base,
      id: "python-hash-map-1-price-of",
      version: 2,
      prompt: {
        id: "Perbaiki `price_of(prices, item)`. Fungsi ini harus mengembalikan harga yang tersimpan, termasuk 0 dan `None`. Kalau `item` tidak ada di `dict`, kembalikan -1.",
        en: "Fix `price_of(prices, item)`. It must return the stored price, including 0 and `None`. When `item` is not in the `dict`, return -1.",
      },
      starter: `def price_of(prices, item):
    return prices.get(item) or -1`,
      solution: `def price_of(prices, item):
    if item not in prices:
        return -1
    return prices[item]`,
      explanation: {
        id: "`or` menganggap 0 dan `None` sebagai salah, sehingga harga yang sah berubah menjadi -1. Yang harus ditanyakan adalah apakah key itu ada, yaitu dengan `in`.",
        en: "`or` treats 0 and `None` as false, so a real price turns into -1. The question to ask is whether the key exists, with `in`.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'price_of({"tea": 5}, "tea")', expected: "5" },
          { call: 'price_of({"tea": 5}, "milk")', expected: "-1" },
          { call: 'price_of({"water": 0}, "water")', expected: "0", hidden: true },
          { call: 'price_of({"cake": None}, "cake")', expected: "None", hidden: true },
          { call: 'price_of({}, "tea")', expected: "-1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-hash-map-1-old-value",
      prompt: predict,
      ...varying(
        [40, 8],
        (int) => [int(10, 50), int(1, 9)],
        ([a, b]) => ({
          explanation: {
            id: `\`before\` menyimpan angka ${a} yang dibaca saat itu. Penyimpanan sesudahnya mengganti value di \`dict\` menjadi ${a + b}, tetapi \`before\` tidak ikut berubah. Jumlah pasangan tetap 1.`,
            en: `\`before\` holds the number ${a} that was read at that moment. The later store replaces the value in the \`dict\` with ${a + b}, but \`before\` does not change with it. The number of pairs stays 1.`,
          },
          task: {
            type: "output",
            code: `wallet = {}
wallet["ana"] = ${a}
before = wallet["ana"]
wallet["ana"] = before + ${b}
print(before)
print(wallet["ana"], len(wallet))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-hash-map-1-same-value",
      prompt: predict,
      ...varying(
        [12, 4],
        (int) => [int(2, 30), int(1, 9)],
        ([a, b]) => ({
          explanation: {
            id: `Dua key boleh punya value yang sama, dan tiap pasangan berdiri sendiri. Menghapus \`"ana"\` tidak menghapus \`"budi"\`. Value \`"budi"\` masih ${a}, lalu diganti ${a + b}.`,
            en: `Two keys may have the same value, and each pair stands on its own. Deleting \`"ana"\` does not delete \`"budi"\`. The value of \`"budi"\` is still ${a}, then it is replaced by ${a + b}.`,
          },
          task: {
            type: "output",
            code: `floor = {}
floor["ana"] = ${a}
floor["budi"] = ${a}
print(len(floor))
del floor["ana"]
print("ana" in floor, floor["budi"])
floor["budi"] = ${a + b}
print(floor["budi"], len(floor))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-hash-map-1-values-not-keys",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `colors = {}
colors["ana"] = "red"
colors["budi"] = "blue"
print("red" in colors, "ana" in colors)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "True True", en: "True True" },
            { id: "False False", en: "False False" },
            { id: "True False", en: "True False" },
            { id: "False True", en: "False True" },
          ],
        },
      ],
      explanation: {
        id: "`in` pada `dict` hanya mencari di key. `\"red\"` adalah value, bukan key, jadi hasilnya `False`. `\"ana\"` adalah key, jadi `True`.",
        en: "`in` on a `dict` only searches the keys. `\"red\"` is a value, not a key, so the result is `False`. `\"ana\"` is a key, so it is `True`.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-hash-map-1-alias-copy",
      prompt: {
        id: "`dict(menu)` membuat salinan `dict`. Tulis semua output program, satu baris per print().",
        en: "`dict(menu)` makes a copy of a `dict`. Write everything the program prints, one line per print().",
      },
      ...varying(
        [6, 14, 22],
        (int) => [int(1, 9), int(11, 19), int(21, 29)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`alias\` menunjuk \`dict\` yang sama dengan \`menu\`, jadi perubahan lewat \`alias\` terlihat di \`menu\`: tea menjadi ${b} dan panjangnya 2. \`backup\` adalah salinan yang dibuat sebelumnya, jadi tea masih ${a} dan panjangnya 1.`,
            en: `\`alias\` points to the same \`dict\` as \`menu\`, so changes through \`alias\` show in \`menu\`: tea becomes ${b} and the length is 2. \`backup\` is a copy made earlier, so tea is still ${a} and its length is 1.`,
          },
          task: {
            type: "output",
            code: `menu = {}
menu["tea"] = ${a}
alias = menu
backup = dict(menu)
alias["tea"] = ${b}
alias["milk"] = ${c}
print(menu["tea"], len(menu))
print(backup["tea"], len(backup))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-hash-map-1-tuple-key",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `places = {}
places[(1, 2)] = "home"
print(places.get((1, 2)), places.get((2, 1)))`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "home None", en: "home None" },
            { id: "home home", en: "home home" },
            { id: "None None", en: "None None" },
            { id: "None home", en: "None home" },
          ],
        },
      ],
      explanation: {
        id: "Tuple dibandingkan dari isinya, jadi `(1, 2)` yang ditulis lagi menemukan value-nya. Urutan isi ikut dibandingkan: `(2, 1)` adalah key lain yang tidak ada.",
        en: "Tuples are compared by content, so a newly written `(1, 2)` finds the value. The order of the items counts too: `(2, 1)` is another key, and it is not there.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-hash-map-1-chain",
      prompt: fill,
      ...varying(
        [7, 11, 29, 34],
        (int) => [int(1, 9), int(11, 19), int(21, 29), int(31, 39)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Value yang dibaca dipakai lagi sebagai key: ${a}, lalu ${b}, ${c}, ${d}. ${d} bukan key, jadi loop berhenti setelah 3 lompatan. Urutan penyimpanan tidak menentukan urutan lompatan.`,
            en: `The value that was read is used as the next key: ${a}, then ${b}, ${c}, ${d}. ${d} is not a key, so the loop stops after 3 hops. The order of the stores does not decide the order of the hops.`,
          },
          task: {
            type: "trace",
            code: `boss = {}
boss[${c}] = ${d}
boss[${a}] = ${b}
boss[${b}] = ${c}
at = ${a}
hops = 0
while at in boss:
    at = boss[at]
    hops += 1`,
            checkpoints: [
              { line: 9, visit: 1, variables: ["at", "hops"] },
              { line: 9, visit: 3, variables: ["at", "hops"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-hash-map-1-invert",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis string seperti 'budi'.",
        en: "Fill in the variables right after the given line has run. Write a string like 'budi'.",
      },
      ...varying(
        [30, 60],
        (int) => [int(10, 40), int(50, 90)],
        ([x, y]) => ({
          explanation: {
            id: `Di \`by_score\`, skor menjadi key. ana dan cici sama-sama punya skor ${x}, jadi penyimpanan untuk cici menimpa ana. Karena itu \`size\` tetap 2 pada putaran ketiga, dan \`owner\` adalah \`'cici'\`.`,
            en: `In \`by_score\` the score becomes the key. ana and cici both have the score ${x}, so the store for cici overwrites ana. That is why \`size\` stays 2 on the third pass, and \`owner\` is \`'cici'\`.`,
          },
          task: {
            type: "trace",
            code: `scores = {"ana": ${x}, "budi": ${y}, "cici": ${x}}
by_score = {}
size = 0
for name, score in scores.items():
    by_score[score] = name
    size = len(by_score)
owner = by_score[${x}]`,
            checkpoints: [
              { line: 6, visit: 2, variables: ["name", "size"] },
              { line: 6, visit: 3, variables: ["name", "size"] },
              { line: 7, visit: 1, variables: ["owner"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-hash-map-1-translate",
      prompt: {
        id: "Tulis `translate(words, dictionary)`. Kembalikan list baru: setiap kata yang ada di `dictionary` diganti dengan value-nya, dan kata lain tetap. `words` boleh kosong.",
        en: "Write `translate(words, dictionary)`. Return a new list: every word that is in `dictionary` is replaced by its value, and other words stay. `words` may be empty.",
      },
      starter: `def translate(words, dictionary):
    return words`,
      solution: `def translate(words, dictionary):
    result = []
    for word in words:
        result.append(dictionary.get(word, word))
    return result`,
      explanation: {
        id: "`dictionary.get(word, word)` memberi value kalau key ada, dan kata aslinya kalau tidak. `dictionary[word]` akan menimbulkan `KeyError` untuk kata yang tidak ada.",
        en: "`dictionary.get(word, word)` gives the value when the key exists, and the original word when it does not. `dictionary[word]` would raise `KeyError` for a missing word.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'translate(["i", "eat"], {"i": "saya", "eat": "makan"})', expected: "['saya', 'makan']" },
          { call: 'translate(["i", "run"], {"i": "saya"})', expected: "['saya', 'run']" },
          { call: 'translate([], {"i": "saya"})', expected: "[]", hidden: true },
          { call: 'translate(["a", "b", "a"], {"a": "x"})', expected: "['x', 'b', 'x']", hidden: true },
          { call: 'translate(["tea"], {})', expected: "['tea']", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-hash-map-1-rename-key",
      prompt: {
        id: "Perbaiki `rename(table, old, new)`. Fungsi ini memindahkan value dari key `old` ke key `new`, lalu mengembalikan `table`. Kalau `old` tidak ada, atau `old` sama dengan `new`, `table` tidak berubah. Kalau `new` sudah ada, value-nya diganti.",
        en: "Fix `rename(table, old, new)`. It moves the value from the key `old` to the key `new`, then returns `table`. When `old` is missing, or `old` equals `new`, `table` does not change. When `new` already exists, its value is replaced.",
      },
      starter: `def rename(table, old, new):
    table[new] = table.get(old)
    if old in table:
        del table[old]
    return table`,
      solution: `def rename(table, old, new):
    if old != new and old in table:
        table[new] = table[old]
        del table[old]
    return table`,
      explanation: {
        id: "Tanpa pemeriksaan, `old` yang tidak ada membuat key `new` berisi `None`. Saat `old` sama dengan `new`, `del` membuang pasangan yang baru saja disimpan.",
        en: "Without a check, a missing `old` creates the key `new` holding `None`. When `old` equals `new`, `del` throws away the pair that was just stored.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'rename({"a": 1}, "a", "b")', expected: "{'b': 1}" },
          { call: 'rename({"a": 1}, "x", "y")', expected: "{'a': 1}" },
          { call: 'rename({"a": 1}, "a", "a")', expected: "{'a': 1}", hidden: true },
          { call: 'rename({"a": 0, "b": 5}, "a", "b")', expected: "{'b': 0}", hidden: true },
          { call: 'rename({}, "a", "b")', expected: "{}", hidden: true },
        ],
      },
    },
  ],
};

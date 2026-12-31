import type { LevelContent } from "../types";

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
        id: "`or` menganggap 0 dan `None` sebagai salah, sehingga harga yang sah berubah menjadi -1. Yang harus ditanyakan adalah apakah key itu ada, yaitu dengan `in`. `prices.get(item, -1)` juga benar, karena nilai cadangan hanya dipakai saat key tidak ada.",
        en: "`or` treats 0 and `None` as false, so a real price turns into -1. The question to ask is whether the key exists, with `in`. `prices.get(item, -1)` is also correct, because the fallback is used only when the key is missing.",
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
  ],
};

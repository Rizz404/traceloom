import type { LevelContent } from "../types";

const base = { version: 1, level: "hash-map-2" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const hashMap2: LevelContent = {
  lesson: {
    level: "hash-map-2",
    sections: [
      {
        title: { id: "Turus di kertas", en: "Tally marks on paper" },
        body: {
          id: "Saat menghitung suara ketua kelas, kamu menulis setiap nama sekali, lalu menambah satu garis tiap kali nama itu disebut. Di program, nama adalah key dan jumlah garis adalah value.\n\nPolanya satu baris: `counts[x] = counts.get(x, 0) + 1`. `get` mengambil jumlah lama. Kalau key belum ada, hasilnya nilai cadangan `0`. Setelah itu ditambah 1 dan disimpan lagi.\n\nPada contoh, `ani` muncul pertama di putaran 1 dan mendapat 1. Di putaran 3 jumlahnya naik menjadi 2. Di putaran 4 menjadi 3. `budi` tetap 1.",
          en: "When you count votes for a class president, you write each name once and add a mark every time the name is called. In a program, the name is the key and the number of marks is the value.\n\nThe pattern is one line: `counts[x] = counts.get(x, 0) + 1`. `get` reads the old count. When the key is missing, it gives the fallback `0`. Then 1 is added and the count is stored again.\n\nIn the example, `ani` first appears in turn 1 and gets 1. In turn 3 its count rises to 2. In turn 4 it becomes 3. `budi` stays at 1.",
        },
        code: `counts = {}
for name in ["ani", "budi", "ani", "ani"]:
    counts[name] = counts.get(name, 0) + 1
for name, count in counts.items():
    print(name, count)`,
      },
      {
        title: { id: "Mengelompokkan", en: "Grouping" },
        body: {
          id: "Untuk mengelompokkan, value-nya berupa list. Tentukan dulu key kelompoknya, misalnya huruf pertama sebuah kata.\n\nKalau kelompok itu belum ada, buat list kosong. Lalu `append` kata ke list tersebut. `groups[key]` adalah list yang sama dengan yang tersimpan di `dict`, jadi `append` langsung mengubah isinya. Kamu tidak perlu menyimpannya lagi.\n\nLoop `for key, group in groups.items():` memberi satu pasangan per putaran, menurut urutan key pertama kali dibuat.",
          en: "To group items, the value is a list. First decide the group key, for example the first letter of a word.\n\nWhen the group does not exist yet, create an empty list. Then `append` the word to it. `groups[key]` is the same list that is stored in the `dict`, so `append` changes it directly. You do not need to store it again.\n\nThe loop `for key, group in groups.items():` gives one pair per turn, in the order in which the keys were first created.",
        },
        code: `groups = {}
for word in ["apple", "bean", "apricot"]:
    key = word[0]
    if key not in groups:
        groups[key] = []
    groups[key].append(word)
for key, group in groups.items():
    print(key, " ".join(group))`,
      },
      {
        title: { id: "Mencari yang terbanyak", en: "Finding the most frequent" },
        body: {
          id: "Setelah semua dihitung, telusuri pasangannya sambil menyimpan pemenang sementara dan jumlah terbaik. Ganti keduanya kalau kamu menemukan jumlah yang lebih besar.\n\nPerhatikan kasus seri. Dengan `>`, key yang lebih awal tetap menang. Dengan `>=`, key yang lebih akhir mengambil alih. Tentukan aturan seri yang kamu mau sebelum menulis kondisinya.\n\nJangan menentukan pemenang hanya dari urutan `dict`. Urutan itu mengikuti kemunculan pertama, bukan besar jumlahnya.",
          en: "After everything is counted, walk through the pairs while keeping the current winner and the best count. Replace both when you find a larger count.\n\nWatch for ties. With `>` the earlier key keeps winning. With `>=` a later key takes over. Decide which tie rule you want before you write the condition.\n\nDo not pick a winner from the `dict` order alone. That order follows first appearance, not the size of the count.",
        },
      },
      {
        title: { id: "Pasangan dalam satu kali jalan", en: "Pairs in one pass" },
        body: {
          id: "Cari dua angka yang jumlahnya 9. Dua loop bersarang mencoba semua pasangan, yaitu O(n^2). Dengan `dict`, cukup satu loop: simpan setiap angka beserta index-nya.\n\nDi setiap putaran, hitung pasangan yang dibutuhkan, yaitu `9 - nums[i]`. Kalau sudah tersimpan, jawabannya ketemu. Lalu simpan angka sekarang.\n\nUrutan ini penting: periksa dulu, baru simpan. Kalau dibalik, sebuah angka bisa berpasangan dengan dirinya sendiri. Di contoh, baru pada `i` sama dengan 2 pasangan 7 ditemukan di index 1. Karena lookup O(1) rata-rata, seluruh loop menjadi O(n) rata-rata.",
          en: "Find two numbers that add up to 9. Two nested loops try every pair, which is O(n^2). With a `dict`, one loop is enough: store each number with its index.\n\nIn every turn, compute the partner you need, `9 - nums[i]`. If it is already stored, you have the answer. Then store the current number.\n\nThe order matters: check first, then store. The other way around, a number could pair with itself. In the example, only when `i` is 2 is the partner 7 found at index 1. Because lookup is O(1) on average, the whole loop is O(n) on average.",
        },
        code: `nums = [4, 7, 2]
seen = {}
for i in range(len(nums)):
    need = 9 - nums[i]
    if need in seen:
        print(seen[need], i)
    seen[nums[i]] = i`,
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Sebelum menulis kode, jawab tiga hal. Apa key-nya? Apa value-nya: jumlah, list, atau index? Apa yang terjadi saat key belum ada?",
          en: "Before writing code, answer three things. What is the key? What is the value: a count, a list or an index? What happens when the key is missing?",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-hash-map-2-letters",
      prompt: predict,
      explanation: {
        id: "Saat huruf pertama kali muncul, `get` memberi nilai cadangan 0 sebelum ditambah 1. Loop atas `dict` berjalan menurut urutan huruf pertama kali muncul, yaitu c, o, a. Urutannya bukan abjad dan bukan menurut jumlah.",
        en: "The first time a letter appears, `get` gives the fallback 0 before 1 is added. Looping over the `dict` follows the order in which letters first appeared: c, o, a. It is not alphabetical and not sorted by count.",
      },
      task: {
        type: "output",
        code: `counts = {}
for ch in "cocoa":
    counts[ch] = counts.get(ch, 0) + 1
for ch, count in counts.items():
    print(ch, count)`,
      },
    },
    {
      ...base,
      id: "python-hash-map-2-group",
      prompt: fill,
      explanation: {
        id: "Key kelompok adalah panjang kata. `\"on\"` membuat kelompok 2, `\"cat\"` membuat kelompok 3, lalu `\"up\"` masuk ke kelompok 2 yang sudah ada. Jumlah kelompok tidak bertambah saat key sudah ada.",
        en: "The group key is the word length. `\"on\"` creates group 2, `\"cat\"` creates group 3, and `\"up\"` joins the existing group 2. The number of groups does not grow when the key already exists.",
      },
      task: {
        type: "trace",
        code: `groups = {}
total = 0
last = []
for word in ["on", "cat", "up"]:
    key = len(word)
    if key not in groups:
        groups[key] = []
    groups[key].append(word)
    last = groups[key]
    total = len(groups)`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["last", "total"] },
          { line: 10, visit: 2, variables: ["last", "total"] },
          { line: 10, visit: 3, variables: ["last", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-hash-map-2-tie",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `votes = {"red": 4, "blue": 6, "green": 6}
winner = ""
best = 0
for color, count in votes.items():
    if count >= best:
        winner = color
        best = count
print(winner, best)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "green 6", en: "green 6" },
            { id: "red 4", en: "red 4" },
            { id: "blue 6", en: "blue 6" },
            { id: "blue green 6", en: "blue green 6" },
          ],
        },
      ],
      explanation: {
        id: "Kondisinya memakai `>=`, jadi nilai yang sama ikut menggantikan pemenang. green datang setelah blue dengan jumlah 6, sehingga green menang. Dengan `>`, pemenangnya adalah yang pertama, yaitu blue.",
        en: "The condition uses `>=`, so an equal count also replaces the winner. green comes after blue with a count of 6, so green wins. With `>` the first one, blue, would win.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-hash-map-2-pair",
      prompt: predict,
      explanation: {
        id: "Program memeriksa dulu apakah pasangan `10 - nums[i]` sudah tersimpan, baru menyimpan angka beserta index-nya. Pada index 2, angka 8 menemukan 2 di index 0. Pada index 3, angka 5 belum menemukan 5 lain. Pada index 4, angka 5 menemukan 5 di index 3. Angka 5 hanya satu key, jadi panjang akhirnya 4.",
        en: "The program first checks whether the partner `10 - nums[i]` is already stored, and only then stores the number with its index. At index 2, the number 8 finds 2 from index 0. At index 3, the number 5 finds no other 5 yet. At index 4, the number 5 finds the 5 from index 3. The number 5 is one key only, so the final length is 4.",
      },
      task: {
        type: "output",
        code: `nums = [2, 6, 8, 5, 5]
seen = {}
for i in range(len(nums)):
    need = 10 - nums[i]
    if need in seen:
        print(seen[need], i)
    seen[nums[i]] = i
print(len(seen))`,
      },
    },
    {
      ...base,
      id: "python-hash-map-2-most-frequent",
      prompt: {
        id: "Lengkapi `most_frequent(words)`. Kembalikan kata yang paling sering muncul. Kalau ada beberapa kata dengan jumlah yang sama, kembalikan kata yang pertama kali muncul di `words`. Untuk list kosong, kembalikan `None`.",
        en: "Complete `most_frequent(words)`. Return the word that appears most often. When several words have the same count, return the one that appears first in `words`. For an empty list, return `None`.",
      },
      starter: `def most_frequent(words):
    return words[0]`,
      solution: `def most_frequent(words):
    counts = {}
    for word in words:
        counts[word] = counts.get(word, 0) + 1
    winner = None
    best = 0
    for word, count in counts.items():
        if count > best:
            winner = word
            best = count
    return winner`,
      explanation: {
        id: "Hitung dulu semua kata, baru cari jumlah terbesar. `dict` menyimpan urutan kemunculan pertama, jadi membandingkan dengan `>` mempertahankan kata yang lebih awal saat seri. Memakai `>=` akan memilih kata yang lebih belakang.",
        en: "Count every word first, then look for the largest count. The `dict` keeps the order of first appearance, so comparing with `>` keeps the earlier word on a tie. Using `>=` would pick a later word.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'most_frequent(["a", "b", "b"])', expected: "'b'" },
          { call: 'most_frequent(["x", "y", "x", "z"])', expected: "'x'" },
          { call: 'most_frequent(["a", "b", "b", "a"])', expected: "'a'", hidden: true },
          { call: "most_frequent([])", expected: "None", hidden: true },
          { call: 'most_frequent(["c", "d", "d", "e", "e"])', expected: "'d'", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-hash-map-2-pair-indices",
      prompt: {
        id: "Tulis `pair_indices(nums, target)`. Kembalikan `[i, j]` dengan `i < j` dan `nums[i] + nums[j]` sama dengan `target`. Kalau ada beberapa pasangan, pilih yang `j`-nya paling kecil. Kalau nilai pasangannya muncul beberapa kali sebelum `j`, pakai index yang paling akhir. Kalau tidak ada pasangan, kembalikan list kosong. Usahakan cukup satu loop.",
        en: "Write `pair_indices(nums, target)`. Return `[i, j]` with `i < j` and `nums[i] + nums[j]` equal to `target`. When there are several pairs, pick the one with the smallest `j`. When the partner value appears more than once before `j`, use its latest index. When there is no pair, return an empty list. Try to use a single loop.",
      },
      starter: `def pair_indices(nums, target):
    pass`,
      solution: `def pair_indices(nums, target):
    seen = {}
    for j in range(len(nums)):
        need = target - nums[j]
        if need in seen:
            return [seen[need], j]
        seen[nums[j]] = j
    return []`,
      explanation: {
        id: "Simpan nilai dan index-nya sambil berjalan, lalu cari `target - nums[j]` sebelum menyimpan nilai sekarang. Dengan begitu satu elemen tidak dipakai dua kali. Periksa keberadaan key dengan `in`, karena index 0 adalah jawaban yang sah tetapi dianggap salah oleh `if`.",
        en: "Store each value with its index as you go, and look up `target - nums[j]` before storing the current value. That way one element is never used twice. Test for the key with `in`, because index 0 is a valid answer but counts as false in an `if`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "pair_indices([2, 7, 11], 9)", expected: "[0, 1]" },
          { call: "pair_indices([1, 5, 3, 4], 7)", expected: "[2, 3]" },
          { call: "pair_indices([3, 1], 6)", expected: "[]", hidden: true },
          { call: "pair_indices([4, 4, 4], 8)", expected: "[0, 1]", hidden: true },
          { call: "pair_indices([2, 2, 5], 7)", expected: "[1, 2]", hidden: true },
        ],
      },
    },
  ],
};

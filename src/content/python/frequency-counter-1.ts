import type { LevelContent } from "../types";

const base = { version: 1, level: "frequency-counter-1" };

export const frequencyCounter1: LevelContent = {
  lesson: {
    level: "frequency-counter-1",
    sections: [
      {
        title: { id: "Menghitung dengan turus", en: "Counting with tally marks" },
        body: {
          id: "Saat menghitung suara ketua kelas, kamu tidak membaca ulang semua kertas untuk tiap calon. Kamu membaca setiap kertas sekali, lalu menambah satu turus di samping nama yang tertulis.\n\nFrequency counter bekerja sama persis. Kamu memakai `dict`: key-nya item yang dihitung, value-nya banyak kemunculan. Setiap elemen dibaca sekali.\n\nBaris pentingnya adalah `counts[ch] = counts.get(ch, 0) + 1`. Jika `ch` belum ada, `counts.get(ch, 0)` memberi 0.\n\nPada program di bawah, huruf a, p, p, l, dan e dibaca berurutan. Huruf p muncul dua kali, sehingga baris 4 mencetak 2. Baris 5 mencetak 4 karena hanya ada empat huruf yang berbeda, walaupun kata itu punya lima huruf.",
          en: "When you count votes for a class president, you do not reread every paper for each candidate. You read each paper once and add one tally mark next to the name on it.\n\nA frequency counter works the same way. You use a `dict`: the key is the item being counted and the value is how often it appears. Every element is read once.\n\nThe key line is `counts[ch] = counts.get(ch, 0) + 1`. If `ch` is not there yet, `counts.get(ch, 0)` gives 0.\n\nIn the program below, the letters a, p, p, l and e are read in order. The letter p appears twice, so line 4 prints 2. Line 5 prints 4 because there are only four distinct letters, although the word has five.",
        },
        code: `counts = {}
for ch in "apple":
    counts[ch] = counts.get(ch, 0) + 1
print(counts["p"])
print(len(counts))`,
      },
      {
        title: { id: "Membandingkan dua frekuensi", en: "Comparing two frequencies" },
        body: {
          id: "Untuk memastikan dua kata memakai huruf yang sama sama banyak, hitung kata pertama, lalu kurangi hitungannya saat membaca kata kedua. Ibarat meminjam huruf dari stok.\n\nKalau stok sebuah huruf sudah 0 tetapi masih diminta, kedua kata tidak cocok. Kalau panjang keduanya sama dan stok tidak pernah kurang, semua hitungan pasti habis pas.\n\nJejaki programnya untuk `tab` dan `bat`. Stok awal t, a, b masing-masing 1. Loop kedua mengambil b, a, lalu t. Tidak ada yang kurang, jadi baris terakhir mencetak `True`.",
          en: "To check that two words use the same letters the same number of times, count the first word, then lower the counts while reading the second. It is like borrowing letters from a stock.\n\nIf a letter's stock is 0 and it is still requested, the words do not match. If both have the same length and the stock never runs short, every count ends exactly at zero.\n\nTrace the program for `tab` and `bat`. The stock starts with t, a and b at 1 each. The second loop takes b, then a, then t. Nothing runs short, so the last line prints `True`.",
        },
        code: `stock = {}
for ch in "tab":
    stock[ch] = stock.get(ch, 0) + 1
ok = True
for ch in "bat":
    left = stock.get(ch, 0)
    if left == 0:
        ok = False
    else:
        stock[ch] = left - 1
print(ok)`,
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Memakai `set` saja tidak cukup. `set` tahu huruf apa yang ada, tetapi tidak tahu jumlahnya. `aab` dan `abb` punya `set` yang sama.\n\nMenulis `counts[ch] += 1` untuk key yang belum ada membuat `KeyError`. Lupa memeriksa panjang membuat `ab` dianggap cocok dengan `a`.\n\nMenghitung dengan dua loop bersarang juga benar, tetapi untuk n elemen bisa butuh sekitar n² perbandingan. Dengan `dict`, satu putaran cukup, rata-rata O(n). Harganya adalah memori tambahan untuk menyimpan hitungan.",
          en: "A `set` alone is not enough. A `set` knows which letters exist but not how many. `aab` and `abb` have the same `set`.\n\nWriting `counts[ch] += 1` for a missing key raises `KeyError`. Forgetting the length check lets `ab` match `a`.\n\nCounting with two nested loops is also correct, but for n elements it can take about n² comparisons. With a `dict`, one pass is enough, O(n) on average. The price is extra memory for the counts.",
        },
      },
      {
        title: { id: "Ringkasan dan Counter", en: "Summary and Counter" },
        body: {
          id: "Tanyakan dulu: apakah jumlah kemunculan penting? Jika ya, pakai `dict`, bukan `set`.\n\nBangun hitungan dalam satu putaran. Pakai hitungan itu di putaran berikutnya untuk mencari, mengurangi, atau membandingkan.\n\nSetelah paham cara manualnya, kamu bisa memakai `Counter` dari modul `collections`. Ia menghitung dalam satu baris, dan key yang tidak ada bernilai 0.",
          en: "Ask first: does the number of appearances matter? If so, use a `dict`, not a `set`.\n\nBuild the counts in one pass. Use them in the next pass to search, subtract or compare.\n\nOnce you understand the manual way, you can use `Counter` from the `collections` module. It counts in one line, and a missing key has the value 0.",
        },
        code: `from collections import Counter

counts = Counter("apple")
print(counts["p"])
print(counts["z"])`,
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-frequency-counter-1-build",
      prompt: {
        id: "Tulis semua output program, satu baris per `print()`.",
        en: "Write everything the program prints, one line per `print()`.",
      },
      explanation: {
        id: "`dict` menyimpan satu hitungan per huruf yang berbeda: c = 2, o = 3, n = 1. Huruf z tidak pernah dimasukkan, jadi `get` tanpa nilai kedua memberi `None`, bukan 0. `len` menghitung banyaknya key, bukan panjang string.",
        en: "The `dict` keeps one count per distinct letter: c = 2, o = 3, n = 1. The letter z was never stored, so `get` without a second argument gives `None`, not 0. `len` counts the keys, not the length of the string.",
      },
      task: {
        type: "output",
        code: `counts = {}
for ch in "cocoon":
    counts[ch] = counts.get(ch, 0) + 1
print(counts["o"])
print(counts.get("z"))
print(len(counts))`,
      },
    },
    {
      ...base,
      id: "python-frequency-counter-1-set-trap",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `def same_letters(a, b):
    seen = set(a)
    for ch in b:
        if ch not in seen:
            return False
    return len(a) == len(b)

print(same_letters("xxy", "xyy"))`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "`True`", en: "`True`" },
            { id: "`False`", en: "`False`" },
            { id: "`None`", en: "`None`" },
          ],
        },
      ],
      explanation: {
        id: "`set` hanya tahu huruf apa yang ada, bukan berapa kali. Semua huruf di \"xyy\" ada di \"xxy\" dan panjangnya sama, jadi hasilnya `True` walaupun frekuensinya berbeda. Perbandingan frekuensi butuh hitungan.",
        en: "A `set` only knows which letters exist, not how many times. Every letter of \"xyy\" appears in \"xxy\" and the lengths match, so the result is `True` although the frequencies differ. Comparing frequencies needs counts.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-frequency-counter-1-anagram",
      prompt: {
        id: "`is_anagram(a, b)` harus mengembalikan `True` jika `b` berisi karakter yang persis sama dengan `a`, masing-masing sama banyaknya, dalam urutan apa pun. Huruf besar berbeda dari huruf kecil. Kedua string boleh kosong.",
        en: "`is_anagram(a, b)` must return `True` when `b` holds exactly the same characters as `a`, each the same number of times, in any order. Uppercase differs from lowercase. Both strings may be empty.",
      },
      starter: `def is_anagram(a, b):
    return len(a) == len(b)`,
      solution: `def is_anagram(a, b):
    if len(a) != len(b):
        return False
    counts = {}
    for ch in a:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in b:
        left = counts.get(ch, 0)
        if left == 0:
            return False
        counts[ch] = left - 1
    return True`,
      explanation: {
        id: "Hitung karakter `a`, lalu kurangi satu untuk setiap karakter `b`. Jika ada karakter yang jatahnya sudah habis, jawabannya `False`. Memeriksa panjang saja atau keberadaan huruf saja tidak cukup. `Counter(a) == Counter(b)` melakukan hal yang sama.",
        en: "Count the characters of `a`, then take one away for each character of `b`. If a character has none left, the answer is `False`. Checking only the length or only which letters exist is not enough. `Counter(a) == Counter(b)` does the same job.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'is_anagram("listen", "silent")', expected: "True" },
          { call: 'is_anagram("abc", "abd")', expected: "False" },
          { call: 'is_anagram("", "")', expected: "True", hidden: true },
          { call: 'is_anagram("aab", "abb")', expected: "False", hidden: true },
          { call: 'is_anagram("Ab", "ab")', expected: "False", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-frequency-counter-1-spend",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Stok awal x = 2 dan y = 1. Setiap huruf yang terpakai mengurangi stoknya. Huruf x ketiga menemukan sisa 0, sehingga `ok` menjadi `False` dan `used` tetap 3.",
        en: "The stock starts at x = 2 and y = 1. Each used letter lowers its stock. The third x finds 0 left, so `ok` becomes `False` and `used` stays 3.",
      },
      task: {
        type: "trace",
        code: `stock = {"x": 2, "y": 1}
used = 0
ok = True
for ch in "xyxx":
    left = stock.get(ch, 0)
    if left == 0:
        ok = False
        break
    stock[ch] = left - 1
    used += 1
print(ok, used)`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["ch", "left", "used"] },
          { line: 10, visit: 3, variables: ["ch", "left", "used"] },
          { line: 11, visit: 1, variables: ["ok", "used"] },
        ],
      },
    },
    {
      ...base,
      id: "python-frequency-counter-1-slow-count",
      prompt: {
        id: "Hitung hanya pemanggilan `print()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `print()` calls when `work(n)` is called once. How many are there for n = 8, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Untuk setiap `i`, loop dalam menyisir semua n posisi, jadi ada n x n = n² output. Menghitung frekuensi dengan cara ini tumbuh kuadratik. Satu putaran dengan `dict` cukup n langkah.",
        en: "For every `i` the inner loop scans all n positions, so there are n x n = n² lines of output. Counting frequencies this way grows quadratically. One pass with a `dict` needs only n steps.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    for i in range(n):
        count = 0
        for j in range(n):
            print("compare", i, j)
            if i % 3 == j % 3:
                count += 1`,
        call: "work(n)",
        n: 8,
        formula: "n^2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "python-frequency-counter-1-first-unique",
      prompt: {
        id: "`first_unique(text)` harus mengembalikan index karakter pertama yang muncul tepat satu kali di `text`, atau -1 jika tidak ada. `text` boleh kosong.",
        en: "`first_unique(text)` must return the index of the first character that appears exactly once in `text`, or -1 when there is none. `text` may be empty.",
      },
      starter: `def first_unique(text):
    return 0`,
      solution: `def first_unique(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    for i in range(len(text)):
        if counts[text[i]] == 1:
            return i
    return -1`,
      explanation: {
        id: "Putaran pertama menghitung semua karakter. Putaran kedua berjalan sesuai urutan `text` dan mengembalikan index pertama yang hitungannya 1. Hitungan harus lengkap dulu, karena sebuah karakter bisa muncul lagi belakangan.",
        en: "The first pass counts every character. The second pass goes in `text` order and returns the first index whose count is 1. The counts must be complete first, because a character can show up again later.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'first_unique("swiss")', expected: "1" },
          { call: 'first_unique("level")', expected: "2" },
          { call: 'first_unique("")', expected: "-1", hidden: true },
          { call: 'first_unique("aabb")', expected: "-1", hidden: true },
          { call: 'first_unique("z")', expected: "0", hidden: true },
        ],
      },
    },
  ],
};

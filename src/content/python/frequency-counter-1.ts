import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "python-frequency-counter-1-tie",
      prompt: {
        id: "Tulis semua output program, satu baris per `print()`.",
        en: "Write everything the program prints, one line per `print()`.",
      },
      ...varying(
        [2, 2, 4, 2],
        (int) => [int(0, 8), int(1, 3), int(4, 5), int(2, 4)],
        ([start, near, far, m]) => {
          const p = "abdkmnrst"[start];
          const q = "abdkmnrst"[(start + near) % 9];
          const r = "abdkmnrst"[(start + far) % 9];
          return {
            explanation: {
              id: `${p} dan ${q} sama-sama muncul ${m} kali. Loop terakhir berjalan sesuai urutan \`text\`, bukan urutan \`dict\`, dan hanya mengganti \`best\` kalau hitungannya LEBIH besar. ${p} dibaca lebih dulu, jadi ia bertahan, walaupun ${q} yang lebih dulu terkumpul ${m} huruf di dalam \`text\`.`,
              en: `${p} and ${q} both appear ${m} times. The last loop goes in \`text\` order, not \`dict\` order, and replaces \`best\` only when a count is GREATER. ${p} is read first, so it stays, although ${q} is the first to collect ${m} letters inside \`text\`.`,
            },
            task: {
              type: "output",
              code: `text = "${p + q.repeat(m) + r + p.repeat(m - 1)}"
counts = {}
for ch in text:
    counts[ch] = counts.get(ch, 0) + 1
best = ""
top = 0
for ch in text:
    if counts[ch] > top:
        top = counts[ch]
        best = ch
print(best, top)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-frequency-counter-1-pairs",
      prompt: {
        id: "Tulis semua output program, satu baris per `print()`.",
        en: "Write everything the program prints, one line per `print()`.",
      },
      ...varying(
        [7, 2, 4],
        (int) => [int(1, 9), int(1, 9), int(3, 5)],
        ([a, gap, m]) => {
          const b = a + gap;
          const nums = [a, b, ...Array<number>(m - 1).fill(a), b];
          const own = (m * (m - 1)) / 2;
          return {
            explanation: {
              id: `Sebelum dicatat, setiap elemen berpasangan dengan semua kemunculan nilai yang sama sebelumnya. Nilai ${a} muncul ${m} kali dan memberi ${own} pasangan, sedangkan ${b} memberi 1. Totalnya ${own + 1}. Angka kedua adalah banyaknya nilai berbeda, yaitu 2.`,
              en: `Before it is recorded, each element pairs with every earlier appearance of the same value. The value ${a} appears ${m} times and gives ${own} pairs, while ${b} gives 1. The total is ${own + 1}. The second number is how many distinct values there are, 2.`,
            },
            task: {
              type: "output",
              code: `nums = [${nums.join(", ")}]
seen = {}
pairs = 0
for x in nums:
    pairs += seen.get(x, 0)
    seen[x] = seen.get(x, 0) + 1
print(pairs, len(seen))`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-frequency-counter-1-balance",
      prompt: {
        id: "Tulis semua output program, satu baris per `print()`.",
        en: "Write everything the program prints, one line per `print()`.",
      },
      ...varying(
        [3, 5, 2, 1],
        (int) => [int(1, 3), int(3, 5), int(1, 2), int(1, 3)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `\`first\` menambah hitungan dan \`second\` menguranginya. m kembali ke 0, jadi tidak dicetak. n tersisa ${q - r}. o tidak ada di \`first\`, sehingga hitungannya turun di bawah nol, menjadi ${-s}. Nilai negatif berarti \`second\` punya lebih banyak.`,
            en: `\`first\` raises the counts and \`second\` lowers them. m returns to 0, so it is not printed. n has ${q - r} left. o is not in \`first\`, so its count goes below zero, to ${-s}. A negative value means \`second\` has more.`,
          },
          task: {
            type: "output",
            code: `first = "${"mn" + "m".repeat(p - 1) + "n".repeat(q - 1)}"
second = "${"o".repeat(s) + "n".repeat(r) + "m".repeat(p)}"
counts = {}
for ch in first:
    counts[ch] = counts.get(ch, 0) + 1
for ch in second:
    counts[ch] = counts.get(ch, 0) - 1
for ch in "mno":
    left = counts.get(ch, 0)
    if left != 0:
        print(ch, left)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-frequency-counter-1-leader",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 3, 0],
        (int) => [int(0, 5), int(1, 5), int(0, 5)],
        ([i, step, last]) => {
          const names = ["gita", "hadi", "intan", "joko", "kiki", "lina"];
          const x = names[i];
          const y = names[(i + step) % 6];
          return {
            explanation: {
              id: `\`leader\` hanya berganti kalau ada hitungan yang LEBIH besar dari \`top\`. Di vote ketiga ${y} mencapai 2 dan memimpin. Di vote keempat ${x} juga mencapai 2, tetapi seri tidak mengganti \`leader\`. Baru di vote kelima ${x} mencapai 3.`,
              en: `\`leader\` changes only when a count is GREATER than \`top\`. At the third vote ${y} reaches 2 and leads. At the fourth vote ${x} also reaches 2, but a tie does not replace the \`leader\`. Only at the fifth vote does ${x} reach 3.`,
            },
            task: {
              type: "trace",
              code: `votes = ["${x}", "${y}", "${y}", "${x}", "${x}", "${names[last]}"]
counts = {}
leader = ""
top = 0
read = 0
for name in votes:
    counts[name] = counts.get(name, 0) + 1
    if counts[name] > top:
        top = counts[name]
        leader = name
    read += 1`,
              checkpoints: [
                { line: 11, visit: 3, variables: ["leader", "top"] },
                { line: 11, visit: 4, variables: ["leader", "top"] },
                { line: 11, visit: 5, variables: ["leader", "top"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-frequency-counter-1-buckets",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 5, 2],
        (int) => [int(0, 2), int(1, 9), int(1, 9)],
        ([shape, a, gap]) => {
          const b = a + gap;
          const nums = [
            [a, b, a, a, b],
            [a, b, b, a, b],
            [a, a, b, a, b + 1],
          ][shape];
          return {
            explanation: {
              id: "`buckets[k]` adalah banyaknya nilai yang sudah muncul tepat `k` kali. Saat sebuah nilai muncul lagi, ia pindah dari kelompok `old` ke kelompok `old + 1`: kelompok lama berkurang satu, kelompok baru bertambah satu. Jumlah semua isi `buckets` sama dengan banyaknya nilai berbeda, bukan banyaknya elemen.",
              en: "`buckets[k]` is how many values have appeared exactly `k` times so far. When a value appears again it moves from group `old` to group `old + 1`: the old group loses one and the new group gains one. The entries of `buckets` add up to the number of distinct values, not the number of elements.",
            },
            task: {
              type: "trace",
              code: `nums = [${nums.join(", ")}]
seen = {}
buckets = [0, 0, 0, 0]
for x in nums:
    old = seen.get(x, 0)
    if old > 0:
        buckets[old] -= 1
    seen[x] = old + 1
    buckets[old + 1] += 1`,
              checkpoints: [
                { line: 9, visit: 3, variables: ["buckets"] },
                { line: 9, visit: 4, variables: ["buckets"] },
                { line: 9, visit: 5, variables: ["buckets"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-frequency-counter-1-no-length",
      prompt: {
        id: "Pemeriksaan panjang dihapus dari `is_anagram`. Fungsi di bawah ini sebenarnya memeriksa apa?",
        en: "The length check was removed from `is_anagram`. What does the function below really check?",
      },
      code: `def check(a, b):
    counts = {}
    for ch in a:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in b:
        left = counts.get(ch, 0)
        if left == 0:
            return False
        counts[ch] = left - 1
    return True`,
      choices: [
        {
          prompt: { id: "Fungsi mengembalikan `True` jika...", en: "The function returns `True` when..." },
          options: [
            { id: "`a` dan `b` anagram", en: "`a` and `b` are anagrams" },
            { id: "Semua huruf `a` bisa diambil dari huruf `b`, sesuai jumlahnya", en: "All letters of `a` can be taken from the letters of `b`, counting repeats" },
            { id: "Semua huruf `b` bisa diambil dari huruf `a`, sesuai jumlahnya", en: "All letters of `b` can be taken from the letters of `a`, counting repeats" },
            { id: "Setiap huruf `b` ada di `a`, berapa pun jumlahnya", en: "Every letter of `b` is in `a`, however many times" },
          ],
        },
      ],
      explanation: {
        id: 'Stok dibuat dari `a`, lalu setiap huruf `b` mengambil satu. Sisa stok tidak pernah diperiksa, jadi `b` boleh lebih pendek: `a = "aab"` dan `b = "ab"` menghasilkan `True`. Huruf yang diminta lebih banyak dari stoknya tetap ditolak.',
        en: 'The stock is built from `a`, then each letter of `b` takes one. Leftover stock is never checked, so `b` may be shorter: `a = "aab"` and `b = "ab"` gives `True`. A letter requested more often than its stock is still rejected.',
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-frequency-counter-1-memory",
      prompt: {
        id: "Sebuah frequency counter membaca n elemen satu kali. Pilih memori tambahan untuk hitungannya, pada kasus terburuk.",
        en: "A frequency counter reads n elements once. Pick the extra memory for its counts in the worst case.",
      },
      choices: [
        {
          prompt: { id: "Elemennya huruf kecil a sampai z", en: "The elements are lowercase letters a to z" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
        {
          prompt: { id: "Elemennya ID pesanan, dan semuanya bisa berbeda", en: "The elements are order IDs, and all of them may differ" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
      ],
      explanation: {
        id: "Memori mengikuti banyaknya key, bukan banyaknya elemen yang dibaca. Huruf a sampai z paling banyak memberi 26 key, berapa pun n, jadi O(1). ID yang semuanya berbeda memberi n key, jadi O(n).",
        en: "Memory follows the number of keys, not the number of elements read. Letters a to z give at most 26 keys whatever n is, so O(1). IDs that all differ give n keys, so O(n).",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "python-frequency-counter-1-extra",
      prompt: {
        id: "`b` berisi semua karakter `a` dalam urutan acak, ditambah tepat satu karakter lagi. Tulis `find_extra(a, b)` yang mengembalikan karakter tambahan itu sebagai string. Karakter tambahan boleh sudah ada di `a`, dan `a` boleh kosong.",
        en: "`b` holds all the characters of `a` in any order, plus exactly one more. Write `find_extra(a, b)`, which returns that extra character as a string. The extra character may already be in `a`, and `a` may be empty.",
      },
      starter: `def find_extra(a, b):
    return ""`,
      solution: `def find_extra(a, b):
    counts = {}
    for ch in a:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in b:
        left = counts.get(ch, 0)
        if left == 0:
            return ch
        counts[ch] = left - 1
    return ""`,
      explanation: {
        id: "Hitung karakter `a`, lalu ambil satu untuk setiap karakter `b`. Karakter yang tidak punya stok lagi adalah tambahannya. Memeriksa apakah karakter itu ada di `a` saja gagal saat tambahannya huruf kembar.",
        en: "Count the characters of `a`, then take one for each character of `b`. The character with no stock left is the extra one. Only checking whether a character is in `a` fails when the extra one is a repeat.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'find_extra("abcd", "cadeb")', expected: '"e"' },
          { call: 'find_extra("aab", "abab")', expected: '"b"' },
          { call: 'find_extra("", "q")', expected: '"q"', hidden: true },
          { call: 'find_extra("zz", "zzz")', expected: '"z"', hidden: true },
          { call: 'find_extra("Aa", "aAa")', expected: '"a"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-frequency-counter-1-fix-common",
      prompt: {
        id: "`common_count(a, b)` harus menghitung berapa karakter yang dimiliki bersama, dengan memperhatikan jumlahnya: kalau `a` punya dua x dan `b` punya tiga x, x menyumbang 2. Kalau tidak ada atau salah satu string kosong, hasilnya 0. Kode ini salah. Perbaiki.",
        en: "`common_count(a, b)` must count how many characters the two strings share, respecting the counts: if `a` has two x and `b` has three x, x adds 2. With nothing shared or an empty string the result is 0. This code is wrong. Fix it.",
      },
      starter: `def common_count(a, b):
    seen = set(a)
    shared = 0
    for ch in b:
        if ch in seen:
            shared += 1
    return shared`,
      solution: `def common_count(a, b):
    counts = {}
    for ch in a:
        counts[ch] = counts.get(ch, 0) + 1
    shared = 0
    for ch in b:
        left = counts.get(ch, 0)
        if left > 0:
            shared += 1
            counts[ch] = left - 1
    return shared`,
      explanation: {
        id: "Kode awal hanya bertanya apakah huruf itu ada, sehingga satu huruf di `a` bisa dipakai berkali-kali. Simpan hitungan dan kurangi satu setiap kali sebuah huruf dipasangkan.",
        en: "The starting code only asks whether the letter exists, so one letter of `a` can be used many times. Keep counts and take one away each time a letter is matched.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'common_count("aabc", "abbb")', expected: "2" },
          { call: 'common_count("abc", "xyz")', expected: "0" },
          { call: 'common_count("", "a")', expected: "0", hidden: true },
          { call: 'common_count("aaa", "aa")', expected: "2", hidden: true },
          { call: 'common_count("ab", "bbbb")', expected: "1", hidden: true },
        ],
      },
    },
  ],
};

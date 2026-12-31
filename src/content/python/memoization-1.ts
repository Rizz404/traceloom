import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "memoization-1" };

const questions: Question[] = [
  {
    ...base,
    id: "python-memoization-1-compute-once",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "`compute` hanya dicetak saat hasil n belum ada di `memo`, yaitu untuk 5, 4, 3, dan 2. Pencetakan terjadi sebelum panggilan rekursif, jadi urutannya 5, 4, 3, 2. Panggilan `fib(5)` kedua langsung mengambil hasil tersimpan.",
      en: "`compute` is printed only when the result for n is not in `memo` yet, which is for 5, 4, 3 and 2. The print runs before the recursive calls, so the order is 5, 4, 3, 2. The second `fib(5)` takes the stored result right away.",
    },
    task: {
      type: "output",
      code: `memo = {}

def fib(n):
    if n < 2:
        return n
    if n in memo:
        return memo[n]
    print("compute", n)
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print(fib(5))
print(fib(5))`,
    },
  },
  {
    ...base,
    id: "python-memoization-1-zero-result",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `work = 0
memo = {}

def parity(n):
    global work
    if memo.get(n):
        return memo[n]
    work += 1
    memo[n] = n % 2
    return memo[n]

parity(6)
parity(6)
parity(6)
parity(7)
parity(7)
print(work)`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "Hasil `parity(6)` adalah 0, dan 0 dianggap false oleh `if memo.get(n)`. Jadi 6 dihitung tiga kali, sedangkan 7 dihitung sekali. Periksa dengan `if n in memo`.",
      en: "The result of `parity(6)` is 0, and `if memo.get(n)` treats 0 as false. So 6 is computed three times while 7 is computed once. Check with `if n in memo`.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-memoization-1-tiles",
    prompt: {
      id: "Sebuah baris sepanjang n diisi penuh dengan ubin sepanjang 1 atau 3. ways_to_fill(n) harus mengembalikan banyaknya susunan berbeda (urutan penting), dengan 0 ≤ n ≤ 60. Untuk n = 0 hasilnya 1. Waktunya harus O(n). Kode ini benar tetapi terlalu lambat untuk n besar.",
      en: "A row of length n is filled completely with tiles of length 1 or 3. ways_to_fill(n) must return the number of different arrangements (order matters), with 0 ≤ n ≤ 60. For n = 0 the result is 1. It must run in O(n). This code is correct but too slow for large n.",
    },
    starter: `def ways_to_fill(n):
    if n < 0:
        return 0
    if n == 0:
        return 1
    return ways_to_fill(n - 1) + ways_to_fill(n - 3)`,
    solution: `def ways_to_fill(n):
    memo = {}

    def go(left):
        if left < 0:
            return 0
        if left == 0:
            return 1
        if left not in memo:
            memo[left] = go(left - 1) + go(left - 3)
        return memo[left]

    return go(n)`,
    explanation: {
      id: "Ubin pertama panjangnya 1 atau 3, lalu sisanya adalah soal yang sama dengan panjang lebih kecil. Panjang sisa yang sama muncul berkali-kali, jadi simpan hasilnya di dict. Setiap panjang dihitung sekali saja.",
      en: "The first tile has length 1 or 3, and the rest is the same problem with a shorter length. The same remaining length shows up many times, so store its result in a dict. Each length is then computed only once.",
    },
    task: {
      type: "code",
      tests: [
        { call: "ways_to_fill(4)", expected: "3" },
        { call: "ways_to_fill(6)", expected: "6" },
        { call: "ways_to_fill(0)", expected: "1", hidden: true },
        { call: "ways_to_fill(2)", expected: "1", hidden: true },
        { call: "ways_to_fill(60) > 1000000000", expected: "True", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-memoization-1-hits",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Hasil disimpan dari n terkecil ke terbesar: 2, 3, 4, 5, 6. `go(2)` diminta lagi oleh `go(4)`, `go(3)` oleh `go(5)`, dan `go(4)` oleh `go(6)`, sehingga `hits` naik saat itu. Kasus dasar tidak dihitung sebagai hit.",
      en: "Results are stored from the smallest n upward: 2, 3, 4, 5, 6. `go(2)` is asked again by `go(4)`, `go(3)` by `go(5)` and `go(4)` by `go(6)`, and that is when `hits` goes up. Base cases do not count as hits.",
    },
    task: {
      type: "trace",
      code: `memo = {}
hits = 0

def go(n):
    global hits
    if n <= 1:
        return 1
    if n in memo:
        hits += 1
        return memo[n]
    value = go(n - 1) + go(n - 2)
    memo[n] = value
    return value

result = go(6)`,
      checkpoints: [
        { line: 12, visit: 1, variables: ["n", "value", "hits"] },
        { line: 12, visit: 3, variables: ["n", "value", "hits"] },
        { line: 12, visit: 5, variables: ["n", "value", "hits"] },
      ],
    },
  },
  {
    ...base,
    id: "python-memoization-1-call-count",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once. How many are there for n = 9, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "`go(k - 1)` lebih dulu menghitung semua nilai kecil, sehingga `go(k - 2)` langsung berhenti setelah satu `print`. Setiap tambahan 1 pada n menambah dua panggilan. Totalnya 2n - 1, linear, bukan eksponensial.",
      en: "`go(k - 1)` runs first and computes all the smaller values, so `go(k - 2)` stops after one `print`. Each extra 1 in n adds two calls. The total is 2n - 1, linear and not exponential.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    done = set()

    def go(k):
        print(k)
        if k <= 1 or k in done:
            return
        go(k - 1)
        go(k - 2)
        done.add(k)

    go(n)`,
      call: "work(n)",
      n: 9,
      formula: "2n - 1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "python-memoization-1-reach",
    prompt: {
      id: "can_reach(target, sizes) harus mengembalikan True jika target bisa dibentuk dengan menjumlahkan angka dari sizes, dan setiap angka boleh dipakai berkali-kali. 0 ≤ target ≤ 300, semua angka di sizes bulat positif, dan sizes boleh kosong. target 0 selalu bisa. Kode ini benar tetapi terlalu lambat: tiap nilai sisa harus dihitung paling banyak sekali.",
      en: "can_reach(target, sizes) must return True when target can be made by adding numbers from sizes, and each number may be used many times. 0 ≤ target ≤ 300, all numbers in sizes are positive integers, and sizes may be empty. A target of 0 is always possible. This code is correct but too slow: each remaining value must be computed at most once.",
    },
    starter: `def can_reach(target, sizes):
    if target == 0:
        return True
    for size in sizes:
        if size <= target and can_reach(target - size, sizes):
            return True
    return False`,
    solution: `def can_reach(target, sizes):
    memo = {}

    def go(left):
        if left == 0:
            return True
        if left not in memo:
            memo[left] = any(size <= left and go(left - size) for size in sizes)
        return memo[left]

    return go(target)`,
    explanation: {
      id: "Jawaban hanya bergantung pada sisa nilai, jadi sisa itulah key memo. Hasil `False` juga harus disimpan, karena cabang yang gagal adalah yang paling sering diulang. `memo` dibuat di dalam `can_reach`, sehingga hasil untuk `sizes` lain tidak ikut terpakai.",
      en: "The answer depends only on the remaining value, so that value is the memo key. A `False` result must be stored too, because failing branches are the ones repeated most. `memo` is created inside `can_reach`, so results for other `sizes` are never reused.",
    },
    task: {
      type: "code",
      tests: [
        { call: "can_reach(7, [3, 4])", expected: "True" },
        { call: "can_reach(5, [3, 4])", expected: "False" },
        { call: "can_reach(0, [5])", expected: "True", hidden: true },
        { call: "can_reach(4, [])", expected: "False", hidden: true },
        { call: "can_reach(200, [6, 9, 3])", expected: "False", hidden: true },
      ],
    },
  },
];

export const memoization1: LevelContent = {
  lesson: {
    level: "memoization-1",
    sections: [
      {
        title: { id: "Catatan kecil di meja", en: "A note on the desk" },
        body: {
          id: "Seseorang bertanya berapa 37 x 48. Kamu menghitungnya, lalu menulis jawabannya di selembar catatan. Saat pertanyaan yang sama datang lagi, kamu cukup membaca catatan itu.\n\nMemoization adalah kebiasaan yang sama untuk fungsi. Sebelum menghitung, fungsi memeriksa apakah jawaban untuk input ini sudah tersimpan. Jika sudah, ia mengembalikannya. Jika belum, ia menghitung, menyimpan, lalu mengembalikan.\n\nTeknik ini berguna saat dua syarat terpenuhi. Pertama, input yang sama diminta berulang kali. Kedua, hasil fungsi hanya bergantung pada input itu. Jika hasilnya juga bergantung pada hal lain yang berubah, catatan lama bisa salah.\n\nMemoization tidak mengubah jawaban fungsi. Ia hanya menghindari pekerjaan yang sudah pernah dilakukan. Karena itu, tulis dulu versi rekursif yang benar, uji dengan input kecil, baru tambahkan memo.",
          en: "Someone asks what 37 x 48 is. You work it out and write the answer on a note. When the same question comes again, you just read the note.\n\nMemoization is the same habit for functions. Before computing, the function checks whether the answer for this input is already stored. If it is, it returns it. If not, it computes, stores and returns.\n\nThis helps when two conditions hold. First, the same input is asked for again and again. Second, the result depends only on that input. If it also depends on something else that changes, the old note can be wrong.\n\nMemoization does not change what a function answers. It only skips work that was already done. So write a correct recursive version first, test it on small inputs, and only then add the memo.",
        },
      },
      {
        title: { id: "Langkah demi langkah", en: "Step by step" },
        body: {
          id: "Biasanya memo adalah dict dari input ke hasil. Urutannya: kasus dasar, lihat memo, hitung, simpan.\n\nProgram di bawah menghitung cara menaiki n anak tangga dengan langkah 1 atau 2. Baris 4 sampai 5 adalah kasus dasar. Baris 6 sampai 7 memakai hasil lama. Baris 8 menghitung dan menyimpan.\n\nJejaknya untuk `climb(6)`: rekursi turun dulu sampai 1. Hasil tersimpan berurutan untuk 2, 3, 4, 5, lalu 6, bernilai 2, 3, 5, 8, dan 13. Saat cabang kedua meminta nilai yang sudah ada, baris 7 langsung menjawab.",
          en: "The memo is usually a dict from input to result. The order is: base case, check the memo, compute, store.\n\nThe program below counts the ways to climb n stairs with steps of 1 or 2. Lines 4 and 5 are the base case. Lines 6 and 7 reuse an old result. Line 8 computes and stores.\n\nThe trace for `climb(6)`: the recursion first goes down to 1. Results are then stored for 2, 3, 4, 5 and 6 in that order, with values 2, 3, 5, 8 and 13. When a second branch asks for a value that exists, line 7 answers at once.",
        },
        code: `memo = {}

def climb(n):
    if n <= 1:
        return 1
    if n in memo:
        return memo[n]
    memo[n] = climb(n - 1) + climb(n - 2)
    return memo[n]

print(climb(6))
print(climb(40))`,
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Memeriksa dengan `if memo.get(n)` salah jika hasil yang sah bisa 0 atau `False`. Pakai `if n in memo`.\n\nJebakan lain adalah default argument seperti `def count(n, memo={})`. Dict itu dibuat sekali saat `def` dijalankan, lalu dipakai bersama oleh semua panggilan. Kalau hasil juga bergantung pada argumen lain, catatan dari panggilan lama ikut terpakai. Buat dict di dalam fungsi pembungkus, atau pakai `memo=None` lalu isi dengan `{}`.\n\nKey harus memuat semua yang memengaruhi hasil. Jika fungsi bergantung pada baris dan kolom, pakai tuple `(r, c)`.",
          en: "Checking with `if memo.get(n)` is wrong when a valid result can be 0 or `False`. Use `if n in memo`.\n\nAnother trap is a default argument such as `def count(n, memo={})`. That dict is created once, when `def` runs, and then shared by all calls. If the result also depends on other arguments, notes from an old call get reused. Create the dict inside an outer function, or use `memo=None` and then fill it with `{}`.\n\nThe key must include everything that affects the result. If the function depends on a row and a column, use the tuple `(r, c)`.",
        },
      },
      {
        title: { id: "Berapa biayanya", en: "What it costs" },
        body: {
          id: "Tanpa memo, fungsi tangga di atas tumbuh eksponensial. Dengan memo, tiap n dihitung sekali, sehingga waktunya O(n).\n\nCara memperkirakannya: banyaknya input berbeda dikali pekerjaan untuk satu input. Harganya memori untuk semua hasil tersimpan, ditambah kedalaman rekursi. Rekursi yang terlalu dalam tetap bisa memunculkan `RecursionError`.\n\nPython juga punya `functools.cache`. Tulis `@cache` di atas fungsi, dan memo dibuat otomatis. Argumennya harus hashable, jadi list tidak bisa dipakai.",
          en: "Without a memo, the stair function above grows exponentially. With it, each n is computed once, so the time is O(n).\n\nTo estimate it: the number of different inputs times the work for one input. The price is memory for all stored results, plus the recursion depth. Recursion that is too deep can still raise `RecursionError`.\n\nPython also has `functools.cache`. Write `@cache` above the function and the memo is made for you. The arguments must be hashable, so a list cannot be used.",
        },
      },
    ],
  },
  questions,
};

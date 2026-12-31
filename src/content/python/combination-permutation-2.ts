import type { LevelContent } from "../types";

const base = { version: 1, level: "combination-permutation-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `print()`.",
  en: "Write everything the program prints, one line per `print()`.",
};

export const combinationPermutation2: LevelContent = {
  lesson: {
    level: "combination-permutation-2",
    sections: [
      {
        title: { id: "Antrean foto", en: "Lining up for a photo" },
        body: {
          id: "Tiga teman berdiri berjajar untuk foto. Ana di kiri dan Budi di tengah berbeda dengan Budi di kiri dan Ana di tengah. Pada permutation, urutan penting.\n\nUntuk posisi pertama ada 3 pilihan, posisi kedua 2, dan posisi ketiga 1. Totalnya 3 × 2 × 1 = 6, ditulis 3!. Jumlah ini tumbuh sangat cepat: 10! sudah lebih dari tiga juta.\n\nDalam backtracking, setiap level mengisi satu posisi dengan elemen yang belum terpakai, lalu membebaskannya lagi.\n\nBandingkan dengan combination. Di sana, `ab` dan `ba` adalah pilihan yang sama, sehingga hanya dihitung sekali. Di permutation keduanya berbeda dan harus muncul. Itu sebabnya kita tidak memakai `start`: setiap posisi boleh mengambil elemen mana pun yang masih bebas.\n\nHasil baru dicatat saat semua posisi terisi. Itulah base case. Urutan keluarnya mengikuti urutan elemen di input, karena loop selalu mencoba dari kiri.",
          en: "Three friends line up for a photo. Ana on the left with Budi in the middle differs from Budi on the left with Ana in the middle. In a permutation, order matters.\n\nThe first position has 3 options, the second 2 and the third 1. That makes 3 × 2 × 1 = 6, written 3!. The number grows very fast: 10! is already over three million.\n\nIn backtracking, each level fills one position with an element that is not in use, then frees it again.\n\nCompare this with combinations. There, `ab` and `ba` are the same pick and are counted once. In permutations they differ and both must appear. That is why there is no `start`: each position may take any element that is still free.\n\nA result is recorded only when every position is filled. That is the base case. The output order follows the input order, because the loop always tries from the left.",
        },
      },
      {
        title: { id: "Menandai yang sudah dipakai", en: "Marking what is used" },
        body: {
          id: "List `used` mencatat posisi elemen yang sedang dipakai. Baris 8 dan 9 melewati elemen itu, baris 10 menandai, baris 12 membebaskan.\n\nJejak program di bawah: ambil a, lalu b, cetak `ab`. b dibebaskan, a dibebaskan. Ambil b, lalu a, cetak `ba`.\n\nBerbeda dari combination, loop selalu mulai dari 0, karena elemen di sebelah kiri boleh muncul belakangan.",
          en: "The `used` list records which positions are in use. Lines 8 and 9 skip such an element, line 10 marks it and line 12 frees it.\n\nTrace of the program below: take a, then b, print `ab`. b is freed, then a. Take b, then a, print `ba`.\n\nUnlike combinations, the loop always starts at 0, because an element from the left may appear later.",
        },
        code: `items = "ab"
used = [False, False]
def go(text):
    if len(text) == len(items):
        print(text)
        return
    for i in range(len(items)):
        if used[i]:
            continue
        used[i] = True
        go(text + items[i])
        used[i] = False

go("")`,
      },
      {
        title: { id: "Elemen kembar", en: "Equal elements" },
        body: {
          id: "Untuk `aab`, cara di atas menghasilkan setiap teks dua kali, karena kedua a dianggap berbeda. `itertools.permutations` juga begitu.\n\nSalah satu perbaikan: urutkan dulu agar yang kembar bersebelahan. Lalu lewati elemen jika sama dengan tetangga kirinya dan tetangga itu belum dipakai. Akibatnya, elemen kembar selalu diambil dari kiri ke kanan.\n\nDi program bawah, `set` dipakai di tiap level sebagai cara lain: satu huruf hanya dicoba sekali di posisi yang sama. Hasilnya `aab`, `aba`, `baa`.",
          en: "For `aab`, the method above produces every text twice, because the two a letters are treated as different. `itertools.permutations` does the same.\n\nOne fix: sort first so equal elements are neighbors. Then skip an element when it equals its left neighbor and that neighbor is not in use. Equal elements are then always taken from left to right.\n\nThe program below shows another way, a `set` on each level: each letter is tried only once at the same position. It prints `aab`, `aba` and `baa`.",
        },
        code: `def go(text, rest):
    if not rest:
        print(text)
    tried = set()
    for i in range(len(rest)):
        if rest[i] in tried:
            continue
        tried.add(rest[i])
        go(text + rest[i], rest[:i] + rest[i + 1:])

go("", "aab")`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Urutan penting berarti permutation. Tandai yang dipakai, dan batalkan tandanya setelah recursion.\n\nKalau ada nilai kembar, cegah cabang ganda sejak awal. Itu lebih hemat daripada membentuk semuanya lalu membuang duplikat.\n\nSelalu uji dengan input kecil, karena n! membesar jauh lebih cepat daripada 2^n untuk n yang besar.",
          en: "If order matters, it is a permutation. Mark what you use and remove the mark after the recursion.\n\nWith equal values, stop the duplicate branches from the start. That is cheaper than building everything and then removing repeats.\n\nAlways test with small inputs, because n! grows far faster than 2^n for large n.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-combination-permutation-2-order",
      prompt: predict,
      explanation: {
        id: "Posisi pertama mencoba p, q, lalu r. Untuk tiap pilihan, posisi berikutnya memakai huruf yang belum terpakai sesuai urutan aslinya. Ada 3 × 2 × 1 = 6 hasil.",
        en: "The first position tries p, q and then r. For each choice, the next positions use the unused letters in their original order. There are 3 × 2 × 1 = 6 results.",
      },
      task: {
        type: "output",
        code: `used = set()
def go(text):
    if len(text) == 3:
        print(text)
        return
    for ch in "pqr":
        if ch in used:
            continue
        used.add(ch)
        go(text + ch)
        used.remove(ch)

go("")`,
      },
    },
    {
      ...base,
      id: "python-combination-permutation-2-count",
      prompt: {
        id: "Hitung susunan yang berbeda. Semua huruf dipakai tepat sekali.",
        en: "Count the different arrangements. Every letter is used exactly once.",
      },
      choices: [
        {
          prompt: { id: "Huruf a, b, c, d, e", en: "Letters a, b, c, d, e" },
          options: [
            { id: "25", en: "25" },
            { id: "120", en: "120" },
            { id: "15", en: "15" },
          ],
        },
        {
          prompt: { id: "Huruf a, a, b, b", en: "Letters a, a, b, b" },
          options: [
            { id: "24", en: "24" },
            { id: "12", en: "12" },
            { id: "6", en: "6" },
          ],
        },
      ],
      explanation: {
        id: "Lima huruf berbeda memberi 5 × 4 × 3 × 2 × 1 = 120 susunan. Untuk a, a, b, b, dua huruf a bisa ditukar dan dua huruf b bisa ditukar tanpa mengubah teks, jadi 24 / (2 × 2) = 6.",
        en: "Five different letters give 5 × 4 × 3 × 2 × 1 = 120 arrangements. For a, a, b, b the two a letters can trade places, and so can the two b letters, without changing the text, so 24 / (2 × 2) = 6.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-combination-permutation-2-swap-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write lists like [1, 2, 3].",
      },
      explanation: {
        id: "Posisi `k` diisi dengan menukar `a[k]` dan `a[i]`. Saat kembali, pertukaran yang sama dilakukan lagi sehingga list pulih. Permutasi yang selesai berurutan [4, 5, 6], [4, 6, 5], lalu [5, 4, 6].",
        en: "Position `k` is filled by swapping `a[k]` and `a[i]`. On the way back the same swap runs again, which restores the list. The finished permutations come as [4, 5, 6], [4, 6, 5] and then [5, 4, 6].",
      },
      task: {
        type: "trace",
        code: `a = [4, 5, 6]
done = 0
def go(k):
    global done
    if k == len(a):
        done += 1
        return
    for i in range(k, len(a)):
        a[k], a[i] = a[i], a[k]
        go(k + 1)
        a[k], a[i] = a[i], a[k]

go(0)`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["a", "done"] },
          { line: 6, visit: 2, variables: ["a", "done"] },
          { line: 6, visit: 3, variables: ["a", "done"] },
        ],
      },
    },
    {
      ...base,
      id: "python-combination-permutation-2-skip-duplicates",
      prompt: predict,
      explanation: {
        id: "List sudah terurut, jadi angka kembar bersebelahan. Aturan lewati membuat 3 kedua hanya dipakai setelah 3 pertama terpakai. Hasilnya hanya tiga susunan yang berbeda.",
        en: "The list is sorted, so equal numbers sit next to each other. The skip rule lets the second 3 be used only after the first 3 is in use. Only the three different arrangements come out.",
      },
      task: {
        type: "output",
        code: `a = [3, 3, 7]
used = [False, False, False]
def go(text):
    if len(text) == len(a):
        print(text)
        return
    for i in range(len(a)):
        if used[i]:
            continue
        if i > 0 and a[i] == a[i - 1] and not used[i - 1]:
            continue
        used[i] = True
        go(text + str(a[i]))
        used[i] = False

go("")`,
      },
    },
    {
      ...base,
      id: "python-combination-permutation-2-ordered-pairs",
      prompt: {
        id: "Hitung hanya pemanggilan `print()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `print()` calls when `work(n)` is called once. How many are there for n = 8, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Ini mencetak pasangan berurutan dari dua elemen berbeda. Ada n pilihan pertama dan n - 1 pilihan kedua, jadi n^2 - n. Suku n^2 mendominasi, sehingga kuadratik.",
        en: "This prints the ordered pairs of two different elements. There are n first choices and n - 1 second choices, so n^2 - n. The n^2 term dominates, so it is quadratic.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    for i in range(n):
        for j in range(n):
            if i != j:
                print(i, j)`,
        call: "work(n)",
        n: 8,
        formula: "n^2 - n",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "python-combination-permutation-2-unique",
      prompt: {
        id: "`arrangements(text)` harus mengembalikan semua susunan berbeda dari karakter `text`, masing-masing sekali, dalam urutan menaik. `text` hanya berisi huruf kecil, boleh berulang, dan boleh kosong (hasilnya `[\"\"]`).",
        en: "`arrangements(text)` must return every different arrangement of the characters of `text`, each once, in ascending order. `text` holds only lowercase letters, may repeat them, and may be empty (the result is `[\"\"]`).",
      },
      starter: `def arrangements(text):
    return [text]`,
      solution: `def arrangements(text):
    a = sorted(text)
    used = [False] * len(a)
    result = []

    def go(current):
        if len(current) == len(a):
            result.append(current)
            return
        for i in range(len(a)):
            if used[i]:
                continue
            if i > 0 and a[i] == a[i - 1] and not used[i - 1]:
                continue
            used[i] = True
            go(current + a[i])
            used[i] = False

    go("")
    return result`,
      explanation: {
        id: "Urutkan dulu karakternya dengan `sorted`, sehingga hasil keluar menaik dan huruf kembar bersebelahan. Lewati huruf kembar jika kembarannya di kiri belum dipakai. Tanpa aturan itu, teks seperti aab menghasilkan susunan ganda.",
        en: "Sort the characters first with `sorted`, so results come out in ascending order and equal letters are neighbors. Skip a letter when its twin on the left is not in use. Without that rule a text like aab gives repeated arrangements.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'arrangements("ba")', expected: '["ab", "ba"]' },
          { call: 'arrangements("aab")', expected: '["aab", "aba", "baa"]' },
          { call: 'arrangements("")', expected: '[""]', hidden: true },
          { call: 'arrangements("zzz")', expected: '["zzz"]', hidden: true },
          { call: 'arrangements("cab")', expected: '["abc", "acb", "bac", "bca", "cab", "cba"]', hidden: true },
        ],
      },
    },
  ],
};

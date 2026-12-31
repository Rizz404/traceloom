import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "combination-permutation-2" };
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};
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
    {
      ...base,
      id: "python-combination-permutation-2-forgot-unmark",
      prompt: predict,
      ...varying(
        ["k","l","m"],
        (int) => {
          const letters = "abcdefghij";
          const first = int(0, 3);
          const second = first + int(1, 3);
          return [letters[first], letters[second], letters[second + int(1, 3)]];
        },
        ([x, y, z]) => ({
          explanation: {
            id: `Tanda \`used\` tidak pernah dilepas. Cabang pertama memakai ketiga huruf dan mencetak ${x}${y}${z}. Setelah kembali, semua posisi masih bertanda terpakai, jadi setiap loop hanya melewatinya. Cuma satu baris yang tercetak, bukan 6.`,
            en: `The \`used\` marks are never removed. The first branch uses all three letters and prints ${x}${y}${z}. After returning, every position is still marked, so every loop just skips it. Only one line is printed, not 6.`,
          },
          task: {
            type: "output",
            code: `items = "${x}${y}${z}"
used = [False, False, False]
def go(text):
    if len(text) == 3:
        print(text)
        return
    for i in range(3):
        if used[i]:
            continue
        used[i] = True
        go(text + items[i])

go("")`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-combination-permutation-2-pick-two",
      prompt: predict,
      ...varying(
        ["D","E","F"],
        (int) => {
          const letters = "ABCDEFGHIJKL";
          const first = int(0, 5);
          const second = first + int(1, 3);
          return [letters[first], letters[second], letters[second + int(1, 3)]];
        },
        ([x, y, z]) => ({
          explanation: {
            id: `Base case berhenti saat sudah 2 nama, padahal ada 3 nama. Urutan tetap penting, jadi ${x}${y} dan ${y}${x} dua-duanya tercetak. Ada 3 × 2 = 6 baris, bukan 3 seperti pada combination.`,
            en: `The base case stops at 2 names although there are 3. Order still matters, so both ${x}${y} and ${y}${x} are printed. There are 3 × 2 = 6 lines, not 3 as with combinations.`,
          },
          task: {
            type: "output",
            code: `names = ["${x}", "${y}", "${z}"]
def go(text, taken):
    if len(taken) == 2:
        print(text)
        return
    for name in names:
        if name in taken:
            continue
        go(text + name, taken + [name])

go("", [])`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-combination-permutation-2-rotated-rest",
      prompt: predict,
      ...varying(
        ["a","b","c"],
        (int) => {
          const letters = "mnopqrstuv";
          const first = int(0, 3);
          const second = first + int(1, 3);
          return [letters[first], letters[second], letters[second + int(1, 3)]];
        },
        ([x, y, z]) => ({
          explanation: {
            id: `Sisa huruf disusun sebagai bagian kanan lalu bagian kiri, jadi urutannya berputar. Setelah ${y} dipilih, sisanya ${z}${x}, bukan ${x}${z}. Karena itu ${y}${z}${x} tercetak sebelum ${y}${x}${z}. Semua 6 susunan tetap muncul.`,
            en: `The remaining letters are built as the right part and then the left part, so their order rotates. After ${y} is picked, the rest is ${z}${x}, not ${x}${z}. So ${y}${z}${x} is printed before ${y}${x}${z}. All 6 arrangements still appear.`,
          },
          task: {
            type: "output",
            code: `def go(done, rest):
    if rest == "":
        print(done)
        return
    for i in range(len(rest)):
        go(done + rest[i], rest[i + 1:] + rest[:i])

go("", "${x}${y}${z}")`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-combination-permutation-2-used-trace",
      prompt: {
        id: fill.id + " Tulis list seperti [1, 2]. Nilai boolean ditulis True atau False.",
        en: fill.en + " Write lists like [1, 2]. Write booleans as True or False.",
      },
      ...varying(
        [2, 5, 8],
        (int) => {
          const a = int(1, 9);
          const b = a + int(1, 5);
          return [a, b, b + int(1, 5)];
        },
        ([a, b, c]) => ({
          explanation: {
            id: `Baris itu jalan setiap kali satu angka ditambahkan. Kali ke-3 melengkapi [${a}, ${b}, ${c}]. Kali ke-4 terjadi setelah ${c} dan ${b} dilepas, lalu ${c} mengisi posisi kedua. Kali ke-5 menambahkan ${b} di belakangnya. ${b} boleh dipakai lagi karena tandanya sudah dilepas.`,
            en: `That line runs every time one number is added. The 3rd time completes [${a}, ${b}, ${c}]. The 4th time happens after ${c} and ${b} are released, and ${c} fills the second position. The 5th time adds ${b} after it. ${b} may be used again because its mark was removed.`,
          },
          task: {
            type: "trace",
            code: `items = [${a}, ${b}, ${c}]
used = [False, False, False]
path = []
def go():
    if len(path) == 3:
        return
    for i in range(3):
        if used[i]:
            continue
        used[i] = True
        path.append(items[i])
        go()
        path.pop()
        used[i] = False

go()`,
            checkpoints: [
              { line: 11, visit: 3, variables: ["path", "used"] },
              { line: 11, visit: 4, variables: ["path", "used"] },
              { line: 11, visit: 5, variables: ["path", "used"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-combination-permutation-2-no-swap-back",
      prompt: {
        id: "Program ini menukar huruf, tetapi tidak pernah menukarnya kembali. " + fill.id + " Tulis list seperti ['a', 'b'].",
        en: "This program swaps letters but never swaps them back. " + fill.en + " Write lists like ['a', 'b'].",
      },
      ...varying(
        ["k","l","m"],
        (int) => {
          const letters = "abcdefghij";
          const first = int(0, 3);
          const second = first + int(1, 3);
          return [letters[first], letters[second], letters[second + int(1, 3)]];
        },
        ([x, y, z]) => ({
          explanation: {
            id: `Tanpa tukar balik, tiap putaran mulai dari susunan yang ditinggalkan cabang sebelumnya. Cabang pertama meninggalkan ['${x}', '${z}', '${y}']. Lalu posisi 0 dan 1 ditukar, hasilnya ['${z}', '${x}', '${y}'], bukan ['${y}', '${x}', '${z}'] seperti kalau susunannya dipulihkan.`,
            en: `Without the swap back, each round starts from the arrangement the previous branch left behind. The first branch leaves ['${x}', '${z}', '${y}']. Then positions 0 and 1 are swapped, which gives ['${z}', '${x}', '${y}'], not ['${y}', '${x}', '${z}'] as it would be if the arrangement had been restored.`,
          },
          task: {
            type: "trace",
            code: `word = ["${x}", "${y}", "${z}"]
def go(k):
    if k == 3:
        return
    for i in range(k, 3):
        word[k], word[i] = word[i], word[k]
        go(k + 1)

go(0)`,
            checkpoints: [
              { line: 6, visit: 4, variables: ["k", "word"] },
              { line: 6, visit: 5, variables: ["k", "word"] },
              { line: 6, visit: 6, variables: ["k", "word"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-combination-permutation-2-roles-or-team",
      prompt: {
        id: "Ada 6 orang. Satu orang paling banyak mendapat satu tempat.",
        en: "There are 6 people. One person gets at most one spot.",
      },
      choices: [
        {
          prompt: { id: "Banyaknya cara memilih ketua dan wakil", en: "Number of ways to choose a chair and a deputy" },
          options: [
            { id: "15", en: "15" },
            { id: "30", en: "30" },
            { id: "36", en: "36" },
            { id: "720", en: "720" },
          ],
        },
        {
          prompt: {
            id: "Banyaknya cara memilih tim berisi 2 orang tanpa jabatan",
            en: "Number of ways to choose a team of 2 with no roles",
          },
          options: [
            { id: "15", en: "15" },
            { id: "30", en: "30" },
            { id: "12", en: "12" },
          ],
        },
      ],
      explanation: {
        id: "Dengan jabatan, urutan penting: 6 × 5 = 30. Untuk tim, 2 urutan dari orang yang sama adalah satu tim, jadi 30 / 2 = 15.",
        en: "With roles, order matters: 6 × 5 = 30. For a team, the 2 orders of the same people are one team, so 30 / 2 = 15.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-combination-permutation-2-count-without-rule",
      prompt: {
        id: "Program ini menghitung susunan huruf dari `xxxy` tanpa aturan untuk huruf kembar.",
        en: "This program counts the arrangements of the letters of `xxxy` with no rule for equal letters.",
      },
      code: `text = "xxxy"
used = [False] * 4
count = 0
def go(length):
    global count
    if length == len(text):
        count += 1
        return
    for i in range(len(text)):
        if used[i]:
            continue
        used[i] = True
        go(length + 1)
        used[i] = False

go(0)
print(count)`,
      choices: [
        {
          prompt: { id: "Angka yang dicetak", en: "The number it prints" },
          options: [
            { id: "4", en: "4" },
            { id: "24", en: "24" },
            { id: "6", en: "6" },
          ],
        },
        {
          prompt: {
            id: "Berapa kali satu susunan yang sama ikut dihitung",
            en: "How many times one and the same arrangement is counted",
          },
          options: [
            { id: "3", en: "3" },
            { id: "4", en: "4" },
            { id: "6", en: "6" },
          ],
        },
      ],
      explanation: {
        id: "Program memperlakukan 4 posisi sebagai berbeda, jadi mencetak 4! = 24. Tiga huruf kembar bisa bertukar tempat dalam 3 × 2 × 1 = 6 cara tanpa mengubah teks. Jadi satu susunan dihitung 6 kali, bukan 3 kali.",
        en: "The program treats the 4 positions as different, so it prints 4! = 24. The three equal letters can trade places in 3 × 2 × 1 = 6 ways without changing the text. So one arrangement is counted 6 times, not 3.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-combination-permutation-2-permutations",
      prompt: {
        id: "`permutations(nums)` harus mengembalikan list berisi semua permutation dari `nums` (semua angkanya berbeda). Urutannya mengikuti posisi di `nums`: semua yang diawali elemen pertama lebih dulu, lalu elemen kedua, dan seterusnya. Aturan yang sama berlaku untuk posisi berikutnya. Jangan mengurutkan `nums`. Untuk `nums` kosong hasilnya `[[]]`. Tulis sendiri tanpa `itertools`.",
        en: "`permutations(nums)` must return the list with every permutation of `nums` (all numbers are different). The order follows the positions in `nums`: all that start with the first element come first, then the second element, and so on. The same rule holds for the later positions. Do not sort `nums`. For an empty `nums` the result is `[[]]`. Write it yourself without `itertools`.",
      },
      starter: `def permutations(nums):
    return []`,
      solution: `def permutations(nums):
    result = []
    used = [False] * len(nums)
    path = []

    def go():
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            go()
            path.pop()
            used[i] = False

    go()
    return result`,
      explanation: {
        id: "Tiap level mengisi satu posisi. Loop selalu mulai dari 0 dan melewati yang sudah dipakai, sehingga urutannya sesuai posisi asli. Simpan salinan `path`, lalu lepaskan angka dan tandanya.",
        en: "Each level fills one position. The loop always starts at 0 and skips what is in use, so the order follows the original positions. Store a copy of `path`, then remove the number and its mark.",
      },
      task: {
        type: "code",
        tests: [
          { call: "permutations([1, 2])", expected: "[[1, 2], [2, 1]]" },
          { call: "permutations([3, 1, 2])", expected: "[[3, 1, 2], [3, 2, 1], [1, 3, 2], [1, 2, 3], [2, 3, 1], [2, 1, 3]]" },
          { call: "permutations([])", expected: "[[]]", hidden: true },
          { call: "permutations([7])", expected: "[[7]]", hidden: true },
          { call: "permutations([5, -1])", expected: "[[5, -1], [-1, 5]]", hidden: true },
          { call: "permutations([4, 3, 2, 1])", expected: "[[4, 3, 2, 1], [4, 3, 1, 2], [4, 2, 3, 1], [4, 2, 1, 3], [4, 1, 3, 2], [4, 1, 2, 3], [3, 4, 2, 1], [3, 4, 1, 2], [3, 2, 4, 1], [3, 2, 1, 4], [3, 1, 4, 2], [3, 1, 2, 4], [2, 4, 3, 1], [2, 4, 1, 3], [2, 3, 4, 1], [2, 3, 1, 4], [2, 1, 4, 3], [2, 1, 3, 4], [1, 4, 3, 2], [1, 4, 2, 3], [1, 3, 4, 2], [1, 3, 2, 4], [1, 2, 4, 3], [1, 2, 3, 4]]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-combination-permutation-2-seatings",
      prompt: {
        id: "`seatings(names, apart1, apart2)` harus mengembalikan banyaknya cara menjajarkan semua orang di `names` (satu huruf per orang, semuanya berbeda, paling banyak 7) sehingga `apart1` dan `apart2` tidak bersebelahan, dalam urutan mana pun. Kalau salah satunya tidak ada di `names`, semua susunan dihitung. Untuk `names` kosong hasilnya 1.",
        en: "`seatings(names, apart1, apart2)` must return the number of ways to line up everyone in `names` (one letter per person, all different, at most 7) so that `apart1` and `apart2` are not side by side, in either order. If one of them is not in `names`, every arrangement counts. For an empty `names` the result is 1.",
      },
      starter: `def seatings(names, apart1, apart2):
    return 0`,
      solution: `def seatings(names, apart1, apart2):
    used = [False] * len(names)

    def go(length, last):
        if length == len(names):
            return 1
        count = 0
        for i in range(len(names)):
            name = names[i]
            if used[i]:
                continue
            if (last == apart1 and name == apart2) or (last == apart2 and name == apart1):
                continue
            used[i] = True
            count += go(length + 1, name)
            used[i] = False
        return count

    return go(0, "")`,
      explanation: {
        id: "Bangun susunan satu orang per level sambil mengingat orang terakhir. Sebelum memanggil, lewati orang yang sudah dipakai, atau yang membuat dua orang itu bersebelahan. Periksa kedua urutannya.",
        en: "Build the line one person per level while remembering the last one. Before the call, skip a person who is in use, or who would put those two side by side. Check both orders.",
      },
      task: {
        type: "code",
        tests: [
          { call: "seatings(\"abc\", \"a\", \"b\")", expected: "2" },
          { call: "seatings(\"abcd\", \"a\", \"d\")", expected: "12" },
          { call: "seatings(\"ab\", \"a\", \"b\")", expected: "0", hidden: true },
          { call: "seatings(\"abc\", \"a\", \"z\")", expected: "6", hidden: true },
          { call: "seatings(\"a\", \"a\", \"b\")", expected: "1", hidden: true },
          { call: "seatings(\"\", \"a\", \"b\")", expected: "1", hidden: true },
          { call: "seatings(\"abcde\", \"b\", \"d\")", expected: "72", hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "backtracking-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `print()`.",
  en: "Write everything the program prints, one line per `print()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const backtracking2: LevelContent = {
  lesson: {
    level: "backtracking-2",
    sections: [
      {
        title: { id: "Berhenti di jalan buntu lebih awal", en: "Leave dead ends early" },
        body: {
          id: "Bayangkan kamu menyusun jadwal dan dua kelas pertama sudah bentrok. Tidak ada gunanya mengisi sisa minggu. Kamu langsung ganti pilihan itu.\n\nPruning berarti memangkas cabang yang sudah pasti tidak menghasilkan jawaban. Constraint adalah aturan yang harus dipenuhi jawaban. Kalau aturan sudah dilanggar dan tidak bisa diperbaiki, jangan lanjutkan.\n\nMemeriksa sebelum memanggil recursion membuang seluruh subpohon di bawahnya sekaligus, bukan hanya satu hasil.\n\nBedakan dua cara ini. Cara pertama membentuk semua kemungkinan sampai lengkap, lalu menyaring yang valid. Cara kedua menolak pilihan buruk sejak awal. Keduanya bisa memberi jawaban yang sama, tetapi cara kedua tidak membuang waktu pada cabang yang sudah gagal.\n\nTempat memeriksa bisa di dalam loop sebelum memanggil, seperti pada contoh berikut, atau di awal function sebagai base case tambahan. Keduanya sah. Yang pertama menghindari pemanggilan yang sia-sia.",
          en: "Imagine planning a timetable where the first two classes already clash. Filling in the rest of the week is pointless. You change that choice right away.\n\nPruning means cutting a branch that can no longer produce an answer. A constraint is a rule an answer must satisfy. If a rule is already broken and cannot be repaired, do not go on.\n\nChecking before the recursive call removes the whole subtree below it at once, not just one result.\n\nCompare two approaches. The first builds every possibility in full and then filters the valid ones. The second rejects bad choices right away. Both can give the same answer, but the second wastes no time on branches that have already failed.\n\nThe check can sit inside the loop before the call, as in the next example, or at the start of the function as an extra base case. Both are valid. The first avoids useless calls.",
        },
      },
      {
        title: { id: "Contoh: tanpa dua huruf sama berurutan", en: "Example: no equal neighbors" },
        body: {
          id: "Program di bawah membentuk teks tiga huruf dari a dan b, tanpa dua huruf sama bersebelahan. Baris 6 memangkas: jika teks sudah berakhir dengan huruf baru itu, lewati.\n\nJejaknya: mulai a. Huruf a dilewati, jadi lanjut b, lalu di level ketiga hanya a yang lolos, mencetak `aba`. Kembali ke awal, pilih b, dan hasilnya `bab`.\n\nTanpa pruning ada 8 teks. Dengan aturan ini hanya 2 yang dibentuk, dan cabang `aa` tidak pernah dijelajahi.",
          en: "The program below builds three-letter texts from a and b with no two equal letters side by side. Line 6 prunes: if the text already ends with the new letter, skip it.\n\nThe trace: start with a. Another a is skipped, so go on with b, then on the third level only a passes, printing `aba`. Back at the start, choose b, which gives `bab`.\n\nWithout pruning there are 8 texts. With this rule only 2 are built, and the `aa` branch is never explored.",
        },
        code: `def go(text):
    if len(text) == 3:
        print(text)
        return
    for ch in "ab":
        if text.endswith(ch):
            continue
        go(text + ch)

go("")`,
      },
      {
        title: { id: "Pruning harus aman", en: "Pruning must be safe" },
        body: {
          id: "Pangkas hanya jika kamu yakin tidak ada jawaban di bawah cabang itu. Contoh: mencari subset berjumlah 7. Jika semua angka tidak negatif dan total sudah 8, menambah angka tidak akan menurunkannya. Aman.\n\nJika ada angka negatif, total 8 masih bisa turun menjadi 7. Memangkas di sini membuang jawaban.\n\nDi program bawah, angkanya positif. Baris 6 menghentikan cabang yang melewati target, dan baris 7 sampai 8 mencetak `found` saat total tepat 7.",
          en: "Prune only when you are sure there is no answer below that branch. Example: searching for a subset that sums to 7. If no number is negative and the total is already 8, adding numbers will not lower it. That is safe.\n\nWith negative numbers, a total of 8 can still drop to 7. Pruning here throws away answers.\n\nIn the program below the numbers are positive. Line 6 stops branches that pass the target, and lines 7 and 8 print `found` when the total is exactly 7.",
        },
        code: `nums = [5, 3, 2]
def go(i, total):
    if i == len(nums):
        return
    next_total = total + nums[i]
    if next_total <= 7:
        if next_total == 7:
            print("found")
        go(i + 1, next_total)
    go(i + 1, total)

go(0, 0)`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tulis dulu aturannya dengan kalimat biasa. Lalu tanyakan: kapan pelanggaran sudah pasti terlihat? Periksa di titik itu.\n\nPruning mengurangi pekerjaan nyata, tetapi tidak selalu mengubah pertumbuhan kasus terburuk. Jumlah jawaban valid sendiri masih bisa tumbuh eksponensial.\n\nSaat menjejaki, tandai cabang yang dilewati supaya kamu tidak ikut menelusurinya.",
          en: "First write the rules in plain words. Then ask: when is a violation certain to be visible? Check at that point.\n\nPruning cuts real work but does not always change worst-case growth. The number of valid answers itself can still grow exponentially.\n\nWhen you trace, mark the skipped branches so you do not walk into them.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-backtracking-2-prune-output",
      prompt: {
        id: "Tulis semua output program, satu baris per `print()`.",
        en: "Write everything the program prints, one line per `print()`.",
      },
      explanation: {
        id: "Setiap pemanggilan mencetak totalnya. Cabang yang membuat total lebih dari 7 tidak pernah dipanggil. Jadi 3 + 6 dan 4 + 6 tidak muncul, sedangkan 3 + 4 = 7 masih boleh.",
        en: "Every call prints its total. A branch that would push the total above 7 is never called. So 3 + 6 and 4 + 6 never appear, while 3 + 4 = 7 is still allowed.",
      },
      task: {
        type: "output",
        code: `nums = [3, 4, 6]
def go(start, total):
    print(total)
    for i in range(start, len(nums)):
        if total + nums[i] > 7:
            continue
        go(i + 1, total + nums[i])

go(0, 0)`,
      },
    },
    {
      ...base,
      id: "python-backtracking-2-safe-prune",
      prompt: {
        id: "Sebuah backtracking mencari subset dengan jumlah sama dengan `target`. Ia langsung berhenti saat `total > target`. Syarat mana yang membuat pemangkasan ini pasti aman?",
        en: "A backtracking search looks for a subset whose sum equals `target`. It stops as soon as `total > target`. Which condition guarantees that this pruning is safe?",
      },
      choices: [
        {
          prompt: { id: "Syarat", en: "Condition" },
          options: [
            { id: "Semua angka berbeda", en: "All numbers are different" },
            { id: "Jumlah angkanya genap", en: "There is an even count of numbers" },
            { id: "Tidak ada angka negatif", en: "No number is negative" },
            { id: "`target` lebih besar dari setiap angka", en: "`target` is larger than every number" },
          ],
        },
      ],
      explanation: {
        id: "Tanpa angka negatif, total tidak pernah turun saat cabang diperpanjang, jadi yang sudah lewat `target` tidak bisa kembali. Dengan angka negatif, misalnya 5 lalu -2 untuk target 3, pemangkasan membuang jawaban yang benar.",
        en: "Without negative numbers the total never goes down as a branch grows, so once past `target` it cannot come back. With negatives, for example 5 then -2 for target 3, pruning throws away a correct answer.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-backtracking-2-no-adjacent",
      prompt: {
        id: "`no_double_ones(n)` harus mengembalikan semua string biner sepanjang `n` yang tidak mengandung \"11\", dalam urutan menaik (0 dicoba sebelum 1). `n` ≥ 0, dan untuk `n` = 0 hasilnya `[\"\"]`.",
        en: "`no_double_ones(n)` must return every binary string of length `n` that does not contain \"11\", in ascending order (try 0 before 1). `n` ≥ 0, and for `n` = 0 the result is `[\"\"]`.",
      },
      starter: `def no_double_ones(n):
    result = []

    def go(text):
        if len(text) == n:
            result.append(text)
            return
        go(text + "0")
        go(text + "1")

    go("")
    return result`,
      solution: `def no_double_ones(n):
    result = []

    def go(text):
        if len(text) == n:
            result.append(text)
            return
        go(text + "0")
        if not text.endswith("1"):
            go(text + "1")

    go("")
    return result`,
      explanation: {
        id: "Angka 1 hanya boleh ditambahkan jika teks belum berakhir dengan 1. Memeriksa sebelum memanggil membuang seluruh cabang sekaligus. String di sini tidak perlu undo karena setiap pemanggilan mendapat string baru.",
        en: "A 1 may be added only when the text does not already end with 1. Checking before the call drops the whole branch at once. No undo is needed here because every call gets a new string.",
      },
      task: {
        type: "code",
        tests: [
          { call: "no_double_ones(2)", expected: '["00", "01", "10"]' },
          { call: "no_double_ones(3)", expected: '["000", "001", "010", "100", "101"]' },
          { call: "no_double_ones(0)", expected: '[""]', hidden: true },
          { call: "no_double_ones(1)", expected: '["0", "1"]', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-backtracking-2-limit-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Huruf b tidak boleh mengikuti b. Jadi setelah b hanya a yang dicoba, sedangkan setelah a keduanya dicoba. Hasil lengkapnya aa, ab, dan ba, sehingga `found` berakhir 3. `global` membuat function mengubah `found` yang di luar.",
        en: "A b may not follow a b. So after b only a is tried, while after a both are tried. The complete results are aa, ab and ba, so `found` ends at 3. `global` lets the function change the outer `found`.",
      },
      task: {
        type: "trace",
        code: `found = 0
def go(text):
    global found
    if len(text) == 2:
        found += 1
        return
    for ch in "ab":
        if ch == "b" and text.endswith("b"):
            continue
        go(text + ch)

go("")
print(found)`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["text", "found"] },
          { line: 5, visit: 2, variables: ["text", "found"] },
          { line: 5, visit: 3, variables: ["text", "found"] },
        ],
      },
    },
    {
      ...base,
      id: "python-backtracking-2-one-one",
      prompt: {
        id: "Hitung hanya pemanggilan `print()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `print()` calls when `work(n)` is called once. How many are there for n = 9, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Aturan `ones > 1` hanya meloloskan string tanpa angka 1 (satu buah) dan string dengan tepat satu angka 1 (n buah). Jadi ada n + 1 output, padahal tanpa aturan itu ada 2^n. Yang linear adalah jumlah output, bukan seluruh pekerjaan recursion-nya.",
        en: "The rule `ones > 1` only lets through the string with no 1 (one of them) and the strings with exactly one 1 (n of them). So there are n + 1 lines of output, while without the rule there would be 2^n. The output count is linear, not all the work of the recursion.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    def go(text, ones):
        if ones > 1:
            return
        if len(text) == n:
            print(text)
            return
        go(text + "0", ones)
        go(text + "1", ones + 1)

    go("", 0)`,
        call: "work(n)",
        n: 9,
        formula: "n+1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "python-backtracking-2-parentheses",
      prompt: {
        id: "`brackets(n)` harus mengembalikan semua susunan valid dari `n` pasang kurung. Valid berarti setiap \")\" menutup \"(\" sebelumnya. Di setiap posisi, coba \"(\" lebih dulu, lalu \")\". `n` ≥ 0, dan untuk `n` = 0 hasilnya `[\"\"]`.",
        en: "`brackets(n)` must return every valid arrangement of `n` pairs of parentheses. Valid means every \")\" closes an earlier \"(\". At each position try \"(\" first, then \")\". `n` ≥ 0, and for `n` = 0 the result is `[\"\"]`.",
      },
      starter: `def brackets(n):
    return []`,
      solution: `def brackets(n):
    result = []

    def go(text, opened, closed):
        if len(text) == 2 * n:
            result.append(text)
            return
        if opened < n:
            go(text + "(", opened + 1, closed)
        if closed < opened:
            go(text + ")", opened, closed + 1)

    go("", 0, 0)
    return result`,
      explanation: {
        id: "Dua aturan memangkas cabang: \"(\" hanya boleh selama belum `n` buah, dan \")\" hanya boleh jika ada \"(\" yang belum ditutup. Dengan begitu setiap string yang selesai pasti valid. Menyaring semua string setelah jadi jauh lebih boros.",
        en: "Two rules prune branches: \"(\" is allowed only while there are fewer than `n`, and \")\" only when an \"(\" is still open. So every finished string is valid. Building every string and filtering afterwards wastes much more work.",
      },
      task: {
        type: "code",
        tests: [
          { call: "brackets(2)", expected: '["(())", "()()"]' },
          { call: "brackets(3)", expected: '["((()))", "(()())", "(())()", "()(())", "()()()"]' },
          { call: "brackets(0)", expected: '[""]', hidden: true },
          { call: "brackets(1)", expected: '["()"]', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-backtracking-2-check-at-start",
      prompt: predict,
      ...varying(
        [4, 5, 0],
        (int) => [int(2, 8), int(2, 8), int(0, 1)],
        ([a, b, d]) => {
          const cap = Math.max(a, b) + d;
          return {
            explanation: {
              id: `Pemeriksaan ada di awal function, jadi pemanggilan dengan total ${a + b} tetap terjadi. Ia mencetak ${a + b} dulu, baru berhenti karena lebih dari ${cap}. Jadi angka 1 tidak pernah ditambahkan ke total itu. Kalau pemeriksaan dilakukan sebelum memanggil, ${a + b} tidak akan muncul sama sekali.`,
              en: `The check sits at the start of the function, so the call with total ${a + b} still happens. It prints ${a + b} first and only then stops, because it is above ${cap}. So the 1 is never added to that total. With a check before the call, ${a + b} would not appear at all.`,
            },
            task: {
              type: "output",
              code: `weights = [${a}, ${b}, 1]
def pack(i, total):
    print(total)
    if total > ${cap} or i == len(weights):
        return
    pack(i + 1, total + weights[i])
    pack(i + 1, total)

pack(0, 0)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-backtracking-2-sorted-break",
      prompt: predict,
      ...varying(
        [3, 1, 3],
        (int) => [int(2, 6), int(1, 3), int(1, 4)],
        ([a, gap, extra]) => {
          const b = a + gap;
          const c = a + b + extra;
          return {
            explanation: {
              id: `Setiap angka dicetak sebelum diperiksa. List sudah terurut, jadi saat ${c} terlalu besar, \`break\` menghentikan seluruh loop itu. Angka ${c + 1} tidak pernah dicetak. \`continue\` akan tetap mencobanya walau percuma.`,
              en: `Each number is printed before it is checked. The list is sorted, so once ${c} is too big, \`break\` ends that whole loop. ${c + 1} is never printed. \`continue\` would still try it for nothing.`,
            },
            task: {
              type: "output",
              code: `prices = [${a}, ${b}, ${c}, ${c + 1}]
def shop(start, spent):
    for i in range(start, len(prices)):
        print(prices[i])
        if spent + prices[i] > ${a + b}:
            break
        shop(i + 1, spent + prices[i])

shop(0, 0)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-backtracking-2-first-answer",
      prompt: predict,
      ...varying(
        4,
        (int) => int(2, 30),
        (a) => ({
          explanation: {
            id: `Begitu total ${2 * a + 2} ditemukan, \`True\` diteruskan ke atas. \`or\` tidak menjalankan sisi kanannya kalau sisi kiri sudah \`True\`, jadi cabang lain tidak dijelajahi. Termasuk cabang yang melewati ${a} di pemanggilan pertama.`,
            en: `As soon as the total ${2 * a + 2} is found, \`True\` is passed upwards. \`or\` does not run its right side when the left side is already \`True\`, so no other branch is explored. That includes the branch that skips ${a} in the first call.`,
          },
          task: {
            type: "output",
            code: `nums = [${a}, ${a + 1}, ${a + 2}]
def search(i, total):
    print(total)
    if total == ${2 * a + 2}:
        return True
    if i == len(nums) or total > ${2 * a + 2}:
        return False
    return search(i + 1, total + nums[i]) or search(i + 1, total)

print(search(0, 0))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-backtracking-2-gap-trace",
      prompt: {
        id: "Aturannya: dua angka bersebelahan harus berselisih minimal 2. `abs` memberi selisih tanpa tanda minus. " + fill.id,
        en: "The rule: two neighbors must differ by at least 2. `abs` gives the difference without a minus sign. " + fill.en,
      },
      ...varying(
        5,
        (int) => int(2, 30),
        (x) => ({
          explanation: {
            id: `\`skipped\` bertambah setiap kali sebuah pilihan ditolak. Setelah ${x}, angka ${x} dan ${x + 1} ditolak. Setelah ${x + 1}, ketiga angka ditolak, jadi cabang itu buntu. Setelah ${x + 2}, hanya ${x} yang lolos.`,
            en: `\`skipped\` goes up every time a choice is rejected. After ${x}, both ${x} and ${x + 1} are rejected. After ${x + 1}, all three numbers are rejected, so that branch is a dead end. After ${x + 2}, only ${x} passes.`,
          },
          task: {
            type: "trace",
            code: `digits = [${x}, ${x + 1}, ${x + 2}]
skipped = 0
def go(last, size):
    global skipped
    if size == 2:
        return
    for d in digits:
        if size > 0 and abs(d - last) < 2:
            skipped += 1
            continue
        go(d, size + 1)

go(0, 0)`,
            checkpoints: [
              { line: 9, visit: 2, variables: ["d", "last", "skipped"] },
              { line: 9, visit: 4, variables: ["d", "last", "skipped"] },
              { line: 9, visit: 6, variables: ["d", "last", "skipped"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-backtracking-2-cannot-reach",
      prompt: {
        id: "Program mencari subset dengan total minimal `target`. `rest` adalah jumlah angka yang belum diputuskan. " + fill.id,
        en: "The program looks for subsets with a total of at least `target`. `rest` is the sum of the numbers not decided yet. " + fill.en,
      },
      ...varying(
        [7, 6, 3],
        (int) => [int(5, 9), int(5, 9), int(1, 4)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`total + rest\` adalah total terbesar yang masih bisa dicapai. Melewati ${b} membuat batas itu ${a + c}, kurang dari ${a + b}, jadi cabang dipangkas. Melewati ${a} membuat batasnya ${b + c}, juga terlalu kecil. Di sini yang dipangkas adalah total yang tidak mungkin cukup, bukan yang kebesaran.`,
            en: `\`total + rest\` is the largest total still possible. Skipping ${b} makes that limit ${a + c}, below ${a + b}, so the branch is cut. Skipping ${a} makes it ${b + c}, also too small. Here the cut is for totals that can never be enough, not for totals that are too big.`,
          },
          task: {
            type: "trace",
            code: `nums = [${a}, ${b}, ${c}]
target = ${a + b}
cut = 0
def go(i, total, rest):
    global cut
    if total + rest < target:
        cut += 1
        return
    if i == len(nums):
        return
    go(i + 1, total + nums[i], rest - nums[i])
    go(i + 1, total, rest - nums[i])

go(0, 0, ${a + b + c})`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["i", "total", "rest"] },
              { line: 7, visit: 2, variables: ["i", "total", "rest"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-backtracking-2-call-count",
      prompt: {
        id: "Hitung berapa kali `go` dipanggil, termasuk pemanggilan pertama.",
        en: "Count how many times `go` is called, including the first call.",
      },
      code: `def go(text):
    if len(text) == 4:
        return
    go(text + "0")
    if not text.endswith("1"):
        go(text + "1")

go("")`,
      choices: [
        {
          prompt: {
            id: "Kalau syarat `if not text.endswith(\"1\")` dihapus, sehingga `go(text + \"1\")` selalu jalan",
            en: "If the condition `if not text.endswith(\"1\")` is removed, so `go(text + \"1\")` always runs",
          },
          options: [
            { id: "16", en: "16" },
            { id: "30", en: "30" },
            { id: "31", en: "31" },
          ],
        },
        {
          prompt: { id: "Program seperti yang tertulis", en: "The program as written" },
          options: [
            { id: "19", en: "19" },
            { id: "8", en: "8" },
            { id: "24", en: "24" },
          ],
        },
      ],
      explanation: {
        id: "Tanpa syarat, tiap pemanggilan sampai panjang 4 bercabang dua: 1 + 2 + 4 + 8 + 16 = 31 pemanggilan. Dengan pruning, jumlah teks per panjang adalah 1, 2, 3, 5, dan 8, totalnya 19. Yang hilang bukan hanya teks akhir, tetapi juga pemanggilan di atasnya.",
        en: "Without the condition every call below length 4 splits in two: 1 + 2 + 4 + 8 + 16 = 31 calls. With pruning the number of texts per length is 1, 2, 3, 5 and 8, which makes 19. Not only final texts disappear, but the calls above them too.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "python-backtracking-2-early-rule",
      prompt: {
        id: "Sebuah backtracking menyusun string dari 0 dan 1, satu karakter per pemanggilan, sampai panjang 5. Untuk aturan mana string yang belum lengkap aman dibuang begitu ia melanggar?",
        en: "A backtracking search builds strings from 0 and 1, one character per call, up to length 5. For which rule is it safe to drop an unfinished string as soon as it breaks the rule?",
      },
      choices: [
        {
          prompt: { id: "Aturan", en: "Rule" },
          options: [
            { id: "Ada tepat dua angka 1", en: "There are exactly two 1s" },
            { id: "Karakter pertama dan terakhir sama", en: "The first and last characters are equal" },
            { id: "Ada paling banyak dua angka 1", en: "There are at most two 1s" },
            { id: "Jumlah angka 0 ganjil", en: "The number of 0s is odd" },
          ],
        },
      ],
      explanation: {
        id: "Kalau angka 1 sudah tiga, menambah karakter tidak akan menguranginya. Aturan lain masih bisa terpenuhi nanti. Misalnya string tanpa angka 1 belum punya \"tepat dua\", tetapi bisa mendapatkannya.",
        en: "Once there are three 1s, adding characters never lowers the count. The other rules can still be met later. For example a string with no 1 does not have \"exactly two\" yet, but it can get there.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-backtracking-2-break-bug",
      prompt: {
        id: "`count_sums(nums, target)` harus mengembalikan banyaknya subset (dipilih per posisi) yang jumlahnya tepat `target`. Semua angka positif, urutannya acak, dan `nums` boleh kosong. `target` ≥ 0, dan untuk `target` = 0 hasilnya 1 (subset kosong). Cari dan perbaiki bug pada pemangkasannya.",
        en: "`count_sums(nums, target)` must return how many subsets (picked by position) add up to exactly `target`. All numbers are positive, in no particular order, and `nums` may be empty. `target` ≥ 0, and for `target` = 0 the result is 1 (the empty subset). Find and fix the bug in the pruning.",
      },
      starter: `def count_sums(nums, target):
    count = 0

    def go(start, total):
        nonlocal count
        if total == target:
            count += 1
            return
        for i in range(start, len(nums)):
            if total + nums[i] > target:
                break
            go(i + 1, total + nums[i])

    go(0, 0)
    return count`,
      solution: `def count_sums(nums, target):
    count = 0

    def go(start, total):
        nonlocal count
        if total == target:
            count += 1
            return
        for i in range(start, len(nums)):
            if total + nums[i] > target:
                continue
            go(i + 1, total + nums[i])

    go(0, 0)
    return count`,
      explanation: {
        id: "`break` hanya aman kalau angkanya terurut naik: baru saat itu semua angka berikutnya pasti juga terlalu besar. Di list acak, angka kecil bisa ada di belakang angka besar. Pakai `continue`, atau urutkan dulu.",
        en: "`break` is safe only when the numbers are sorted ascending: only then are all later numbers too big as well. In an unsorted list a small number can sit behind a big one. Use `continue`, or sort first.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_sums([5, 1, 2], 3)", expected: "1" },
          { call: "count_sums([1, 2, 3], 3)", expected: "2" },
          { call: "count_sums([4, 2, 3, 1], 5)", expected: "2", hidden: true },
          { call: "count_sums([], 0)", expected: "1", hidden: true },
          { call: "count_sums([7, 8], 6)", expected: "0", hidden: true },
          { call: "count_sums([2, 2, 2], 4)", expected: "3", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-backtracking-2-queens",
      prompt: {
        id: "`count_queens(n)` harus mengembalikan banyaknya cara menaruh `n` ratu di papan `n` × `n` sehingga tidak ada dua ratu di baris, kolom, atau diagonal yang sama. `n` dari 1 sampai 6. Kalau tidak ada cara, hasilnya 0.",
        en: "`count_queens(n)` must return the number of ways to place `n` queens on an `n` × `n` board so that no two share a row, column or diagonal. `n` is from 1 to 6. If there is no way, the result is 0.",
      },
      starter: `def count_queens(n):
    return 0`,
      solution: `def count_queens(n):
    cols = []
    count = 0

    def safe(col):
        row = len(cols)
        for r in range(row):
            if cols[r] == col or abs(cols[r] - col) == row - r:
                return False
        return True

    def go():
        nonlocal count
        if len(cols) == n:
            count += 1
            return
        for col in range(n):
            if not safe(col):
                continue
            cols.append(col)
            go()
            cols.pop()

    go()
    return count`,
      explanation: {
        id: "Isi satu baris per level, jadi aturan baris otomatis terpenuhi. Sebelum memanggil, periksa kolom dan diagonal terhadap ratu yang sudah ada. Dua ratu satu diagonal kalau selisih kolomnya sama dengan selisih barisnya.",
        en: "Fill one row per level, so the row rule holds by itself. Before the call, check the column and diagonals against the queens already placed. Two queens share a diagonal when their column difference equals their row difference.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_queens(4)", expected: "2" },
          { call: "count_queens(1)", expected: "1" },
          { call: "count_queens(2)", expected: "0", hidden: true },
          { call: "count_queens(5)", expected: "10", hidden: true },
          { call: "count_queens(6)", expected: "4", hidden: true },
        ],
      },
    },
  ],
};

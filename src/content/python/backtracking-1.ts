import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "backtracking-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `print()`.",
  en: "Write everything the program prints, one line per `print()`.",
};

export const backtracking1: LevelContent = {
  lesson: {
    level: "backtracking-1",
    sections: [
      {
        title: { id: "Menyusuri labirin", en: "Walking a maze" },
        body: {
          id: "Di labirin, kamu memilih satu lorong dan mengikutinya. Saat mentok, kamu mundur ke persimpangan terakhir lalu mencoba lorong lain. Itulah backtracking.\n\nSetiap langkah punya tiga bagian. Choose: ambil satu pilihan. Explore: lanjutkan secara rekursif. Undo: batalkan pilihan itu.\n\nKeadaan yang sedang dibangun biasanya disimpan dalam list `path`. `append` untuk memilih, `pop` untuk membatalkan. Saat `path` sudah lengkap, itulah base case.\n\nMengapa harus undo? Semua cabang berbagi list yang sama. Tanpa undo, sisa pilihan dari cabang sebelumnya ikut terbawa ke cabang berikutnya. Dengan undo, setiap pilihan di satu level mulai dari keadaan yang persis sama, seperti saat kamu kembali ke persimpangan sebelum belok ke lorong lain.\n\nBentuk seluruh pencarian ini mirip pohon. Akarnya adalah keadaan kosong, setiap cabang adalah satu pilihan, dan setiap daun adalah hasil yang sudah lengkap.",
          en: "In a maze you pick one corridor and follow it. At a dead end you walk back to the last junction and try another corridor. That is backtracking.\n\nEach step has three parts. Choose: take one option. Explore: continue recursively. Undo: take that option back.\n\nThe thing being built is usually kept in a list called `path`. Use `append` to choose and `pop` to undo. When `path` is complete, you are at the base case.\n\nWhy undo? All branches share the same list. Without the undo, leftovers from an earlier branch travel into the next one. With it, every option on one level starts from exactly the same state, like standing at the junction again before you turn into another corridor.\n\nThe whole search is shaped like a tree. The root is the empty state, each branch is one choice and each leaf is a finished result.",
        },
      },
      {
        title: { id: "Jejak satu program", en: "Tracing one program" },
        body: {
          id: "Program di bawah membentuk semua teks dua huruf dari a dan b. Baris 4 adalah base case. Baris 8 memilih, baris 9 menjelajah, baris 10 membatalkan.\n\nJejaknya: pilih a, pilih a, cetak `aa`, batalkan a. Masih di level kedua, pilih b, cetak `ab`, batalkan b. Level kedua habis, jadi batalkan a di level pertama. Lalu pilih b dan ulangi, mencetak `ba` dan `bb`.\n\nPerhatikan bahwa recursion menyelesaikan satu cabang sampai habis sebelum pindah. Setiap `append` punya pasangan `pop` di level yang sama.",
          en: "The program below builds every two-letter text from a and b. Line 4 is the base case. Line 8 chooses, line 9 explores and line 10 undoes.\n\nThe trace: choose a, choose a, print `aa`, undo a. Still on the second level, choose b, print `ab`, undo b. The second level is done, so undo the a on the first level. Then choose b and repeat, printing `ba` and `bb`.\n\nNotice that the recursion finishes a whole branch before it moves on. Every `append` has a matching `pop` on the same level.",
        },
        code: `path = []

def go():
    if len(path) == 2:
        print("".join(path))
        return
    for ch in ["a", "b"]:
        path.append(ch)
        go()
        path.pop()

go()`,
      },
      {
        title: { id: "Simpan salinan", en: "Store a copy" },
        body: {
          id: "`path` hanya satu list yang dipakai terus. Kalau kamu menulis `result.append(path)`, yang tersimpan adalah referensinya. Setelah semua `pop`, setiap isi `result` menunjuk list kosong yang sama.\n\nSimpan potretnya dengan `path[:]`. String hasil `join` juga aman karena merupakan nilai baru.\n\nDi program bawah, baris terakhir mencetak `[[], [1]]`: isi pertama ikut menjadi kosong, sedangkan salinannya tetap.",
          en: "`path` is a single list that is reused. If you write `result.append(path)`, only its reference is stored. After all the pops, every such entry of `result` points to the same empty list.\n\nStore a snapshot with `path[:]`. A string from `join` is safe too because it is a new value.\n\nIn the program below, the last line prints `[[], [1]]`: the first entry became empty along with `path`, while the copy stayed.",
        },
        code: `result = []
path = []
path.append(1)
result.append(path)
result.append(path[:])
path.pop()
print(result)`,
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Tentukan kapan `path` dianggap lengkap. Tentukan pilihan apa saja yang ada di tiap level.\n\nPastikan setiap perubahan dibatalkan setelah pemanggilan rekursif, termasuk tanda seperti `set` huruf yang sudah dipakai.\n\nJika hasilnya aneh, cek dua hal dulu: ada `pop` yang hilang, atau kamu menyimpan `path` tanpa menyalinnya. Jumlah hasil bisa tumbuh sangat cepat, jadi coba dengan input kecil.",
          en: "Decide when `path` counts as complete. Decide which options each level has.\n\nMake sure every change is undone after the recursive call, including markers such as a `set` of used letters.\n\nIf the result looks odd, check two things first: a missing `pop`, or storing `path` without copying it. The number of results can grow very fast, so try small inputs.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-backtracking-1-push-pop",
      prompt: predict,
      explanation: {
        id: "`append` menambah di ujung dan `pop` mengambil dari ujung. Setelah m dibatalkan dengan `pop`, `path` kembali berisi k saja sebelum n ditambahkan. Dua `pop` terakhir mengosongkan `path`, jadi `len` bernilai 0.",
        en: "`append` adds at the end and `pop` removes from the end. After m is undone with `pop`, `path` holds only k again before n is added. The last two pops empty `path`, so `len` is 0.",
      },
      task: {
        type: "output",
        code: `path = []
path.append("k")
path.append("m")
print("".join(path))
path.pop()
path.append("n")
print("".join(path))
path.pop()
path.pop()
print(len(path))`,
      },
    },
    {
      ...base,
      id: "python-backtracking-1-binary-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [0, 1].",
        en: "Fill in the variables right after the given line has run. Write lists like [0, 1].",
      },
      explanation: {
        id: "Recursion masuk sedalam mungkin sebelum mencoba pilihan berikutnya. Setiap `append` diikuti `pop` di level yang sama, sehingga `path` kembali ke keadaan sebelum pilihan itu. Urutan isi `path` setelah `append`: [0], [0, 0], [0, 1], [1], dan seterusnya.",
        en: "The recursion goes as deep as it can before it tries the next option. Every `append` is followed by a `pop` at the same level, so `path` returns to its state before that choice. After each `append`, `path` goes [0], [0, 0], [0, 1], [1] and so on.",
      },
      task: {
        type: "trace",
        code: `path = []

def go():
    if len(path) == 2:
        return
    for d in range(2):
        path.append(d)
        go()
        path.pop()

go()`,
        checkpoints: [
          { line: 7, visit: 2, variables: ["path", "d"] },
          { line: 7, visit: 3, variables: ["path", "d"] },
          { line: 7, visit: 4, variables: ["path", "d"] },
        ],
      },
    },
    {
      ...base,
      id: "python-backtracking-1-no-undo",
      prompt: {
        id: "Baris `pop` sengaja dihapus. Apa output program ini?",
        en: "The `pop` line was removed on purpose. What does this program print?",
      },
      code: `path = []

def go(depth):
    if depth == 1:
        print("".join(path))
        return
    for ch in ["m", "n"]:
        path.append(ch)
        go(depth + 1)

go(0)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "m lalu n", en: "m then n" },
            { id: "m lalu mn", en: "m then mn" },
            { id: "mn lalu mn", en: "mn then mn" },
            { id: "m lalu m", en: "m then m" },
          ],
        },
      ],
      explanation: {
        id: "Tanpa `pop`, m tetap ada di `path` saat n dicoba. Jadi yang dicetak adalah m lalu mn. Langkah undo membuat setiap pilihan mulai dari keadaan yang sama.",
        en: "Without `pop`, m is still in `path` when n is tried. So it prints m and then mn. The undo step makes every option start from the same state.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-backtracking-1-leaf-order",
      prompt: predict,
      explanation: {
        id: "Level pertama memilih huruf pertama, level kedua memilih huruf kedua. Semua pilihan kedua habis dulu sebelum huruf pertama diganti. Huruf yang sama tidak diambil dua kali karena dilewati dengan `continue`. Di akhir `path` kosong lagi, jadi outputnya 0.",
        en: "The first level picks the first letter and the second level picks the second. All second choices are used up before the first letter changes. A letter is never taken twice because `continue` skips it. At the end `path` is empty again, so the last output is 0.",
      },
      task: {
        type: "output",
        code: `path = []

def go():
    if len(path) == 2:
        print("".join(path))
        return
    for ch in ["r", "s", "t"]:
        if ch in path:
            continue
        path.append(ch)
        go()
        path.pop()

go()
print(len(path))`,
      },
    },
    {
      ...base,
      id: "python-backtracking-1-shared-array",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `result = []
path = []

def go():
    if len(path) == 1:
        result.append(path)
        return
    for d in [3, 4]:
        path.append(d)
        go()
        path.pop()

go()
print(result)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "`[[3], [4]]`", en: "`[[3], [4]]`" },
            { id: "`[[4], [4]]`", en: "`[[4], [4]]`" },
            { id: "`[[], []]`", en: "`[[], []]`" },
            { id: "`[]`", en: "`[]`" },
          ],
        },
      ],
      explanation: {
        id: "`result.append(path)` menyimpan referensi ke list yang sama, bukan salinannya. List itu kosong lagi setelah semua `pop`, jadi kedua isi `result` terlihat kosong. Simpan salinan dengan `path[:]`.",
        en: "`result.append(path)` stores a reference to the same list, not a copy. That list is empty again after all the pops, so both entries of `result` look empty. Store a copy with `path[:]`.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-backtracking-1-words",
      prompt: {
        id: "`words(letters, k)` harus mengembalikan semua string sepanjang `k` yang dibentuk dari karakter di `letters`. Karakter boleh dipakai berulang. Urutkan mengikuti urutan karakter di `letters`, dengan posisi paling kiri berubah paling lambat. Semua karakter di `letters` berbeda, `letters` boleh kosong, dan `k` ≥ 0. Untuk `k` = 0 hasilnya `[\"\"]`.",
        en: "`words(letters, k)` must return every string of length `k` made from the characters of `letters`. A character may be used more than once. Order them by the order of the characters in `letters`, with the leftmost position changing slowest. All characters in `letters` are different, `letters` may be empty, and `k` ≥ 0. For `k` = 0 the result is `[\"\"]`.",
      },
      starter: `def words(letters, k):
    return []`,
      solution: `def words(letters, k):
    result = []
    path = []

    def go():
        if len(path) == k:
            result.append("".join(path))
            return
        for ch in letters:
            path.append(ch)
            go()
            path.pop()

    go()
    return result`,
      explanation: {
        id: "Pilih satu karakter, lanjutkan secara rekursif, lalu batalkan. Base case tercapai saat `path` sepanjang `k`. Jika `letters` kosong dan `k` > 0, loop tidak berjalan sehingga hasilnya kosong.",
        en: "Choose a character, recurse, then undo. The base case is reached when `path` has length `k`. If `letters` is empty and `k` > 0, the loop never runs, so the result is empty.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'words("ab", 2)', expected: '["aa", "ab", "ba", "bb"]' },
          { call: 'words("xyz", 1)', expected: '["x", "y", "z"]' },
          { call: 'words("ab", 0)', expected: '[""]', hidden: true },
          { call: 'words("", 2)', expected: "[]", hidden: true },
          { call: 'words("q", 3)', expected: '["qqq"]', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-backtracking-1-every-node",
      prompt: predict,
      ...varying(
        [2, 1],
        (int) => [int(1, 9), int(1, 8)],
        ([a, shift]) => {
          const b = ((a - 1 + shift) % 9) + 1;
          return {
            explanation: {
              id: `\`print\` ada di awal \`go\`, sebelum base case. Jadi setiap keadaan dicetak, bukan hanya yang lengkap: <> dulu, lalu <${a}> beserta dua anaknya, lalu <${b}> beserta dua anaknya. Totalnya 1 + 2 + 4 = 7 baris.`,
              en: `\`print\` is at the start of \`go\`, before the base case. So every state is printed, not only the complete ones: <> first, then <${a}> with its two children, then <${b}> with its two children. That is 1 + 2 + 4 = 7 lines.`,
            },
            task: {
              type: "output",
              code: `path = []

def go():
    print("<" + "".join(path) + ">")
    if len(path) == 2:
        return
    for ch in ["${a}", "${b}"]:
        path.append(ch)
        go()
        path.pop()

go()`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-backtracking-1-options-per-level",
      prompt: predict,
      ...varying(
        [2, 5, 8, 3, 4],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(1, 3), int(4, 6)],
        ([a, b, c, d, e]) => ({
          explanation: {
            id: `Setiap level punya pilihannya sendiri, sesuai \`len(path)\`. Level terakhir (${d} atau ${e}) berganti paling cepat. Level tengah hanya punya ${c}, jadi selalu sama. Level pertama baru berganti ke ${b} setelah semua hasil dengan ${a} selesai. Totalnya 2 × 1 × 2 = 4.`,
            en: `Every level has its own options, picked by \`len(path)\`. The last level (${d} or ${e}) changes fastest. The middle level only has ${c}, so it is always the same. The first level moves to ${b} only after all results with ${a} are done. That is 2 × 1 × 2 = 4.`,
          },
          task: {
            type: "output",
            code: `options = [["${a}", "${b}"], ["${c}"], ["${d}", "${e}"]]
path = []

def go():
    if len(path) == len(options):
        print("".join(path))
        return
    for ch in options[len(path)]:
        path.append(ch)
        go()
        path.pop()

go()`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-backtracking-1-undo-total",
      prompt: predict,
      ...varying(
        [15, 3, 8],
        (int) => [int(10, 30), int(1, 4), int(5, 9)],
        ([start, a, b]) => ({
          explanation: {
            id: `Di sini yang dibangun adalah angka, jadi undo-nya adalah \`total -= x\`. Setiap daun mulai dari ${start} ditambah dua pilihan: ${start + 2 * a}, ${start + a + b}, ${start + b + a}, ${start + 2 * b}. Karena setiap tambah dibatalkan, baris terakhir output kembali ${start}.`,
            en: `Here the thing being built is a number, so the undo is \`total -= x\`. Every leaf is ${start} plus two choices: ${start + 2 * a}, ${start + a + b}, ${start + b + a}, ${start + 2 * b}. Since every addition is undone, the last output line is ${start} again.`,
          },
          task: {
            type: "output",
            code: `total = ${start}

def go(depth):
    global total
    if depth == 2:
        print(total)
        return
    for x in [${a}, ${b}]:
        total += x
        go(depth + 1)
        total -= x

go(0)
print(total)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-backtracking-1-trace-used",
      prompt: {
        id: "`used[i]` bernilai 1 kalau `items[i]` sedang ada di `path`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 0].",
        en: "`used[i]` is 1 while `items[i]` is in `path`. Fill in the variables right after the given line has run. Write lists like [1, 0].",
      },
      ...varying(
        [3, 4, 9],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Setelah [${x}, ${y}, ${z}], dua level dibatalkan: ${z} lalu ${y}. Tanda \`used\` ikut kembali ke 0, sehingga ${z} bisa dipilih di posisi kedua dengan \`used\` = [1, 0, 1], lalu ${y} dipilih lagi di posisi ketiga.`,
            en: `After [${x}, ${y}, ${z}], two levels are undone: ${z} and then ${y}. The \`used\` marks go back to 0 too, so ${z} can take the second place with \`used\` = [1, 0, 1], and then ${y} is picked again for the third place.`,
          },
          task: {
            type: "trace",
            code: `items = [${x}, ${y}, ${z}]
used = [0, 0, 0]
path = []

def go():
    if len(path) == 3:
        return
    for i in range(3):
        if used[i] == 1:
            continue
        used[i] = 1
        path.append(items[i])
        go()
        path.pop()
        used[i] = 0

go()`,
            checkpoints: [
              { line: 12, visit: 3, variables: ["path", "used"] },
              { line: 12, visit: 4, variables: ["path", "used"] },
              { line: 12, visit: 5, variables: ["path", "used"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-backtracking-1-trace-after-undo",
      prompt: {
        id: "Program ini menjelajahi semua jalan di kisi: 1 berarti ke kanan, 0 berarti ke bawah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya. Tulis list seperti [1, 0].",
        en: "This program explores all routes in a grid: 1 means right, 0 means down. Fill in the variables right after the given line has run, for the call that runs it. Write lists like [1, 0].",
      },
      explanation: {
        id: "Baris 9 adalah undo untuk langkah ke kanan. Saat pertama berjalan, `path` tinggal [1] di pemanggilan `right` = 1. Kedua, `path` kembali ke [1, 0]. Ketiga, seluruh cabang kanan dari titik awal selesai, jadi `path` kosong. `right` dan `down` tidak pernah diubah, tiap pemanggilan punya nilainya sendiri.",
        en: "Line 9 is the undo for a step to the right. The first time, `path` is back to [1] in the call with `right` = 1. The second time it is back to [1, 0]. The third time the whole right branch from the start is done, so `path` is empty. `right` and `down` are never changed, each call has its own.",
      },
      task: {
        type: "trace",
        code: `path = []

def walk(right, down):
    if right == 0 and down == 0:
        return
    if right > 0:
        path.append(1)
        walk(right - 1, down)
        path.pop()
    if down > 0:
        path.append(0)
        walk(right, down - 1)
        path.pop()

walk(2, 1)`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["path", "right", "down"] },
          { line: 9, visit: 2, variables: ["path", "right", "down"] },
          { line: 9, visit: 3, variables: ["path", "right", "down"] },
        ],
      },
    },
    {
      ...base,
      id: "python-backtracking-1-count-work",
      prompt: { id: "Jawab dua pertanyaan tentang program ini.", en: "Answer two questions about this program." },
      code: `path = []

def go():
    if len(path) == 3:
        print("".join(path))
        return
    for ch in ["a", "b", "c"]:
        path.append(ch)
        go()
        path.pop()

go()`,
      choices: [
        {
          prompt: { id: "Berapa baris yang dicetak?", en: "How many lines are printed?" },
          options: [
            { id: "9", en: "9" },
            { id: "27", en: "27" },
            { id: "39", en: "39" },
            { id: "81", en: "81" },
          ],
        },
        {
          prompt: { id: "Berapa kali `path.append` dijalankan seluruhnya?", en: "How many times does `path.append` run in total?" },
          options: [
            { id: "81", en: "81" },
            { id: "27", en: "27" },
            { id: "9", en: "9" },
            { id: "39", en: "39" },
          ],
        },
      ],
      explanation: {
        id: "Setiap level punya 3 pilihan, jadi ada 3 × 3 × 3 = 27 hasil lengkap. `append` terjadi di setiap cabang, bukan hanya di ujung: 3 di level pertama, 9 di level kedua, dan 27 di level ketiga, jumlahnya 39.",
        en: "Every level has 3 options, so there are 3 × 3 × 3 = 27 complete results. An `append` happens on every branch, not only at the ends: 3 on the first level, 9 on the second and 27 on the third, 39 in total.",
      },
      task: { type: "choice", answers: [1, 3] },
    },
    {
      ...base,
      id: "python-backtracking-1-undo-after-loop",
      prompt: {
        id: "Baris `pop` dipindah ke bawah loop. Apa output program ini?",
        en: "The `pop` line was moved below the loop. What does this program print?",
      },
      code: `path = []

def go(depth):
    if depth == 2:
        print("".join(path))
        return
    for ch in ["x", "y"]:
        path.append(ch)
        go(depth + 1)
    path.pop()

go(0)`,
      choices: [
        {
          prompt: { id: "Output, baris demi baris", en: "Output, line by line" },
          options: [
            { id: "xx, xy, yx, yy", en: "xx, xy, yx, yy" },
            { id: "xx, xxy, yx, yxy", en: "xx, xxy, yx, yxy" },
            { id: "xx, xxy, xxyx, xxyxy", en: "xx, xxy, xxyx, xxyxy" },
            { id: "xx, xy, xyx, xyy", en: "xx, xy, xyx, xyy" },
          ],
        },
      ],
      explanation: {
        id: "Loop menambah dua huruf tetapi hanya satu yang dibuang setelahnya. Sisanya menumpuk di `path`: xx, lalu xxy. Setelah satu `pop` tersisa xx, lalu cabang y menambah di atasnya menjadi xxyx dan xxyxy. Setiap `append` butuh `pop` sendiri di dalam loop.",
        en: "The loop adds two letters but only one is removed afterwards. The rest piles up in `path`: xx, then xxy. After the single `pop` xx is left, and the y branch builds on top of it: xxyx and xxyxy. Every `append` needs its own `pop` inside the loop.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-backtracking-1-fix-arrange",
      prompt: {
        id: "`arrange(letters, k)` harus mengembalikan semua string sepanjang `k` dari huruf di `letters`, tiap huruf paling banyak sekali per string, diurutkan mengikuti urutan huruf di `letters`. Kode ini salah. Perbaiki. Huruf di `letters` berbeda, paling banyak 6, dan `k` ≥ 0. Untuk `k` = 0 hasilnya `[\"\"]`, dan kalau `k` lebih dari banyaknya huruf hasilnya `[]`.",
        en: "`arrange(letters, k)` must return every string of length `k` made from the letters in `letters`, using each letter at most once per string, ordered by the order of the letters. This code is wrong. Fix it. The letters are all different, there are at most 6, and `k` ≥ 0. For `k` = 0 the result is `[\"\"]`, and when `k` is more than the number of letters it is `[]`.",
      },
      starter: `def arrange(letters, k):
    result = []
    path = []
    used = set()

    def go():
        if len(path) == k:
            result.append("".join(path))
            return
        for ch in letters:
            if ch in used:
                continue
            used.add(ch)
            path.append(ch)
            go()
            path.pop()

    go()
    return result`,
      solution: `def arrange(letters, k):
    result = []
    path = []
    used = set()

    def go():
        if len(path) == k:
            result.append("".join(path))
            return
        for ch in letters:
            if ch in used:
                continue
            used.add(ch)
            path.append(ch)
            go()
            path.pop()
            used.remove(ch)

    go()
    return result`,
      explanation: {
        id: "Ada dua perubahan saat memilih, jadi harus ada dua pembatalan. `path.pop()` sudah ada, tetapi huruf tetap ditandai di `used`, sehingga cabang berikutnya tidak bisa memakainya. Tambahkan `used.remove(ch)`.",
        en: "Choosing makes two changes, so there must be two undos. `path.pop()` is there, but the letter stays marked in `used`, so later branches cannot take it. Add `used.remove(ch)`.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'arrange("abc", 2)', expected: '["ab", "ac", "ba", "bc", "ca", "cb"]' },
          { call: 'arrange("xy", 2)', expected: '["xy", "yx"]' },
          { call: 'arrange("ab", 0)', expected: '[""]', hidden: true },
          { call: 'arrange("ab", 3)', expected: "[]", hidden: true },
          { call: 'arrange("qrs", 1)', expected: '["q", "r", "s"]', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-backtracking-1-cuts",
      prompt: {
        id: "Potong `text` menjadi potongan sepanjang 1 atau 2 karakter, tanpa mengubah urutan. `cuts(text)` harus mengembalikan semua cara, tiap cara ditulis dengan `|` di antara potongan. Di setiap posisi coba potongan 1 karakter dulu, baru 2. `text` paling banyak 10 huruf. Untuk `text` kosong hasilnya `[\"\"]`.",
        en: "Cut `text` into pieces of 1 or 2 characters, keeping the order. `cuts(text)` must return every way to do it, each written with `|` between the pieces. At every position try the piece of 1 character first, then 2. `text` has at most 10 letters. For an empty `text` the result is `[\"\"]`.",
      },
      starter: `def cuts(text):
    return []`,
      solution: `def cuts(text):
    result = []
    path = []

    def go(start):
        if start == len(text):
            result.append("|".join(path))
            return
        for size in [1, 2]:
            if start + size > len(text):
                continue
            path.append(text[start:start + size])
            go(start + size)
            path.pop()

    go(0)
    return result`,
      explanation: {
        id: "Pilihannya adalah panjang potongan berikutnya. Ambil potongan itu, lanjutkan dari posisi setelahnya, lalu buang. Lewati ukuran yang melewati akhir teks. Base case tercapai saat posisinya sama dengan panjang teks.",
        en: "The choice is the length of the next piece. Take that piece, continue from the position after it, then remove it. Skip a size that runs past the end. The base case is reached when the position equals the length of the text.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'cuts("abc")', expected: '["a|b|c", "a|bc", "ab|c"]' },
          { call: 'cuts("no")', expected: '["n|o", "no"]' },
          { call: 'cuts("")', expected: '[""]', hidden: true },
          { call: 'cuts("z")', expected: '["z"]', hidden: true },
          { call: 'cuts("wxyz")', expected: '["w|x|y|z", "w|x|yz", "w|xy|z", "wx|y|z", "wx|yz"]', hidden: true },
        ],
      },
    },
  ],
};

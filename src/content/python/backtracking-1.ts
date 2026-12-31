import type { LevelContent } from "../types";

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
  ],
};

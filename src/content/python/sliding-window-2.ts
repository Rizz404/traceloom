import type { LevelContent } from "../types";

const base = { version: 1, level: "sliding-window-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `print()`.",
  en: "Write everything the program prints, one line per `print()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const slidingWindow2: LevelContent = {
  lesson: {
    level: "sliding-window-2",
    sections: [
      {
        title: { id: "Ukuran yang berubah", en: "A size that changes" },
        body: {
          id: "Bayangkan kamu mengisi tas sambil berjalan di depan rak. Barang baru terus masuk. Kalau tas terlalu berat, kamu mengeluarkan barang yang paling lama sampai beratnya pas lagi.\n\nVariable window bekerja seperti itu. Ada dua batas: `left` dan `right`. `right` selalu maju satu per satu. `left` maju hanya kalau dibutuhkan. Ukuran window adalah `right - left + 1`.\n\nPakai cara ini untuk mencari subarray terpanjang atau terpendek yang memenuhi sebuah aturan.",
          en: "Imagine filling a bag while walking along a shelf. New items keep going in. When the bag gets too heavy, you take out the oldest items until the weight is fine again.\n\nA variable window works like that. It has two edges: `left` and `right`. `right` always moves one step at a time. `left` moves only when needed. The window size is `right - left + 1`.\n\nUse it to find the longest or shortest subarray that satisfies a rule.",
        },
      },
      {
        title: { id: "Terpanjang dan terpendek", en: "Longest and shortest" },
        body: {
          id: "Untuk mencari yang terpanjang, masukkan elemen kanan, lalu selama window melanggar aturan, buang dari kiri. Setelah window sah, catat panjangnya.\n\nUntuk mencari yang terpendek, masukkan elemen kanan, lalu selama window sudah memenuhi aturan, catat panjangnya dan buang dari kiri. Kita mencoba memperkecil window sampai tidak memenuhi lagi.\n\nPerhatikan posisi pencatatan. Pada yang terpanjang di luar `while`. Pada yang terpendek di dalam `while`.",
          en: "For the longest, add the right element, then while the window breaks the rule, drop from the left. Once the window is valid, record its length.\n\nFor the shortest, add the right element, then while the window already satisfies the rule, record its length and drop from the left. We try to shrink it until it no longer qualifies.\n\nNotice where the length is recorded. For the longest it is outside the `while`. For the shortest it is inside.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Program ini mencari window terpanjang dengan jumlah paling banyak 6. Tiga putaran pertama memasukkan 2, 1, dan 3, sehingga `total` = 6 dan panjangnya 3.\n\nPada putaran keempat masuk 5 dan `total` = 11. Baris 7 sampai 9 membuang 2, lalu 1, lalu 3, sampai `total` = 5. Sekarang `left` = 3 dan panjangnya 1.\n\nPada putaran terakhir masuk 1, `total` = 6, panjangnya 2. Jawaban terbaik tetap 3.",
          en: "This program finds the longest window with a sum of at most 6. The first three turns add 2, 1 and 3, so `total` = 6 and the length is 3.\n\nIn the fourth turn 5 comes in and `total` = 11. Lines 7 to 9 drop 2, then 1, then 3, until `total` = 5. Now `left` = 3 and the length is 1.\n\nIn the last turn 1 comes in, `total` = 6 and the length is 2. The best answer stays 3.",
        },
        code: `nums = [2, 1, 3, 5, 1]
left = 0
total = 0
best = 0
for right in range(len(nums)):
    total += nums[right]
    while total > 6:
        total -= nums[left]
        left += 1
    best = max(best, right - left + 1)
print(best)`,
      },
      {
        title: { id: "Mengapa O(n), dan kapan gagal", en: "Why O(n), and when it fails" },
        body: {
          id: "Ada `while` di dalam `for`, tetapi `left` hanya bisa naik, paling banyak `n` kali sepanjang program. Jadi total kerjanya O(n). Aturan yang memakai `set` atau `dict` juga bisa O(n) rata-rata.\n\nMetode ini butuh satu sifat: membuang elemen harus selalu membantu. Untuk jumlah, itu berlaku kalau semua angka positif. Kalau ada angka negatif, membuang elemen bisa menaikkan jumlah, sehingga window bisa melewatkan jawaban. Di kasus itu, pakai prefix sum, topik berikutnya.",
          en: "There is a `while` inside a `for`, but `left` can only go up, at most `n` times over the whole run. So the total work is O(n). Rules that use a `set` or a `dict` can also be O(n) on average.\n\nThe method needs one property: dropping elements must always help. For sums this holds when all numbers are positive. With negative numbers, dropping an element can raise the sum, so the window may miss the answer. In that case use prefix sums, the next topic.",
        },
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Apa aturan window? Apa yang ditambah saat `right` masuk, dan apa yang dibatalkan saat `left` keluar? Di mana panjang dicatat? Apa jawabannya kalau tidak ada window yang memenuhi? Coba juga jawabanmu pada list kosong dan list berisi satu elemen.",
          en: "What is the window rule? What is added when `right` enters, and what is undone when `left` leaves? Where is the length recorded? What is the answer when no window qualifies? Also try your answer on an empty list and a list with one element.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-sliding-window-2-under-limit",
      prompt: fill,
      explanation: {
        id: "`right` memperbesar window. Kalau `total` melewati 9, `while` membuang elemen dari kiri sampai jumlahnya sah lagi. Panjang window adalah `right - left + 1`, dan `best` menyimpan yang terpanjang.",
        en: "`right` grows the window. When `total` goes above 9, the `while` loop drops elements from the left until the sum is valid again. The window length is `right - left + 1`, and `best` keeps the longest one.",
      },
      task: {
        type: "trace",
        code: `nums = [4, 2, 1, 7, 1]
left = 0
total = 0
best = 0
for right in range(len(nums)):
    total += nums[right]
    while total > 9:
        total -= nums[left]
        left += 1
    best = max(best, right - left + 1)`,
        checkpoints: [
          { line: 10, visit: 3, variables: ["left", "total", "best"] },
          { line: 10, visit: 4, variables: ["left", "total", "best"] },
          { line: 10, visit: 5, variables: ["left", "total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "python-sliding-window-2-why-linear",
      prompt: {
        id: "Sebuah variable window memakai `for` untuk `right` dan `while` di dalamnya untuk menaikkan `left`. `left` tidak pernah turun dan tidak melewati `right + 1`. Kenapa total waktunya O(n)?",
        en: "A variable window uses a `for` loop for `right` and an inner `while` that raises `left`. `left` never decreases and never passes `right + 1`. Why is the total time O(n)?",
      },
      choices: [
        {
          prompt: { id: "Alasan", en: "Reason" },
          options: [
            { id: "`left` naik paling banyak n kali sepanjang seluruh program", en: "`left` is raised at most n times over the whole run" },
            { id: "`while` selalu berjalan tepat sekali per `right`", en: "The `while` loop always runs exactly once per `right`" },
            { id: "Loop bersarang selalu O(n)", en: "Nested loops are always O(n)" },
            { id: "`while` berjalan paling banyak sekali sepanjang program", en: "The `while` loop runs at most once over the whole run" },
          ],
        },
      ],
      explanation: {
        id: "Satu putaran `for` bisa menjalankan `while` berkali-kali, tetapi semua putaran `while` berbagi batas yang sama: `left` hanya bisa naik n kali. Jadi totalnya paling banyak n langkah `right` dan n langkah `left`.",
        en: "One turn of the `for` loop may run the `while` many times, but all `while` turns share one budget: `left` can only rise n times. So there are at most n steps of `right` and n steps of `left`.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-sliding-window-2-unique",
      prompt: predict,
      explanation: {
        id: "Saat huruf yang masuk sudah ada di window, huruf di kiri dibuang sampai duplikatnya keluar. Pada \"y\" kedua, \"x\" dan \"y\" pertama dibuang. Setiap output adalah isi window setelah huruf baru masuk.",
        en: "When the incoming letter is already in the window, letters on the left are dropped until the duplicate is gone. At the second \"y\", the first \"x\" and \"y\" are dropped. Each output is the window after the new letter enters.",
      },
      task: {
        type: "output",
        code: `text = "xyzyxw"
seen = set()
left = 0
for right in range(len(text)):
    while text[right] in seen:
        seen.remove(text[left])
        left += 1
    seen.add(text[right])
    print(text[left:right + 1])`,
      },
    },
    {
      ...base,
      id: "python-sliding-window-2-shortest-trace",
      prompt: fill,
      explanation: {
        id: "Di sini `while` berjalan selama window masih memenuhi `total >= 8`. Panjangnya dicatat dulu, lalu elemen kiri dibuang untuk mencari window yang lebih pendek. Setelah `while` selesai, `total` sudah di bawah 8.",
        en: "Here the `while` loop runs as long as the window still satisfies `total >= 8`. The length is recorded first, then the left element is dropped to look for a shorter window. After the `while` ends, `total` is below 8.",
      },
      task: {
        type: "trace",
        code: `nums = [3, 1, 2, 5, 4]
left = 0
total = 0
best = 99
for right in range(len(nums)):
    total += nums[right]
    while total >= 8:
        best = min(best, right - left + 1)
        total -= nums[left]
        left += 1`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["left", "total", "best"] },
          { line: 10, visit: 2, variables: ["left", "total", "best"] },
          { line: 10, visit: 4, variables: ["left", "total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "python-sliding-window-2-shortest",
      prompt: {
        id: "Semua angka di `nums` adalah positif dan `target` > 0. Tulis `shortest_length(nums, target)` yang mengembalikan panjang subarray berurutan terpendek dengan jumlah >= `target`. Kalau tidak ada, kembalikan 0. Solusimu harus O(n). Mencoba setiap titik awal akan melewati batas operasi pada input besar.",
        en: "All numbers in `nums` are positive and `target` > 0. Write `shortest_length(nums, target)`, which returns the length of the shortest consecutive subarray with a sum >= `target`. Return 0 when there is none. Your solution must be O(n). Trying every start point will exceed the operation limit on large input.",
      },
      starter: `def shortest_length(nums, target):
    return len(nums)`,
      solution: `def shortest_length(nums, target):
    left = 0
    total = 0
    best = 0
    for right in range(len(nums)):
        total += nums[right]
        while total >= target:
            length = right - left + 1
            if best == 0 or length < best:
                best = length
            total -= nums[left]
            left += 1
    return best`,
      explanation: {
        id: "Karena semua angka positif, memperkecil window selalu menurunkan `total`. Jadi begitu window memenuhi `target`, catat panjangnya dan geser `left` selama masih memenuhi. Nilai 0 dipakai sebagai tanda belum ada jawaban.",
        en: "Because all numbers are positive, shrinking the window always lowers `total`. So once a window meets `target`, record its length and move `left` while it still does. The value 0 marks that there is no answer yet.",
      },
      task: {
        type: "code",
        tests: [
          { call: "shortest_length([2, 3, 1, 2, 4, 3], 7)", expected: "2" },
          { call: "shortest_length([1, 1, 1], 9)", expected: "0" },
          { call: "[shortest_length([], 3), shortest_length([5], 5), shortest_length([2, 2, 2], 4)]", expected: "[0, 1, 2]", hidden: true },
          { call: "shortest_length([1, 2, 3], 6)", expected: "3", hidden: true },
          { call: "shortest_length([1] * 8000, 4000)", expected: "4000", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-sliding-window-2-two-kinds",
      prompt: {
        id: "Tulis `longest_two_kinds(items)` yang mengembalikan panjang subarray berurutan terpanjang yang berisi paling banyak dua nilai berbeda. Untuk list kosong, hasilnya 0.",
        en: "Write `longest_two_kinds(items)`, which returns the length of the longest consecutive subarray holding at most two different values. For an empty list the result is 0.",
      },
      starter: `def longest_two_kinds(items):
    return len(items)`,
      solution: `def longest_two_kinds(items):
    counts = {}
    left = 0
    best = 0
    for right in range(len(items)):
        counts[items[right]] = counts.get(items[right], 0) + 1
        while len(counts) > 2:
            out = items[left]
            counts[out] -= 1
            if counts[out] == 0:
                del counts[out]
            left += 1
        best = max(best, right - left + 1)
    return best`,
      explanation: {
        id: "Sebuah `dict` menyimpan berapa kali tiap nilai ada di window. Saat jenisnya menjadi tiga, buang dari kiri dan hapus key yang jumlahnya turun ke 0. Kalau key tidak dihapus, `len(counts)` tidak pernah berkurang.",
        en: "A `dict` stores how often each value is in the window. When there are three kinds, drop from the left and delete a key whose count falls to 0. Without that delete, `len(counts)` never goes down.",
      },
      task: {
        type: "code",
        tests: [
          { call: "longest_two_kinds([1, 2, 1, 3, 3])", expected: "3" },
          { call: "longest_two_kinds([4, 4, 4])", expected: "3" },
          { call: "[longest_two_kinds([]), longest_two_kinds([7])]", expected: "[0, 1]", hidden: true },
          { call: "longest_two_kinds([1, 2, 3, 2, 2, 3])", expected: "5", hidden: true },
          { call: "longest_two_kinds([-1, 0, -1, 0, 5])", expected: "4", hidden: true },
        ],
      },
    },
  ],
};

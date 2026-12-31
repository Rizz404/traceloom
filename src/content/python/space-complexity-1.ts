import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "space-complexity-1" };
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};
const slots = {
  id: "Setiap print() menandai satu angka yang ditambahkan ke list dan tetap disimpan. Hitung pemanggilan print() saat work(n) dipanggil sekali.",
  en: "Every print() marks one number that is added to a list and kept. Count the print() calls when work(n) is called once.",
};
const extra = {
  id: "Memori tambahan adalah memori yang dibuat function selain input. Output yang dibuat function ikut dihitung.",
  en: "Extra memory is the memory the function creates besides its input. Output that the function creates counts too.",
};
const growth = [
  { id: "Konstan", en: "Constant" },
  { id: "Linear (sebanding dengan n)", en: "Linear (in proportion to n)" },
  { id: "Kuadratik (sebanding dengan n²)", en: "Quadratic (in proportion to n²)" },
];

export const spaceComplexity1: LevelContent = {
  lesson: {
    level: "space-complexity-1",
    sections: [
      {
        title: { id: "Memori juga punya biaya", en: "Memory has a cost too" },
        body: {
          id: "Bayangkan kamu memasak. Bahan yang dibawakan tamu adalah input. Meja kerja, mangkuk, dan wadah yang kamu ambil sendiri adalah memori tambahan. Kita ingin tahu berapa banyak wadah yang dibutuhkan saat bahannya semakin banyak.\n\nSpace complexity membahas bagaimana pemakaian memori tumbuh saat ukuran input `n` membesar. Di level ini kita menghitung memori tambahan, yaitu yang dibuat program selain input. Output yang dibuat function juga kita hitung.\n\nKita tidak menghitung byte. Kita menghitung slot: satu variabel angka adalah satu slot, dan setiap elemen list adalah satu slot.",
          en: "Imagine you are cooking. The ingredients your guests bring are the input. The table, bowls and containers you take out yourself are the extra memory. We want to know how many containers you need when there are more ingredients.\n\nSpace complexity is about how memory use grows as the input size `n` gets bigger. At this level we count extra memory, which is what the program creates besides the input. Output that a function creates counts too.\n\nWe do not count bytes. We count slots: one number variable is one slot, and every element of a list is one slot.",
        },
      },
      {
        title: { id: "Konstan dan linear", en: "Constant and linear" },
        body: {
          id: "Di program ini `total` di baris 2 dan `i` di baris 3 tetap dua variabel, berapa pun `n`. Nilainya berubah, tetapi jumlah slotnya tidak. Itu memori konstan. `range` juga tidak membuat list. Ia memberi angkanya satu per satu.\n\nList `squares` berbeda. Baris 8 menambahkan satu elemen di setiap putaran dengan `append`, yang menaruh nilai di akhir list. Untuk `n` = 4, isinya menjadi `[1, 4, 9, 16]`. Untuk `n` = 1000, isinya 1000 elemen. Memorinya linear.\n\nKalau kamu hanya butuh totalnya, list itu tidak perlu dibuat. Jumlahkan saja langsung di `total`, dan memorinya kembali konstan.",
          en: "In this program `total` on line 2 and `i` on line 3 stay two variables, whatever `n` is. Their values change, but the number of slots does not. That is constant memory. `range` does not build a list either. It hands out its numbers one at a time.\n\nThe list `squares` is different. Line 8 adds one element on every turn with `append`, which puts a value at the end of a list. For `n` = 4 it becomes `[1, 4, 9, 16]`. For `n` = 1000 it holds 1000 elements. Its memory is linear.\n\nIf you only need the total, you do not need that list. Add straight into `total`, and the memory is constant again.",
        },
        code: `n = 4
total = 0
for i in range(1, n + 1):
    total += i * i
print(total)
squares = []
for i in range(1, n + 1):
    squares.append(i * i)
print(squares)`,
      },
      {
        title: { id: "Grid tumbuh kuadratik", en: "A grid grows quadratically" },
        body: {
          id: "List bisa berisi list lain. Program ini membuat `n` baris, dan setiap baris berisi `n` angka. Untuk `n` = 3 ada 9 angka. Untuk `n` = 100 ada 10000 angka. Memorinya sebanding dengan `n²`.\n\nIni terjadi karena semua baris tetap disimpan di `grid`. Kalau setiap baris dibuang setelah dipakai, hanya satu baris yang hidup pada satu waktu, dan memorinya linear.",
          en: "A list can hold other lists. This program makes `n` rows, and every row holds `n` numbers. For `n` = 3 there are 9 numbers. For `n` = 100 there are 10000 numbers. The memory is in proportion to `n²`.\n\nThis happens because every row stays stored in `grid`. If each row were thrown away after use, only one row would be alive at a time, and the memory would be linear.",
        },
        code: `n = 3
grid = []
for r in range(n):
    row = []
    for c in range(n):
        row.append(r + c)
    grid.append(row)
print(grid)`,
      },
      {
        title: { id: "Puncak, bukan total", en: "Peak, not total" },
        body: {
          id: "Yang penting adalah memori terbanyak yang dipakai pada saat yang sama. Ini disebut memori puncak. Total semua yang pernah dibuat bukan ukurannya.\n\nMisalnya sebuah loop berjalan `n` kali, dan setiap putaran membuat list berisi 5 angka yang tidak disimpan lagi setelah putaran selesai. Secara total dibuat `5n` slot, tetapi yang dibutuhkan bersamaan tidak bertambah saat `n` membesar. Memori puncaknya konstan.\n\nSama seperti piring: satu piring yang dicuci lalu dipakai lagi cukup untuk banyak porsi.",
          en: "What matters is the most memory in use at the same moment. This is called peak memory. The total of everything ever created is not the measure.\n\nSay a loop runs `n` times, and every turn makes a list of 5 numbers that is no longer kept after the turn ends. In total `5n` slots are created, but the number needed at the same time does not grow with `n`. The peak memory is constant.\n\nIt is like plates: one plate that you wash and use again is enough for many servings.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Pertama, tentukan apa inputnya dan apa `n`. Kedua, cari semua yang dibuat program, termasuk salinan seperti slice `xs[1:]`. Ketiga, tanyakan apakah jumlah slotnya bergantung pada `n`. Keempat, cek apakah semuanya hidup bersamaan.\n\nKesalahan yang sering terjadi: menganggap satu nama list berarti satu slot, ikut menghitung input sebagai memori tambahan, dan menyamakan memori dengan waktu. Loop yang panjang bisa saja hanya memakai memori konstan.",
          en: "First, decide what the input is and what `n` is. Second, find everything the program creates, including copies such as the slice `xs[1:]`. Third, ask whether the number of slots depends on `n`. Fourth, check whether all of it is alive at the same time.\n\nCommon mistakes: thinking that one list name means one slot, counting the input as extra memory, and treating memory like time. A long loop can still use only constant memory.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-space-complexity-1-total",
      prompt: { id: `n adalah panjang xs. ${extra.id}`, en: `n is the length of xs. ${extra.en}` },
      code: `def total(xs):
    result = 0
    for x in xs:
        result += x
    return result`,
      choices: [{ prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" }, options: growth }],
      explanation: {
        id: "Function ini hanya membuat result dan x, berapa pun panjang xs. Jadi memori tambahannya konstan. Waktunya linear, tetapi waktu dan memori adalah dua hal yang berbeda.",
        en: "The function only creates result and x, however long xs is. So its extra memory is constant. Its time is linear, but time and memory are two different things.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-space-complexity-1-threes",
      prompt: {
        id: "append menambahkan satu nilai di akhir list. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "append adds one value to the end of a list. Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      explanation: {
        id: "Setiap kelipatan 3 menambah satu slot ke threes, sedangkan i tetap satu variabel yang nilainya diganti. Semakin besar n, semakin panjang list-nya.",
        en: "Every multiple of 3 adds one slot to threes, while i stays a single variable whose value is replaced. The bigger n is, the longer the list gets.",
      },
      task: {
        type: "trace",
        code: `n = 10
threes = []
for i in range(1, n + 1):
    if i % 3 == 0:
        threes.append(i)
print(len(threes))`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["i", "threes"] },
          { line: 5, visit: 2, variables: ["i", "threes"] },
          { line: 5, visit: 3, variables: ["i", "threes"] },
        ],
      },
    },
    {
      ...base,
      id: "python-space-complexity-1-tripled",
      prompt: { id: `n adalah panjang xs. ${extra.id}`, en: `n is the length of xs. ${extra.en}` },
      code: `def tripled(xs):
    result = []
    for x in xs:
        result.append(x * 3)
    return result`,
      choices: [{ prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" }, options: [growth[2], growth[0], growth[1]] }],
      explanation: {
        id: "result mendapat satu slot untuk setiap elemen xs, jadi memorinya linear. Satu nama variabel tidak berarti memorinya konstan. Yang dihitung adalah isi list-nya.",
        en: "result gets one slot for every element of xs, so the memory is linear. One variable name does not mean constant memory. What counts is what the list holds.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-space-complexity-1-peak",
      prompt: {
        id: "Tulis semua output program. pop menghapus nilai terakhir dari list. global peak berarti function mengubah variabel peak yang ada di luar.",
        en: "Write everything the program prints. pop removes the last value of a list. global peak means the function changes the variable peak outside it.",
      },
      explanation: {
        id: "List terisi sampai 4 nilai, lalu tiga nilai dihapus, lalu satu nilai ditambahkan. Panjang akhirnya 2, tetapi puncaknya 4. Total 5 append bukan memori puncak, karena slot yang sudah dihapus tidak dipakai bersamaan.",
        en: "The list fills up to 4 values, then three values are removed, then one is added. The final length is 2, but the peak is 4. The 5 appends in total are not the peak memory, because removed slots are not in use at the same time.",
      },
      task: {
        type: "output",
        code: `box = []
peak = 0

def add(x):
    global peak
    box.append(x)
    if len(box) > peak:
        peak = len(box)

add(1)
add(2)
add(3)
add(4)
box.pop()
box.pop()
box.pop()
add(5)
print(len(box))
print(peak)`,
      },
    },
    {
      ...base,
      id: "python-space-complexity-1-grid",
      prompt: { id: `n adalah angka input. ${extra.id}`, en: `n is the input number. ${extra.en}` },
      code: `def grid(n):
    rows = []
    for r in range(n):
        row = []
        for c in range(n):
            row.append(0)
        rows.append(row)
    return rows`,
      choices: [
        {
          prompt: { id: "Jumlah angka 0 yang tersimpan saat n = 6", en: "Number of zeros stored when n = 6" },
          options: [
            { id: "36", en: "36" },
            { id: "6", en: "6" },
            { id: "12", en: "12" },
          ],
        },
        { prompt: { id: "Pertumbuhan memori tambahan", en: "Growth of the extra memory" }, options: growth },
      ],
      explanation: {
        id: "Ada n baris dan setiap baris punya n slot, jadi n x n = 36 angka saat n = 6. Semua baris tetap tersimpan di rows. Karena itu memorinya kuadratik.",
        en: "There are n rows and every row has n slots, so n x n = 36 numbers when n = 6. All rows stay stored in rows. That is why the memory is quadratic.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "python-space-complexity-1-peak-size",
      prompt: {
        id: "changes berisi perubahan banyaknya kotak di gudang: angka positif berarti kotak masuk, negatif berarti keluar. Gudang mulai kosong. Tulis peak_size(changes) yang mengembalikan jumlah kotak terbanyak yang pernah ada bersamaan. Jika changes kosong, kembalikan 0. Jumlah kotak tidak pernah negatif. Gunakan beberapa variabel saja, tanpa list baru.",
        en: "changes holds the changes in the number of boxes in a warehouse: a positive number means boxes come in, a negative one means boxes leave. The warehouse starts empty. Write peak_size(changes), which returns the largest number of boxes present at the same time. If changes is empty, return 0. The number of boxes never goes below zero. Use only a few variables, without a new list.",
      },
      starter: `def peak_size(changes):
    pass`,
      solution: `def peak_size(changes):
    size = 0
    peak = 0
    for change in changes:
        size += change
        if size > peak:
            peak = size
    return peak`,
      explanation: {
        id: "Simpan jumlah saat ini dan puncaknya, lalu perbarui puncak setelah setiap perubahan. Menjumlahkan semua angka positif memberi total yang pernah masuk, bukan puncaknya. Dua variabel cukup, jadi memori tambahannya konstan.",
        en: "Keep the current size and the peak, and update the peak after every change. Adding all positive numbers gives the total that ever came in, not the peak. Two variables are enough, so the extra memory is constant.",
      },
      task: {
        type: "code",
        tests: [
          { call: "peak_size([4, 3, -5, 2])", expected: "7" },
          { call: "peak_size([3, -3, 5])", expected: "5" },
          { call: "peak_size([])", expected: "0", hidden: true },
          { call: "peak_size([6, -6, 6, -6])", expected: "6", hidden: true },
          { call: "peak_size([2, 2, 2])", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-space-complexity-1-stairs",
      prompt: {
        id: `${slots.id} Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana memorinya tumbuh?`,
        en: `${slots.en} How many are there for n = 8, what is the formula, and how does the memory grow?`,
      },
      explanation: {
        id: "Baris ke-r menyimpan r angka, jadi totalnya 1 + 2 + ... + n = n(n+1)/2, yaitu 36 untuk n = 8. Semua baris disimpan di rows. Memorinya kuadratik walaupun bentuknya segitiga, bukan persegi.",
        en: "Row r stores r numbers, so the total is 1 + 2 + ... + n = n(n+1)/2, which is 36 for n = 8. All rows are kept in rows. The memory is quadratic even though the shape is a triangle, not a square.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    rows = []
    for r in range(1, n + 1):
        row = []
        for c in range(r):
            row.append(c)
            print("slot")
        rows.append(row)`,
        call: "work(n)",
        n: 8,
        formula: "n(n+1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "python-space-complexity-1-narrow",
      prompt: {
        id: `${slots.id} Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana memorinya tumbuh?`,
        en: `${slots.en} How many are there for n = 9, what is the formula, and how does the memory grow?`,
      },
      ...varying(
        [2, 3],
        (int) => [int(2, 6), int(1, 5)],
        ([width, extraSlots]) => ({
          explanation: {
            id: `Setiap baris hanya menyimpan ${width} angka, berapa pun n, jadi ${width}n. List header selalu berisi ${extraSlots}. Totalnya ${width * 9 + extraSlots} untuk n = 9. List di dalam list tidak otomatis kuadratik.`,
            en: `Every row stores only ${width} numbers, whatever n is, so ${width}n. The header list always holds ${extraSlots}. The total is ${width * 9 + extraSlots} for n = 9. A list inside a list is not automatically quadratic.`,
          },
          task: {
            type: "complexity",
            code: `def work(n):
    header = []
    for h in range(${extraSlots}):
        header.append(h)
        print("slot")
    rows = []
    for r in range(n):
        row = []
        for c in range(${width}):
            row.append(c)
            print("slot")
        rows.append(row)`,
            call: "work(n)",
            n: 9,
            formula: `${width}n+${extraSlots}`,
            growth: "linear",
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-space-complexity-1-temporary",
      prompt: predict,
      ...varying(
        [8, 3],
        (int) => [int(5, 12), int(3, 7)],
        ([turns, size]) => ({
          explanation: {
            id: `Setiap putaran membuat temp baru berisi ${size} angka, lalu temp itu tidak disimpan lagi. Total yang dibuat ${turns} x ${size} = ${turns * size}, tetapi yang dibutuhkan bersamaan hanya ${size}. Memori puncak tidak bertambah saat putarannya makin banyak.`,
            en: `Every turn makes a new temp with ${size} numbers, and that temp is not kept afterwards. ${turns} x ${size} = ${turns * size} are created in total, but only ${size} are needed at the same time. The peak memory does not grow with more turns.`,
          },
          task: {
            type: "output",
            code: `created = 0
peak = 0
for t in range(${turns}):
    temp = []
    for i in range(${size}):
        temp.append(i)
        created += 1
    peak = max(peak, len(temp))
print(created)
print(peak)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-space-complexity-1-recent",
      prompt: {
        id: "pop(0) menghapus nilai pertama dari list. Tulis semua output program.",
        en: "pop(0) removes the first value of a list. Write everything the program prints.",
      },
      ...varying(
        [8, 3],
        (int) => [int(5, 12), int(2, 6)],
        ([n, m]) => ({
          explanation: {
            id: `Setiap kali panjangnya menjadi 4, nilai terlama dibuang. Di akhir tersisa tiga nilai terbaru: ${(n - 2) * m}, ${(n - 1) * m}, ${n * m}. Berapa pun n, list tidak pernah lebih dari 4, jadi memorinya konstan.`,
            en: `Every time the length becomes 4, the oldest value is dropped. At the end the three newest values are left: ${(n - 2) * m}, ${(n - 1) * m}, ${n * m}. Whatever n is, the list never holds more than 4, so the memory is constant.`,
          },
          task: {
            type: "output",
            code: `recent = []
for i in range(1, ${n + 1}):
    recent.append(i * ${m})
    if len(recent) > 3:
        recent.pop(0)
print(len(recent))
print(recent)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-space-complexity-1-two-per-turn",
      prompt: {
        id: "append menambahkan satu nilai di akhir list. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "append adds one value to the end of a list. Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      ...varying(
        [3, 4],
        (int) => [int(1, 9), int(2, 6)],
        ([a, m]) => ({
          explanation: {
            id: `Setiap putaran menambah dua slot: ${a} lalu ${a * m} di putaran pertama. Setelah 3 putaran ada 6 slot. Secara umum 2n slot, tetap linear walaupun ada dua append.`,
            en: `Every turn adds two slots: ${a} and then ${a * m} in the first turn. After 3 turns there are 6 slots. In general that is 2n slots, still linear although there are two appends.`,
          },
          task: {
            type: "trace",
            code: `data = []
for i in range(${a}, ${a + 3}):
    data.append(i)
    data.append(i * ${m})
print(len(data))`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["data"] },
              { line: 4, visit: 2, variables: ["data"] },
              { line: 4, visit: 3, variables: ["data"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-space-complexity-1-last-row",
      prompt: { id: `n adalah angka input. ${extra.id}`, en: `n is the input number. ${extra.en}` },
      code: `def last_row(n):
    row = []
    for r in range(n):
        row = []
        for c in range(n):
            row.append(r + c)
    return row`,
      choices: [
        {
          prompt: { id: "Banyaknya angka yang dibuat seluruhnya saat n = 7", en: "Numbers created in total when n = 7" },
          options: [
            { id: "7", en: "7" },
            { id: "14", en: "14" },
            { id: "49", en: "49" },
          ],
        },
        { prompt: { id: "Pertumbuhan memori puncak", en: "Growth of the peak memory" }, options: [growth[2], growth[1], growth[0]] },
      ],
      explanation: {
        id: "Ada 7 baris dengan 7 angka, jadi 49 angka dibuat. Tetapi row = [] melepas baris lama, sehingga yang disimpan hanya satu baris sepanjang n. Memori puncaknya linear, sementara waktunya kuadratik.",
        en: "There are 7 rows of 7 numbers, so 49 numbers are created. But row = [] lets the old row go, so only one row of length n is kept. The peak memory is linear, while the time is quadratic.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "python-space-complexity-1-copy-or-loop",
      prompt: {
        id: `n adalah panjang xs. xs[:] membuat salinan seluruh list. ${extra.id}`,
        en: `n is the length of xs. xs[:] makes a copy of the whole list. ${extra.en}`,
      },
      code: `def first(xs):
    copy = xs[:]
    copy.append(0)
    return copy[0]

def pairs(xs):
    count = 0
    for i in range(len(xs)):
        for j in range(len(xs)):
            count += 1
    return count`,
      choices: [
        { prompt: { id: "Memori tambahan first(xs)", en: "Extra memory of first(xs)" }, options: growth },
        { prompt: { id: "Memori tambahan pairs(xs)", en: "Extra memory of pairs(xs)" }, options: growth },
      ],
      explanation: {
        id: "first tidak punya loop, tetapi xs[:] menyalin n elemen, jadi memorinya linear. pairs berputar n² kali, tetapi hanya menyimpan count, i, dan j, jadi memorinya konstan. Banyaknya loop tidak menentukan memori.",
        en: "first has no loop, but xs[:] copies n elements, so its memory is linear. pairs takes n² turns but only keeps count, i and j, so its memory is constant. The number of loops does not decide the memory.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-space-complexity-1-row-totals",
      prompt: {
        id: "Sebuah grid punya rows baris dan cols kolom. Nilai sel di baris r kolom c (mulai dari 0) adalah r * c. Tulis row_totals(rows, cols) yang mengembalikan list berisi jumlah setiap baris. Jangan simpan grid-nya. Jika rows 0, kembalikan list kosong. Jika cols 0, setiap jumlah adalah 0.",
        en: "A grid has rows rows and cols columns. The value of the cell in row r, column c (starting at 0) is r * c. Write row_totals(rows, cols), which returns a list with the total of every row. Do not store the grid. If rows is 0, return an empty list. If cols is 0, every total is 0.",
      },
      starter: `def row_totals(rows, cols):
    pass`,
      solution: `def row_totals(rows, cols):
    totals = []
    for r in range(rows):
        total = 0
        for c in range(cols):
            total += r * c
        totals.append(total)
    return totals`,
      explanation: {
        id: "Setiap baris cukup dijumlahkan di satu variabel, lalu hanya jumlahnya yang disimpan. Memorinya sebanding dengan rows, bukan rows x cols.",
        en: "Each row only needs one variable to add it up, and then only its total is kept. The memory is in proportion to rows, not rows x cols.",
      },
      task: {
        type: "code",
        tests: [
          { call: "row_totals(2, 3)", expected: "[0, 3]" },
          { call: "row_totals(3, 4)", expected: "[0, 6, 12]" },
          { call: "row_totals(0, 4)", expected: "[]", hidden: true },
          { call: "row_totals(3, 0)", expected: "[0, 0, 0]", hidden: true },
          { call: "row_totals(1, 5)", expected: "[0]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-space-complexity-1-fix-grid",
      prompt: {
        id: "make_grid(rows, cols) harus mengembalikan rows baris, dan setiap baris adalah list baru berisi 1 sampai cols. Jika rows 0, hasilnya list kosong. Jika cols 0, setiap baris kosong. Kode ini salah. Perbaiki.",
        en: "make_grid(rows, cols) must return rows rows, and every row is a new list holding 1 up to cols. If rows is 0, the result is an empty list. If cols is 0, every row is empty. This code is wrong. Fix it.",
      },
      starter: `def make_grid(rows, cols):
    grid = []
    row = []
    for r in range(rows):
        for c in range(1, cols + 1):
            row.append(c)
        grid.append(row)
    return grid`,
      solution: `def make_grid(rows, cols):
    grid = []
    for r in range(rows):
        row = []
        for c in range(1, cols + 1):
            row.append(c)
        grid.append(row)
    return grid`,
      explanation: {
        id: "Hanya ada satu list row, dan grid menyimpan list yang sama berulang kali, yang terus bertambah panjang. row harus dibuat di dalam loop luar. Grid yang benar memakai rows x cols slot.",
        en: "There is only one row list, and grid stores that same list again and again while it keeps growing. row must be created inside the outer loop. A correct grid uses rows x cols slots.",
      },
      task: {
        type: "code",
        tests: [
          { call: "make_grid(2, 3)", expected: "[[1, 2, 3], [1, 2, 3]]" },
          { call: "make_grid(3, 1)", expected: "[[1], [1], [1]]" },
          { call: "make_grid(0, 3)", expected: "[]", hidden: true },
          { call: "make_grid(3, 0)", expected: "[[], [], []]", hidden: true },
          { call: "make_grid(1, 2)", expected: "[[1, 2]]", hidden: true },
        ],
      },
    },
  ],
};

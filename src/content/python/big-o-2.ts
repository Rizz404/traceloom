import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "big-o-2" };
const sizes = {
  id: "a berisi n elemen dan b berisi m elemen. Keduanya list. n dan m tidak saling bergantung. `in` pada list bisa memeriksa seluruh list. Pilih Big O waktu yang paling ketat untuk worst case.",
  en: "a has n elements and b has m elements. Both are lists. n and m do not depend on each other. `in` on a list may check the whole list. Pick the tightest worst case time Big O.",
};
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const bigO2: LevelContent = {
  lesson: {
    level: "big-o-2",
    sections: [
      {
        title: { id: "Tambah atau kali", en: "Add or multiply" },
        body: {
          id: "Bayangkan membersihkan rumah. Menyapu lalu mengepel berarti waktunya dijumlahkan. Tetapi mengelap setiap jendela di setiap lantai berarti jumlah lantai dikali jendela per lantai.\n\nKode juga begitu. Bagian yang berjalan berurutan dijumlahkan. Loop di dalam loop dikalikan. Sederhanakan setelah itu.\n\nDi program ini loop di baris 3 berjalan 3 kali. Loop bersarang di baris 5 sampai 7 menambah 3 x 3 = 9. Hasil akhirnya 12. Secara umum `n + n²`, yaitu `O(n²)`.",
          en: "Picture cleaning the house. Sweeping and then mopping means the times add up. But wiping every window on every floor means floors times windows per floor.\n\nCode is the same. Parts that run one after another are added. A loop inside a loop is multiplied. Simplify only after that.\n\nIn this program the loop on line 3 runs 3 times. The nested loops on lines 5 to 7 add 3 x 3 = 9. The final result is 12. In general it is `n + n²`, which is `O(n²)`.",
        },
        code: `n = 3
steps = 0
for i in range(n):
    steps += 1
for i in range(n):
    for j in range(n):
        steps += 1
print(steps)`,
      },
      {
        title: { id: "Dua ukuran input", en: "Two input sizes" },
        body: {
          id: "Kalau function menerima dua list yang panjangnya bebas, beri dua nama: `n` dan `m`. Melewati keduanya secara berurutan adalah `O(n + m)`. Memasangkan setiap elemen keduanya adalah `O(n × m)`.\n\nJangan menyingkatnya menjadi `O(n²)`. Kalau `n` = 1000000 dan `m` = 2, `n × m` hanya 2000000, jauh dari `n²`.\n\nUntuk `O(n + m)`, jangan buang `m`, karena kamu tidak tahu mana yang lebih besar.",
          en: "When a function takes two lists with unrelated lengths, give them two names: `n` and `m`. Walking through both one after the other is `O(n + m)`. Pairing every element of one with every element of the other is `O(n × m)`.\n\nDo not shorten it to `O(n²)`. If `n` = 1000000 and `m` = 2, then `n × m` is only 2000000, far from `n²`.\n\nIn `O(n + m)`, do not drop `m`, because you do not know which one is larger.",
        },
      },
      {
        title: { id: "Biaya yang tersembunyi", en: "Hidden costs" },
        body: {
          id: "Satu baris pendek bisa berisi loop. Pada list, `x in items` dan `items.index(x)` memeriksa elemen satu per satu, jadi worst case-nya `O(n)`. Slice seperti `items[:k]` menyalin elemen, jadi biayanya sebanding dengan banyaknya yang disalin. `pop(0)` dan `insert(0, x)` juga `O(n)` karena elemen lain harus digeser. `append` rata-rata `O(1)`, dan `sorted` `O(n log n)`.\n\nPada set dan dict, dua struktur data yang akan kamu pelajari nanti, `in` rata-rata `O(1)`.\n\nKalau baris yang mahal ada di dalam loop, biayanya dikalikan. Program ini mencari angka yang ada di kedua list. Baris 5 memakai `in` untuk setiap elemen `a`. Outputnya 2, tetapi pekerjaannya bisa sampai `n × m`.",
          en: "One short line can hold a loop. On a list, `x in items` and `items.index(x)` check elements one by one, so their worst case is `O(n)`. A slice such as `items[:k]` copies elements, so its cost matches how many it copies. `pop(0)` and `insert(0, x)` are also `O(n)` because the other elements have to shift. `append` is `O(1)` on average, and `sorted` is `O(n log n)`.\n\nOn a set or a dict, two data structures you will learn later, `in` is `O(1)` on average.\n\nWhen a costly line is inside a loop, the costs multiply. This program looks for numbers that are in both lists. Line 5 uses `in` for every element of `a`. The output is 2, but the work can reach `n × m`.",
        },
        code: `a = [1, 2, 3]
b = [3, 4, 1, 9]
shared = 0
for x in a:
    if x in b:
        shared += 1
print(shared)`,
      },
      {
        title: { id: "Big O lebih rendah tidak selalu lebih cepat", en: "A lower Big O is not always faster" },
        body: {
          id: "Misalkan cara A butuh `2n + 100` langkah dan cara B butuh `n²` langkah. Untuk `n` = 5, A butuh 110 dan B hanya 25. Untuk `n` = 20, A butuh 140 dan B butuh 400.\n\nBig O memberi tahu siapa yang menang saat `n` membesar. Untuk input kecil, konstanta bisa membalik urutannya. Kalau ukurannya pasti kecil, kode yang lebih sederhana sering jadi pilihan yang wajar.",
          en: "Say way A needs `2n + 100` steps and way B needs `n²` steps. For `n` = 5, A needs 110 and B only 25. For `n` = 20, A needs 140 and B needs 400.\n\nBig O tells you who wins as `n` gets bigger. On small inputs, constants can flip the order. When the size is surely small, the simpler code is often a fair choice.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tandai setiap loop, termasuk yang tersembunyi di operator, method, dan function bawaan. Tanyakan ukuran mana yang dilewati masing-masing. Jumlahkan bagian berurutan, kalikan bagian bersarang, lalu buang konstanta dan suku yang lebih lambat dari variabel yang sama.\n\nKesalahan umum: menghitung loop yang terlihat saja, dan memakai satu huruf untuk dua ukuran yang berbeda.",
          en: "Mark every loop, including the ones hidden in operators, methods and built-in functions. Ask which size each one walks through. Add parts in sequence, multiply nested parts, then drop constants and slower terms of the same variable.\n\nCommon mistakes: counting only the visible loops, and using one letter for two different sizes.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-big-o-2-add-multiply",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the print() calls when work(n) is called once. How many are there for n = 6, what is the exact formula, and how does it grow?",
      },
      explanation: {
        id: "Loop pertama berdiri sendiri dan memberi n. Loop bersarang memberi n x n. Keduanya berurutan, jadi dijumlahkan: n² + n, yaitu 42 untuk n = 6, dan O(n²). Kesalahan umum adalah mengalikan ketiga loop menjadi n³.",
        en: "The first loop stands alone and gives n. The nested loops give n x n. They run in sequence, so they add up: n² + n, which is 42 for n = 6, and O(n²). A common mistake is to multiply all three loops into n³.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    for i in range(n):
        print("load", i)
    for i in range(n):
        for j in range(n):
            print("pair", i, j)`,
        call: "work(n)",
        n: 6,
        formula: "n^2+n",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "python-big-o-2-two-inputs",
      prompt: {
        id: "a berisi n elemen dan b berisi m elemen. n dan m tidak saling bergantung. Pilih Big O waktu yang paling ketat untuk tiap function.",
        en: "a has n elements and b has m elements. n and m do not depend on each other. Pick the tightest time Big O for each function.",
      },
      code: `def in_sequence(a, b):
    for x in a:
        print(x)
    for y in b:
        print(y)

def nested(a, b):
    for x in a:
        for y in b:
            print(x, y)`,
      choices: [
        { prompt: { id: "in_sequence", en: "in_sequence" }, options: options("O(n)", "O(n + m)", "O(n × m)", "O(n²)") },
        { prompt: { id: "nested", en: "nested" }, options: options("O(n²)", "O(n + m)", "O(n × m)", "O(m)") },
      ],
      explanation: {
        id: "Loop yang berurutan dijumlahkan menjadi O(n + m). Loop bersarang dikalikan menjadi O(n × m). Menulis O(n²) berarti menganggap m sama dengan n, padahal keduanya bisa sangat berbeda.",
        en: "Loops in sequence add up to O(n + m). Nested loops multiply to O(n × m). Writing O(n²) assumes m equals n, while the two can be very different.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-big-o-2-hidden-in",
      prompt: sizes,
      code: `def count_shared(a, b):
    shared = 0
    for x in a:
        if x in b:
            shared += 1
    return shared`,
      choices: [{ prompt: { id: "Big O", en: "Big O" }, options: options("O(n)", "O(n + m)", "O(m)", "O(n × m)") }],
      explanation: {
        id: "Hanya ada satu loop yang terlihat, tetapi `x in b` adalah loop tersembunyi atas list b. Untuk setiap dari n elemen, sampai m elemen diperiksa, jadi O(n × m).",
        en: "Only one loop is visible, but `x in b` is a hidden loop over the list b. For each of the n elements, up to m elements are checked, so it is O(n × m).",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-big-o-2-hidden-slice",
      prompt: {
        id: "items[:end] membuat list baru berisi salinan elemen dari index 0 sampai sebelum end. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "items[:end] makes a new list with copies of the elements from index 0 up to, not including, end. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Setiap slice menyalin i + 1 elemen, jadi total salinan adalah 1, 3, 6, lalu 10. Satu baris di dalam loop bisa bekerja sebanyak n elemen, sehingga total kerjanya O(n²), bukan O(n).",
        en: "Each slice copies i + 1 elements, so the total copied is 1, 3, 6 and then 10. One line inside a loop can handle up to n elements, so the total work is O(n²), not O(n).",
      },
      task: {
        type: "trace",
        code: `items = [4, 7, 1, 8]
copied = 0
for i in range(len(items)):
    part = items[:i + 1]
    copied += len(part)`,
        checkpoints: [
          { line: 5, visit: 2, variables: ["i", "copied"] },
          { line: 5, visit: 3, variables: ["part", "copied"] },
          { line: 5, visit: 4, variables: ["i", "copied"] },
        ],
      },
    },
    {
      ...base,
      id: "python-big-o-2-small-input",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      explanation: {
        id: "linear melakukan 3n + 60 langkah dan quadratic n² langkah. Di n = 5 yang kuadratik jauh lebih sedikit: 25 melawan 75. Di n = 20 urutannya terbalik: 400 melawan 120. Big O yang lebih rendah menang untuk n besar, belum tentu untuk n kecil.",
        en: "linear does 3n + 60 steps and quadratic does n². At n = 5 the quadratic one does far fewer: 25 against 75. At n = 20 the order flips: 400 against 120. A lower Big O wins for large n, not necessarily for small n.",
      },
      task: {
        type: "output",
        code: `def linear(n):
    return 3 * n + 60

def quadratic(n):
    return n * n

print(linear(5), quadratic(5))
print(linear(20), quadratic(20))`,
      },
    },
    {
      ...base,
      id: "python-big-o-2-combined",
      prompt: sizes,
      code: `def score(a, b):
    total = 0
    for x in a:
        for k in range(50):
            total += x
    for y in b:
        if y * 2 in b:
            total += 1
    return total`,
      choices: [{ prompt: { id: "Big O", en: "Big O" }, options: options("O(n × m)", "O(n + m)", "O(n + m²)", "O(n × m²)") }],
      explanation: {
        id: "Bagian pertama melakukan 50n langkah, yaitu O(n). Bagian kedua memakai `in` pada list b sebanyak m kali, yaitu O(m²). Keduanya berurutan sehingga dijumlahkan, dan tidak ada yang bisa dibuang karena n dan m tidak saling bergantung.",
        en: "The first part does 50n steps, which is O(n). The second part uses `in` on the list b m times, which is O(m²). They run in sequence so they add up, and neither can be dropped because n and m are independent.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-big-o-2-two-sizes-output",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [400, 4],
        (int) => [int(200, 900), int(2, 5)],
        ([n, m]) => ({
          explanation: {
            id: `Tiap baris berisi n + m, n x m, lalu n x n. Di baris pertama, n x m = ${n * m} jauh lebih kecil daripada n² = ${n * n}. Di baris kedua ukurannya ditukar: n + m dan n x m tetap sama, tetapi n² tinggal ${m * m}. Jadi O(n × m) tidak boleh diganti O(n²).`,
            en: `Each line holds n + m, n x m and then n x n. On the first output line, n x m = ${n * m} is far smaller than n² = ${n * n}. On the second the sizes are swapped: n + m and n x m stay the same, but n² is only ${m * m}. So O(n × m) must not be replaced by O(n²).`,
          },
          task: {
            type: "output",
            code: `def report(n, m):
    print(n + m, n * m, n * n)

report(${n}, ${m})
report(${m}, ${n})`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-big-o-2-count-checks",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [3, 2, 0],
        (int) => [int(1, 5), int(0, 3), int(0, 3)],
        ([start, i, j]) => {
          const b = [start, start + 3, start + 6, start + 9];
          return {
            explanation: {
              id: `contains berhenti begitu nilainya ketemu. ${b[i]} ketemu pada perbandingan ke-${i + 1}. 0 tidak ada, jadi keempat elemen diperiksa dan checks menjadi ${i + 5}. ${b[j]} menambah ${j + 1} lagi, menjadi ${i + j + 6}. \`x in b\` bekerja seperti ini. Untuk n target dan m elemen di b, worst case-nya O(n × m), yaitu saat tidak ada target yang ada di b.`,
              en: `contains stops as soon as the value is found. ${b[i]} is found at comparison number ${i + 1}. 0 is missing, so all four elements are checked and checks becomes ${i + 5}. ${b[j]} adds ${j + 1} more, giving ${i + j + 6}. \`x in b\` works like this. With n targets and m elements in b, the worst case is O(n × m), when none of the targets is in b.`,
            },
            task: {
              type: "output",
              code: `checks = 0

def contains(items, target):
    global checks
    for item in items:
        checks += 1
        if item == target:
            return True
    return False

b = [${b.join(", ")}]
for x in [${b[i]}, 0, ${b[j]}]:
    found = contains(b, x)
    print(found, checks)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-big-o-2-growing-in",
      prompt: {
        id: "seen.append(x) menambahkan x di akhir list seen. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "seen.append(x) adds x at the end of the list seen. Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      ...varying(
        [3, 6, 9],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `work menjumlahkan panjang seen sebelum tiap pencarian, yaitu batas atas perbandingan \`not in\`. Jadi work menjadi 0, lalu 1, 3, dan 5. ${a} yang kedua tidak ditambahkan lagi. Biaya \`not in\` mengikuti panjang list yang dicari. Kalau semua nilai berbeda, seen terus memanjang dan total kerjanya O(n²).`,
            en: `work adds up the length of seen before each search, which is the most comparisons \`not in\` can make. So work becomes 0, then 1, 3 and 5. The second ${a} is not added again. The cost of \`not in\` follows the length of the list being searched. If all values differ, seen keeps growing and the total work is O(n²).`,
          },
          task: {
            type: "trace",
            code: `items = [${a}, ${b}, ${a}, ${c}]
seen = []
work = 0
for x in items:
    work += len(seen)
    if x not in seen:
        seen.append(x)
print(work)`,
            checkpoints: [
              { line: 7, visit: 2, variables: ["seen", "work"] },
              { line: 5, visit: 3, variables: ["x", "work"] },
              { line: 7, visit: 3, variables: ["seen", "work"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-big-o-2-hidden-call",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 5, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the print() calls when work(n) is called once. How many are there for n = 5, what is the exact formula, and how does it grow?",
      },
      ...varying(
        [4],
        (int) => [int(1, 30)],
        ([tail]) => ({
          explanation: {
            id: `work hanya terlihat punya satu loop atas n, tetapi setiap panggilan pairs(n) mencetak n x n baris. Loop di work mengalikannya menjadi n³, lalu loop terakhir menambah ${tail}. Totalnya n³ + ${tail}, yaitu ${125 + tail} untuk n = 5: O(n³).`,
            en: `work seems to have only one loop over n, but each call to pairs(n) prints n x n lines. The loop in work multiplies that into n³, and the last loop adds ${tail}. The total is n³ + ${tail}, which is ${125 + tail} for n = 5: O(n³).`,
          },
          task: {
            type: "complexity",
            code: `def pairs(n):
    for i in range(n):
        for j in range(n):
            print(i, j)

def work(n):
    for r in range(n):
        pairs(n)
    for k in range(${tail}):
        print("end", k)`,
            call: "work(n)",
            n: 5,
            formula: `n^3+${tail}`,
            growth: "cubic",
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-big-o-2-slower-term",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 16, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the print() calls when work(n) is called once. How many are there for n = 16, what is the exact formula, and how does it grow?",
      },
      ...varying(
        [7],
        (int) => [int(2, 30)],
        ([tail]) => ({
          explanation: {
            id: `Bagian pertama memberi n x floor(log n), bagian kedua n², dan loop terakhir ${tail}. Untuk n = 16 hasilnya 64 + 256 + ${tail} = ${320 + tail}. Suku n² tumbuh paling cepat, jadi n log n dan ${tail} dibuang: O(n²).`,
            en: `The first part gives n x floor(log n), the second n², and the last loop ${tail}. For n = 16 that is 64 + 256 + ${tail} = ${320 + tail}. The n² term grows fastest, so n log n and ${tail} are dropped: O(n²).`,
          },
          task: {
            type: "complexity",
            code: `def work(n):
    for i in range(n):
        size = n
        while size > 1:
            print(size)
            size //= 2
    for i in range(n):
        for j in range(n):
            print(i, j)
    for k in range(${tail}):
        print("end", k)`,
            call: "work(n)",
            n: 16,
            formula: `n*floor(log n)+n^2+${tail}`,
            growth: "quadratic",
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-big-o-2-two-inner-loops",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the print() calls when work(n) is called once. How many are there for n = 9, what is the exact formula, and how does it grow?",
      },
      ...varying(
        [5],
        (int) => [int(1, 30)],
        ([tail]) => ({
          explanation: {
            id: `Di dalam loop luar ada dua loop yang berurutan, jadi dijumlahkan dulu: n + n = 2n. Baru dikalikan n putaran luar: 2n². Ditambah ${tail}, hasilnya ${162 + tail} untuk n = 9. Itu O(n²), bukan O(n³), karena kedua loop dalam tidak saling bersarang.`,
            en: `Inside the outer loop there are two loops in sequence, so add them first: n + n = 2n. Then multiply by the n outer turns: 2n². Adding ${tail} gives ${162 + tail} for n = 9. That is O(n²), not O(n³), because the two inner loops are not nested in each other.`,
          },
          task: {
            type: "complexity",
            code: `def work(n):
    for i in range(n):
        for j in range(n):
            print("left", i, j)
        for k in range(n):
            print("right", i, k)
    for t in range(${tail}):
        print("end", t)`,
            call: "work(n)",
            n: 9,
            formula: `2n^2+${tail}`,
            growth: "quadratic",
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-big-o-2-fixed-size",
      prompt: {
        id: "a adalah list berisi n elemen. `in` pada list bisa memeriksa seluruh list. Pilih Big O waktu yang paling ketat untuk worst case tiap function.",
        en: "a is a list of n elements. `in` on a list may check the whole list. Pick the tightest worst case time Big O for each function.",
      },
      code: `def small(a):
    for x in a:
        if x in [1, 2, 3]:
            print(x)

def digits(a):
    for k in range(10):
        if k in a:
            print(k)

def opposites(a):
    for x in a:
        if -x in a:
            print(x)`,
      choices: ["small", "digits", "opposites"].map((name) => ({
        prompt: { id: name, en: name },
        options: options("O(1)", "O(n)", "O(n²)"),
      })),
      explanation: {
        id: "Biaya `in` mengikuti list yang dicari. Di small list itu selalu 3 elemen, jadi totalnya O(n). Di digits, `in` mencari di a tetapi hanya 10 kali: 10n, yaitu O(n). Di opposites, `in` atas a berjalan n kali: O(n²).",
        en: "The cost of `in` follows the list being searched. In small that list always has 3 elements, so the total is O(n). In digits, `in` searches a but only 10 times: 10n, which is O(n). In opposites, `in` on a runs n times: O(n²).",
      },
      task: { type: "choice", answers: [1, 1, 2] },
    },
    {
      ...base,
      id: "python-big-o-2-move-out",
      prompt: {
        id: "a berisi n elemen dan b berisi m elemen. Keduanya list, n dan m tidak saling bergantung. Pilih Big O waktu yang paling ketat untuk tiap function. Anggap satu print() berbiaya O(1).",
        en: "a has n elements and b has m elements. Both are lists, and n and m do not depend on each other. Pick the tightest time Big O for each function. Treat one print() as O(1).",
      },
      code: `def inside(a, b):
    for x in a:
        copy = b[:]
        print(x, len(copy))

def before(a, b):
    copy = b[:]
    for x in a:
        print(x, len(copy))

def ordered(a):
    for x in sorted(a):
        print(x)`,
      choices: [
        { prompt: { id: "inside", en: "inside" }, options: options("O(n)", "O(n + m)", "O(n × m)", "O(m)") },
        { prompt: { id: "before", en: "before" }, options: options("O(n)", "O(n + m)", "O(n × m)", "O(m)") },
        { prompt: { id: "ordered", en: "ordered" }, options: options("O(n)", "O(n log n)", "O(n²)", "O(n² log n)") },
      ],
      explanation: {
        id: "Di inside, b disalin ulang pada setiap putaran: O(n × m). Di before, b disalin sekali lalu a dilewati: O(n + m). Di ordered, sorted(a) di baris `for` hanya dihitung sekali sebelum loop mulai, jadi O(n log n) ditambah O(n), yaitu O(n log n).",
        en: "In inside, b is copied again in every turn: O(n × m). In before, b is copied once and then a is walked: O(n + m). In ordered, sorted(a) on the `for` line is computed only once before the loop starts, so O(n log n) plus O(n), which is O(n log n).",
      },
      task: { type: "choice", answers: [2, 1, 1] },
    },
    {
      ...base,
      id: "python-big-o-2-pair-sum",
      prompt: {
        id: "Tulis pair_sum(a, b) yang mengembalikan jumlah x * y untuk setiap x di a dan setiap y di b. Jika salah satu list kosong, kembalikan 0. Usahakan waktunya O(n + m), bukan O(n × m). Petunjuk: (1 + 2) * (3 + 4) sama dengan jumlah keempat hasil kalinya.",
        en: "Write pair_sum(a, b), which returns the sum of x * y for every x in a and every y in b. If either list is empty, return 0. Aim for O(n + m) time, not O(n × m). Hint: (1 + 2) * (3 + 4) equals the sum of all four products.",
      },
      starter: `def pair_sum(a, b):
    pass`,
      solution: `def pair_sum(a, b):
    sum_a = 0
    for x in a:
        sum_a += x
    sum_b = 0
    for y in b:
        sum_b += y
    return sum_a * sum_b`,
      explanation: {
        id: "Setiap x dikalikan dengan semua y, jadi hasilnya sama dengan jumlah a dikali jumlah b. Dua loop berurutan cukup: O(n + m). Loop bersarang juga benar hasilnya, tetapi O(n × m).",
        en: "Every x is multiplied with every y, so the result equals the sum of a times the sum of b. Two loops in sequence are enough: O(n + m). Nested loops also give the right result, but cost O(n × m).",
      },
      task: {
        type: "code",
        tests: [
          { call: "pair_sum([2, 3], [4, 5])", expected: "45" },
          { call: "pair_sum([6], [2, 2, 2])", expected: "36" },
          { call: "pair_sum([], [1, 2])", expected: "0", hidden: true },
          { call: "pair_sum([-1, 1], [7, 8])", expected: "0", hidden: true },
          { call: "pair_sum([3, 4], [-5])", expected: "-35", hidden: true },
        ],
      },
    },
  ],
};

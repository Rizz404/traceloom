import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dynamic-programming-3" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

const questions: Question[] = [
  {
    ...base,
    id: "python-dynamic-programming-3-knapsack-trace",
    prompt: {
      id: "Setiap barang hanya boleh diambil sekali. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [0, 1, 2].",
      en: "Each item may be taken only once. Fill in the variables right after the given line has run. Write lists like [0, 1, 2].",
    },
    explanation: {
      id: "`cap` berjalan turun, sehingga `best[cap - weights[i]]` masih nilai sebelum barang ini dipakai. Barang pertama mengisi 5 mulai kapasitas 2. Barang kedua mengubah kapasitas 5 menjadi 5 + 6 = 11, dan kapasitas 3 menjadi 6.",
      en: "`cap` goes downward, so `best[cap - weights[i]]` still holds the value from before this item. The first item fills 5 from capacity 2 up. The second item turns capacity 5 into 5 + 6 = 11, and capacity 3 into 6.",
    },
    task: {
      type: "trace",
      code: `weights = [2, 3]
values = [5, 6]
best = [0] * 6
for i in range(2):
    for cap in range(5, weights[i] - 1, -1):
        best[cap] = max(best[cap], best[cap - weights[i]] + values[i])`,
      checkpoints: [
        { line: 6, visit: 4, variables: ["cap", "best"] },
        { line: 6, visit: 5, variables: ["cap", "best"] },
        { line: 6, visit: 7, variables: ["cap", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-direction",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Saat `cap` naik, `best[2]` yang baru diisi dipakai lagi oleh `best[4]`, lalu oleh `best[6]`, jadi satu barang terambil sampai tiga kali. Saat `cap` turun, `best[cap - 2]` masih nilai lama, jadi barang hanya terambil sekali.",
      en: "When `cap` goes up, the freshly filled `best[2]` is used again by `best[4]` and then by `best[6]`, so one item is taken up to three times. When `cap` goes down, `best[cap - 2]` is still the old value, so the item is taken only once.",
    },
    task: {
      type: "output",
      code: `up = [0] * 7
for cap in range(2, 7):
    up[cap] = max(up[cap], up[cap - 2] + 4)
down = [0] * 7
for cap in range(6, 1, -1):
    down[cap] = max(down[cap], down[cap - 2] + 4)
print(*up)
print(*down)`,
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-common",
    prompt: {
      id: "dp[i][j] adalah panjang common subsequence terpanjang dari i karakter pertama teks A dan j karakter pertama teks B. Subsequence boleh melompati karakter tetapi urutannya tetap.",
      en: "dp[i][j] is the length of the longest common subsequence of the first i characters of text A and the first j characters of text B. A subsequence may skip characters but keeps their order.",
    },
    choices: [
      {
        prompt: { id: "Panjangnya untuk \"silver\" dan \"slide\"", en: "The length for \"silver\" and \"slide\"" },
        options: [
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
        ],
      },
      {
        prompt: {
          id: "dp[i][j] saat karakter terakhir keduanya berbeda",
          en: "dp[i][j] when the two last characters differ",
        },
        options: [
          { id: "max(dp[i - 1][j], dp[i][j - 1])", en: "max(dp[i - 1][j], dp[i][j - 1])" },
          { id: "dp[i - 1][j - 1] + 1", en: "dp[i - 1][j - 1] + 1" },
          { id: "0", en: "0" },
        ],
      },
    ],
    explanation: {
      id: "Contoh subsequence terpanjang adalah \"sie\" atau \"sle\", panjangnya 3. Jika karakter terakhir berbeda, salah satunya tidak dipakai, jadi ambil yang terbaik dari dua pilihan itu. Nilai 0 hanya berlaku untuk substring yang harus bersambung.",
      en: "Longest examples are \"sie\" or \"sle\", of length 3. When the last characters differ, one of them is unused, so take the better of those two options. A value of 0 applies only to substrings, which must be contiguous.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-fewest-coins",
    prompt: {
      id: "fewest_coins(coins, amount) harus mengembalikan jumlah koin paling sedikit yang totalnya tepat amount, atau -1 jika tidak bisa. Setiap jenis koin boleh dipakai berkali-kali. Nilai koin bulat positif, coins boleh kosong, dan 0 ≤ amount ≤ 300. Waktunya harus O(amount x jumlah jenis koin).",
      en: "fewest_coins(coins, amount) must return the smallest number of coins that add up to exactly amount, or -1 when impossible. Each coin value may be used many times. Coin values are positive integers, coins may be empty, and 0 ≤ amount ≤ 300. It must run in O(amount x number of coin values).",
    },
    starter: `def fewest_coins(coins, amount):
    left = amount
    used = 0
    for coin in sorted(coins, reverse=True):
        used += left // coin
        left %= coin
    return used if left == 0 else -1`,
    solution: `def fewest_coins(coins, amount):
    dp = [0]
    for total in range(1, amount + 1):
        best = float("inf")
        for coin in coins:
            if coin <= total:
                best = min(best, dp[total - coin] + 1)
        dp.append(best)
    return -1 if dp[amount] == float("inf") else dp[amount]`,
    explanation: {
      id: "Cara greedy, yaitu mengambil koin terbesar lebih dulu, bisa salah, misalnya 6 dari 4, 3, 1. `dp[total]` mencoba setiap koin sebagai koin terakhir dan mengambil yang paling hemat. Total yang mustahil tetap bernilai `float(\"inf\")`.",
      en: "Greedily taking the largest coin first can be wrong, for example 6 from 4, 3, 1. `dp[total]` tries every coin as the last one and keeps the cheapest. An impossible total stays `float(\"inf\")`.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewest_coins([1, 3, 4], 6)", expected: "2" },
        { call: "fewest_coins([5], 3)", expected: "-1" },
        { call: "fewest_coins([2], 0)", expected: "0", hidden: true },
        { call: "fewest_coins([], 4)", expected: "-1", hidden: true },
        { call: "fewest_coins([7, 10, 1], 14)", expected: "2", hidden: true },
        { call: "fewest_coins([2, 5, 9], 300)", expected: "35", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-knapsack-cost",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada n barang, dan tiap barang memeriksa 2n kapasitas. Totalnya 2n^2. Biaya knapsack bergantung pada jumlah barang kali kapasitas, dan di sini kapasitas ikut tumbuh bersama n.",
      en: "There are n items and each one checks 2n capacities. The total is 2n^2. Knapsack cost is items times capacity, and here the capacity grows with n.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    best = [0] * (2 * n + 1)
    for item in range(n):
        for cap in range(2 * n, 0, -1):
            print(item, cap)
            best[cap] = max(best[cap], best[cap - 1] + 1)`,
      call: "work(n)",
      n: 6,
      formula: "2n^2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-increasing",
    version: 2,
    prompt: {
      id: "longest_rise(xs) harus mengembalikan panjang subsequence terpanjang yang naik tegas (setiap nilai lebih besar dari sebelumnya). Elemennya tidak perlu bersebelahan. xs boleh kosong. Waktunya harus O(n²) atau lebih baik.",
      en: "longest_rise(xs) must return the length of the longest strictly increasing subsequence (each value larger than the one before). The elements need not be adjacent. xs may be empty. It must run in O(n²) or better.",
    },
    starter: `def longest_rise(xs):
    best = 0
    run = 0
    for i in range(len(xs)):
        run = run + 1 if i > 0 and xs[i] > xs[i - 1] else 1
        best = max(best, run)
    return best`,
    solution: `def longest_rise(xs):
    dp = []
    for i in range(len(xs)):
        dp.append(1)
        for j in range(i):
            if xs[j] < xs[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp, default=0)`,
    explanation: {
      id: "`dp[i]` adalah panjang terbaik yang berakhir di `xs[i]`. Ia melanjutkan yang terbaik dari semua elemen sebelumnya yang lebih kecil. Kode awal hanya menghitung deretan yang bersebelahan. `max(dp, default=0)` menangani list kosong.",
      en: "`dp[i]` is the best length ending at `xs[i]`. It extends the best one among all smaller earlier elements. The starting code only counts adjacent runs. `max(dp, default=0)` handles an empty list.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longest_rise([3, 1, 4, 2, 5])", expected: "3" },
        { call: "longest_rise([5, 4, 3])", expected: "1" },
        { call: "longest_rise([])", expected: "0", hidden: true },
        { call: "longest_rise([2, 2, 2])", expected: "1", hidden: true },
        { call: "longest_rise([-5, -1, -3, 0])", expected: "3", hidden: true },
        { call: "longest_rise([10, 1, 2, 3])", expected: "3", hidden: true },
        { call: "longest_rise(list(range(40)))", expected: "40", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-zero-start",
    prompt: {
      id: "Program ini seharusnya mencetak jumlah koin paling sedikit untuk membentuk 15 dari koin 4 dan 7. Tiap koin boleh dipakai berkali-kali.",
      en: "This program should print the fewest coins that make 15 from coins of 4 and 7. Each coin may be used many times.",
    },
    code: `coins = [4, 7]
amount = 15
dp = [0] * (amount + 1)
for total in range(1, amount + 1):
    for coin in coins:
        if coin <= total:
            dp[total] = min(dp[total], dp[total - coin] + 1)
print(dp[amount])`,
    choices: [
      {
        prompt: { id: "Apa yang dicetak?", en: "What does it print?" },
        options: [
          { id: "0", en: "0" },
          { id: "3", en: "3" },
          { id: "1", en: "1" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang benar", en: "The right fix" },
        options: [
          { id: "jalankan total dari amount turun ke 1", en: "run total from amount down to 1" },
          { id: "isi sel 1 sampai amount dengan amount + 1", en: "fill cells 1 to amount with amount + 1" },
          { id: "isi dp[0] dengan 1", en: "set dp[0] to 1" },
        ],
      },
    ],
    explanation: {
      id: "Semua sel mulai dari 0, dan 0 selalu lebih kecil daripada \`dp[total - coin] + 1\`, jadi tidak ada sel yang berubah. Untuk minimum, sel yang belum punya jawaban harus mulai dari nilai besar. \`amount + 1\` cukup besar, karena jawaban yang sah paling banyak memakai amount koin. Setelah diperbaiki hasilnya 3 (7 + 4 + 4).",
      en: "Every cell starts at 0, and 0 is always smaller than \`dp[total - coin] + 1\`, so no cell ever changes. For a minimum, a cell without an answer must start at a large value. \`amount + 1\` is large enough, because a real answer uses at most amount coins. After the fix the result is 3 (7 + 4 + 4).",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-exact-fill",
    prompt: predict,
    ...varying(
      [4, 7],
      (int) => {
        const a = int(2, 9);
        return [a, a + int(1, 9)];
      },
      ([a, b]) => ({
        explanation: {
          id: `\`at_most[c]\` boleh menyisakan ruang kosong, sedangkan \`exact[c]\` hanya untuk berat yang pas c. Tanda -1 berarti mustahil dan tidak boleh disambung. Dengan berat 3 dan 4, hanya 0, 3, 4, dan 7 yang bisa pas. Maka \`exact[8]\` tetap -1 walaupun \`at_most[8]\` bernilai ${a + b}.`,
          en: `\`at_most[c]\` may leave empty space, while \`exact[c]\` is only for a weight of exactly c. The mark -1 means impossible and must not be extended. With weights 3 and 4, only 0, 3, 4 and 7 can be filled exactly. So \`exact[8]\` stays -1 even though \`at_most[8]\` is ${a + b}.`,
        },
        task: {
          type: "output",
          code: `items = [(3, ${a}), (4, ${b})]
at_most = [0] * 9
exact = [0] + [-1] * 8
for w, v in items:
    for c in range(8, w - 1, -1):
        at_most[c] = max(at_most[c], at_most[c - w] + v)
        if exact[c - w] >= 0:
            exact[c] = max(exact[c], exact[c - w] + v)
print(*at_most)
print(*exact)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-dynamic-programming-3-orders",
    prompt: predict,
    ...varying(
      [2, 4, 6],
      (int) => {
        const x = int(2, 3);
        return [x, int(x + 1, 5), int(5, 9)];
      },
      ([x, y, total]) => {
        const combos = [1];
        for (let t = 1; t <= total; t++) combos[t] = 0;
        const orders = [...combos];
        for (const coin of [1, x, y]) for (let t = coin; t <= total; t++) combos[t] += combos[t - coin];
        for (let t = 1; t <= total; t++) for (const coin of [1, x, y]) if (coin <= t) orders[t] += orders[t - coin];
        return {
          explanation: {
            id: `Jika koin ada di loop luar, semua pemakaian satu koin selesai sebelum koin berikutnya, sehingga tiap campuran dihitung sekali: ${combos[total]}. Jika total ada di loop luar, setiap koin boleh jadi koin terakhir, sehingga 1 lalu ${x} dan ${x} lalu 1 dihitung terpisah: ${orders[total]}.`,
            en: `With the coins in the outer loop, one coin is finished before the next one starts, so each mix is counted once: ${combos[total]}. With the total in the outer loop, any coin may be the last one, so 1 then ${x} and ${x} then 1 are counted separately: ${orders[total]}.`,
          },
          task: {
            type: "output",
            code: `coins = [1, ${x}, ${y}]
first = [1] + [0] * ${total}
second = [1] + [0] * ${total}
for coin in coins:
    for t in range(coin, ${total + 1}):
        first[t] += first[t - coin]
for t in range(1, ${total + 1}):
    for coin in coins:
        if coin <= t:
            second[t] += second[t - coin]
print(first[${total}])
print(second[${total}])`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-dynamic-programming-3-common-trace",
    prompt: {
      id: "dp[i][j] adalah panjang common subsequence terpanjang dari i karakter pertama a dan j karakter pertama b. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis tabel seperti [[0, 0], [0, 1]].",
      en: "dp[i][j] is the length of the longest common subsequence of the first i characters of a and the first j of b. Fill in the variables right after the given line has run. Write tables like [[0, 0], [0, 1]].",
    },
    explanation: {
      id: "Saat karakternya sama, sel mengambil diagonal kiri atas lalu tambah 1. Saat berbeda, sel menyalin yang lebih besar dari atas atau kiri. Baris tabel akhirnya 0 0 0 0, lalu 0 0 1 1, lalu 0 0 1 2, lalu 0 1 1 2.",
      en: "When the characters match, a cell takes the upper left diagonal plus 1. When they differ, it copies the larger of above and left. The final rows are 0 0 0 0, then 0 0 1 1, then 0 0 1 2, then 0 1 1 2.",
    },
    task: {
      type: "trace",
      code: `a = "ant"
b = "tan"
dp = [[0] * 4 for _ in range(4)]
for i in range(1, 4):
    for j in range(1, 4):
        same = a[i - 1] == b[j - 1]
        dp[i][j] = dp[i - 1][j - 1] + 1 if same else max(dp[i - 1][j], dp[i][j - 1])`,
      checkpoints: [
        { line: 7, visit: 2, variables: ["i", "j", "dp"] },
        { line: 7, visit: 6, variables: ["i", "j", "dp"] },
        { line: 7, visit: 8, variables: ["i", "j", "dp"] },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-which-items",
    prompt: predict,
    ...varying(
      [3, 4, 5],
      (int) => {
        const a = int(3, 6);
        const b = a + int(1, 3);
        return [a, b, b + int(1, a - 1)];
      },
      ([a, b, c]) => ({
        explanation: {
          id: `Baris \`rows[i]\` berisi nilai terbaik memakai i barang pertama. Jika \`rows[i][left]\` berbeda dari baris di atasnya, barang i - 1 pasti diambil, lalu \`left\` berkurang sebesar beratnya. Di sini barang 0 dan 1 bernilai ${a + b}, lebih besar daripada barang 2 yang bernilai ${c}, jadi barang 2 dilewati walaupun nilainya paling besar sendirian.`,
          en: `Row \`rows[i]\` holds the best values using the first i items. If \`rows[i][left]\` differs from the row above, item i - 1 must have been taken, and \`left\` shrinks by its weight. Here items 0 and 1 are worth ${a + b}, more than the ${c} of item 2, so item 2 is skipped although it has the largest value on its own.`,
        },
        task: {
          type: "output",
          code: `weights = [2, 3, 4]
values = [${a}, ${b}, ${c}]
rows = [[0] * 6]
for i in range(3):
    row = rows[i].copy()
    for cap in range(weights[i], 6):
        row[cap] = max(row[cap], rows[i][cap - weights[i]] + values[i])
    rows.append(row)
left = 5
for i in range(3, 0, -1):
    if rows[i][left] != rows[i - 1][left]:
        print(i - 1)
        left -= weights[i - 1]
print(rows[3][5])`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-dynamic-programming-3-two-limits",
    prompt: {
      id: "Knapsack biasa (tiap barang sekali) mendapat aturan baru: setiap barang punya berat dan volume, dan tas punya batas berat W serta batas volume V. Ada n barang.",
      en: "A normal knapsack (each item once) gets a new rule: every item has a weight and a volume, and the bag has a weight limit W and a volume limit V. There are n items.",
    },
    choices: [
      {
        prompt: { id: "State yang cukup (setelah memproses beberapa barang)", en: "A state that is enough (after some items are processed)" },
        options: [
          { id: "best[w + v]: jumlah berat dan volume", en: "best[w + v]: weight and volume added together" },
          { id: "best[w][v]: batas berat dan batas volume", en: "best[w][v]: weight limit and volume limit" },
          { id: "best[w] saja, karena berat paling penting", en: "best[w] only, because weight matters most" },
        ],
      },
      {
        prompt: { id: "Waktu untuk mengisi tabel itu", en: "Time to fill that table" },
        options: [
          { id: "O(n × (W + V))", en: "O(n × (W + V))" },
          { id: "O(W × V)", en: "O(W × V)" },
          { id: "O(n × W × V)", en: "O(n × W × V)" },
        ],
      },
    ],
    explanation: {
      id: "Sisa ruang ditentukan oleh dua angka yang tidak bisa saling menggantikan. Sisa berat 5 dan volume 1 berbeda dari sisa berat 1 dan volume 5, padahal jumlahnya sama. Tiap barang memperbarui sekitar W × V sel, sehingga totalnya O(n × W × V).",
      en: "The room left is set by two numbers that cannot replace each other. Weight 5 and volume 1 left is not the same as weight 1 and volume 5 left, although the sums are equal. Each item updates about W × V cells, so the total is O(n × W × V).",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-count-picks",
    prompt: {
      id: "ways[j] adalah banyaknya cara memilih j huruf pertama target, sesuai urutan, dari huruf word yang sudah dibaca. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 0, 0].",
      en: "ways[j] is the number of ways to pick the first j letters of target, in order, from the letters of word read so far. Fill in the variables right after the given line has run. Write lists like [1, 0, 0].",
    },
    explanation: {
      id: "Saat huruf cocok, cara yang memakainya ditambahkan ke cara yang melewatinya: `ways[j] += ways[j - 1]`. Loop `j` turun agar satu huruf tidak dipakai dua kali. Setelah empat huruf x, `ways` menjadi [1, 4, 6]: ada 6 pasangan.",
      en: "When a letter matches, the ways that use it are added to the ways that skip it: `ways[j] += ways[j - 1]`. The loop over `j` goes down so one letter is not used twice. After four letters x, `ways` is [1, 4, 6]: there are 6 pairs.",
    },
    task: {
      type: "trace",
      code: `word = "xxoxx"
target = "xx"
ways = [1, 0, 0]
for i in range(len(word)):
    for j in range(2, 0, -1):
        if word[i] == target[j - 1]:
            ways[j] += ways[j - 1]`,
      checkpoints: [
        { line: 7, visit: 4, variables: ["i", "j", "ways"] },
        { line: 7, visit: 5, variables: ["i", "j", "ways"] },
        { line: 7, visit: 7, variables: ["i", "j", "ways"] },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-equal-split",
    prompt: {
      id: "can_split(nums) harus mengembalikan True jika semua angka bisa dibagi ke dua kelompok dengan total yang sama, setiap angka masuk tepat satu kelompok. List kosong hasilnya True. Ada paling banyak 50 angka bulat dari 1 sampai 50. Waktunya harus O(banyak angka × total).",
      en: "can_split(nums) must return True when all numbers can be divided into two groups with the same total, each number going into exactly one group. An empty list gives True. There are at most 50 whole numbers from 1 to 50. It must run in O(count of numbers × total).",
    },
    starter: `def can_split(nums):
    return False`,
    solution: `def can_split(nums):
    total = sum(nums)
    if total % 2 != 0:
        return False
    half = total // 2
    can = [True] + [False] * half
    for x in nums:
        for s in range(half, x - 1, -1):
            if can[s - x]:
                can[s] = True
    return can[half]`,
    explanation: {
      id: "Total harus genap, lalu cukup cari satu kelompok bertotal setengahnya. `can[s]` berarti total s bisa dibuat, dan `s` berjalan turun agar tiap angka dipakai sekali. Membagi angka dari yang terbesar ke kelompok yang lebih ringan bisa gagal.",
      en: "The total must be even, and then one group with half of it is enough. `can[s]` means the total s can be made, and `s` goes downward so each number is used once. Handing out numbers from the largest to the lighter group can fail.",
    },
    task: {
      type: "code",
      tests: [
        { call: "can_split([1, 5, 11, 5])", expected: "True" },
        { call: "can_split([3, 3, 2, 2, 2])", expected: "True" },
        { call: "can_split([1, 2, 5])", expected: "False" },
        { call: "can_split([])", expected: "True", hidden: true },
        { call: "can_split([7])", expected: "False", hidden: true },
        { call: "can_split([5, 4, 4, 3, 2, 2])", expected: "True", hidden: true },
        { call: "can_split([2] * 41)", expected: "False", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-3-rod",
    prompt: {
      id: "Sebatang logam sepanjang length dipotong menjadi potongan bulat. prices[i] adalah harga potongan sepanjang i + 1, dan satu panjang boleh dijual berkali-kali. best_price(prices, length) harus mengembalikan total harga terbesar. prices punya 1 sampai 10 harga dari 0 sampai 1000, dan 0 ≤ length ≤ 60. Untuk length 0 hasilnya 0. Waktunya harus O(length × banyak harga). Kode awal salah untuk sebagian input. Perbaiki.",
      en: "A metal rod of the given length is cut into whole pieces. prices[i] is the price of a piece of length i + 1, and one length may be sold many times. best_price(prices, length) must return the largest total price. prices has 1 to 10 prices from 0 to 1000, and 0 ≤ length ≤ 60. For length 0 the result is 0. It must run in O(length × number of prices). The starting code is wrong for some inputs. Fix it.",
    },
    starter: `def best_price(prices, length):
    left = length
    total = 0
    while left > 0:
        pick = 1
        for size in range(2, min(len(prices), left) + 1):
            if prices[size - 1] * pick > prices[pick - 1] * size:
                pick = size
        total += prices[pick - 1]
        left -= pick
    return total`,
    solution: `def best_price(prices, length):
    best = [0]
    for n in range(1, length + 1):
        top = 0
        for size in range(1, min(len(prices), n) + 1):
            top = max(top, best[n - size] + prices[size - 1])
        best.append(top)
    return best[length]`,
    explanation: {
      id: "Kode awal greedy: ia selalu memotong ukuran dengan harga per panjang tertinggi, lalu sisanya bisa bernilai rendah. `best[n]` mencoba setiap ukuran sebagai potongan terakhir dan menambahkan `best[n - size]`. Karena ukuran boleh berulang, tiap panjang boleh memakai semua ukuran.",
      en: "The starting code is greedy: it always cuts the size with the highest price per length, and the rest may then be worth little. `best[n]` tries every size as the last piece and adds `best[n - size]`. Sizes may repeat, so every length may use all of them.",
    },
    task: {
      type: "code",
      tests: [
        { call: "best_price([1, 5, 8, 9], 4)", expected: "10" },
        { call: "best_price([2, 5], 4)", expected: "10" },
        { call: "best_price([1], 0)", expected: "0", hidden: true },
        { call: "best_price([4], 3)", expected: "12", hidden: true },
        { call: "best_price([1, 10, 16], 4)", expected: "20", hidden: true },
        { call: "best_price([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 60)", expected: "60", hidden: true },
      ],
    },
  },
];

export const dynamicProgramming3: LevelContent = {
  lesson: {
    level: "dynamic-programming-3",
    sections: [
      {
        title: { id: "Ambil atau lewati", en: "Take it or leave it" },
        body: {
          id: "Kamu mengemas tas dengan batas berat. Untuk setiap barang ada dua pilihan: bawa, lalu kapasitas berkurang, atau tinggalkan, lalu kapasitas tetap.\n\nMencoba semua kombinasi butuh sekitar 2^n langkah. Dynamic programming menyimpan hasil terbaik untuk setiap kapasitas, sehingga kombinasi yang berujung pada keadaan sama tidak dihitung ulang.\n\nPola ambil atau lewati muncul juga pada dua teks: pakai karakter ini, atau lewati.\n\nGreedy sering menggoda di sini, misalnya selalu mengambil barang dengan nilai per berat tertinggi. Cara itu bisa menyisakan ruang kosong yang terbuang. Dynamic programming membandingkan kedua pilihan untuk setiap keadaan, sehingga tidak perlu menebak di awal.\n\nJawaban setiap keadaan adalah yang terbaik dari pilihan-pilihannya.",
          en: "You pack a bag with a weight limit. Each item has two options: carry it, and the capacity shrinks, or leave it, and the capacity stays.\n\nTrying every combination takes about 2^n steps. Dynamic programming stores the best result for each capacity, so combinations that lead to the same situation are not computed again.\n\nThe take-or-skip pattern also appears with two texts: use this character, or skip it.\n\nGreedy is tempting here, for example always taking the item with the highest value per weight. That can leave wasted empty space. Dynamic programming compares both options for every situation, so there is no need to guess early.\n\nThe answer for each situation is the best of its options.",
        },
      },
      {
        title: { id: "Knapsack dengan satu list", en: "Knapsack with one list" },
        body: {
          id: "State: `best[cap]` adalah nilai terbesar dengan kapasitas cap, memakai barang yang sudah diproses.\n\nTransition untuk satu barang: bandingkan `best[cap]` (lewati) dengan `best[cap - weight] + value` (ambil).\n\nArah loop sangat penting. Jika setiap barang hanya boleh sekali, jalankan cap dari besar ke kecil, agar nilai yang dibaca belum memakai barang ini. Jika barang boleh berulang, jalankan dari kecil ke besar. `range(5, weight - 1, -1)` turun dari 5 sampai `weight`.\n\nProgram di bawah punya barang (berat 2, nilai 4) dan (berat 3, nilai 7). Setelah barang pertama, tabelnya 0 0 4 4 4 4. Barang kedua mengubahnya menjadi 0 0 4 7 7 11.",
          en: "State: `best[cap]` is the largest value with capacity cap, using the items processed so far.\n\nTransition for one item: compare `best[cap]` (skip) with `best[cap - weight] + value` (take).\n\nThe loop direction matters a lot. If each item may be used once, run cap from high to low, so the value you read does not use this item yet. If items may repeat, run from low to high. `range(5, weight - 1, -1)` counts down from 5 to `weight`.\n\nThe program below has items (weight 2, value 4) and (weight 3, value 7). After the first item the table is 0 0 4 4 4 4. The second turns it into 0 0 4 7 7 11.",
        },
        code: `items = [(2, 4), (3, 7)]
best = [0] * 6
for weight, value in items:
    for cap in range(5, weight - 1, -1):
        best[cap] = max(best[cap], best[cap - weight] + value)
    print(*best)`,
      },
      {
        title: { id: "Subsequence pada dua teks", en: "Subsequences of two texts" },
        body: {
          id: "Subsequence mengambil karakter sesuai urutan, boleh melompat. Substring harus bersambung.\n\nUntuk common subsequence terpanjang, `dp[i][j]` melihat i karakter pertama teks A dan j karakter pertama teks B. Jika karakter terakhirnya sama, hasilnya `dp[i - 1][j - 1] + 1`. Jika berbeda, ambil yang lebih besar dari `dp[i - 1][j]` dan `dp[i][j - 1]`.\n\nBaris 0 dan kolom 0 bernilai 0, karena teks kosong tidak punya kesamaan.",
          en: "A subsequence takes characters in order and may skip. A substring must be contiguous.\n\nFor the longest common subsequence, `dp[i][j]` looks at the first i characters of text A and the first j of text B. If their last characters match, the result is `dp[i - 1][j - 1] + 1`. If not, take the larger of `dp[i - 1][j]` and `dp[i][j - 1]`.\n\nRow 0 and column 0 are 0, because an empty text shares nothing.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tulis dulu pilihan di satu langkah, lalu state yang cukup untuk membedakan keadaan.\n\nCek apakah sesuatu boleh dipakai ulang, karena itu menentukan arah loop. Untuk mencari minimum, isi state yang mustahil dengan `float(\"inf\")`, bukan 0.\n\nBiaya knapsack adalah jumlah barang kali kapasitas. Kapasitas yang sangat besar membuat tabelnya mahal walaupun barangnya sedikit.",
          en: "First write down the choices in one step, then a state that is enough to tell situations apart.\n\nCheck whether something may be reused, because that decides the loop direction. When looking for a minimum, fill impossible states with `float(\"inf\")`, not 0.\n\nKnapsack cost is the number of items times the capacity. A very large capacity makes the table expensive even with few items.",
        },
      },
    ],
  },
  questions,
};

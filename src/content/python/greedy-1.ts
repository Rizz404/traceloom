import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "greedy-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

const questions: Question[] = [
  {
    ...base,
    id: "python-greedy-1-coins",
    prompt: predict,
    explanation: {
      id: "Greedy mengambil koin terbesar sebanyak mungkin, lalu pindah ke koin berikutnya. 89 = 3x25 + 1x10 + 0x5 + 4x1. Koin 5 tetap dicetak dengan jumlah 0, karena sisa 4 lebih kecil dari 5.",
      en: "Greedy takes as many of the largest coin as it can, then moves to the next coin. 89 = 3x25 + 1x10 + 0x5 + 4x1. The coin 5 is still printed with a count of 0, because the 4 left is smaller than 5.",
    },
    task: {
      type: "output",
      code: `rest = 89
for coin in [25, 10, 5, 1]:
    count = rest // coin
    print(coin, count)
    rest -= count * coin`,
    },
  },
  {
    ...base,
    id: "python-greedy-1-counterexample",
    prompt: {
      id: "Koin yang tersedia bernilai 6, 5, dan 1, masing-masing tanpa batas. Untuk jumlah 10, greedy selalu mengambil koin terbesar yang masih muat. Berapa koin yang dipakai greedy, dan berapa koin paling sedikit yang mungkin?",
      en: "The coins are worth 6, 5 and 1, each without limit. For the amount 10, greedy always takes the largest coin that still fits. How many coins does greedy use, and what is the fewest possible?",
    },
    choices: [
      {
        prompt: { id: "Greedy dan paling sedikit", en: "Greedy and fewest" },
        options: [
          { id: "Greedy 2, paling sedikit 2", en: "Greedy 2, fewest 2" },
          { id: "Greedy 5, paling sedikit 5", en: "Greedy 5, fewest 5" },
          { id: "Greedy 5, paling sedikit 2", en: "Greedy 5, fewest 2" },
          { id: "Greedy 10, paling sedikit 2", en: "Greedy 10, fewest 2" },
        ],
      },
    ],
    explanation: {
      id: "Greedy mengambil 6, lalu 1 sebanyak empat kali, jadi 5 koin. Padahal 5 + 5 hanya 2 koin. Pilihan yang terbaik saat ini tidak selalu menghasilkan jawaban terbaik secara keseluruhan.",
      en: "Greedy takes 6, then 1 four times, so 5 coins. But 5 + 5 is only 2 coins. The best choice right now does not always lead to the best answer overall.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-greedy-1-cheapest",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setelah `sort()`, harga menjadi 2, 4, 6, 9. Tiga barang pertama menghabiskan 12, menyisakan 1. Barang berharga 9 tidak muat, dan `break` menghentikan loop.",
      en: "After `sort()`, the prices are 2, 4, 6, 9. The first three items cost 12 and leave 1. The item priced 9 does not fit, and `break` ends the loop.",
    },
    task: {
      type: "trace",
      code: `prices = [6, 2, 9, 4]
prices.sort()
money = 13
bought = 0
for price in prices:
    if price > money:
        break
    money -= price
    bought += 1
print(bought)`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["price", "money", "bought"] },
        { line: 9, visit: 3, variables: ["price", "money", "bought"] },
      ],
    },
  },
  {
    ...base,
    id: "python-greedy-1-ratio-fails",
    prompt: predict,
    explanation: {
      id: "Setiap barang adalah (nama, berat, nilai). Barang A punya nilai per berat tertinggi, jadi diambil dulu. Sisa kapasitas 3 tidak cukup untuk B atau C. Total 42, padahal B + C bernilai 50, sehingga greedy gagal saat barang harus diambil utuh.",
      en: "Every item is (name, weight, value). Item A has the highest value per weight, so it is taken first. The remaining capacity 3 is too small for B or C. The total is 42, while B + C are worth 50, so greedy fails when items must be taken whole.",
    },
    task: {
      type: "output",
      code: `items = [("B", 5, 25), ("A", 7, 42), ("C", 5, 25)]
items.sort(key=lambda item: item[2] / item[1], reverse=True)
room = 10
total = 0
for name, weight, value in items:
    if weight > room:
        continue
    print(name)
    room -= weight
    total += value
print(total, room)`,
    },
  },
  {
    ...base,
    id: "python-greedy-1-coin-cost",
    prompt: {
      id: "work(n) membayar jumlah n dengan koin 4 dan 1, koin terbesar dulu. Hitung hanya pemanggilan print(), yaitu satu per koin. Berapa jumlahnya untuk n = 15, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) pays the amount n with coins 4 and 1, largest coin first. Count only the print() calls, one per coin. How many are there for n = 15, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada floor(n / 4) koin 4 dan n - 4 x floor(n / 4) koin 1. Jumlahnya n - 3 x floor(n / 4). Nilainya naik turun, tetapi secara keseluruhan tumbuh linear, kira-kira n / 4.",
      en: "There are floor(n / 4) coins of 4 and n - 4 x floor(n / 4) coins of 1. The total is n - 3 x floor(n / 4). The value goes up and down, but overall it grows linearly, about n / 4.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    rest = n
    for coin in [4, 1]:
        while rest >= coin:
            print("coin", coin)
            rest -= coin`,
      call: "work(n)",
      n: 15,
      formula: "n-3*floor(n/4)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "python-greedy-1-fill-bag",
    version: 2,
    prompt: {
      id: "Sebuah tas memuat capacity kg. Setiap elemen goods adalah [harga_per_kg, kg], dengan angka bulat tidak negatif. Kamu boleh mengambil sebagian dari sebuah barang, dalam kg bulat. Tulis best_value(goods, capacity) yang mengembalikan nilai total terbesar yang bisa dibawa. Tas boleh tidak penuh.",
      en: "A bag holds capacity kg. Every element of goods is [price_per_kg, kg], with whole numbers that are not negative. You may take part of an item, in whole kg. Write best_value(goods, capacity), which returns the largest total value you can carry. The bag does not have to be full.",
    },
    starter: `def best_value(goods, capacity):
    pass`,
    solution: `def best_value(goods, capacity):
    room = capacity
    total = 0
    for price, kg in sorted(goods, reverse=True):
        take = min(kg, room)
        total += take * price
        room -= take
    return total`,
    explanation: {
      id: "Ambil harga per kg tertinggi lebih dulu. Karena barang boleh dipecah, menukar 1 kg murah dengan 1 kg mahal tidak pernah merugikan, jadi greedy di sini benar. `sorted(goods, reverse=True)` mengurutkan menurut elemen pertama, yaitu harga per kg.",
      en: "Take the highest price per kg first. Because items can be split, swapping 1 kg of a cheap one for 1 kg of an expensive one never hurts, so greedy is correct here. `sorted(goods, reverse=True)` sorts by the first element, which is the price per kg.",
    },
    task: {
      type: "code",
      tests: [
        { call: "best_value([[2, 5], [8, 3], [4, 4]], 6)", expected: "36" },
        { call: "best_value([[3, 2]], 10)", expected: "6" },
        { call: "best_value([], 5)", expected: "0", hidden: true },
        { call: "best_value([[9, 4]], 0)", expected: "0", hidden: true },
        { call: "best_value([[5, 2], [5, 2], [1, 9]], 5)", expected: "21", hidden: true },
        { call: "best_value([[1, 1], [10, 0], [6, 8]], 3)", expected: "18", hidden: true },
        { call: "best_value([[2, 20], [10, 1]], 1)", expected: "10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-greedy-1-skip-and-continue",
    prompt: predict,
    ...varying(
      [23, 17, 7, 2, 1],
      (int) => [int(20, 24), int(15, 18), int(7, 9), int(2, 3), int(0, 1)],
      ([big, mid, small, tiny, extra]) => ({
        explanation: {
          id: `Harga diperiksa dari yang termahal. ${big} muat, ${mid} tidak muat karena sisa uang hanya ${small + tiny + extra}, lalu \`continue\` melompatinya. Loop tidak berhenti, jadi ${small} dan ${tiny} masih dibeli. Kesalahan umum adalah berhenti di barang pertama yang tidak muat.`,
          en: `Prices are checked from the most expensive. ${big} fits, ${mid} does not because only ${small + tiny + extra} is left, so \`continue\` skips it. The loop does not stop, so ${small} and ${tiny} are still bought. A common mistake is to stop at the first item that does not fit.`,
        },
        task: {
          type: "output",
          code: `prices = [${small}, ${big}, ${tiny}, ${mid}]
money = ${big + small + tiny + extra}
for price in sorted(prices, reverse=True):
    if price > money:
        continue
    money -= price
    print(price)
print("left", money)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-greedy-1-largest-number",
    prompt: predict,
    ...varying(
      [2, 6, 9, 4],
      (int) => [int(1, 2), int(5, 6), int(7, 9), int(3, 4)],
      ([d, b, a, c]) => ({
        explanation: {
          id: `Dengan \`reverse=True\` urutannya ${a}, ${b}, ${c}, ${d}. Setiap putaran menggeser hasil satu tempat (dikali 10) lalu menambah digit. Digit terbesar menempati tempat ribuan, yang nilainya paling besar, jadi hasil akhirnya ${a}${b}${c}${d}.`,
          en: `With \`reverse=True\` the order is ${a}, ${b}, ${c}, ${d}. Every round shifts the result one place (times 10) and adds a digit. The largest digit gets the thousands place, which is worth the most, so the final result is ${a}${b}${c}${d}.`,
        },
        task: {
          type: "output",
          code: `digits = [${d}, ${b}, ${a}, ${c}]
digits.sort(reverse=True)
best = 0
for digit in digits:
    best = best * 10 + digit
    print(best)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-greedy-1-limited-coins",
    prompt: predict,
    ...varying(
      [2, 3, 2, 3],
      (int) => [int(1, 3), int(2, 3), int(2, 3), int(1, 4)],
      ([x, y, z, extra]) => {
        const amount = 20 * x + 10 * y + 5 * z + extra;
        return {
          explanation: {
            id: `Jumlah koin 20 yang muat adalah ${Math.floor(amount / 20)}, tetapi stoknya hanya ${x}, jadi \`min\` memilih ${x}. Hal yang sama terjadi pada koin 10. Sisa ${extra} tidak bisa dibayar karena tidak ada koin yang lebih kecil dari 5.`,
            en: `${Math.floor(amount / 20)} coins of 20 would fit, but only ${x} are in stock, so \`min\` picks ${x}. The same happens with the 10. The remaining ${extra} cannot be paid because no coin is smaller than 5.`,
          },
          task: {
            type: "output",
            code: `coins = [20, 10, 5]
stock = [${x}, ${y}, ${z}]
rest = ${amount}
for i in range(len(coins)):
    used = min(rest // coins[i], stock[i])
    rest -= used * coins[i]
    print(coins[i], used)
print("left", rest)`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-greedy-1-flip-signs",
    prompt: {
      id: "Program ini harus membalik tanda tepat k kali agar jumlah elemen sebesar mungkin. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
      en: "This program must flip a sign exactly k times so that the sum of the elements is as large as possible. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
    },
    ...varying(
      [2, 9, 10, 5],
      (int) => [int(1, 2), int(6, 9), int(10, 12), int(3, 5)],
      ([c, a, d, b]) => ({
        explanation: {
          id: `Dua angka paling negatif dibalik dulu karena tambahannya paling besar. Masih ada 1 balikan yang wajib dipakai. Setelah diurutkan lagi, angka terkecil adalah ${c}, jadi dialah yang dikorbankan menjadi -${c}.`,
          en: `The two most negative numbers are flipped first because they gain the most. One flip is still required. After sorting again the smallest number is ${c}, so that one is given up and becomes -${c}.`,
        },
        task: {
          type: "trace",
          code: `nums = [-${b}, ${d}, -${a}, ${c}]
nums.sort()
k = 3
for i in range(len(nums)):
    if k > 0 and nums[i] < 0:
        nums[i] = -nums[i]
        k -= 1
nums.sort()
if k % 2 == 1:
    nums[0] = -nums[0]`,
          checkpoints: [
            { line: 7, visit: 2, variables: ["k", "nums"] },
            { line: 10, visit: 1, variables: ["k", "nums"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-greedy-1-cookies",
    prompt: {
      id: "Setiap anak mau satu kue yang ukurannya minimal sebesar angka di greed. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Every child wants one cookie at least as large as their number in greed. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Kue dicoba dari yang terkecil untuk anak yang permintaannya paling kecil. Kue 2 terlalu kecil. Kue 4 untuk anak yang minta 3 dan kue 5 untuk yang minta 5. Kue 7 terlalu kecil untuk yang minta 8, jadi anak itu mendapat kue 9. Dengan begitu kue besar tidak terbuang untuk anak yang mudah puas.",
      en: "Cookies are tried from the smallest for the child who asks the least. Cookie 2 is too small. Cookie 4 goes to the child who wants 3 and cookie 5 to the one who wants 5. Cookie 7 is too small for the one who wants 8, so that child gets cookie 9. This way large cookies are not wasted on children who are easy to please.",
    },
    task: {
      type: "trace",
      code: `greed = [5, 8, 3]
cookies = [7, 2, 9, 5, 4]
greed.sort()
cookies.sort()
child = 0
for size in cookies:
    if child < len(greed) and size >= greed[child]:
        child += 1
print(child)`,
      checkpoints: [
        { line: 8, visit: 2, variables: ["size", "child"] },
        { line: 8, visit: 3, variables: ["size", "child"] },
      ],
    },
  },
  {
    ...base,
    id: "python-greedy-1-waiting-time",
    prompt: {
      id: "Satu mesin mengerjakan tiga tugas satu per satu, dengan durasi 9, 2, dan 4. Waktu tunggu sebuah tugas adalah lamanya sampai tugas itu mulai. Berapa total waktu tunggu jika dikerjakan sesuai urutan itu, dan berapa total paling kecil yang mungkin?",
      en: "One machine runs three tasks one by one, lasting 9, 2 and 4. The waiting time of a task is how long it takes until it starts. What is the total waiting time in that order, and what is the smallest total possible?",
    },
    choices: [
      {
        prompt: { id: "Sesuai urutan 9, 2, 4", en: "In the order 9, 2, 4" },
        options: [
          { id: "20", en: "20" },
          { id: "15", en: "15" },
          { id: "35", en: "35" },
        ],
      },
      {
        prompt: { id: "Total paling kecil", en: "Smallest total" },
        options: [
          { id: "15", en: "15" },
          { id: "23", en: "23" },
          { id: "8", en: "8" },
        ],
      },
    ],
    explanation: {
      id: "Urutan 9, 2, 4 memberi 0 + 9 + 11 = 20. Tugas terpendek dulu (2, 4, 9) memberi 0 + 2 + 6 = 8. Durasi tugas pertama ditunggu oleh semua tugas sesudahnya, jadi yang pendek harus di depan.",
      en: "The order 9, 2, 4 gives 0 + 9 + 11 = 20. Shortest first (2, 4, 9) gives 0 + 2 + 6 = 8. Every later task waits for the duration of the first one, so short tasks go first.",
    },
    task: { type: "choice", answers: [0, 2] },
  },
  {
    ...base,
    id: "python-greedy-1-which-key",
    prompt: {
      id: "Tas memuat 12 kg dan barang boleh diambil sebagian. X bernilai 72 (12 kg), Y bernilai 60 (6 kg), Z bernilai 48 (6 kg). Berapa nilai yang didapat oleh dua aturan greedy ini?",
      en: "A bag holds 12 kg and items may be taken in part. X is worth 72 (12 kg), Y is worth 60 (6 kg), Z is worth 48 (6 kg). What value do these two greedy rules get?",
    },
    choices: [
      {
        prompt: { id: "Nilai barang tertinggi dulu", en: "Highest item value first" },
        options: [
          { id: "108", en: "108" },
          { id: "72", en: "72" },
          { id: "132", en: "132" },
        ],
      },
      {
        prompt: { id: "Nilai per kg tertinggi dulu", en: "Highest value per kg first" },
        options: [
          { id: "108", en: "108" },
          { id: "72", en: "72" },
          { id: "180", en: "180" },
        ],
      },
    ],
    explanation: {
      id: "X bernilai paling besar, tetapi memenuhi tas dan hanya memberi 6 per kg. Aturan per kg mengambil Y (10 per kg) dan Z (8 per kg), jadi 108. Aturan greedy bergantung pada ukuran yang dipakai untuk mengurutkan.",
      en: "X is worth the most, but it fills the bag and gives only 6 per kg. The per kg rule takes Y (10 per kg) and Z (8 per kg), so 108. A greedy rule depends on the measure you sort by.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "python-greedy-1-boats",
    prompt: {
      id: "Setiap perahu memuat paling banyak 2 orang dengan total berat paling banyak limit. Setiap berat di weights bulat positif dan tidak melebihi limit. Tulis fewest_boats(weights, limit) yang mengembalikan banyaknya perahu paling sedikit untuk membawa semua orang. List kosong menghasilkan 0.",
      en: "Each boat carries at most 2 people with a total weight of at most limit. Every weight in weights is a positive whole number and not above limit. Write fewest_boats(weights, limit), which returns the smallest number of boats that carries everyone. An empty list gives 0.",
    },
    starter: `def fewest_boats(weights, limit):
    pass`,
    solution: `def fewest_boats(weights, limit):
    ordered = sorted(weights)
    light = 0
    heavy = len(ordered) - 1
    boats = 0
    while light <= heavy:
        if light < heavy and ordered[light] + ordered[heavy] <= limit:
            light += 1
        heavy -= 1
        boats += 1
    return boats`,
    explanation: {
      id: "Urutkan, lalu orang terberat selalu naik. Ajak orang paling ringan jika muat. Jika yang paling ringan saja tidak muat, tidak ada orang lain yang muat. Memasangkan orang yang bersebelahan setelah diurutkan sering membuang perahu.",
      en: "Sort, then the heaviest person always boards. Add the lightest person if they fit. If even the lightest does not fit, nobody else does. Pairing neighbors after sorting often wastes boats.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewest_boats([2, 3, 4, 5], 7)", expected: "2" },
        { call: "fewest_boats([6, 8, 6, 7], 8)", expected: "4" },
        { call: "fewest_boats([], 5)", expected: "0", hidden: true },
        { call: "fewest_boats([8], 8)", expected: "1", hidden: true },
        { call: "fewest_boats([3, 3, 3], 6)", expected: "2", hidden: true },
        { call: "fewest_boats([7, 2, 7, 2, 7], 9)", expected: "3", hidden: true },
        { call: "fewest_boats([5, 3, 2, 4], 7)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-greedy-1-pairing-bug",
    prompt: {
      id: "prices dan counts sama panjang, berisi angka bulat tidak negatif. Setiap jumlah barang dipasangkan dengan tepat satu harga, dan best_total harus mengembalikan total harga × jumlah yang sebesar mungkin. List kosong menghasilkan 0. Kode ini salah. Cari dan perbaiki.",
      en: "prices and counts have the same length and hold whole numbers that are not negative. Every count is matched with exactly one price, and best_total must return the largest possible total of price × count. Empty lists give 0. This code is wrong. Find and fix the bug.",
    },
    starter: `def best_total(prices, counts):
    p = sorted(prices)
    c = sorted(counts, reverse=True)
    total = 0
    for i in range(len(p)):
        total += p[i] * c[i]
    return total`,
    solution: `def best_total(prices, counts):
    p = sorted(prices)
    c = sorted(counts)
    total = 0
    for i in range(len(p)):
        total += p[i] * c[i]
    return total`,
    explanation: {
      id: "Harga terbesar harus bertemu jumlah terbesar, jadi kedua list diurutkan ke arah yang sama. Kalau dua pasangan bersilangan, menukarnya tidak pernah mengurangi total. Itu exchange argument untuk aturan ini.",
      en: "The largest price must meet the largest count, so both lists are sorted in the same direction. If two pairs are crossed, swapping them never lowers the total. That is the exchange argument for this rule.",
    },
    task: {
      type: "code",
      tests: [
        { call: "best_total([6, 2, 4], [1, 5, 3])", expected: "44" },
        { call: "best_total([8], [3])", expected: "24" },
        { call: "best_total([], [])", expected: "0", hidden: true },
        { call: "best_total([5, 5], [0, 7])", expected: "35", hidden: true },
        { call: "best_total([9, 1, 1], [1, 9, 1])", expected: "83", hidden: true },
      ],
    },
  },
];

export const greedy1: LevelContent = {
  lesson: {
    level: "greedy-1",
    sections: [
      {
        title: { id: "Pilih yang terbaik sekarang", en: "Take the best for now" },
        body: {
          id: "Bayangkan kasir yang menyiapkan uang kembalian. Ia mengambil pecahan terbesar yang masih muat, lalu mengulanginya untuk sisanya. Ia tidak pernah kembali mengubah pilihan.\n\nItulah greedy. Di setiap langkah, algoritma mengambil pilihan yang terlihat paling baik saat ini, memperbarui sisa masalah, lalu lanjut.\n\nCirinya sederhana dan cepat. Biasanya data diurutkan dulu, lalu dilewati sekali. Totalnya O(n log n) karena pengurutan.",
          en: "Picture a cashier preparing change. They take the largest note or coin that still fits, then repeat for the rest. They never go back to change a choice.\n\nThat is greedy. At every step the algorithm takes the choice that looks best right now, updates what is left of the problem, and moves on.\n\nIt is simple and fast. Usually you sort the data first and then pass over it once. The total is O(n log n) because of the sorting.",
        },
      },
      {
        title: { id: "Contoh trace: kembalian", en: "Worked trace: change" },
        body: {
          id: "Program membayar 38 dengan koin 20, 10, 5, dan 1.\n\nKoin 20 muat sekali, sisa 18. Koin 10 muat sekali, sisa 8. Koin 5 muat sekali, sisa 3. Koin 1 dipakai tiga kali, sisa 0.\n\nBaris 7 mencetak koin satu per satu, lalu baris 8 mencetak `6` sebagai jumlah koin.",
          en: "The program pays 38 with coins 20, 10, 5 and 1.\n\nThe 20 fits once, leaving 18. The 10 fits once, leaving 8. The 5 fits once, leaving 3. The 1 is used three times, leaving 0.\n\nLine 7 prints the coins one by one, then line 8 prints `6` as the number of coins.",
        },
        code: `rest = 38
used = 0
for coin in [20, 10, 5, 1]:
    while rest >= coin:
        rest -= coin
        used += 1
        print(coin)
print(used)`,
      },
      {
        title: { id: "Greedy tidak selalu benar", en: "Greedy is not always right" },
        body: {
          id: "Ganti koinnya menjadi 4, 3, dan 1, lalu bayar 6. Greedy mengambil 4, 1, 1. Jawaban terbaik adalah 3, 3. Satu contoh seperti ini sudah cukup untuk membuktikan sebuah aturan greedy salah.\n\nSebaliknya, mencoba beberapa contoh yang berhasil tidak membuktikan aturan itu benar. Kamu butuh alasan yang berlaku untuk semua input, biasanya dengan menunjukkan bahwa pilihan greedy bisa ditukar ke dalam jawaban optimal tanpa merugikan.\n\nBarang yang boleh dipecah cocok untuk greedy. Barang yang harus utuh sering tidak cocok, karena sisa ruang bisa terbuang.",
          en: "Change the coins to 4, 3 and 1, then pay 6. Greedy takes 4, 1, 1. The best answer is 3, 3. One example like this is enough to prove a greedy rule wrong.\n\nIn contrast, a few examples that work do not prove a rule right. You need a reason that holds for every input, usually by showing that the greedy choice can be swapped into an optimal answer without making it worse.\n\nItems that can be split suit greedy. Items that must stay whole often do not, because room can be left over.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tanyakan tiga hal sebelum memakai greedy. Apa yang dipilih di setiap langkah? Berdasarkan urutan apa? Kenapa pilihan itu tidak pernah merusak jawaban akhir? Coba cari contoh yang mematahkan aturanmu, terutama input kecil dengan nilai yang hampir sama. Kalau tidak bisa menjawab pertanyaan ketiga, mungkin kamu perlu cara lain yang memeriksa lebih banyak kemungkinan.\n\nContoh lain adalah membeli barang sebanyak mungkin dengan uang terbatas. Setiap barang dihitung satu, jadi yang termurah diambil lebih dulu. Begitu barang termurah berikutnya tidak muat, semua barang yang lebih mahal juga tidak muat, sehingga kamu boleh berhenti dengan `break`.\n\nUntuk urutan, `sorted(data)` membuat list baru, sedangkan `data.sort()` mengubah list aslinya. Argumen `key` menentukan nilai yang dibandingkan.",
          en: "Ask three things before you use greedy. What do you pick at each step? By which order? Why does that pick never ruin the final answer? Try to find an example that breaks your rule, especially small inputs with values that are close together. If you cannot answer the third question, you may need another method that checks more possibilities.\n\nAnother example is buying as many items as possible with limited money. Every item counts as one, so the cheapest goes first. Once the next cheapest item does not fit, no more expensive item fits either, so you may stop with `break`.\n\nFor the order, `sorted(data)` builds a new list, while `data.sort()` changes the original list. The `key` argument decides which value is compared.",
        },
      },
    ],
  },
  questions,
};

import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "dynamic-programming-3" };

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
        { call: "longest_rise(list(range(40)))", expected: "40", hidden: true },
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

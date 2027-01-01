import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "dynamic-programming-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

const questions: Question[] = [
  {
    ...base,
    id: "python-dynamic-programming-1-fill",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "Fill in the variables right after the given line has run. Write lists like [1, 2].",
    },
    explanation: {
      id: "Setiap isi baru adalah isi sebelumnya ditambah dua kali isi dua langkah ke belakang. Hasilnya 5, 7, 17, lalu 31. Kesalahan umum adalah lupa mengalikan 2, atau menukar `dp[i - 1]` dengan `dp[i - 2]`.",
      en: "Each new entry is the previous one plus twice the one two steps back. The results are 5, 7, 17 and then 31. Common mistakes are forgetting the factor of 2, or swapping `dp[i - 1]` and `dp[i - 2]`.",
    },
    task: {
      type: "trace",
      code: `dp = [2, 1]
for i in range(2, 6):
    dp.append(dp[i - 1] + 2 * dp[i - 2])`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["i", "dp"] },
        { line: 3, visit: 2, variables: ["i", "dp"] },
        { line: 3, visit: 4, variables: ["i", "dp"] },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-transition",
    prompt: {
      id: "Kamu naik tangga dengan langkah 1, 2, atau 3 anak tangga. dp[i] adalah banyaknya cara mencapai anak tangga i (urutan langkah penting), dengan dp[0] = 1 dan indeks negatif dianggap bernilai 0.",
      en: "You climb stairs taking 1, 2 or 3 steps at a time. dp[i] is the number of ways to reach step i (the order of moves matters), with dp[0] = 1 and negative indexes counting as 0.",
    },
    choices: [
      {
        prompt: { id: "Transition untuk i ≥ 1", en: "Transition for i ≥ 1" },
        options: [
          { id: "dp[i - 1] + 3", en: "dp[i - 1] + 3" },
          { id: "dp[i - 1] + dp[i - 2] + dp[i - 3]", en: "dp[i - 1] + dp[i - 2] + dp[i - 3]" },
          { id: "3 * dp[i - 1]", en: "3 * dp[i - 1]" },
        ],
      },
      {
        prompt: { id: "Nilai dp[5]", en: "Value of dp[5]" },
        options: [
          { id: "13", en: "13" },
          { id: "8", en: "8" },
          { id: "15", en: "15" },
        ],
      },
    ],
    explanation: {
      id: "Langkah terakhir panjangnya 1, 2, atau 3, jadi jumlahkan cara mencapai i - 1, i - 2, dan i - 3. Nilainya 1, 1, 2, 4, 7, 13, sehingga dp[5] = 13. Di kode Python, indeks negatif membaca dari belakang list, jadi periksa dulu apakah indeksnya tidak negatif.",
      en: "The last move has length 1, 2 or 3, so add the ways to reach i - 1, i - 2 and i - 3. The values are 1, 1, 2, 4, 7, 13, so dp[5] = 13. In Python code, a negative index reads from the end of the list, so check first that the index is not negative.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-stones",
    prompt: {
      id: "Kamu berdiri di batu pertama dan harus sampai ke batu terakhir. Setiap lompatan maju 1 atau 2 batu. Kamu membayar cost setiap batu yang kamu injak, termasuk batu pertama dan terakhir. min_cost(cost) harus mengembalikan total termurah, atau 0 untuk list kosong. cost boleh negatif. Waktunya harus O(n).",
      en: "You stand on the first stone and must reach the last one. Each jump moves 1 or 2 stones forward. You pay the cost of every stone you stand on, including the first and the last. min_cost(cost) must return the cheapest total, or 0 for an empty list. Costs may be negative. It must run in O(n).",
    },
    starter: `def min_cost(cost):
    return 0`,
    solution: `def min_cost(cost):
    if not cost:
        return 0
    dp = [cost[0]]
    for i in range(1, len(cost)):
        before = min(dp[i - 1], dp[i - 2]) if i >= 2 else dp[i - 1]
        dp.append(before + cost[i])
    return dp[-1]`,
    explanation: {
      id: "State `dp[i]` adalah biaya termurah untuk berdiri di batu i. Kamu datang dari i - 1 atau i - 2, jadi ambil yang lebih murah lalu tambah `cost[i]`. Memilih batu termurah berikutnya secara serakah bisa salah.",
      en: "The state `dp[i]` is the cheapest cost to stand on stone i. You came from i - 1 or i - 2, so take the cheaper one and add `cost[i]`. Greedily picking the cheapest next stone can be wrong.",
    },
    task: {
      type: "code",
      tests: [
        { call: "min_cost([2, 50, 2, 2])", expected: "6" },
        { call: "min_cost([6, 1, 2])", expected: "8" },
        { call: "min_cost([])", expected: "0", hidden: true },
        { call: "min_cost([4])", expected: "4", hidden: true },
        { call: "min_cost([3, -2, 5])", expected: "6", hidden: true },
        { call: "min_cost([1] * 60)", expected: "31", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-skip-neighbor",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "`take` adalah nilai jika koin i diambil, sehingga tetangganya dilewati. `dp[i]` memilih yang lebih besar antara `take` dan `dp[i - 1]`. Pada i = 2 nilai lama 8 menang atas `take` 7. Baris terakhir mencetak seluruh list.",
      en: "`take` is the value if coin i is taken, which skips its neighbor. `dp[i]` keeps the larger of `take` and `dp[i - 1]`. At i = 2 the old value 8 beats `take`, which is 7. The last line prints the whole list.",
    },
    task: {
      type: "output",
      code: `coins = [5, 8, 2, 10]
dp = [coins[0], max(coins[0], coins[1])]
for i in range(2, len(coins)):
    take = dp[i - 2] + coins[i]
    dp.append(max(dp[i - 1], take))
    print(i, take, dp[i])
print(dp)`,
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-table-cost",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 11, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once. How many are there for n = 11, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Loop luar mengisi state 2 sampai n, yaitu n - 1 state. Tiap state melihat dua pendahulu. Totalnya 2n - 2, linear, karena banyak transition per state tetap.",
      en: "The outer loop fills states 2 to n, which is n - 1 states. Each state looks at two predecessors. The total is 2n - 2, linear, because the number of transitions per state is fixed.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    dp = [1, 1]
    for i in range(2, n + 1):
        dp.append(0)
        for back in [1, 2]:
            print(i, back)
            dp[i] += dp[i - back]`,
      call: "work(n)",
      n: 11,
      formula: "2n - 2",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-broken-steps",
    prompt: {
      id: "Kamu mulai di anak tangga 0 dan naik ke anak tangga n dengan langkah 1 atau 2. Anak tangga yang ada di broken tidak boleh diinjak. ways(n, broken) harus mengembalikan banyaknya cara (urutan langkah penting). 0 ≤ n ≤ 60, broken berisi nomor dari 1 sampai n. Untuk n = 0 hasilnya 1. Waktunya harus polynomial, bukan mencoba setiap jalur.",
      en: "You start at step 0 and climb to step n taking 1 or 2 steps at a time. Steps listed in broken must not be stepped on. ways(n, broken) must return the number of ways (the order of moves matters). 0 ≤ n ≤ 60, and broken holds numbers from 1 to n. For n = 0 the result is 1. It must run in polynomial time, not try every path.",
    },
    starter: `def ways(n, broken):
    return 0`,
    solution: `def ways(n, broken):
    bad = set(broken)
    dp = [1]
    for i in range(1, n + 1):
        if i in bad:
            dp.append(0)
        else:
            dp.append(dp[i - 1] + (dp[i - 2] if i >= 2 else 0))
    return dp[n]`,
    explanation: {
      id: "`dp[i]` adalah banyaknya cara berdiri di i. Anak tangga rusak bernilai 0, sehingga tidak meneruskan cara apa pun. Selain itu jumlahkan `dp[i - 1]` dan `dp[i - 2]`, tetapi hanya pakai `dp[i - 2]` saat i ≥ 2.",
      en: "`dp[i]` is the number of ways to stand on step i. A broken step is 0, so it passes no ways on. Otherwise add `dp[i - 1]` and `dp[i - 2]`, using `dp[i - 2]` only when i ≥ 2.",
    },
    task: {
      type: "code",
      tests: [
        { call: "ways(5, [])", expected: "8" },
        { call: "ways(5, [2])", expected: "2" },
        { call: "ways(0, [])", expected: "1", hidden: true },
        { call: "ways(6, [6])", expected: "0", hidden: true },
        { call: "ways(5, [1, 2])", expected: "0", hidden: true },
        { call: "ways(60, [])", expected: "2504730781961", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-two-variables",
    prompt: predict,
    ...varying(
      [1, 4],
      (int) => [int(1, 5), int(1, 5)],
      ([a, b]) => ({
        explanation: {
          id: `Dua variabel cukup, karena nilai baru hanya butuh dua nilai terakhir. Sisi kanan \`prev, curr = curr, prev + curr\` dihitung dari nilai lama sebelum disimpan. Deretnya ${a}, ${b}, ${a + b}, ${a + 2 * b}, ${2 * a + 3 * b}, ${3 * a + 5 * b}, dan tiap baris output memuat dua nilai terakhir.`,
          en: `Two variables are enough, because a new value only needs the last two. The right side of \`prev, curr = curr, prev + curr\` is computed from the old values before storing. The sequence is ${a}, ${b}, ${a + b}, ${a + 2 * b}, ${2 * a + 3 * b}, ${3 * a + 5 * b}, and each output line holds the last two values.`,
        },
        task: {
          type: "output",
          code: `prev, curr = ${a}, ${b}
for i in range(2, 6):
    prev, curr = curr, prev + curr
    print(prev, curr)`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-dynamic-programming-1-fence",
    prompt: {
      id: "Tiang pagar berjajar dicat dengan k warna, dan tidak boleh ada tiga tiang berurutan yang warnanya sama. same adalah banyaknya cara yang dua tiang terakhirnya sewarna, diff yang lainnya. Satu tiang saja dihitung sebagai diff. Tulis semua output program, satu baris per print().",
      en: "Fence posts in a row are painted with k colors, and no three posts in a row may have the same color. same counts the ways whose last two posts match, diff counts the others. A single post counts as diff. Write everything the program prints, one line per print().",
    },
    ...varying(
      [4, 4],
      (int) => [int(3, 10), int(4, 6)],
      ([k, n]) => {
        let same = 0;
        let diff = k;
        for (let i = 2; i <= n; i++) [same, diff] = [diff, (same + diff) * (k - 1)];
        return {
          explanation: {
            id: `Tiang baru boleh sewarna dengan tiang sebelumnya hanya jika dua tiang terakhir tadi beda, jadi \`same\` baru adalah \`diff\` lama. Warna lain (k - 1 pilihan) boleh setelah keadaan apa pun. Totalnya ${same + diff}, bukan ${k ** n}, karena ${k ** n} ikut menghitung tiga tiang sewarna. Sisi kanan dihitung dari nilai lama, sehingga satu baris cukup untuk menggeser keduanya.`,
            en: `A new post may match the one before it only if the last two were different, so the new \`same\` is the old \`diff\`. Another color (k - 1 choices) may follow either case. The total is ${same + diff}, not ${k ** n}, because ${k ** n} also counts three matching posts. The right side is computed from the old values, so one line can move both.`,
          },
          task: {
            type: "output",
            code: `k = ${k}
same, diff = 0, k
for i in range(2, ${n + 1}):
    same, diff = diff, (same + diff) * (k - 1)
    print(i, same, diff)
print(same + diff)`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-dynamic-programming-1-short-loop",
    prompt: predict,
    ...varying(
      [4, 7],
      (int) => [int(2, 5), int(4, 9)],
      ([c, n]) => {
        const dp = [1, c];
        for (let i = 2; i < n; i++) dp.push(dp[i - 1] + dp[i - 2]);
        return {
          explanation: {
            id: `\`range(2, n)\` berhenti di i = ${n - 1}. \`dp[${n - 1}]\` berisi ${dp[n - 1]}, tetapi \`dp[${n}]\` tidak pernah dihitung dan tetap 0. Untuk mengisinya, pakai \`range(2, n + 1)\`.`,
            en: `\`range(2, n)\` stops at i = ${n - 1}. \`dp[${n - 1}]\` holds ${dp[n - 1]}, but \`dp[${n}]\` is never computed and stays 0. To fill it, use \`range(2, n + 1)\`.`,
          },
          task: {
            type: "output",
            code: `n = ${n}
dp = [0] * (n + 1)
dp[0] = 1
dp[1] = ${c}
for i in range(2, n):
    dp[i] = dp[i - 1] + dp[i - 2]
print(dp[n - 1])
print(dp[n])`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-dynamic-programming-1-halve",
    prompt: {
      id: "dp[i] adalah langkah paling sedikit untuk mengubah i menjadi 1. Satu langkah adalah mengurangi 1, atau membagi 3 jika habis dibagi. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
      en: "dp[i] is the fewest moves that turn i into 1. A move subtracts 1, or divides by 3 when the number divides evenly. Fill in the variables right after the given line has run. Write lists like [1, 2].",
    },
    explanation: {
      id: "Setiap i mulai dari pilihan kurangi 1. Jika i habis dibagi 3, pilihan bagi 3 dibandingkan. Di i = 3, 6, dan 9 membagi lebih hemat, sehingga nilainya 1, 2, dan 2.",
      en: "Every i starts with the subtract 1 option. When i divides by 3, the divide by 3 option is compared with it. At i = 3, 6 and 9 dividing is cheaper, so the values are 1, 2 and 2.",
    },
    task: {
      type: "trace",
      code: `dp = [0, 0]
for i in range(2, 10):
    dp.append(dp[i - 1] + 1)
    if i % 3 == 0:
        dp[i] = min(dp[i], dp[i // 3] + 1)`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["i", "dp"] },
        { line: 5, visit: 2, variables: ["i", "dp"] },
        { line: 5, visit: 3, variables: ["i", "dp"] },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-ticket",
    prompt: {
      id: "Kamu naik bus setiap hari. single adalah harga tiket 1 hari, ticket3 adalah harga tiket untuk 3 hari berturut-turut. dp[i] adalah biaya termurah untuk hari 1 sampai i. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [0, 1].",
      en: "You ride the bus every day. single is the price of a 1 day ticket, ticket3 is the price of a ticket for 3 days in a row. dp[i] is the cheapest cost for days 1 to i. Fill in the variables right after the given line has run. Write lists like [0, 1].",
    },
    ...varying(
      [6, 10],
      (int) => {
        const s = int(4, 9);
        return [s, s + int(1, s - 1)];
      },
      ([s, p]) => ({
        explanation: {
          id: `Hari terakhir ditutup tiket 1 hari (\`dp[i - 1] + ${s}\`) atau tiket 3 hari (\`dp[i - 3] + ${p}\`, dengan indeks paling kecil 0). Tabelnya 0, ${s}, ${p}, ${p}, ${p + s}, ${2 * p}. Kesalahan umum adalah selalu membeli tiket 1 hari.`,
          en: `The last day is covered by a 1 day ticket (\`dp[i - 1] + ${s}\`) or by a 3 day ticket (\`dp[i - 3] + ${p}\`, with the index no lower than 0). The table is 0, ${s}, ${p}, ${p}, ${p + s}, ${2 * p}. A common mistake is to always buy 1 day tickets.`,
        },
        task: {
          type: "trace",
          code: `single = ${s}
ticket3 = ${p}
dp = [0]
for i in range(1, 6):
    dp.append(min(dp[i - 1] + single, dp[max(0, i - 3)] + ticket3))`,
          checkpoints: [
            { line: 5, visit: 2, variables: ["i", "dp"] },
            { line: 5, visit: 4, variables: ["i", "dp"] },
            { line: 5, visit: 5, variables: ["i", "dp"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-dynamic-programming-1-keep",
    prompt: {
      id: "Tabel dp diisi dari indeks kecil ke besar. Kamu ingin mengganti tabel dengan beberapa variabel saja, dan hanya jawaban terakhir yang dibutuhkan.",
      en: "A table dp is filled from low indexes to high. You want to replace the table with a few variables, and only the final answer is needed.",
    },
    choices: [
      {
        prompt: { id: "Untuk dp[i] = dp[i - 3] + dp[i - 4], berapa nilai sebelumnya yang harus disimpan?", en: "For dp[i] = dp[i - 3] + dp[i - 4], how many earlier values must be kept?" },
        options: [
          { id: "4", en: "4" },
          { id: "2", en: "2" },
          { id: "1", en: "1" },
        ],
      },
      {
        prompt: { id: "Transition mana yang tidak cukup dengan jumlah variabel yang tetap?", en: "Which transition cannot work with a fixed number of variables?" },
        options: [
          { id: "dp[i] = dp[i - 1] + dp[i // 2]", en: "dp[i] = dp[i - 1] + dp[i // 2]" },
          { id: "dp[i] = max(dp[i - 1], dp[i - 2] + x[i])", en: "dp[i] = max(dp[i - 1], dp[i - 2] + x[i])" },
          { id: "dp[i] = 2 * dp[i - 1] + 1", en: "dp[i] = 2 * dp[i - 1] + 1" },
        ],
      },
    ],
    explanation: {
      id: "Yang disimpan adalah 4 nilai terakhir. `dp[i - 1]` dan `dp[i - 2]` tidak dipakai untuk `dp[i]`, tetapi kelak menjadi `dp[i - 3]` dan `dp[i - 4]` untuk sel berikutnya. Pada transition dengan `dp[i // 2]`, jarak ke sel yang dibaca makin jauh saat i membesar, jadi banyak nilai lama harus tetap disimpan.",
      en: "The last 4 values must be kept. `dp[i - 1]` and `dp[i - 2]` are not used for `dp[i]`, but they become `dp[i - 3]` and `dp[i - 4]` for later cells. With `dp[i // 2]`, the cell that is read falls further behind as i grows, so many old values must stay.",
    },
    task: { type: "choice", answers: [0, 0] },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-missing-base",
    prompt: {
      id: "Program ini seharusnya menghitung cara naik 5 anak tangga dengan langkah 1 atau 2.",
      en: "This program should count the ways to climb 5 steps taking 1 or 2 steps at a time.",
    },
    code: `n = 5
dp = [0] * (n + 1)
dp[1] = 1
for i in range(2, n + 1):
    dp[i] = dp[i - 1] + dp[i - 2]
print(dp[n])`,
    choices: [
      {
        prompt: { id: "Apa yang dicetak?", en: "What does it print?" },
        options: [
          { id: "5", en: "5" },
          { id: "8", en: "8" },
          { id: "0", en: "0" },
        ],
      },
      {
        prompt: { id: "Perbaikan yang benar", en: "The right fix" },
        options: [
          { id: "mulai loop dari i = 1", en: "start the loop at i = 1" },
          { id: "tambahkan dp[0] = 1", en: "add dp[0] = 1" },
          { id: "cetak dp[n - 1]", en: "print dp[n - 1]" },
        ],
      },
    ],
    explanation: {
      id: "Kasus dasar `dp[0]` terlewat sehingga tetap 0. Tabelnya 0, 1, 1, 2, 3, 5, padahal jawaban yang benar 8. Dengan `dp[0] = 1` tabelnya 1, 1, 2, 3, 5, 8.",
      en: "The base case `dp[0]` is missing, so it stays 0. The table is 0, 1, 1, 2, 3, 5, while the right answer is 8. With `dp[0] = 1` the table is 1, 1, 2, 3, 5, 8.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-decode",
    prompt: {
      id: "Huruf disandikan A = 1, B = 2, sampai Z = 26. count_decodes(digits) harus mengembalikan banyaknya cara membaca string angka itu sebagai huruf. Angka 0 tidak bisa berdiri sendiri, dan pasangan seperti 06 tidak sah. String kosong hasilnya 0. Panjangnya paling banyak 40. int(\"12\") mengubah string menjadi angka 12. Waktunya harus O(n).",
      en: "Letters are encoded A = 1, B = 2, up to Z = 26. count_decodes(digits) must return the number of ways to read the digit string as letters. A 0 cannot stand alone, and a pair such as 06 is not valid. An empty string gives 0. The length is at most 40. int(\"12\") turns a string into the number 12. It must run in O(n).",
    },
    starter: `def count_decodes(digits):
    return 0`,
    solution: `def count_decodes(digits):
    if len(digits) == 0:
        return 0
    dp = [1]
    for i in range(1, len(digits) + 1):
        ways = dp[i - 1] if digits[i - 1] != "0" else 0
        if i >= 2 and 10 <= int(digits[i - 2:i]) <= 26:
            ways += dp[i - 2]
        dp.append(ways)
    return dp[-1]`,
    explanation: {
      id: "`dp[i]` adalah banyaknya cara membaca i angka pertama. Langkah terakhirnya satu angka (bukan 0) atau dua angka (10 sampai 26), jadi jumlahkan yang sah. Rekursi tanpa catatan mengulang soal yang sama terlalu banyak.",
      en: "`dp[i]` is the number of ways to read the first i digits. The last move is one digit (not 0) or two digits (10 to 26), so add the valid ones. Recursion without notes repeats the same work far too often.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'count_decodes("12")', expected: "2" },
        { call: 'count_decodes("226")', expected: "3" },
        { call: 'count_decodes("")', expected: "0", hidden: true },
        { call: 'count_decodes("100")', expected: "0", hidden: true },
        { call: 'count_decodes("2706")', expected: "0", hidden: true },
        { call: 'count_decodes("101")', expected: "1", hidden: true },
        { call: 'count_decodes("1" * 40)', expected: "165580141", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-dynamic-programming-1-product",
    prompt: {
      id: "max_product(nums) harus mengembalikan hasil kali terbesar dari deretan bersambung yang tidak kosong, atau 0 untuk list kosong. Panjangnya paling banyak 15, nilainya dari -10 sampai 10. Kode awal salah untuk sebagian input. Perbaiki.",
      en: "max_product(nums) must return the largest product of a non-empty contiguous stretch, or 0 for an empty list. There are at most 15 values, from -10 to 10. The starting code is wrong for some inputs. Fix it.",
    },
    starter: `def max_product(nums):
    if not nums:
        return 0
    high = best = nums[0]
    for x in nums[1:]:
        high = max(x, high * x)
        best = max(best, high)
    return best`,
    solution: `def max_product(nums):
    if not nums:
        return 0
    high = low = best = nums[0]
    for x in nums[1:]:
        a = high * x
        b = low * x
        high = max(x, a, b)
        low = min(x, a, b)
        best = max(best, high)
    return best`,
    explanation: {
      id: "State yang hanya menyimpan hasil kali terbesar tidak cukup. Angka negatif mengubah hasil terkecil menjadi terbesar, jadi simpan keduanya di setiap posisi.",
      en: "A state that keeps only the largest product is not enough. A negative number turns the smallest product into the largest, so keep both at every position.",
    },
    task: {
      type: "code",
      tests: [
        { call: "max_product([2, 3, -2, 4])", expected: "6" },
        { call: "max_product([2, -3, -4])", expected: "24" },
        { call: "max_product([])", expected: "0", hidden: true },
        { call: "max_product([-5])", expected: "-5", hidden: true },
        { call: "max_product([0, -2, 0])", expected: "0", hidden: true },
        { call: "max_product([-2, 3, -4])", expected: "24", hidden: true },
        { call: "max_product([-2, -3, -3])", expected: "9", hidden: true },
      ],
    },
  },
];

export const dynamicProgramming1: LevelContent = {
  lesson: {
    level: "dynamic-programming-1",
    sections: [
      {
        title: { id: "Menyusun dari bawah", en: "Building from the bottom" },
        body: {
          id: "Bayangkan menyusun batu bata. Bata di lapisan atas hanya bisa dipasang setelah lapisan di bawahnya ada. Kamu tidak perlu rekursi. Cukup pasang dari bawah ke atas.\n\nDynamic programming memecah soal menjadi soal kecil yang hasilnya dipakai berulang. Pada memoization kamu mulai dari atas dan mencatat. Di sini kamu mengisi tabel dari kasus terkecil, sehingga setiap nilai yang dibutuhkan sudah tersedia.\n\nTanda soal yang cocok ada dua. Jawaban besar bisa disusun dari jawaban yang lebih kecil, dan jawaban kecil yang sama dibutuhkan lebih dari sekali. Jika setiap bagian hanya dipakai sekali, seperti pada merge sort, tabel tidak menghemat apa-apa.\n\nUntuk mulai, hitung beberapa kasus kecil dengan tangan. Pola hubungannya sering terlihat dari situ.",
          en: "Picture laying bricks. A brick in an upper layer can be placed only after the layer under it exists. You need no recursion. Just build from the bottom up.\n\nDynamic programming splits a problem into smaller ones whose results are reused. With memoization you start at the top and take notes. Here you fill a table from the smallest case, so every value you need is already there.\n\nTwo signs show that a problem fits. A large answer can be built from smaller ones, and the same small answer is needed more than once. If every part is used only once, as in merge sort, a table saves nothing.\n\nTo start, work out a few small cases by hand. The relation between them often shows up there.",
        },
      },
      {
        title: { id: "State, transition, dan kasus dasar", en: "State, transition and base case" },
        body: {
          id: "State adalah arti satu sel tabel, ditulis dengan kalimat. Contoh: `dp[i]` adalah banyaknya cara mencapai anak tangga i.\n\nTransition adalah cara menghitung sel itu dari sel yang lebih kecil. Tanyakan: apa langkah terakhirnya? Jika bisa 1 atau 2 anak tangga, maka `dp[i] = dp[i - 1] + dp[i - 2]`.\n\nKasus dasar adalah sel yang tidak bisa dihitung dengan rumus itu. Di sini `dp[0]` dan `dp[1]` sama dengan 1. Jawaban akhir ada di `dp[n]`.\n\nUrutan pengisian juga penting. Sel yang dibaca harus sudah terisi. Di Python, tambahkan sel baru dengan `append`, karena menulis ke indeks yang belum ada memunculkan `IndexError`.",
          en: "The state is the meaning of one table cell, written as a sentence. For example: `dp[i]` is the number of ways to reach step i.\n\nThe transition is how that cell is computed from smaller ones. Ask: what was the last move? If it can be 1 or 2 steps, then `dp[i] = dp[i - 1] + dp[i - 2]`.\n\nA base case is a cell the formula cannot compute. Here `dp[0]` and `dp[1]` are 1. The final answer is in `dp[n]`.\n\nThe filling order matters too. A cell you read must already be filled. In Python, add a new cell with `append`, because writing to an index that does not exist raises `IndexError`.",
        },
      },
      {
        title: { id: "Jejak tabel", en: "Tracing the table" },
        body: {
          id: "Program di bawah mencari deretan angka dengan jumlah terbesar yang bersambung. State-nya: `dp[i]` adalah jumlah terbaik yang berakhir di posisi i.\n\nBaris 4 memilih: mulai baru di `nums[i]`, atau sambung dari sebelumnya. Untuk input ini tabelnya berisi 4, -2, 5, 4.\n\nPerhatikan bahwa jawaban bukan sel terakhir. Baris 6 mengambil nilai terbesar dari seluruh tabel, yaitu 5. Letak jawaban ditentukan oleh arti state.",
          en: "The program below finds the largest sum of a contiguous stretch of numbers. Its state: `dp[i]` is the best sum ending at position i.\n\nLine 4 chooses: start fresh at `nums[i]`, or extend the previous one. For this input the table holds 4, -2, 5, 4.\n\nNote that the answer is not the last cell. Line 6 takes the largest value in the whole table, which is 5. The meaning of the state decides where the answer is.",
        },
        code: `nums = [4, -6, 5, -1]
dp = [nums[0]]
for i in range(1, len(nums)):
    dp.append(max(nums[i], dp[i - 1] + nums[i]))
print(*dp)
print(max(dp))`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan paling umum adalah state yang kabur. Jika kamu tidak bisa mengucapkan arti `dp[i]` dalam satu kalimat, rumusnya akan sulit benar. Kesalahan lain adalah kasus dasar yang terlewat dan batas `range` yang meleset satu.\n\nBiayanya sebanyak state dikali pekerjaan per state. Untuk contoh di atas itu O(n) waktu dan O(n) memori. Jika transition hanya melihat satu atau dua sel terakhir, tabel bisa diganti dengan beberapa variabel.",
          en: "The most common mistake is a vague state. If you cannot say what `dp[i]` means in one sentence, the formula will be hard to get right. Other mistakes are a missing base case and a `range` bound that is off by one.\n\nThe cost is the number of states times the work per state. For the example above that is O(n) time and O(n) memory. If the transition only looks at the last one or two cells, a few variables can replace the table.",
        },
      },
    ],
  },
  questions,
};

import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "mixed-problems-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

const questions: Question[] = [
  {
    ...base,
    id: "python-mixed-problems-1-lonely-letter",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Pola ini adalah menghitung frekuensi dengan dict. Loop pertama menghitung semua huruf, lalu loop kedua mengikuti urutan teks. \"p\" dan \"e\" muncul lebih dari sekali, jadi huruf pertama yang hanya muncul sekali adalah \"r\" di index 5.",
      en: "The pattern is frequency counting with a dict. The first loop counts every letter, then the second follows the order of the text. \"p\" and \"e\" occur more than once, so the first letter that occurs once is \"r\" at index 5.",
    },
    task: {
      type: "output",
      code: `text = "peppers"
counts = {}
for ch in text:
    counts[ch] = counts.get(ch, 0) + 1
for i, ch in enumerate(text):
    if counts[ch] == 1:
        print(i, ch)
        break
print(counts["p"], counts["e"])`,
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-mystery",
    prompt: {
      id: "Apa hasil mystery([7, 2, 7, 7, 2, 9, 4])?",
      en: "What does mystery([7, 2, 7, 7, 2, 9, 4]) return?",
    },
    code: `def mystery(a):
    write = 0
    seen = set()
    for value in a:
        if value not in seen:
            seen.add(value)
            a[write] = value
            write += 1
    return write`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "7", en: "7" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Ini pola dua pointer searah: loop membaca semua elemen, `write` hanya maju untuk nilai yang baru. Set mengingat nilai yang sudah ada. Nilai berbeda adalah 7, 2, 9, dan 4, jadi hasilnya 4.",
      en: "This is the same direction two pointers pattern: the loop reads every element and `write` moves only for a new value. The set remembers values already kept. The distinct values are 7, 2, 9 and 4, so the result is 4.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-mixed-problems-1-shuffled-words",
    prompt: {
      id: "Dua kata sekelompok kalau huruf-hurufnya sama persis dengan jumlah yang sama, hanya urutannya boleh berbeda. Tulis count_groups(words) yang mengembalikan banyaknya kelompok. Semua kata berisi huruf kecil a sampai z dan bisa kosong.",
      en: "Two words are in the same group when they have exactly the same letters the same number of times, in any order. Write count_groups(words), which returns how many groups there are. All words use lowercase a to z and may be empty.",
    },
    starter: `def count_groups(words):
    return len(words)`,
    solution: `def count_groups(words):
    keys = set()
    for word in words:
        keys.add("".join(sorted(word)))
    return len(keys)`,
    explanation: {
      id: "Buat key yang sama untuk kata sekelompok, yaitu huruf yang sudah diurutkan dengan `sorted`, lalu digabung dengan `join`. Hitung key yang berbeda dengan set. Membandingkan `set(word)` saja salah, karena jumlah huruf hilang.",
      en: "Build one key shared by words of a group: the letters sorted with `sorted`, then joined with `join`. Count distinct keys with a set. Comparing only `set(word)` is wrong, because the letter counts are lost.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'count_groups(["tea", "ate", "bat"])', expected: "2" },
        { call: 'count_groups(["a", "b", "c"])', expected: "3" },
        { call: 'count_groups(["aab", "abb", "baa"])', expected: "2", hidden: true },
        { call: "count_groups([])", expected: "0", hidden: true },
        { call: 'count_groups(["", "", "z"])', expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-best-gap",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Ini satu kali jalan sambil mengingat nilai terkecil sejauh ini. `best` adalah selisih terbesar antara harga sekarang dan `low`. Saat `low` turun menjadi 1, `best` yang lama tetap disimpan.",
      en: "This is a single pass that remembers the smallest value so far. `best` is the largest difference between the current price and `low`. When `low` drops to 1, the old `best` is kept.",
    },
    task: {
      type: "trace",
      code: `prices = [9, 4, 7, 1, 8]
low = prices[0]
best = 0
for i in range(1, len(prices)):
    best = max(best, prices[i] - low)
    low = min(low, prices[i])`,
      checkpoints: [
        { line: 6, visit: 2, variables: ["low", "best"] },
        { line: 6, visit: 3, variables: ["low", "best"] },
        { line: 6, visit: 4, variables: ["low", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-longest-chain",
    prompt: {
      id: "Tulis longest_chain(nums) yang mengembalikan panjang deret bilangan bulat berurutan terpanjang (misalnya 4, 5, 6) yang semua nilainya ada di nums. Posisi di list tidak penting dan duplikat dihitung sekali. List kosong menghasilkan 0. Solusimu harus O(n log n) atau lebih cepat. Solusi O(n^2) akan melewati batas operasi pada input besar.",
      en: "Write longest_chain(nums), which returns the length of the longest run of consecutive integers (such as 4, 5, 6) whose values all appear in nums. Their positions do not matter and duplicates count once. An empty list gives 0. Your solution must be O(n log n) or faster. An O(n^2) solution will exceed the operation limit on large input.",
    },
    starter: `def longest_chain(nums):
    return 0`,
    solution: `def longest_chain(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 in values:
            continue
        length = 1
        while x + length in values:
            length += 1
        best = max(best, length)
    return best`,
    explanation: {
      id: "Masukkan semua nilai ke set, lalu mulai menghitung hanya dari nilai yang tidak punya x - 1. Setiap nilai dikunjungi paling banyak dua kali, jadi rata-rata O(n). Mengurutkan lalu memindai juga benar, dengan O(n log n).",
      en: "Put every value in a set, then start counting only from values without x - 1. Each value is visited at most twice, so it is O(n) on average. Sorting and scanning is also correct, at O(n log n).",
    },
    task: {
      type: "code",
      tests: [
        { call: "longest_chain([20, 4, 6, 5])", expected: "3" },
        { call: "longest_chain([1, 3, 5])", expected: "1" },
        { call: "[longest_chain([]), longest_chain([9])]", expected: "[0, 1]", hidden: true },
        { call: "longest_chain([2, 2, 3, 3])", expected: "2", hidden: true },
        { call: "longest_chain([0, -2, -1, 7])", expected: "3", hidden: true },
        { call: "longest_chain(list(range(5000)))", expected: "5000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-handshakes",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 12, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once. How many are there for n = 12, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "j selalu mulai setelah i, jadi setiap pasangan dicetak sekali. Jumlahnya (n-1) + (n-2) + ... + 0 = n(n-1)/2. Walaupun kira-kira setengah dari n x n, pertumbuhannya tetap kuadratik.",
      en: "j always starts after i, so each pair is printed once. The count is (n-1) + (n-2) + ... + 0 = n(n-1)/2. It is about half of n x n, but the growth is still quadratic.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    for i in range(n):
        for j in range(i + 1, n):
            print(i, j)`,
      call: "work(n)",
      n: 12,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-flip-twice",
    prompt: predict,
    ...varying(
      [2, 1],
      (int) => [int(1, 9), int(1, 4)],
      ([s, d]) => {
        const v = Array.from({ length: 9 }, (_, i) => s + d * i);
        return {
          explanation: {
            id: `Loop pertama menukar setiap pasangan dua kali: sekali saat (i, j) dan sekali lagi saat (j, i). Grid kembali seperti semula, jadi baris output pertama tetap [${v[0]}, ${v[1]}, ${v[2]}]. Loop kedua mulai dari j = i + 1, sehingga tiap pasangan ditukar sekali dan baris menjadi kolom.`,
            en: `The first loop swaps every pair twice: once at (i, j) and again at (j, i). The grid ends up as before, so the first output line is still [${v[0]}, ${v[1]}, ${v[2]}]. The second loop starts at j = i + 1, so each pair is swapped once and rows become columns.`,
          },
          task: {
            type: "output",
            code: `grid = [[${v[0]}, ${v[1]}, ${v[2]}], [${v[3]}, ${v[4]}, ${v[5]}], [${v[6]}, ${v[7]}, ${v[8]}]]

def swap(i, j):
    grid[i][j], grid[j][i] = grid[j][i], grid[i][j]

for i in range(3):
    for j in range(3):
        swap(i, j)
print(grid[0])
for i in range(3):
    for j in range(i + 1, 3):
        swap(i, j)
for row in grid:
    print(row)`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-mixed-problems-1-bookings",
    prompt: predict,
    ...varying(
      [5, 2, 3],
      (int) => [int(2, 9), int(2, 9), int(1, 4)],
      ([p, q, more]) => {
        const r = p + more;
        return {
          explanation: {
            id: `change hanya mencatat perubahan: rombongan menambah di hari pertama dan mengurangi sehari setelah hari terakhirnya. Jumlah berjalan dari change memberi banyak tamu tiap hari: ${p}, ${p + q}, ${p + q}, ${q + r}, ${q + r}, ${r}. Dengan cara ini setiap rombongan cukup dua update, berapa pun lamanya.`,
            en: `change only records differences: a group adds on its first day and subtracts on the day after its last one. The running total of change gives the guests on each day: ${p}, ${p + q}, ${p + q}, ${q + r}, ${q + r}, ${r}. This way each group needs only two updates, however long it stays.`,
          },
          task: {
            type: "output",
            code: `change = [0] * 7
groups = [(0, 2, ${p}), (1, 4, ${q}), (3, 5, ${r})]
for first, last, people in groups:
    change[first] += people
    change[last + 1] -= people
print(change)
inside = 0
daily = []
for day in range(6):
    inside += change[day]
    daily.append(inside)
print(daily)`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-mixed-problems-1-mirror-length",
    prompt: {
      id: "Apa hasil kedua pemanggilan ini?",
      en: "What do these two calls return?",
    },
    code: `def mystery(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    total = 0
    single = 0
    for count in counts.values():
        total += count // 2 * 2
        if count % 2 == 1:
            single = 1
    return total + single`,
    choices: [
      { prompt: { id: 'mystery("kayak")', en: 'mystery("kayak")' }, options: [{ id: "4", en: "4" }, { id: "5", en: "5" }, { id: "3", en: "3" }] },
      { prompt: { id: 'mystery("dddeeef")', en: 'mystery("dddeeef")' }, options: [{ id: "7", en: "7" }, { id: "4", en: "4" }, { id: "5", en: "5" }] },
    ],
    explanation: {
      id: 'Fungsi ini menghitung panjang palindrom terpanjang yang bisa disusun dari huruf-hurufnya. Setiap pasang huruf masuk, dan paling banyak satu huruf tanpa pasangan boleh di tengah. "kayak" memakai semua 5 huruf. Pada "dddeeef" ada tiga huruf yang ganjil, tetapi hanya satu yang masuk: 2 + 2 + 1 = 5.',
      en: 'The function finds the length of the longest palindrome that can be built from the letters. Every pair of letters fits, and at most one letter without a partner may sit in the middle. "kayak" uses all 5 letters. In "dddeeef" three letters have odd counts, but only one more fits: 2 + 2 + 1 = 5.',
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "python-mixed-problems-1-last-standing",
    prompt: fill,
    ...varying(
      [5, 3, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Satu suara yang berbeda menghapus satu suara candidate. Saat count 0, suara berikutnya menjadi candidate baru. Karena itu ${b} sempat menjadi candidate. ${c} muncul 4 dari 7 kali, lebih dari setengah, jadi ia yang tersisa di akhir. Cara ini hanya butuh dua variabel, tanpa dict.`,
          en: `A different vote cancels one vote of the candidate. When count is 0, the next vote becomes the new candidate. That is why ${b} is the candidate for a while. ${c} occurs 4 out of 7 times, more than half, so it is left at the end. This needs only two variables and no dict.`,
        },
        task: {
          type: "trace",
          code: `votes = [${a}, ${a}, ${c}, ${c}, ${b}, ${c}, ${c}]
candidate = 0
count = 0
for vote in votes:
    if count == 0:
        candidate = vote
    if vote == candidate:
        count += 1
    else:
        count -= 1
    print(candidate, count)`,
          checkpoints: [
            { line: 11, visit: 3, variables: ["candidate", "count"] },
            { line: 11, visit: 5, variables: ["candidate", "count"] },
            { line: 11, visit: 7, variables: ["candidate", "count"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-mixed-problems-1-three-flips",
    prompt: predict,
    ...varying(
      [2, 1, 2],
      (int) => [int(1, 9), int(1, 4), int(2, 4)],
      ([s, d, k]) => {
        const v = Array.from({ length: 6 }, (_, i) => s + d * i);
        return {
          explanation: {
            id: `Membalik seluruh list membawa ${k} elemen terakhir ke depan, tetapi urutannya terbalik. Dua pembalikan berikutnya membetulkan urutan tiap bagian. Hasil akhirnya: list digeser ${k} langkah ke kanan tanpa list tambahan.`,
            en: `Reversing the whole list brings the last ${k} elements to the front, but in reverse order. The next two reversals repair the order of each part. The end result is the list rotated ${k} steps to the right without a second list.`,
          },
          task: {
            type: "output",
            code: `a = [${v.join(", ")}]

def flip(left, right):
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1
    print(a)

flip(0, len(a) - 1)
flip(0, ${k} - 1)
flip(${k}, len(a) - 1)`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-mixed-problems-1-shift-key",
    prompt: {
      id: 'Dua kata sekelompok kalau yang satu bisa dibuat dari yang lain dengan menggeser semua huruf sejauh langkah yang sama, dan sesudah z kembali ke a. Contohnya "abd", "bce", dan "zac" sekelompok. Kata-kata dikelompokkan dengan dict. Key mana yang selalu benar?',
      en: 'Two words are in the same group when one can be made from the other by shifting every letter by the same number of steps, and after z comes a. For example "abd", "bce" and "zac" are one group. The words are grouped with a dict. Which key is always correct?',
    },
    choices: [
      {
        prompt: { id: "Key", en: "Key" },
        options: [
          { id: "Huruf-huruf kata itu, diurutkan", en: "The letters of the word, sorted" },
          { id: "Selisih kode tiap huruf dengan huruf sebelumnya, masing-masing % 26", en: "The difference between the code of each letter and the one before, each % 26" },
          { id: "Selisih kode tiap huruf dengan huruf sebelumnya, apa adanya", en: "The difference between the code of each letter and the one before, unchanged" },
          { id: "Selisih kode huruf pertama dan huruf terakhir, % 26", en: "The difference between the codes of the first and last letter, % 26" },
        ],
      },
    ],
    explanation: {
      id: 'Menggeser tidak mengubah jarak antar huruf, asalkan jarak dihitung melingkar. Di Python, % dengan pembagi positif tidak pernah negatif, jadi "zac" memberi -25 % 26 = 1 dan 2, sama dengan "abd". Selisih apa adanya memberi -25. Huruf pertama dan terakhir saja melupakan huruf di tengah, dan huruf yang diurutkan mengelompokkan anagram.',
      en: 'Shifting does not change the distance between letters, as long as the distance wraps around. In Python, % with a positive divisor is never negative, so "zac" gives -25 % 26 = 1 and 2, the same as "abd". The plain differences keep -25. The first and last letter alone forget the letters between them, and sorted letters group anagrams.',
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-mixed-problems-1-word-pattern",
    prompt: {
      id: "Tulis matches_pattern(pattern, words). Hasilnya True jika setiap huruf di pattern bisa diganti satu kata sehingga menghasilkan words sesuai urutan. Huruf yang sama selalu menjadi kata yang sama, dan huruf yang berbeda menjadi kata yang berbeda. Jika panjang pattern tidak sama dengan banyak words, hasilnya False. Pattern kosong dengan words kosong menghasilkan True.",
      en: "Write matches_pattern(pattern, words). It returns True when every letter of pattern can be replaced by one word so that the result is words, in order. The same letter always becomes the same word, and different letters become different words. When the length of pattern differs from the number of words, the result is False. An empty pattern with no words gives True.",
    },
    starter: `def matches_pattern(pattern, words):
    return len(pattern) == len(words)`,
    solution: `def matches_pattern(pattern, words):
    if len(pattern) != len(words):
        return False
    word_of = {}
    used = set()
    for letter, word in zip(pattern, words):
        if letter not in word_of:
            if word in used:
                return False
            word_of[letter] = word
            used.add(word)
        elif word_of[letter] != word:
            return False
    return True`,
    explanation: {
      id: "Aturannya berlaku dua arah. Dict dari huruf ke kata menjaga huruf yang sama, dan set berisi kata yang sudah dipakai mencegah dua huruf berbagi satu kata. Hanya memeriksa satu arah akan menerima abba untuk empat kata yang semuanya dog.",
      en: "The rule works in both directions. A dict from letter to word keeps equal letters consistent, and a set of used words stops two letters from sharing a word. Checking one direction only would accept abba for four words that are all dog.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'matches_pattern("abba", ["sun", "ice", "ice", "sun"])', expected: "True" },
        { call: 'matches_pattern("abba", ["sun", "ice", "ice", "tea"])', expected: "False" },
        { call: 'matches_pattern("abba", ["sun", "sun", "sun", "sun"])', expected: "False", hidden: true },
        { call: 'matches_pattern("", [])', expected: "True", hidden: true },
        { call: 'matches_pattern("ab", ["sun"])', expected: "False", hidden: true },
        { call: 'matches_pattern("aaa", ["go", "go", "up"])', expected: "False", hidden: true },
        { call: 'matches_pattern("xyz", ["red", "tan", "sky"])', expected: "True", hidden: true },
        { call: 'matches_pattern("abab", ["red", "tan", "tan", "red"])', expected: "False", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-own-seat",
    prompt: {
      id: "Program ini merapikan angka 1 sampai 5. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
      en: "This program tidies the numbers 1 to 5. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
    },
    ...varying(
      [2, 0, 1],
      (int) => [int(0, 3), int(0, 2), int(0, 1)],
      ([x, y, z]) => {
        const rest = [1, 2, 3, 4];
        const order = [0, ...rest.splice(x, 1), ...rest.splice(y, 1), ...rest.splice(z, 1), ...rest];
        const nums = [0, 0, 0, 0, 0];
        order.forEach((at, i) => (nums[at] = order[(i + 1) % 5] + 1));
        return {
          explanation: {
            id: `Angka v punya tempat di index v - 1. Program mengirim angka di index 0 ke tempatnya dan menerima angka dari sana, berulang-ulang. i baru maju saat index i sudah berisi angkanya sendiri, yaitu i + 1. Di sini dibutuhkan 4 pertukaran, dan setiap pertukaran menaruh satu angka di tempat yang benar, jadi totalnya tetap O(n).`,
            en: `The number v belongs at index v - 1. The program sends the number at index 0 to its place and takes the number from there, again and again. i only moves on when index i holds its own number, i + 1. Here it takes 4 swaps, and each swap puts one number in its correct place, so the total stays O(n).`,
          },
          task: {
            type: "trace",
            code: `nums = [${nums.join(", ")}]
i = 0
while i < len(nums):
    home = nums[i] - 1
    if home != i:
        nums[i], nums[home] = nums[home], nums[i]
    else:
        i += 1`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["home", "nums"] },
              { line: 6, visit: 2, variables: ["home", "nums"] },
              { line: 6, visit: 3, variables: ["home", "nums"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-mixed-problems-1-shifts-bug",
    prompt: {
      id: "Setiap elemen shifts adalah [mulai, selesai] dengan mulai <= selesai. merge_shifts(shifts) harus menggabungkan rentang yang tumpang tindih atau bersentuhan, lalu mengembalikannya urut menurut waktu mulai. List kosong menghasilkan list kosong. Kode ini salah untuk sebagian input. Perbaiki.",
      en: "Every element of shifts is [start, end] with start <= end. merge_shifts(shifts) must join ranges that overlap or touch and return them ordered by start time. An empty list gives an empty list. This code is wrong for some inputs. Fix it.",
    },
    starter: `def merge_shifts(shifts):
    result = []
    for start, end in sorted(shifts):
        if result and start <= result[-1][1]:
            result[-1][1] = end
        else:
            result.append([start, end])
    return result`,
    solution: `def merge_shifts(shifts):
    result = []
    for start, end in sorted(shifts):
        if result and start <= result[-1][1]:
            result[-1][1] = max(result[-1][1], end)
        else:
            result.append([start, end])
    return result`,
    explanation: {
      id: "Setelah diurutkan menurut waktu mulai, sebuah rentang hanya bisa bergabung dengan hasil terakhir. Tetapi rentang baru bisa berada sepenuhnya di dalamnya, sehingga akhirnya tidak boleh dipendekkan. Pakai yang lebih besar dari kedua waktu selesai.",
      en: "After sorting by start time, a range can only join the last result. But the new range may lie completely inside it, so the end must never get shorter. Take the larger of the two end times.",
    },
    task: {
      type: "code",
      tests: [
        { call: "merge_shifts([[1, 3], [2, 6], [8, 9]])", expected: "[[1, 6], [8, 9]]" },
        { call: "merge_shifts([[1, 10], [2, 3]])", expected: "[[1, 10]]" },
        { call: "merge_shifts([[4, 5], [1, 4]])", expected: "[[1, 5]]", hidden: true },
        { call: "merge_shifts([])", expected: "[]", hidden: true },
        { call: "merge_shifts([[5, 6], [1, 9], [2, 3], [7, 8]])", expected: "[[1, 9]]", hidden: true },
        { call: "merge_shifts([[3, 4], [1, 2]])", expected: "[[1, 2], [3, 4]]", hidden: true },
      ],
    },
  },
];

export const mixedProblems1: LevelContent = {
  lesson: {
    level: "mixed-problems-1",
    sections: [
      {
        title: { id: "Tanpa label", en: "No labels" },
        body: {
          id: "Saat berlatih satu topik, kamu sudah tahu cara menjawabnya sebelum membaca soal. Ujian sebenarnya seperti memasak dengan isi kulkas yang acak: kamu harus memutuskan sendiri alat dan caranya.\n\nLevel ini mencampur soal list, string, set, dan dict. Nama polanya tidak disebut. Kamu yang menemukannya dari petunjuk, lalu menulis atau menelusuri kodenya.",
          en: "When you practice one topic, you know how to answer before you read the problem. The real test is like cooking with whatever is in the fridge: you decide the tools and the method yourself.\n\nThis level mixes list, string, set and dict problems. The pattern is not named. You find it from the clues, then write or trace the code.",
        },
      },
      {
        title: { id: "Empat langkah", en: "Four steps" },
        body: {
          id: "Pertama, ulangi soalnya dengan kalimatmu sendiri. Sebutkan input, output, dan kasus tepi: kosong, satu elemen, duplikat, dan angka negatif.\n\nKedua, selesaikan contoh kecil dengan tangan. Perhatikan informasi apa yang kamu ingat saat bergerak dari elemen ke elemen. Itu sering menjadi variabel atau isi dict.\n\nKetiga, tulis cara paling polos beserta biayanya. Lalu cari kerja yang diulang. Kalau kamu berkali-kali mencari di list, set atau dict bisa membantu.\n\nKeempat, telusuri kodemu dengan contoh dan kasus tepi sebelum menganggapnya selesai.",
          en: "First, restate the problem in your own words. Name the input, the output and the edge cases: empty, one element, duplicates and negative numbers.\n\nSecond, solve a small example by hand. Notice what you remember as you move from element to element. That often becomes a variable or the contents of a dict.\n\nThird, write down the plainest method and its cost. Then look for repeated work. When you search a list again and again, a set or a dict can help.\n\nFourth, trace your code with the examples and edge cases before calling it done.",
        },
      },
      {
        title: { id: "Telusuri satu contoh", en: "Trace one example" },
        body: {
          id: "Soalnya: cari nilai yang muncul di kedua daftar, masing-masing ditulis sekali. Cara polos memeriksa setiap pasangan, sekitar n x m langkah.\n\nKerja yang diulang adalah mencari di `b`. Baris 3 memindahkan `b` ke set bernama `wanted`. Di baris 4 sampai 7, setiap nilai dari `a` diperiksa sekali. Nilai yang cocok dicetak lalu dihapus dari set, supaya tidak tercetak dua kali.\n\nProgram mencetak 3, lalu 7. Waktunya O(n + m) rata-rata, dengan memori O(m).",
          en: "The problem: find the values that appear in both lists, each written once. The plain way checks every pair, about n x m steps.\n\nThe repeated work is searching `b`. Line 3 moves `b` into a set called `wanted`. In lines 4 to 7, each value of `a` is checked once. A match is printed and then removed from the set, so it is not printed twice.\n\nThe program prints 3, then 7. The time is O(n + m) on average, with O(m) memory.",
        },
        code: `a = [3, 7, 3, 8]
b = [7, 3, 7]
wanted = set(b)
for x in a:
    if x in wanted:
        print(x)
        wanted.remove(x)`,
      },
      {
        title: { id: "Kalau macet", en: "When you are stuck" },
        body: {
          id: "Coba tanyakan: apakah mengurutkan data membuat soalnya lebih mudah? Apakah aku butuh jumlah kemunculan, bukan hanya ada atau tidak? Apakah jawabannya bagian yang berurutan? Bisakah hasil sebelumnya dipakai untuk menghitung hasil berikutnya?\n\nPerhatikan juga apa yang boleh diubah. `data.sort()` mengubah list asli dan mengembalikan `None`. `sorted(data)` membuat list baru dan urutan asli tetap ada.",
          en: "Ask yourself: does sorting the data make the problem easier? Do I need how often something occurs, not just whether it does? Is the answer a consecutive part? Can an earlier result be used to compute the next one?\n\nAlso watch what you are allowed to change. `data.sort()` changes the original list and returns `None`. `sorted(data)` builds a new list and the original order stays.",
        },
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Sebelum mengirim jawaban, baca lagi soalnya sekali. Apakah outputnya nilai, index, jumlah, atau panjang? Apakah urutan hasil penting? Apa yang dikembalikan saat tidak ada jawaban? Coba list kosong, satu elemen, dan semua elemen sama. Kalau soal memberi batas waktu, hitung kasar langkah solusimu untuk input terbesar. Satu loop di dalam loop lain sering terlalu lambat untuk ribuan elemen.",
          en: "Before you submit, read the problem once more. Is the output a value, an index, a count or a length? Does the order of the result matter? What is returned when there is no answer? Try an empty list, one element and all elements equal. When the problem limits time, roughly count the steps of your solution for the largest input. A loop inside another loop is often too slow for thousands of elements.",
        },
      },
    ],
  },
  questions,
};

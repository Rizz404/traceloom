import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "array-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

export const array1: LevelContent = {
  lesson: {
    level: "array-1",
    sections: [
      {
        title: { id: "List seperti deretan loker", en: "A list is like a row of lockers" },
        body: {
          id: "Bayangkan deretan loker bernomor. Setiap loker menyimpan satu barang, dan kamu bisa langsung membuka loker nomor tertentu tanpa membuka yang lain.\n\nDi Python, peran array dipegang oleh `list`. List menyimpan banyak nilai secara berurutan, dan setiap posisi punya nomor yang disebut index. Index dimulai dari 0, bukan 1. Karena itu index terakhir adalah `len(colors) - 1`.\n\nIndex negatif dihitung dari belakang: `colors[-1]` adalah elemen terakhir. Membaca index di luar jangkauan, misalnya `colors[3]` pada list tiga elemen, menghentikan program dengan `IndexError`.",
          en: "Picture a row of numbered lockers. Each locker holds one thing, and you can open a certain locker directly without opening the others.\n\nIn Python, the `list` plays the role of the array. A list stores many values in order, and each position has a number called an index. Indexes start at 0, not 1. So the last index is `len(colors) - 1`.\n\nNegative indexes count from the back: `colors[-1]` is the last element. Reading an index out of range, such as `colors[3]` on a list of three elements, stops the program with an `IndexError`.",
        },
        code: `colors = ["red", "green", "blue"]
print(colors[0])
print(colors[len(colors) - 1])
print(colors[-1])`,
      },
      {
        title: { id: "Mengubah dan menelusuri", en: "Updating and traversing" },
        body: {
          id: "Untuk mengubah sebuah elemen, tulis index-nya di sisi kiri, misalnya `values[1] = 8`. Elemen lain tidak berubah.\n\nTraversal berarti mengunjungi elemen satu per satu. Jika hanya butuh nilainya, tulis `for value in values:`. Jika butuh index, tulis `for i in range(len(values)):`. Untuk mundur, pakai `range(len(values) - 1, -1, -1)`.\n\nAngka batas pada `range` tidak ikut diambil. Karena itu `range(len(values) - 1, 0, -1)` melewatkan index 0.",
          en: "To change an element, put its index on the left side, for example `values[1] = 8`. The other elements do not change.\n\nTraversal means visiting the elements one by one. If you only need the values, write `for value in values:`. If you need the index, write `for i in range(len(values)):`. To go backward, use `range(len(values) - 1, -1, -1)`.\n\nThe stop number of `range` is not included. So `range(len(values) - 1, 0, -1)` misses index 0.",
        },
      },
      {
        title: { id: "Contoh trace: continue dan break", en: "Worked trace: continue and break" },
        body: {
          id: "`continue` melompat langsung ke putaran berikutnya. `break` mengakhiri loop. Posisi `print` terhadap keduanya menentukan apakah baris itu berjalan.\n\nPada `i = 0`, `n` bernilai 2. Baris 4 salah, baris 6 mencetak `start 2`, baris 7 salah, lalu baris 9 mencetak `end 2`.\n\nPada `i = 1`, `n` bernilai 5. Baris 4 benar, jadi `continue` melewati baris 6 sampai 9. Pada `i = 2`, `n` bernilai 9. Baris 6 mencetak `start 9` dulu, baru baris 8 menghentikan loop. Elemen terakhir tidak pernah dibaca, lalu baris 10 mencetak `done`.",
          en: "`continue` jumps straight to the next round. `break` ends the loop. Where a `print` sits compared to these two decides whether it runs.\n\nAt `i = 0`, `n` is 2. Line 4 is false, line 6 prints `start 2`, line 7 is false, then line 9 prints `end 2`.\n\nAt `i = 1`, `n` is 5. Line 4 is true, so `continue` skips lines 6 to 9. At `i = 2`, `n` is 9. Line 6 prints `start 9` first, and only then line 8 stops the loop. The last element is never read, then line 10 prints `done`.",
        },
        code: `values = [2, 5, 9, 4]
for i in range(len(values)):
    n = values[i]
    if n == 5:
        continue
    print("start", n)
    if n == 9:
        break
    print("end", n)
print("done")`,
      },
      {
        title: { id: "Biaya akses dan pencarian", en: "Cost of access and search" },
        body: {
          id: "Membaca `values[i]` adalah O(1). Komputer menghitung posisi elemen dari index, jadi list berisi 10 atau satu juta elemen dibaca sama cepatnya.\n\nMencari sebuah nilai berbeda. `7 in values` memeriksa elemen satu per satu. Jika nilainya ada di akhir atau tidak ada sama sekali, semua `n` elemen diperiksa. Jadi kasus terburuknya O(n).",
          en: "Reading `values[i]` is O(1). The computer computes the position of an element from its index, so a list with 10 or a million elements is read equally fast.\n\nSearching for a value is different. `7 in values` checks the elements one by one. If the value is at the end or not there at all, all `n` elements are checked. So the worst case is O(n).",
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: menganggap elemen pertama ada di index 1. Kedua: membaca `values[len(values)]`, yang selalu berada di luar list. Ketiga: tertukar antara index `i` dan nilai `values[i]`.\n\nSaat menelusuri loop, buat tabel berisi `i`, `values[i]`, dan variabel yang berubah. Tandai setiap `continue` dan `break`, lalu cek `print` mana yang ada sebelum dan sesudahnya.",
          en: "First mistake: thinking the first element is at index 1. Second: reading `values[len(values)]`, which is always outside the list. Third: mixing up the index `i` and the value `values[i]`.\n\nWhen you trace a loop, make a table with `i`, `values[i]` and the variables that change. Mark every `continue` and `break`, then check which `print` calls come before and after them.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-array-1-index-basics",
      prompt: predict,
      explanation: {
        id: "Index dimulai dari 0, jadi `fruits[1]` adalah banana dan `fruits[len(fruits) - 1]` adalah elemen terakhir, kiwi. `fruits[-2]` adalah elemen kedua dari belakang, cherry. Mengganti `fruits[0]` tidak mengubah panjang list. Kesalahan umum adalah menganggap index pertama itu 1.",
        en: "Indexes start at 0, so `fruits[1]` is banana and `fruits[len(fruits) - 1]` is the last element, kiwi. `fruits[-2]` is the second from the back, cherry. Replacing `fruits[0]` does not change the length. The common mistake is to think the first index is 1.",
      },
      task: {
        type: "output",
        code: `fruits = ["apple", "banana", "cherry", "kiwi"]
print(fruits[1])
print(fruits[len(fruits) - 1])
print(fruits[-2])
fruits[0] = "mango"
print(fruits[0], len(fruits))`,
      },
    },
    {
      ...base,
      id: "python-array-1-running-total",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      ...varying(
        [3, 2, 6],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Setiap putaran menimpa \`data[i]\` dengan jumlahnya dan elemen sebelumnya. Elemen sebelumnya sudah diperbarui, jadi putaran kedua memakai ${a + b}, bukan ${b}. Di situlah banyak orang salah hitung.`,
            en: `Each round overwrites \`data[i]\` with its sum with the element before it. That element was already updated, so the second round uses ${a + b}, not ${b}. This is where many people miscount.`,
          },
          task: {
            type: "trace",
            code: `data = [${a}, ${b}, ${c}]
for i in range(1, len(data)):
    data[i] = data[i] + data[i - 1]
print(data[2])`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["i", "data"] },
              { line: 3, visit: 2, variables: ["i", "data"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-array-1-loop-control",
      prompt: predict,
      ...varying(
        [4, -2, 7, 9],
        (int) => [int(1, 3), int(-9, -1), int(4, 6), int(7, 9)],
        ([a, negative, b, last]) => ({
          explanation: {
            id: `Untuk ${negative}, \`continue\` melompati kedua \`print\`. Untuk 0, \`print\` see berjalan dulu karena ada sebelum \`break\`, tetapi \`print\` ok tidak. Angka ${last} tidak pernah diperiksa, dan done tetap dicetak karena ada di luar loop.`,
            en: `For ${negative}, \`continue\` skips both \`print\` calls. For 0, the see \`print\` runs first because it comes before \`break\`, but the ok \`print\` does not. The ${last} is never checked, and done is still printed because it is outside the loop.`,
          },
          task: {
            type: "output",
            code: `nums = [${a}, ${negative}, ${b}, 0, ${last}]
for i in range(len(nums)):
    if nums[i] < 0:
        continue
    print("see", nums[i])
    if nums[i] == 0:
        break
    print("ok", i)
print("done")`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-array-1-backward",
      prompt: {
        id: "`letters[start:end]` disebut slice: list baru berisi elemen dari index `start` sampai sebelum `end`. Tulis semua output program, satu baris per print().",
        en: "`letters[start:end]` is called a slice: a new list with the elements from index `start` up to but not including `end`. Write everything the program prints, one line per print().",
      },
      explanation: {
        id: "Batas 0 pada `range` tidak ikut diambil, jadi index 0 terlewat dan `word` berisi srq. `letters[-1]` adalah elemen terakhir. Slice `letters[1:10]` melewati ujung list tanpa error dan berhenti di elemen terakhir. Ini beda dengan `letters[10]`, yang menimbulkan `IndexError`.",
        en: "The stop value 0 of `range` is not included, so index 0 is missed and `word` is srq. `letters[-1]` is the last element. The slice `letters[1:10]` goes past the end without an error and stops at the last element. This differs from `letters[10]`, which raises `IndexError`.",
      },
      task: {
        type: "output",
        code: `letters = ["p", "q", "r", "s"]
word = ""
for i in range(len(letters) - 1, 0, -1):
    word += letters[i]
print(word)
print(letters[-1])
print(letters[1:10])`,
      },
    },
    {
      ...base,
      id: "python-array-1-cost",
      prompt: {
        id: "Sebuah list berisi n angka acak. n bisa sangat besar. Pilih biaya waktu terburuk untuk tiap operasi.",
        en: "A list holds n numbers in random order. n can be very large. Pick the worst-case time cost of each operation.",
      },
      choices: [
        {
          prompt: { id: "Membaca `values[n - 1]`", en: "Reading `values[n - 1]`" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
        {
          prompt: { id: "Menjalankan `7 in values`", en: "Running `7 in values`" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
      ],
      explanation: {
        id: "Posisi sebuah index bisa dihitung langsung, jadi membaca elemen terakhir sama cepatnya dengan elemen pertama. `in` pada list memeriksa elemen satu per satu, dan pada kasus terburuk semua n elemen diperiksa.",
        en: "The position of an index can be computed directly, so reading the last element is as fast as reading the first. `in` on a list checks elements one by one, and in the worst case all n are checked.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "python-array-1-last-position",
      prompt: {
        id: "Tulis `last_position(values, target)` yang mengembalikan index terakhir tempat `target` muncul di `values`, atau -1 jika tidak ada. List bisa kosong. Gunakan loop.",
        en: "Write `last_position(values, target)`, which returns the last index where `target` appears in `values`, or -1 if it does not appear. The list may be empty. Use a loop.",
      },
      starter: `def last_position(values, target):
    pass`,
      solution: `def last_position(values, target):
    for i in range(len(values) - 1, -1, -1):
        if values[i] == target:
            return i
    return -1`,
      explanation: {
        id: "Menelusuri dari belakang membuat temuan pertama otomatis menjadi index terakhir. Batas `range` harus -1 supaya index 0 ikut diperiksa, dan `return -1` harus berada di luar loop.",
        en: "Walking from the back makes the first hit the last index. The stop of `range` must be -1 so that index 0 is checked too, and `return -1` must be outside the loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "last_position([5, 2, 5, 1], 5)", expected: "2" },
          { call: "last_position([1, 2, 3], 9)", expected: "-1" },
          { call: "last_position([], 1)", expected: "-1", hidden: true },
          { call: "last_position([8, 3], 8)", expected: "0", hidden: true },
          { call: "last_position([4, 4, 4], 4)", expected: "2", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-array-1-picked-index",
      prompt: predict,
      ...varying(
        [22, 35, 58, 90, 3, 2],
        (int) => [int(10, 30), int(31, 50), int(51, 70), int(71, 99), int(0, 3), int(1, 3)],
        ([a, b, c, d, p, step]) => {
          const scores = [a, b, c, d];
          const q = (p + step) % 4;
          return {
            explanation: {
              id: `\`picks[0]\` berisi ${p}, jadi baris pertama output adalah \`scores[${p}]\`, yaitu ${scores[p]}. \`picks[1]\` berisi ${q}, jadi baris kedua adalah ${scores[q]}. Baris terakhir membaca \`picks[-1]\`, elemen terakhir milik \`picks\`, sehingga yang tercetak ${q}, bukan elemen \`scores\`.`,
              en: `\`picks[0]\` holds ${p}, so the first output line is \`scores[${p}]\`, which is ${scores[p]}. \`picks[1]\` holds ${q}, so the second line is ${scores[q]}. The last line reads \`picks[-1]\`, the last element of \`picks\`, so it prints ${q}, not an element of \`scores\`.`,
            },
            task: {
              type: "output",
              code: `scores = [${a}, ${b}, ${c}, ${d}]
picks = [${p}, ${q}]
print(scores[picks[0]])
print(scores[picks[1]])
print(picks[-1])`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-array-1-loop-variable",
      prompt: predict,
      ...varying(
        [6, 3, 8],
        (int) => [int(2, 9), int(2, 9), int(2, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`n\` hanya nama untuk nilai tiap elemen. Mengisi \`n\` dengan angka baru tidak mengubah list, jadi baris pertama output tetap \`[${a}, ${b}, ${c}]\`. Loop kedua menulis lewat \`nums[i]\`, sehingga setiap elemen benar-benar naik 1.`,
            en: `\`n\` is only a name for the value of each element. Giving \`n\` a new number does not change the list, so the first output line is still \`[${a}, ${b}, ${c}]\`. The second loop writes through \`nums[i]\`, so every element really goes up by 1.`,
          },
          task: {
            type: "output",
            code: `nums = [${a}, ${b}, ${c}]
for n in nums:
    n = n * 10
print(nums)
for i in range(len(nums)):
    nums[i] = nums[i] + 1
print(nums)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-array-1-write-past-end",
      prompt: { id: "Kali ini program menulis ke index yang belum ada. Apa yang terjadi?", en: "This time the program writes to an index that does not exist yet. What happens?" },
      code: `seats = [5, 8]
seats[0] = 3
seats[2] = 1
print(len(seats))`,
      choices: [
        {
          prompt: { id: "Hasil", en: "Result" },
          options: [
            { id: "Mencetak 3", en: "Prints 3" },
            { id: "Mencetak 2", en: "Prints 2" },
            { id: "`IndexError` di baris 3", en: "`IndexError` on line 3" },
            { id: "`IndexError` di baris 2", en: "`IndexError` on line 2" },
          ],
        },
      ],
      explanation: {
        id: "Panjang list adalah 2, jadi index yang ada hanya 0 dan 1. Baris 2 program sah. Baris 3 menulis ke index 2 dan menimbulkan `IndexError`. Menulis lewat index tidak pernah memperpanjang list.",
        en: "The length of the list is 2, so the only indexes are 0 and 1. Line 2 of the program is fine. Line 3 writes to index 2 and raises `IndexError`. Writing through an index never makes a list longer.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-array-1-swap",
      prompt: predict,
      ...varying(
        [25, 61],
        (int) => [int(10, 49), int(50, 99)],
        ([a, b]) => ({
          explanation: {
            id: `Di \`pair\`, penugasan pertama menimpa ${a} dengan ${b}. Penugasan berikutnya menyalin ${b} kembali, jadi hasilnya ${b} ${b}. Di \`other\`, nilai ${a} disimpan dulu di \`keep\`, sehingga hasilnya benar-benar tertukar: ${b} ${a}.`,
            en: `In \`pair\`, the first assignment overwrites ${a} with ${b}. The next one copies ${b} back, so the result is ${b} ${b}. In \`other\`, ${a} is saved in \`keep\` first, so the values are really swapped: ${b} ${a}.`,
          },
          task: {
            type: "output",
            code: `pair = [${a}, ${b}]
pair[0] = pair[1]
pair[1] = pair[0]
print(pair[0], pair[1])
other = [${a}, ${b}]
keep = other[0]
other[0] = other[1]
other[1] = keep
print(other[0], other[1])`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-array-1-shift-left",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      ...varying(
        [5, 11, 27, 33],
        (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Setiap putaran menyalin elemen di kanan ke index \`i\`. Nilai ${a} hilang di putaran pertama. Elemen terakhir tidak ditimpa apa pun, jadi ${d} muncul dua kali di akhir.`,
            en: `Each round copies the element on the right into index \`i\`. The value ${a} is lost in the first round. Nothing overwrites the last element, so ${d} appears twice at the end.`,
          },
          task: {
            type: "trace",
            code: `data = [${a}, ${b}, ${c}, ${d}]
for i in range(len(data) - 1):
    data[i] = data[i + 1]
print(data[0], data[3])`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["i", "data"] },
              { line: 3, visit: 2, variables: ["i", "data"] },
              { line: 3, visit: 3, variables: ["i", "data"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-array-1-best-index",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [6, 9, 1, 11],
        (int) => [int(4, 6), int(7, 9), int(1, 3), int(10, 15)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `\`best\` menyimpan index, bukan nilai. Ia menjadi 1 karena ${b} lebih besar dari ${a}, tetap 1 saat bertemu nilai ${c}, lalu menjadi 3 karena ${d} lebih besar dari ${b}. \`high\` selalu diambil dari \`data[best]\`.`,
            en: `\`best\` stores an index, not a value. It becomes 1 because ${b} is bigger than ${a}, stays 1 at the value ${c}, then becomes 3 because ${d} is bigger than ${b}. \`high\` is always taken from \`data[best]\`.`,
          },
          task: {
            type: "trace",
            code: `data = [${a}, ${b}, ${c}, ${d}]
best = 0
high = data[0]
for i in range(1, len(data)):
    if data[i] > data[best]:
        best = i
    high = data[best]
print(best, high)`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["i", "best", "high"] },
              { line: 7, visit: 2, variables: ["i", "best", "high"] },
              { line: 7, visit: 3, variables: ["i", "best", "high"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-array-1-value-or",
      prompt: {
        id: "Tulis `value_or(values, index, fallback)` yang mengembalikan elemen di index `index`. Kalau index itu di luar list, termasuk angka negatif, kembalikan `fallback`. List bisa kosong.",
        en: "Write `value_or(values, index, fallback)`, which returns the element at `index`. If that index is outside the list, negative numbers included, return `fallback`. The list may be empty.",
      },
      starter: `def value_or(values, index, fallback):
    return values[index]`,
      solution: `def value_or(values, index, fallback):
    if index >= 0 and index < len(values):
        return values[index]
    return fallback`,
      explanation: {
        id: "Index yang sah hanya 0 sampai `len(values)` - 1, jadi periksa kedua batas sebelum membaca. Kesalahan umum adalah memakai `index <= len(values)`, atau lupa index negatif.",
        en: "The only valid indexes are 0 to `len(values)` - 1, so check both limits before reading. Common mistakes are using `index <= len(values)` or forgetting negative indexes.",
      },
      task: {
        type: "code",
        tests: [
          { call: "value_or([4, 8, 6], 1, 0)", expected: "8" },
          { call: "value_or([4, 8, 6], 3, -1)", expected: "-1" },
          { call: "value_or([4, 8, 6], -1, 0)", expected: "0", hidden: true },
          { call: "value_or([], 0, 7)", expected: "7", hidden: true },
          { call: "value_or([4, 8, 6], 0, 9)", expected: "4", hidden: true },
          { call: "value_or([4, 8, 6], 2, 9)", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-array-1-reverse-twice",
      prompt: {
        id: "Kode ini ingin membalik urutan list. `len(values) - 1 - i` adalah index pasangan dari `i`, dihitung dari belakang.",
        en: "This code tries to reverse a list. `len(values) - 1 - i` is the partner of index `i`, counted from the back.",
      },
      code: `values = [1, 2, 3, 4]
for i in range(len(values)):
    j = len(values) - 1 - i
    temp = values[i]
    values[i] = values[j]
    values[j] = temp
print(values[0], values[3])`,
      choices: [
        {
          prompt: { id: "Output program", en: "Program output" },
          options: [
            { id: "4 1", en: "4 1" },
            { id: "1 4", en: "1 4" },
            { id: "4 4", en: "4 4" },
            { id: "1 1", en: "1 1" },
          ],
        },
        {
          prompt: { id: "`range` yang membalik list dengan benar", en: "The `range` that reverses the list correctly" },
          options: [
            { id: "`range(len(values) - 1)`", en: "`range(len(values) - 1)`" },
            { id: "`range(len(values) // 2)`", en: "`range(len(values) // 2)`" },
            { id: "`range(len(values) // 2 + 1)`", en: "`range(len(values) // 2 + 1)`" },
          ],
        },
      ],
      explanation: {
        id: "Setiap pasangan ditukar dua kali: sekali dari sisi kiri, sekali lagi dari sisi kanan. Jadi list kembali seperti semula. Cukup telusuri setengah list dengan `range(len(values) // 2)`.",
        en: "Every pair is swapped twice: once from the left side and again from the right. So the list ends up as it started. Walk only half the list with `range(len(values) // 2)`.",
      },
      task: { type: "choice", answers: [1, 1] },
    },
    {
      ...base,
      id: "python-array-1-count-rises",
      prompt: {
        id: "`count_rises(values)` harus menghitung berapa elemen yang lebih besar dari elemen tepat sebelumnya. List kosong atau berisi satu elemen menghasilkan 0. Kode ini salah hitung. Perbaiki.",
        en: "`count_rises(values)` must count the elements that are bigger than the element right before them. An empty list or one with a single element gives 0. This code miscounts. Fix it.",
      },
      starter: `def count_rises(values):
    count = 0
    for i in range(1, len(values) - 1):
        if values[i] > values[i - 1]:
            count += 1
    return count`,
      solution: `def count_rises(values):
    count = 0
    for i in range(1, len(values)):
        if values[i] > values[i - 1]:
            count += 1
    return count`,
      explanation: {
        id: "Loop mulai dari 1 karena elemen pertama tidak punya elemen sebelumnya. Batas akhir `range` sudah tidak ikut diambil, jadi cukup `len(values)`. Dengan `len(values) - 1`, elemen terakhir tidak pernah diperiksa.",
        en: "The loop starts at 1 because the first element has nothing before it. The stop of `range` is already not included, so `len(values)` is enough. With `len(values) - 1`, the last element is never checked.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_rises([1, 3, 2, 5])", expected: "2" },
          { call: "count_rises([5, 5, 5])", expected: "0" },
          { call: "count_rises([])", expected: "0", hidden: true },
          { call: "count_rises([2])", expected: "0", hidden: true },
          { call: "count_rises([1, 2])", expected: "1", hidden: true },
        ],
      },
    },
  ],
};

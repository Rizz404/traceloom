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
  ],
};

import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "string-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const string1: LevelContent = {
  lesson: {
    level: "string-1",
    sections: [
      {
        title: { id: "String seperti deretan kursi", en: "A string is like a row of seats" },
        body: {
          id: "Bayangkan deretan kursi bioskop yang diberi nomor. Setiap kursi diisi satu huruf. String (`str`) bekerja seperti itu: deretan karakter dengan nomor urut yang disebut index.\n\nIndex dimulai dari 0, bukan 1. Pada `\"code\"`, huruf `c` ada di index 0 dan `e` ada di index 3. Kamu membacanya dengan kurung siku, misalnya `word[0]`.\n\n`len(word)` memberi banyaknya karakter, termasuk spasi. Karakter terakhir ada di `len(word) - 1`, atau cukup tulis `word[-1]`. Membaca index di luar jangkauan menimbulkan `IndexError`.",
          en: "Picture a row of numbered cinema seats. Each seat holds one letter. A string (`str`) works like that: a row of characters with position numbers called indexes.\n\nIndexes start at 0, not 1. In `\"code\"`, the letter `c` is at index 0 and `e` is at index 3. You read one with square brackets, for example `word[0]`.\n\n`len(word)` gives the number of characters, spaces included. The last character is at `len(word) - 1`, or simply write `word[-1]`. Reading an index out of range raises `IndexError`.",
        },
        code: `word = "code"
print(word[0])
print(len(word))
print(word[len(word) - 1])
print(word[-1])`,
      },
      {
        title: { id: "String tidak bisa diubah", en: "A string cannot be changed" },
        body: {
          id: "Setelah dibuat, isi string tidak bisa diganti per karakter: `drink[0] = \"M\"` menimbulkan `TypeError`. Method seperti `upper`, `lower`, dan `replace` tidak mengubah string asli. Mereka membuat string baru dan mengembalikannya.\n\nKalau hasilnya tidak kamu simpan atau cetak, hasil itu hilang. Pada program di bawah, baris 2 membuat `\"MILK\"` lalu membuangnya, jadi baris 3 masih mencetak `milk`.\n\nUntuk mengganti isi variabel, simpan hasilnya kembali seperti di baris 4. Variabelnya sekarang menunjuk string baru.",
          en: "Once a string exists, you cannot replace its characters one by one: `drink[0] = \"M\"` raises `TypeError`. Methods such as `upper`, `lower` and `replace` do not change the original. They create a new string and return it.\n\nIf you do not store or print the result, it is lost. In the program below, line 2 builds `\"MILK\"` and throws it away, so line 3 still prints `milk`.\n\nTo change what a variable holds, assign the result back as on line 4. The variable now points to a new string.",
        },
        code: `drink = "milk"
drink.upper()
print(drink)
drink = drink.upper()
print(drink)`,
      },
      {
        title: { id: "Menjelajahi karakter", en: "Walking through the characters" },
        body: {
          id: "Untuk memeriksa setiap karakter, tulis `for ch in text:`. Di setiap putaran, `ch` adalah karakter saat ini. Kalau butuh index juga, pakai `for i in range(len(text)):` lalu baca `text[i]`.\n\nJejaki program di bawah. Baris 2 memberi `count` nilai 0. Loop memeriksa `n`, `o`, `o`, `n` satu per satu. Baris 5 menaikkan `count` pada putaran kedua dan ketiga. Baris 6 mencetak 2.\n\nKesalahan umum adalah menulis `range(len(text) + 1)`. Putaran tambahan itu membaca di luar string dan menimbulkan `IndexError`.",
          en: "To check every character, write `for ch in text:`. On each pass, `ch` is the current character. If you also need the index, use `for i in range(len(text)):` and read `text[i]`.\n\nTrace the program below. Line 2 sets `count` to 0. The loop checks `n`, `o`, `o`, `n` one by one. Line 5 raises `count` on the second and third pass. Line 6 prints 2.\n\nA common mistake is writing `range(len(text) + 1)`. That extra pass reads past the string and raises `IndexError`.",
        },
        code: `text = "noon"
count = 0
for ch in text:
    if ch == "o":
        count += 1
print(count)`,
      },
      {
        title: { id: "Huruf sebagai angka, dan slice", en: "Letters as numbers, and slices" },
        body: {
          id: "Komputer menyimpan setiap karakter sebagai angka. `ord(ch)` memberi angka sebuah karakter. Huruf kecil `a` sampai `z` bernilai 97 sampai 122 secara berurutan. Huruf besar `A` sampai `Z` bernilai 65 sampai 90.\n\nKarena berurutan, `ord(ch) - 97` memberi posisi huruf kecil dalam alfabet, dengan `a` sebagai 0. Untuk `c` hasilnya 2.\n\n`text[start:end]` memotong sebagian string. Karakter di `start` ikut, karakter di `end` tidak. Tanpa `end`, potongan berlanjut sampai akhir. Angka negatif dihitung dari belakang.",
          en: "A computer stores each character as a number. `ord(ch)` gives the number of a character. Lowercase `a` to `z` are 97 to 122 in order. Uppercase `A` to `Z` are 65 to 90.\n\nBecause they are in order, `ord(ch) - 97` gives the position of a lowercase letter in the alphabet, with `a` as 0. For `c` the result is 2.\n\n`text[start:end]` cuts out part of a string. The character at `start` is included, the one at `end` is not. Without `end`, the piece runs to the end. Negative numbers count from the back.",
        },
        code: `fruit = "lemon"
print(ord(fruit[1]))
print(fruit[0:3])
print(fruit[3:])
print(fruit[-2:])`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Index pertama adalah 0 dan index terakhir adalah `len(text) - 1`, atau -1.\n\nString tidak bisa diubah di tempat. Selalu simpan atau pakai hasil dari method.\n\nSaat menjejaki loop, tulis karakter saat ini dan variabel yang berubah di setiap putaran.\n\nPada slice, ingat bahwa batas akhir tidak ikut diambil.",
          en: "The first index is 0 and the last index is `len(text) - 1`, or -1.\n\nA string cannot be changed in place. Always store or use what a method returns.\n\nWhen you trace a loop, write down the current character and the changing variables on each pass.\n\nWith a slice, remember that the end position is not included.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-string-1-index-length",
      prompt: predict,
      explanation: {
        id: "Index dimulai dari 0, jadi `word[1]` adalah huruf kedua, yaitu l. `len(word)` bernilai 6. `word[-1]` adalah huruf terakhir, t, dan `word[len(word) - 2]` adalah huruf di index 4, yaitu e. Kesalahan umum adalah menganggap `word[1]` huruf pertama.",
        en: "Indexes start at 0, so `word[1]` is the second letter, l. `len(word)` is 6. `word[-1]` is the last letter, t, and `word[len(word) - 2]` is the letter at index 4, e. The common mistake is to think `word[1]` is the first letter.",
      },
      task: {
        type: "output",
        code: `word = "planet"
print(word[1])
print(len(word))
print(word[-1])
print(word[len(word) - 2])`,
      },
    },
    {
      ...base,
      id: "python-string-1-immutable",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `name = "dina"
big = name.upper()
print(name, big)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "DINA DINA", en: "DINA DINA" },
            { id: "dina DINA", en: "dina DINA" },
            { id: "dina dina", en: "dina dina" },
            { id: "Dina DINA", en: "Dina DINA" },
          ],
        },
      ],
      explanation: {
        id: "String tidak bisa diubah di tempat. `upper` membuat string baru dan mengembalikannya, sedangkan `name` tetap `\"dina\"`.",
        en: "A string cannot be changed in place. `upper` creates a new string and returns it, while `name` stays `\"dina\"`.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-string-1-count-a",
      prompt: fill,
      explanation: {
        id: "Loop membaca karakter di index 0 sampai 3, yaitu p, a, p, a. `count` hanya naik saat karakternya a, di index 1 dan 3. Pada putaran ketiga karakternya p, jadi `count` tetap 1.",
        en: "The loop reads the characters at indexes 0 to 3, which are p, a, p, a. `count` goes up only when the character is a, at index 1 and 3. On the third pass the character is p, so `count` stays 1.",
      },
      task: {
        type: "trace",
        code: `text = "papaya"
count = 0
for i in range(4):
    ch = text[i]
    if ch == "a":
        count += 1
    print(ch, count)`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["ch", "count"] },
          { line: 7, visit: 3, variables: ["ch", "count"] },
          { line: 7, visit: 4, variables: ["i", "ch", "count"] },
        ],
      },
    },
    {
      ...base,
      id: "python-string-1-slice",
      prompt: predict,
      explanation: {
        id: "`code[start:end]` mengambil dari `start` sampai sebelum `end`. `code[4:]` berjalan sampai akhir, dan angka negatif dihitung dari belakang. Setiap slice membuat string baru. Hasil `code[1:]` tidak disimpan, jadi `code` tidak berubah.",
        en: "`code[start:end]` takes from `start` up to but not including `end`. `code[4:]` runs to the end, and a negative number counts from the back. Each slice makes a new string. The result of `code[1:]` is not stored, so `code` does not change.",
      },
      task: {
        type: "output",
        code: `code = "notebook"
print(code[0:4])
print(code[4:])
print(code[-2:])
code[1:]
print(code)`,
      },
    },
    {
      ...base,
      id: "python-string-1-char-codes",
      prompt: {
        id: "Kode karakter `\"a\"` adalah 97, dan huruf berikutnya berurutan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "The character code of `\"a\"` is 97, and the next letters follow in order. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Mengurangi 97 memberi posisi huruf dengan a = 0. Jadi d adalah 3, a adalah 0, dan b adalah 1. `total` menjumlahkan posisi itu, bukan kode aslinya.",
        en: "Subtracting 97 gives the position of the letter with a = 0. So d is 3, a is 0 and b is 1. `total` adds those positions, not the raw codes.",
      },
      task: {
        type: "trace",
        code: `word = "dab"
total = 0
for ch in word:
    position = ord(ch) - 97
    total += position`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["position", "total"] },
          { line: 5, visit: 2, variables: ["position", "total"] },
          { line: 5, visit: 3, variables: ["position", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-string-1-last-index",
      prompt: {
        id: "`last_index(text, ch)` harus mengembalikan index terakhir tempat karakter `ch` muncul di `text`, atau -1 jika tidak ada. Tulis dengan loop. `text` boleh kosong, dan huruf besar berbeda dari huruf kecil.",
        en: "`last_index(text, ch)` must return the last index where the character `ch` appears in `text`, or -1 when it does not. Write it with a loop. `text` may be empty, and uppercase differs from lowercase.",
      },
      starter: `def last_index(text, ch):
    pass`,
      solution: `def last_index(text, ch):
    for i in range(len(text) - 1, -1, -1):
        if text[i] == ch:
            return i
    return -1`,
      explanation: {
        id: "Mulai dari `len(text) - 1` dan berjalan mundur, sehingga temuan pertama adalah yang terakhir di string. Kesalahan umum adalah mulai dari `len(text)`, atau berhenti sebelum index 0.",
        en: "Start at `len(text) - 1` and walk backwards, so the first match is the last one in the string. Common mistakes are starting at `len(text)` or stopping before index 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'last_index("banana", "a")', expected: "5" },
          { call: 'last_index("banana", "b")', expected: "0" },
          { call: 'last_index("", "a")', expected: "-1", hidden: true },
          { call: 'last_index("Anna", "a")', expected: "3", hidden: true },
          { call: 'last_index("Abc", "a")', expected: "-1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-string-1-space-count",
      prompt: predict,
      ...varying(
        [2, 3],
        (int) => [int(0, 5), int(0, 5)],
        ([x, y]) => {
          const a = ["red", "blue", "green", "black", "gold", "pink"][x];
          const b = ["fox", "bird", "whale", "cat", "mouse", "lion"][y];
          const length = a.length + 1 + b.length;
          return {
            explanation: {
              id: `\`len\` menghitung ${a.length} huruf, 1 spasi, dan ${b.length} huruf, jadi ${length}. Spasi ada di index ${a.length}, sehingga baris kedua output adalah \`True\` dan huruf pertama kata kedua ada di index ${a.length + 1}. Kesalahan umum adalah tidak menghitung spasi.`,
              en: `\`len\` counts ${a.length} letters, 1 space and ${b.length} letters, so ${length}. The space is at index ${a.length}, so the second output line is \`True\` and the first letter of the second word is at index ${a.length + 1}. The common mistake is not to count the space.`,
            },
            task: {
              type: "output",
              code: `text = "${a} ${b}"
print(len(text))
print(text[${a.length}] == " ")
print(text[${a.length + 1}])
print(text[${a.length - 1}])`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-string-1-slice-limits",
      prompt: { id: "Perhatikan batas slice. Apa isi `a` dan `b`?", en: "Watch the limits of the slices. What do `a` and `b` hold?" },
      code: `word = "planet"
a = word[3:100]
b = word[4:2]`,
      choices: [
        {
          prompt: { id: "`a`", en: "`a`" },
          options: [
            { id: "`\"net\"`", en: "`\"net\"`" },
            { id: "`None`", en: "`None`" },
            { id: "`IndexError`", en: "`IndexError`" },
          ],
        },
        {
          prompt: { id: "`b`", en: "`b`" },
          options: [
            { id: "`\"an\"`", en: "`\"an\"`" },
            { id: "`IndexError`", en: "`IndexError`" },
            { id: "`\"\"` (string kosong)", en: "`\"\"` (empty string)" },
          ],
        },
      ],
      explanation: {
        id: "Slice tidak error saat batas akhir melewati panjang string, ia berhenti di karakter terakhir. Kalau `start` lebih besar dari `end`, hasilnya string kosong. Slice seperti ini tidak membalik urutan.",
        en: "A slice does not fail when the end is past the length of the string, it stops at the last character. When `start` is greater than `end`, the result is an empty string. Such a slice does not reverse the order.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "python-string-1-shift-letter",
      prompt: {
        id: "`chr(n)` adalah kebalikan `ord`: ia memberi karakter dengan kode `n`. Huruf a berkode 97 dan A berkode 65. Tulis semua output program, satu baris per print().",
        en: "`chr(n)` is the opposite of `ord`: it gives the character with code `n`. The letter a has code 97 and A has code 65. Write everything the program prints, one line per print().",
      },
      ...varying(
        [3, 4],
        (int) => [int(0, 12), int(2, 9)],
        ([p, k]) => {
          const code = 97 + p;
          const letter = String.fromCharCode(code);
          const next = String.fromCharCode(code + k);
          return {
            explanation: {
              id: `Kode ${letter} adalah ${code}. Menambah ${k} memberi ${code + k}, yaitu huruf ${next}. Huruf besar berjarak 32 dari huruf kecilnya, jadi ${code - 32} adalah huruf ${letter.toUpperCase()}.`,
              en: `The code of ${letter} is ${code}. Adding ${k} gives ${code + k}, which is the letter ${next}. An uppercase letter is 32 below its lowercase one, so ${code - 32} is the letter ${letter.toUpperCase()}.`,
            },
            task: {
              type: "output",
              code: `letter = "${letter}"
code = ord(letter)
print(code)
print(chr(code + ${k}))
print(chr(code - 32))`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-string-1-first-match",
      prompt: fill,
      ...varying(
        [1, 3],
        (int) => [int(0, 3), int(0, 5)],
        ([x, y]) => {
          const start = ["b", "fl", "pl", "st"][x];
          const word = `${start}a${["n", "t", "ss", "ck", "mp", "rd"][y]}a`;
          return {
            explanation: {
              id: `\`found\` mulai dari -1. Huruf a pertama ada di index ${start.length}, jadi \`found\` menjadi ${start.length} dan \`break\` langsung menghentikan loop. Huruf a di akhir tidak pernah diperiksa.`,
              en: `\`found\` starts at -1. The first a is at index ${start.length}, so \`found\` becomes ${start.length} and \`break\` ends the loop at once. The a at the end is never checked.`,
            },
            task: {
              type: "trace",
              code: `word = "${word}"
found = -1
for i in range(len(word)):
    if word[i] == "a":
        found = i
        break
print(found)`,
              checkpoints: [
                { line: 4, visit: 1, variables: ["i", "found"] },
                { line: 5, visit: 1, variables: ["i", "found"] },
                { line: 7, visit: 1, variables: ["found"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-string-1-double-letters",
      prompt: fill,
      ...varying(
        [2, 1, 1],
        (int) => [int(0, 3), int(0, 3), int(0, 3)],
        ([x, y, z]) => {
          const start = ["b", "co", "ma", "fu"][x];
          const double = ["ll", "tt", "nn", "ss"][y];
          const word = start + double + ["o", "er", "a", "y"][z];
          return {
            explanation: {
              id: `Setiap karakter dibandingkan dengan karakter di kirinya, jadi loop mulai dari \`i = 1\`. Kalau mulai dari 0, \`word[-1]\` akan membaca karakter terakhir. Pasangan ${double} ada di index ${start.length} dan ${start.length + 1}, sehingga \`count\` naik hanya saat \`i\` = ${start.length + 1}.`,
              en: `Each character is compared with the one on its left, so the loop starts at \`i = 1\`. Starting at 0 would make \`word[-1]\` read the last character. The pair ${double} is at indexes ${start.length} and ${start.length + 1}, so \`count\` rises only when \`i\` = ${start.length + 1}.`,
            },
            task: {
              type: "trace",
              code: `word = "${word}"
count = 0
for i in range(1, len(word)):
    if word[i] == word[i - 1]:
        count += 1
print(count)`,
              checkpoints: [
                { line: 4, visit: 1, variables: ["i", "count"] },
                { line: 4, visit: 2, variables: ["i", "count"] },
                { line: 4, visit: 3, variables: ["i", "count"] },
                { line: 6, visit: 1, variables: ["count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-string-1-lowercase-range",
      prompt: {
        id: "`code` adalah hasil `ord` dari satu karakter. Kondisi mana yang `True` tepat untuk semua huruf kecil a sampai z, dan tidak untuk karakter lain?",
        en: "`code` is the result of `ord` for one character. Which condition is `True` for exactly the lowercase letters a to z, and for no other character?",
      },
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "`code >= 97 or code <= 122`", en: "`code >= 97 or code <= 122`" },
            { id: "`code >= 97 and code <= 122`", en: "`code >= 97 and code <= 122`" },
            { id: "`code > 97 and code < 122`", en: "`code > 97 and code < 122`" },
            { id: "`code >= 65 and code <= 90`", en: "`code >= 65 and code <= 90`" },
          ],
        },
      ],
      explanation: {
        id: "a berkode 97 dan z berkode 122, dan keduanya harus ikut, jadi pakai `>=` dan `<=`. Dengan `or` setiap angka lolos. Rentang 65 sampai 90 adalah huruf besar.",
        en: "a has code 97 and z has code 122, and both must count, so use `>=` and `<=`. With `or` every number passes. The range 65 to 90 is the uppercase letters.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-string-1-ends-case",
      prompt: predict,
      ...varying(
        [1, 1],
        (int) => [int(0, 5), int(0, 4)],
        ([x, y]) => {
          const name = ["Anna", "Otto", "Elle", "Abba", "Hannah", "Ada"][x];
          const word = ["level", "noon", "radar", "civic", "kayak"][y];
          const last = name[name.length - 1];
          return {
            explanation: {
              id: `${name[0]} dan ${last} punya kode berbeda, jadi baris pertama output \`False\`. Setelah \`lower\` keduanya sama, jadi \`True\`. \`name\` sendiri tidak berubah. Pada ${word} huruf pertama dan terakhir sudah sama persis.`,
              en: `${name[0]} and ${last} have different codes, so the first output line is \`False\`. After \`lower\` they match, so \`True\`. \`name\` itself does not change. In ${word} the first and last letters already match exactly.`,
            },
            task: {
              type: "output",
              code: `name = "${name}"
word = "${word}"
print(name[0] == name[-1])
low = name.lower()
print(low[0] == low[-1])
print(name)
print(word[0] == word[-1])`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-string-1-count-vowels",
      prompt: {
        id: "Tulis `count_vowels(text)` yang menghitung huruf vokal a, e, i, o, u di `text`, baik huruf kecil maupun besar. Teks kosong menghasilkan 0.",
        en: "Write `count_vowels(text)`, which counts the vowels a, e, i, o, u in `text`, both lowercase and uppercase. An empty text gives 0.",
      },
      starter: `def count_vowels(text):
    pass`,
      solution: `def count_vowels(text):
    count = 0
    for ch in text.lower():
        if ch == "a" or ch == "e" or ch == "i" or ch == "o" or ch == "u":
            count += 1
    return count`,
      explanation: {
        id: "Ubah dulu ke huruf kecil supaya cukup memeriksa lima huruf. Setiap perbandingan harus ditulis lengkap: `ch == \"a\" or ch == \"e\"`, bukan `ch == \"a\" or \"e\"`.",
        en: "Turn the text into lowercase first so that five letters are enough. Every comparison must be written in full: `ch == \"a\" or ch == \"e\"`, not `ch == \"a\" or \"e\"`.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'count_vowels("banana")', expected: "3" },
          { call: 'count_vowels("sky")', expected: "0" },
          { call: 'count_vowels("")', expected: "0", hidden: true },
          { call: 'count_vowels("AEIOU")', expected: "5", hidden: true },
          { call: 'count_vowels("Good Idea")', expected: "5", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-string-1-letter-sum",
      prompt: {
        id: "`letter_sum(text)` harus menjumlahkan posisi huruf kecil di alfabet, dengan a = 1 sampai z = 26. Karakter lain, termasuk huruf besar dan spasi, tidak dihitung. Teks kosong menghasilkan 0. Kode ini salah. Perbaiki.",
        en: "`letter_sum(text)` must add up the alphabet positions of the lowercase letters, with a = 1 up to z = 26. Other characters, including uppercase letters and spaces, do not count. An empty text gives 0. This code is wrong. Fix it.",
      },
      starter: `def letter_sum(text):
    total = 0
    for ch in text:
        total += ord(ch) - 97
    return total`,
      solution: `def letter_sum(text):
    total = 0
    for ch in text:
        code = ord(ch)
        if code >= 97 and code <= 122:
            total += code - 96
    return total`,
      explanation: {
        id: "`ord(ch) - 97` memberi a = 0, jadi untuk a = 1 kurangi 96. Tanpa pemeriksaan rentang, spasi dan huruf besar ikut mengubah jumlahnya, bahkan bisa membuatnya negatif.",
        en: "`ord(ch) - 97` gives a = 0, so for a = 1 subtract 96. Without the range check, spaces and uppercase letters change the sum too and can even make it negative.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'letter_sum("abc")', expected: "6" },
          { call: 'letter_sum("z")', expected: "26" },
          { call: 'letter_sum("")', expected: "0", hidden: true },
          { call: 'letter_sum("a b!")', expected: "3", hidden: true },
          { call: 'letter_sum("AbC")', expected: "2", hidden: true },
        ],
      },
    },
  ],
};

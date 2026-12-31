import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "string-2" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const string2: LevelContent = {
  lesson: {
    level: "string-2",
    sections: [
      {
        title: { id: "Merangkai string baru", en: "Building a new string" },
        body: {
          id: "Bayangkan kamu membuat gelang manik-manik. Kamu mulai dari tali kosong dan menambah manik satu per satu. Di program, tali kosong itu adalah `\"\"`.\n\nKarena string tidak bisa diubah, `result += ch` membuat string berisi isi lama ditambah `ch`, lalu menyimpannya di `result`.\n\nPosisi menentukan urutan. `result += ch` menaruh karakter di belakang. `result = ch + result` menaruhnya di depan, sehingga hasilnya terbalik. Program di bawah menampilkan keduanya. Baris 6 mencetak `cat tac`.",
          en: "Imagine making a bead bracelet. You start with an empty thread and add beads one at a time. In a program, the empty thread is `\"\"`.\n\nBecause a string cannot be changed, `result += ch` makes a string holding the old content plus `ch`, then stores it in `result`.\n\nThe position decides the order. `result += ch` puts the character at the back. `result = ch + result` puts it in front, so the result is reversed. The program below shows both. Line 6 prints `cat tac`.",
        },
        code: `same = ""
back = ""
for ch in "cat":
    same += ch
    back = ch + back
print(same, back)`,
      },
      {
        title: { id: "split dan join", en: "split and join" },
        body: {
          id: "`split` memotong string menjadi list. `join` menggabungkan list berisi string kembali menjadi satu string. `join` dipanggil pada pemisahnya, misalnya `\", \".join(parts)`.\n\n`text.split()` memberi daftar kata. `list(text)` memberi daftar karakter. Pada `join`, pemisah hanya muncul di antara bagian, tidak di awal atau akhir.\n\nUntuk hasil yang panjang, kumpulkan potongan dulu di list dengan `append`, lalu panggil `join` sekali di akhir. Pemisahnya diurus otomatis. Dengan `+=`, kamu harus mencegah sendiri koma sisa di ujung.",
          en: "`split` cuts a string into a list. `join` glues a list of strings back into one string. You call `join` on the separator, for example `\", \".join(parts)`.\n\n`text.split()` gives a list of words. `list(text)` gives a list of characters. With `join`, the separator appears only between parts, never at the start or end.\n\nFor longer results, first collect the pieces in a list with `append`, then call `join` once at the end. The separators are handled for you. With `+=`, you must avoid a leftover comma at the end yourself.",
        },
        code: `parts = []
for word in "one two three".split():
    parts.append(word.upper())
print(", ".join(parts))`,
      },
      {
        title: { id: "Membalik dan mengecek palindrome", en: "Reversing and checking palindromes" },
        body: {
          id: "Palindrome adalah teks yang sama dibaca dari dua arah, seperti `level`. Salah satu cara mengeceknya: balik teksnya, lalu bandingkan dengan aslinya. Slice `text[::-1]` membuat salinan terbalik, karena langkahnya -1.\n\nCara lain memakai dua penunjuk, satu di awal dan satu di akhir. Bandingkan, lalu geser keduanya ke tengah. Begitu ada pasangan berbeda, jawabannya sudah pasti bukan.\n\nHuruf besar berbeda dari huruf kecil, jadi `Level` perlu diubah dulu dengan `lower`. Di program bawah, baris 2 mencetak `False` dan baris 4 mencetak `True`.",
          en: "A palindrome is a text that reads the same in both directions, like `level`. One way to check: reverse the text and compare it with the original. The slice `text[::-1]` makes a reversed copy, because its step is -1.\n\nAnother way uses two pointers, one at the start and one at the end. Compare, then move both toward the middle. As soon as a pair differs, the answer is definitely no.\n\nUppercase differs from lowercase, so `Level` needs `lower` first. In the program below, line 2 prints `False` and line 4 prints `True`.",
        },
        code: `word = "Level"
print(word[::-1] == word)
low = word.lower()
print(low[::-1] == low)`,
      },
      {
        title: { id: "Membandingkan urutan string", en: "Comparing string order" },
        body: {
          id: "`<` dan `>` pada string membandingkan kode karakter dari kiri ke kanan. Perbandingan selesai pada karakter pertama yang berbeda. Kalau satu string habis lebih dulu, yang lebih pendek dianggap lebih kecil.\n\nAkibatnya, `\"10\" < \"9\"` bernilai `True`, karena `1` lebih kecil dari `9`. Ini bukan perbandingan angka. Ubah dengan `int` jika kamu ingin nilai angkanya.\n\nHuruf besar Latin punya kode lebih kecil dari huruf kecil. Jadi `\"Zoo\" < \"ant\"` juga `True`.",
          en: "`<` and `>` on strings compare character codes from left to right. The comparison ends at the first character that differs. If one string runs out first, the shorter one counts as smaller.\n\nSo `\"10\" < \"9\"` is `True`, because `1` is smaller than `9`. This is not a number comparison. Convert with `int` if you want the numeric values.\n\nLatin uppercase letters have smaller codes than lowercase ones. So `\"Zoo\" < \"ant\"` is also `True`.",
        },
        code: `print("10" < "9")
print(int("10") < int("9"))
print("Zoo" < "ant")
print("car" < "cart")`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Perhatikan sisi mana karakter baru ditempel.\n\nCek pemisah pada `split` dan `join`. `\"\".join(parts)` menyambung tanpa jarak, sedangkan `\" \".join(parts)` memberi spasi. `split(\"\")` menimbulkan `ValueError`, jadi pakai `list(text)` untuk memecah per karakter.\n\nSebelum membandingkan teks, samakan huruf besar kecilnya, dan pastikan kamu memang ingin urutan karakter, bukan urutan angka.",
          en: "Watch which side a new character is attached to.\n\nCheck the separator in `split` and `join`. `\"\".join(parts)` joins without a gap, while `\" \".join(parts)` puts spaces in between. `split(\"\")` raises `ValueError`, so use `list(text)` to split into characters.\n\nBefore you compare texts, make the letter case the same, and make sure you really want character order, not number order.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-string-2-build-reverse",
      prompt: fill,
      explanation: {
        id: "Setiap karakter baru diletakkan di depan `result`, bukan di belakang. Jadi urutannya terbalik: m, lalu am, lalu pam.",
        en: "Each new character goes in front of `result`, not behind it. So the order is reversed: m, then am, then pam.",
      },
      task: {
        type: "trace",
        code: `word = "map"
result = ""
for ch in word:
    result = ch + result`,
        checkpoints: [
          { line: 4, visit: 1, variables: ["result"] },
          { line: 4, visit: 2, variables: ["result"] },
          { line: 4, visit: 3, variables: ["result"] },
        ],
      },
    },
    {
      ...base,
      id: "python-string-2-split-join",
      prompt: predict,
      explanation: {
        id: "`split(\"-\")` memotong di setiap tanda hubung dan menghasilkan tiga bagian. `join` hanya menaruh pemisah di antara bagian, tidak di ujung. String `date` sendiri tidak berubah.",
        en: "`split(\"-\")` cuts at every hyphen and gives three parts. `join` puts the separator only between parts, not at the ends. The string `date` itself does not change.",
      },
      task: {
        type: "output",
        code: `date = "2027-01-15"
parts = date.split("-")
print(len(parts))
print("/".join(parts))
print("".join(parts))
print(date)`,
      },
    },
    {
      ...base,
      id: "python-string-2-order",
      prompt: { id: "Apa hasil tiap perbandingan?", en: "What is the result of each comparison?" },
      code: `print("20" < "9")
print("mango" < "Zebra")`,
      choices: [
        {
          prompt: { id: "Baris 1", en: "Line 1" },
          options: [
            { id: "False", en: "False" },
            { id: "True", en: "True" },
            { id: "TypeError", en: "TypeError" },
          ],
        },
        {
          prompt: { id: "Baris 2", en: "Line 2" },
          options: [
            { id: "False", en: "False" },
            { id: "True", en: "True" },
            { id: "TypeError", en: "TypeError" },
          ],
        },
      ],
      explanation: {
        id: "String dibandingkan karakter demi karakter memakai kode karakter. `2` lebih kecil dari `9`, jadi `\"20\" < \"9\"` bernilai `True`. Huruf besar Latin berada sebelum huruf kecil, sehingga `\"Zebra\"` lebih kecil dari `\"mango\"` dan baris 2 `False`.",
        en: "Strings are compared character by character using character codes. `2` is smaller than `9`, so `\"20\" < \"9\"` is `True`. Latin uppercase letters come before lowercase ones, so `\"Zebra\"` is smaller than `\"mango\"` and line 2 is `False`.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-string-2-palindrome-trace",
      prompt: fill,
      explanation: {
        id: "`left` dan `right` bergerak ke tengah. Pasangan pertama sama (m dan m). Pasangan kedua berbeda (a dan o), jadi `ok` menjadi `False` dan `break` menghentikan loop sebelum `left` dan `right` berubah lagi.",
        en: "`left` and `right` move toward the middle. The first pair matches (m and m). The second pair differs (a and o), so `ok` becomes `False` and `break` ends the loop before `left` and `right` change again.",
      },
      task: {
        type: "trace",
        code: `word = "madom"
left = 0
right = len(word) - 1
ok = True
while left < right:
    if word[left] != word[right]:
        ok = False
        break
    left += 1
    right -= 1
print(ok)`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["left", "right", "ok"] },
          { line: 7, visit: 1, variables: ["left", "right", "ok"] },
          { line: 11, visit: 1, variables: ["left", "right", "ok"] },
        ],
      },
    },
    {
      ...base,
      id: "python-string-2-reverse-words",
      prompt: predict,
      explanation: {
        id: "`split()` menghasilkan list kata, jadi `[::-1]` pada list itu hanya membalik urutan kata. `[::-1]` pada string membalik semua karakter, termasuk huruf di dalam setiap kata. `text` sendiri tidak berubah.",
        en: "`split()` gives a list of words, so `[::-1]` on that list only reverses the word order. `[::-1]` on the string reverses every character, including the letters inside each word. `text` itself does not change.",
      },
      task: {
        type: "output",
        code: `text = "you are ok"
print(" ".join(text.split()[::-1]))
print(text[::-1])
print(text)`,
      },
    },
    {
      ...base,
      id: "python-string-2-is-palindrome",
      prompt: {
        id: "`is_palindrome(text)` harus mengembalikan `True` jika `text` sama dibaca dari depan dan belakang. Abaikan spasi dan perbedaan huruf besar dan kecil. `text` hanya berisi huruf Latin dan spasi, dan boleh kosong (hasilnya `True`). Kode ini hanya membandingkan apa adanya. Perbaiki.",
        en: "`is_palindrome(text)` must return `True` when `text` reads the same forwards and backwards. Ignore spaces and the difference between uppercase and lowercase. `text` holds only Latin letters and spaces, and may be empty (the result is `True`). This code compares it as it is. Fix it.",
      },
      starter: `def is_palindrome(text):
    return text[::-1] == text`,
      solution: `def is_palindrome(text):
    clean = text.lower().replace(" ", "")
    return clean[::-1] == clean`,
      explanation: {
        id: "Bersihkan dulu string-nya: ubah ke huruf kecil dengan `lower` dan buang spasi dengan `replace`. Baru bandingkan dengan versi terbaliknya. Lupa memakai versi bersih di salah satu sisi adalah kesalahan yang sering terjadi.",
        en: "Clean the string first: make it lowercase with `lower` and remove spaces with `replace`. Then compare it with its reverse. Forgetting to use the clean version on one side is a common mistake.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'is_palindrome("Level")', expected: "True" },
          { call: 'is_palindrome("hello")', expected: "False" },
          { call: 'is_palindrome("nurses run")', expected: "True", hidden: true },
          { call: 'is_palindrome("")', expected: "True", hidden: true },
          { call: 'is_palindrome("ab ca")', expected: "False", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-string-2-both-sides",
      prompt: fill,
      ...varying(
        [0, 2, 1, 1],
        (int) => [int(0, 2), int(0, 2), int(0, 2), int(0, 2)],
        ([w, x, y, z]) => {
          const [a, b, c, d] = ["abc"[w], "def"[x], "mno"[y], "rst"[z]];
          return {
            explanation: {
              id: `Saat \`i\` genap karakter ditempel di belakang, saat \`i\` ganjil di depan. Jadi \`result\` berubah menjadi ${a}, lalu ${b}${a}, lalu ${b}${a}${c}, lalu ${d}${b}${a}${c}.`,
              en: `When \`i\` is even the character goes to the back, when \`i\` is odd to the front. So \`result\` becomes ${a}, then ${b}${a}, then ${b}${a}${c}, then ${d}${b}${a}${c}.`,
            },
            task: {
              type: "trace",
              code: `word = "${a}${b}${c}${d}"
result = ""
for i in range(len(word)):
    if i % 2 == 0:
        result = result + word[i]
    else:
        result = word[i] + result
print(result)`,
              checkpoints: [
                { line: 5, visit: 1, variables: ["result"] },
                { line: 7, visit: 1, variables: ["result"] },
                { line: 5, visit: 2, variables: ["result"] },
                { line: 7, visit: 2, variables: ["result"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-string-2-trailing-comma",
      prompt: predict,
      ...varying(
        [1, 2, 0],
        (int) => [int(0, 2), int(0, 2), int(0, 2)],
        ([x, y, z]) => {
          const [a, b, c] = [["red", "tan", "sky"][x], ["tea", "jam", "oil"][y], ["cup", "pan", "box"][z]];
          return {
            explanation: {
              id: `Setiap putaran menambah kata dan satu koma, jadi ada koma sisa di ujung. \`line[:-1]\` membuang satu karakter terakhir itu. \`join\` hanya menaruh pemisah di antara bagian, sehingga tidak ada " + " di awal atau akhir.`,
              en: `Each round adds a word and a comma, so one comma is left at the end. \`line[:-1]\` drops that last character. \`join\` puts the separator only between parts, so there is no " + " at the start or end.`,
            },
            task: {
              type: "output",
              code: `words = ["${a}", "${b}", "${c}"]
line = ""
for word in words:
    line += word + ","
print(line)
print(line[:-1])
print(" + ".join(words))`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-string-2-empty-parts",
      prompt: predict,
      ...varying(
        [1, 1],
        (int) => [int(0, 5), int(0, 5)],
        ([x, y]) => {
          const a = ["ab", "cd", "ef", "gh", "ij", "kl"][x];
          const b = ["mn", "op", "qr", "st", "uv", "wx"][y];
          return {
            explanation: {
              id: `\`split(",")\` memotong di setiap koma. Koma di awal, koma di akhir, dan dua koma berurutan menghasilkan string kosong. Jadi ada 5 bagian, bukan 2.`,
              en: `\`split(",")\` cuts at every comma. A comma at the start, a comma at the end and two commas in a row give empty strings. So there are 5 parts, not 2.`,
            },
            task: {
              type: "output",
              code: `text = ",${a},,${b},"
parts = text.split(",")
print(len(parts))
print(parts)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-string-2-largest-text",
      prompt: fill,
      ...varying(
        [8, 31, 4],
        (int) => [int(6, 9), int(10, 59), int(2, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`values\` berisi string, jadi \`>\` membandingkan karakter, bukan nilai angka. \`"${a}"\` lebih besar dari \`"${b}"\` karena ${a} lebih besar dari ${String(b)[0]}. \`"${c}"\` tidak mengalahkan \`"${a}"\`. Sebagai angka, ${b} tetap lebih besar, sehingga baris terakhir mencetak \`True\`.`,
            en: `\`values\` holds strings, so \`>\` compares characters, not numbers. \`"${a}"\` is greater than \`"${b}"\` because ${a} is greater than ${String(b)[0]}. \`"${c}"\` does not beat \`"${a}"\`. As numbers, ${b} is still larger, so the last line prints \`True\`.`,
          },
          task: {
            type: "trace",
            code: `values = ["${b}", "${a}", "${c}"]
best = values[0]
for i in range(1, len(values)):
    if values[i] > best:
        best = values[i]
print(best)
print(int(values[0]) > int(best))`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["i", "best"] },
              { line: 5, visit: 1, variables: ["i", "best"] },
              { line: 4, visit: 2, variables: ["i", "best"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-string-2-prefix-order",
      prompt: { id: "Apa hasil tiap perbandingan?", en: "What is the result of each comparison?" },
      code: `print("sun" < "sunday")
print("b" < "apple")`,
      choices: [
        {
          prompt: { id: "Baris 1", en: "Line 1" },
          options: [
            { id: "True", en: "True" },
            { id: "False", en: "False" },
          ],
        },
        {
          prompt: { id: "Baris 2", en: "Line 2" },
          options: [
            { id: "True", en: "True" },
            { id: "False", en: "False" },
          ],
        },
      ],
      explanation: {
        id: "`\"sun\"` habis lebih dulu dan semua karakternya sama dengan awal `\"sunday\"`, jadi ia lebih kecil. Pada baris 2 karakter pertama sudah berbeda: b lebih besar dari a. Panjang tidak ikut menentukan di sini.",
        en: "`\"sun\"` runs out first and all its characters match the start of `\"sunday\"`, so it is smaller. On line 2 the first characters already differ: b is greater than a. Length does not matter here.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "python-string-2-join-letters",
      prompt: { id: "Perhatikan di mana `join` dipanggil. `word` berisi `\"abc\"`.", en: "Watch where `join` is called. `word` holds `\"abc\"`." },
      choices: [
        {
          prompt: { id: "Ekspresi yang menghasilkan `\"a-b-c\"`", en: "The expression that gives `\"a-b-c\"`" },
          options: [
            { id: "`word.join(\"-\")`", en: "`word.join(\"-\")`" },
            { id: "`\"-\".join(word)`", en: "`\"-\".join(word)`" },
            { id: "`\"\".join(word.split(\"-\"))`", en: "`\"\".join(word.split(\"-\"))`" },
          ],
        },
        {
          prompt: { id: "Hasil `\"-\".join([\"x\"])`", en: "The result of `\"-\".join([\"x\"])`" },
          options: [
            { id: "`\"x\"`", en: "`\"x\"`" },
            { id: "`\"x-\"`", en: "`\"x-\"`" },
            { id: "`\"-x\"`", en: "`\"-x\"`" },
          ],
        },
      ],
      explanation: {
        id: "`join` dipanggil pada pemisah, dan string yang diberikan dibaca per karakter, jadi `\"-\".join(word)` memberi `\"a-b-c\"`. `word.join(\"-\")` terbalik: `\"abc\"` menjadi pemisah, dan hasilnya hanya `\"-\"`. Dengan satu bagian tidak ada pemisah.",
        en: "`join` is called on the separator, and a string argument is read character by character, so `\"-\".join(word)` gives `\"a-b-c\"`. `word.join(\"-\")` is the wrong way round: `\"abc\"` is the separator and the result is just `\"-\"`. With one part no separator appears.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-string-2-capitalize",
      prompt: predict,
      ...varying(
        [1, 1],
        (int) => [int(0, 5), int(0, 4)],
        ([x, y]) => {
          const first = ["ana", "budi", "citra", "dewi", "eka", "fajar"][x];
          const last = ["putri", "wijaya", "lestari", "halim", "santoso"][y];
          return {
            explanation: {
              id: `Di setiap kata, huruf di index 0 dijadikan huruf besar lalu disambung dengan sisanya, \`parts[i][1:]\`. Hasilnya disimpan kembali ke list, jadi baris terakhir output memakai huruf besar: ${first[0].toUpperCase()}${last[0].toUpperCase()}.`,
              en: `In each word, the letter at index 0 is made uppercase and joined with the rest, \`parts[i][1:]\`. The result is stored back in the list, so the last output line uses the capitals: ${first[0].toUpperCase()}${last[0].toUpperCase()}.`,
            },
            task: {
              type: "output",
              code: `name = "${first} ${last}"
parts = name.split()
for i in range(len(parts)):
    parts[i] = parts[i][0].upper() + parts[i][1:]
print(" ".join(parts))
print(name)
print(parts[0][0] + parts[1][0])`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-string-2-compress",
      prompt: {
        id: "Tulis `compress(text)` yang mengganti setiap deretan karakter sama dengan karakternya diikuti jumlahnya. Contoh: `\"aaab\"` menjadi `\"a3b1\"`. Teks kosong menghasilkan string kosong.",
        en: "Write `compress(text)`, which replaces every run of equal characters with the character followed by the run length. Example: `\"aaab\"` becomes `\"a3b1\"`. An empty text gives an empty string.",
      },
      starter: `def compress(text):
    pass`,
      solution: `def compress(text):
    result = ""
    count = 0
    for i in range(len(text)):
        count += 1
        if i == len(text) - 1 or text[i] != text[i + 1]:
            result += text[i] + str(count)
            count = 0
    return result`,
      explanation: {
        id: "Hitung panjang deretan, dan saat karakter berikutnya berbeda atau teks habis, tempel karakter serta `str(count)` lalu mulai dari 0 lagi. Kesalahan umum adalah lupa menulis deretan terakhir.",
        en: "Count the length of the run, and when the next character differs or the text ends, append the character and `str(count)`, then start from 0 again. The common mistake is to forget the last run.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'compress("aaab")', expected: '"a3b1"' },
          { call: 'compress("abc")', expected: '"a1b1c1"' },
          { call: 'compress("")', expected: '""', hidden: true },
          { call: 'compress("aabaa")', expected: '"a2b1a2"', hidden: true },
          { call: 'compress("zzzzzzzzzzzz")', expected: '"z12"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-string-2-each-word",
      prompt: {
        id: "`reverse_each_word(text)` harus membalik huruf di setiap kata, tetapi urutan katanya tetap. Kata dipisahkan satu spasi. Contoh: `\"ab cd\"` menjadi `\"ba dc\"`. Teks kosong menghasilkan string kosong. Kode ini salah. Perbaiki.",
        en: "`reverse_each_word(text)` must reverse the letters of every word but keep the order of the words. Words are separated by one space. Example: `\"ab cd\"` becomes `\"ba dc\"`. An empty text gives an empty string. This code is wrong. Fix it.",
      },
      starter: `def reverse_each_word(text):
    return text[::-1]`,
      solution: `def reverse_each_word(text):
    words = text.split()
    for i in range(len(words)):
        words[i] = words[i][::-1]
    return " ".join(words)`,
      explanation: {
        id: "Membalik seluruh string juga membalik urutan kata. Potong dulu menjadi kata, balik tiap kata sendiri, lalu gabungkan lagi dengan spasi.",
        en: "Reversing the whole string also reverses the order of the words. Cut into words first, reverse each word on its own, then join them with spaces again.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'reverse_each_word("ab cd")', expected: '"ba dc"' },
          { call: 'reverse_each_word("hello")', expected: '"olleh"' },
          { call: 'reverse_each_word("")', expected: '""', hidden: true },
          { call: 'reverse_each_word("go is fun")', expected: '"og si nuf"', hidden: true },
          { call: 'reverse_each_word("A b")', expected: '"A b"', hidden: true },
        ],
      },
    },
  ],
};

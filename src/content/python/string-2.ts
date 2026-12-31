import type { LevelContent } from "../types";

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
  ],
};

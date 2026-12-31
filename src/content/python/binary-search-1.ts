import type { LevelContent } from "../types";

const base = { version: 1, level: "binary-search-1" };

export const binarySearch1: LevelContent = {
  lesson: {
    level: "binary-search-1",
    sections: [
      {
        title: { id: "Membuang separuh", en: "Throwing away half" },
        body: {
          id: `Bayangkan kamu menebak angka 1 sampai 100, dan setiap tebakan dijawab "terlalu kecil" atau "terlalu besar". Tebakan terbaik adalah di tengah, karena apa pun jawabannya, sekitar separuh kemungkinan hilang.

Binary search memakai ide itu pada list yang sudah urut. Lihat elemen tengah. Kalau cocok, selesai. Kalau terlalu kecil, semua di kirinya juga tidak mungkin cocok, jadi buang. Kalau terlalu besar, buang sisi kanan.

Syaratnya satu: datanya harus urut. Pada list acak, kamu tidak bisa menyimpulkan apa pun dari elemen tengah, dan hasilnya bisa salah.`,
          en: `Imagine you guess a number from 1 to 100, and every guess is answered with "too small" or "too large". The best guess is in the middle, because whatever the answer is, about half of the options disappear.

Binary search uses that idea on a sorted list. Look at the middle element. If it matches, you are done. If it is too small, nothing on its left can match either, so drop it. If it is too large, drop the right side.

There is one condition: the data must be sorted. On a random list you cannot conclude anything from the middle element, and the result can be wrong.`,
        },
      },
      {
        title: { id: "lo, hi, dan mid", en: "lo, hi and mid" },
        body: {
          id: `\`lo\` dan \`hi\` menandai rentang yang masih mungkin berisi target, keduanya termasuk. \`mid\` adalah tengahnya, dihitung dengan \`(lo + hi) // 2\`. Operator \`//\` membulatkan ke bawah. Kalau kamu memakai \`/\`, hasilnya float, dan float tidak bisa dipakai sebagai indeks.

Loop berjalan selama \`lo <= hi\`. Saat keduanya sama, masih ada satu elemen yang harus diperiksa. Setelah \`mid\` ditolak, \`lo\` menjadi \`mid + 1\` atau \`hi\` menjadi \`mid - 1\`. Kalau \`lo\` melewati \`hi\`, rentangnya kosong dan target tidak ada.`,
          en: `\`lo\` and \`hi\` mark the range that may still hold the target, both included. \`mid\` is its middle, computed as \`(lo + hi) // 2\`. The \`//\` operator rounds down. If you use \`/\`, the result is a float, and a float cannot be used as an index.

The loop runs while \`lo <= hi\`. When the two are equal there is still one element to check. After \`mid\` is rejected, \`lo\` becomes \`mid + 1\` or \`hi\` becomes \`mid - 1\`. If \`lo\` passes \`hi\`, the range is empty and the target is missing.`,
        },
      },
      {
        title: { id: "Contoh langkah demi langkah", en: "A step by step example" },
        body: {
          id: `Kita mencari 25 di list berisi tujuh angka. Awalnya \`lo\` = 0 dan \`hi\` = 6, jadi \`mid\` = 3. Nilai di sana 18, terlalu kecil, sehingga \`lo\` menjadi 4.

Sekarang \`mid\` = 5 dengan nilai 39, terlalu besar, sehingga \`hi\` menjadi 4. Lalu \`lo\` dan \`hi\` sama-sama 4, \`mid\` = 4, dan nilainya 25. Program mencetak 4 setelah tiga pemeriksaan. Linear search dari depan butuh lima.`,
          en: `We look for 25 in a list of seven numbers. At first \`lo\` = 0 and \`hi\` = 6, so \`mid\` = 3. The value there is 18, too small, so \`lo\` becomes 4.

Now \`mid\` = 5 with value 39, too large, so \`hi\` becomes 4. Then \`lo\` and \`hi\` are both 4, \`mid\` = 4, and its value is 25. The program prints 4 after three checks. Linear search from the front needs five.`,
        },
        code: `def search(xs, target):
    lo = 0
    hi = len(xs) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if xs[mid] == target:
            return mid
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(search([3, 7, 11, 18, 25, 39, 52], 25))`,
      },
      {
        title: { id: "Kenapa cepat", en: "Why it is fast" },
        body: {
          id: `Setiap putaran menyisakan paling banyak separuh rentang. Untuk 1000 elemen, paling banyak 10 putaran. Untuk sekitar satu juta elemen, paling banyak 20.

Jadi waktunya O(log n) pada worst case, dan O(1) kalau elemen tengah pertama langsung cocok. Versi dengan loop hanya memakai beberapa variabel, jadi memorinya O(1). Jangan memotong list dengan slice seperti \`xs[mid + 1:]\`, karena slice membuat salinan dan butuh O(n).

Kalau data belum urut, mengurutkannya dulu juga butuh biaya. Untuk satu pencarian saja, linear search lebih murah.`,
          en: `Every turn keeps at most half of the range. For 1000 elements there are at most 10 turns. For about a million elements there are at most 20.

So the time is O(log n) in the worst case, and O(1) when the first middle element already matches. The loop version uses only a few variables, so its memory is O(1). Do not cut the list with a slice such as \`xs[mid + 1:]\`, because a slice makes a copy and costs O(n).

If the data is not sorted yet, sorting it first also has a cost. For a single search, linear search is cheaper.`,
        },
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: `Memakai \`lo < hi\` pada versi ini, sehingga elemen terakhir dalam rentang tidak diperiksa. Menulis \`lo = mid\`, sehingga loop bisa macet. Menulis \`/\` alih-alih \`//\`. Terbalik antara menggeser \`lo\` dan \`hi\`. Uji dengan list kosong, satu elemen, target di ujung, dan target yang tidak ada.`,
          en: `Using \`lo < hi\` in this version, so the last element of the range is not checked. Writing \`lo = mid\`, so the loop can get stuck. Writing \`/\` instead of \`//\`. Mixing up which of \`lo\` and \`hi\` moves. Test with an empty list, one element, a target at an end and a missing target.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-binary-search-1-bounds",
      prompt: {
        id: "xs urut naik. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "xs is sorted in ascending order. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Pertama mid = 3 bernilai 15, terlalu kecil, jadi lo menjadi 4. Lalu mid = 5 bernilai 28, terlalu besar, jadi hi menjadi 4. Terakhir mid = 4 cocok. Kesalahan yang sering terjadi adalah lupa bahwa mid dihitung ulang dari lo dan hi yang baru.",
        en: "First mid = 3 holds 15, which is too small, so lo becomes 4. Then mid = 5 holds 28, too large, so hi becomes 4. Last, mid = 4 matches. A common mistake is to forget that mid is computed again from the new lo and hi.",
      },
      task: {
        type: "trace",
        code: `xs = [2, 6, 11, 15, 20, 28, 41]
target = 20
lo = 0
hi = len(xs) - 1
found = -1
while lo <= hi:
    mid = (lo + hi) // 2
    if xs[mid] == target:
        found = mid
        break
    elif xs[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1
print(found)`,
        checkpoints: [
          { line: 12, visit: 1, variables: ["mid", "lo", "hi"] },
          { line: 14, visit: 1, variables: ["mid", "lo", "hi"] },
          { line: 9, visit: 1, variables: ["mid", "found"] },
        ],
      },
    },
    {
      ...base,
      id: "python-binary-search-1-which-mids",
      prompt: {
        id: "Binary search mencari 5 di [1, 3, 5, 7, 9, 11, 13, 15, 17]. Mulai dengan lo = 0 dan hi = 8, mid = (lo + hi) // 2, dan pencarian berhenti saat cocok.",
        en: "Binary search looks for 5 in [1, 3, 5, 7, 9, 11, 13, 15, 17]. It starts with lo = 0 and hi = 8, mid = (lo + hi) // 2, and the search stops on a match.",
      },
      choices: [
        {
          prompt: { id: "Indeks mid yang diperiksa, berurutan", en: "The mid indexes checked, in order" },
          options: [
            { id: "0, 1, 2", en: "0, 1, 2" },
            { id: "4, 1, 2", en: "4, 1, 2" },
            { id: "4, 2", en: "4, 2" },
            { id: "4, 6, 7", en: "4, 6, 7" },
          ],
        },
      ],
      explanation: {
        id: "mid pertama 4 bernilai 9, terlalu besar, jadi hi = 3. mid berikutnya 3 // 2 = 1 bernilai 3, terlalu kecil, jadi lo = 2. Lalu mid = 5 // 2 = 2 bernilai 5. Jawaban 4, 2 muncul kalau pembulatannya ke atas.",
        en: "The first mid is 4, which holds 9, too large, so hi = 3. The next mid is 3 // 2 = 1, which holds 3, too small, so lo = 2. Then mid = 5 // 2 = 2, which holds 5. The answer 4, 2 comes from rounding up.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-binary-search-1-index-of",
      prompt: {
        id: "xs urut naik tanpa nilai ganda. Tulis index_of_sorted(xs, target) yang mengembalikan indeks target, atau -1 jika tidak ada. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
        en: "xs is sorted in ascending order with no repeated values. Write index_of_sorted(xs, target), which returns the index of target, or -1 if it is missing. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
      },
      starter: `def index_of_sorted(xs, target):
    pass`,
      solution: `def index_of_sorted(xs, target):
    lo = 0
    hi = len(xs) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if xs[mid] == target:
            return mid
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      explanation: {
        id: "Rentang lo sampai hi selalu berisi satu-satunya tempat target mungkin berada. Kondisi lo <= hi penting, karena rentang berisi satu elemen masih harus diperiksa. mid + 1 dan mid - 1 memastikan rentangnya selalu menyusut.",
        en: "The range from lo to hi always holds the only places where target can be. The condition lo <= hi matters, because a range with one element still has to be checked. mid + 1 and mid - 1 make sure the range always shrinks.",
      },
      task: {
        type: "code",
        tests: [
          { call: "index_of_sorted([2, 5, 8, 13], 8)", expected: "2" },
          { call: "index_of_sorted([2, 5, 8, 13], 6)", expected: "-1" },
          { call: "index_of_sorted([], 3)", expected: "-1", hidden: true },
          { call: "index_of_sorted([4], 4)", expected: "0", hidden: true },
          { call: "index_of_sorted([-8, -3, 0, 6], -8)", expected: "0", hidden: true },
          {
            call: "(lambda xs: sum(index_of_sorted(xs, 19998 - q * 2) for q in range(600)))([i * 2 for i in range(10000)])",
            expected: "5819700",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "python-binary-search-1-steps",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 40, apa rumusnya, dan bagaimana pertumbuhannya? log berarti log basis 2, dan floor() membulatkan ke bawah.",
        en: "Count only the print() calls when work(n) is called once. How many are there for n = 40, what is the formula, and how does it grow? log means base 2 log, and floor() rounds down.",
      },
      explanation: {
        id: "Target n lebih besar dari semua nilai, jadi setiap putaran membuang mid dan bagian kiri. Ukuran rentang menjadi n, lalu n // 2, dan seterusnya sampai habis. Untuk n = 40: 40, 20, 10, 5, 2, 1, yaitu 6 print atau floor(log n) + 1.",
        en: "The target n is larger than every value, so each turn drops mid and the left part. The range size goes n, then n // 2, and so on until nothing is left. For n = 40: 40, 20, 10, 5, 2, 1, so 6 prints or floor(log n) + 1.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    xs = list(range(n))
    lo = 0
    hi = n - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        print(mid)
        if xs[mid] < n:
            lo = mid + 1
        else:
            hi = mid - 1`,
        call: "work(n)",
        n: 40,
        formula: "floor(log n)+1",
        growth: "logarithmic",
      },
    },
    {
      ...base,
      id: "python-binary-search-1-unsorted",
      prompt: {
        id: "Perhatikan bahwa xs tidak urut. Tulis semua output program, satu baris per print().",
        en: "Note that xs is not sorted. Write everything the program prints, one line per print().",
      },
      explanation: {
        id: "Untuk 8 dan 6, pencarian membuang separuh yang sebenarnya berisi target, jadi hasilnya False. Nilai 2 ditemukan hanya karena kebetulan berada di tengah. Binary search hanya bisa diandalkan pada data yang urut.",
        en: "For 8 and 6 the search throws away the half that really holds the target, so it returns False. The value 2 is found only because it happens to sit in the middle. Binary search is reliable only on sorted data.",
      },
      task: {
        type: "output",
        code: `def has(xs, target):
    lo = 0
    hi = len(xs) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if xs[mid] == target:
            return True
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False

xs = [6, 8, 2, 9, 4]
print(has(xs, 8))
print(has(xs, 6))
print(has(xs, 2))`,
      },
    },
    {
      ...base,
      id: "python-binary-search-1-descending",
      prompt: {
        id: "xs urut TURUN tanpa nilai ganda. Tulis index_in_descending(xs, target) yang mengembalikan indeks target, atau -1 jika tidak ada. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
        en: "xs is sorted in DESCENDING order with no repeated values. Write index_in_descending(xs, target), which returns the index of target, or -1 if it is missing. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
      },
      starter: `def index_in_descending(xs, target):
    pass`,
      solution: `def index_in_descending(xs, target):
    lo = 0
    hi = len(xs) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if xs[mid] == target:
            return mid
        if xs[mid] > target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      explanation: {
        id: "Pada urutan turun, nilai yang lebih kecil ada di kanan. Jadi jika xs[mid] lebih besar dari target, geser lo ke kanan. Kesalahan yang sering terjadi adalah menyalin perbandingan dari versi urut naik.",
        en: "In descending order the smaller values are on the right. So when xs[mid] is larger than target, move lo to the right. A common mistake is to copy the comparison from the ascending version.",
      },
      task: {
        type: "code",
        tests: [
          { call: "index_in_descending([30, 17, 9, 4], 9)", expected: "2" },
          { call: "index_in_descending([30, 17, 9, 4], 10)", expected: "-1" },
          { call: "index_in_descending([], 1)", expected: "-1", hidden: true },
          { call: "index_in_descending([5], 5)", expected: "0", hidden: true },
          { call: "index_in_descending([6, 0, -7], -7)", expected: "2", hidden: true },
          {
            call: "(lambda xs: sum(index_in_descending(xs, 2 + q * 2) for q in range(600)))([20000 - i * 2 for i in range(10000)])",
            expected: "5819700",
            hidden: true,
          },
        ],
      },
    },
  ],
};

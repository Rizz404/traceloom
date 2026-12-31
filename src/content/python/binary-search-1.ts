import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "python-binary-search-1-given-range",
      prompt: {
        id: "search() hanya mencari di rentang indeks first sampai last. Tulis semua output program, satu baris per print().",
        en: "search() looks only in the index range first to last. Write everything the program prints, one line per print().",
      },
      ...varying(
        [5, 3, 5, 2, 4, 3, 2, 3],
        (int) => [int(1, 9), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(1, 5)],
        ([start, a, b, c, d, e, f, k]) => {
          const xs = [a, b, c, d, e, f].reduce((list, gap) => [...list, list[list.length - 1] + gap], [start]);
          return {
            explanation: {
              id: `${xs[k]} ada di indeks ${k}. Ia ditemukan hanya kalau indeks ${k} ada di dalam rentang. Rentang ${k} sampai ${k} berisi satu elemen dan tetap diperiksa, karena first dan last sama-sama termasuk. Rentang yang berhenti di ${k - 1} atau mulai di ${k + 1} menghasilkan -1.`,
              en: `${xs[k]} is at index ${k}. It is found only when index ${k} is inside the range. The range ${k} to ${k} holds one element and is still checked, because first and last are both included. A range that stops at ${k - 1} or starts at ${k + 1} gives -1.`,
            },
            task: {
              type: "output",
              code: `xs = [${xs.join(", ")}]

def search(target, first, last):
    lo = first
    hi = last
    while lo <= hi:
        mid = (lo + hi) // 2
        if xs[mid] == target:
            return mid
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(search(${xs[k]}, 0, ${k - 1}))
print(search(${xs[k]}, ${k}, ${k}))
print(search(${xs[k]}, ${k + 1}, 6))
print(search(${xs[k]}, 0, 6))`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-binary-search-1-crossed",
      prompt: {
        id: "Target tidak ada di xs. Tulis semua output program, satu baris per print().",
        en: "The target is not in xs. Write everything the program prints, one line per print().",
      },
      ...varying(
        [6, 2, 4, 3, 5, 2, 4, 3],
        (int) => [int(1, 9), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(2, 6), int(0, 5)],
        ([start, a, b, c, d, e, f, k]) => {
          const xs = [a, b, c, d, e, f].reduce((list, gap) => [...list, list[list.length - 1] + gap], [start]);
          const target = xs[k] + 1;
          return {
            explanation: {
              id: `${target} seharusnya berada di antara ${xs[k]} (indeks ${k}) dan ${xs[k + 1]} (indeks ${k + 1}). Loop baru berhenti saat lo melewati hi, jadi lo = ${k + 1} dan hi = ${k}. Banyak orang mengira lo dan hi berhenti di angka yang sama.`,
              en: `${target} would belong between ${xs[k]} (index ${k}) and ${xs[k + 1]} (index ${k + 1}). The loop stops only when lo passes hi, so lo = ${k + 1} and hi = ${k}. Many people expect lo and hi to stop at the same number.`,
            },
            task: {
              type: "output",
              code: `xs = [${xs.join(", ")}]
target = ${target}
lo = 0
hi = len(xs) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if xs[mid] == target:
        break
    if xs[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1
print(lo)
print(hi)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-binary-search-1-strict",
      prompt: {
        id: "Perhatikan kondisi loop: lo < hi, bukan lo <= hi. Tulis semua output program, satu baris per print().",
        en: "Note the loop condition: lo < hi, not lo <= hi. Write everything the program prints, one line per print().",
      },
      explanation: {
        id: "20 cocok pada mid = 2, dan 7 cocok pada mid = 0. Untuk 13 dan 36, lo dan hi bertemu tepat di indeks target, lalu loop berhenti sebelum memeriksanya, jadi hasilnya -1. Dengan lo <= hi keduanya ditemukan.",
        en: "20 matches at mid = 2, and 7 matches at mid = 0. For 13 and 36, lo and hi meet exactly at the index of the target, and the loop stops before checking it, so the result is -1. With lo <= hi both are found.",
      },
      task: {
        type: "output",
        code: `def search(xs, target):
    lo = 0
    hi = len(xs) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if xs[mid] == target:
            return mid
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

xs = [7, 13, 20, 27, 36]
print(search(xs, 20))
print(search(xs, 7))
print(search(xs, 13))
print(search(xs, 36))`,
      },
    },
    {
      ...base,
      id: "python-binary-search-1-words",
      prompt: {
        id: "Binary search juga bisa dipakai pada string yang urut abjad: < berarti lebih dulu di abjad. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Binary search also works on strings in alphabetical order: < means earlier in the alphabet. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 3],
        (int) => [int(0, 9), int(0, 3)],
        ([offset, half]) => {
          const words = "ant bear cat deer eagle fox goat horse lion mouse otter panda rabbit shark tiger wolf".split(" ").slice(offset, offset + 7);
          const at = half * 2;
          const second = at < 3 ? 1 : 5;
          return {
            explanation: {
              id: `Target "${words[at]}". mid = 3 berisi "${words[3]}", jadi ${at < 3 ? "hi = 2" : "lo = 4"}. Lalu mid = ${second} berisi "${words[second]}", dan terakhir mid = ${at}. Yang penting datanya urut, tidak harus berupa angka.`,
              en: `The target is "${words[at]}". mid = 3 holds "${words[3]}", so ${at < 3 ? "hi = 2" : "lo = 4"}. Then mid = ${second} holds "${words[second]}", and last mid = ${at}. What matters is that the data is sorted, not that it is numbers.`,
            },
            task: {
              type: "trace",
              code: `xs = [${words.map((w) => `"${w}"`).join(", ")}]
target = "${words[at]}"
lo = 0
hi = len(xs) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if xs[mid] == target:
        break
    if xs[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1
print(target)`,
              checkpoints: [
                { line: 6, visit: 1, variables: ["mid", "lo", "hi"] },
                { line: 6, visit: 2, variables: ["mid", "lo", "hi"] },
                { line: 6, visit: 3, variables: ["mid", "lo", "hi"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-binary-search-1-guess",
      prompt: {
        id: "Komputer menebak angka rahasia antara 1 dan 200. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "The computer guesses a secret number between 1 and 200. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [137],
        (int) => [int(101, 149)],
        ([secret]) => ({
          explanation: {
            id: `Tebakan pertama 201 // 2 = 100 terlalu kecil, jadi lo = 101. Tebakan kedua 301 // 2 = 150 lebih besar dari ${secret}, jadi hi = 149. Tebakan ketiga 250 // 2 = 125. Rentangnya 1 sampai 200, jadi tidak perlu list sama sekali.`,
            en: `The first guess 201 // 2 = 100 is too small, so lo = 101. The second guess 301 // 2 = 150 is larger than ${secret}, so hi = 149. The third guess is 250 // 2 = 125. The range is 1 to 200, so no list is needed at all.`,
          },
          task: {
            type: "trace",
            code: `secret = ${secret}
lo = 1
hi = 200
tries = 0
while lo <= hi:
    mid = (lo + hi) // 2
    tries += 1
    if mid == secret:
        break
    if mid < secret:
        lo = mid + 1
    else:
        hi = mid - 1
print(tries)`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["mid", "tries"] },
              { line: 7, visit: 2, variables: ["mid", "lo", "hi", "tries"] },
              { line: 7, visit: 3, variables: ["mid", "lo", "hi", "tries"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-binary-search-1-grow",
      prompt: {
        id: "Pada list urut berisi 1000 nilai, binary search memeriksa paling banyak 10 elemen. Paling banyak berapa elemen diperiksa jika isinya 16000 nilai?",
        en: "On a sorted list of 1000 values, binary search checks at most 10 elements. At most how many does it check when there are 16000 values?",
      },
      choices: [
        {
          prompt: { id: "Pemeriksaan terbanyak", en: "Most checks" },
          options: [
            { id: "14", en: "14" },
            { id: "160", en: "160" },
            { id: "40", en: "40" },
            { id: "11", en: "11" },
          ],
        },
      ],
      explanation: {
        id: "16000 adalah 1000 yang digandakan empat kali. Setiap penggandaan hanya menambah satu pemeriksaan, karena satu pemeriksaan membuang separuh. Jadi 10 + 4 = 14. Jawaban 160 muncul kalau biayanya dikira naik sebanding dengan jumlah data.",
        en: "16000 is 1000 doubled four times. Each doubling adds only one check, because one check throws away half. So 10 + 4 = 14. The answer 160 comes from thinking the cost grows in step with the data.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-binary-search-1-duplicates",
      prompt: {
        id: "Binary search biasa (berhenti begitu cocok, mid = (lo + hi) // 2) mencari 8 di [2, 3, 8, 8, 8, 8, 8, 10, 14]. Indeks berapa yang dikembalikan?",
        en: "A plain binary search (it stops on the first match, mid = (lo + hi) // 2) looks for 8 in [2, 3, 8, 8, 8, 8, 8, 10, 14]. Which index does it return?",
      },
      choices: [
        {
          prompt: { id: "Indeks yang dikembalikan", en: "Returned index" },
          options: [
            { id: "2", en: "2" },
            { id: "4", en: "4" },
            { id: "6", en: "6" },
            { id: "-1", en: "-1" },
          ],
        },
      ],
      explanation: {
        id: "mid pertama 8 // 2 = 4 sudah bernilai 8, jadi pencarian langsung berhenti. Ia tidak mencari kemunculan pertama (indeks 2) atau terakhir (indeks 6). Nilai ganda membuat hasilnya tergantung posisi mid.",
        en: "The first mid, 8 // 2 = 4, already holds 8, so the search stops at once. It does not look for the first appearance (index 2) or the last one (index 6). With repeated values the result depends on where mid lands.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-binary-search-1-count-checks",
      prompt: {
        id: "xs urut naik tanpa nilai ganda. Tulis count_checks(xs, target) yang mengembalikan berapa elemen diperiksa binary search (mid = (lo + hi) // 2, berhenti saat cocok). Target yang tidak ada tetap dihitung pemeriksaannya. Untuk list kosong hasilnya 0.",
        en: "xs is sorted in ascending order with no repeated values. Write count_checks(xs, target), which returns how many elements binary search checks (mid = (lo + hi) // 2, stop on a match). Checks are counted for a missing target too. For an empty list the result is 0.",
      },
      starter: `def count_checks(xs, target):
    pass`,
      solution: `def count_checks(xs, target):
    lo = 0
    hi = len(xs) - 1
    checks = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        checks += 1
        if xs[mid] == target:
            break
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return checks`,
      explanation: {
        id: "Tambah penghitung tepat saat elemen mid diperiksa, sebelum ada kemungkinan keluar dari loop. Kalau ditambah setelah pengecekan cocok, pemeriksaan yang berhasil tidak terhitung.",
        en: "Add to the counter right when the mid element is checked, before there is any way to leave the loop. If you add after the match test, the successful check is not counted.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_checks([2, 4, 6, 8, 10, 12, 14], 8)", expected: "1" },
          { call: "count_checks([2, 4, 6, 8, 10, 12, 14], 14)", expected: "3" },
          { call: "count_checks([], 4)", expected: "0", hidden: true },
          { call: "count_checks([9], 9)", expected: "1", hidden: true },
          { call: "count_checks([2, 4, 6, 8, 10, 12, 14], 5)", expected: "3", hidden: true },
          { call: "count_checks([1, 2, 3, 4, 5, 6, 7, 8], 8)", expected: "4", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-binary-search-1-fix-mid",
      prompt: {
        id: "find(xs, target) seharusnya mengembalikan indeks target di list urut naik, atau -1 jika tidak ada. Untuk sebagian target loop-nya tidak pernah selesai. Cari dan perbaiki bug-nya.",
        en: "find(xs, target) should return the index of target in an ascending list, or -1 if it is missing. For some targets the loop never ends. Find and fix the bug.",
      },
      starter: `def find(xs, target):
    lo = 0
    hi = len(xs) - 1
    while lo <= hi:
        mid = (hi - lo) // 2
        if xs[mid] == target:
            return mid
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      solution: `def find(xs, target):
    lo = 0
    hi = len(xs) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if xs[mid] == target:
            return mid
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      explanation: {
        id: "(hi - lo) // 2 hanyalah setengah panjang rentang, bukan posisi tengahnya. Harus ditambah lo. Selama lo = 0 keduanya sama, jadi bug baru muncul setelah lo bergerak.",
        en: "(hi - lo) // 2 is only half the length of the range, not its middle position. lo has to be added. While lo = 0 the two are the same, so the bug shows only after lo moves.",
      },
      task: {
        type: "code",
        tests: [
          { call: "find([3, 6, 9, 12, 15], 15)", expected: "4" },
          { call: "find([3, 6, 9, 12, 15], 3)", expected: "0" },
          { call: "find([], 1)", expected: "-1", hidden: true },
          { call: "find([3, 6, 9, 12, 15], 12)", expected: "3", hidden: true },
          { call: "find([3, 6, 9, 12, 15], 16)", expected: "-1", hidden: true },
          { call: "find([4], 4)", expected: "0", hidden: true },
        ],
      },
    },
  ],
};

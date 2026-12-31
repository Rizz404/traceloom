import type { LevelContent } from "../types";

const base = { version: 1, level: "binary-search-2" };

export const binarySearch2: LevelContent = {
  lesson: {
    level: "binary-search-2",
    sections: [
      {
        title: { id: "Mencari batas", en: "Searching for a boundary" },
        body: {
          id: `Bayangkan antrean yang berdiri urut dari pendek ke tinggi. Kamu tidak mencari satu orang tertentu. Kamu mencari orang pertama yang tingginya minimal 170 cm. Di kirinya semua lebih pendek, mulai dari dia semua cukup tinggi.

Binary search bisa mencari batas seperti itu. Pertanyaannya berubah dari "di mana target" menjadi "di indeks mana kondisinya pertama kali benar". Ini berguna saat ada nilai ganda, atau saat target tidak ada tetapi kamu ingin tahu tempat menyisipkannya.`,
          en: `Imagine a line of people standing from shortest to tallest. You are not looking for one certain person. You look for the first person who is at least 170 cm tall. Everyone to the left is shorter, and from that person on everyone is tall enough.

Binary search can find such a boundary. The question changes from "where is the target" to "at which index does the condition first become true". This helps with repeated values, or when the target is missing but you want to know where to insert it.`,
        },
      },
      {
        title: { id: "Pola setengah terbuka", en: "The half open pattern" },
        body: {
          id: `Di sini \`hi\` dimulai dari \`len(xs)\`, karena jawabannya boleh satu setelah indeks terakhir. Loop berjalan selama \`lo < hi\`.

Kalau \`xs[mid] < target\`, maka \`mid\` pasti bukan jawaban, jadi \`lo = mid + 1\`. Kalau tidak, \`mid\` mungkin jawabannya, jadi \`hi = mid\`, tanpa dikurangi 1. Saat \`lo\` sama dengan \`hi\`, itulah jawabannya.

Untuk target 5 di program ini, \`mid\` = 3 bernilai 5, jadi \`hi\` = 3. Lalu \`mid\` = 1 bernilai 5, jadi \`hi\` = 1. Terakhir \`mid\` = 0 bernilai 2, jadi \`lo\` = 1. Hasilnya 1.`,
          en: `Here \`hi\` starts at \`len(xs)\`, because the answer may be one past the last index. The loop runs while \`lo < hi\`.

If \`xs[mid] < target\`, then \`mid\` is surely not the answer, so \`lo = mid + 1\`. Otherwise \`mid\` may be the answer, so \`hi = mid\`, without subtracting 1. When \`lo\` equals \`hi\`, that is the answer.

For target 5 in this program, \`mid\` = 3 holds 5, so \`hi\` = 3. Then \`mid\` = 1 holds 5, so \`hi\` = 1. Last, \`mid\` = 0 holds 2, so \`lo\` = 1. The result is 1.`,
        },
        code: `def lower_bound(xs, target):
    lo = 0
    hi = len(xs)
    while lo < hi:
        mid = (lo + hi) // 2
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo

print(lower_bound([2, 5, 5, 5, 8, 13], 5))
print(lower_bound([2, 5, 5, 5, 8, 13], 20))`,
      },
      {
        title: { id: "Posisi sisip dan cek keberadaan", en: "Insert position and existence" },
        body: {
          id: `Hasil \`lower_bound\` adalah posisi sisip: menaruh target di sana menjaga list tetap urut. Untuk 20, hasilnya 6, yaitu panjang list.

Hasil itu belum berarti target ada. Periksa dulu bahwa indeksnya lebih kecil dari panjang list, lalu bandingkan nilainya dengan target.

Perhatikan bahwa mencari posisinya O(log n), tetapi benar-benar menyisipkan di tengah list dengan \`insert\` tetap O(n), karena elemen setelahnya harus bergeser.`,
          en: `The result of \`lower_bound\` is the insert position: putting the target there keeps the list sorted. For 20 the result is 6, the list length.

That result does not yet mean the target exists. First check that the index is below the list length, then compare the value with the target.

Note that finding the position is O(log n), but really inserting in the middle of a list with \`insert\` is still O(n), because the elements after it must shift.`,
        },
      },
      {
        title: { id: "Batas kedua", en: "The second boundary" },
        body: {
          id: `Ganti \`<\` menjadi \`<=\`, dan kamu mendapat indeks pertama yang lebih besar dari target. Selisih kedua batas adalah banyaknya kemunculan.

Pada [2, 5, 5, 5, 8, 13], batas pertama untuk 5 adalah 1 dan batas kedua 4, jadi 5 muncul 3 kali. Keduanya O(log n), berapa pun banyaknya nilai ganda. Di Python, module \`bisect\` menyediakan kedua batas ini sebagai \`bisect_left\` dan \`bisect_right\`. Tulis sendiri dulu supaya kamu paham cara kerjanya.`,
          en: `Change \`<\` to \`<=\` and you get the first index greater than the target. The difference between the two boundaries is the number of appearances.

In [2, 5, 5, 5, 8, 13] the first boundary for 5 is 1 and the second is 4, so 5 appears 3 times. Both are O(log n), however many repeated values there are. In Python, the \`bisect\` module offers these two boundaries as \`bisect_left\` and \`bisect_right\`. Write them yourself first so you understand how they work.`,
        },
      },
      {
        title: { id: "Jangan campur pola", en: "Do not mix patterns" },
        body: {
          id: `Pola ini memakai \`lo < hi\` dan \`hi = mid\`. Pola pencarian biasa memakai \`lo <= hi\` dan \`hi = mid - 1\`. Mencampurnya bisa membuat loop macet atau melewatkan jawaban. Uji list kosong, target lebih kecil dari semua nilai, lebih besar dari semua nilai, dan semua nilai sama.`,
          en: `This pattern uses \`lo < hi\` and \`hi = mid\`. The plain search pattern uses \`lo <= hi\` and \`hi = mid - 1\`. Mixing them can make the loop stick or skip the answer. Test an empty list, a target below all values, above all values, and all values equal.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-binary-search-2-first-seven",
      prompt: {
        id: "xs urut naik dan punya nilai ganda. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "xs is sorted in ascending order and has repeated values. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Saat xs[mid] sama dengan 7, pencarian tidak berhenti. hi digeser ke mid untuk mencari 7 yang lebih kiri. Loop selesai saat lo dan hi sama, yaitu di indeks 1.",
        en: "When xs[mid] equals 7 the search does not stop. hi moves to mid to look for a 7 further left. The loop ends when lo and hi meet, at index 1.",
      },
      task: {
        type: "trace",
        code: `xs = [3, 7, 7, 7, 10, 12]
target = 7
lo = 0
hi = len(xs)
while lo < hi:
    mid = (lo + hi) // 2
    if xs[mid] < target:
        lo = mid + 1
    else:
        hi = mid
print(lo)`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["mid", "lo", "hi"] },
          { line: 10, visit: 2, variables: ["mid", "lo", "hi"] },
          { line: 8, visit: 1, variables: ["mid", "lo", "hi"] },
        ],
      },
    },
    {
      ...base,
      id: "python-binary-search-2-insert-where",
      prompt: {
        id: "Posisi sisip adalah indeks pertama yang nilainya lebih besar atau sama dengan target, atau panjang list jika tidak ada. List: [5, 15, 25, 35], urut naik.",
        en: "The insert position is the first index whose value is greater than or equal to target, or the list length if there is none. List: [5, 15, 25, 35], ascending.",
      },
      choices: [
        {
          prompt: { id: "Posisi sisip untuk 10", en: "Insert position for 10" },
          options: [
            { id: "0", en: "0" },
            { id: "1", en: "1" },
            { id: "-1", en: "-1" },
          ],
        },
        {
          prompt: { id: "Posisi sisip untuk 40", en: "Insert position for 40" },
          options: [
            { id: "4", en: "4" },
            { id: "3", en: "3" },
            { id: "-1", en: "-1" },
          ],
        },
      ],
      explanation: {
        id: "10 disisipkan sebelum 15, yang ada di indeks 1. 40 lebih besar dari semua nilai, jadi posisinya 4, satu setelah indeks terakhir. Karena itu hi dimulai dari len(xs), bukan len(xs) - 1.",
        en: "10 goes before 15, which is at index 1. 40 is larger than every value, so its position is 4, one past the last index. That is why hi starts at len(xs), not at len(xs) - 1.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-binary-search-2-insert-position",
      prompt: {
        id: "xs urut naik dan boleh punya nilai ganda. Tulis insert_position(xs, target) yang mengembalikan indeks pertama i dengan xs[i] >= target, atau len(xs) jika tidak ada. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
        en: "xs is sorted in ascending order and may have repeated values. Write insert_position(xs, target), which returns the first index i with xs[i] >= target, or len(xs) if there is none. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
      },
      starter: `def insert_position(xs, target):
    pass`,
      solution: `def insert_position(xs, target):
    lo = 0
    hi = len(xs)
    while lo < hi:
        mid = (lo + hi) // 2
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
      explanation: {
        id: "Semua indeks sebelum lo berisi nilai yang lebih kecil dari target, dan semua indeks mulai dari hi tidak lebih kecil. Saat keduanya bertemu, itulah batasnya. Jangan langsung return saat menemukan nilai yang sama, karena mungkin ada yang lebih kiri.",
        en: "Every index before lo holds a value smaller than target, and every index from hi on does not. Where they meet is the boundary. Do not return as soon as you see an equal value, because there may be one further left.",
      },
      task: {
        type: "code",
        tests: [
          { call: "insert_position([2, 6, 6, 11], 6)", expected: "1" },
          { call: "insert_position([2, 6, 6, 11], 7)", expected: "3" },
          { call: "insert_position([], 2)", expected: "0", hidden: true },
          { call: "insert_position([4], 9)", expected: "1", hidden: true },
          { call: "insert_position([-6, -2], -10)", expected: "0", hidden: true },
          {
            call: "(lambda xs: sum(insert_position(xs, 19999 - q * 2) for q in range(600)))([i * 2 for i in range(10000)])",
            expected: "5820300",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "python-binary-search-2-upper",
      prompt: {
        id: "xs urut naik. Perhatikan tanda <= pada perbandingan. Tulis semua output program, satu baris per print().",
        en: "xs is sorted in ascending order. Note the <= in the comparison. Write everything the program prints, one line per print().",
      },
      explanation: {
        id: "Dengan <=, nilai yang sama dengan target juga dilewati. Hasilnya indeks pertama yang nilainya lebih besar dari target. Untuk 4 itu 4, untuk 1 itu 0, dan untuk 9 itu panjang list, yaitu 5.",
        en: "With <=, values equal to target are skipped too. The result is the first index whose value is greater than target. For 4 that is 4, for 1 it is 0, and for 9 it is the list length, 5.",
      },
      task: {
        type: "output",
        code: `def after(xs, target):
    lo = 0
    hi = len(xs)
    while lo < hi:
        mid = (lo + hi) // 2
        if xs[mid] <= target:
            lo = mid + 1
        else:
            hi = mid
    return lo

xs = [2, 4, 4, 4, 9]
print(after(xs, 4))
print(after(xs, 1))
print(after(xs, 9))`,
      },
    },
    {
      ...base,
      id: "python-binary-search-2-stuck",
      prompt: {
        id: "xs adalah [2, 5, 9] dan target 9. Apa yang terjadi saat first(xs, 9) dipanggil?",
        en: "xs is [2, 5, 9] and target is 9. What happens when first(xs, 9) is called?",
      },
      code: `def first(xs, target):
    lo = 0
    hi = len(xs)
    while lo < hi:
        mid = (lo + hi) // 2
        if xs[mid] < target:
            lo = mid
        else:
            hi = mid
    return lo`,
      choices: [
        {
          prompt: { id: "Perilaku function", en: "Function behavior" },
          options: [
            { id: "Mengembalikan 2", en: "It returns 2" },
            { id: "Loop tidak pernah selesai", en: "The loop never ends" },
            { id: "Mengembalikan 3", en: "It returns 3" },
          ],
        },
      ],
      explanation: {
        id: "Setelah dua putaran, lo = 1 dan hi = 2, sehingga mid = 1. Karena 5 < 9, lo diisi 1 lagi dan tidak ada yang berubah. Gunakan lo = mid + 1, karena mid sudah pasti bukan jawabannya.",
        en: "After two turns lo = 1 and hi = 2, so mid = 1. Because 5 < 9, lo is set to 1 again and nothing changes. Use lo = mid + 1, since mid is surely not the answer.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-binary-search-2-count-equal",
      prompt: {
        id: "xs urut naik dan boleh punya banyak nilai ganda. Tulis count_equal(xs, target) yang mengembalikan berapa kali target muncul (0 jika tidak ada). Waktunya harus O(log n): test besar punya ribuan nilai sama, jadi menghitung satu per satu terlalu lambat.",
        en: "xs is sorted in ascending order and may have many repeated values. Write count_equal(xs, target), which returns how many times target appears (0 if never). It must run in O(log n) time: a large test has thousands of equal values, so counting one by one is too slow.",
      },
      starter: `def count_equal(xs, target):
    pass`,
      solution: `def count_equal(xs, target):
    def boundary(skip_equal):
        lo = 0
        hi = len(xs)
        while lo < hi:
            mid = (lo + hi) // 2
            if xs[mid] < target or (skip_equal and xs[mid] == target):
                lo = mid + 1
            else:
                hi = mid
        return lo

    return boundary(True) - boundary(False)`,
      explanation: {
        id: "Cari dua batas: indeks pertama yang >= target dan indeks pertama yang > target. Selisihnya adalah jumlah kemunculan, dan menjadi 0 kalau target tidak ada. Menemukan satu target lalu menyebar ke kiri dan kanan bisa memakan n langkah.",
        en: "Find two boundaries: the first index >= target and the first index > target. Their difference is the number of appearances, and it is 0 when target is missing. Finding one target and then spreading left and right can take n steps.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_equal([2, 3, 3, 3, 8], 3)", expected: "3" },
          { call: "count_equal([2, 3, 8], 4)", expected: "0" },
          { call: "count_equal([], 1)", expected: "0", hidden: true },
          { call: "count_equal([6, 6, 6], 6)", expected: "3", hidden: true },
          { call: "count_equal([-5, -5, 1], -5)", expected: "2", hidden: true },
          {
            call: "(lambda xs: sum(count_equal(xs, 1 if q % 2 == 0 else 3) for q in range(600)))([1 if i < 5000 else 3 for i in range(10000)])",
            expected: "3000000",
            hidden: true,
          },
        ],
      },
    },
  ],
};

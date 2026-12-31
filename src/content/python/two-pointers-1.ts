import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "two-pointers-1" };

export const twoPointers1: LevelContent = {
  lesson: {
    level: "two-pointers-1",
    sections: [
      {
        title: { id: "Dua penunjuk dari ujung", en: "Two markers from the ends" },
        body: {
          id: "Bayangkan dua orang memeriksa rak buku, satu mulai dari kiri dan satu dari kanan. Mereka berjalan saling mendekat dan berhenti saat bertemu.\n\nDi program, \"pointer\" di sini hanyalah variabel berisi index. `left` mulai dari 0 dan `right` dari `len(xs) - 1`. Setiap putaran, satu atau keduanya bergerak ke tengah. Loop berjalan selama `left < right`.\n\nKarena setiap putaran mempersempit jarak, paling banyak ada sekitar `n` putaran.",
          en: "Imagine two people checking a bookshelf, one starting from the left and one from the right. They walk toward each other and stop when they meet.\n\nIn a program, a \"pointer\" here is just a variable that holds an index. `left` starts at 0 and `right` at `len(xs) - 1`. Every turn, one or both move toward the middle. The loop runs while `left < right`.\n\nSince every turn narrows the gap, there are at most about `n` turns.",
        },
      },
      {
        title: { id: "Membalik list di tempat", en: "Reversing a list in place" },
        body: {
          id: "Untuk membalik list, tukar kedua ujung, lalu geser keduanya. Python bisa menukar dua nilai dalam satu baris: `xs[left], xs[right] = xs[right], xs[left]`. Sisi kanan dibaca dulu, jadi tidak ada nilai yang hilang.\n\nPada [1, 2, 3, 4], putaran pertama menukar 1 dan 4. Putaran kedua menukar 2 dan 3. Lalu `left` = 2 dan `right` = 1, sehingga loop berhenti. Memori tambahannya O(1), karena tidak ada list baru.",
          en: "To reverse a list, swap the two ends and then move both. Python can swap two values in one line: `xs[left], xs[right] = xs[right], xs[left]`. The right side is read first, so no value is lost.\n\nFor [1, 2, 3, 4] the first turn swaps 1 and 4. The second turn swaps 2 and 3. Then `left` = 2 and `right` = 1, so the loop stops. The extra memory is O(1), because there is no new list.",
        },
        code: `xs = [1, 2, 3, 4]
left = 0
right = len(xs) - 1
while left < right:
    xs[left], xs[right] = xs[right], xs[left]
    left += 1
    right -= 1
print(xs)`,
      },
      {
        title: { id: "Pasangan pada list urut", en: "A pair in a sorted list" },
        body: {
          id: "Kita mencari dua nilai berjumlah 10 di [1, 3, 5, 7, 12]. Mulai dengan 1 + 12 = 13. Terlalu besar. Pasangan lain dengan 12 pasti lebih besar lagi, jadi 12 dibuang dengan `right -= 1`.\n\nLalu 1 + 7 = 8. Terlalu kecil. Pasangan lain dengan 1 pasti lebih kecil lagi, jadi 1 dibuang dengan `left += 1`. Lalu 3 + 7 = 10, ketemu.\n\nSetiap langkah membuang satu elemen dengan alasan yang pasti, jadi tidak ada pasangan yang terlewat. Waktunya O(n). Memeriksa semua pasangan butuh O(n²). Alasan ini hanya berlaku kalau list urut naik.",
          en: "We look for two values that add up to 10 in [1, 3, 5, 7, 12]. Start with 1 + 12 = 13. Too large. Any other pair with 12 is larger still, so 12 is dropped with `right -= 1`.\n\nThen 1 + 7 = 8. Too small. Any other pair with 1 is smaller still, so 1 is dropped with `left += 1`. Then 3 + 7 = 10, found.\n\nEvery step drops one element for a certain reason, so no pair is missed. The time is O(n). Checking all pairs takes O(n²). This reasoning holds only when the list is sorted in ascending order.",
        },
        code: `xs = [1, 3, 5, 7, 12]
left = 0
right = len(xs) - 1
while left < right:
    pair = xs[left] + xs[right]
    if pair == 10:
        break
    if pair < 10:
        left += 1
    else:
        right -= 1
print(xs[left], xs[right])`,
      },
      {
        title: { id: "Kalau tidak ketemu", en: "When nothing is found" },
        body: {
          id: "Jika loop berhenti karena `left` bertemu `right`, tidak ada pasangan. Jangan membaca `xs[left]` dan `xs[right]` sebagai jawaban dalam kasus itu. Di dalam function, `return True` saat ketemu dan `return False` setelah loop.\n\nDua nilai yang sama boleh berpasangan asal posisinya berbeda, misalnya dua angka 5 untuk target 10.",
          en: "If the loop stops because `left` meets `right`, there is no pair. Do not read `xs[left]` and `xs[right]` as an answer in that case. Inside a function, `return True` when found and `return False` after the loop.\n\nTwo equal values may form a pair as long as their positions differ, such as two 5s for target 10.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Apakah datanya perlu urut? Pointer mana yang bergerak, dan mengapa? Apakah setiap putaran pasti menggeser pointer? Uji list kosong, satu elemen, panjang genap, dan panjang ganjil.\n\nKalau kamu ragu, tulis nilai `left`, `right`, dan hasil perbandingan di setiap putaran. Dari tabel kecil itu kamu cepat melihat pointer yang lupa digeser.",
          en: "Does the data need to be sorted? Which pointer moves, and why? Does every turn surely move a pointer? Test an empty list, one element, an even length and an odd length.\n\nIf you are unsure, write down `left`, `right` and the result of the comparison on every turn. That small table quickly shows a pointer you forgot to move.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-two-pointers-1-reverse",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      explanation: {
        id: "Setiap putaran menukar dua ujung, lalu kedua pointer bergerak ke tengah. Setelah baris 5 pada putaran pertama, 5 dan 45 sudah bertukar. Saat `left` dan `right` sama-sama 2, loop selesai dan elemen tengah tetap di tempatnya.",
        en: "Every turn swaps the two ends and then both pointers move inward. After line 5 in the first turn, 5 and 45 have changed places. When `left` and `right` are both 2 the loop ends, and the middle element stays where it is.",
      },
      task: {
        type: "trace",
        code: `xs = [5, 15, 25, 35, 45]
left = 0
right = len(xs) - 1
while left < right:
    xs[left], xs[right] = xs[right], xs[left]
    left += 1
    right -= 1
print(xs)`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["left", "right", "xs"] },
          { line: 7, visit: 1, variables: ["left", "right"] },
          { line: 5, visit: 2, variables: ["left", "right", "xs"] },
        ],
      },
    },
    {
      ...base,
      id: "python-two-pointers-1-which-moves",
      prompt: {
        id: "List urut naik [1, 2, 5, 8, 12]. Kita mencari dua elemen berbeda yang jumlahnya 10, dengan `left` mulai di awal dan `right` di akhir.",
        en: "Ascending list [1, 2, 5, 8, 12]. We look for two different elements that add up to 10, with `left` at the start and `right` at the end.",
      },
      choices: [
        {
          prompt: { id: "Setelah memeriksa 1 + 12", en: "After checking 1 + 12" },
          options: [
            { id: "`left` maju", en: "`left` moves right" },
            { id: "`right` mundur", en: "`right` moves left" },
            { id: "Keduanya bergerak", en: "Both move" },
          ],
        },
        {
          prompt: { id: "Banyak jumlah yang dihitung sampai ketemu", en: "Sums computed until the pair is found" },
          options: [
            { id: "2", en: "2" },
            { id: "10", en: "10" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "13 terlalu besar, dan pasangan lain dengan 12 pasti lebih besar lagi, jadi 12 boleh dibuang dengan menggeser `right`. Urutan jumlahnya 13, 9, lalu 10, sehingga ada 3 jumlah.",
        en: "13 is too large, and any other pair with 12 is larger still, so 12 can be dropped by moving `right`. The sums are 13, 9 and then 10, so 3 sums.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-two-pointers-1-mirror",
      prompt: {
        id: "Tulis `is_mirror(xs)` yang mengembalikan `True` jika list `xs` terbaca sama dari depan dan dari belakang. List kosong dan list satu elemen menghasilkan `True`. Jangan ubah `xs`.",
        en: "Write `is_mirror(xs)`, which returns `True` when the list `xs` reads the same from the front and from the back. An empty list and a one element list give `True`. Do not change `xs`.",
      },
      starter: `def is_mirror(xs):
    pass`,
      solution: `def is_mirror(xs):
    left = 0
    right = len(xs) - 1
    while left < right:
        if xs[left] != xs[right]:
            return False
        left += 1
        right -= 1
    return True`,
      explanation: {
        id: "Bandingkan kedua ujung lalu bergerak ke tengah. Satu pasangan yang berbeda sudah cukup untuk `return False`, tetapi `True` baru boleh dikembalikan setelah semua pasangan diperiksa.",
        en: "Compare the two ends and move inward. One pair that differs is enough to `return False`, but `True` may only be returned after all pairs are checked.",
      },
      task: {
        type: "code",
        tests: [
          { call: "is_mirror([1, 2, 1])", expected: "True" },
          { call: "is_mirror([1, 2, 3])", expected: "False" },
          { call: "is_mirror([])", expected: "True", hidden: true },
          { call: "is_mirror([7])", expected: "True", hidden: true },
          { call: "is_mirror([4, -1, -1, 4])", expected: "True", hidden: true },
          { call: "is_mirror([1, 2, 3, 1])", expected: "False", hidden: true },
          { call: "(lambda a: (is_mirror(a), a))([1, 2])", expected: "(False, [1, 2])", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-two-pointers-1-walk",
      prompt: {
        id: "Tulis semua output program, satu baris per `print()`.",
        en: "Write everything the program prints, one line per `print()`.",
      },
      explanation: {
        id: "3 + 15 = 18 terlalu besar, jadi `right` mundur. 3 + 10 = 13 dan 4 + 10 = 14 terlalu kecil, jadi `left` maju dua kali. 7 + 10 = 17 cocok, dan yang dicetak terakhir adalah index-nya, yaitu 2 dan 3, bukan nilainya.",
        en: "3 + 15 = 18 is too large, so `right` moves left. 3 + 10 = 13 and 4 + 10 = 14 are too small, so `left` moves right twice. 7 + 10 = 17 matches, and the last line prints the indexes, 2 and 3, not the values.",
      },
      task: {
        type: "output",
        code: `xs = [3, 4, 7, 10, 15]
left = 0
right = len(xs) - 1
while left < right:
    pair = xs[left] + xs[right]
    print(pair)
    if pair == 17:
        break
    if pair < 17:
        left += 1
    else:
        right -= 1
print(left, right)`,
      },
    },
    {
      ...base,
      id: "python-two-pointers-1-has-pair",
      prompt: {
        id: "`xs` urut naik. Tulis `has_pair(xs, target)` yang mengembalikan `True` jika ada dua elemen pada posisi berbeda yang jumlahnya `target`, dan `False` jika tidak ada. Satu elemen tidak boleh dipakai dua kali. Waktunya harus lebih baik dari O(n²): ada test dengan 10000 nilai.",
        en: "`xs` is sorted in ascending order. Write `has_pair(xs, target)`, which returns `True` when two elements at different positions add up to `target`, and `False` otherwise. One element cannot be used twice. It must be faster than O(n²): one test has 10000 values.",
      },
      starter: `def has_pair(xs, target):
    pass`,
      solution: `def has_pair(xs, target):
    left = 0
    right = len(xs) - 1
    while left < right:
        pair = xs[left] + xs[right]
        if pair == target:
            return True
        if pair < target:
            left += 1
        else:
            right -= 1
    return False`,
      explanation: {
        id: "Jumlah yang terlalu kecil hanya bisa dibesarkan dengan memajukan `left`, dan yang terlalu besar dikecilkan dengan memundurkan `right`. Setiap langkah membuang satu elemen, jadi waktunya O(n). Kondisi `left < right` mencegah satu elemen dipakai dua kali.",
        en: "A sum that is too small can only grow by moving `left`, and one that is too large shrinks by moving `right`. Every step drops one element, so the time is O(n). The condition `left < right` stops one element from being used twice.",
      },
      task: {
        type: "code",
        tests: [
          { call: "has_pair([1, 4, 6, 10], 10)", expected: "True" },
          { call: "has_pair([1, 4, 6, 10], 8)", expected: "False" },
          { call: "has_pair([], 0)", expected: "False", hidden: true },
          { call: "has_pair([5], 10)", expected: "False", hidden: true },
          { call: "has_pair([3, 3], 6)", expected: "True", hidden: true },
          { call: "has_pair([-5, -2, 0, 4], -7)", expected: "True", hidden: true },
          { call: "has_pair(list(range(10000)), 19998)", expected: "False", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-two-pointers-1-unsorted",
      prompt: {
        id: "Function ini dirancang untuk list urut naik, tetapi diberi [9, 2, 6, 4] dengan target 8.",
        en: "This function is designed for an ascending list, but it gets [9, 2, 6, 4] with target 8.",
      },
      code: `def has_pair(xs, target):
    left = 0
    right = len(xs) - 1
    while left < right:
        pair = xs[left] + xs[right]
        if pair == target:
            return True
        if pair < target:
            left += 1
        else:
            right -= 1
    return False`,
      choices: [
        {
          prompt: { id: "Hasilnya", en: "The result" },
          options: [
            { id: "`False`, walaupun 2 + 6 = 8 ada", en: "`False`, although 2 + 6 = 8 exists" },
            { id: "`True`", en: "`True`" },
            { id: "Loop tidak pernah selesai", en: "The loop never ends" },
          ],
        },
      ],
      explanation: {
        id: "Semua jumlah dengan 9 terlalu besar, jadi `right` terus mundur sampai bertemu `left` di index 0. Elemen 9 tidak pernah dibuang. Alasan membuang elemen hanya berlaku kalau datanya urut.",
        en: "Every sum with 9 is too large, so `right` keeps moving until it meets `left` at index 0. The 9 is never dropped. The reason for dropping an element holds only when the data is sorted.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-two-pointers-1-pairs-visited",
      prompt: {
        id: "Tulis semua output program, satu baris per `print()`.",
        en: "Write everything the program prints, one line per `print()`.",
      },
      ...varying(
        [62, 71, 85, 93, 104, 117],
        (int) => [int(60, 69), int(70, 79), int(80, 89), int(90, 99), int(100, 109), int(110, 119)],
        ([a, b, c, d, e, f]) => ({
          explanation: {
            id: `Loop mencetak pasangan ${a} ${f}, ${b} ${e}, lalu ${c} ${d}. Setelah itu \`left\` = 3 dan \`right\` = 2. Keduanya sudah bersilangan, sehingga \`left < right\` salah. Pada panjang genap tidak ada elemen tengah, dan output terakhir adalah index 3 2, bukan 3 3.`,
            en: `The loop prints the pairs ${a} ${f}, ${b} ${e}, then ${c} ${d}. After that \`left\` = 3 and \`right\` = 2. They have crossed, so \`left < right\` is false. An even length has no middle element, and the last output is the indexes 3 2, not 3 3.`,
          },
          task: {
            type: "output",
            code: `xs = [${a}, ${b}, ${c}, ${d}, ${e}, ${f}]
left = 0
right = len(xs) - 1
while left < right:
    print(xs[left], xs[right])
    left += 1
    right -= 1
print(left, right)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-two-pointers-1-same-element",
      prompt: {
        id: "Function ini mirip `has_pair` di pelajaran, tetapi kondisi loopnya `left <= right`. List sudah urut naik.",
        en: "This function is like `has_pair` from the lesson, but its loop condition is `left <= right`. The list is sorted in ascending order.",
      },
      code: `def has_pair(xs, target):
    left = 0
    right = len(xs) - 1
    while left <= right:
        pair = xs[left] + xs[right]
        if pair == target:
            return True
        if pair < target:
            left += 1
        else:
            right -= 1
    return False

print(has_pair([3, 7, 12], 14))`,
      choices: [
        {
          prompt: { id: "Output program", en: "Program output" },
          options: [
            { id: "`False`", en: "`False`" },
            { id: "`True`", en: "`True`" },
            { id: "Error", en: "Error" },
          ],
        },
        {
          prompt: { id: "Banyak jumlah yang dihitung", en: "Number of sums computed" },
          options: [
            { id: "1", en: "1" },
            { id: "2", en: "2" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "3 + 12 = 15 terlalu besar, lalu 3 + 7 = 10 terlalu kecil. Sekarang `left` dan `right` sama-sama 1. Kondisi `<=` masih benar, sehingga 7 + 7 = 14 dan hasilnya `True`, padahal angka 7 hanya ada satu. Karena itu kondisinya harus `left < right`.",
        en: "3 + 12 = 15 is too large, then 3 + 7 = 10 is too small. Now `left` and `right` are both 1. The condition `<=` still holds, so 7 + 7 = 14 and the result is `True`, although there is only one 7. That is why the condition must be `left < right`.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-two-pointers-1-squares",
      prompt: {
        id: "List urut naik dan berisi angka negatif. Tulis semua output program, satu baris per `print()`.",
        en: "The list is in ascending order and holds negative numbers. Write everything the program prints, one line per `print()`.",
      },
      ...varying(
        [9, 1, 4, 5],
        (int) => [int(7, 9), int(1, 2), int(3, 4), int(5, 6)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `Kuadrat terbesar selalu ada di salah satu ujung, jadi outputnya ${p * p}, ${s * s}, ${r * r}, lalu ${q * q}. Pada putaran terakhir \`left\` dan \`right\` menunjuk -${q} yang sama. Kondisi \`<=\` membuat elemen itu tetap dicetak, sedangkan \`<\` akan melewatkannya.`,
            en: `The largest square is always at one of the ends, so the output is ${p * p}, ${s * s}, ${r * r}, then ${q * q}. In the last turn \`left\` and \`right\` point at the same -${q}. The condition \`<=\` still prints that element, while \`<\` would skip it.`,
          },
          task: {
            type: "output",
            code: `xs = [-${p}, -${q}, ${r}, ${s}]
left = 0
right = len(xs) - 1
while left <= right:
    a = xs[left] * xs[left]
    b = xs[right] * xs[right]
    if a > b:
        print(a)
        left += 1
    else:
        print(b)
        right -= 1`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-two-pointers-1-partition",
      prompt: {
        id: "Program ini memindahkan angka genap ke depan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2].",
        en: "This program moves the even numbers to the front. Fill in the variables right after the given line has run. Write a list like [1, 2].",
      },
      ...varying(
        [5, 4, 13, 10],
        (int) => [int(1, 4) * 2 + 1, int(1, 4) * 2, int(5, 8) * 2 + 1, int(5, 8) * 2],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Pada putaran pertama ${a} ganjil dan ${d} genap, jadi keduanya ditukar tanpa menggeser pointer. Lalu \`left\` maju melewati ${d} dan ${b}. Di index 2 ada ${c} yang ganjil, dan ujung kanan ${a} juga ganjil, sehingga \`right\` mundur sampai bertemu \`left\`. Tiap putaran hanya menjalankan satu cabang.`,
            en: `In the first turn ${a} is odd and ${d} is even, so they are swapped and no pointer moves. Then \`left\` moves past ${d} and ${b}. Index 2 holds the odd ${c}, and the right end ${a} is odd too, so \`right\` moves back until it meets \`left\`. Every turn runs only one branch.`,
          },
          task: {
            type: "trace",
            code: `xs = [${a}, ${b}, ${c}, ${d}]
left = 0
right = len(xs) - 1
while left < right:
    if xs[left] % 2 == 0:
        left += 1
    elif xs[right] % 2 != 0:
        right -= 1
    else:
        xs[left], xs[right] = xs[right], xs[left]
print(xs)`,
            checkpoints: [
              { line: 10, visit: 1, variables: ["left", "right", "xs"] },
              { line: 6, visit: 2, variables: ["left", "right"] },
              { line: 8, visit: 1, variables: ["left", "right", "xs"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-two-pointers-1-skip-spaces",
      prompt: {
        id: "Program ini memeriksa apakah teks terbaca sama dari dua arah tanpa menghitung spasi. Tulis semua output program, satu baris per `print()`.",
        en: "This program checks whether a text reads the same both ways, ignoring spaces. Write everything the program prints, one line per `print()`.",
      },
      ...varying(
        [3, 1, 6],
        (int) => [int(0, 7), int(1, 3), int(4, 7)],
        ([i, j, k]) => {
          const x = "kmnprstu"[i];
          const y = "kmnprstu"[(i + j) % 8];
          const z = "kmnprstu"[(i + k) % 8];
          return {
            explanation: {
              id: `Spasi dilewati dengan menggeser hanya pointer yang menunjuknya, tanpa mencetak apa pun. Yang dibandingkan hanya ${x} dengan ${x} dan ${y} dengan ${y}. Huruf ${z} ada di tengah, di index 3, jadi loop berhenti saat \`left\` dan \`right\` sama-sama 3.`,
              en: `A space is skipped by moving only the pointer that points at it, and nothing is printed. The only comparisons are ${x} with ${x} and ${y} with ${y}. The letter ${z} is in the middle, at index 3, so the loop stops when \`left\` and \`right\` are both 3.`,
            },
            task: {
              type: "output",
              code: `text = "${x}${y} ${z}${y}  ${x}"
left = 0
right = len(text) - 1
while left < right:
    if text[left] == " ":
        left += 1
    elif text[right] == " ":
        right -= 1
    else:
        print(text[left], text[right])
        if text[left] != text[right]:
            break
        left += 1
        right -= 1
print(left, right)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-two-pointers-1-descending",
      prompt: {
        id: "List `[20, 14, 9, 6, 2]` urut turun. Kita mencari dua elemen berjumlah 15, dengan `left` di awal dan `right` di akhir. Pointer mana yang harus digeser ke tengah?",
        en: "The list `[20, 14, 9, 6, 2]` is in descending order. We look for two elements that add up to 15, with `left` at the start and `right` at the end. Which pointer must move toward the middle?",
      },
      choices: [
        {
          prompt: { id: "Kalau jumlahnya terlalu kecil", en: "When the sum is too small" },
          options: [
            { id: "`left += 1`", en: "`left += 1`" },
            { id: "`right -= 1`", en: "`right -= 1`" },
            { id: "Keduanya", en: "Both" },
          ],
        },
        {
          prompt: { id: "Kalau jumlahnya terlalu besar", en: "When the sum is too large" },
          options: [
            { id: "`left += 1`", en: "`left += 1`" },
            { id: "`right -= 1`", en: "`right -= 1`" },
            { id: "Keduanya", en: "Both" },
          ],
        },
      ],
      explanation: {
        id: "Pada list urut turun, nilai besar ada di kiri. Jumlah yang terlalu kecil dibesarkan dengan `right -= 1`, dan jumlah yang terlalu besar dikecilkan dengan `left += 1`. Ini kebalikan dari list urut naik. Menghafal gerakannya tanpa melihat urutan data adalah kesalahan umum.",
        en: "In a descending list the large values are on the left. A sum that is too small grows with `right -= 1`, and a sum that is too large shrinks with `left += 1`. This is the reverse of an ascending list. Memorizing the moves without looking at the order of the data is a common mistake.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-two-pointers-1-reverse-range",
      prompt: {
        id: "`reverse_range(xs, start, end)` harus membalik hanya elemen dari index `start` sampai index `end` (termasuk keduanya), langsung di `xs`. `start` dan `end` selalu index yang sah. Kalau `start >= end`, tidak ada yang berubah. Kode ini salah. Perbaiki.",
        en: "`reverse_range(xs, start, end)` must reverse only the elements from index `start` through index `end` (both included), inside `xs` itself. `start` and `end` are always valid indexes. When `start >= end`, nothing changes. This code is wrong. Fix it.",
      },
      starter: `def reverse_range(xs, start, end):
    left = start
    right = len(xs) - 1 - start
    while left < right:
        xs[left], xs[right] = xs[right], xs[left]
        left += 1
        right -= 1`,
      solution: `def reverse_range(xs, start, end):
    left = start
    right = end
    while left < right:
        xs[left], xs[right] = xs[right], xs[left]
        left += 1
        right -= 1`,
      explanation: {
        id: "Pointer tidak harus mulai dari ujung list. Di sini keduanya mulai dari ujung bagian yang dibalik, jadi `right = end`. Rumus `len(xs) - 1 - start` hanya kebetulan benar kalau bagian itu berada tepat di tengah list.",
        en: "Pointers do not have to start at the ends of the list. Here both start at the ends of the part to reverse, so `right = end`. The formula `len(xs) - 1 - start` is only right by chance, when that part sits exactly in the middle of the list.",
      },
      task: {
        type: "code",
        tests: [
          { call: "(lambda a: (reverse_range(a, 1, 3), a)[1])([1, 2, 3, 4, 5, 6])", expected: "[1, 4, 3, 2, 5, 6]" },
          { call: "(lambda a: (reverse_range(a, 0, 2), a)[1])([7, 8, 9])", expected: "[9, 8, 7]" },
          { call: "(lambda a: (reverse_range(a, 2, 2), a)[1])([1, 2, 3, 4, 5, 6])", expected: "[1, 2, 3, 4, 5, 6]", hidden: true },
          { call: "(lambda a: (reverse_range(a, 0, 1), a)[1])([4, 6, 8, 10])", expected: "[6, 4, 8, 10]", hidden: true },
          { call: "(lambda a: (reverse_range(a, 3, 1), a)[1])([1, 2, 3, 4, 5])", expected: "[1, 2, 3, 4, 5]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-two-pointers-1-closest",
      prompt: {
        id: "Program ini mencari jumlah dua elemen yang paling dekat dengan target. `abs(x)` memberi `x` tanpa tanda minus. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program looks for the sum of two elements closest to a target. `abs(x)` gives `x` without its minus sign. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [0],
        (int) => [int(0, 30)],
        ([s]) => {
          const target = 15 + 2 * s;
          return {
            explanation: {
              id: `Jumlah pertama ${18 + 2 * s} berjarak 3 dari target ${target}. Jumlah kedua ${11 + 2 * s} berjarak 4, jadi \`best\` tidak berubah. Jumlah ketiga ${14 + 2 * s} berjarak 1 dan menjadi \`best\` baru. Pointer tetap digeser menurut \`pair\` dibanding target, bukan dibanding \`best\`.`,
              en: `The first sum ${18 + 2 * s} is 3 away from the target ${target}. The second sum ${11 + 2 * s} is 4 away, so \`best\` does not change. The third sum ${14 + 2 * s} is 1 away and becomes the new \`best\`. The pointers still move by comparing \`pair\` with the target, not with \`best\`.`,
            },
            task: {
              type: "trace",
              code: `xs = [${2 + s}, ${5 + s}, ${9 + s}, ${16 + s}]
left = 0
right = len(xs) - 1
best = xs[left] + xs[right]
while left < right:
    pair = xs[left] + xs[right]
    if abs(pair - ${target}) < abs(best - ${target}):
        best = pair
    if pair < ${target}:
        left += 1
    else:
        right -= 1
print(best)`,
              checkpoints: [
                { line: 6, visit: 2, variables: ["left", "right", "pair", "best"] },
                { line: 8, visit: 1, variables: ["left", "right", "best"] },
                { line: 13, visit: 1, variables: ["left", "right", "best"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-two-pointers-1-max-area",
      prompt: {
        id: "`heights` berisi tinggi beberapa dinding yang berjarak 1. Luas air di antara dinding `i` dan `j` (`i < j`) adalah `(j - i)` dikali tinggi yang lebih pendek. Tulis `max_area(heights)` yang mengembalikan luas terbesar. Kurang dari dua dinding menghasilkan 0. Mulai dari kedua ujung, lalu geser dinding yang lebih pendek. Waktunya harus O(n): ada test dengan 10000 dinding.",
        en: "`heights` holds the heights of walls that stand 1 apart. The water area between walls `i` and `j` (`i < j`) is `(j - i)` times the shorter height. Write `max_area(heights)`, which returns the largest area. Fewer than two walls give 0. Start at both ends, then move the shorter wall. It must run in O(n): one test has 10000 walls.",
      },
      starter: `def max_area(heights):
    return 0`,
      solution: `def max_area(heights):
    left = 0
    right = len(heights) - 1
    best = 0
    while left < right:
        area = (right - left) * min(heights[left], heights[right])
        best = max(best, area)
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best`,
      explanation: {
        id: "Luas dibatasi dinding yang lebih pendek. Kalau dinding yang lebih tinggi digeser, lebarnya berkurang dan tingginya tidak bisa naik melebihi dinding pendek itu. Jadi dinding pendek aman dibuang, dan setiap langkah membuang satu dinding.",
        en: "The area is limited by the shorter wall. Moving the taller one makes the width smaller, and the height can never rise above that short wall. So the short wall is safe to drop, and every step drops one wall.",
      },
      task: {
        type: "code",
        tests: [
          { call: "max_area([1, 8, 6, 2, 5, 4, 8, 3, 7])", expected: "49" },
          { call: "max_area([4, 4])", expected: "4" },
          { call: "[max_area([]), max_area([5])]", expected: "[0, 0]", hidden: true },
          { call: "max_area([2, 1])", expected: "1", hidden: true },
          { call: "max_area([1, 100, 100, 1])", expected: "100", hidden: true },
          { call: "max_area([1] * 10000)", expected: "9999", hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";

const base = { version: 1, level: "looping-3" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

export const looping3: LevelContent = {
  lesson: {
    level: "looping-3",
    sections: [
      {
        title: { id: "Mengenal list", en: "Meet the list" },
        body: {
          id: "Bayangkan setumpuk kertas ulangan. Kamu membacanya satu per satu sambil mencatat hal yang kamu cari, misalnya berapa yang lulus atau nilai tertinggi.\n\nList adalah daftar nilai yang berurutan, ditulis di dalam kurung siku. Posisinya disebut indeks dan mulai dari 0. Pada `[6, 2, 7]`, indeks 0 berisi 6 dan indeks 2 berisi 7. `len(xs)` memberi banyaknya elemen, yaitu 3.\n\nAda dua cara membacanya. `for x in xs` langsung memberi nilainya. `for i in range(len(xs))` memberi indeksnya, lalu kamu membaca nilainya dengan `xs[i]`. Cara ini berguna saat kamu juga perlu tahu posisinya. Karena `stop` tidak ikut, indeks terakhir adalah `len(xs) - 1`.",
          en: "Imagine a stack of exam papers. You read them one by one and note what you are looking for, such as how many passed or the highest score.\n\nA list is an ordered series of values, written inside square brackets. A position is called an index and starts at 0. In `[6, 2, 7]`, index 0 holds 6 and index 2 holds 7. `len(xs)` gives the number of elements, which is 3.\n\nThere are two ways to read it. `for x in xs` gives you the values directly. `for i in range(len(xs))` gives you the index, and you read the value with `xs[i]`. This helps when you also need the position. Because `stop` is not included, the last index is `len(xs) - 1`.",
        },
        code: `xs = [6, 2, 7]
for x in xs:
    print(x)
for i in range(len(xs)):
    print(i, xs[i])`,
      },
      {
        title: { id: "Count, sum, dan filter", en: "Count, sum and filter" },
        body: {
          id: "Filter berarti memilih elemen dengan `if` di dalam loop. Setelah terpilih, kamu bisa melakukan hal yang berbeda.\n\nCount menghitung banyaknya yang lolos: `count += 1`. Sum menjumlahkan nilainya: `total += x`. Kalau yang diminta elemennya, simpan ke list baru dengan `picked.append(x)`.\n\nDi program ini hanya 15 dan 30 yang lebih besar dari 9. Angka 9 sendiri tidak lolos, karena 9 > 9 salah. Jadi `count` menjadi 2, `total` menjadi 45, dan `picked` berisi `[15, 30]`.",
          en: "Filtering means picking elements with an `if` inside the loop. Once an element is picked, you can do different things with it.\n\nCount tracks how many pass: `count += 1`. Sum adds up their values: `total += x`. If you need the elements themselves, put them in a new list with `picked.append(x)`.\n\nIn this program only 15 and 30 are greater than 9. The number 9 itself does not pass, because 9 > 9 is false. So `count` becomes 2, `total` becomes 45, and `picked` holds `[15, 30]`.",
        },
        code: `xs = [15, 4, 30, 9]
count = 0
total = 0
picked = []
for x in xs:
    if x > 9:
        count += 1
        total += x
        picked.append(x)
print(count, total)
print(picked)`,
      },
      {
        title: { id: "Mencari min dan max", en: "Finding min and max" },
        body: {
          id: "Untuk mencari nilai terkecil, simpan juara sementara. Setiap elemen menantangnya. Kalau lebih kecil, ia menjadi juara baru. Untuk nilai terbesar, gunakan `>`.\n\nNilai awalnya penting. Mulai `smallest` dari `float(\"inf\")`, yaitu tak hingga, yang lebih besar dari angka biasa mana pun. Mulai `largest` dari `float(\"-inf\")`. Dengan begitu elemen pertama pasti menggantikannya.\n\nTrace program di bawah. Elemen pertama, 5, menggantikan keduanya: `smallest` dan `largest` menjadi 5. Lalu -6 membuat `smallest` menjadi -6, tetapi `largest` tetap 5. Lalu 9 membuat `largest` menjadi 9. Terakhir, -2 tidak mengubah apa pun. Baris 9 mencetak `-6 9`.",
          en: "To find the smallest value, keep a current winner. Every element challenges it. If the element is smaller, it becomes the new winner. For the largest value, use `>`.\n\nThe starting value matters. Start `smallest` at `float(\"inf\")`, which is infinity and greater than any ordinary number. Start `largest` at `float(\"-inf\")`. That way the first element always replaces it.\n\nTrace the program below. The first element, 5, replaces both: `smallest` and `largest` become 5. Then -6 makes `smallest` -6, but `largest` stays 5. Then 9 makes `largest` 9. Finally, -2 changes nothing. Line 9 prints `-6 9`.",
        },
        code: `xs = [5, -6, 9, -2]
smallest = float("inf")
largest = float("-inf")
for x in xs:
    if x < smallest:
        smallest = x
    if x > largest:
        largest = x
print(smallest, largest)`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Memulai dari 0. Jika semua angka negatif, `largest = 0` tidak pernah berubah. Jika semua angka positif, hal yang sama terjadi pada `smallest = 0`.\n\nTertukar antara indeks dan nilai. `i` adalah posisi, `xs[i]` adalah isinya.\n\nLupa list kosong. Loop tidak berjalan sama sekali, jadi `smallest` tetap `inf`. Tentukan apa yang harus dikembalikan untuk kasus itu.\n\nMemakai nama `min`, `max`, `sum`, atau `list` untuk variabelmu. Nama itu sudah dipakai function bawaan Python, dan variabelmu akan menutupinya. Function bawaan `min(xs)`, `max(xs)`, dan `sum(xs)` memang memberi jawaban langsung, tetapi menulis loopnya sendiri membuatmu paham cara kerjanya.",
          en: "Starting at 0. If all numbers are negative, `largest = 0` never changes. If all numbers are positive, the same happens to `smallest = 0`.\n\nMixing up index and value. `i` is the position, `xs[i]` is what it holds.\n\nForgetting the empty list. The loop does not run at all, so `smallest` stays `inf`. Decide what to return in that case.\n\nUsing the names `min`, `max`, `sum` or `list` for your variables. Python already uses these names for built-in functions, and your variable would hide them. The built-in functions `min(xs)`, `max(xs)` and `sum(xs)` do give the answer directly, but writing the loop yourself shows you how it works.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Buat variabel penampung sebelum loop, perbarui di dalamnya, dan baca hasilnya setelahnya. Count dan sum mulai dari 0. Nilai terkecil mulai dari `float(\"inf\")` dan nilai terbesar dari `float(\"-inf\")`.\n\nSaat melakukan trace, tulis satu baris per elemen. Periksa dulu apakah elemen itu lolos kondisi, baru ubah variabelnya.",
          en: "Create the result variable before the loop, update it inside, and read it afterwards. Count and sum start at 0. The smallest value starts at `float(\"inf\")` and the largest at `float(\"-inf\")`.\n\nWhen you trace, write one row per element. First check whether the element passes the condition, and only then change the variable.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-looping-3-count-and-sum",
      prompt: predict,
      explanation: {
        id: "Yang lolos kondisi score >= 70 adalah 80, 70, dan 95. passed menghitung banyaknya, yaitu 3, sedangkan total menjumlahkan nilainya, yaitu 245. Nilai 70 ikut karena operatornya >=.",
        en: "80, 70 and 95 pass the condition score >= 70. passed counts them, which gives 3, while total adds their values, which gives 245. 70 is included because the operator is >=.",
      },
      task: {
        type: "output",
        code: `scores = [80, 55, 70, 95, 40]
passed = 0
total = 0
for score in scores:
    if score >= 70:
        passed += 1
        total += score
print("Passed", passed)
print("Total", total)`,
      },
    },
    {
      ...base,
      id: "python-looping-3-trace-max",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "largest mulai dari -inf, jadi elemen pertama, -9, langsung menggantikannya. -4 lebih besar dari -9, sedangkan -12 tidak lebih besar dari -4. Terakhir, -2 menggantikan -4. Untuk bilangan negatif, yang lebih dekat ke nol adalah yang lebih besar.",
        en: "largest starts at -inf, so the first element, -9, replaces it at once. -4 is greater than -9, but -12 is not greater than -4. Finally, -2 replaces -4. Among negative numbers, the one closer to zero is greater.",
      },
      task: {
        type: "trace",
        code: `temps = [-9, -4, -12, -2]
largest = float("-inf")
seen = 0
for i in range(len(temps)):
    if temps[i] > largest:
        largest = temps[i]
    seen += 1
print(largest, seen)`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["i", "largest"] },
          { line: 7, visit: 3, variables: ["i", "largest"] },
          { line: 7, visit: 4, variables: ["largest", "seen"] },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-3-zero-start",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `values = [-5, -1, -8]
largest = 0
for v in values:
    if v > largest:
        largest = v
print(largest)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "-1", en: "-1" },
            { id: "-8", en: "-8" },
            { id: "0", en: "0" },
            { id: "-inf", en: "-inf" },
          ],
        },
      ],
      explanation: {
        id: "Tidak ada bilangan negatif yang lebih besar dari 0, jadi largest tidak pernah berubah. Hasilnya 0, angka yang bahkan tidak ada di list. Mulai dengan float(\"-inf\") agar hasilnya -1.",
        en: "No negative number is greater than 0, so largest never changes. The result is 0, a number that is not even in the list. Start with float(\"-inf\") to get -1.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-looping-3-spread",
      prompt: {
        id: "Lengkapi spread(xs) agar mengembalikan selisih antara nilai terbesar dan terkecil di xs, sebuah list bilangan bulat. Angkanya bisa negatif. Untuk list kosong, kembalikan 0.",
        en: "Complete spread(xs) so it returns the difference between the largest and the smallest value in xs, a list of whole numbers. The numbers can be negative. Return 0 for an empty list.",
      },
      starter: `def spread(xs):
    pass`,
      solution: `def spread(xs):
    if len(xs) == 0:
        return 0
    smallest = float("inf")
    largest = float("-inf")
    for x in xs:
        if x < smallest:
            smallest = x
        if x > largest:
            largest = x
    return largest - smallest`,
      explanation: {
        id: "Cari nilai terkecil dan terbesar dalam satu loop, mulai dari float(\"inf\") dan float(\"-inf\"). List kosong harus ditangani sendiri, karena -inf dikurangi inf menghasilkan -inf. Mulai dari 0 salah untuk list yang semua angkanya positif atau semua negatif.",
        en: "Find the smallest and largest value in one loop, starting at float(\"inf\") and float(\"-inf\"). Handle the empty list on its own, because -inf minus inf gives -inf. Starting at 0 is wrong when all numbers are positive or all are negative.",
      },
      task: {
        type: "code",
        tests: [
          { call: "spread([4, 11, 6])", expected: "7" },
          { call: "spread([8])", expected: "0" },
          { call: "spread([])", expected: "0", hidden: true },
          { call: "spread([-9, -3, -12])", expected: "9", hidden: true },
          { call: "spread([-5, 7])", expected: "12", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-3-positive-only",
      prompt: predict,
      explanation: {
        id: "continue melewati -3, 0, dan -8 karena v <= 0. Yang tersisa adalah 6, 9, dan 5, jadi total = 20 dan smallest = 5. Angka terkecil di seluruh list, -8, tidak pernah dibandingkan dengan smallest.",
        en: "continue skips -3, 0 and -8 because v <= 0. That leaves 6, 9 and 5, so total = 20 and smallest = 5. The smallest number in the whole list, -8, is never compared with smallest.",
      },
      task: {
        type: "output",
        code: `values = [6, -3, 9, 0, -8, 5]
total = 0
smallest = float("inf")
for v in values:
    if v <= 0:
        continue
    total += v
    if v < smallest:
        smallest = v
print(total)
print(smallest)`,
      },
    },
    {
      ...base,
      id: "python-looping-3-min-index",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `prices = [7, 3, 9, 3]
best = 0
for i in range(1, len(prices)):
    if prices[i] < prices[best]:
        best = i
print(best, prices[best])`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "3 3", en: "3 3" },
            { id: "3 1", en: "3 1" },
            { id: "2 9", en: "2 9" },
            { id: "1 3", en: "1 3" },
          ],
        },
      ],
      explanation: {
        id: "best menyimpan indeks, bukan nilai. Indeks 1 berisi 3 dan menjadi best. Di indeks 3, 3 < 3 salah, jadi best tetap 1. Dengan <=, hasilnya akan 3 3.",
        en: "best holds an index, not a value. Index 1 holds 3 and becomes best. At index 3, 3 < 3 is false, so best stays 1. With <=, the result would be 3 3.",
      },
      task: { type: "choice", answers: [3] },
    },
  ],
};

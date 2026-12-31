import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "python-looping-3-positions",
      prompt: predict,
      ...varying(
        [0, 3, 18, 6, 22],
        (int) => [int(0, 4), int(1, 4), int(11, 30), int(1, 9), int(11, 30)],
        ([at, gap, high, low, other]) => {
          const values = [low, 10, low, 10, low];
          values[at] = high;
          values[(at + gap) % 5] = other;
          const [first, second] = [at, (at + gap) % 5].sort((a, b) => a - b);
          const tens = values.includes(10);
          return {
            explanation: {
              id: `picked menyimpan index, bukan nilai, jadi yang masuk adalah ${first} dan ${second}.${tens ? " Angka 10 tidak lolos karena 10 > 10 salah." : ""} Kesalahan umum adalah menulis nilainya, yaitu ${values[first]} dan ${values[second]}.`,
              en: `picked stores indexes, not values, so it gets ${first} and ${second}.${tens ? " The number 10 does not pass, because 10 > 10 is false." : ""} The common mistake is to write the values, ${values[first]} and ${values[second]}.`,
            },
            task: {
              type: "output",
              code: `xs = [${values.join(", ")}]
picked = []
for i in range(len(xs)):
    if xs[i] > 10:
        picked.append(i)
print(picked)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-3-new-record",
      prompt: predict,
      ...varying(
        [7, 1, 4, 3],
        (int) => [int(3, 9), int(1, 2), int(1, 5), int(1, 5)],
        ([a, down, up, more]) => {
          const b = a + up;
          const c = b + more;
          return {
            explanation: {
              id: `Baris dicetak hanya saat nilainya lebih besar dari semua nilai sebelumnya, yaitu di index 0, 2, dan 4. Nilai ${b} yang kedua tidak dicetak, karena ${b} > ${b} salah.`,
              en: `A line is printed only when the value is greater than every value before it, which happens at index 0, 2 and 4. The second ${b} is not printed, because ${b} > ${b} is false.`,
            },
            task: {
              type: "output",
              code: `xs = [${a}, ${a - down}, ${b}, ${b}, ${c}]
best = 0
for i in range(len(xs)):
    if xs[i] > best:
        best = xs[i]
        print(i, best)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-3-loop-copy",
      prompt: predict,
      ...varying(
        [4, 1, 6],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `x hanya nama untuk nilai yang sedang dibaca. x *= 10 memberi x nilai baru dan tidak mengubah xs, jadi xs tetap berisi ${a}, ${b}, ${c}. total menjumlahkan x yang sudah dikali, yaitu ${(a + b + c) * 10}.`,
            en: `x is only a name for the value being read. x *= 10 gives x a new value and does not change xs, so xs still holds ${a}, ${b}, ${c}. total adds the multiplied x, which gives ${(a + b + c) * 10}.`,
          },
          task: {
            type: "output",
            code: `xs = [${a}, ${b}, ${c}]
total = 0
for x in xs:
    x *= 10
    total += x
print(xs)
print(total)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-looping-3-second-largest",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [15, 7, 3, 8, 2],
        (int) => [int(10, 19), int(5, 9), int(1, 4), int(1, 9), int(1, 9)],
        ([a, up, between, low, more]) => {
          const b = a + up;
          const c = a + between;
          const e = b + more;
          return {
            explanation: {
              id: `first menyimpan nilai terbesar dan second terbesar kedua. Saat juara berganti, juara lama turun menjadi second. ${c} tidak mengalahkan ${b}, tetapi mengalahkan ${a}, jadi hanya second yang berubah. Di akhir, ${e} membuat ${b} turun menjadi second.`,
              en: `first holds the largest value and second the second largest. When there is a new winner, the old one moves down to second. ${c} does not beat ${b}, but it beats ${a}, so only second changes. At the end, ${e} moves ${b} down to second.`,
            },
            task: {
              type: "trace",
              code: `xs = [${a}, ${b}, ${c}, ${low}, ${e}]
first = 0
second = 0
checked = 0
for x in xs:
    if x > first:
        second = first
        first = x
    elif x > second:
        second = x
    checked += 1
print(second)`,
              checkpoints: [
                { line: 11, visit: 2, variables: ["first", "second"] },
                { line: 11, visit: 3, variables: ["first", "second"] },
                { line: 11, visit: 5, variables: ["first", "second"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-3-streak",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [3, 1, 82, 35],
        (int) => [int(2, 3), int(1, 4), int(60, 99), int(10, 59)],
        ([before, after, pass, fail]) => {
          const scores = [...Array<number>(before).fill(pass), fail, ...Array<number>(after).fill(pass)];
          return {
            explanation: {
              id: `current menghitung nilai lulus yang berurutan dan kembali ke 0 saat bertemu ${fail}. best tidak ikut kembali ke 0. Ia menyimpan rentetan terpanjang, yaitu ${Math.max(before, after)}, sedangkan current berakhir di ${after}.`,
              en: `current counts passing scores in a row and goes back to 0 at ${fail}. best does not go back to 0. It keeps the longest run, ${Math.max(before, after)}, while current ends at ${after}.`,
            },
            task: {
              type: "trace",
              code: `scores = [${scores.join(", ")}]
current = 0
best = 0
checked = 0
for s in scores:
    if s >= 60:
        current += 1
    else:
        current = 0
    if current > best:
        best = current
    checked += 1
print(best)`,
              checkpoints: [before, before + 1, scores.length].map((visit) => ({ line: 12, visit, variables: ["current", "best"] })),
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-looping-3-else-if-extremes",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `xs = [8, 5, 1]
smallest = float("inf")
largest = float("-inf")
for x in xs:
    if x < smallest:
        smallest = x
    elif x > largest:
        largest = x
print(smallest, largest)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "1 8", en: "1 8" },
            { id: "1 5", en: "1 5" },
            { id: "1 -inf", en: "1 -inf" },
            { id: "8 1", en: "8 1" },
          ],
        },
      ],
      explanation: {
        id: "Datanya terus turun, jadi setiap elemen lolos kondisi pertama dan elif tidak pernah diperiksa. smallest menjadi 1, tetapi largest tetap -inf, bukan 8. Pakai dua if yang terpisah.",
        en: "The values keep going down, so every element passes the first condition and the elif is never checked. smallest becomes 1, but largest stays -inf, not 8. Use two separate if statements.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-looping-3-nothing-passes",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `xs = [3, 9, 5]
count = 0
smallest = float("inf")
for x in xs:
    if x <= 10:
        continue
    count += 1
    if x < smallest:
        smallest = x
print(count, smallest)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "0 3", en: "0 3" },
            { id: "3 3", en: "3 3" },
            { id: "0 inf", en: "0 inf" },
            { id: "0 0", en: "0 0" },
          ],
        },
      ],
      explanation: {
        id: "Tidak ada angka yang lebih besar dari 10, jadi continue selalu berjalan. count tetap 0 dan smallest tetap inf, nilai awalnya. List yang tidak kosong pun bisa tidak punya elemen yang lolos.",
        en: "No number is greater than 10, so continue always runs. count stays 0 and smallest stays inf, its starting value. A list that is not empty can still have no element that passes.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-looping-3-highest-rise",
      prompt: {
        id: "Lengkapi highest_rise(xs) agar mengembalikan kenaikan terbesar dari satu angka ke angka tepat sesudahnya di xs, sebuah list bilangan bulat. Jika tidak pernah naik, atau angkanya kurang dari dua, kembalikan 0.",
        en: "Complete highest_rise(xs) so it returns the biggest rise from one number to the number right after it in xs, a list of whole numbers. Return 0 when the numbers never go up, or when there are fewer than two.",
      },
      starter: `def highest_rise(xs):
    pass`,
      solution: `def highest_rise(xs):
    best = 0
    for i in range(1, len(xs)):
        rise = xs[i] - xs[i - 1]
        if rise > best:
            best = rise
    return best`,
      explanation: {
        id: "Mulai dari index 1 dan bandingkan setiap angka dengan angka sebelumnya. best mulai dari 0, sehingga penurunan tidak pernah menggantikannya. Mengurangkan nilai terkecil dari nilai terbesar salah, karena urutannya penting.",
        en: "Start at index 1 and compare each number with the one before it. best starts at 0, so a drop never replaces it. Subtracting the smallest value from the largest is wrong, because the order matters.",
      },
      task: {
        type: "code",
        tests: [
          { call: "highest_rise([3, 8, 6, 14])", expected: "8" },
          { call: "highest_rise([20, 1, 4])", expected: "3" },
          { call: "highest_rise([9, 7, 4])", expected: "0", hidden: true },
          { call: "highest_rise([])", expected: "0", hidden: true },
          { call: "highest_rise([5])", expected: "0", hidden: true },
          { call: "highest_rise([-10, -2, -1])", expected: "8", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-looping-3-fix-average",
      prompt: {
        id: "passing_average harus mengembalikan rata-rata nilai yang lulus, yaitu nilai minimal 60, tanpa angka di belakang koma. // adalah pembagian yang membuang angka di belakang koma. Jika tidak ada yang lulus, kembalikan 0. Semua nilai berada antara 0 dan 100. Cari dan perbaiki bugnya.",
        en: "passing_average must return the average of the passing scores, those of at least 60, without digits after the decimal point. // is the division that drops those digits. Return 0 when no score passes. All scores are between 0 and 100. Find and fix the bug.",
      },
      starter: `def passing_average(xs):
    total = 0
    for x in xs:
        if x >= 60:
            total += x
    return total // len(xs)`,
      solution: `def passing_average(xs):
    total = 0
    count = 0
    for x in xs:
        if x >= 60:
            total += x
            count += 1
    if count == 0:
        return 0
    return total // count`,
      explanation: {
        id: "total hanya berisi nilai yang lulus, jadi pembaginya harus banyaknya nilai yang lulus, bukan len(xs). Hitung dengan count di dalam if, dan tangani count 0 supaya tidak membagi dengan nol.",
        en: "total holds only the passing scores, so it must be divided by how many passed, not by len(xs). Count them inside the if, and handle a count of 0 so that you never divide by zero.",
      },
      task: {
        type: "code",
        tests: [
          { call: "passing_average([70, 40, 90])", expected: "80" },
          { call: "passing_average([60, 61])", expected: "60" },
          { call: "passing_average([])", expected: "0", hidden: true },
          { call: "passing_average([10, 20])", expected: "0", hidden: true },
          { call: "passing_average([100, 0, 0])", expected: "100", hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "recursion-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `print()`.",
  en: "Write everything the program prints, one line per `print()`.",
};

export const recursion1: LevelContent = {
  lesson: {
    level: "recursion-1",
    sections: [
      {
        title: { id: "Function yang memanggil dirinya", en: "A function that calls itself" },
        body: {
          id: "Bayangkan kamu berdiri di antrean panjang dan ingin tahu posisimu. Kamu bertanya kepada orang di depanmu. Ia bertanya kepada orang di depannya, dan seterusnya. Orang paling depan langsung menjawab 1. Jawaban lalu kembali ke belakang, dan setiap orang menambah 1.\n\nRecursion bekerja begitu. Sebuah function menyelesaikan masalah dengan memanggil dirinya untuk masalah yang sama tetapi lebih kecil. Kamu sudah mengenalnya dari merge sort dan quick sort. Sekarang kita pelajari bentuk dasarnya.",
          en: "Imagine you stand in a long line and want to know your position. You ask the person in front. That person asks the one in front, and so on. The person at the front answers 1 right away. The answer then travels back, and each person adds 1.\n\nRecursion works like that. A function solves a problem by calling itself on the same problem, only smaller. You have met it in merge sort and quick sort. Now we study its basic shape.",
        },
      },
      {
        title: { id: "Base case dan recursive case", en: "Base case and recursive case" },
        body: {
          id: "Setiap function rekursif punya dua bagian. Base case dijawab langsung tanpa memanggil lagi. Recursive case memanggil function itu dengan input yang lebih dekat ke base case, lalu memakai hasilnya.\n\nPada `total(n)` di bawah, base case-nya `n == 0`. Recursive case-nya `n + total(n - 1)`. Saat menulisnya, percayai bahwa `total(n - 1)` sudah benar, lalu pikirkan hanya satu tambahan yang menjadi tugasmu.\n\nTrace `total(3)`: base case belum berlaku, jadi ia memanggil `total(2)`. Pola yang sama berlanjut sampai `total(0)`. Hanya `total(0)` yang langsung tahu jawabannya. Pemanggilan lain harus menunggu jawaban dari pemanggilan di bawahnya sebelum bisa menghitung.",
          en: "Every recursive function has two parts. The base case is answered directly, without another call. The recursive case calls the function with an input closer to the base case, and then uses the result.\n\nIn `total(n)` below, the base case is `n == 0`. The recursive case is `n + total(n - 1)`. When you write it, trust that `total(n - 1)` is already right, and think only about the one addition that is your job.\n\nTrace `total(3)`: the base case does not apply yet, so it calls `total(2)`. The same pattern goes on until `total(0)`. Only `total(0)` knows its answer right away. Every other call has to wait for the answer from the call below it before it can compute.",
        },
        code: `def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)

print(total(3))`,
      },
      {
        title: { id: "Turun lalu kembali", en: "Going down and coming back" },
        body: {
          id: "`total(3)` menunggu `total(2)`, yang menunggu `total(1)`, yang menunggu `total(0)`. Belum ada penjumlahan yang terjadi. Setelah `total(0)` mengembalikan 0, hasil kembali satu per satu: 1, lalu 3, lalu 6.\n\nKarena itu letak `print` penting. `print` sebelum pemanggilan berjalan saat turun. `print` setelah pemanggilan berjalan saat kembali, dengan urutan terbalik. Program ini mencetak `down 2`, `down 1`, `up 1`, `up 2`.",
          en: "`total(3)` waits for `total(2)`, which waits for `total(1)`, which waits for `total(0)`. No addition has happened yet. After `total(0)` returns 0, the results come back one by one: 1, then 3, then 6.\n\nSo the place of a `print` matters. A `print` before the call runs on the way down. A `print` after the call runs on the way back, in reverse order. This program prints `down 2`, `down 1`, `up 1`, `up 2`.",
        },
        code: `def visit(n):
    if n == 0:
        return
    print("down", n)
    visit(n - 1)
    print("up", n)

visit(2)`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan umum pertama: base case tidak pernah tercapai, misalnya `n - 2` dengan syarat `n == 0` saat `n` ganjil. Pemanggilan menumpuk sampai Python menghentikannya dengan `RecursionError`. Kedua: lupa `return` pada recursive case, sehingga hasilnya `None`.\n\nSebelum menulis, jawab tiga pertanyaan. Input terkecil apa yang jawabannya sudah jelas? Bagaimana membuat input lebih kecil? Bagaimana memakai jawaban dari input kecil itu?\n\nPemanggilan sedalam n juga memakai memori O(n) untuk call stack, walaupun kamu tidak membuat list.",
          en: "The first common mistake is a base case that is never reached, such as `n - 2` with the test `n == 0` when `n` is odd. Calls pile up until Python stops them with `RecursionError`. The second is a missing `return` in the recursive case, which gives `None`.\n\nBefore you write, answer three questions. Which smallest input has an obvious answer? How do you make the input smaller? How do you use the answer for that smaller input?\n\nCalls that go n deep also use O(n) memory for the call stack, even if you create no list.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-recursion-1-countdown",
      prompt: predict,
      explanation: {
        id: "Pemanggilan berjalan dengan n = 9, 5, 1, lalu -3. Base case `n <= 0` menangkap -3 dan mencetak done. Kalau base case ditulis `n == 0`, nilai 0 akan terlewati.",
        en: "The calls run with n = 9, 5, 1 and then -3. The base case `n <= 0` catches -3 and prints done. With `n == 0` as the base case, 0 would be skipped over.",
      },
      task: {
        type: "output",
        code: `def down(n):
    if n <= 0:
        print("done", n)
        return
    print(n)
    down(n - 4)

down(9)`,
      },
    },
    {
      ...base,
      id: "python-recursion-1-missed-base",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `def add(n):
    if n == 0:
        return 0
    return n + add(n - 2)

print(add(7))`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 16", en: "Prints 16" },
            { id: "Mencetak 15", en: "Prints 15" },
            { id: "Error `RecursionError`", en: "Fails with `RecursionError`" },
            { id: "Mencetak 0", en: "Prints 0" },
          ],
        },
      ],
      explanation: {
        id: "n berjalan 7, 5, 3, 1, -1, -3, dan seterusnya, tidak pernah tepat 0. Base case tidak pernah tercapai sehingga pemanggilan terlalu dalam. Recursive case harus selalu mendekati base case yang benar-benar bisa dicapai.",
        en: "n goes 7, 5, 3, 1, -1, -3 and so on, and is never exactly 0. The base case is never reached, so the calls go too deep. The recursive case must move toward a base case that can actually be hit.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-recursion-1-power",
      version: 2,
      prompt: {
        id: "Lengkapi `power(base, exp)` secara rekursif agar mengembalikan `base` pangkat `exp`. `base` bilangan bulat (boleh negatif) dan `exp` bilangan bulat dari 0 sampai 100. Pangkat 0 selalu menghasilkan 1.",
        en: "Complete `power(base, exp)` with recursion so it returns `base` raised to `exp`. `base` is a whole number (it may be negative) and `exp` is a whole number from 0 to 100. Any base to the power 0 gives 1.",
      },
      starter: `def power(base, exp):
    pass`,
      solution: `def power(base, exp):
    if exp == 0:
        return 1
    return base * power(base, exp - 1)`,
      explanation: {
        id: "Base case-nya `exp == 0` dengan hasil 1. Recursive case mengalikan `base` dengan jawaban untuk pangkat yang lebih kecil. Mengembalikan 0 di base case membuat semua hasil menjadi 0.",
        en: "The base case is `exp == 0` with the result 1. The recursive case multiplies `base` by the answer for a smaller exponent. Returning 0 in the base case would make every result 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "power(2, 5)", expected: "32" },
          { call: "power(5, 1)", expected: "5" },
          { call: "power(7, 0)", expected: "1", hidden: true },
          { call: "power(-3, 3)", expected: "-27", hidden: true },
          { call: "power(0, 4)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-recursion-1-trace-unwind",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Nilainya milik pemanggilan yang sedang menjalankan baris itu.",
        en: "Fill in the variables right after the given line has run. The values belong to the call that is running that line.",
      },
      explanation: {
        id: "Baris 5 baru berjalan setelah pemanggilan di dalamnya kembali. Jadi yang pertama sampai adalah n = 1 dengan `below` = 1, menghasilkan 4. Lalu n = 2 menghasilkan 14, dan n = 3 menghasilkan 45.",
        en: "Line 5 runs only after the inner call has returned. So the first to get there is n = 1 with `below` = 1, which gives 4. Then n = 2 gives 14 and n = 3 gives 45.",
      },
      task: {
        type: "trace",
        code: `def build(n):
    if n == 0:
        return 1
    below = build(n - 1)
    result = below * 3 + n
    return result

print(build(3))`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["n", "below", "result"] },
          { line: 5, visit: 2, variables: ["n", "below", "result"] },
          { line: 5, visit: 3, variables: ["n", "below", "result"] },
        ],
      },
    },
    {
      ...base,
      id: "python-recursion-1-after-call",
      prompt: predict,
      explanation: {
        id: "`print` ada setelah pemanggilan rekursif, jadi huruf dicetak saat pemanggilan kembali, mulai dari yang terdalam. Urutannya t, a, c. Setiap tingkat menambah 1 ke hasil, sehingga output terakhir adalah 3.",
        en: "The `print` comes after the recursive call, so letters are printed while the calls return, deepest first. The order is t, a, c. Each level adds 1 to the result, so the last output is 3.",
      },
      task: {
        type: "output",
        code: `def spell(word, i):
    if i == len(word):
        return 0
    rest = spell(word, i + 1)
    print(word[i])
    return rest + 1

print(spell("cat", 0))`,
      },
    },
    {
      ...base,
      id: "python-recursion-1-palindrome",
      prompt: {
        id: "Lengkapi `is_palindrome(text)` secara rekursif. Kembalikan `True` jika `text` sama dibaca dari depan dan belakang, dengan huruf besar dan kecil dianggap berbeda. String kosong dan satu karakter adalah palindrome. Panjang `text` paling banyak 100.",
        en: "Complete `is_palindrome(text)` with recursion. Return `True` when `text` reads the same forward and backward, with upper and lower case counted as different. An empty string and a single character are palindromes. `text` has at most 100 characters.",
      },
      starter: `def is_palindrome(text):
    pass`,
      solution: `def is_palindrome(text):
    if len(text) <= 1:
        return True
    if text[0] != text[-1]:
        return False
    return is_palindrome(text[1:-1])`,
      explanation: {
        id: "Ada dua base case: sisa teks paling banyak satu karakter (`True`), dan karakter ujung berbeda (`False`). Selain itu, periksa bagian dalamnya dengan `text[1:-1]`. Syarat `len(text) <= 1` menangani panjang ganjil dan genap.",
        en: "There are two base cases: at most one character is left (`True`), and the end characters differ (`False`). Otherwise check the inner part with `text[1:-1]`. The test `len(text) <= 1` handles both odd and even lengths.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'is_palindrome("level")', expected: "True" },
          { call: 'is_palindrome("loop")', expected: "False" },
          { call: 'is_palindrome("")', expected: "True", hidden: true },
          { call: 'is_palindrome("x")', expected: "True", hidden: true },
          { call: 'is_palindrome("abba")', expected: "True", hidden: true },
          { call: 'is_palindrome("Aa")', expected: "False", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-recursion-1-halving",
      prompt: predict,
      ...varying(
        [53],
        (int) => [int(20, 99)],
        ([start]) => {
          const chain = [start];
          while (chain[chain.length - 1] > 1) chain.push(Math.floor(chain[chain.length - 1] / 2));
          const shown = chain.slice(0, -1);
          return {
            explanation: {
              id: `\`n\` berjalan ${chain.join(", ")}. Saat \`n\` = 1, base case langsung mengembalikan 0 tanpa mencetak. Jadi yang tercetak adalah ${shown.join(", ")}, lalu hasilnya ${shown.length}, yaitu banyaknya pembagian sampai menjadi 1. \`//\` membuang sisa bagi.`,
              en: `\`n\` goes ${chain.join(", ")}. At \`n\` = 1 the base case returns 0 without printing. So ${shown.join(", ")} are printed, then the result ${shown.length}, which is the number of halvings needed to reach 1. \`//\` drops the remainder.`,
            },
            task: {
              type: "output",
              code: `def halve(n):
    if n == 1:
        return 0
    print(n)
    return 1 + halve(n // 2)

print(halve(${start}))`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-recursion-1-digit-order",
      prompt: predict,
      ...varying(
        [6, 2, 5],
        (int) => [int(1, 9), int(0, 9), int(1, 9)],
        ([x, y, shift]) => {
          const z = (x + shift) % 10;
          const n = 100 * x + 10 * y + z;
          return {
            explanation: {
              id: `Pemanggilan turun dengan ${n}, ${10 * x + y}, lalu ${x}. Hanya ${x} yang langsung dicetak. Saat kembali, tiap pemanggilan mencetak digit terakhirnya: ${y}, lalu ${z}. Jadi digit muncul dalam urutan aslinya, bukan terbalik.`,
              en: `The calls go down with ${n}, ${10 * x + y} and then ${x}. Only ${x} is printed right away. On the way back each call prints its last digit: ${y}, then ${z}. So the digits come out in their original order, not reversed.`,
            },
            task: {
              type: "output",
              code: `def digits(n):
    if n < 10:
        print(n)
        return
    digits(n // 10)
    print(n % 10)

digits(${n})`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-recursion-1-nested-subtract",
      prompt: predict,
      ...varying(
        [18, 7, 2],
        (int) => [int(10, 19), int(6, 9), int(1, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `Pengurangan dikerjakan dari yang terdalam. \`diff(2)\` = ${c} - 0 = ${c}, \`diff(1)\` = ${b} - ${c} = ${b - c}, dan \`diff(0)\` = ${a} - ${b - c} = ${a - b + c}. Menghitung ${a} - ${b} - ${c} dari kiri ke kanan memberi hasil yang salah.`,
            en: `The subtractions are done from the deepest call. \`diff(2)\` = ${c} - 0 = ${c}, \`diff(1)\` = ${b} - ${c} = ${b - c}, and \`diff(0)\` = ${a} - ${b - c} = ${a - b + c}. Computing ${a} - ${b} - ${c} from left to right gives the wrong result.`,
          },
          task: {
            type: "output",
            code: `xs = [${a}, ${b}, ${c}]

def diff(i):
    if i == len(xs):
        return 0
    return xs[i] - diff(i + 1)

print(diff(1))
print(diff(0))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-recursion-1-trace-accumulator",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankan baris itu.",
        en: "Fill in the variables right after the given line has run, for the call that runs that line.",
      },
      ...varying(
        [5, 1, 4],
        (int) => [int(1, 9), int(1, 9), int(1, 8)],
        ([x, y, shift]) => {
          const z = ((x - 1 + shift) % 9) + 1;
          const n = 100 * x + 10 * y + z;
          return {
            explanation: {
              id: `Di sini perhitungan terjadi saat turun: \`built\` dibuat sebelum pemanggilan berikutnya, lalu dikirim sebagai \`acc\`. Nilainya ${z}, lalu ${10 * z + y}, lalu ${100 * z + 10 * y + x}. Base case tinggal mengembalikan \`acc\` yang sudah jadi.`,
              en: `Here the work happens on the way down: \`built\` is made before the next call and then passed on as \`acc\`. It is ${z}, then ${10 * z + y}, then ${100 * z + 10 * y + x}. The base case only returns the finished \`acc\`.`,
            },
            task: {
              type: "trace",
              code: `def flip(n, acc):
    if n == 0:
        return acc
    built = acc * 10 + n % 10
    return flip(n // 10, built)

print(flip(${n}, 0))`,
              checkpoints: [
                { line: 4, visit: 1, variables: ["n", "acc", "built"] },
                { line: 4, visit: 2, variables: ["n", "acc", "built"] },
                { line: 4, visit: 3, variables: ["n", "acc", "built"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-recursion-1-trace-largest",
      prompt: {
        id: "Function ini mencari nilai terbesar mulai dari index `i`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
        en: "This function finds the largest value from index `i` onwards. Fill in the variables right after the given line has run, for the call that runs it.",
      },
      ...varying(
        [13, 19, 3, 10],
        (int) => [int(10, 14), int(15, 19), int(2, 6), int(8, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Baris 5 pertama kali berjalan pada \`i\` = 2, bukan \`i\` = 0. Di sana \`rest\` = ${d} dan \`best\` = ${d}. Pada \`i\` = 1, ${b} mengalahkan ${d}. Pada \`i\` = 0, \`rest\` = ${b} lebih besar dari ${a}, jadi hasilnya tetap ${b}.`,
            en: `Line 5 first runs at \`i\` = 2, not at \`i\` = 0. There \`rest\` = ${d} and \`best\` = ${d}. At \`i\` = 1, ${b} beats ${d}. At \`i\` = 0, \`rest\` = ${b} is larger than ${a}, so the result stays ${b}.`,
          },
          task: {
            type: "trace",
            code: `def largest(xs, i):
    if i == len(xs) - 1:
        return xs[i]
    rest = largest(xs, i + 1)
    best = max(xs[i], rest)
    return best

print(largest([${a}, ${b}, ${c}, ${d}], 0))`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["i", "rest", "best"] },
              { line: 5, visit: 2, variables: ["i", "rest", "best"] },
              { line: 5, visit: 3, variables: ["i", "rest", "best"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-recursion-1-bad-input",
      prompt: {
        id: "`count(n)` seharusnya mengembalikan `n`. Jawab dua pertanyaan tentang base case-nya.",
        en: "`count(n)` is meant to return `n`. Answer two questions about its base case.",
      },
      code: `def count(n):
    if n == 1:
        return 1
    return 1 + count(n - 1)`,
      choices: [
        {
          prompt: { id: "Argumen mana yang membuat pemanggilan tidak pernah berhenti sendiri?", en: "Which argument makes the calls never stop on their own?" },
          options: [
            { id: "1", en: "1" },
            { id: "8", en: "8" },
            { id: "0", en: "0" },
            { id: "20", en: "20" },
          ],
        },
        {
          prompt: {
            id: "Base case mana yang membuat `count(n)` mengembalikan `n` untuk setiap `n` dari 0 sampai 100?",
            en: "Which base case makes `count(n)` return `n` for every `n` from 0 to 100?",
          },
          options: [
            { id: "Jika `n == 0`, kembalikan 0", en: "If `n == 0`, return 0" },
            { id: "Jika `n == 0`, kembalikan 1", en: "If `n == 0`, return 1" },
            { id: "Jika `n == 1`, kembalikan 0", en: "If `n == 1`, return 0" },
            { id: "Jika `n <= 1`, kembalikan 1", en: "If `n <= 1`, return 1" },
          ],
        },
      ],
      explanation: {
        id: "`count(0)` sudah di bawah 1 dan terus turun ke -1, -2, dan seterusnya sampai `RecursionError`. Base case `n == 0` dengan hasil 0 memperbaikinya. Kalau `n <= 1` mengembalikan 1, pemanggilan berhenti tetapi `count(0)` salah, yaitu 1.",
        en: "`count(0)` starts below 1 and goes to -1, -2 and so on until `RecursionError`. The base case `n == 0` with the result 0 fixes it. With `n <= 1` returning 1 the calls stop, but `count(0)` is wrong: it gives 1.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "python-recursion-1-dropped-result",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `def size(word, i):
    if i == len(word):
        return 0
    size(word, i + 1)
    return 1

print(size("desk", 0))`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "4", en: "4" },
            { id: "0", en: "0" },
            { id: "5", en: "5" },
            { id: "1", en: "1" },
          ],
        },
      ],
      explanation: {
        id: "Baris 4 memanggil `size` tetapi membuang hasilnya. Setiap pemanggilan yang bukan base case hanya mengembalikan 1, jadi yang paling luar juga 1. Yang benar adalah `return 1 + size(word, i + 1)`.",
        en: "Line 4 calls `size` but throws its result away. Every call that is not the base case just returns 1, so the outer one returns 1 too. The right line is `return 1 + size(word, i + 1)`.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-recursion-1-fix-count-of",
      prompt: {
        id: "`count_of(xs, target)` harus mengembalikan berapa kali `target` muncul di `xs`, secara rekursif. Kode ini salah. Cari dan perbaiki. `xs` berisi paling banyak 100 bilangan bulat, boleh kosong.",
        en: "`count_of(xs, target)` must return how many times `target` appears in `xs`, using recursion. This code is wrong. Find the bug and fix it. `xs` holds at most 100 whole numbers and may be empty.",
      },
      starter: `def count_of(xs, target, i=0):
    if i == len(xs) - 1:
        return 0
    here = 1 if xs[i] == target else 0
    return here + count_of(xs, target, i + 1)`,
      solution: `def count_of(xs, target, i=0):
    if i == len(xs):
        return 0
    here = 1 if xs[i] == target else 0
    return here + count_of(xs, target, i + 1)`,
      explanation: {
        id: "Base case harus berlaku setelah elemen terakhir, yaitu saat `i == len(xs)`. Dengan `len(xs) - 1`, elemen terakhir tidak pernah diperiksa. Pada list kosong, `i` = 0 tidak pernah sama dengan -1, sehingga `xs[0]` dibaca dan program error.",
        en: "The base case must apply after the last element, when `i == len(xs)`. With `len(xs) - 1` the last element is never checked. On an empty list, `i` = 0 never equals -1, so `xs[0]` is read and the program fails.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_of([4, 2, 4], 4)", expected: "2" },
          { call: "count_of([1, 2, 3], 9)", expected: "0" },
          { call: "count_of([7], 7)", expected: "1", hidden: true },
          { call: "count_of([], 5)", expected: "0", hidden: true },
          { call: "count_of([5, 5, 5], 5)", expected: "3", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-recursion-1-reverse-text",
      prompt: {
        id: "Lengkapi `reverse(text)` secara rekursif agar mengembalikan `text` dengan urutan karakter terbalik. Jangan pakai `[::-1]`. String kosong menghasilkan string kosong. Panjang `text` paling banyak 100.",
        en: "Complete `reverse(text)` with recursion so it returns `text` with its characters in reverse order. Do not use `[::-1]`. An empty string gives an empty string. `text` has at most 100 characters.",
      },
      starter: `def reverse(text):
    return text`,
      solution: `def reverse(text):
    if text == "":
        return ""
    return reverse(text[1:]) + text[0]`,
      explanation: {
        id: "Percayai bahwa `reverse(text[1:])` sudah membalik sisanya. Tugasmu hanya menaruh karakter pertama di belakang. Menaruhnya di depan akan menghasilkan teks yang sama persis.",
        en: "Trust that `reverse(text[1:])` has already reversed the rest. Your only job is to put the first character at the end. Putting it in front would rebuild the same text.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'reverse("abc")', expected: '"cba"' },
          { call: 'reverse("on")', expected: '"no"' },
          { call: 'reverse("")', expected: '""', hidden: true },
          { call: 'reverse("z")', expected: '"z"', hidden: true },
          { call: 'reverse("stressed")', expected: '"desserts"', hidden: true },
        ],
      },
    },
  ],
};

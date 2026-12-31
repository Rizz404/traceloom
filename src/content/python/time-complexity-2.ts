import type { Growth } from "@/grading";
import type { LevelContent, Localized, Question } from "../types";
import { type Int, varying } from "../vary";

const base = { version: 1, level: "time-complexity-2" };
const varied = <T>(first: T, pick: (int: Int) => T, make: (values: T) => Question): Question => ({
  ...make(first),
  ...varying(first, pick, make),
});

function count(id: string, n: number, formula: string, growth: Growth, body: string, explanation: Localized): Question {
  return {
    ...base,
    id: `python-time-complexity-2-${id}`,
    prompt: {
      id: `Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumusnya, dan bagaimana pertumbuhannya? log berarti log basis 2, dan floor() membulatkan ke bawah.`,
      en: `Count only the print() calls when work(n) is called once. How many are there for n = ${n}, what is the formula, and how does it grow? log means base 2 log, and floor() rounds down.`,
    },
    explanation,
    task: { type: "complexity", code: `def work(n):\n${body}`, call: "work(n)", n, formula, growth },
  };
}

export const timeComplexity2: LevelContent = {
  lesson: {
    level: "time-complexity-2",
    sections: [
      {
        title: { id: "Saat batas loop ikut berubah", en: "When the loop limit changes" },
        body: {
          id: "Bayangkan kamu menyusun kursi berbentuk tangga. Baris pertama 1 kursi, baris kedua 2 kursi, dan seterusnya. Kamu tidak bisa mengalikan jumlah baris dengan satu angka, karena setiap baris berbeda.\n\nLoop juga bisa begitu. Di program ini batas loop dalam bergantung pada `i`, yaitu variabel loop luar. `range(1, i + 1)` memberi angka 1 sampai `i`. Saat `i` = 1, baris 4 berjalan 1 kali. Saat `i` = 2, ia berjalan 2 kali. Untuk `n` = 4, totalnya 1 + 2 + 3 + 4 = 10.\n\nSecara umum 1 + 2 + ... + n = `n(n+1)/2`. Cek dengan `n` = 4: 4 x 5 / 2 = 10. Jumlahnya sekitar setengah dari `n²`, tetapi saat `n` dua kali lipat, jumlahnya tetap mendekati empat kali lipat. Jadi pertumbuhannya kuadratik.",
          en: "Imagine you set out chairs like stairs. The first row has 1 chair, the second row has 2 chairs, and so on. You cannot multiply the number of rows by one number, because every row is different.\n\nLoops can be like that too. In this program the limit of the inner loop depends on `i`, the variable of the outer loop. `range(1, i + 1)` gives the numbers 1 to `i`. When `i` = 1, line 4 runs once. When `i` = 2, it runs twice. For `n` = 4, the total is 1 + 2 + 3 + 4 = 10.\n\nIn general 1 + 2 + ... + n = `n(n+1)/2`. Check with `n` = 4: 4 x 5 / 2 = 10. The count is about half of `n²`, but when `n` doubles, the count still gets close to four times larger. So the growth is quadratic.",
        },
        code: `n = 4
for i in range(1, n + 1):
    for j in range(1, i + 1):
        print(i, j)`,
      },
      {
        title: { id: "Langkah yang lebih besar", en: "Bigger steps" },
        body: {
          id: "Tidak semua loop naik satu per satu. Angka ketiga pada `range` adalah besar langkahnya. `range(0, n, 2)` memberi 0, 2, 4, dan seterusnya, selama masih di bawah `n`. Untuk `n` = 7 ada 4 putaran, untuk `n` = 8 juga 4 putaran.\n\nJumlahnya adalah `n/2` dibulatkan ke atas. Pertumbuhannya tetap linear, karena `n` yang dua kali lipat memberi putaran sekitar dua kali lipat.",
          en: "Not every loop goes up by one. The third number of `range` is the step size. `range(0, n, 2)` gives 0, 2, 4 and so on, while the value is below `n`. For `n` = 7 there are 4 turns, and for `n` = 8 there are also 4 turns.\n\nThe count is `n/2` rounded up. The growth is still linear, because twice the `n` gives about twice the turns.",
        },
      },
      {
        title: { id: "Membagi dua", en: "Halving" },
        body: {
          id: "Sekarang bayangkan mencari halaman di buku dengan terus membuang setengahnya. Buku yang dua kali lebih tebal hanya butuh satu langkah tambahan.\n\nDi program ini `x` bernilai 24, 12, 6, 3, lalu 1. Operator `//` membagi lalu membulatkan ke bawah. Baris 3 berjalan 4 kali, yaitu untuk 24, 12, 6, dan 3. Saat `x` = 1, kondisi salah.\n\nBanyaknya pembagian ini ditulis `floor(log n)`. Di sini `log` basis 2: 2 harus dipangkatkan berapa untuk mendapat `n`. `floor` membulatkan ke bawah. log 24 sekitar 4,6, jadi hasilnya 4.\n\nPerhatikan kondisinya. Kalau kondisinya `x >= 1`, angka 1 ikut dihitung dan jumlahnya `floor(log n) + 1`. Loop yang mengalikan dua, misalnya 1, 2, 4, 8 selama `i <= n`, juga berjalan `floor(log n) + 1` kali. Pertumbuhan ini disebut logaritmik.",
          en: "Now imagine you search for a page in a book by throwing away half of it again and again. A book twice as thick needs only one more step.\n\nIn this program `x` is 24, 12, 6, 3 and then 1. The `//` operator divides and rounds down. Line 3 runs 4 times, for 24, 12, 6 and 3. When `x` = 1, the condition is false.\n\nThis number of divisions is written `floor(log n)`. Here `log` is base 2: the power 2 needs to reach `n`. `floor` rounds down. log 24 is about 4.6, so the result is 4.\n\nWatch the condition. With `x >= 1`, the number 1 is counted too and the count is `floor(log n) + 1`. A loop that doubles, such as 1, 2, 4, 8 while `i <= n`, also runs `floor(log n) + 1` times. This growth is called logarithmic.",
        },
        code: `x = 24
while x > 1:
    print(x)
    x //= 2`,
      },
      {
        title: { id: "Halving di dalam loop", en: "Halving inside a loop" },
        body: {
          id: "Kalau loop yang membagi dua berada di dalam loop linear, kalikan keduanya. Loop luar berjalan `n` kali. Setiap kali, loop dalam berjalan `floor(log n)` kali. Totalnya `n * floor(log n)`.\n\nUntuk `n` = 8 hasilnya 8 x 3 = 24. Pola ini disebut n log n. Ia tumbuh lebih cepat daripada linear, tetapi jauh lebih lambat daripada kuadratik. Untuk `n` = 1024: linear 1024, n log n 10240, sedangkan `n²` sekitar satu juta.",
          en: "When a halving loop sits inside a linear loop, multiply the two. The outer loop runs `n` times. Each time, the inner loop runs `floor(log n)` times. The total is `n * floor(log n)`.\n\nFor `n` = 8 that is 8 x 3 = 24. This pattern is called n log n. It grows faster than linear, but much slower than quadratic. For `n` = 1024: linear is 1024, n log n is 10240, and `n²` is about a million.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Lihat bagaimana variabel loop berubah. Ditambah angka tetap berarti linear. Dikali atau dibagi angka tetap berarti logaritmik.\n\nLalu lihat batas loop dalam. Kalau batasnya mengikuti variabel luar, jumlahkan baris demi baris, jangan langsung mengalikan. Terakhir, uji rumusmu dengan `n` kecil, termasuk `n` = 1 dan `n` yang bukan pangkat dua.",
          en: "Look at how the loop variable changes. Adding a fixed number means linear. Multiplying or dividing by a fixed number means logarithmic.\n\nThen look at the limit of the inner loop. If it follows the outer variable, add up row by row instead of multiplying right away. Last, test your formula with a small `n`, including `n` = 1 and an `n` that is not a power of two.",
        },
      },
    ],
  },
  questions: [
    count(
      "triangle",
      7,
      "n(n+1)/2",
      "quadratic",
      `    for i in range(1, n + 1):
        for j in range(i):
            print(i, j)`,
      {
        id: "Loop dalam berjalan i kali, jadi totalnya 1 + 2 + ... + n = n(n+1)/2. Untuk n = 7 hasilnya 28, bukan 49. Jumlahnya kira-kira setengah dari n², tetapi pertumbuhannya tetap kuadratik.",
        en: "The inner loop runs i times, so the total is 1 + 2 + ... + n = n(n+1)/2. For n = 7 that is 28, not 49. The count is about half of n², but the growth is still quadratic.",
      },
    ),
    {
      ...base,
      id: "python-time-complexity-2-doubling",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "i tidak naik satu per satu, tetapi menjadi 1, 2, 4, 8, 16, 32. Saat i menjadi 64, kondisi i <= 40 salah. Jadi loop hanya berjalan 6 kali, bukan 40 kali.",
        en: "i does not go up by one, it goes 1, 2, 4, 8, 16, 32. When i becomes 64, the condition i <= 40 is false. So the loop runs only 6 times, not 40.",
      },
      task: {
        type: "trace",
        code: `steps = 0
i = 1
while i <= 40:
    steps += 1
    i *= 2
print(steps)`,
        checkpoints: [
          { line: 4, visit: 2, variables: ["i", "steps"] },
          { line: 4, visit: 4, variables: ["i", "steps"] },
          { line: 4, visit: 6, variables: ["i", "steps"] },
        ],
      },
    },
    count(
      "halving",
      40,
      "floor(log n)+1",
      "logarithmic",
      `    x = n
    while x >= 1:
        print(x)
        x //= 2`,
      {
        id: "Untuk n = 40, x bernilai 40, 20, 10, 5, 2, 1, jadi ada 6 print. Rumusnya floor(log n) + 1. Tambahan 1 muncul karena putaran saat x bernilai 1 juga mencetak.",
        en: "For n = 40, x is 40, 20, 10, 5, 2, 1, so there are 6 prints. The formula is floor(log n) + 1. The extra 1 is there because the turn where x is 1 also prints.",
      },
    ),
    {
      ...base,
      id: "python-time-complexity-2-step-four",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali.",
        en: "Count only the print() calls when work(n) is called once.",
      },
      code: `def work(n):
    for i in range(0, n, 4):
        print(i)`,
      choices: [
        {
          prompt: { id: "Jumlah print untuk n = 11", en: "Number of prints for n = 11" },
          options: [
            { id: "3", en: "3" },
            { id: "2", en: "2" },
            { id: "11", en: "11" },
          ],
        },
        {
          prompt: { id: "Pertumbuhan saat n membesar", en: "Growth as n gets bigger" },
          options: [
            { id: "Konstan", en: "Constant" },
            { id: "Logaritmik", en: "Logarithmic" },
            { id: "Linear", en: "Linear" },
          ],
        },
      ],
      explanation: {
        id: "i bernilai 0, 4, 8, jadi ada 3 print. Langkah 4 hanya membagi jumlahnya kira-kira dengan 4, sehingga tetap linear. Pertumbuhan logaritmik muncul jika i dikali atau dibagi, bukan ditambah.",
        en: "i is 0, 4, 8, so there are 3 prints. A step of 4 only divides the count by about 4, so it stays linear. Logarithmic growth appears when i is multiplied or divided, not added to.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    count(
      "n-log-n",
      16,
      "n*floor(log n)",
      "linearithmic",
      `    for i in range(n):
        j = n
        while j > 1:
            print(i, j)
            j //= 2`,
      {
        id: "Loop dalam membagi j sampai tidak lagi lebih besar dari 1, yaitu floor(log n) kali. Untuk n = 16 itu 4 kali. Loop luar mengulangnya n kali, jadi n x floor(log n) = 64.",
        en: "The inner loop halves j until it is no longer greater than 1, which is floor(log n) times. For n = 16 that is 4 times. The outer loop repeats it n times, so n x floor(log n) = 64.",
      },
    ),
    {
      ...base,
      id: "python-time-complexity-2-count-halvings",
      prompt: {
        id: "Tulis halvings(n) untuk bilangan bulat n ≥ 1. Selama n lebih besar dari 1, bagi n dengan 2 lalu bulatkan ke bawah. Kembalikan berapa kali pembagian dilakukan.",
        en: "Write halvings(n) for a whole number n ≥ 1. While n is greater than 1, divide n by 2 and round down. Return how many divisions were done.",
      },
      starter: `def halvings(n):
    pass`,
      solution: `def halvings(n):
    count = 0
    while n > 1:
        n //= 2
        count += 1
    return count`,
      explanation: {
        id: "Setiap putaran membagi n menjadi setengah, jadi hasilnya floor(log n). Kesalahan yang sering terjadi adalah memakai n >= 1, yang menambah satu pembagian. Memakai / sebagai ganti // juga salah, karena angka seperti 3 menjadi 1.5 dan dibagi sekali lagi.",
        en: "Each turn cuts n in half, so the result is floor(log n). A common mistake is to use n >= 1, which adds one division. Using / instead of // is also wrong, because a number such as 3 becomes 1.5 and gets divided once more.",
      },
      task: {
        type: "code",
        tests: [
          { call: "halvings(16)", expected: "4" },
          { call: "halvings(12)", expected: "3" },
          { call: "halvings(1)", expected: "0", hidden: true },
          { call: "halvings(3)", expected: "1", hidden: true },
          { call: "halvings(1024)", expected: "10", hidden: true },
        ],
      },
    },
    count(
      "pairs",
      8,
      "n(n-1)/2",
      "quadratic",
      `    for i in range(n):
        for j in range(i + 1, n):
            print(i, j)`,
      {
        id: "Loop dalam mulai dari i + 1, jadi berjalan n - 1 kali, lalu n - 2 kali, sampai 0 kali. Totalnya n(n-1)/2, yaitu 28 untuk n = 8. Saat i adalah angka terakhir, range-nya kosong.",
        en: "The inner loop starts at i + 1, so it runs n - 1 times, then n - 2 times, down to 0 times. The total is n(n-1)/2, which is 28 for n = 8. When i is the last number, the range is empty.",
      },
    ),
    count(
      "doubling-outer",
      12,
      "n*(floor(log n)+1)",
      "linearithmic",
      `    i = 1
    while i <= n:
        for j in range(n):
            print(i, j)
        i *= 2`,
      {
        id: "Loop luar menggandakan i, jadi berjalan floor(log n) + 1 kali: untuk n = 12, i bernilai 1, 2, 4, 8. Loop dalam selalu n kali. Hasilnya 4 x 12 = 48.",
        en: "The outer loop doubles i, so it runs floor(log n) + 1 times: for n = 12, i is 1, 2, 4, 8. The inner loop always runs n times. That gives 4 x 12 = 48.",
      },
    ),
    varied(
      [3, 2],
      (int) => [int(1, 5), int(2, 6)],
      ([each, per]) =>
        count(
          "add-parts",
          40,
          `${each}n+${per}floor(log n)`,
          "linear",
          `    for i in range(n):
        for k in range(${each}):
            print("scan", i)
    x = n
    while x > 1:
        for k in range(${per}):
            print("half", x)
        x //= 2`,
          {
            id: `Kedua bagian berurutan, jadi dijumlahkan, bukan dikalikan. Bagian pertama mencetak ${each} baris sebanyak n kali. Loop yang membagi dua berjalan 5 kali untuk n = 40 (40, 20, 10, 5, 2) dan mencetak ${per} baris tiap kali. Totalnya ${each * 40 + per * 5}. Bagian linear yang menentukan pertumbuhannya.`,
            en: `The two parts run one after the other, so they are added, not multiplied. The first part prints ${each} per turn for n turns. The halving loop runs 5 times for n = 40 (40, 20, 10, 5, 2) and prints ${per} lines each time. The total is ${each * 40 + per * 5}. The linear part decides the growth.`,
          },
        ),
    ),
    {
      ...base,
      id: "python-time-complexity-2-round-up",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [4, 3],
        (int) => [int(3, 6), int(3, 9)],
        ([step, q]) => ({
          explanation: {
            id: `Untuk n = ${step * q}, i berhenti tepat sebelum n, jadi ${q} putaran. Satu angka lebih besar, n = ${step * q + 1}, sudah butuh satu putaran lagi: ${q + 1}. Untuk n = ${step * q + step} tetap ${q + 1}. Hasil bagi n dengan ${step} dibulatkan ke atas.`,
            en: `For n = ${step * q}, i stops right before n, so there are ${q} turns. One more, n = ${step * q + 1}, already needs another turn: ${q + 1}. For n = ${step * q + step} it is still ${q + 1}. It is n divided by ${step}, rounded up.`,
          },
          task: {
            type: "output",
            code: `def turns(n):
    count = 0
    for i in range(0, n, ${step}):
        count += 1
    return count

print(turns(${step * q}))
print(turns(${step * q + 1}))
print(turns(${step * q + step}))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-time-complexity-2-thirds",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [150],
        (int) => [int(40, 200)],
        ([start]) => {
          const values: number[] = [];
          for (let x = start; x > 0; x = Math.floor(x / 3)) values.push(x);
          return {
            explanation: {
              id: `Setiap putaran membagi x dengan 3 memakai //: ${values.join(", ")}, lalu 0 yang menghentikan loop. Hanya ${values.length} putaran. Membagi dengan angka tetap, bukan hanya 2, tetap logaritmik.`,
              en: `Every turn divides x by 3 with //: ${values.join(", ")}, then 0, which stops the loop. Only ${values.length} turns. Dividing by any fixed number, not only 2, is still logarithmic.`,
            },
            task: {
              type: "output",
              code: `x = ${start}
while x > 0:
    print(x)
    x //= 3`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-time-complexity-2-shrinking",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [9],
        (int) => [int(6, 30)],
        ([a]) => ({
          explanation: {
            id: `Loop dalam berjalan i kali, dan i mengecil: ${a}, ${a - 1}, ${a - 2}. Jadi total bertambah makin sedikit: ${a}, ${2 * a - 1}, ${3 * a - 3}. Kesalahan umum adalah menambah ${a} di setiap putaran.`,
            en: `The inner loop runs i times, and i shrinks: ${a}, ${a - 1}, ${a - 2}. So total grows by less each time: ${a}, ${2 * a - 1}, ${3 * a - 3}. A common mistake is to add ${a} on every turn.`,
          },
          task: {
            type: "trace",
            code: `total = 0
rows = 0
for i in range(${a}, 0, -1):
    for j in range(i):
        total += 1
    rows += 1
print(rows, total)`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["i", "total"] },
              { line: 6, visit: 2, variables: ["i", "total"] },
              { line: 6, visit: 3, variables: ["i", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-time-complexity-2-halving-rows",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali.",
        en: "Count only the print() calls when work(n) is called once.",
      },
      code: `def work(n):
    i = n
    while i > 0:
        for j in range(i):
            print(i, j)
        i //= 2`,
      choices: [
        {
          prompt: { id: "Jumlah print untuk n = 16", en: "Number of prints for n = 16" },
          options: [
            { id: "31", en: "31" },
            { id: "80", en: "80" },
            { id: "136", en: "136" },
          ],
        },
        {
          prompt: { id: "Pertumbuhan saat n membesar", en: "Growth as n gets bigger" },
          options: [
            { id: "n log n", en: "n log n" },
            { id: "Linear", en: "Linear" },
            { id: "Kuadratik", en: "Quadratic" },
          ],
        },
      ],
      explanation: {
        id: "Baris-barisnya berisi 16, 8, 4, 2, 1 print, jumlahnya 31. Untuk n apa pun, n + n/2 + n/4 + ... selalu kurang dari 2n, jadi linear. Mengalikan n dengan banyaknya putaran luar salah, karena loop dalam ikut mengecil.",
        en: "The rows hold 16, 8, 4, 2, 1 prints, 31 in total. For any n, n + n/2 + n/4 + ... stays below 2n, so it is linear. Multiplying n by the number of outer turns is wrong, because the inner loop shrinks too.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "python-time-complexity-2-stair-lines",
      prompt: {
        id: "Sebuah program mencetak tangga kursi. Baris ke-i, untuk i dari 1 sampai n, punya i kursi dan mencetak satu baris per kursi. Setelah kursinya, setiap baris tangga mencetak satu baris pemisah. Tulis stair_lines(n) yang mengembalikan banyaknya baris sebagai int, untuk bilangan bulat n dari 0 sampai 1000. Untuk n = 0 hasilnya 0.",
        en: "A program prints a staircase of chairs. Row i, for i from 1 to n, has i chairs and prints one line per chair. After its chairs, every row of the staircase prints one separator line. Write stair_lines(n), which returns the number of lines as an int, for a whole number n from 0 to 1000. For n = 0 the result is 0.",
      },
      starter: `def stair_lines(n):
    pass`,
      solution: `def stair_lines(n):
    return n * (n + 1) // 2 + n`,
      explanation: {
        id: "Kursi memberi 1 + 2 + ... + n = n(n+1)/2 baris, bukan n x n, karena baris ke-i hanya punya i kursi. Baris pemisah berjalan sekali per baris tangga, jadi n lagi. Untuk n = 5 hasilnya 15 + 5 = 20. Pakai // agar hasilnya int, bukan float. Loop yang menjumlahkan baris demi baris juga benar.",
        en: "The chairs give 1 + 2 + ... + n = n(n+1)/2 lines, not n x n, because row i has only i chairs. The separator line runs once per row of the staircase, so n more. For n = 5 that is 15 + 5 = 20. Use // so the result is an int, not a float. A loop that adds row by row is also correct.",
      },
      task: {
        type: "code",
        tests: [
          { call: "stair_lines(5)", expected: "20" },
          { call: "stair_lines(1)", expected: "2" },
          { call: "stair_lines(0)", expected: "0", hidden: true },
          { call: "stair_lines(8)", expected: "44", hidden: true },
          { call: "stair_lines(1000)", expected: "501500", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-time-complexity-2-fix-powers",
      prompt: {
        id: "powers_up_to(n) harus mengembalikan banyaknya angka 1, 2, 4, 8, ... yang tidak lebih besar dari n. Untuk n = 0 hasilnya 0. Kode ini salah untuk sebagian n. Perbaiki.",
        en: "powers_up_to(n) must return how many of the numbers 1, 2, 4, 8, ... are not larger than n. For n = 0 the result is 0. This code is wrong for some n. Fix it.",
      },
      starter: `def powers_up_to(n):
    count = 0
    i = 1
    while i < n:
        count += 1
        i *= 2
    return count`,
      solution: `def powers_up_to(n):
    count = 0
    i = 1
    while i <= n:
        count += 1
        i *= 2
    return count`,
      explanation: {
        id: "Dengan i < n, angka yang tepat sama dengan n terlewat, misalnya 8 saat n = 8. Kondisinya harus i <= n. Untuk n ≥ 1 loop itu berjalan floor(log n) + 1 kali.",
        en: "With i < n, a number equal to n is missed, such as 8 when n = 8. The condition must be i <= n. For n ≥ 1 that loop runs floor(log n) + 1 times.",
      },
      task: {
        type: "code",
        tests: [
          { call: "powers_up_to(8)", expected: "4" },
          { call: "powers_up_to(12)", expected: "4" },
          { call: "powers_up_to(1)", expected: "1", hidden: true },
          { call: "powers_up_to(0)", expected: "0", hidden: true },
          { call: "powers_up_to(512)", expected: "10", hidden: true },
        ],
      },
    },
  ],
};

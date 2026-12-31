import type { Growth } from "@/grading";
import type { LevelContent, Localized, Question } from "../types";
import { type Int, varying } from "../vary";

const base = { version: 1, level: "time-complexity-1" };
const growthOptions = [
  { id: "Konstan", en: "Constant" },
  { id: "Linear", en: "Linear" },
  { id: "Kuadratik", en: "Quadratic" },
];
const varied = <T>(first: T, pick: (int: Int) => T, make: (values: T) => Question): Question => ({
  ...make(first),
  ...varying(first, pick, make),
});

function count(id: string, n: number, formula: string, growth: Growth, body: string, explanation: Localized): Question {
  return {
    ...base,
    id: `python-time-complexity-1-${id}`,
    prompt: {
      id: `Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumusnya, dan bagaimana pertumbuhannya?`,
      en: `Count only the print() calls when work(n) is called once. How many are there for n = ${n}, what is the formula, and how does it grow?`,
    },
    explanation,
    task: { type: "complexity", code: `def work(n):\n${body}`, call: "work(n)", n, formula, growth },
  };
}

export const timeComplexity1: LevelContent = {
  lesson: {
    level: "time-complexity-1",
    sections: [
      {
        title: { id: "Apa yang dihitung", en: "What we count" },
        body: {
          id: "Bayangkan kamu membagikan selebaran. Makin banyak tamu, makin banyak pekerjaanmu. Kita ingin tahu seberapa cepat pekerjaan bertambah saat input membesar.\n\nUkuran input biasanya disebut `n`. Di level ini kita memilih satu satuan hitung saja: pemanggilan `print`. Assignment, perbandingan, dan pergantian nilai `i` oleh `range` tidak dihitung.\n\nHitungan ini adalah alat bantu belajar, bukan waktu jalan yang sebenarnya.\n\nDi program ini, baris 2 mencetak sekali. Baris 4 mencetak sekali per putaran. Baris 5 bekerja, tetapi tidak dihitung. Untuk `n` = 3, jumlahnya 1 + 3 = 4. Rumusnya `n + 1`.",
          en: "Imagine you hand out flyers. More guests mean more work. We want to know how fast the work grows when the input gets bigger.\n\nThe input size is usually called `n`. At this level we pick just one unit to count: calls to `print`. Assignments, comparisons and `range` giving `i` its next value are not counted.\n\nThis count is a tool for learning, not the real running time.\n\nIn this program, line 2 prints once. Line 4 prints once per turn. Line 5 does work, but it is not counted. For `n` = 3, the count is 1 + 3 = 4. The formula is `n + 1`.",
        },
        code: `def greet(n):
    print("start")
    for i in range(n):
        print("hello")
        double = i * 2

greet(3)`,
      },
      {
        title: { id: "Hitung per baris, lalu jumlahkan", en: "Count each line, then add" },
        body: {
          id: "Ambil satu baris `print`, tanyakan berapa kali baris itu berjalan, tulis jawabannya, lalu pindah ke baris berikutnya. Baru di akhir jumlahkan.\n\nBaris 2 berjalan 1 kali. Baris 4, 5, dan 6 masing-masing berjalan `n` kali. Baris 7 berjalan 1 kali, begitu juga baris 8.\n\nTotalnya `1 + n + n + n + 1 + 1`, yaitu `3n + 3`. Angka 3 di belakang adalah konstanta: `print` di luar loop, yang jumlahnya tidak bergantung pada `n`.\n\nPeriksa rumusmu dengan mengisi `n` yang konkret. Untuk `n` = 4, rumusnya memberi 3 x 4 + 3 = 15. Hitung manual: 1 judul, 12 baris dari loop, 2 baris penutup. Hasilnya juga 15.",
          en: "Take one `print` line, ask how many times it runs, write the answer down, then move to the next line. Add them up only at the end.\n\nLine 2 runs once. Lines 4, 5 and 6 each run `n` times. Line 7 runs once, and so does line 8.\n\nThe total is `1 + n + n + n + 1 + 1`, which is `3n + 3`. The 3 at the end is a constant: calls to `print` outside the loop, whose number does not depend on `n`.\n\nCheck your formula by filling in a concrete `n`. For `n` = 4 the formula gives 3 x 4 + 3 = 15. Count by hand: 1 title, 12 lines from the loop, 2 closing lines. That is also 15.",
        },
        code: `def report(n):
    print("title")
    for i in range(n):
        print("name", i)
        print("price", i)
        print("stock", i)
    print("line")
    print("end")

report(4)`,
      },
      {
        title: { id: "Loop di dalam loop", en: "A loop inside a loop" },
        body: {
          id: "Untuk loop bersarang, tanyakan dua hal: berapa putaran loop luar, dan berapa putaran loop dalam setiap kali ia dimulai. Lalu kalikan.\n\nDi program ini loop luar berjalan `n` kali dan loop dalam juga `n` kali. Baris 4 berjalan `n x n` kali, yaitu `n²`. Untuk `n` = 3 hasilnya 9: tiga baris, masing-masing tiga sel.\n\nTetapi loop bersarang tidak selalu kuadratik. Kalau `range(n)` di baris 3 diganti menjadi `range(2)`, loop dalam selalu berjalan 2 kali. Jumlahnya menjadi `2n`, yaitu linear. Jadi lihat batas setiap loop, jangan hanya menghitung banyaknya loop. Dua loop yang berurutan juga dijumlahkan, bukan dikalikan.",
          en: "For nested loops, ask two things: how many turns the outer loop takes, and how many turns the inner loop takes each time it starts. Then multiply.\n\nIn this program the outer loop runs `n` times and the inner loop also runs `n` times. Line 4 runs `n x n` times, which is `n²`. For `n` = 3 that is 9: three rows with three cells each.\n\nBut nested loops are not always quadratic. If `range(n)` on line 3 becomes `range(2)`, the inner loop always runs 2 times. The count becomes `2n`, which is linear. So look at the limit of every loop, not just the number of loops. Loops in sequence are also added, not multiplied.",
        },
        code: `def grid(n):
    for row in range(n):
        for col in range(n):
            print(row, col)

grid(3)`,
      },
      {
        title: { id: "Jumlah tepat dan pola pertumbuhan", en: "Exact count and growth pattern" },
        body: {
          id: "Jumlah tepat menjawab berapa kali, misalnya `3n + 3`. Pola pertumbuhan menjawab bagaimana jumlah itu bertambah saat `n` membesar.\n\nKonstan: jumlahnya tetap, misalnya selalu 3, berapa pun `n`. Linear: jumlahnya naik sebanding dengan `n`, misalnya `n + 1` atau `3n + 3`. Kalau `n` menjadi dua kali lipat, jumlahnya kira-kira dua kali lipat. Kuadratik: ada suku `n²`, misalnya `n² + 5`. Kalau `n` menjadi dua kali lipat, jumlahnya kira-kira empat kali lipat untuk `n` besar.\n\nBandingkan `3n` dengan `n²`. Untuk `n` = 2, hasilnya 6 dan 4. Untuk `n` = 3, keduanya 9. Untuk `n` = 10, hasilnya 30 dan 100. Untuk `n` = 100, hasilnya 300 dan 10000. Pada input kecil `3n` bisa lebih besar, tetapi `n²` akhirnya jauh melampauinya.",
          en: "The exact count answers how many times, for example `3n + 3`. The growth pattern answers how that count increases as `n` gets bigger.\n\nConstant: the count stays the same, for example always 3, whatever `n` is. Linear: the count rises in proportion to `n`, for example `n + 1` or `3n + 3`. When `n` doubles, the count roughly doubles. Quadratic: there is an `n²` term, for example `n² + 5`. When `n` doubles, the count becomes roughly four times larger for large `n`.\n\nCompare `3n` with `n²`. For `n` = 2 they give 6 and 4. For `n` = 3 both give 9. For `n` = 10 they give 30 and 100. For `n` = 100 they give 300 and 10000. On small inputs `3n` can be larger, but `n²` eventually passes it by a wide margin.",
        },
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: "Kesalahan yang sering terjadi: menghitung satu putaran sebagai satu `print` padahal isinya beberapa, ikut mengalikan `print` yang berada di luar loop, menganggap setiap loop bersarang pasti `n²`, dan menganggap angka `n` yang ikut dicetak menambah jumlah panggilan.\n\nChecklist. Pertama, tandai semua baris `print`. Kedua, hitung berapa kali setiap baris berjalan. Ketiga, jumlahkan. Keempat, uji rumus dengan `n` kecil seperti 0, 1, atau 3. Kelima, tentukan polanya: konstan, linear, atau kuadratik.",
          en: "Common mistakes: counting one turn as one `print` when the body has several, multiplying a `print` that is outside the loop, assuming every nested loop is `n²`, and assuming that printing the value of `n` adds more calls.\n\nChecklist. First, mark every `print` line. Second, count how many times each line runs. Third, add them. Fourth, test the formula with a small `n` such as 0, 1 or 3. Fifth, name the pattern: constant, linear or quadratic.",
        },
      },
    ],
  },
  questions: [
    count(
      "two-logs",
      7,
      "2n+2",
      "linear",
      `    print("begin")
    for i in range(n):
        print("left", i)
        print("right", i)
    print("finish")`,
      {
        id: "Dua print di dalam loop berjalan n kali, jadi 2n. Print begin dan finish masing-masing sekali. Totalnya 2n + 2, yaitu 16 untuk n = 7, dan tumbuh linear.",
        en: "The two prints inside the loop run n times, so 2n. The begin and finish prints run once each. The total is 2n + 2, which is 16 for n = 7, and it grows linearly.",
      },
    ),
    count(
      "fixed-inner",
      6,
      "3n",
      "linear",
      `    for i in range(n):
        for j in range(3):
            print(i, j)`,
      {
        id: "Loop dalam selalu berjalan 3 kali, berapa pun n. Jadi jumlahnya 3 x n, yaitu 18 untuk n = 6. Dua loop bersarang tidak otomatis kuadratik.",
        en: "The inner loop always runs 3 times, whatever n is. So the count is 3 x n, which is 18 for n = 6. Two nested loops are not automatically quadratic.",
      },
    ),
    count(
      "row-and-cells",
      5,
      "n^2+n",
      "quadratic",
      `    for row in range(n):
        for col in range(n):
            print(row, col)
        print("end of row", row)`,
      {
        id: "Print di loop dalam berjalan n x n kali. Print akhir baris berada di loop luar saja, jadi berjalan n kali. Totalnya n² + n, yaitu 30 untuk n = 5, dan suku n² menentukan pertumbuhannya.",
        en: "The print in the inner loop runs n x n times. The end of row print belongs to the outer loop only, so it runs n times. The total is n² + n, which is 30 for n = 5, and the n² term decides how it grows.",
      },
    ),
    count(
      "constant",
      8,
      "4",
      "constant",
      `    for i in range(4):
        print(n)`,
      {
        id: "Batas loop adalah 4, bukan n. Nilai n hanya ikut dicetak, jadi jumlah pemanggilannya selalu 4.",
        en: "The loop limit is 4, not n. The value of n is only printed, so the number of calls is always 4.",
      },
    ),
    {
      ...base,
      id: "python-time-complexity-1-two-loops",
      prompt: {
        id: "count mencatat berapa kali print sudah dipanggil. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "count records how many times print has been called. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Kedua loop berjalan berurutan, bukan bersarang, jadi jumlahnya dijumlahkan: 3 dari loop pertama, 3 dari loop kedua, lalu 1. Secara umum 2n + 1. Kesalahan umum adalah mengalikan kedua loop.",
        en: "The two loops run one after the other, not nested, so their counts add up: 3 from the first loop, 3 from the second, then 1. In general that is 2n + 1. A common mistake is to multiply the two loops.",
      },
      task: {
        type: "trace",
        code: `n = 3
count = 0
for i in range(n):
    print("first", i)
    count += 1
for j in range(n):
    print("second", j)
    count += 1
print("done")
count += 1`,
        checkpoints: [
          { line: 5, visit: 3, variables: ["i", "count"] },
          { line: 8, visit: 2, variables: ["j", "count"] },
          { line: 10, visit: 1, variables: ["count"] },
        ],
      },
    },
    count(
      "grid-and-end",
      4,
      "n^2+1",
      "quadratic",
      `    for i in range(n):
        for j in range(n):
            print(i + j)
    print("done")`,
      {
        id: "Loop bersarang mencetak n x n kali. Print done berada di luar kedua loop, jadi hanya berjalan sekali. Totalnya n² + 1, yaitu 17 untuk n = 4.",
        en: "The nested loops print n x n times. The done print is outside both loops, so it runs only once. The total is n² + 1, which is 17 for n = 4.",
      },
    ),
    {
      ...count("helper-lines", 5, "3n+1", "linear", "", {
        id: "Setiap pemanggilan show mencetak 3 baris, dan show dipanggil n kali, jadi 3n. Ditambah print menu menjadi 3n + 1, yaitu 16 untuk n = 5. Kesalahan umum adalah menghitung satu pemanggilan show sebagai satu print.",
        en: "Every call of show prints 3 lines, and show is called n times, so 3n. With the menu print it is 3n + 1, which is 16 for n = 5. A common mistake is to count one call of show as one print.",
      }),
      task: {
        type: "complexity",
        code: `def show(dish):
    print("dish", dish)
    print("price", dish * 2)
    print("----")

def work(n):
    print("menu")
    for i in range(n):
        show(i)`,
        call: "work(n)",
        n: 5,
        formula: "3n+1",
        growth: "linear",
      },
    },
    count(
      "first-turn",
      8,
      "n+1",
      "linear",
      `    for i in range(n):
        if i == 0:
            print("start of list")
        print(i)`,
      {
        id: "Print i berjalan n kali. Print start of list ada di dalam loop, tetapi kondisinya hanya benar saat i = 0, jadi hanya sekali. Totalnya n + 1, yaitu 9 untuk n = 8, bukan 2n.",
        en: "The i print runs n times. The start of list print is inside the loop, but its condition is true only when i = 0, so it runs once. The total is n + 1, which is 9 for n = 8, not 2n.",
      },
    ),
    varied(
      [2, 4],
      (int) => [int(2, 6), int(1, 5)],
      ([each, tail]) =>
        count(
          "inclusive",
          6,
          `${each}(n+1)+${tail}`,
          "linear",
          `    for i in range(n + 1):
        for j in range(${each}):
            print(i, j)
    for k in range(${tail}):
        print("end", k)`,
          {
            id: `range(n + 1) memberi 0 sampai n, jadi loop luar berjalan n + 1 kali, bukan n. Tiap putaran mencetak ${each} baris. Banyaknya baris dari loop terakhir selalu ${tail}. Untuk n = 6 hasilnya ${each} x 7 + ${tail} = ${each * 7 + tail}.`,
            en: `range(n + 1) gives 0 to n, so the outer loop runs n + 1 times, not n. Each turn prints ${each} lines. The number of lines from the last loop is always ${tail}. For n = 6 that is ${each} x 7 + ${tail} = ${each * 7 + tail}.`,
          },
        ),
    ),
    {
      ...base,
      id: "python-time-complexity-1-double-input",
      prompt: {
        id: "linear(n) dan square(n) memberi banyaknya pemanggilan print() dari dua program untuk input n. Tulis semua output program ini.",
        en: "linear(n) and square(n) give the number of print() calls of two programs for the input n. Write everything this program prints.",
      },
      ...varying(
        [12, 4],
        (int) => [int(10, 40), int(1, 9)],
        ([n, extra]) => ({
          explanation: {
            id: `Saat input menjadi dua kali lipat, dari ${n} ke ${2 * n}, hitungan linear naik dari ${5 * n + extra} ke ${10 * n + extra}, kira-kira dua kali. Hitungan kuadratik naik dari ${n * n} ke ${4 * n * n}, yaitu empat kali.`,
            en: `When the input doubles, from ${n} to ${2 * n}, the linear count goes from ${5 * n + extra} to ${10 * n + extra}, about twice as much. The quadratic count goes from ${n * n} to ${4 * n * n}, which is four times as much.`,
          },
          task: {
            type: "output",
            code: `def linear(n):
    return 5 * n + ${extra}

def square(n):
    return n * n

print(linear(${n}), linear(${2 * n}))
print(square(${n}), square(${2 * n}))`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-time-complexity-1-empty-input",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [3, 4],
        (int) => [int(2, 4), int(3, 15)],
        ([n, step]) => ({
          explanation: {
            id: `range(1, 1) kosong, jadi work(0) tidak masuk ke loop. Print hello dan bye di luar loop tetap berjalan, sehingga n = 0 masih mencetak 2 baris. work(${n}) mencetak ${n + 2} baris.`,
            en: `range(1, 1) is empty, so work(0) never enters the loop. The hello and bye prints outside the loop still run, so n = 0 still prints 2 lines. work(${n}) prints ${n + 2} lines.`,
          },
          task: {
            type: "output",
            code: `def work(n):
    print("hello", n)
    for i in range(1, n + 1):
        print(i * ${step})
    print("bye")

work(0)
work(${n})`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-time-complexity-1-row-counter",
      prompt: {
        id: "count mencatat banyaknya baris yang akan dicetak sebuah grid. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "count records how many lines a grid would print. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [5, 3],
        (int) => [int(3, 10), int(1, 4)],
        ([n, start]) => ({
          explanation: {
            id: `count mulai dari ${start}. Setiap baris grid menambah ${n} dari loop dalam dan 1 dari baris 6 program, jadi ${n + 1} per putaran luar. Kesalahan umum adalah lupa bahwa baris setelah loop dalam ikut berjalan di setiap putaran luar.`,
            en: `count starts at ${start}. Every row of the grid adds ${n} from the inner loop and 1 from line 6 of the program, so ${n + 1} per outer turn. A common mistake is to forget that the line after the inner loop also runs on every outer turn.`,
          },
          task: {
            type: "trace",
            code: `n = ${n}
count = ${start}
for row in range(n):
    for col in range(n):
        count += 1
    count += 1
print(count)`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["row", "count"] },
              { line: 6, visit: 2, variables: ["row", "count"] },
              { line: 6, visit: 3, variables: ["row", "count"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-time-complexity-1-hidden-growth",
      prompt: {
        id: "Hitung hanya pemanggilan print(). Bagaimana jumlahnya tumbuh saat n membesar?",
        en: "Count only the print() calls. How does the number grow as n gets bigger?",
      },
      code: `def fixed(n):
    for i in range(500):
        print(i)

def line(n):
    for j in range(n):
        print(j)

def repeat(n):
    for i in range(n):
        line(n)`,
      choices: [
        { prompt: { id: "fixed(n)", en: "fixed(n)" }, options: [growthOptions[2], growthOptions[1], growthOptions[0]] },
        { prompt: { id: "repeat(n)", en: "repeat(n)" }, options: [growthOptions[2], growthOptions[1], growthOptions[0]] },
      ],
      explanation: {
        id: "Banyaknya baris dari fixed selalu 500, berapa pun n, jadi konstan walaupun angkanya besar. repeat hanya punya satu loop, tetapi setiap putarannya memanggil line yang punya loop range(n). Jadi n x n, kuadratik.",
        en: "The number of lines from fixed is always 500, whatever n is, so it is constant even though the number is large. repeat has only one loop, but every turn calls line, which has a range(n) loop. So n x n, quadratic.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "python-time-complexity-1-total-lines",
      prompt: {
        id: "Sebuah program mencetak dua baris judul. Lalu untuk setiap meja ia mencetak satu nomor meja dan satu baris per kursi. Di akhir ia mencetak satu baris penutup. Tulis total_lines(tables, chairs) yang mengembalikan banyaknya baris. tables dan chairs boleh 0.",
        en: "A program prints two title lines. Then for every table it prints one table number and one line per chair. At the end it prints one closing line. Write total_lines(tables, chairs), which returns the number of lines. tables and chairs may be 0.",
      },
      starter: `def total_lines(tables, chairs):
    pass`,
      solution: `def total_lines(tables, chairs):
    return tables * (chairs + 1) + 3`,
      explanation: {
        id: "Judul dan penutup berjalan sekali, jadi 3. Setiap meja memberi 1 + chairs baris. Totalnya tables * (chairs + 1) + 3. Kalau chairs = 0, nomor meja tetap dicetak.",
        en: "The title and closing lines run once, so 3. Every table gives 1 + chairs lines. The total is tables * (chairs + 1) + 3. When chairs = 0, the table numbers are still printed.",
      },
      task: {
        type: "code",
        tests: [
          { call: "total_lines(3, 4)", expected: "18" },
          { call: "total_lines(1, 1)", expected: "5" },
          { call: "total_lines(0, 5)", expected: "3", hidden: true },
          { call: "total_lines(4, 0)", expected: "7", hidden: true },
          { call: "total_lines(10, 10)", expected: "113", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-time-complexity-1-fix-sequence",
      prompt: {
        id: "Sebuah program punya loop pertama yang mencetak 2 baris per putaran, sebanyak n putaran. Setelah loop itu selesai, loop kedua mencetak 1 baris per putaran, juga n putaran. Terakhir ada 2 baris. count_lines(n) harus mengembalikan banyaknya baris, tetapi kode ini salah. Perbaiki. n boleh 0.",
        en: "A program has a first loop that prints 2 lines per turn, for n turns. After that loop has finished, a second loop prints 1 line per turn, also for n turns. Last there are 2 lines. count_lines(n) must return the number of lines, but this code is wrong. Fix it. n may be 0.",
      },
      starter: `def count_lines(n):
    count = 0
    for i in range(n):
        count += 2
        for j in range(n):
            count += 1
    return count + 2`,
      solution: `def count_lines(n):
    count = 0
    for i in range(n):
        count += 2
    for j in range(n):
        count += 1
    return count + 2`,
      explanation: {
        id: "Indentasi membuat loop kedua berada di dalam loop pertama, sehingga ia berjalan lagi di setiap putaran. Loop yang berurutan dijumlahkan: 2n + n + 2 = 3n + 2.",
        en: "The indentation puts the second loop inside the first one, so it runs again on every turn. Loops in sequence are added: 2n + n + 2 = 3n + 2.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_lines(3)", expected: "11" },
          { call: "count_lines(5)", expected: "17" },
          { call: "count_lines(0)", expected: "2", hidden: true },
          { call: "count_lines(1)", expected: "5", hidden: true },
          { call: "count_lines(10)", expected: "32", hidden: true },
        ],
      },
    },
  ],
};

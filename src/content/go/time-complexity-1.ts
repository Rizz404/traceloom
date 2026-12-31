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
    id: `go-time-complexity-1-${id}`,
    prompt: {
      id: `Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumusnya, dan bagaimana pertumbuhannya?`,
      en: `Count only the fmt.Println() calls when work(n) is called once. How many are there for n = ${n}, what is the formula, and how does it grow?`,
    },
    explanation,
    task: { type: "complexity", code: `func work(n int) {\n${body}\n}`, call: "work(n)", n, formula, growth },
  };
}

export const timeComplexity1: LevelContent = {
  lesson: {
    level: "time-complexity-1",
    sections: [
      {
        title: { id: "Apa yang dihitung", en: "What we count" },
        body: {
          id: "Bayangkan kamu membagikan selebaran. Makin banyak tamu, makin banyak pekerjaanmu. Kita ingin tahu seberapa cepat pekerjaan bertambah saat input membesar.\n\nUkuran input biasanya disebut `n`. Di level ini kita memilih satu satuan hitung saja: pemanggilan `fmt.Println`. Assignment, perbandingan, dan `i++` tidak dihitung.\n\nHitungan ini adalah alat bantu belajar, bukan waktu jalan yang sebenarnya.\n\nDi program ini, baris 8 mencetak sekali. Baris 10 mencetak sekali per putaran. Baris 11 bekerja, tetapi tidak dihitung. Untuk `n` = 3, jumlahnya 1 + 3 = 4. Rumusnya `n + 1`.",
          en: "Imagine you hand out flyers. More guests mean more work. We want to know how fast the work grows when the input gets bigger.\n\nThe input size is usually called `n`. At this level we pick just one unit to count: calls to `fmt.Println`. Assignments, comparisons and `i++` are not counted.\n\nThis count is a tool for learning, not the real running time.\n\nIn this program, line 8 prints once. Line 10 prints once per turn. Line 11 does work, but it is not counted. For `n` = 3, the count is 1 + 3 = 4. The formula is `n + 1`.",
        },
        code: `package main

import "fmt"

var total = 0

func greet(n int) {
	fmt.Println("start")
	for i := 0; i < n; i++ {
		fmt.Println("hello")
		total += i
	}
}

func main() {
	greet(3)
}`,
      },
      {
        title: { id: "Hitung per baris, lalu jumlahkan", en: "Count each line, then add" },
        body: {
          id: "Ambil satu baris `fmt.Println`, tanyakan berapa kali baris itu berjalan, tulis jawabannya, lalu pindah ke baris berikutnya. Baru di akhir jumlahkan.\n\nBaris 6 berjalan 1 kali. Baris 8, 9, dan 10 masing-masing berjalan `n` kali. Baris 12 berjalan 1 kali, begitu juga baris 13.\n\nTotalnya `1 + n + n + n + 1 + 1`, yaitu `3n + 3`. Angka 3 di belakang adalah konstanta: `fmt.Println` di luar loop, yang jumlahnya tidak bergantung pada `n`.\n\nPeriksa rumusmu dengan mengisi `n` yang konkret. Untuk `n` = 4, rumusnya memberi 3 x 4 + 3 = 15. Hitung manual: 1 judul, 12 baris dari loop, 2 baris penutup. Hasilnya juga 15.",
          en: "Take one `fmt.Println` line, ask how many times it runs, write the answer down, then move to the next line. Add them up only at the end.\n\nLine 6 runs once. Lines 8, 9 and 10 each run `n` times. Line 12 runs once, and so does line 13.\n\nThe total is `1 + n + n + n + 1 + 1`, which is `3n + 3`. The 3 at the end is a constant: calls to `fmt.Println` outside the loop, whose number does not depend on `n`.\n\nCheck your formula by filling in a concrete `n`. For `n` = 4 the formula gives 3 x 4 + 3 = 15. Count by hand: 1 title, 12 lines from the loop, 2 closing lines. That is also 15.",
        },
        code: `package main

import "fmt"

func report(n int) {
	fmt.Println("title")
	for i := 0; i < n; i++ {
		fmt.Println("name", i)
		fmt.Println("price", i)
		fmt.Println("stock", i)
	}
	fmt.Println("line")
	fmt.Println("end")
}

func main() {
	report(4)
}`,
      },
      {
        title: { id: "Loop di dalam loop", en: "A loop inside a loop" },
        body: {
          id: "Untuk loop bersarang, tanyakan dua hal: berapa putaran loop luar, dan berapa putaran loop dalam setiap kali ia dimulai. Lalu kalikan.\n\nDi program ini loop luar berjalan `n` kali dan loop dalam juga `n` kali. Baris 8 berjalan `n × n` kali, yaitu `n²`. Untuk `n` = 3 hasilnya 9: tiga baris, masing-masing tiga sel.\n\nTetapi loop bersarang tidak selalu kuadratik. Kalau kondisi di baris 7 diganti menjadi `col < 2`, loop dalam selalu berjalan 2 kali. Jumlahnya menjadi `2n`, yaitu linear. Jadi lihat batas setiap loop, jangan hanya menghitung banyaknya loop. Dua loop yang berurutan juga dijumlahkan, bukan dikalikan.",
          en: "For nested loops, ask two things: how many turns the outer loop takes, and how many turns the inner loop takes each time it starts. Then multiply.\n\nIn this program the outer loop runs `n` times and the inner loop also runs `n` times. Line 8 runs `n × n` times, which is `n²`. For `n` = 3 that is 9: three rows with three cells each.\n\nBut nested loops are not always quadratic. If the condition on line 7 becomes `col < 2`, the inner loop always runs 2 times. The count becomes `2n`, which is linear. So look at the limit of every loop, not just the number of loops. Loops in sequence are also added, not multiplied.",
        },
        code: `package main

import "fmt"

func grid(n int) {
	for row := 0; row < n; row++ {
		for col := 0; col < n; col++ {
			fmt.Println(row, col)
		}
	}
}

func main() {
	grid(3)
}`,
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
          id: "Kesalahan yang sering terjadi: menghitung satu putaran sebagai satu `fmt.Println` padahal isinya beberapa, ikut mengalikan `fmt.Println` yang berada di luar loop, menganggap setiap loop bersarang pasti `n²`, dan menganggap angka `n` yang ikut dicetak menambah jumlah panggilan.\n\nChecklist. Pertama, tandai semua baris `fmt.Println`. Kedua, hitung berapa kali setiap baris berjalan. Ketiga, jumlahkan. Keempat, uji rumus dengan `n` kecil seperti 0, 1, atau 3. Kelima, tentukan polanya: konstan, linear, atau kuadratik.",
          en: "Common mistakes: counting one turn as one `fmt.Println` when the body has several, multiplying an `fmt.Println` that is outside the loop, assuming every nested loop is `n²`, and assuming that printing the value of `n` adds more calls.\n\nChecklist. First, mark every `fmt.Println` line. Second, count how many times each line runs. Third, add them. Fourth, test the formula with a small `n` such as 0, 1 or 3. Fifth, name the pattern: constant, linear or quadratic.",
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
      `	fmt.Println("begin")
	for i := 0; i < n; i++ {
		fmt.Println("left", i)
		fmt.Println("right", i)
	}
	fmt.Println("finish")`,
      {
        id: "Dua fmt.Println di dalam loop berjalan n kali, jadi 2n. Baris begin dan finish masing-masing sekali. Totalnya 2n + 2, yaitu 16 untuk n = 7, dan tumbuh linear.",
        en: "The two fmt.Println calls inside the loop run n times, so 2n. The begin and finish lines run once each. The total is 2n + 2, which is 16 for n = 7, and it grows linearly.",
      },
    ),
    count(
      "fixed-inner",
      6,
      "3n",
      "linear",
      `	for i := 0; i < n; i++ {
		for j := 0; j < 3; j++ {
			fmt.Println(i, j)
		}
	}`,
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
      `	for row := 0; row < n; row++ {
		for col := 0; col < n; col++ {
			fmt.Println(row, col)
		}
		fmt.Println("end of row", row)
	}`,
      {
        id: "fmt.Println di loop dalam berjalan n x n kali. Baris akhir row berada di loop luar saja, jadi berjalan n kali. Totalnya n² + n, yaitu 30 untuk n = 5, dan suku n² menentukan pertumbuhannya.",
        en: "The fmt.Println in the inner loop runs n x n times. The end of row line belongs to the outer loop only, so it runs n times. The total is n² + n, which is 30 for n = 5, and the n² term decides how it grows.",
      },
    ),
    count(
      "constant",
      8,
      "4",
      "constant",
      `	for i := 0; i < 4; i++ {
		fmt.Println(n)
	}`,
      {
        id: "Batas loop adalah 4, bukan n. Nilai n hanya ikut dicetak, jadi jumlah pemanggilannya selalu 4.",
        en: "The loop limit is 4, not n. The value of n is only printed, so the number of calls is always 4.",
      },
    ),
    {
      ...base,
      id: "go-time-complexity-1-two-loops",
      prompt: {
        id: "count mencatat berapa kali fmt.Println sudah dipanggil. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "count records how many times fmt.Println has been called. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Kedua loop berjalan berurutan, bukan bersarang, jadi jumlahnya dijumlahkan: 3 dari loop pertama, 3 dari loop kedua, lalu 1. Secara umum 2n + 1. Kesalahan umum adalah mengalikan kedua loop.",
        en: "The two loops run one after the other, not nested, so their counts add up: 3 from the first loop, 3 from the second, then 1. In general that is 2n + 1. A common mistake is to multiply the two loops.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

var count = 0

func main() {
	n := 3
	for i := 0; i < n; i++ {
		fmt.Println("first", i)
		count++
	}
	for j := 0; j < n; j++ {
		fmt.Println("second", j)
		count++
	}
	fmt.Println("done")
	count++
}`,
        checkpoints: [
          { line: 11, visit: 3, variables: ["i", "count"] },
          { line: 15, visit: 2, variables: ["j", "count"] },
          { line: 18, visit: 1, variables: ["count"] },
        ],
      },
    },
    count(
      "grid-and-end",
      4,
      "n^2+1",
      "quadratic",
      `	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			fmt.Println(i + j)
		}
	}
	fmt.Println("done")`,
      {
        id: "Loop bersarang mencetak n x n kali. Baris done berada di luar kedua loop, jadi hanya berjalan sekali. Totalnya n² + 1, yaitu 17 untuk n = 4.",
        en: "The nested loops print n x n times. The done line is outside both loops, so it runs only once. The total is n² + 1, which is 17 for n = 4.",
      },
    ),
    {
      ...count("helper-lines", 7, "3n+1", "linear", "", {
        id: "Setiap pemanggilan show mencetak 3 baris, dan show dipanggil n kali, jadi 3n. Ditambah baris books menjadi 3n + 1, yaitu 22 untuk n = 7. Kesalahan umum adalah menghitung satu pemanggilan show sebagai satu baris.",
        en: "Every call of show prints 3 lines, and show is called n times, so 3n. With the books line it is 3n + 1, which is 22 for n = 7. A common mistake is to count one call of show as one line.",
      }),
      task: {
        type: "complexity",
        code: `func show(book int) {
	fmt.Println("book", book)
	fmt.Println("page", book*10)
	fmt.Println("----")
}

func work(n int) {
	fmt.Println("books")
	for i := 0; i < n; i++ {
		show(i)
	}
}`,
        call: "work(n)",
        n: 7,
        formula: "3n+1",
        growth: "linear",
      },
    },
    count(
      "first-turn",
      6,
      "n+1",
      "linear",
      `	for i := 0; i < n; i++ {
		if i == 0 {
			fmt.Println("top")
		}
		fmt.Println(i)
	}`,
      {
        id: "Baris yang mencetak i berjalan n kali. Baris top ada di dalam loop, tetapi kondisinya hanya benar saat i = 0, jadi hanya sekali. Totalnya n + 1, yaitu 7 untuk n = 6, bukan 2n.",
        en: "The line that prints i runs n times. The top line is inside the loop, but its condition is true only when i = 0, so it runs once. The total is n + 1, which is 7 for n = 6, not 2n.",
      },
    ),
    varied(
      [3, 1],
      (int) => [int(2, 6), int(1, 5)],
      ([each, tail]) =>
        count(
          "inclusive",
          7,
          `${each}(n+1)+${tail}`,
          "linear",
          `	for i := 0; i <= n; i++ {
		for j := 0; j < ${each}; j++ {
			fmt.Println(i, j)
		}
	}
	for k := 0; k < ${tail}; k++ {
		fmt.Println("end", k)
	}`,
          {
            id: `Karena kondisinya i <= n dan i mulai dari 0, loop luar berjalan n + 1 kali, bukan n. Tiap putaran mencetak ${each} baris. Banyaknya baris dari loop terakhir selalu ${tail}. Untuk n = 7 hasilnya ${each} x 8 + ${tail} = ${each * 8 + tail}.`,
            en: `Because the condition is i <= n and i starts at 0, the outer loop runs n + 1 times, not n. Each turn prints ${each} lines. The number of lines from the last loop is always ${tail}. For n = 7 that is ${each} x 8 + ${tail} = ${each * 8 + tail}.`,
          },
        ),
    ),
    {
      ...base,
      id: "go-time-complexity-1-double-input",
      prompt: {
        id: "linear(n) dan square(n) memberi banyaknya pemanggilan fmt.Println() dari dua program untuk input n. Tulis semua output program ini.",
        en: "linear(n) and square(n) give the number of fmt.Println() calls of two programs for the input n. Write everything this program prints.",
      },
      ...varying(
        [11, 6],
        (int) => [int(10, 40), int(1, 9)],
        ([n, extraLines]) => ({
          explanation: {
            id: `Saat input menjadi dua kali lipat, dari ${n} ke ${2 * n}, hitungan linear naik dari ${2 * n + extraLines} ke ${4 * n + extraLines}, sedikit kurang dari dua kali. Hitungan kuadratik naik dari ${n * n} ke ${4 * n * n}, yaitu tepat empat kali.`,
            en: `When the input doubles, from ${n} to ${2 * n}, the linear count goes from ${2 * n + extraLines} to ${4 * n + extraLines}, a little less than twice as much. The quadratic count goes from ${n * n} to ${4 * n * n}, which is exactly four times as much.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func linear(n int) int {
	return 2*n + ${extraLines}
}

func square(n int) int {
	return n * n
}

func main() {
	fmt.Println(linear(${n}), linear(${2 * n}))
	fmt.Println(square(${n}), square(${2 * n}))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-time-complexity-1-empty-input",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [2, 7],
        (int) => [int(2, 4), int(3, 15)],
        ([n, step]) => ({
          explanation: {
            id: `Di work(0) kondisi 1 <= 0 langsung salah, jadi loop tidak berjalan. Baris begin dan stop di luar loop tetap berjalan, sehingga n = 0 masih mencetak 2 baris. work(${n}) mencetak ${n + 2} baris.`,
            en: `In work(0) the condition 1 <= 0 is false at once, so the loop does not run. The begin and stop lines outside the loop still run, so n = 0 still prints 2 lines. work(${n}) prints ${n + 2} lines.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func work(n int) {
	fmt.Println("begin", n)
	for i := 1; i <= n; i++ {
		fmt.Println(i * ${step})
	}
	fmt.Println("stop")
}

func main() {
	work(0)
	work(${n})
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-time-complexity-1-row-counter",
      prompt: {
        id: "count mencatat banyaknya baris yang akan dicetak sebuah grid. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "count records how many lines a grid would print. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [6, 2],
        (int) => [int(3, 10), int(1, 4)],
        ([n, start]) => ({
          explanation: {
            id: `count mulai dari ${start}. Setiap baris grid menambah ${n} dari loop dalam dan 1 dari baris 12 program, jadi ${n + 1} per putaran luar. Kesalahan umum adalah lupa bahwa baris setelah loop dalam ikut berjalan di setiap putaran luar.`,
            en: `count starts at ${start}. Every row of the grid adds ${n} from the inner loop and 1 from line 12 of the program, so ${n + 1} per outer turn. A common mistake is to forget that the line after the inner loop also runs on every outer turn.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	n := ${n}
	count := ${start}
	for row := 0; row < n; row++ {
		for col := 0; col < n; col++ {
			count++
		}
		count++
	}
	fmt.Println(count)
}`,
            checkpoints: [
              { line: 12, visit: 1, variables: ["row", "count"] },
              { line: 12, visit: 2, variables: ["row", "count"] },
              { line: 12, visit: 3, variables: ["row", "count"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-time-complexity-1-hidden-growth",
      prompt: {
        id: "Hitung hanya pemanggilan fmt.Println(). Bagaimana jumlahnya tumbuh saat n membesar?",
        en: "Count only the fmt.Println() calls. How does the number grow as n gets bigger?",
      },
      code: `package main

import "fmt"

func fixed(n int) {
	for i := 0; i < 800; i++ {
		fmt.Println(i)
	}
}

func line(n int) {
	for j := 0; j < n; j++ {
		fmt.Println(j)
	}
}

func repeat(n int) {
	for i := 0; i < n; i++ {
		line(n)
	}
}

func main() {}`,
      choices: [
        { prompt: { id: "fixed(n)", en: "fixed(n)" }, options: [growthOptions[1], growthOptions[2], growthOptions[0]] },
        { prompt: { id: "repeat(n)", en: "repeat(n)" }, options: [growthOptions[2], growthOptions[0], growthOptions[1]] },
      ],
      explanation: {
        id: "Banyaknya baris dari fixed selalu 800, berapa pun n, jadi konstan walaupun angkanya besar. repeat hanya punya satu loop, tetapi setiap putarannya memanggil line yang punya loop sampai n. Jadi n x n, kuadratik.",
        en: "The number of lines from fixed is always 800, whatever n is, so it is constant even though the number is large. repeat has only one loop, but every turn calls line, which has a loop up to n. So n x n, quadratic.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "go-time-complexity-1-total-lines",
      prompt: {
        id: "Sebuah program mencetak satu judul. Lalu untuk setiap tim ia mencetak satu nama tim, satu baris per anggota, dan satu garis pemisah. Di akhir ia mencetak dua baris penutup. Tulis totalLines(teams, members) yang mengembalikan banyaknya baris. teams dan members antara 0 dan 1000.",
        en: "A program prints one title. Then for every team it prints one team name, one line per member, and one separator line. At the end it prints two closing lines. Write totalLines(teams, members), which returns the number of lines. teams and members are between 0 and 1000.",
      },
      starter: `func totalLines(teams int, members int) int {
	return 0
}`,
      solution: `func totalLines(teams int, members int) int {
	return teams*(members+2) + 3
}`,
      explanation: {
        id: "Judul dan penutup berjalan sekali, jadi 1 + 2 = 3. Setiap tim memberi 2 + members baris. Totalnya teams * (members + 2) + 3. Kalau members = 0, nama tim dan garisnya tetap dicetak.",
        en: "The title and closing lines run once, so 1 + 2 = 3. Every team gives 2 + members lines. The total is teams * (members + 2) + 3. When members = 0, the team name and the separator are still printed.",
      },
      task: {
        type: "code",
        tests: [
          { call: "totalLines(3, 4)", expected: "21" },
          { call: "totalLines(1, 1)", expected: "6" },
          { call: "totalLines(0, 5)", expected: "3", hidden: true },
          { call: "totalLines(4, 0)", expected: "11", hidden: true },
          { call: "totalLines(10, 10)", expected: "123", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-time-complexity-1-fix-sequence",
      prompt: {
        id: "Sebuah program punya loop pertama yang mencetak 2 baris per putaran, sebanyak n putaran. Setelah loop itu selesai, loop kedua mencetak 3 baris per putaran, juga n putaran. Terakhir ada 1 baris. countLines(n) harus mengembalikan banyaknya baris, tetapi kode ini salah. Perbaiki. n antara 0 dan 1000.",
        en: "A program has a first loop that prints 2 lines per turn, for n turns. After that loop has finished, a second loop prints 3 lines per turn, also for n turns. Last there is 1 line. countLines(n) must return the number of lines, but this code is wrong. Fix it. n is between 0 and 1000.",
      },
      starter: `func countLines(n int) int {
	count := 0
	for i := 0; i < n; i++ {
		count += 2
		for j := 0; j < n; j++ {
			count += 3
		}
	}
	return count + 1
}`,
      solution: `func countLines(n int) int {
	count := 0
	for i := 0; i < n; i++ {
		count += 2
	}
	for j := 0; j < n; j++ {
		count += 3
	}
	return count + 1
}`,
      explanation: {
        id: "Kurung kurawal loop pertama ditutup terlalu lambat, sehingga loop kedua berjalan lagi di setiap putaran. Loop yang berurutan dijumlahkan: 2n + 3n + 1 = 5n + 1.",
        en: "The brace of the first loop closes too late, so the second loop runs again on every turn. Loops in sequence are added: 2n + 3n + 1 = 5n + 1.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countLines(3)", expected: "16" },
          { call: "countLines(5)", expected: "26" },
          { call: "countLines(0)", expected: "1", hidden: true },
          { call: "countLines(1)", expected: "6", hidden: true },
          { call: "countLines(10)", expected: "51", hidden: true },
        ],
      },
    },
  ],
};

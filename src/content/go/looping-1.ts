import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "looping-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const looping1: LevelContent = {
  lesson: {
    level: "looping-1",
    sections: [
      {
        title: { id: "Apa itu loop", en: "What a loop is" },
        body: {
          id: "Bayangkan kamu naik tangga sambil menghitung anak tangga. Kamu mulai dari bawah, melangkah, lalu memeriksa apakah sudah sampai. Kamu mengulang langkah yang sama sampai tiba di atas.\n\nLoop bekerja seperti itu. Kamu menulis satu blok kode, lalu program menjalankannya berkali-kali. Tanpa loop, kamu harus menyalin baris yang sama terus-menerus.\n\nSetiap putaran disebut satu iterasi. Go hanya punya satu kata kunci untuk loop, yaitu `for`, dengan beberapa bentuk. Program di bawah mencetak `Step 1`, `Step 2`, `Step 3`, lalu `Arrived`.",
          en: "Imagine you climb stairs and count the steps. You start at the bottom, take a step, and check whether you have arrived. You repeat the same move until you reach the top.\n\nA loop works like that. You write one block of code, and the program runs it many times. Without a loop, you would copy the same line again and again.\n\nEach turn is called an iteration. Go has only one keyword for loops, `for`, with several forms. The program below prints `Step 1`, `Step 2`, `Step 3` and then `Arrived`.",
        },
        code: `package main

import "fmt"

func main() {
	for step := 1; step <= 3; step++ {
		fmt.Println("Step", step)
	}
	fmt.Println("Arrived")
}`,
      },
      {
        title: { id: "Empat bagian dan urutannya", en: "Four parts and their order" },
        body: {
          id: "Kepala `for` yang lengkap punya tiga bagian yang dipisah titik koma: inisialisasi, kondisi, dan update. Tidak ada tanda kurung di sekelilingnya. Bagian keempat adalah isi loop di dalam kurung kurawal, yang selalu wajib ditulis.\n\nUrutannya begini. Inisialisasi berjalan sekali. Kondisi diperiksa. Jika benar, isi berjalan, lalu update. Setelah itu kondisi diperiksa lagi. Jika salah, loop selesai dan program lanjut ke baris sesudahnya.\n\nPerhatikan bahwa update berjalan setelah isi, bukan sebelumnya. Karena itu putaran pertama memakai nilai awal. Kondisi juga diperiksa sebelum putaran pertama, jadi loop bisa berjalan nol kali.",
          en: "The full head of a `for` loop has three parts split by semicolons: initialization, condition and update. There are no parentheses around them. The fourth part is the body inside the braces, and the braces are always required.\n\nThe order is this. The initialization runs once. The condition is checked. If it is true, the body runs, then the update. After that the condition is checked again. If it is false, the loop ends and the program moves on.\n\nNote that the update runs after the body, not before it. So the first turn uses the starting value. The condition is also checked before the first turn, so a loop can run zero times.",
        },
      },
      {
        title: { id: "Trace satu program", en: "Tracing one program" },
        body: {
          id: "`total` di baris 6 disebut accumulator: variabel yang mengumpulkan hasil dari putaran ke putaran. Ia dibuat sebelum loop supaya tidak diulang dari 0.\n\nBaris 7 membuat `i` bernilai 2. Karena 2 < 14 benar, baris 8 menambah 2, lalu `i` menjadi 6. Putaran berikutnya `total` menjadi 8. Saat `i` bernilai 10, `total` menjadi 18.\n\nUpdate lalu membuat `i` menjadi 14. Kondisi 14 < 14 salah, jadi loop selesai. Baris 10 berada di luar loop, sehingga mencetak `18` hanya sekali.",
          en: "`total` on line 6 is called an accumulator: a variable that collects a result from turn to turn. It is created before the loop, so it does not restart at 0.\n\nLine 7 sets `i` to 2. Because 2 < 14 is true, line 8 adds 2, and then `i` becomes 6. On the next turn `total` becomes 8. When `i` is 10, `total` becomes 18.\n\nThe update then makes `i` 14. The condition 14 < 14 is false, so the loop ends. Line 10 is outside the loop, so it prints `18` only once.",
        },
        code: `package main

import "fmt"

func main() {
	total := 0
	for i := 2; i < 14; i += 4 {
		total += i
	}
	fmt.Println(total)
}`,
      },
      {
        title: { id: "Di mana variabel loop hidup", en: "Where the loop variable lives" },
        body: {
          id: "`i := 0` di kepala loop membuat variabel baru yang hanya ada di dalam loop itu. Memakainya setelah loop membuat program gagal di-compile dengan pesan `undefined: i`.\n\nJika kamu perlu nilainya setelah loop, buat variabelnya sebelum loop. Di program ini baris 6 membuat `i`, dan kepala loop memakai `=` untuk mengisinya. Dengan `:=`, kamu justru membuat `i` lain yang hilang setelah loop.\n\nIsi loop berjalan untuk 4, 8, dan 12. Update terakhir membuat `i` menjadi 16, lalu 16 <= 12 salah. Jadi baris 10 mencetak `After 16`. Nilai akhirnya adalah nilai pertama yang gagal di kondisi.",
          en: "`i := 0` in the head of a loop creates a new variable that exists only inside that loop. If you use it after the loop, the program does not compile and you get the message `undefined: i`.\n\nIf you need the value after the loop, create the variable before it. In this program line 6 creates `i`, and the head of the loop uses `=` to set it. With `:=` you would create another `i` that is gone after the loop.\n\nThe body runs for 4, 8 and 12. The last update makes `i` 16, and then 16 <= 12 is false. So line 10 prints `After 16`. The final value is the first one that fails the condition.",
        },
        code: `package main

import "fmt"

func main() {
	var i int
	for i = 4; i <= 12; i += 4 {
		fmt.Println("Turn", i)
	}
	fmt.Println("After", i)
}`,
      },
      {
        title: { id: "Bentuk pendek: range", en: "The short form: range" },
        body: {
          id: "Jika kamu hanya ingin mengulang sebanyak `n` kali, tulis `for i := range n`. Nilai `i` mulai dari 0 dan naik 1. Nilai `n` sendiri tidak ikut.\n\nJadi `range 4` memberi 0, 1, 2, 3. Ada empat putaran, tetapi angka terakhirnya 3. Artinya sama dengan `for i := 0; i < 4; i++`. Jika `n` bernilai 0, loop tidak berjalan sama sekali.\n\nPakai bentuk tiga bagian saat nilai awalnya bukan 0 atau langkahnya bukan 1.",
          en: "If you only want to repeat something `n` times, write `for i := range n`. `i` starts at 0 and goes up by 1. The value `n` itself is not included.\n\nSo `range 4` gives 0, 1, 2, 3. There are four turns, but the last number is 3. It means the same as `for i := 0; i < 4; i++`. If `n` is 0, the loop does not run at all.\n\nUse the form with three parts when the start is not 0 or the step is not 1.",
        },
        code: `package main

import "fmt"

func main() {
	for i := range 4 {
		fmt.Println(i)
	}
}`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Pertama, tertukar antara `<` dan `<=`. Dengan `i < 3` yang dimulai dari 0, isi berjalan untuk 0, 1, 2. Dengan `i <= 3`, angka 3 ikut, jadi ada empat putaran.\n\nKedua, mengira hitungan selalu mulai dari 0 dan naik 1. Lihat nilai awal dan update. Langkahnya bisa `i += 4`, atau turun dengan `i--`.\n\nKetiga, tertukar antara `total += i` dan `turns++`. Yang pertama menambahkan nilai `i`. Yang kedua hanya menambah 1, jadi ia menghitung banyaknya putaran. Program di bawah mencetak `26 4`.",
          en: "First, mixing up `<` and `<=`. With `i < 3` starting at 0, the body runs for 0, 1, 2. With `i <= 3`, the number 3 is included, so there are four turns.\n\nSecond, assuming the count always starts at 0 and goes up by 1. Look at the starting value and the update. The step can be `i += 4`, or it can go down with `i--`.\n\nThird, mixing up `total += i` and `turns++`. The first adds the value of `i`. The second only adds 1, so it counts the turns. The program below prints `26 4`.",
        },
        code: `package main

import "fmt"

func main() {
	total := 0
	turns := 0
	for i := 5; i <= 8; i++ {
		total += i
		turns++
	}
	fmt.Println(total, turns)
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca loop, jawab empat pertanyaan ini. Berapa nilai awalnya? Kapan kondisinya salah? Apa yang berubah di update? Baris mana yang ada di dalam kurung kurawal?\n\nLalu buat tabel kecil: satu baris per iterasi, satu kolom per variabel. Periksa kondisi sebelum mengisi baris baru. Baris setelah loop baru dijalankan sekali, setelah semua putaran selesai.",
          en: "When you read a loop, answer these four questions. What is the starting value? When does the condition become false? What changes in the update? Which lines are inside the braces?\n\nThen make a small table: one row per iteration, one column per variable. Check the condition before you fill in a new row. A line after the loop runs once, after all turns are done.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-looping-1-step-five",
      prompt: predict,
      explanation: {
        id: "i bernilai 4, 9, 14, lalu 19. Kondisi i <= 19 masih benar saat i sama dengan 19, jadi 19 ikut dicetak. Baris Count berada di luar loop, jadi hanya muncul sekali dengan nilai 4.",
        en: "i is 4, 9, 14 and then 19. The condition i <= 19 is still true when i equals 19, so 19 is printed too. The Count line is outside the loop, so it appears once with the value 4.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	count := 0
	for i := 4; i <= 19; i += 5 {
		fmt.Println(i)
		count++
	}
	fmt.Println("Count", count)
}`,
      },
    },
    {
      ...base,
      id: "go-looping-1-add-or-count",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	a := 0
	b := 0
	for i := range 5 {
		a += i
		b++
	}
	fmt.Println(a, b)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "15 5", en: "15 5" },
            { id: "10 5", en: "10 5" },
            { id: "10 4", en: "10 4" },
            { id: "5 5", en: "5 5" },
          ],
        },
      ],
      explanation: {
        id: "range 5 memberi i = 0, 1, 2, 3, 4. a += i menambahkan nilai i sehingga hasilnya 10, sedangkan b++ menghitung lima putaran sehingga hasilnya 5. Jawaban 15 5 muncul kalau range 5 dianggap berisi 1 sampai 5.",
        en: "range 5 gives i = 0, 1, 2, 3, 4. a += i adds the value of i and ends at 10, while b++ counts the five turns and ends at 5. You get 15 5 if you think range 5 holds 1 to 5.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-looping-1-subtract",
      prompt: fill,
      explanation: {
        id: "Putaran pertama memakai i = 0, jadi total tetap 40. Setelah itu total berkurang 1, 2, 3, 4, lalu 5 sampai menjadi 25. Kesalahan yang sering terjadi adalah memulai hitungan dari i = 1.",
        en: "The first turn uses i = 0, so total stays at 40. Then total drops by 1, 2, 3, 4 and 5 until it is 25. A common mistake is to start counting at i = 1.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	total := 40
	for i := 0; i < 6; i++ {
		total -= i
	}
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["i", "total"] },
          { line: 8, visit: 4, variables: ["i", "total"] },
          { line: 10, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-1-sum-sixes",
      prompt: {
        id: "Lengkapi sumSixes(n) agar mengembalikan jumlah semua kelipatan 6 dari 6 sampai n, termasuk n jika n kelipatan 6. n adalah bilangan bulat dari 0 sampai 1000. Jika tidak ada kelipatan seperti itu, kembalikan 0.",
        en: "Complete sumSixes(n) so it returns the sum of all multiples of 6 from 6 up to n, including n when n is a multiple of 6. n is a whole number from 0 to 1000. Return 0 when there is no such multiple.",
      },
      starter: `func sumSixes(n int) int {
	return 0
}`,
      solution: `func sumSixes(n int) int {
	total := 0
	for i := 6; i <= n; i += 6 {
		total += i
	}
	return total
}`,
      explanation: {
        id: "Mulai dari 6 dan naik 6 setiap putaran, lalu tambahkan i ke total. Pakai <= supaya n ikut dihitung, dan taruh return di luar loop.",
        en: "Start at 6, step by 6 and add i to total. Use <= so that n is included, and keep the return outside the loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumSixes(20)", expected: "36" },
          { call: "sumSixes(5)", expected: "0" },
          { call: "sumSixes(18)", expected: "36", hidden: true },
          { call: "sumSixes(6)", expected: "6", hidden: true },
          { call: "sumSixes(0)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-1-after-loop",
      prompt: predict,
      explanation: {
        id: "Isi loop berjalan untuk i = 5, 12, dan 19. Update berikutnya membuat i menjadi 26, lalu 26 < 20 salah. Karena i dibuat sebelum loop dan kepala loop memakai =, baris terakhir mencetak 26, bukan 19 atau 20.",
        en: "The body runs for i = 5, 12 and 19. The next update makes i 26, and then 26 < 20 is false. i is created before the loop and the head uses =, so the last line prints 26, not 19 or 20.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	var i int
	for i = 5; i < 20; i += 7 {
		fmt.Println("Step", i)
	}
	fmt.Println("Last", i)
}`,
      },
    },
    {
      ...base,
      id: "go-looping-1-two-accumulators",
      prompt: fill,
      explanation: {
        id: "i bergerak 15, 10, 5, lalu menjadi 0 dan loop berhenti karena 0 > 4 salah. a dikali 2 tiap putaran, sedangkan b menjumlahkan nilai i: 15, 25, 30. Jangan tertukar antara menambah i dan menambah 1.",
        en: "i goes 15, 10, 5, then becomes 0 and the loop stops because 0 > 4 is false. a doubles on each turn, while b adds up the values of i: 15, 25, 30. Do not mix up adding i with adding 1.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	a := 1
	b := 0
	for i := 15; i > 4; i -= 5 {
		a *= 2
		b += i
	}
	fmt.Println(a, b)
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["i", "a", "b"] },
          { line: 10, visit: 3, variables: ["i", "a", "b"] },
          { line: 12, visit: 1, variables: ["a", "b"] },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-1-equal-bounds",
      prompt: predict,
      ...varying(
        [17],
        (int) => [int(1, 30)],
        ([a]) => ({
          explanation: {
            id: `Loop pertama memeriksa ${a} < ${a}, yang langsung salah, jadi isinya tidak pernah berjalan. Loop kedua memeriksa ${a} <= ${a}, yang benar satu kali. Kondisi selalu diperiksa sebelum putaran pertama.`,
            en: `The first loop checks ${a} < ${a}, which is false at once, so its body never runs. The second loop checks ${a} <= ${a}, which is true one time. The condition is always checked before the first turn.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	fmt.Println("Start")
	for i := ${a}; i < ${a}; i++ {
		fmt.Println("First", i)
	}
	for j := ${a}; j <= ${a}; j++ {
		fmt.Println("Second", j)
	}
	fmt.Println("Done")
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-looping-1-loops-in-a-row",
      prompt: predict,
      ...varying(
        [4, 3],
        (int) => [int(0, 5), int(2, 9)],
        ([start, add]) => ({
          explanation: {
            id: `Loop pertama selesai dulu: ${add} ditambahkan tiga kali sehingga total ${start + 3 * add}. Baru setelah itu loop kedua mengalikan total dengan 2 sebanyak dua kali menjadi ${4 * (start + 3 * add)}. Kedua loop berurutan, bukan satu di dalam yang lain.`,
            en: `The first loop finishes first: ${add} is added three times, so total is ${start + 3 * add}. Only then does the second loop double total twice, which gives ${4 * (start + 3 * add)}. The loops run one after the other, not one inside the other.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	total := ${start}
	for i := 0; i < 3; i++ {
		total += ${add}
	}
	fmt.Println("Added", total)
	for i := 0; i < 2; i++ {
		total *= 2
	}
	fmt.Println("Doubled", total)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-looping-1-moving-limit",
      prompt: predict,
      ...varying(
        [3, 10],
        (int) => [int(0, 3), int(7, 12)],
        ([start, limit]) => {
          const turns = Math.ceil((limit - start) / 2);
          return {
            explanation: {
              id: `Pada bentuk tiga bagian, kondisi diperiksa ulang di setiap putaran dengan nilai limit yang terbaru. i naik 1 dan limit turun 1, jadi keduanya bertemu setelah ${turns} putaran, dengan limit ${limit - turns}. Kesalahan umum adalah mengira batasnya tetap ${limit}.`,
              en: `In the form with three parts, the condition is checked again on every turn with the newest value of limit. i goes up by 1 and limit goes down by 1, so they meet after ${turns} turns, with limit at ${limit - turns}. The common mistake is to think the limit stays ${limit}.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	limit := ${limit}
	for i := ${start}; i < limit; i++ {
		limit--
		fmt.Println(i, limit)
	}
	fmt.Println("End", limit)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-looping-1-multiply-step",
      prompt: fill,
      ...varying(
        [3, 2, 4],
        (int) => [int(1, 3), int(2, 3), int(0, 9)],
        ([first, factor, start]) => {
          const values = [0, 1, 2, 3].map((p) => first * factor ** p);
          const limit = values[3] + 1;
          return {
            explanation: {
              id: `Update tidak harus menambah 1. Di sini i dikali ${factor}, jadi nilainya ${values.join(", ")}. Nilai berikutnya sudah tidak memenuhi i < ${limit}. total menjumlahkan nilai i tersebut ke ${start}.`,
              en: `The update does not have to add 1. Here i is multiplied by ${factor}, so it takes ${values.join(", ")}. The next value no longer passes i < ${limit}. total adds those values of i to ${start}.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

func main() {
	total := ${start}
	for i := ${first}; i < ${limit}; i *= ${factor} {
		total += i
	}
	fmt.Println(total)
}`,
              checkpoints: [
                { line: 8, visit: 2, variables: ["i", "total"] },
                { line: 8, visit: 4, variables: ["i", "total"] },
                { line: 10, visit: 1, variables: ["total"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-looping-1-below-zero",
      prompt: fill,
      ...varying(
        [6, 1],
        (int) => [int(2, 7), int(0, 9)],
        ([size, start]) => ({
          explanation: {
            id: `i bernilai ${size}, 0, lalu -${size}. Kondisi i >= -${size} masih benar untuk -${size}. Menambah bilangan negatif mengurangi total, sehingga total kembali ke ${start}.`,
            en: `i is ${size}, 0 and then -${size}. The condition i >= -${size} is still true for -${size}. Adding a negative number lowers total, so total returns to ${start}.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	total := ${start}
	for i := ${size}; i >= -${size}; i -= ${size} {
		total += i
	}
	fmt.Println(total)
}`,
            checkpoints: [
              { line: 8, visit: 1, variables: ["i", "total"] },
              { line: 8, visit: 2, variables: ["i", "total"] },
              { line: 8, visit: 3, variables: ["i", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-looping-1-count-turns",
      prompt: { id: "Berapa kali isi tiap loop berjalan?", en: "How many times does the body of each loop run?" },
      code: `package main

import "fmt"

func main() {
	for a := 1; a <= 9; a += 4 {
		fmt.Println(a)
	}
	for b := 12; b > 0; b -= 4 {
		fmt.Println(b)
	}
}`,
      choices: [
        {
          prompt: { id: "Loop a", en: "Loop a" },
          options: [
            { id: "2", en: "2" },
            { id: "3", en: "3" },
            { id: "9", en: "9" },
          ],
        },
        {
          prompt: { id: "Loop b", en: "Loop b" },
          options: [
            { id: "4", en: "4" },
            { id: "12", en: "12" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "a bernilai 1, 5, dan 9, jadi 3 kali karena 9 <= 9 benar. b bernilai 12, 8, dan 4. Nilai berikutnya 0, dan 0 > 0 salah, jadi 3 kali.",
        en: "a is 1, 5 and 9, so 3 times, because 9 <= 9 is true. b is 12, 8 and 4. The next value is 0, and 0 > 0 is false, so 3 times.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-looping-1-check-and-update",
      prompt: { id: "Perhatikan urutan bagian for, lalu jawab.", en: "Think about the order of the for parts, then answer." },
      code: `package main

import "fmt"

func main() {
	for i := 3; i <= 5; i++ {
		fmt.Println(i)
	}
}`,
      choices: [
        {
          prompt: { id: "Berapa kali kondisi i <= 5 diperiksa?", en: "How many times is the condition i <= 5 checked?" },
          options: [
            { id: "3", en: "3" },
            { id: "4", en: "4" },
            { id: "5", en: "5" },
          ],
        },
        {
          prompt: { id: "Berapa kali i++ dijalankan?", en: "How many times does i++ run?" },
          options: [
            { id: "2", en: "2" },
            { id: "4", en: "4" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "Isi berjalan untuk i = 3, 4, 5, jadi ada 3 putaran dan setiap putaran diakhiri satu i++. Kondisi diperiksa sebelum setiap putaran, ditambah satu pemeriksaan terakhir saat i = 6 yang hasilnya salah, jadi 4 kali.",
        en: "The body runs for i = 3, 4, 5, so there are 3 turns and each one ends with one i++. The condition is checked before every turn, plus one last check at i = 6 that is false, so 4 times.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-looping-1-sum-squares",
      prompt: {
        id: "Lengkapi sumSquares(n) agar mengembalikan 1*1 + 2*2 + ... + n*n. n adalah bilangan bulat dari 0 sampai 100. Untuk n = 0, kembalikan 0.",
        en: "Complete sumSquares(n) so it returns 1*1 + 2*2 + ... + n*n. n is a whole number from 0 to 100. Return 0 for n = 0.",
      },
      starter: `func sumSquares(n int) int {
	return 0
}`,
      solution: `func sumSquares(n int) int {
	total := 0
	for i := 1; i <= n; i++ {
		total += i * i
	}
	return total
}`,
      explanation: {
        id: "Jalankan i dari 1 sampai n dan tambahkan i * i, bukan i. Bentuk range n memberi 0 sampai n - 1, jadi pakai bentuk tiga bagian. Untuk n = 0 loop tidak berjalan, sehingga hasilnya 0.",
        en: "Run i from 1 to n and add i * i, not i. The form range n gives 0 to n - 1, so use the form with three parts. For n = 0 the loop does not run, so the result is 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumSquares(3)", expected: "14" },
          { call: "sumSquares(1)", expected: "1" },
          { call: "sumSquares(0)", expected: "0", hidden: true },
          { call: "sumSquares(5)", expected: "55", hidden: true },
          { call: "sumSquares(100)", expected: "338350", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-1-fix-power",
      prompt: {
        id: "power(base, exp) harus mengembalikan base dikalikan sebanyak exp kali, dengan exp ≥ 0. Jika exp 0, hasilnya 1. Hasilnya selalu muat di int. Cari dan perbaiki bugnya.",
        en: "power(base, exp) must return base multiplied exp times, with exp ≥ 0. When exp is 0, the result is 1. The result always fits in an int. Find and fix the bugs.",
      },
      starter: `func power(base int, exp int) int {
	result := 0
	for i := 0; i <= exp; i++ {
		result *= base
	}
	return result
}`,
      solution: `func power(base int, exp int) int {
	result := 1
	for i := 0; i < exp; i++ {
		result *= base
	}
	return result
}`,
      explanation: {
        id: "Ada dua bug. Accumulator untuk perkalian harus mulai dari 1, karena 0 dikali apa pun tetap 0. Kondisi i <= exp memberi satu putaran lebih. Jadi harus i < exp.",
        en: "There are two bugs. An accumulator for multiplication must start at 1, because 0 times anything stays 0. The condition i <= exp gives one turn too many, so it must be i < exp.",
      },
      task: {
        type: "code",
        tests: [
          { call: "power(2, 3)", expected: "8" },
          { call: "power(3, 4)", expected: "81" },
          { call: "power(5, 0)", expected: "1", hidden: true },
          { call: "power(7, 1)", expected: "7", hidden: true },
          { call: "power(-2, 3)", expected: "-8", hidden: true },
        ],
      },
    },
  ],
};

import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "looping-3" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const looping3: LevelContent = {
  lesson: {
    level: "looping-3",
    sections: [
      {
        title: { id: "Mengenal slice", en: "Meet the slice" },
        body: {
          id: "Bayangkan setumpuk kertas ulangan. Kamu membacanya satu per satu sambil mencatat hal yang kamu cari, misalnya berapa yang lulus atau nilai tertinggi.\n\nSlice adalah daftar nilai yang berurutan dan bertipe sama. `[]int` berarti slice berisi `int`. Posisinya disebut indeks dan mulai dari 0. Pada `[]int{7, 3, 8}`, indeks 0 berisi 7 dan indeks 2 berisi 8. `len(xs)` memberi banyaknya elemen, yaitu 3, dan `xs[i]` membaca satu elemen.\n\n`for i, x := range xs` memberi dua hal di setiap putaran: indeks `i` dan nilai `x`. Go menolak variabel yang tidak dipakai. Jika kamu tidak butuh indeksnya, tulis `_` di tempatnya. Tanda itu berarti nilainya dibuang.",
          en: "Imagine a stack of exam papers. You read them one by one and note what you are looking for, such as how many passed or the highest score.\n\nA slice is an ordered list of values of the same type. `[]int` means a slice that holds `int` values. A position is called an index and starts at 0. In `[]int{7, 3, 8}`, index 0 holds 7 and index 2 holds 8. `len(xs)` gives the number of elements, which is 3, and `xs[i]` reads one element.\n\n`for i, x := range xs` gives you two things on every turn: the index `i` and the value `x`. Go refuses variables that are not used. If you do not need the index, write `_` in its place. That sign means the value is thrown away.",
        },
        code: `package main

import "fmt"

func main() {
	xs := []int{7, 3, 8}
	for _, x := range xs {
		fmt.Println(x)
	}
	for i, x := range xs {
		fmt.Println(i, x)
	}
}`,
      },
      {
        title: { id: "Count, sum, dan filter", en: "Count, sum and filter" },
        body: {
          id: "Filter berarti memilih elemen dengan `if` di dalam loop. Setelah terpilih, kamu bisa melakukan hal yang berbeda.\n\nCount menghitung banyaknya yang lolos: `count++`. Sum menjumlahkan nilainya: `total += x`. Kalau yang diminta elemennya, simpan ke slice baru dengan `picked = append(picked, x)`. `append` mengembalikan slice yang lebih panjang, jadi hasilnya harus disimpan lagi ke `picked`.\n\nDi program ini hanya 21 dan 40 yang lebih besar dari 13. Angka 13 sendiri tidak lolos, karena 13 > 13 salah. Jadi `count` menjadi 2, `total` menjadi 61, dan `picked` dicetak sebagai `[21 40]`.",
          en: "Filtering means picking elements with an `if` inside the loop. Once an element is picked, you can do different things with it.\n\nCount tracks how many pass: `count++`. Sum adds up their values: `total += x`. If you need the elements themselves, put them in a new slice with `picked = append(picked, x)`. `append` gives back the longer slice, so you must store the result in `picked` again.\n\nIn this program only 21 and 40 are greater than 13. The number 13 itself does not pass, because 13 > 13 is false. So `count` becomes 2, `total` becomes 61, and `picked` is printed as `[21 40]`.",
        },
        code: `package main

import "fmt"

func main() {
	xs := []int{21, 5, 40, 13}
	count := 0
	total := 0
	picked := []int{}
	for _, x := range xs {
		if x > 13 {
			count++
			total += x
			picked = append(picked, x)
		}
	}
	fmt.Println(count, total)
	fmt.Println(picked)
}`,
      },
      {
        title: { id: "Mencari min dan max", en: "Finding min and max" },
        body: {
          id: "Untuk mencari nilai terkecil, simpan juara sementara. Setiap elemen menantangnya. Kalau lebih kecil, ia menjadi juara baru. Untuk nilai terbesar, gunakan `>`.\n\nNilai awalnya penting. Cara yang umum adalah memulai dari elemen pertama, `xs[0]`. Nilai itu pasti ada di dalam data. Slice kosong tidak punya elemen pertama, jadi kasus itu harus diperiksa dulu. Pilihan lain adalah `math.MaxInt`, yaitu `int` terbesar, untuk mencari yang terkecil, dan `math.MinInt` untuk mencari yang terbesar.\n\nTrace program di bawah. Keduanya mulai dari 6. Putaran pertama membaca 6 dan tidak mengubah apa pun. Lalu -5 menjadi `smallest`, dan 11 menjadi `largest`. Terakhir, -1 tidak mengubah apa pun. Baris 17 mencetak `-5 11`.",
          en: "To find the smallest value, keep a current winner. Every element challenges it. If the element is smaller, it becomes the new winner. For the largest value, use `>`.\n\nThe starting value matters. The usual way is to start at the first element, `xs[0]`. That value is sure to be in the data. An empty slice has no first element, so you must check for that case first. Another choice is `math.MaxInt`, the largest `int`, when you look for the smallest value, and `math.MinInt` when you look for the largest.\n\nTrace the program below. Both start at 6. The first turn reads 6 and changes nothing. Then -5 becomes `smallest`, and 11 becomes `largest`. Finally, -1 changes nothing. Line 17 prints `-5 11`.",
        },
        code: `package main

import "fmt"

func main() {
	xs := []int{6, -5, 11, -1}
	smallest := xs[0]
	largest := xs[0]
	for _, x := range xs {
		if x < smallest {
			smallest = x
		}
		if x > largest {
			largest = x
		}
	}
	fmt.Println(smallest, largest)
}`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Memulai dari 0. Jika semua angka negatif, `largest := 0` tidak pernah berubah. Jika semua angka positif, hal yang sama terjadi pada `smallest := 0`.\n\nTertukar antara indeks dan nilai. `for x := range xs` dengan satu variabel memberi indeksnya, bukan nilainya. Untuk nilainya, tulis `for _, x := range xs`.\n\nMembaca terlalu jauh. Indeks terakhir adalah `len(xs) - 1`. Dengan `i <= len(xs)`, putaran terakhir membuat program berhenti dengan pesan `index out of range`.\n\nMengira `x` bisa mengubah slice. `x` adalah salinan nilai elemen, jadi `x = 0` tidak mengubah `xs`. Untuk mengubah isinya, tulis `xs[i] = 0`.",
          en: "Starting at 0. If all numbers are negative, `largest := 0` never changes. If all numbers are positive, the same happens to `smallest := 0`.\n\nMixing up index and value. `for x := range xs` with one variable gives you the index, not the value. For the value, write `for _, x := range xs`.\n\nReading too far. The last index is `len(xs) - 1`. With `i <= len(xs)`, the last turn stops the program with the message `index out of range`.\n\nThinking that `x` can change the slice. `x` is a copy of the element's value, so `x = 0` does not change `xs`. To change the contents, write `xs[i] = 0`.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Buat variabel penampung sebelum loop, perbarui di dalamnya, dan baca hasilnya setelahnya. Count dan sum mulai dari 0. Nilai terkecil dan terbesar mulai dari elemen pertama, setelah kamu memastikan slice tidak kosong.\n\nSaat melakukan trace, tulis satu baris per elemen. Periksa dulu apakah elemen itu lolos kondisi, baru ubah variabelnya.",
          en: "Create the result variable before the loop, update it inside, and read it afterwards. Count and sum start at 0. The smallest and largest value start at the first element, after you have made sure that the slice is not empty.\n\nWhen you trace, write one row per element. First check whether the element passes the condition, and only then change the variable.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-looping-3-count-and-sum",
      prompt: predict,
      explanation: {
        id: "Yang lolos kondisi score >= 65 adalah 65, 80, 90, dan 65. passed menghitung banyaknya, yaitu 4, sedangkan total menjumlahkan nilainya, yaitu 300. Nilai 65 ikut karena operatornya >=, dan 64 tidak lolos.",
        en: "65, 80, 90 and 65 pass the condition score >= 65. passed counts them, which gives 4, while total adds their values, which gives 300. 65 is included because the operator is >=, and 64 does not pass.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	scores := []int{65, 80, 64, 90, 65, 30}
	passed := 0
	total := 0
	for _, score := range scores {
		if score >= 65 {
			passed++
			total += score
		}
	}
	fmt.Println("Passed", passed)
	fmt.Println("Total", total)
}`,
      },
    },
    {
      ...base,
      id: "go-looping-3-trace-max",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "largest mulai dari elemen pertama, -10, jadi putaran pertama tidak mengubahnya. -3 lebih besar dari -10, sedangkan -8 tidak lebih besar dari -3. Terakhir, -2 menggantikan -3. Untuk bilangan negatif, yang lebih dekat ke nol adalah yang lebih besar.",
        en: "largest starts at the first element, -10, so the first turn does not change it. -3 is greater than -10, but -8 is not greater than -3. Finally, -2 replaces -3. Among negative numbers, the one closer to zero is greater.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	temps := []int{-10, -3, -8, -2}
	largest := temps[0]
	seen := 0
	for i := range temps {
		if temps[i] > largest {
			largest = temps[i]
		}
		seen++
	}
	fmt.Println(largest, seen)
}`,
        checkpoints: [
          { line: 13, visit: 1, variables: ["i", "largest"] },
          { line: 13, visit: 3, variables: ["i", "largest"] },
          { line: 13, visit: 4, variables: ["largest", "seen"] },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-3-zero-start",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	values := []int{-4, -9, -6}
	largest := 0
	for _, v := range values {
		if v > largest {
			largest = v
		}
	}
	fmt.Println(largest)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "0", en: "0" },
            { id: "-4", en: "-4" },
            { id: "-9", en: "-9" },
            { id: "-6", en: "-6" },
          ],
        },
      ],
      explanation: {
        id: "Tidak ada bilangan negatif yang lebih besar dari 0, jadi largest tidak pernah berubah. Hasilnya 0, angka yang bahkan tidak ada di slice. Mulai dengan values[0] agar hasilnya -4.",
        en: "No negative number is greater than 0, so largest never changes. The result is 0, a number that is not even in the slice. Start with values[0] to get -4.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-looping-3-spread",
      prompt: {
        id: "Lengkapi spread(xs) agar mengembalikan selisih antara nilai terbesar dan terkecil di xs. Setiap angka berada antara -1000 dan 1000. Untuk slice kosong, kembalikan 0.",
        en: "Complete spread(xs) so it returns the difference between the largest and the smallest value in xs. Every number is between -1000 and 1000. Return 0 for an empty slice.",
      },
      starter: `func spread(xs []int) int {
	return 0
}`,
      solution: `func spread(xs []int) int {
	if len(xs) == 0 {
		return 0
	}
	smallest := xs[0]
	largest := xs[0]
	for _, x := range xs {
		if x < smallest {
			smallest = x
		}
		if x > largest {
			largest = x
		}
	}
	return largest - smallest
}`,
      explanation: {
        id: "Cari nilai terkecil dan terbesar dalam satu loop, mulai dari xs[0]. Slice kosong harus ditangani lebih dulu, karena xs[0] tidak ada di sana dan program akan berhenti dengan error. Mulai dari 0 salah untuk slice yang semua angkanya positif atau semua negatif.",
        en: "Find the smallest and largest value in one loop, starting at xs[0]. Handle the empty slice first, because it has no xs[0] and the program would stop with an error. Starting at 0 is wrong when all numbers are positive or all are negative.",
      },
      task: {
        type: "code",
        tests: [
          { call: "spread([]int{2, 13, 8})", expected: "11" },
          { call: "spread([]int{6})", expected: "0" },
          { call: "spread([]int{})", expected: "0", hidden: true },
          { call: "spread([]int{-7, -2, -20})", expected: "18", hidden: true },
          { call: "spread([]int{-3, 9})", expected: "12", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-3-positive-only",
      prompt: {
        id: "math.MaxInt adalah int terbesar. Tulis semua output program, satu baris per fmt.Println().",
        en: "math.MaxInt is the largest int. Write everything the program prints, one line per fmt.Println().",
      },
      explanation: {
        id: "continue melewati -1, 0, dan -6 karena v <= 0. Yang tersisa adalah 7, 4, dan 10, jadi total = 21 dan smallest = 4. Angka terkecil di seluruh slice, -6, tidak pernah dibandingkan dengan smallest.",
        en: "continue skips -1, 0 and -6 because v <= 0. That leaves 7, 4 and 10, so total = 21 and smallest = 4. The smallest number in the whole slice, -6, is never compared with smallest.",
      },
      task: {
        type: "output",
        code: `package main

import (
	"fmt"
	"math"
)

func main() {
	values := []int{7, -1, 4, 0, -6, 10}
	total := 0
	smallest := math.MaxInt
	for _, v := range values {
		if v <= 0 {
			continue
		}
		total += v
		if v < smallest {
			smallest = v
		}
	}
	fmt.Println(total)
	fmt.Println(smallest)
}`,
      },
    },
    {
      ...base,
      id: "go-looping-3-min-index",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	prices := []int{6, 4, 8, 4}
	best := 0
	for i, price := range prices {
		if price < prices[best] {
			best = i
		}
	}
	fmt.Println(best, prices[best])
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "3 4", en: "3 4" },
            { id: "4 1", en: "4 1" },
            { id: "1 4", en: "1 4" },
            { id: "2 8", en: "2 8" },
          ],
        },
      ],
      explanation: {
        id: "best menyimpan indeks, bukan nilai. Indeks 1 berisi 4 dan menjadi best. Di indeks 3, 4 < 4 salah, jadi best tetap 1. Dengan <=, hasilnya akan 3 4.",
        en: "best holds an index, not a value. Index 1 holds 4 and becomes best. At index 3, 4 < 4 is false, so best stays 1. With <=, the result would be 3 4.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-looping-3-positions",
      prompt: predict,
      ...varying(
        [3, 1, 16, 5, 21],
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
              code: `package main

import "fmt"

func main() {
	xs := []int{${values.join(", ")}}
	picked := []int{}
	for i, x := range xs {
		if x > 10 {
			picked = append(picked, i)
		}
	}
	fmt.Println(picked)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-looping-3-new-record",
      prompt: predict,
      ...varying(
        [4, 1, 5, 1],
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
              code: `package main

import "fmt"

func main() {
	xs := []int{${a}, ${a - down}, ${b}, ${b}, ${c}}
	best := 0
	for i, x := range xs {
		if x > best {
			best = x
			fmt.Println(i, best)
		}
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-looping-3-loop-copy",
      prompt: predict,
      ...varying(
        [5, 2, 4],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `x adalah salinan nilai elemen. Mengalikan x dengan 10 tidak mengubah xs, jadi xs tetap berisi ${a}, ${b}, ${c}. total menjumlahkan x yang sudah dikali, yaitu ${(a + b + c) * 10}.`,
            en: `x is a copy of the element's value. Multiplying x by 10 does not change xs, so xs still holds ${a}, ${b}, ${c}. total adds the multiplied x, which gives ${(a + b + c) * 10}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	xs := []int{${a}, ${b}, ${c}}
	total := 0
	for _, x := range xs {
		x *= 10
		total += x
	}
	fmt.Println(xs)
	fmt.Println(total)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-looping-3-second-largest",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [14, 5, 4, 2, 7],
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
              code: `package main

import "fmt"

func main() {
	xs := []int{${a}, ${b}, ${c}, ${low}, ${e}}
	first := 0
	second := 0
	checked := 0
	for _, x := range xs {
		if x > first {
			second = first
			first = x
		} else if x > second {
			second = x
		}
		checked++
	}
	fmt.Println(second)
}`,
              checkpoints: [
                { line: 17, visit: 2, variables: ["first", "second"] },
                { line: 17, visit: 3, variables: ["first", "second"] },
                { line: 17, visit: 5, variables: ["first", "second"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-looping-3-streak",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [3, 2, 90, 15],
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
              code: `package main

import "fmt"

func main() {
	scores := []int{${scores.join(", ")}}
	current := 0
	best := 0
	checked := 0
	for _, s := range scores {
		if s >= 60 {
			current++
		} else {
			current = 0
		}
		if current > best {
			best = current
		}
		checked++
	}
	fmt.Println(best)
}`,
              checkpoints: [before, before + 1, scores.length].map((visit) => ({ line: 19, visit, variables: ["current", "best"] })),
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-looping-3-else-if-extremes",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	xs := []int{12, 10, 5}
	smallest := 100
	largest := -100
	for _, x := range xs {
		if x < smallest {
			smallest = x
		} else if x > largest {
			largest = x
		}
	}
	fmt.Println(smallest, largest)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "5 -100", en: "5 -100" },
            { id: "5 12", en: "5 12" },
            { id: "5 10", en: "5 10" },
            { id: "12 5", en: "12 5" },
          ],
        },
      ],
      explanation: {
        id: "Datanya terus turun, jadi setiap elemen lolos kondisi pertama dan else if tidak pernah diperiksa. smallest menjadi 5, tetapi largest tetap -100, bukan 12. Pakai dua if yang terpisah.",
        en: "The values keep going down, so every element passes the first condition and the else if is never checked. smallest becomes 5, but largest stays -100, not 12. Use two separate if statements.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-looping-3-one-variable-range",
      prompt: {
        id: "Perhatikan bahwa range di sini hanya punya satu variabel. Apa yang dicetak?",
        en: "Note that range has only one variable here. What is printed?",
      },
      code: `package main

import "fmt"

func main() {
	xs := []int{30, 40, 50}
	total := 0
	for x := range xs {
		total += x
	}
	fmt.Println(total)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "120", en: "120" },
            { id: "3", en: "3" },
            { id: "0", en: "0" },
            { id: "6", en: "6" },
          ],
        },
      ],
      explanation: {
        id: "Dengan satu variabel, range memberi index, bukan nilai. x bernilai 0, 1, dan 2, jadi total 3. Untuk menjumlahkan nilainya, tulis for _, x := range xs.",
        en: "With one variable, range gives the index, not the value. x is 0, 1 and 2, so total is 3. To add up the values, write for _, x := range xs.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-looping-3-highest-rise",
      prompt: {
        id: "Lengkapi highestRise(xs) agar mengembalikan kenaikan terbesar dari satu angka ke angka tepat sesudahnya di xs. Jika tidak pernah naik, atau angkanya kurang dari dua, kembalikan 0. Setiap angka berada antara -1000 dan 1000.",
        en: "Complete highestRise(xs) so it returns the biggest rise from one number to the number right after it in xs. Return 0 when the numbers never go up, or when there are fewer than two. Every number is between -1000 and 1000.",
      },
      starter: `func highestRise(xs []int) int {
	return 0
}`,
      solution: `func highestRise(xs []int) int {
	best := 0
	for i := 1; i < len(xs); i++ {
		rise := xs[i] - xs[i-1]
		if rise > best {
			best = rise
		}
	}
	return best
}`,
      explanation: {
        id: "Mulai dari index 1 dan bandingkan setiap angka dengan angka sebelumnya. best mulai dari 0, sehingga penurunan tidak pernah menggantikannya. Mengurangkan nilai terkecil dari nilai terbesar salah, karena urutannya penting.",
        en: "Start at index 1 and compare each number with the one before it. best starts at 0, so a drop never replaces it. Subtracting the smallest value from the largest is wrong, because the order matters.",
      },
      task: {
        type: "code",
        tests: [
          { call: "highestRise([]int{3, 8, 6, 14})", expected: "8" },
          { call: "highestRise([]int{20, 1, 4})", expected: "3" },
          { call: "highestRise([]int{9, 7, 4})", expected: "0", hidden: true },
          { call: "highestRise([]int{})", expected: "0", hidden: true },
          { call: "highestRise([]int{5})", expected: "0", hidden: true },
          { call: "highestRise([]int{-10, -2, -1})", expected: "8", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-looping-3-fix-average",
      prompt: {
        id: "passingAverage harus mengembalikan rata-rata nilai yang lulus, yaitu nilai minimal 60, tanpa angka di belakang koma. Pembagian dua int membuang angka di belakang koma. Jika tidak ada yang lulus, kembalikan 0. Semua nilai berada antara 0 dan 100. Cari dan perbaiki bugnya.",
        en: "passingAverage must return the average of the passing scores, those of at least 60, without digits after the decimal point. Dividing two int values drops those digits. Return 0 when no score passes. All scores are between 0 and 100. Find and fix the bug.",
      },
      starter: `func passingAverage(xs []int) int {
	total := 0
	for _, x := range xs {
		if x >= 60 {
			total += x
		}
	}
	return total / len(xs)
}`,
      solution: `func passingAverage(xs []int) int {
	total := 0
	count := 0
	for _, x := range xs {
		if x >= 60 {
			total += x
			count++
		}
	}
	if count == 0 {
		return 0
	}
	return total / count
}`,
      explanation: {
        id: "total hanya berisi nilai yang lulus, jadi pembaginya harus banyaknya nilai yang lulus, bukan len(xs). Hitung dengan count di dalam if, dan tangani count 0 supaya tidak membagi dengan nol.",
        en: "total holds only the passing scores, so it must be divided by how many passed, not by len(xs). Count them inside the if, and handle a count of 0 so that you never divide by zero.",
      },
      task: {
        type: "code",
        tests: [
          { call: "passingAverage([]int{70, 40, 90})", expected: "80" },
          { call: "passingAverage([]int{60, 61})", expected: "60" },
          { call: "passingAverage([]int{})", expected: "0", hidden: true },
          { call: "passingAverage([]int{10, 20})", expected: "0", hidden: true },
          { call: "passingAverage([]int{100, 0, 0})", expected: "100", hidden: true },
        ],
      },
    },
  ],
};

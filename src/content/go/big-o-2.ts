import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "big-o-2" };
const sizes = {
  id: "a berisi n elemen dan b berisi m elemen. Keduanya slice. n dan m tidak saling bergantung. `slices.Contains` bisa memeriksa seluruh slice. Pilih Big O waktu yang paling ketat untuk worst case.",
  en: "a has n elements and b has m elements. Both are slices. n and m do not depend on each other. `slices.Contains` may check the whole slice. Pick the tightest worst case time Big O.",
};
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const bigO2: LevelContent = {
  lesson: {
    level: "big-o-2",
    sections: [
      {
        title: { id: "Tambah atau kali", en: "Add or multiply" },
        body: {
          id: "Bayangkan membersihkan rumah. Menyapu lalu mengepel berarti waktunya dijumlahkan. Tetapi mengelap setiap jendela di setiap lantai berarti jumlah lantai dikali jendela per lantai.\n\nKode juga begitu. Bagian yang berjalan berurutan dijumlahkan. Loop di dalam loop dikalikan. Sederhanakan setelah itu.\n\nDi program ini loop di baris 8 berjalan 3 kali. Loop bersarang di baris 11 sampai 15 menambah 3 x 3 = 9. Hasil akhirnya 12. Secara umum `n + n²`, yaitu `O(n²)`.",
          en: "Picture cleaning the house. Sweeping and then mopping means the times add up. But wiping every window on every floor means floors times windows per floor.\n\nCode is the same. Parts that run one after another are added. A loop inside a loop is multiplied. Simplify only after that.\n\nIn this program the loop on line 8 runs 3 times. The nested loops on lines 11 to 15 add 3 x 3 = 9. The final result is 12. In general it is `n + n²`, which is `O(n²)`.",
        },
        code: `package main

import "fmt"

func main() {
	n := 3
	steps := 0
	for i := 0; i < n; i++ {
		steps++
	}
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			steps++
		}
	}
	fmt.Println(steps)
}`,
      },
      {
        title: { id: "Dua ukuran input", en: "Two input sizes" },
        body: {
          id: "Kalau function menerima dua slice yang panjangnya bebas, beri dua nama: `n` dan `m`. Melewati keduanya secara berurutan adalah `O(n + m)`. Memasangkan setiap elemen keduanya adalah `O(n × m)`.\n\nJangan menyingkatnya menjadi `O(n²)`. Kalau `n` = 1000000 dan `m` = 2, `n × m` hanya 2000000, jauh dari `n²`.\n\nUntuk `O(n + m)`, jangan buang `m`, karena kamu tidak tahu mana yang lebih besar.",
          en: "When a function takes two slices with unrelated lengths, give them two names: `n` and `m`. Walking through both one after the other is `O(n + m)`. Pairing every element of one with every element of the other is `O(n × m)`.\n\nDo not shorten it to `O(n²)`. If `n` = 1000000 and `m` = 2, then `n × m` is only 2000000, far from `n²`.\n\nIn `O(n + m)`, do not drop `m`, because you do not know which one is larger.",
        },
      },
      {
        title: { id: "Biaya yang tersembunyi", en: "Hidden costs" },
        body: {
          id: "Satu baris pendek bisa berisi loop. `slices.Contains` dan `slices.Index` memeriksa elemen satu per satu, jadi worst case-nya `O(n)`. Menyisipkan atau membuang elemen di depan slice sambil menjaga urutan juga `O(n)` karena elemen lain harus digeser. `append` di akhir rata-rata `O(1)`. `copy` dan `slices.Clone` menyalin elemen, jadi biayanya `O(n)`. Sebaliknya, `items[:k]`, yaitu `k` elemen pertama, hanya `O(1)`: ia tidak menyalin apa pun dan memakai array yang sama. `slices.Sort` berjalan dalam `O(n log n)`.\n\nPada `map`, struktur data yang akan kamu pelajari nanti, pencarian key rata-rata `O(1)`. Untuk teks, `text += piece` membuat string baru dan menyalin semua isinya. Di dalam loop panjang, pakai `strings.Builder` dengan `WriteString`.\n\nKalau baris yang mahal ada di dalam loop, biayanya dikalikan. Program ini mencari angka yang ada di kedua slice. Baris 13 memakai `slices.Contains` untuk setiap elemen `a`. Outputnya 2, tetapi pekerjaannya bisa sampai `n × m`.",
          en: "One short line can hold a loop. `slices.Contains` and `slices.Index` check elements one by one, so their worst case is `O(n)`. Inserting or removing at the front of a slice while keeping the order is also `O(n)` because the other elements have to shift. `append` at the end is `O(1)` on average. `copy` and `slices.Clone` copy elements, so they cost `O(n)`. In contrast, `items[:k]`, the first `k` elements, is only `O(1)`: it copies nothing and uses the same array. `slices.Sort` runs in `O(n log n)`.\n\nOn a `map`, a data structure you will learn later, looking up a key is `O(1)` on average. For text, `text += piece` makes a new string and copies all of it. In a long loop, use `strings.Builder` with `WriteString`.\n\nWhen a costly line is inside a loop, the costs multiply. This program looks for numbers that are in both slices. Line 13 uses `slices.Contains` for every element of `a`. The output is 2, but the work can reach `n × m`.",
        },
        code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	a := []int{1, 2, 3}
	b := []int{3, 4, 1, 9}
	shared := 0
	for _, x := range a {
		if slices.Contains(b, x) {
			shared++
		}
	}
	fmt.Println(shared)
}`,
      },
      {
        title: { id: "Big O lebih rendah tidak selalu lebih cepat", en: "A lower Big O is not always faster" },
        body: {
          id: "Misalkan cara A butuh `2n + 100` langkah dan cara B butuh `n²` langkah. Untuk `n` = 5, A butuh 110 dan B hanya 25. Untuk `n` = 20, A butuh 140 dan B butuh 400.\n\nBig O memberi tahu siapa yang menang saat `n` membesar. Untuk input kecil, konstanta bisa membalik urutannya. Kalau ukurannya pasti kecil, kode yang lebih sederhana sering jadi pilihan yang wajar.",
          en: "Say way A needs `2n + 100` steps and way B needs `n²` steps. For `n` = 5, A needs 110 and B only 25. For `n` = 20, A needs 140 and B needs 400.\n\nBig O tells you who wins as `n` gets bigger. On small inputs, constants can flip the order. When the size is surely small, the simpler code is often a fair choice.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tandai setiap loop, termasuk yang tersembunyi di function bawaan. Tanyakan ukuran mana yang dilewati masing-masing. Jumlahkan bagian berurutan, kalikan bagian bersarang, lalu buang konstanta dan suku yang lebih lambat dari variabel yang sama.\n\nKesalahan umum: menghitung loop yang terlihat saja, dan memakai satu huruf untuk dua ukuran yang berbeda.",
          en: "Mark every loop, including the ones hidden in built-in functions. Ask which size each one walks through. Add parts in sequence, multiply nested parts, then drop constants and slower terms of the same variable.\n\nCommon mistakes: counting only the visible loops, and using one letter for two different sizes.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-big-o-2-add-multiply",
      prompt: {
        id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 6, what is the exact formula, and how does it grow?",
      },
      explanation: {
        id: "Loop pertama berdiri sendiri dan memberi n. Loop bersarang memberi n x n. Keduanya berurutan, jadi dijumlahkan: n² + n, yaitu 42 untuk n = 6, dan O(n²). Kesalahan umum adalah mengalikan ketiga loop menjadi n³.",
        en: "The first loop stands alone and gives n. The nested loops give n x n. They run in sequence, so they add up: n² + n, which is 42 for n = 6, and O(n²). A common mistake is to multiply all three loops into n³.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	for i := 0; i < n; i++ {
		fmt.Println("load", i)
	}
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			fmt.Println("pair", i, j)
		}
	}
}`,
        call: "work(n)",
        n: 6,
        formula: "n^2+n",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "go-big-o-2-two-inputs",
      prompt: {
        id: "a berisi n elemen dan b berisi m elemen. n dan m tidak saling bergantung. Pilih Big O waktu yang paling ketat untuk tiap function.",
        en: "a has n elements and b has m elements. n and m do not depend on each other. Pick the tightest time Big O for each function.",
      },
      code: `package main

import "fmt"

func inSequence(a []int, b []int) {
	for _, x := range a {
		fmt.Println(x)
	}
	for _, y := range b {
		fmt.Println(y)
	}
}

func nested(a []int, b []int) {
	for _, x := range a {
		for _, y := range b {
			fmt.Println(x, y)
		}
	}
}

func main() {}`,
      choices: [
        { prompt: { id: "inSequence", en: "inSequence" }, options: options("O(n)", "O(n + m)", "O(n × m)", "O(n²)") },
        { prompt: { id: "nested", en: "nested" }, options: options("O(n²)", "O(n + m)", "O(n × m)", "O(m)") },
      ],
      explanation: {
        id: "Loop yang berurutan dijumlahkan menjadi O(n + m). Loop bersarang dikalikan menjadi O(n × m). Menulis O(n²) berarti menganggap m sama dengan n, padahal keduanya bisa sangat berbeda.",
        en: "Loops in sequence add up to O(n + m). Nested loops multiply to O(n × m). Writing O(n²) assumes m equals n, while the two can be very different.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-big-o-2-hidden-contains",
      prompt: sizes,
      code: `package main

import "slices"

func countShared(a []int, b []int) int {
	shared := 0
	for _, x := range a {
		if slices.Contains(b, x) {
			shared++
		}
	}
	return shared
}

func main() {}`,
      choices: [{ prompt: { id: "Big O", en: "Big O" }, options: options("O(n)", "O(n + m)", "O(m)", "O(n × m)") }],
      explanation: {
        id: "Hanya ada satu loop yang terlihat, tetapi `slices.Contains(b, x)` adalah loop tersembunyi atas slice b. Untuk setiap dari n elemen, sampai m elemen diperiksa, jadi O(n × m).",
        en: "Only one loop is visible, but `slices.Contains(b, x)` is a hidden loop over the slice b. For each of the n elements, up to m elements are checked, so it is O(n × m).",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-big-o-2-hidden-copy",
      prompt: {
        id: "slices.Clone(items[:k]) membuat slice baru berisi salinan k elemen pertama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "slices.Clone(items[:k]) makes a new slice with copies of the first k elements. Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      explanation: {
        id: "Setiap Clone menyalin i + 1 elemen, jadi total salinan adalah 1, 3, 6, lalu 10. Satu baris di dalam loop bisa bekerja sebanyak n elemen, sehingga total kerjanya O(n²), bukan O(n).",
        en: "Each Clone copies i + 1 elements, so the total copied is 1, 3, 6 and then 10. One line inside a loop can handle up to n elements, so the total work is O(n²), not O(n).",
      },
      task: {
        type: "trace",
        code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	items := []int{4, 7, 1, 8}
	copied := 0
	for i := 0; i < len(items); i++ {
		part := slices.Clone(items[:i+1])
		copied += len(part)
	}
	fmt.Println(copied)
}`,
        checkpoints: [
          { line: 13, visit: 2, variables: ["i", "copied"] },
          { line: 13, visit: 3, variables: ["part", "copied"] },
          { line: 13, visit: 4, variables: ["i", "copied"] },
        ],
      },
    },
    {
      ...base,
      id: "go-big-o-2-small-input",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      explanation: {
        id: "linear melakukan 3n + 60 langkah dan quadratic n² langkah. Di n = 5 yang kuadratik jauh lebih sedikit: 25 melawan 75. Di n = 20 urutannya terbalik: 400 melawan 120. Big O yang lebih rendah menang untuk n besar, belum tentu untuk n kecil.",
        en: "linear does 3n + 60 steps and quadratic does n². At n = 5 the quadratic one does far fewer: 25 against 75. At n = 20 the order flips: 400 against 120. A lower Big O wins for large n, not necessarily for small n.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func linear(n int) int {
	return 3*n + 60
}

func quadratic(n int) int {
	return n * n
}

func main() {
	fmt.Println(linear(5), quadratic(5))
	fmt.Println(linear(20), quadratic(20))
}`,
      },
    },
    {
      ...base,
      id: "go-big-o-2-combined",
      prompt: sizes,
      code: `package main

import "slices"

func score(a []int, b []int) int {
	total := 0
	for _, x := range a {
		for k := 0; k < 50; k++ {
			total += x
		}
	}
	for _, y := range b {
		if slices.Contains(b, y*2) {
			total++
		}
	}
	return total
}

func main() {}`,
      choices: [{ prompt: { id: "Big O", en: "Big O" }, options: options("O(n × m)", "O(n + m)", "O(n + m²)", "O(n × m²)") }],
      explanation: {
        id: "Bagian pertama melakukan 50n langkah, yaitu O(n). Bagian kedua memanggil `slices.Contains` pada b sebanyak m kali, yaitu O(m²). Keduanya berurutan sehingga dijumlahkan, dan tidak ada yang bisa dibuang karena n dan m tidak saling bergantung.",
        en: "The first part does 50n steps, which is O(n). The second part calls `slices.Contains` on b m times, which is O(m²). They run in sequence so they add up, and neither can be dropped because n and m are independent.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-big-o-2-two-sizes-output",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [700, 5],
        (int) => [int(200, 900), int(2, 5)],
        ([n, m]) => ({
          explanation: {
            id: `Tiap baris berisi n + m, n x m, lalu n x n. Di baris pertama, n x m = ${n * m} jauh lebih kecil daripada n² = ${n * n}. Di baris kedua ukurannya ditukar: n + m dan n x m tetap sama, tetapi n² tinggal ${m * m}. Jadi O(n × m) tidak boleh diganti O(n²).`,
            en: `Each line holds n + m, n x m and then n x n. On the first output line, n x m = ${n * m} is far smaller than n² = ${n * n}. On the second the sizes are swapped: n + m and n x m stay the same, but n² is only ${m * m}. So O(n × m) must not be replaced by O(n²).`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func report(n int, m int) {
	fmt.Println(n+m, n*m, n*n)
}

func main() {
	report(${n}, ${m})
	report(${m}, ${n})
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-big-o-2-count-checks",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [5, 0, 2],
        (int) => [int(1, 5), int(0, 3), int(0, 3)],
        ([start, i, j]) => {
          const b = [start, start + 3, start + 6, start + 9];
          return {
            explanation: {
              id: `contains berhenti begitu nilainya ketemu. ${b[i]} ketemu pada perbandingan ke-${i + 1}. 0 tidak ada, jadi keempat elemen diperiksa dan checks menjadi ${i + 5}. ${b[j]} menambah ${j + 1} lagi, menjadi ${i + j + 6}. \`slices.Contains\` bekerja seperti ini. Untuk n target dan m elemen di b, worst case-nya O(n × m), yaitu saat tidak ada target yang ada di b.`,
              en: `contains stops as soon as the value is found. ${b[i]} is found at comparison number ${i + 1}. 0 is missing, so all four elements are checked and checks becomes ${i + 5}. ${b[j]} adds ${j + 1} more, giving ${i + j + 6}. \`slices.Contains\` works like this. With n targets and m elements in b, the worst case is O(n × m), when none of the targets is in b.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

var checks int

func contains(items []int, target int) bool {
	for _, item := range items {
		checks++
		if item == target {
			return true
		}
	}
	return false
}

func main() {
	b := []int{${b.join(", ")}}
	for _, x := range []int{${b[i]}, 0, ${b[j]}} {
		found := contains(b, x)
		fmt.Println(found, checks)
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-big-o-2-growing-contains",
      prompt: {
        id: "seen = append(seen, x) menambahkan x di akhir slice seen. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "seen = append(seen, x) adds x at the end of the slice seen. Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      ...varying(
        [2, 4, 9],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `work menjumlahkan panjang seen sebelum tiap pencarian, yaitu batas atas perbandingan slices.Contains. Jadi work menjadi 0, lalu 1, 3, dan 5. ${a} yang kedua tidak ditambahkan lagi. Biaya slices.Contains mengikuti panjang slice yang dicari. Kalau semua nilai berbeda, seen terus memanjang dan total kerjanya O(n²).`,
            en: `work adds up the length of seen before each search, which is the most comparisons slices.Contains can make. So work becomes 0, then 1, 3 and 5. The second ${a} is not added again. The cost of slices.Contains follows the length of the slice being searched. If all values differ, seen keeps growing and the total work is O(n²).`,
          },
          task: {
            type: "trace",
            code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	items := []int{${a}, ${b}, ${a}, ${c}}
	seen := []int{}
	work := 0
	for _, x := range items {
		work += len(seen)
		if !slices.Contains(seen, x) {
			seen = append(seen, x)
		}
	}
	fmt.Println(work)
}`,
            checkpoints: [
              { line: 15, visit: 2, variables: ["seen", "work"] },
              { line: 13, visit: 3, variables: ["x", "work"] },
              { line: 15, visit: 3, variables: ["seen", "work"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-big-o-2-hidden-call",
      prompt: {
        id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 7, what is the exact formula, and how does it grow?",
      },
      ...varying(
        [5],
        (int) => [int(1, 30)],
        ([tail]) => ({
          explanation: {
            id: `work hanya terlihat punya satu loop atas n, tetapi setiap panggilan pairs(n) mencetak n x n baris. Loop di work mengalikannya menjadi n³, lalu loop terakhir menambah ${tail}. Totalnya n³ + ${tail}, yaitu ${343 + tail} untuk n = 7: O(n³).`,
            en: `work seems to have only one loop over n, but each call to pairs(n) prints n x n lines. The loop in work multiplies that into n³, and the last loop adds ${tail}. The total is n³ + ${tail}, which is ${343 + tail} for n = 7: O(n³).`,
          },
          task: {
            type: "complexity",
            code: `func pairs(n int) {
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			fmt.Println(i, j)
		}
	}
}

func work(n int) {
	for r := 0; r < n; r++ {
		pairs(n)
	}
	for k := 0; k < ${tail}; k++ {
		fmt.Println("end", k)
	}
}`,
            call: "work(n)",
            n: 7,
            formula: `n^3+${tail}`,
            growth: "cubic",
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-big-o-2-slower-term",
      prompt: {
        id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 16, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 16, what is the exact formula, and how does it grow?",
      },
      ...varying(
        [4],
        (int) => [int(2, 30)],
        ([tail]) => ({
          explanation: {
            id: `Bagian pertama memberi n x floor(log n), bagian kedua n², dan loop terakhir ${tail}. Untuk n = 16 hasilnya 64 + 256 + ${tail} = ${320 + tail}. Suku n² tumbuh paling cepat, jadi n log n dan ${tail} dibuang: O(n²).`,
            en: `The first part gives n x floor(log n), the second n², and the last loop ${tail}. For n = 16 that is 64 + 256 + ${tail} = ${320 + tail}. The n² term grows fastest, so n log n and ${tail} are dropped: O(n²).`,
          },
          task: {
            type: "complexity",
            code: `func work(n int) {
	for i := 0; i < n; i++ {
		for size := n; size > 1; size /= 2 {
			fmt.Println(size)
		}
	}
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			fmt.Println(i, j)
		}
	}
	for k := 0; k < ${tail}; k++ {
		fmt.Println("end", k)
	}
}`,
            call: "work(n)",
            n: 16,
            formula: `n*floor(log n)+n^2+${tail}`,
            growth: "quadratic",
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-big-o-2-two-inner-loops",
      prompt: {
        id: "Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 8, what is the exact formula, and how does it grow?",
      },
      ...varying(
        [6],
        (int) => [int(1, 30)],
        ([tail]) => ({
          explanation: {
            id: `Di dalam loop luar ada dua loop yang berurutan, jadi dijumlahkan dulu: n + n = 2n. Baru dikalikan n putaran luar: 2n². Ditambah ${tail}, hasilnya ${128 + tail} untuk n = 8. Itu O(n²), bukan O(n³), karena kedua loop dalam tidak saling bersarang.`,
            en: `Inside the outer loop there are two loops in sequence, so add them first: n + n = 2n. Then multiply by the n outer turns: 2n². Adding ${tail} gives ${128 + tail} for n = 8. That is O(n²), not O(n³), because the two inner loops are not nested in each other.`,
          },
          task: {
            type: "complexity",
            code: `func work(n int) {
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			fmt.Println("left", i, j)
		}
		for k := 0; k < n; k++ {
			fmt.Println("right", i, k)
		}
	}
	for t := 0; t < ${tail}; t++ {
		fmt.Println("end", t)
	}
}`,
            call: "work(n)",
            n: 8,
            formula: `2n^2+${tail}`,
            growth: "quadratic",
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-big-o-2-fixed-size",
      prompt: {
        id: "a adalah slice berisi n elemen. `slices.Contains` bisa memeriksa seluruh slice. Pilih Big O waktu yang paling ketat untuk worst case tiap function.",
        en: "a is a slice of n elements. `slices.Contains` may check the whole slice. Pick the tightest worst case time Big O for each function.",
      },
      code: `package main

import (
	"fmt"
	"slices"
)

func small(a []int) {
	for _, x := range a {
		if slices.Contains([]int{1, 2, 3}, x) {
			fmt.Println(x)
		}
	}
}

func digits(a []int) {
	for k := 0; k < 10; k++ {
		if slices.Contains(a, k) {
			fmt.Println(k)
		}
	}
}

func opposites(a []int) {
	for _, x := range a {
		if slices.Contains(a, -x) {
			fmt.Println(x)
		}
	}
}

func main() {}`,
      choices: ["small", "digits", "opposites"].map((name) => ({
        prompt: { id: name, en: name },
        options: options("O(1)", "O(n)", "O(n²)"),
      })),
      explanation: {
        id: "Biaya `slices.Contains` mengikuti slice yang dicari. Di small slice itu selalu 3 elemen, jadi totalnya O(n). Di digits, pencarian ada di a tetapi hanya 10 kali: 10n, yaitu O(n). Di opposites, pencarian atas a berjalan n kali: O(n²).",
        en: "The cost of `slices.Contains` follows the slice being searched. In small that slice always has 3 elements, so the total is O(n). In digits, the search is in a but runs only 10 times: 10n, which is O(n). In opposites, a search of a runs n times: O(n²).",
      },
      task: { type: "choice", answers: [1, 1, 2] },
    },
    {
      ...base,
      id: "go-big-o-2-move-out",
      prompt: {
        id: "a berisi n elemen dan b berisi m elemen. n dan m tidak saling bergantung. Pilih Big O waktu yang paling ketat untuk tiap function. Anggap satu fmt.Println() berbiaya O(1).",
        en: "a has n elements and b has m elements. n and m do not depend on each other. Pick the tightest time Big O for each function. Treat one fmt.Println() as O(1).",
      },
      code: `package main

import (
	"fmt"
	"slices"
)

func inside(a []int, b []int) {
	for _, x := range a {
		copied := slices.Clone(b)
		fmt.Println(x, len(copied))
	}
}

func before(a []int, b []int) {
	copied := slices.Clone(b)
	for _, x := range a {
		fmt.Println(x, len(copied))
	}
}

func ordered(a []int) {
	slices.Sort(a)
	for _, x := range a {
		fmt.Println(x)
	}
}

func main() {}`,
      choices: [
        { prompt: { id: "inside", en: "inside" }, options: options("O(n)", "O(n + m)", "O(n × m)", "O(m)") },
        { prompt: { id: "before", en: "before" }, options: options("O(n)", "O(n + m)", "O(n × m)", "O(m)") },
        { prompt: { id: "ordered", en: "ordered" }, options: options("O(n)", "O(n log n)", "O(n²)", "O(n² log n)") },
      ],
      explanation: {
        id: "Di inside, b disalin ulang pada setiap putaran: O(n × m). Di before, b disalin sekali lalu a dilewati: O(n + m). Di ordered, slices.Sort berjalan sekali sebelum loop, jadi O(n log n) ditambah O(n), yaitu O(n log n).",
        en: "In inside, b is copied again in every turn: O(n × m). In before, b is copied once and then a is walked: O(n + m). In ordered, slices.Sort runs once before the loop, so O(n log n) plus O(n), which is O(n log n).",
      },
      task: { type: "choice", answers: [2, 1, 1] },
    },
    {
      ...base,
      id: "go-big-o-2-pair-sum",
      prompt: {
        id: "Tulis pairSum(a, b) yang mengembalikan jumlah x * y untuk setiap x di a dan setiap y di b. Jika salah satu slice kosong, kembalikan 0. Usahakan waktunya O(n + m), bukan O(n × m). Petunjuk: (1 + 2) * (3 + 4) sama dengan jumlah keempat hasil kalinya.",
        en: "Write pairSum(a, b), which returns the sum of x * y for every x in a and every y in b. If either slice is empty, return 0. Aim for O(n + m) time, not O(n × m). Hint: (1 + 2) * (3 + 4) equals the sum of all four products.",
      },
      starter: `func pairSum(a []int, b []int) int {
	return 0
}`,
      solution: `func pairSum(a []int, b []int) int {
	sumA := 0
	for _, x := range a {
		sumA += x
	}
	sumB := 0
	for _, y := range b {
		sumB += y
	}
	return sumA * sumB
}`,
      explanation: {
        id: "Setiap x dikalikan dengan semua y, jadi hasilnya sama dengan jumlah a dikali jumlah b. Dua loop berurutan cukup: O(n + m). Loop bersarang juga benar hasilnya, tetapi O(n × m).",
        en: "Every x is multiplied with every y, so the result equals the sum of a times the sum of b. Two loops in sequence are enough: O(n + m). Nested loops also give the right result, but cost O(n × m).",
      },
      task: {
        type: "code",
        tests: [
          { call: "pairSum([]int{2, 2}, []int{5, 6})", expected: "44" },
          { call: "pairSum([]int{7}, []int{1, 1, 1})", expected: "21" },
          { call: "pairSum([]int{}, []int{1, 2})", expected: "0", hidden: true },
          { call: "pairSum([]int{-3, 3}, []int{7, 8})", expected: "0", hidden: true },
          { call: "pairSum([]int{4, 2}, []int{-5})", expected: "-30", hidden: true },
        ],
      },
    },
  ],
};

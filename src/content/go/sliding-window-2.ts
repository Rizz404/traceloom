import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "sliding-window-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const slidingWindow2: LevelContent = {
  lesson: {
    level: "sliding-window-2",
    sections: [
      {
        title: { id: "Ukuran yang berubah", en: "A size that changes" },
        body: {
          id: "Bayangkan kamu mengisi tas sambil berjalan di depan rak. Barang baru terus masuk. Kalau tas terlalu berat, kamu mengeluarkan barang yang paling lama sampai beratnya pas lagi.\n\nVariable window bekerja seperti itu. Ada dua batas: `left` dan `right`. `right` selalu maju satu per satu. `left` maju hanya kalau dibutuhkan. Ukuran window adalah `right - left + 1`.\n\nPakai cara ini untuk mencari subarray terpanjang atau terpendek yang memenuhi sebuah aturan.",
          en: "Imagine filling a bag while walking along a shelf. New items keep going in. When the bag gets too heavy, you take out the oldest items until the weight is fine again.\n\nA variable window works like that. It has two edges: `left` and `right`. `right` always moves one step at a time. `left` moves only when needed. The window size is `right - left + 1`.\n\nUse it to find the longest or shortest subarray that satisfies a rule.",
        },
      },
      {
        title: { id: "Terpanjang dan terpendek", en: "Longest and shortest" },
        body: {
          id: "Untuk mencari yang terpanjang, masukkan elemen kanan, lalu selama window melanggar aturan, buang dari kiri. Setelah window sah, catat panjangnya.\n\nUntuk mencari yang terpendek, masukkan elemen kanan, lalu selama window sudah memenuhi aturan, catat panjangnya dan buang dari kiri. Kita mencoba memperkecil window sampai tidak memenuhi lagi.\n\nPerhatikan posisi pencatatan. Pada yang terpanjang di luar loop `for` bagian dalam. Pada yang terpendek di dalamnya. Loop `for` yang hanya punya kondisi berjalan selama kondisi itu benar.",
          en: "For the longest, add the right element, then while the window breaks the rule, drop from the left. Once the window is valid, record its length.\n\nFor the shortest, add the right element, then while the window already satisfies the rule, record its length and drop from the left. We try to shrink it until it no longer qualifies.\n\nNotice where the length is recorded. For the longest it is outside the inner `for` loop. For the shortest it is inside. A `for` loop with only a condition runs while that condition is true.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Program ini mencari window terpanjang dengan jumlah paling banyak 6. Tiga putaran pertama memasukkan 2, 1, dan 3, sehingga `total` = 6 dan panjangnya 3.\n\nPada putaran keempat masuk 5 dan `total` = 11. Loop di baris 12 sampai 15 membuang 2, lalu 1, lalu 3, sampai `total` = 5. Sekarang `left` = 3 dan panjangnya 1.\n\nPada putaran terakhir masuk 1, `total` = 6, panjangnya 2. Jawaban terbaik tetap 3.",
          en: "This program finds the longest window with a sum of at most 6. The first three turns add 2, 1 and 3, so `total` = 6 and the length is 3.\n\nIn the fourth turn 5 comes in and `total` = 11. The loop on lines 12 to 15 drops 2, then 1, then 3, until `total` = 5. Now `left` = 3 and the length is 1.\n\nIn the last turn 1 comes in, `total` = 6 and the length is 2. The best answer stays 3.",
        },
        code: `package main

import "fmt"

func main() {
	nums := []int{2, 1, 3, 5, 1}
	left := 0
	total := 0
	best := 0
	for right := range len(nums) {
		total += nums[right]
		for total > 6 {
			total -= nums[left]
			left++
		}
		best = max(best, right-left+1)
	}
	fmt.Println(best)
}`,
      },
      {
        title: { id: "Mengapa O(n), dan kapan gagal", en: "Why O(n), and when it fails" },
        body: {
          id: "Ada loop di dalam loop, tetapi `left` hanya bisa naik, paling banyak `n` kali sepanjang program. Jadi total kerjanya O(n). Aturan yang memakai `map` juga bisa O(n) rata-rata.\n\nMetode ini butuh satu sifat: membuang elemen harus selalu membantu. Untuk jumlah, itu berlaku kalau semua angka positif. Kalau ada angka negatif, membuang elemen bisa menaikkan jumlah, sehingga window bisa melewatkan jawaban. Di kasus itu, pakai prefix sum, topik berikutnya.",
          en: "There is a loop inside a loop, but `left` can only go up, at most `n` times over the whole run. So the total work is O(n). Rules that use a `map` can also be O(n) on average.\n\nThe method needs one property: dropping elements must always help. For sums this holds when all numbers are positive. With negative numbers, dropping an element can raise the sum, so the window may miss the answer. In that case use prefix sums, the next topic.",
        },
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Apa aturan window? Apa yang ditambah saat `right` masuk, dan apa yang dibatalkan saat `left` keluar? Di mana panjang dicatat? Apa jawabannya kalau tidak ada window yang memenuhi? Coba juga jawabanmu pada slice kosong dan slice berisi satu elemen.",
          en: "What is the window rule? What is added when `right` enters, and what is undone when `left` leaves? Where is the length recorded? What is the answer when no window qualifies? Also try your answer on an empty slice and a slice with one element.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-sliding-window-2-under-limit",
      prompt: fill,
      explanation: {
        id: "`right` memperbesar window. Kalau `total` melewati 9, loop dalam membuang elemen dari kiri sampai jumlahnya sah lagi. Panjang window adalah `right - left + 1`, dan `best` menyimpan yang terpanjang.",
        en: "`right` grows the window. When `total` goes above 9, the inner loop drops elements from the left until the sum is valid again. The window length is `right - left + 1`, and `best` keeps the longest one.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	nums := []int{4, 2, 1, 7, 1}
	left := 0
	total := 0
	best := 0
	for right := range len(nums) {
		total += nums[right]
		for total > 9 {
			total -= nums[left]
			left++
		}
		best = max(best, right-left+1)
	}
	_ = best
}`,
        checkpoints: [
          { line: 14, visit: 3, variables: ["left", "total", "best"] },
          { line: 14, visit: 4, variables: ["left", "total", "best"] },
          { line: 14, visit: 5, variables: ["left", "total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "go-sliding-window-2-why-linear",
      prompt: {
        id: "Sebuah variable window memakai loop luar untuk `right` dan loop dalam untuk menaikkan `left`. `left` tidak pernah turun dan tidak melewati `right + 1`. Kenapa total waktunya O(n)?",
        en: "A variable window uses an outer loop for `right` and an inner loop that raises `left`. `left` never decreases and never passes `right + 1`. Why is the total time O(n)?",
      },
      choices: [
        {
          prompt: { id: "Alasan", en: "Reason" },
          options: [
            { id: "`left` naik paling banyak n kali sepanjang seluruh program", en: "`left` is raised at most n times over the whole run" },
            { id: "Loop dalam selalu berjalan tepat sekali per `right`", en: "The inner loop always runs exactly once per `right`" },
            { id: "Loop bersarang selalu O(n)", en: "Nested loops are always O(n)" },
            { id: "Loop dalam berjalan paling banyak sekali sepanjang program", en: "The inner loop runs at most once over the whole run" },
          ],
        },
      ],
      explanation: {
        id: "Satu putaran loop luar bisa menjalankan loop dalam berkali-kali, tetapi semua putaran loop dalam berbagi batas yang sama: `left` hanya bisa naik n kali. Jadi totalnya paling banyak n langkah `right` dan n langkah `left`.",
        en: "One turn of the outer loop may run the inner loop many times, but all inner turns share one budget: `left` can only rise n times. So there are at most n steps of `right` and n steps of `left`.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-sliding-window-2-unique",
      prompt: predict,
      explanation: {
        id: "`seen` adalah `map[byte]bool` yang dipakai sebagai set. Saat huruf yang masuk sudah ada di window, huruf di kiri dibuang sampai duplikatnya keluar. Pada \"y\" kedua, \"x\" dan \"y\" pertama dibuang. `text[left:right+1]` adalah isi window, tanpa index akhir.",
        en: "`seen` is a `map[byte]bool` used as a set. When the incoming letter is already in the window, letters on the left are dropped until the duplicate is gone. At the second \"y\", the first \"x\" and \"y\" are dropped. `text[left:right+1]` is the window, without the end index.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	text := "xyzyxw"
	seen := map[byte]bool{}
	left := 0
	for right := range len(text) {
		for seen[text[right]] {
			delete(seen, text[left])
			left++
		}
		seen[text[right]] = true
		fmt.Println(text[left : right+1])
	}
}`,
      },
    },
    {
      ...base,
      id: "go-sliding-window-2-shortest-trace",
      prompt: fill,
      explanation: {
        id: "Di sini loop dalam berjalan selama window masih memenuhi `total >= 8`. Panjangnya dicatat dulu, lalu elemen kiri dibuang untuk mencari window yang lebih pendek. Setelah loop itu selesai, `total` sudah di bawah 8.",
        en: "Here the inner loop runs as long as the window still satisfies `total >= 8`. The length is recorded first, then the left element is dropped to look for a shorter window. After that loop ends, `total` is below 8.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	nums := []int{3, 1, 2, 5, 4}
	left := 0
	total := 0
	best := 99
	for right := range len(nums) {
		total += nums[right]
		for total >= 8 {
			best = min(best, right-left+1)
			total -= nums[left]
			left++
		}
	}
	_ = best
}`,
        checkpoints: [
          { line: 13, visit: 1, variables: ["left", "total", "best"] },
          { line: 13, visit: 2, variables: ["left", "total", "best"] },
          { line: 13, visit: 4, variables: ["left", "total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "go-sliding-window-2-shortest",
      prompt: {
        id: "Semua angka di `nums` adalah positif, jumlah seluruhnya muat di `int`, dan `target` > 0. Tulis `shortestLength(nums []int, target int) int` yang mengembalikan panjang subarray berurutan terpendek dengan jumlah >= `target`. Kalau tidak ada, kembalikan 0. Solusimu harus O(n). Mencoba setiap titik awal akan melewati batas operasi pada input besar.",
        en: "All numbers in `nums` are positive, their total fits in an `int`, and `target` > 0. Write `shortestLength(nums []int, target int) int`, which returns the length of the shortest consecutive subarray with a sum >= `target`. Return 0 when there is none. Your solution must be O(n). Trying every start point will exceed the operation limit on large input.",
      },
      starter: `func shortestLength(nums []int, target int) int {
	return len(nums)
}`,
      solution: `func shortestLength(nums []int, target int) int {
	left := 0
	total := 0
	best := 0
	for right := range len(nums) {
		total += nums[right]
		for total >= target {
			length := right - left + 1
			if best == 0 || length < best {
				best = length
			}
			total -= nums[left]
			left++
		}
	}
	return best
}`,
      explanation: {
        id: "Karena semua angka positif, memperkecil window selalu menurunkan `total`. Jadi begitu window memenuhi `target`, catat panjangnya dan geser `left` selama masih memenuhi. Nilai 0 dipakai sebagai tanda belum ada jawaban.",
        en: "Because all numbers are positive, shrinking the window always lowers `total`. So once a window meets `target`, record its length and move `left` while it still does. The value 0 marks that there is no answer yet.",
      },
      task: {
        type: "code",
        tests: [
          { call: "shortestLength([]int{2, 3, 1, 2, 4, 3}, 7)", expected: "2" },
          { call: "shortestLength([]int{1, 1, 1}, 9)", expected: "0" },
          { call: "shortestLength([]int{}, 3)", expected: "0", hidden: true },
          { call: "shortestLength([]int{5}, 5)", expected: "1", hidden: true },
          { call: "shortestLength([]int{2, 2, 2}, 4)", expected: "2", hidden: true },
          { call: "shortestLength([]int{1, 2, 3}, 6)", expected: "3", hidden: true },
          {
            call: "shortestLength(func() []int { xs := make([]int, 8000); for i := range xs { xs[i] = 1 }; return xs }(), 4000)",
            expected: "4000",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-sliding-window-2-two-kinds",
      prompt: {
        id: "Tulis `longestTwoKinds(items []int) int` yang mengembalikan panjang subarray berurutan terpanjang yang berisi paling banyak dua nilai berbeda. Untuk slice kosong, hasilnya 0.",
        en: "Write `longestTwoKinds(items []int) int`, which returns the length of the longest consecutive subarray holding at most two different values. For an empty slice the result is 0.",
      },
      starter: `func longestTwoKinds(items []int) int {
	return len(items)
}`,
      solution: `func longestTwoKinds(items []int) int {
	counts := map[int]int{}
	left := 0
	best := 0
	for right := range len(items) {
		counts[items[right]]++
		for len(counts) > 2 {
			out := items[left]
			counts[out]--
			if counts[out] == 0 {
				delete(counts, out)
			}
			left++
		}
		best = max(best, right-left+1)
	}
	return best
}`,
      explanation: {
        id: "Sebuah `map` menyimpan berapa kali tiap nilai ada di window. Saat jenisnya menjadi tiga, buang dari kiri dan `delete` key yang jumlahnya turun ke 0. Kalau key tidak dihapus, `len(counts)` tidak pernah berkurang.",
        en: "A `map` stores how often each value is in the window. When there are three kinds, drop from the left and `delete` a key whose count falls to 0. Without that delete, `len(counts)` never goes down.",
      },
      task: {
        type: "code",
        tests: [
          { call: "longestTwoKinds([]int{1, 2, 1, 3, 3})", expected: "3" },
          { call: "longestTwoKinds([]int{4, 4, 4})", expected: "3" },
          { call: "longestTwoKinds([]int{})", expected: "0", hidden: true },
          { call: "longestTwoKinds([]int{7})", expected: "1", hidden: true },
          { call: "longestTwoKinds([]int{1, 2, 3, 2, 2, 3})", expected: "5", hidden: true },
          { call: "longestTwoKinds([]int{-1, 0, -1, 0, 5})", expected: "4", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-sliding-window-2-rising-run",
      prompt: {
        id: `Window ini harus selalu naik: tiap elemen lebih besar dari sebelumnya. Tulis semua output program, satu baris per \`fmt.Println()\`.`,
        en: `This window must always rise: every element is larger than the one before. Write everything the program prints, one line per \`fmt.Println()\`.`,
      },
      ...varying(
        [3, 2, 8, 4],
        (int) => [int(2, 4), int(1, 3), int(5, 9), int(1, 4)],
        ([m, pick, s, t]) => {
          const second = m + pick;
          const nums = [...Array.from({ length: m }, (_, i) => s + 2 * i), ...Array.from({ length: second }, (_, i) => t + 3 * i)];
          return {
            explanation: {
              id: `Saat elemen tidak naik, tidak ada window yang boleh berisi elemen itu bersama elemen sebelumnya. Karena itu \`left\` langsung lompat ke \`right\`, tanpa loop dalam. Ini terjadi sekali, di index ${m}. Bagian naik pertama panjangnya ${m} dan yang kedua ${second}, jadi \`best\` = ${second}.`,
              en: `When an element does not rise, no window may hold it together with the element before it. So \`left\` jumps straight to \`right\`, with no inner loop. This happens once, at index ${m}. The first rising part has length ${m} and the second ${second}, so \`best\` = ${second}.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	nums := []int{${nums.join(", ")}}
	left := 0
	best := 1
	for right := 1; right < len(nums); right++ {
		if nums[right] <= nums[right-1] {
			left = right
		}
		best = max(best, right-left+1)
	}
	fmt.Println(left, best)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-sliding-window-2-count-subarrays",
      prompt: {
        id: `Semua angka positif. Untuk tiap \`right\`, ada \`right - left + 1\` subarray sah yang berakhir di \`right\`. Tulis semua output program, satu baris per \`fmt.Println()\`.`,
        en: `All numbers are positive. For every \`right\` there are \`right - left + 1\` valid subarrays that end at \`right\`. Write everything the program prints, one line per \`fmt.Println()\`.`,
      },
      ...varying(
        [2, 2, 1, 3, 5],
        (int) => [int(2, 3), int(1, 2), int(1, 2), int(3, 5), int(5, 6)],
        ([a, b, c, d, limit]) => {
          const xs = [a, b, c, d];
          const added: number[] = [];
          let from = 0;
          for (let to = 0; to < 4; to++) {
            while (xs.slice(from, to + 1).reduce((x, y) => x + y, 0) > limit) from++;
            added.push(to - from + 1);
          }
          return {
            explanation: {
              id: `Setelah loop dalam, window adalah yang terpanjang dengan jumlah paling banyak ${limit} yang berakhir di \`right\`. Semua akhiran window itu juga sah. Yang ditambahkan berturut-turut adalah ${added.join(", ")}, totalnya ${added.reduce((x, y) => x + y, 0)}. Ini menghitung banyaknya subarray, bukan panjang terpanjang.`,
              en: `After the inner loop, the window is the longest one with a sum of at most ${limit} that ends at \`right\`. Every ending part of that window is valid too. The amounts added are ${added.join(", ")}, ${added.reduce((x, y) => x + y, 0)} in total. This counts subarrays, not the longest length.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	nums := []int{${a}, ${b}, ${c}, ${d}}
	left := 0
	total := 0
	count := 0
	for right := range len(nums) {
		total += nums[right]
		for total > ${limit} {
			total -= nums[left]
			left++
		}
		count += right - left + 1
	}
	fmt.Println(count)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-sliding-window-2-record-early",
      prompt: {
        id: `Program ini ingin mencari window terpanjang yang jumlahnya tidak melewati angka di kondisi loop dalam, tetapi satu baris ada di tempat yang salah. Tulis semua output program, satu baris per \`fmt.Println()\`.`,
        en: `This program wants the longest window whose sum does not exceed the number in the inner loop condition, but one line is in the wrong place. Write everything the program prints, one line per \`fmt.Println()\`.`,
      },
      ...varying(
        [2, 2, 1, 6, 1],
        (int) => [int(1, 2), int(1, 2), int(1, 2), int(6, 9), int(1, 2)],
        ([a, b, c, big, d]) => {
          return {
            explanation: {
              id: `\`best\` dicatat sebelum loop dalam membuang elemen. Saat ${big} masuk, window ${a}, ${b}, ${c}, ${big} berjumlah ${a + b + c + big}, lebih dari ${big}, tetapi panjangnya 4 sudah tercatat. Jawaban yang benar adalah 3. Untuk yang terpanjang, catat setelah window sah lagi.`,
              en: `\`best\` is recorded before the inner loop drops anything. When ${big} comes in, the window ${a}, ${b}, ${c}, ${big} adds up to ${a + b + c + big}, above ${big}, yet its length 4 is already recorded. The right answer is 3. For the longest, record after the window is valid again.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	nums := []int{${a}, ${b}, ${c}, ${big}, ${d}}
	left := 0
	total := 0
	best := 0
	for right := range len(nums) {
		total += nums[right]
		best = max(best, right-left+1)
		for total > ${big} {
			total -= nums[left]
			left++
		}
	}
	fmt.Println(best)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-sliding-window-2-close-values",
      prompt: {
        id: `Slice ini urut naik. Window sah kalau nilai terbesar dikurangi nilai terkecil tidak melewati batas. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `This slice is in ascending order. A window is valid when its largest value minus its smallest one does not exceed the limit. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [5, 4, 2, 2, 5, 5],
        (int) => [int(1, 20), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(5, 6)],
        ([start, g1, g2, g3, g4, limit]) => {
          const nums = [start];
          for (const g of [g1, g2, g3, g4]) nums.push(nums[nums.length - 1] + g);
          const lefts: number[] = [];
          let from = 0;
          for (const value of nums) {
            while (value - nums[from] > limit) from++;
            lefts.push(from);
          }
          return {
            explanation: {
              id: `Karena urut, nilai terkecil window adalah \`nums[left]\` dan yang terbesar \`nums[right]\`, jadi tidak perlu mencarinya. Selama selisihnya lebih dari ${limit}, \`left\` maju. Nilai \`left\` di tiap putaran \`for\` adalah ${lefts.join(", ")}. \`left\` tidak pernah mundur, sehingga totalnya O(n).`,
              en: `Because it is sorted, the smallest value of the window is \`nums[left]\` and the largest is \`nums[right]\`, so there is nothing to search for. While their difference is above ${limit}, \`left\` moves. The values of \`left\` over the turns of the \`for\` loop are ${lefts.join(", ")}. \`left\` never goes back, so the total is O(n).`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

func main() {
	nums := []int{${nums.join(", ")}}
	left := 0
	best := 0
	for right := range len(nums) {
		for nums[right]-nums[left] > ${limit} {
			left++
		}
		gap := nums[right] - nums[left]
		best = max(best, right-left+1)
		_ = gap
	}
	fmt.Println(best)
}`,
              checkpoints: [
                  { line: 14, visit: 3, variables: ["left", "gap", "best"] },
                  { line: 14, visit: 4, variables: ["left", "gap", "best"] },
                  { line: 14, visit: 5, variables: ["left", "gap", "best"] },
                ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-sliding-window-2-two-copies",
      prompt: {
        id: `Program ini mencari window terpendek yang berisi dua angka yang sama dengan nilai pada \`if\`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `This program looks for the shortest window holding two numbers equal to the value in the \`if\`. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [3, 4, 2, 7, 1],
        (int) => [int(1, 3), int(3, 4), int(1, 2), int(7, 9), int(1, 5)],
        ([lead, first, second, t, other]) => {
          const a = lead;
          const b = a + first;
          const c = b + second;
          const nums = Array.from({ length: c + 1 }, (_, i) => (i === a || i === b || i === c ? t : other));
          return {
            explanation: {
              id: `Nilai ${t} ada di index ${a}, ${b}, dan ${c}. Saat ${t} kedua masuk, loop dalam mencatat panjang window lalu membuang dari kiri sampai ${t} pertama keluar, dan \`best\` menjadi ${first + 1}. Saat ${t} ketiga masuk, hal yang sama terjadi lagi dan \`best\` turun menjadi ${second + 1}. Panjang dicatat di dalam loop dalam, sebelum elemen kiri dibuang.`,
              en: `The value ${t} is at indexes ${a}, ${b} and ${c}. When the second ${t} comes in, the inner loop records the window length and drops from the left until the first ${t} leaves, and \`best\` becomes ${first + 1}. When the third ${t} comes in, the same happens again and \`best\` falls to ${second + 1}. The length is recorded inside the inner loop, before the left element is dropped.`,
            },
            task: {
              type: "trace",
              code: `package main

import "fmt"

func main() {
	nums := []int{${nums.join(", ")}}
	left := 0
	count := 0
	best := 99
	for right := range len(nums) {
		if nums[right] == ${t} {
			count++
		}
		for count >= 2 {
			best = min(best, right-left+1)
			if nums[left] == ${t} {
				count--
			}
			left++
		}
	}
	fmt.Println(best)
}`,
              checkpoints: [1, a + 1, b + 1].map((visit) => ({ line: 19, visit, variables: ["left", "count", "best"] })),
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-sliding-window-2-negative",
      prompt: {
        id: `Program ini mencari window terpanjang dengan jumlah paling banyak 8, tetapi ada angka negatif.`,
        en: `This program looks for the longest window with a sum of at most 8, but there is a negative number.`,
      },
      code: `package main

import "fmt"

func main() {
	nums := []int{7, 2, -6}
	left := 0
	total := 0
	best := 0
	for right := range len(nums) {
		total += nums[right]
		for total > 8 {
			total -= nums[left]
			left++
		}
		best = max(best, right-left+1)
	}
	fmt.Println(best)
}`,
      choices: [
        {
          prompt: { id: `Output program`, en: `Program output` },
          options: [
            { id: `1`, en: `1` },
            { id: `2`, en: `2` },
            { id: `3`, en: `3` },
          ],
        },
        {
          prompt: { id: `Panjang subarray terpanjang yang sebenarnya sah`, en: `Length of the longest subarray that is really valid` },
          options: [
            { id: `1`, en: `1` },
            { id: `2`, en: `2` },
            { id: `3`, en: `3` },
          ],
        },
      ],
      explanation: {
        id: `7 dibuang saat jumlahnya 9. Setelah itu -6 masuk dan window 2, -6 panjangnya 2. Padahal seluruhnya berjumlah 3, jadi jawaban benarnya 3. Dengan angka negatif, elemen yang sudah dibuang bisa saja sah lagi nanti.`,
        en: `7 is dropped when the sum is 9. Then -6 comes in and the window 2, -6 has length 2. Yet all three add up to 3, so the right answer is 3. With negative numbers, a dropped element may become valid again later.`,
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-sliding-window-2-shortest-rule",
      prompt: {
        id: `Kamu mencari subarray terpendek yang berisi minimal 5 angka 0. \`zeros\` menghitung angka 0 di window, dan \`right\` menambah elemen satu per satu.`,
        en: `You look for the shortest subarray with at least 5 zeros. \`zeros\` counts the zeros in the window, and \`right\` adds one element at a time.`,
      },
      choices: [
        {
          prompt: { id: `Kondisi loop dalam yang membuang dari kiri`, en: `Condition of the inner loop that drops from the left` },
          options: [
            { id: `zeros < 5`, en: `zeros < 5` },
            { id: `zeros >= 5`, en: `zeros >= 5` },
            { id: `zeros > 5`, en: `zeros > 5` },
          ],
        },
        {
          prompt: { id: `Tempat mencatat panjang window`, en: `Where to record the window length` },
          options: [
            { id: `Setelah loop dalam selesai`, en: `After the inner loop ends` },
            { id: `Di dalam loop dalam, sebelum membuang`, en: `Inside the inner loop, before dropping` },
            { id: `Sebelum loop dalam, untuk setiap \`right\``, en: `Before the inner loop, for every \`right\`` },
          ],
        },
      ],
      explanation: {
        id: `Untuk yang terpendek, window dikecilkan selama masih memenuhi aturan, yaitu \`zeros >= 5\`. Panjangnya dicatat di dalam loop itu sebelum elemen kiri dibuang. Setelah loop selesai, window sudah tidak memenuhi lagi, jadi panjangnya tidak boleh dipakai. Memakai \`>\` akan melewatkan window dengan tepat 5 angka 0.`,
        en: `For the shortest, the window shrinks while it still meets the rule, \`zeros >= 5\`. The length is recorded inside that loop before the left element is dropped. After the loop the window no longer qualifies, so its length must not be used. Using \`>\` would miss windows with exactly 5 zeros.`,
      },
      task: { type: "choice", answers: [1, 1] },
    },
    {
      ...base,
      id: "go-sliding-window-2-flip-zeros",
      prompt: {
        id: `\`nums\` hanya berisi 0 dan 1. Kamu boleh mengubah paling banyak \`k\` angka 0 menjadi 1 (\`k\` >= 0). Tulis \`longestOnes(nums []int, k int) int\` yang mengembalikan panjang deret angka 1 berurutan terpanjang yang bisa didapat. Jangan ubah \`nums\`. Slice kosong menghasilkan 0. Waktunya harus O(n): ada test dengan 10000 angka.`,
        en: `\`nums\` holds only 0s and 1s. You may turn at most \`k\` zeros into ones (\`k\` >= 0). Write \`longestOnes(nums []int, k int) int\`, which returns the length of the longest run of consecutive ones you can get. Do not change \`nums\`. An empty slice gives 0. It must run in O(n): one test has 10000 numbers.`,
      },
      starter: `func longestOnes(nums []int, k int) int {
	return k
}`,
      solution: `func longestOnes(nums []int, k int) int {
	left := 0
	zeros := 0
	best := 0
	for right := range len(nums) {
		if nums[right] == 0 {
			zeros++
		}
		for zeros > k {
			if nums[left] == 0 {
				zeros--
			}
			left++
		}
		best = max(best, right-left+1)
	}
	return best
}`,
      explanation: {
        id: `Soal ini sama dengan mencari window terpanjang yang berisi paling banyak \`k\` angka 0. Tidak ada yang perlu diubah di data. Cukup hitung angka 0 di window, dan buang dari kiri selama jumlahnya lebih dari \`k\`.`,
        en: `This is the same as finding the longest window with at most \`k\` zeros. Nothing in the data needs to change. Just count the zeros in the window, and drop from the left while there are more than \`k\`.`,
      },
      task: {
        type: "code",
        tests: [
          { call: "longestOnes([]int{1, 0, 1, 1, 0, 1}, 1)", expected: "4" },
          { call: "longestOnes([]int{1, 1, 0, 0, 1, 1, 1}, 0)", expected: "3" },
          { call: "longestOnes([]int{}, 2)", expected: "0", hidden: true },
          { call: "longestOnes([]int{0, 0, 0}, 0)", expected: "0", hidden: true },
          { call: "longestOnes([]int{0, 0}, 5)", expected: "2", hidden: true },
          { call: "longestOnes([]int{1, 0, 0, 1, 0, 1, 1}, 2)", expected: "5", hidden: true },
          { call: "longestOnes(func() []int { xs := make([]int, 10000); for i := range xs { xs[i] = 1 }; return xs }(), 0)", expected: "10000", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-sliding-window-2-max-copies",
      prompt: {
        id: `\`longestLimited(items []int, limit int) int\` harus mengembalikan panjang subarray berurutan terpanjang di mana setiap nilai muncul paling banyak \`limit\` kali (\`limit\` >= 1). Slice kosong menghasilkan 0. Kode ini memakai aturan window yang salah. Perbaiki.`,
        en: `\`longestLimited(items []int, limit int) int\` must return the length of the longest consecutive subarray in which every value appears at most \`limit\` times (\`limit\` >= 1). An empty slice gives 0. This code uses the wrong window rule. Fix it.`,
      },
      starter: `func longestLimited(items []int, limit int) int {
	counts := map[int]int{}
	left := 0
	best := 0
	for right := range len(items) {
		counts[items[right]]++
		for len(counts) > limit {
			out := items[left]
			counts[out]--
			if counts[out] == 0 {
				delete(counts, out)
			}
			left++
		}
		best = max(best, right-left+1)
	}
	return best
}`,
      solution: `func longestLimited(items []int, limit int) int {
	counts := map[int]int{}
	left := 0
	best := 0
	for right := range len(items) {
		counts[items[right]]++
		for counts[items[right]] > limit {
			out := items[left]
			counts[out]--
			if counts[out] == 0 {
				delete(counts, out)
			}
			left++
		}
		best = max(best, right-left+1)
	}
	return best
}`,
      explanation: {
        id: `Ukuran \`counts\` adalah banyak nilai yang berbeda, bukan berapa kali satu nilai muncul. Hanya nilai yang baru masuk yang bisa melewati \`limit\`, jadi kondisinya cukup memeriksa hitungan \`items[right]\`, lalu buang dari kiri sampai hitungan itu turun.`,
        en: `The size of \`counts\` is the number of different values, not how often one value appears. Only the value that just came in can pass \`limit\`, so the condition only needs to check the count of \`items[right]\`, then drop from the left until that count falls.`,
      },
      task: {
        type: "code",
        tests: [
          { call: "longestLimited([]int{1, 1, 1, 2}, 2)", expected: "3" },
          { call: "longestLimited([]int{1, 2, 3, 4}, 1)", expected: "4" },
          { call: "longestLimited([]int{}, 2)", expected: "0", hidden: true },
          { call: "longestLimited([]int{5}, 1)", expected: "1", hidden: true },
          { call: "longestLimited([]int{3, 3, 3}, 1)", expected: "1", hidden: true },
          { call: "longestLimited([]int{1, 2, 1, 2, 1, 3}, 2)", expected: "5", hidden: true },
        ],
      },
    },
  ],
};

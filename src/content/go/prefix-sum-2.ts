import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "prefix-sum-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const prefixSum2: LevelContent = {
  lesson: {
    level: "prefix-sum-2",
    sections: [
      {
        title: { id: "Mencari selisih yang pas", en: "Looking for the right difference" },
        body: {
          id: "Kamu mencatat total tabungan setiap hari. Hari ini totalnya 50. Kamu ingin tahu sejak kapan tabunganmu bertambah tepat 20. Jawabannya: cari hari saat totalnya 30.\n\nItu inti prefix sum dengan hash map, yaitu `map` di Go. Jumlah sebuah subarray adalah total sekarang dikurangi total lama. Supaya hasilnya `k`, total lama harus sama dengan `total - k`.\n\nDaripada memeriksa semua total lama satu per satu, simpan mereka di `map`. Pencarian di `map` O(1) rata-rata.",
          en: "You write down your total savings every day. Today the total is 50. You want to know since when you have saved exactly 20. The answer: find a day when the total was 30.\n\nThat is the core of prefix sum with a hash map, which is a `map` in Go. The sum of a subarray is the current total minus an earlier total. For the result to be `k`, the earlier total must equal `total - k`.\n\nInstead of checking every earlier total one by one, store them in a `map`. A `map` lookup is O(1) on average.",
        },
      },
      {
        title: { id: "Apa yang disimpan", en: "What to store" },
        body: {
          id: "Kalau soal meminta banyaknya subarray, simpan berapa kali tiap total muncul. Mulai dengan `map[int]int{0: 1}`, karena sebelum elemen pertama totalnya 0. Membaca key yang tidak ada memberi zero value, yaitu 0.\n\nKalau soal meminta subarray terpanjang, simpan index pertama tiap total. Mulai dengan total 0 di index -1. Di sini 0 adalah index yang sah, jadi pakai comma-ok: `start, ok := first[x]`. `ok` bernilai `true` hanya jika key itu ada.\n\nUrutan di setiap putaran: tambahkan elemen ke `total`, cari `total - k`, baru catat `total`.",
          en: "When the problem asks how many subarrays, store how often each total appeared. Start with `map[int]int{0: 1}`, because the total before the first element is 0. Reading a missing key gives the zero value, which is 0.\n\nWhen it asks for the longest subarray, store the first index of each total. Start with total 0 at index -1. Here 0 is a real index, so use comma-ok: `start, ok := first[x]`. `ok` is `true` only when the key exists.\n\nThe order in every turn: add the element to `total`, look up `total - k`, then record `total`.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Program ini menghitung subarray berjumlah 7. Pada putaran pertama `total` = 3 dan tidak ada total -4, jadi `count` tetap 0.\n\nPada putaran kedua `total` = 7. Total 0 ada sekali, jadi `count` = 1. Itu subarray `{3, 4}`.\n\nPada putaran ketiga `total` = 5 dan total -2 tidak ada. Pada putaran keempat `total` = 14. Total 7 ada sekali, jadi `count` = 2. Itu subarray `{-2, 9}`. Program mencetak 2.",
          en: "This program counts subarrays with sum 7. In the first turn `total` = 3 and there is no total -4, so `count` stays 0.\n\nIn the second turn `total` = 7. Total 0 was seen once, so `count` = 1. That is the subarray `{3, 4}`.\n\nIn the third turn `total` = 5 and there is no total -2. In the fourth turn `total` = 14. Total 7 was seen once, so `count` = 2. That is the subarray `{-2, 9}`. The program prints 2.",
        },
        code: `package main

import "fmt"

func main() {
	nums := []int{3, 4, -2, 9}
	seen := map[int]int{0: 1}
	total := 0
	count := 0
	for _, x := range nums {
		total += x
		count += seen[total-7]
		seen[total]++
	}
	fmt.Println(count)
}`,
      },
      {
        title: { id: "Kenapa tidak pakai sliding window", en: "Why not a sliding window" },
        body: {
          id: "Sliding window menganggap jumlah naik saat window membesar dan turun saat mengecil. Angka negatif merusak anggapan itu. Prefix sum dengan `map` tidak butuh anggapan tersebut, jadi bekerja untuk angka positif, nol, dan negatif.\n\nHarganya memori tambahan O(n) untuk `map`. Waktunya O(n) rata-rata, sedangkan mencoba semua awal dan akhir butuh O(n^2).",
          en: "A sliding window assumes the sum grows when the window grows and drops when it shrinks. Negative numbers break that assumption. Prefix sum with a `map` does not need it, so it works with positive, zero and negative numbers.\n\nThe price is O(n) extra memory for the `map`. The time is O(n) on average, while trying every start and end takes O(n^2).",
        },
      },
      {
        title: { id: "Kesalahan dan daftar periksa", en: "Mistakes and checklist" },
        body: {
          id: "Kesalahan yang sering: lupa entry awal untuk total 0, mencatat `total` sebelum mencari, dan memakai `map[int]bool` saat seharusnya menghitung kemunculan. Kesalahan lain: menulis ke `map` yang masih `nil`, misalnya dari `var seen map[int]int`. Itu membuat panic.\n\nTanyakan: aku butuh jumlah, panjang, atau hanya ada atau tidak? Jawaban itu menentukan value di `map`. Lalu telusuri contoh kecil dengan tangan.",
          en: "Common mistakes: forgetting the starting entry for total 0, recording `total` before looking up, and using a `map[int]bool` when occurrences must be counted. Another one is writing to a `nil` map, such as one from `var seen map[int]int`. That panics.\n\nAsk: do I need a count, a length or just yes or no? That answer decides the value in the `map`. Then trace a small example by hand.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-prefix-sum-2-count-trace",
      prompt: fill,
      explanation: {
        id: "Di setiap putaran, `count` bertambah sebanyak kemunculan `total - 4` yang sudah tersimpan, baru total saat ini dicatat. Pada elemen kedua `total` = 4 dan 0 sudah ada sekali. Pada elemen keempat `total` = 8, dan 4 sudah tercatat dua kali, jadi `count` naik 2.",
        en: "In each turn, `count` grows by how many times `total - 4` is already stored, and only then is the current total recorded. At the second element `total` = 4 and 0 is stored once. At the fourth element `total` = 8, and 4 has been recorded twice, so `count` rises by 2.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	nums := []int{1, 3, 0, 4}
	seen := map[int]int{0: 1}
	total := 0
	count := 0
	for _, x := range nums {
		total += x
		count += seen[total-4]
		seen[total]++
	}
}`,
        checkpoints: [
          { line: 10, visit: 2, variables: ["total", "count"] },
          { line: 10, visit: 3, variables: ["total", "count"] },
          { line: 10, visit: 4, variables: ["total", "count"] },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-zero",
      prompt: {
        id: "Untuk menghitung subarray dengan jumlah `k`, kenapa `seen` diawali dengan `map[int]int{0: 1}`?",
        en: "When counting subarrays with sum `k`, why does `seen` start as `map[int]int{0: 1}`?",
      },
      choices: [
        {
          prompt: { id: "Alasan", en: "Reason" },
          options: [
            { id: "Agar subarray yang mulai dari index 0 ikut terhitung", en: "So subarrays starting at index 0 are counted" },
            { id: "Agar subarray kosong dihitung sebagai jawaban", en: "So the empty subarray is counted as an answer" },
            { id: "Karena membaca `map` kosong membuat panic", en: "Because reading an empty `map` panics" },
            { id: "Agar angka negatif bisa ditangani", en: "So negative numbers can be handled" },
          ],
        },
      ],
      explanation: {
        id: "Sebelum elemen pertama, running total adalah 0. Saat `total` sama dengan `k`, pencarian `total - k` = 0 harus menemukan titik itu. Tanpa entry awal, subarray dari index 0 terlewat. Membaca `map` kosong sendiri aman.",
        en: "Before the first element the running total is 0. When `total` equals `k`, the lookup of `total - k` = 0 has to find that point. Without the starting entry, subarrays from index 0 are missed. Reading an empty `map` is safe by itself.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-prefix-sum-2-zero-sum",
      prompt: predict,
      explanation: {
        id: "Kalau running total yang sama muncul lagi, elemen di antara keduanya berjumlah 0. `first` hanya menyimpan index pertama. Total 4 muncul di index 0 dan 2, sedangkan total 0 pada awalnya disimpan di index -1 dan muncul lagi di index 3 dan 5.",
        en: "When the same running total appears again, the elements in between add up to 0. `first` keeps only the first index. Total 4 appears at indexes 0 and 2, while total 0 is stored at index -1 from the start and appears again at indexes 3 and 5.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	nums := []int{4, 2, -2, -4, 3, -3}
	first := map[int]int{0: -1}
	total := 0
	for i, x := range nums {
		total += x
		if start, ok := first[total]; ok {
			fmt.Println(start+1, i)
		} else {
			first[total] = i
		}
	}
}`,
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-longest-trace",
      prompt: fill,
      explanation: {
        id: "Index hanya disimpan saat `total` belum pernah ada, sehingga jaraknya sepanjang mungkin. Pada `i` = 2, `total` = 4 dan `total - 4` = 0 ada di index -1, jadi panjangnya 3. Pada `i` = 3 panjangnya hanya 2. Pada `i` = 4, `total` = 4 lagi, jadi panjangnya 5.",
        en: "An index is stored only when `total` is new, so the distance is as long as possible. At `i` = 2, `total` = 4 and `total - 4` = 0 sits at index -1, so the length is 3. At `i` = 3 the length is only 2. At `i` = 4, `total` = 4 again, so the length is 5.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	nums := []int{-1, 2, 3, 1, -1}
	first := map[int]int{0: -1}
	total := 0
	best := 0
	for i, x := range nums {
		total += x
		if start, ok := first[total-4]; ok {
			best = max(best, i-start)
		}
		if _, ok := first[total]; !ok {
			first[total] = i
		}
	}
	_ = best
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["total", "best"] },
          { line: 11, visit: 2, variables: ["total", "best"] },
          { line: 11, visit: 3, variables: ["total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-count",
      prompt: {
        id: "Tulis `countSubarrays(nums []int, k int) int` yang mengembalikan banyaknya subarray berurutan dan tidak kosong yang jumlahnya tepat `k`. Angka boleh negatif atau 0, dan semua total muat di `int`. Panjang `nums` paling banyak 8000. Solusimu harus O(n) rata-rata. Mencoba semua pasangan awal dan akhir akan melewati batas operasi pada input besar.",
        en: "Write `countSubarrays(nums []int, k int) int`, which returns how many non-empty consecutive subarrays add up to exactly `k`. Numbers may be negative or 0, and every total fits in an `int`. `nums` has at most 8000 elements. Your solution must be O(n) on average. Trying every pair of start and end will exceed the operation limit on large input.",
      },
      starter: `func countSubarrays(nums []int, k int) int {
	return 0
}`,
      solution: `func countSubarrays(nums []int, k int) int {
	seen := map[int]int{0: 1}
	total := 0
	count := 0
	for _, x := range nums {
		total += x
		count += seen[total-k]
		seen[total]++
	}
	return count
}`,
      explanation: {
        id: "Subarray berjumlah `k` ada setiap kali running total lama sama dengan `total - k`. Simpan berapa kali tiap total muncul, bukan hanya ada atau tidak. Cari dulu, baru catat, supaya subarray kosong tidak terhitung saat `k` = 0.",
        en: "A subarray with sum `k` exists for every earlier running total equal to `total - k`. Store how often each total appeared, not just whether it did. Look up first and record afterwards, so the empty subarray is not counted when `k` = 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countSubarrays([]int{1, 1, 1}, 2)", expected: "2" },
          { call: "countSubarrays([]int{3, 4}, 9)", expected: "0" },
          { call: "countSubarrays([]int{}, 0)", expected: "0", hidden: true },
          { call: "countSubarrays([]int{5}, 5)", expected: "1", hidden: true },
          { call: "countSubarrays([]int{0, 0, 0}, 0)", expected: "6", hidden: true },
          { call: "countSubarrays([]int{1, -1, 1, -1}, -1)", expected: "3", hidden: true },
          {
            call: "countSubarrays(func() []int { a := make([]int, 8000); for i := range a { a[i] = 1 }; return a }(), 4000)",
            expected: "4001",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-balanced",
      prompt: {
        id: "`bits` hanya berisi 0 dan 1. Tulis `longestBalanced(bits []int) int` yang mengembalikan panjang subarray berurutan terpanjang dengan jumlah 0 dan 1 yang sama. Kalau tidak ada, kembalikan 0.",
        en: "`bits` holds only 0 and 1. Write `longestBalanced(bits []int) int`, which returns the length of the longest consecutive subarray with as many 0s as 1s. Return 0 when there is none.",
      },
      starter: `func longestBalanced(bits []int) int {
	return 0
}`,
      solution: `func longestBalanced(bits []int) int {
	first := map[int]int{0: -1}
	total := 0
	best := 0
	for i, bit := range bits {
		if bit == 1 {
			total++
		} else {
			total--
		}
		if start, ok := first[total]; ok {
			best = max(best, i-start)
		} else {
			first[total] = i
		}
	}
	return best
}`,
      explanation: {
        id: "Anggap 0 sebagai -1. Subarray seimbang berarti jumlahnya 0, yaitu running total yang sama muncul dua kali. Simpan index pertama tiap total, dan mulai dengan total 0 di index -1.",
        en: "Treat 0 as -1. A balanced subarray then adds up to 0, meaning the same running total appears twice. Store the first index of each total, and start with total 0 at index -1.",
      },
      task: {
        type: "code",
        tests: [
          { call: "longestBalanced([]int{0, 1, 1})", expected: "2" },
          { call: "longestBalanced([]int{1, 0, 0, 1})", expected: "4" },
          { call: "longestBalanced([]int{})", expected: "0", hidden: true },
          { call: "longestBalanced([]int{0, 0, 0})", expected: "0", hidden: true },
          { call: "longestBalanced([]int{1, 1, 0, 0, 1, 1, 1})", expected: "4", hidden: true },
          { call: "longestBalanced([]int{0, 0, 1, 0, 1, 1})", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-record-order",
      prompt: predict,
      ...varying(
        [6, 3, 3],
        (int) => [int(1, 9), int(1, 9), int(0, 3)],
        ([a, extra, zeros]) => {
          const nums = [a, -a, ...Array<number>(zeros).fill(0), a + extra];
          const right = ((zeros + 2) * (zeros + 1)) / 2;
          return {
            explanation: {
              id: `Yang dicari subarray berjumlah 0, jadi yang dibaca adalah \`early[total]\`. \`right\` membaca dulu baru mencatat, hasilnya ${right}. \`wrong\` mencatat dulu, sehingga di setiap putaran total saat ini menemukan dirinya sendiri. Itu menambah satu subarray kosong per elemen: ${right} + ${nums.length} = ${right + nums.length}.`,
              en: `We look for subarrays with sum 0, so what we read is \`early[total]\`. \`right\` reads first and records afterwards, giving ${right}. \`wrong\` records first, so in every turn the current total finds itself. That adds one empty subarray per element: ${right} + ${nums.length} = ${right + nums.length}.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	nums := []int{${nums.join(", ")}}
	early := map[int]int{0: 1}
	late := map[int]int{0: 1}
	total := 0
	right := 0
	wrong := 0
	for _, x := range nums {
		total += x
		right += early[total]
		early[total]++
		late[total]++
		wrong += late[total]
	}
	fmt.Println(right, wrong)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-prefix-sum-2-set-exists",
      prompt: predict,
      ...varying(
        [3, 5, 4, 2],
        (int) => [int(1, 9), int(1, 9), int(1, 5), int(1, 5)],
        ([b, c, p, q]) => {
          const k = b + c;
          const total = k + p + b + c;
          return {
            explanation: {
              id: `Di index 2, \`total\` = ${total} dan \`total - ${k}\` = ${total - k} sudah ada di \`seen\`, jadi elemen index 1 sampai 2 berjumlah ${k}. Tidak ada putaran lain yang cocok. Kalau pertanyaannya hanya ada atau tidak, \`map[int]bool\` sudah cukup.`,
              en: `At index 2, \`total\` = ${total} and \`total - ${k}\` = ${total - k} is already in \`seen\`, so the elements at index 1 to 2 add up to ${k}. No other turn matches. When the question is only yes or no, a \`map[int]bool\` is enough.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	nums := []int{${k + p}, ${b}, ${c}, ${k + q}}
	seen := map[int]bool{0: true}
	total := 0
	for i, x := range nums {
		total += x
		if seen[total-${k}] {
			fmt.Println(i, total)
		}
		seen[total] = true
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-prefix-sum-2-overwrite",
      prompt: predict,
      ...varying(
        [5, 3, 4],
        (int) => [int(1, 9), int(1, 5), int(1, 4)],
        ([x, extra, zeros]) => {
          const k = x + extra;
          const nums = [x, ...Array<number>(zeros).fill(0), k];
          return {
            explanation: {
              id: `Total ${x} muncul ${zeros + 1} kali. \`first\` menyimpan index pertamanya, yaitu 0, sehingga di akhir panjangnya ${zeros + 1}. \`last\` menimpanya sampai index ${zeros}, sehingga hanya mendapat 1. Untuk subarray terpanjang, jangan timpa index yang sudah ada.`,
              en: `The total ${x} appears ${zeros + 1} times. \`first\` keeps its first index, 0, so at the end the length is ${zeros + 1}. \`last\` overwrites it up to index ${zeros}, so it only gets 1. For the longest subarray, do not overwrite an existing index.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

func main() {
	nums := []int{${nums.join(", ")}}
	first := map[int]int{0: -1}
	last := map[int]int{0: -1}
	total := 0
	a := 0
	b := 0
	for i, x := range nums {
		total += x
		if start, ok := first[total-${k}]; ok {
			a = max(a, i-start)
		}
		if start, ok := last[total-${k}]; ok {
			b = max(b, i-start)
		}
		if _, ok := first[total]; !ok {
			first[total] = i
		}
		last[total] = i
	}
	fmt.Println(a, b)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-prefix-sum-2-odd-count",
      prompt: {
        id: "Program ini menghitung subarray yang berisi tepat 2 angka ganjil. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program counts the subarrays that hold exactly 2 odd numbers. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 0, 9, 3, 1, 2],
        (int) => [int(0, 2), int(0, 1), int(0, 4) * 2 + 1, int(0, 4) * 2 + 1, int(0, 4) * 2 + 1, int(1, 5) * 2],
        ([lead, lastOdd, p, q, r, even]) => {
          const nums = [...[even + 2, even + 4].slice(0, lead), p, even, q, r, lastOdd ? p + 2 : even + 6];
          return {
            explanation: {
              id: `\`x % 2\` bernilai 1 untuk angka ganjil positif, jadi \`total\` adalah banyaknya angka ganjil sejauh ini. Yang ditambahkan ke \`count\` adalah berapa kali \`total - 2\` pernah muncul, bisa lebih dari 1. Di checkpoint kedua, total 1 sudah tercatat dua kali, jadi \`count\` naik 2.`,
              en: `\`x % 2\` is 1 for a positive odd number, so \`total\` is how many odd numbers there are so far. What is added to \`count\` is how often \`total - 2\` has appeared, which can be more than 1. At the second checkpoint the total 1 has been recorded twice, so \`count\` rises by 2.`,
            },
            task: {
              type: "trace",
              code: `package main

func main() {
	nums := []int{${nums.join(", ")}}
	seen := map[int]int{0: 1}
	total := 0
	count := 0
	for _, x := range nums {
		total += x % 2
		count += seen[total-2]
		seen[total]++
	}
}`,
              checkpoints: [
                { line: 10, visit: lead + 3, variables: ["total", "count"] },
                { line: 10, visit: lead + 4, variables: ["total", "count"] },
                { line: 10, visit: lead + 5, variables: ["total", "count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-prefix-sum-2-shortest",
      prompt: {
        id: "Program ini mencari subarray TERPENDEK berjumlah k, jadi \`map\` menyimpan index terakhir tiap total. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program looks for the SHORTEST subarray with sum k, so the \`map\` keeps the last index of each total. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 7, 3, 4],
        (int) => [int(1, 2), int(3, 9), int(3, 9), int(1, 5)],
        ([b, c, d, extra]) => {
          const k = c + d;
          const a = k + extra;
          return {
            explanation: {
              id: `Total ${a} muncul di index 0 dan lagi di index 2, dan yang baru menimpa yang lama. Di index 4, \`total - ${k}\` = ${a}, jadi panjangnya 4 - 2 = 2. Dengan index pertama hasilnya 4, terlalu panjang.`,
              en: `The total ${a} appears at index 0 and again at index 2, and the newer one overwrites the older one. At index 4, \`total - ${k}\` = ${a}, so the length is 4 - 2 = 2. With the first index it would be 4, which is too long.`,
            },
            task: {
              type: "trace",
              code: `package main

func main() {
	nums := []int{${a}, ${b}, ${-b}, ${c}, ${d}}
	last := map[int]int{0: -1}
	total := 0
	best := len(nums) + 1
	for i, x := range nums {
		total += x
		if start, ok := last[total-${k}]; ok {
			best = min(best, i-start)
		}
		last[total] = i
	}
	_ = best
}`,
              checkpoints: [
                { line: 13, visit: 3, variables: ["total", "best"] },
                { line: 13, visit: 4, variables: ["total", "best"] },
                { line: 13, visit: 5, variables: ["total", "best"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-prefix-sum-2-what-to-store",
      prompt: {
        id: "Kamu memakai running total untuk mencari subarray berjumlah \`k\`. Pilih isi paling hemat yang cukup untuk tiap soal.",
        en: "You use a running total to find subarrays with sum \`k\`. Pick the smallest thing that is enough to store for each problem.",
      },
      choices: [
        {
          prompt: { id: "Apakah ada subarray berjumlah \`k\`?", en: "Is there any subarray with sum \`k\`?" },
          options: [
            { id: "\`map[int]bool\` berisi total", en: "A \`map[int]bool\` of totals" },
            { id: "\`map\` dari total ke banyaknya kemunculan", en: "A \`map\` from total to how often it appeared" },
            { id: "\`map\` dari total ke index pertama", en: "A \`map\` from total to its first index" },
            { id: "Satu variabel berisi total sebelumnya", en: "One variable with the previous total" },
          ],
        },
        {
          prompt: { id: "Berapa panjang subarray terpanjang berjumlah \`k\`?", en: "How long is the longest subarray with sum \`k\`?" },
          options: [
            { id: "\`map[int]bool\` berisi total", en: "A \`map[int]bool\` of totals" },
            { id: "\`map\` dari total ke banyaknya kemunculan", en: "A \`map\` from total to how often it appeared" },
            { id: "\`map\` dari total ke index pertama", en: "A \`map\` from total to its first index" },
            { id: "\`map\` dari total ke index terakhir", en: "A \`map\` from total to its last index" },
          ],
        },
      ],
      explanation: {
        id: "Soal ada atau tidak hanya butuh tahu total lama pernah muncul, jadi \`map[int]bool\` cukup. Panjang butuh posisi, dan posisi pertama memberi jarak terjauh. Satu total sebelumnya tidak cukup, karena awal subarray bisa di mana saja.",
        en: "A yes or no problem only needs to know that an earlier total appeared, so a \`map[int]bool\` is enough. A length needs a position, and the first one gives the longest distance. One previous total is not enough, because the subarray can start anywhere.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "go-prefix-sum-2-boundaries",
      prompt: {
        id: "Running total tepat setelah index 0 adalah 8. Setelah index 5 totalnya juga 8, dan setelah index 7 totalnya 19.",
        en: "The running total right after index 0 is 8. After index 5 it is also 8, and after index 7 it is 19.",
      },
      choices: [
        {
          prompt: { id: "Rentang mana yang pasti berjumlah 0?", en: "Which range surely adds up to 0?" },
          options: [
            { id: "Index 0 sampai 5", en: "Index 0 to 5" },
            { id: "Index 1 sampai 5", en: "Index 1 to 5" },
            { id: "Index 0 sampai 4", en: "Index 0 to 4" },
            { id: "Index 1 sampai 4", en: "Index 1 to 4" },
          ],
        },
        {
          prompt: { id: "Berapa jumlah index 6 sampai 7?", en: "What do indexes 6 to 7 add up to?" },
          options: [
            { id: "27", en: "27" },
            { id: "19", en: "19" },
            { id: "11", en: "11" },
          ],
        },
      ],
      explanation: {
        id: "Selisih dua total adalah jumlah elemen SETELAH posisi total lama sampai posisi total baru. 8 - 8 = 0 untuk index 1 sampai 5, dan 19 - 8 = 11 untuk index 6 sampai 7. Kesalahan umum adalah ikut menghitung elemen di posisi total lama.",
        en: "The difference of two totals is the sum of the elements AFTER the earlier position up to the later one. 8 - 8 = 0 for index 1 to 5, and 19 - 8 = 11 for index 6 to 7. The common mistake is to include the element at the earlier position.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "go-prefix-sum-2-longest-code",
      prompt: {
        id: "Tulis \`longestWithSum(nums []int, k int) int\` yang mengembalikan panjang subarray berurutan dan tidak kosong terpanjang yang jumlahnya tepat \`k\`, atau 0 jika tidak ada. Angka boleh negatif atau 0, dan semua total muat di \`int\`. Panjang \`nums\` paling banyak 8000. Solusimu harus O(n) rata-rata.",
        en: "Write \`longestWithSum(nums []int, k int) int\`, which returns the length of the longest non-empty consecutive subarray adding up to exactly \`k\`, or 0 when there is none. Numbers may be negative or 0, and every total fits in an \`int\`. \`nums\` has at most 8000 elements. Your solution must be O(n) on average.",
      },
      starter: `func longestWithSum(nums []int, k int) int {
	return 0
}`,
      solution: `func longestWithSum(nums []int, k int) int {
	first := map[int]int{0: -1}
	total := 0
	best := 0
	for i, x := range nums {
		total += x
		if start, ok := first[total-k]; ok {
			best = max(best, i-start)
		}
		if _, ok := first[total]; !ok {
			first[total] = i
		}
	}
	return best
}`,
      explanation: {
        id: "Simpan index pertama tiap total, mulai dengan total 0 di index -1. Di tiap posisi, cari \`total - k\` dan bandingkan jaraknya. Comma-ok menjaga index yang sudah ada.",
        en: "Store the first index of each total, starting with total 0 at index -1. At each position look up \`total - k\` and compare the distance. Comma-ok keeps an existing index.",
      },
      task: {
        type: "code",
        tests: [
          { call: "longestWithSum([]int{1, 2, 1, 1, 1}, 3)", expected: "3" },
          { call: "longestWithSum([]int{5, 1}, 3)", expected: "0" },
          { call: "longestWithSum([]int{}, 0)", expected: "0", hidden: true },
          { call: "longestWithSum([]int{2, -2, 2, -2}, 0)", expected: "4", hidden: true },
          { call: "longestWithSum([]int{-3, 1, 1, 1}, -1)", expected: "3", hidden: true },
          {
            call: "longestWithSum(func() []int { a := make([]int, 8000); for i := range a { a[i] = 1 }; return a }(), 4000)",
            expected: "4000",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "go-prefix-sum-2-fix-equal-bits",
      prompt: {
        id: "\`bits\` hanya berisi 0 dan 1, paling banyak 8000 elemen. \`countEqual(bits []int) int\` harus mengembalikan BANYAKNYA subarray berurutan dan tidak kosong dengan jumlah 0 dan 1 yang sama. Kode ini menghitung terlalu sedikit. Perbaiki. Solusimu harus O(n) rata-rata.",
        en: "\`bits\` holds only 0 and 1, at most 8000 elements. \`countEqual(bits []int) int\` must return HOW MANY non-empty consecutive subarrays have as many 0s as 1s. This code counts too few. Fix it. Your solution must be O(n) on average.",
      },
      starter: `func countEqual(bits []int) int {
	seen := map[int]bool{0: true}
	total := 0
	count := 0
	for _, bit := range bits {
		if bit == 1 {
			total++
		} else {
			total--
		}
		if seen[total] {
			count++
		}
		seen[total] = true
	}
	return count
}`,
      solution: `func countEqual(bits []int) int {
	seen := map[int]int{0: 1}
	total := 0
	count := 0
	for _, bit := range bits {
		if bit == 1 {
			total++
		} else {
			total--
		}
		count += seen[total]
		seen[total]++
	}
	return count
}`,
      explanation: {
        id: "Setiap kemunculan lama dari total yang sama adalah satu awal subarray yang berbeda. \`map[int]bool\` hanya memberi paling banyak 1 per posisi, jadi simpan banyaknya kemunculan di \`map[int]int\`.",
        en: "Every earlier appearance of the same total is one more possible start. A \`map[int]bool\` gives at most 1 per position, so store the number of appearances in a \`map[int]int\`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countEqual([]int{0, 1, 0, 1})", expected: "4" },
          { call: "countEqual([]int{1, 1, 1})", expected: "0" },
          { call: "countEqual([]int{})", expected: "0", hidden: true },
          { call: "countEqual([]int{1, 0, 1, 0, 1, 0})", expected: "9", hidden: true },
          { call: "countEqual([]int{0, 0, 1, 1})", expected: "2", hidden: true },
          {
            call: "countEqual(func() []int { a := make([]int, 8000); for i := range a { a[i] = i % 2 }; return a }())",
            expected: "16000000",
            hidden: true,
          },
        ],
      },
    },
  ],
};

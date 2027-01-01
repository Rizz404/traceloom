import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "heap-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const helper = {
  id: "heap.Push(h, x) menambah x, heap.Pop(h) membuang dan mengembalikan yang terdepan sebagai any (ubah dengan .(int)), dan (*h)[0] melihatnya. Pada MinHeap, yang terdepan adalah yang terkecil.",
  en: "heap.Push(h, x) adds x, heap.Pop(h) removes and returns the front as any (convert it with .(int)), and (*h)[0] looks at it. In a MinHeap, the front is the smallest.",
};
/** An int heap type for container/heap. `<` makes a min-heap, `>` a max-heap. */
const intHeap = (name: string, before: "<" | ">") => `type ${name} []int

func (h ${name}) Len() int           { return len(h) }
func (h ${name}) Less(i, j int) bool { return h[i] ${before} h[j] }
func (h ${name}) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *${name}) Push(x any)        { *h = append(*h, x.(int)) }

func (h *${name}) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}`;
const header = `package main

import (
	"container/heap"
	"fmt"
)
`;

export const heap2: LevelContent = {
  lesson: {
    level: "heap-2",
    sections: [
      {
        title: { id: "Priority queue di Go", en: "A priority queue in Go" },
        body: {
          id: "Queue biasa melayani yang datang lebih dulu. Priority queue melayani yang paling penting lebih dulu, seperti loket yang mendahulukan penumpang dengan jadwal paling dekat.\n\nPriority queue adalah perilaku: masukkan, lihat yang terdepan, ambil yang terdepan. Heap adalah cara umum untuk membuatnya, dengan push dan pop `O(log n)` dan melihat yang terdepan `O(1)`.\n\nDi Go, package `container/heap` bekerja pada tipe milikmu yang punya lima method: `Len`, `Less`, `Swap`, `Push`, dan `Pop`. Panggil `heap.Push` dan `heap.Pop`, bukan method-nya langsung. `Less` dengan `<` menghasilkan min-heap, dan `heap.Init` menyusun slice yang sudah berisi dalam `O(n)`. Program ini mencetak 2 lalu 5.",
          en: "A normal queue serves whoever came first. A priority queue serves the most important one first, like a counter that puts the passenger with the nearest departure ahead.\n\nA priority queue is a behavior: insert, look at the front, take the front. A heap is the usual way to build it, with push and pop in `O(log n)` and a look at the front in `O(1)`.\n\nIn Go, the `container/heap` package works on your own type with five methods: `Len`, `Less`, `Swap`, `Push` and `Pop`. Call `heap.Push` and `heap.Pop`, not the methods directly. `Less` with `<` gives a min-heap, and `heap.Init` arranges a slice that already has values in `O(n)`. This program prints 2 and then 5.",
        },
        code: `package main

import (
	"container/heap"
	"fmt"
)

type MinHeap []int

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(int)) }

func (h *MinHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func main() {
	waiting := &MinHeap{8, 5, 9}
	heap.Init(waiting)
	heap.Push(waiting, 2)
	fmt.Println(heap.Pop(waiting))
	fmt.Println((*waiting)[0])
}`,
      },
      {
        title: { id: "Pola top K", en: "The top K pattern" },
        body: {
          id: "Untuk menyimpan k angka terbesar, pakai min-heap. Masukkan setiap angka. Begitu ukurannya lebih dari k, buang root, yaitu yang terkecil di antara kandidat.\n\nProgram ini memakai k = 2 untuk angka 6, 2, 9, 4. Isi heap setelah tiap putaran: 6, lalu 2 dan 6, lalu 6 dan 9, lalu tetap 6 dan 9. Baris 28 membuang yang terkecil. Yang dicetak adalah root: 6, 2, 6, 6.\n\nJangan menganggap slice di dalam heap sudah terurut saat kamu mencetak atau melakukan loop. Hanya elemen di index 0 dan `heap.Pop` yang pasti memberi yang terdepan.",
          en: "To keep the k largest numbers, use a min-heap. Push every number. Once the size is more than k, drop the root, which is the smallest of the candidates.\n\nThis program uses k = 2 for the numbers 6, 2, 9, 4. The heap after each turn holds: 6, then 2 and 6, then 6 and 9, then still 6 and 9. Line 28 drops the smallest. What gets printed is the root: 6, 2, 6, 6.\n\nDo not treat the slice inside the heap as sorted when you print or loop over it. Only the element at index 0 and `heap.Pop` are sure to give the front.",
        },
        code: `package main

import (
	"container/heap"
	"fmt"
)

type MinHeap []int

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(int)) }

func (h *MinHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func main() {
	top := &MinHeap{}
	k := 2
	for _, x := range []int{6, 2, 9, 4} {
		heap.Push(top, x)
		if top.Len() > k {
			heap.Pop(top)
		}
		fmt.Println((*top)[0])
	}
}`,
      },
      {
        title: { id: "Max-heap, struct, dan biaya", en: "Max-heap, structs and cost" },
        body: {
          id: "Untuk max-heap, cukup balik `Less` menjadi `h[i] > h[j]`. Sekarang `heap.Pop` mengambil yang terbesar.\n\nUntuk data dengan prioritas, simpan `struct` dan bandingkan field-nya di `Less`, misalnya `priority` dulu, lalu `order` jika prioritasnya sama. Heap tidak menjaga urutan datang sendiri, jadi nomor urut itu yang melakukannya.\n\nTop K dengan heap berukuran k membutuhkan `O(n log k)` waktu dan `O(k)` memori tambahan. Mengurutkan semua angka butuh `O(n log n)`. Kalau k kecil, heap lebih hemat.",
          en: "For a max-heap, just flip `Less` to `h[i] > h[j]`. Now `heap.Pop` takes the largest.\n\nFor data with priorities, store a `struct` and compare its fields in `Less`, such as `priority` first, then `order` when the priorities are equal. A heap does not keep arrival order by itself, so that sequence number does it.\n\nTop K with a heap of size k takes `O(n log k)` time and `O(k)` extra memory. Sorting all numbers takes `O(n log n)`. When k is small, the heap is cheaper.",
        },
        code: `package main

import (
	"container/heap"
	"fmt"
)

type MaxHeap []int

func (h MaxHeap) Len() int           { return len(h) }
func (h MaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h MaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MaxHeap) Push(x any)        { *h = append(*h, x.(int)) }

func (h *MaxHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func main() {
	scores := &MaxHeap{}
	heap.Push(scores, 40)
	heap.Push(scores, 90)
	heap.Push(scores, 70)
	fmt.Println(heap.Pop(scores))
	fmt.Println((*scores)[0])
}`,
      },
      {
        title: { id: "Kapan memakai heap", en: "When to use a heap" },
        body: {
          id: "Petunjuknya: kamu berulang kali butuh yang terkecil atau terbesar, sementara data terus bertambah atau berubah. Contohnya penjadwalan, menggabungkan dua ukuran terkecil berulang kali, atau menyimpan k terbaik.\n\nKesalahan umum: memakai max-heap untuk k terbesar lalu menyimpan semuanya, lupa bahwa `heap.Pop` dan index 0 menyebabkan panic saat heap kosong, dan menganggap isi heap sudah terurut. Untuk hasil terurut, pop satu per satu.",
          en: "The clue: you repeatedly need the smallest or largest item while the data keeps growing or changing. Examples are scheduling, repeatedly combining the two smallest sizes, or keeping the best k.\n\nCommon mistakes: using a max-heap for the k largest and then keeping everything, forgetting that `heap.Pop` and index 0 panic on an empty heap, and assuming the contents are sorted. For sorted results, pop one by one.",
        },
      },
      {
        title: { id: "Coba sendiri", en: "Try it yourself" },
        body: {
          id: "Bayangkan kamu ingin 2 angka terkecil, bukan terbesar. Aturannya dibalik: pakai max-heap berukuran 2, lalu buang root setiap kali isinya menjadi 3. Root sekarang adalah kandidat terburuk, yaitu yang paling besar.\n\nUntuk angka 6, 2, 9, 4, kandidatnya berturut-turut 6, lalu 2 dan 6, lalu tetap 2 dan 6, lalu 2 dan 4.",
          en: "Say you want the 2 smallest numbers instead of the largest. The rule flips: use a max-heap of size 2, and drop the root whenever it holds 3. The root is now the worst candidate, which is the largest one.\n\nFor the numbers 6, 2, 9, 4, the candidates are 6, then 2 and 6, then still 2 and 6, then 2 and 4.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-heap-2-which-heap",
      prompt: {
        id: "Kamu ingin menyimpan k angka terbesar dari aliran n angka, dengan k jauh lebih kecil daripada n. Heap-nya tidak boleh berisi lebih dari k angka setelah tiap angka diproses. Pilih jawaban terbaik.",
        en: "You want to keep the k largest numbers from a stream of n numbers, with k much smaller than n. The heap may hold no more than k numbers after each number is processed. Pick the best answers.",
      },
      choices: [
        { prompt: { id: "Jenis heap", en: "Kind of heap" }, options: options("max-heap", "min-heap") },
        { prompt: { id: "Total waktu worst case", en: "Total worst case time" }, options: options("O(n log k)", "O(k log n)", "O(log k)") },
      ],
      explanation: {
        id: "Yang perlu dibuang adalah angka terkecil di antara yang disimpan, dan min-heap menaruhnya di root. Setiap angka paling banyak memicu satu push dan satu pop pada heap berukuran k, jadi O(n log k).",
        en: "The one to throw away is the smallest of the kept numbers, and a min-heap keeps it at the root. Each number causes at most one push and one pop on a heap of size k, so O(n log k).",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-heap-2-top-two",
      prompt: {
        id: `${helper.id} Program ini menyimpan dua angka terbesar. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `${helper.en} This program keeps the two largest numbers. Fill in the variables right after the given line has run.`,
      },
      explanation: {
        id: "Setelah setiap putaran, heap berisi paling banyak dua angka terbesar sejauh ini, dan (*top)[0] adalah yang lebih kecil. Setelah 4, 2, 7 isinya 4 dan 7. Angka 3 langsung terbuang, lalu 8 mengusir 4.",
        en: "After every turn the heap holds at most the two largest numbers so far, and (*top)[0] is the smaller one. After 4, 2, 7 it holds 4 and 7. The 3 is thrown out at once, then 8 pushes out 4.",
      },
      task: {
        type: "trace",
        code: `package main

import (
	"container/heap"
	"fmt"
)

type MinHeap []int

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(int)) }

func (h *MinHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func main() {
	top := &MinHeap{}
	for _, x := range []int{4, 2, 7, 3, 8} {
		heap.Push(top, x)
		if top.Len() > 2 {
			heap.Pop(top)
		}
		smallest := (*top)[0]
		fmt.Println(smallest)
	}
}`,
        checkpoints: [
          { line: 29, visit: 1, variables: ["x", "smallest"] },
          { line: 29, visit: 3, variables: ["x", "smallest"] },
          { line: 29, visit: 4, variables: ["x", "smallest"] },
          { line: 29, visit: 5, variables: ["x", "smallest"] },
        ],
      },
    },
    {
      ...base,
      id: "go-heap-2-k-largest",
      prompt: {
        id: `${helper.id} Lengkapi kLargest(nums, k) yang mengembalikan slice berisi k angka terbesar, diurutkan dari terbesar. Duplikat dihitung terpisah. nums berisi paling banyak 500 angka. k tidak negatif. Jika k lebih besar daripada panjang nums, kembalikan semua angka. Jika k = 0, kembalikan slice kosong. Jangan ubah nums. MinHeap dengan lima method sudah ada di starter, dan package container/heap bisa dipakai tanpa import.`,
        en: `${helper.en} Complete kLargest(nums, k), which returns a slice of the k largest numbers, ordered from the largest. Duplicates count separately. nums holds at most 500 numbers. k is not negative. If k is larger than the length of nums, return all numbers. If k = 0, return an empty slice. Do not change nums. MinHeap with its five methods is in the starter, and the container/heap package works without an import.`,
      },
      starter: `type MinHeap []int

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(int)) }

func (h *MinHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func kLargest(nums []int, k int) []int {
	return nil
}`,
      solution: `type MinHeap []int

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(int)) }

func (h *MinHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func kLargest(nums []int, k int) []int {
	top := &MinHeap{}
	for _, x := range nums {
		heap.Push(top, x)
		if top.Len() > k {
			heap.Pop(top)
		}
	}
	result := make([]int, top.Len())
	for i := len(result) - 1; i >= 0; i-- {
		result[i] = heap.Pop(top).(int)
	}
	return result
}`,
      explanation: {
        id: "Masukkan setiap angka ke min-heap dan buang root begitu ukurannya melebihi k. Sisanya adalah k terbesar. heap.Pop memberi dari yang terkecil, jadi isi hasilnya dari belakang.",
        en: "Push every number into a min-heap and drop the root once the size exceeds k. What remains are the k largest. heap.Pop gives them from the smallest, so fill the result from the back.",
      },
      task: {
        type: "code",
        tests: [
          { call: "kLargest([]int{6, 2, 9, 4}, 2)", expected: "[]int{9, 6}" },
          { call: "kLargest([]int{5, 5, 1}, 2)", expected: "[]int{5, 5}" },
          { call: "kLargest([]int{}, 3)", expected: "[]int{}", hidden: true },
          { call: "kLargest([]int{7, 1}, 0)", expected: "[]int{}", hidden: true },
          { call: "kLargest([]int{-9, -3, -6}, 10)", expected: "[]int{-3, -6, -9}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-heap-2-jobs",
      prompt: {
        id: `${helper.id} Less di program ini membandingkan priority, lalu order. Tulis semua output program.`,
        en: `${helper.en} The Less method in this program compares priority, then order. Write everything the program prints.`,
      },
      explanation: {
        id: "Angka prioritas kecil keluar lebih dulu, dan seri diputuskan oleh nomor urut. email keluar lebih dulu, lalu alarm masuk dengan prioritas 2 dan mendahului print serta scan.",
        en: "A smaller priority number leaves first, and ties are broken by the sequence number. email leaves first, then alarm arrives with priority 2 and goes ahead of print and scan.",
      },
      task: {
        type: "output",
        code: `package main

import (
	"container/heap"
	"fmt"
)

type Job struct {
	priority int
	order    int
	name     string
}

type Jobs []Job

func (j Jobs) Len() int { return len(j) }
func (j Jobs) Less(a, b int) bool {
	if j[a].priority != j[b].priority {
		return j[a].priority < j[b].priority
	}
	return j[a].order < j[b].order
}
func (j Jobs) Swap(a, b int) { j[a], j[b] = j[b], j[a] }
func (j *Jobs) Push(x any)   { *j = append(*j, x.(Job)) }

func (j *Jobs) Pop() any {
	old := *j
	last := old[len(old)-1]
	*j = old[:len(old)-1]
	return last
}

func main() {
	jobs := &Jobs{}
	heap.Push(jobs, Job{4, 1, "print"})
	heap.Push(jobs, Job{2, 2, "email"})
	heap.Push(jobs, Job{4, 3, "scan"})
	fmt.Println(heap.Pop(jobs).(Job).name)
	heap.Push(jobs, Job{2, 4, "alarm"})
	for jobs.Len() > 0 {
		fmt.Println(heap.Pop(jobs).(Job).name)
	}
}`,
      },
    },
    {
      ...base,
      id: "go-heap-2-merge-cost",
      prompt: {
        id: `${helper.id} Menggabungkan dua file berbiaya jumlah ukurannya, dan hasilnya adalah file baru sebesar itu. Lengkapi mergeCost(sizes) yang mengembalikan total biaya minimum untuk menggabungkan semua file menjadi satu. Ada paling banyak 500 file. Ukuran bernilai positif, dan total biayanya muat dalam int. Untuk nol atau satu file, biayanya 0. Jangan ubah sizes. MinHeap sudah ada di starter, dan package container/heap bisa dipakai tanpa import.`,
        en: `${helper.en} Merging two files costs the sum of their sizes, and the result is a new file of that size. Complete mergeCost(sizes), which returns the minimum total cost to merge all files into one. There are at most 500 files. Sizes are positive, and the total cost fits in an int. With zero or one file, the cost is 0. Do not change sizes. MinHeap is in the starter, and the container/heap package works without an import.`,
      },
      starter: `type MinHeap []int

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(int)) }

func (h *MinHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func mergeCost(sizes []int) int {
	return 0
}`,
      solution: `type MinHeap []int

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(int)) }

func (h *MinHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func mergeCost(sizes []int) int {
	files := &MinHeap{}
	for _, size := range sizes {
		heap.Push(files, size)
	}
	total := 0
	for files.Len() > 1 {
		merged := heap.Pop(files).(int) + heap.Pop(files).(int)
		total += merged
		heap.Push(files, merged)
	}
	return total
}`,
      explanation: {
        id: "Selalu gabungkan dua file terkecil yang ada saat itu, termasuk file hasil gabungan. Mengurutkan sekali di awal lalu menggabungkan dari kiri salah, karena file hasil bisa lebih besar daripada file yang tersisa.",
        en: "Always merge the two smallest files that exist at that moment, merged files included. Sorting once and merging from the left is wrong, because a merged file can be larger than the files still waiting.",
      },
      task: {
        type: "code",
        tests: [
          { call: "mergeCost([]int{2, 3, 4, 5})", expected: "28" },
          { call: "mergeCost([]int{15, 25})", expected: "40" },
          { call: "mergeCost([]int{})", expected: "0", hidden: true },
          { call: "mergeCost([]int{9})", expected: "0", hidden: true },
          { call: "mergeCost([]int{6, 6, 6, 6})", expected: "48", hidden: true },
          { call: "mergeCost([]int{9, 1, 7, 2, 8})", expected: "57", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-heap-2-costs",
      prompt: {
        id: "Priority queue berisi n elemen. Bandingkan dua cara menyimpannya: slice tanpa urutan (append di akhir, cari minimum dengan memeriksa semua) dan min-heap. Pilih biaya worst case mengambil dan membuang minimum.",
        en: "A priority queue holds n elements. Compare two ways to store it: an unordered slice (append at the end, find the minimum by checking everything) and a min-heap. Pick the worst case cost of taking out the minimum.",
      },
      choices: [
        { prompt: { id: "Slice tanpa urutan", en: "Unordered slice" }, options: options("O(1)", "O(log n)", "O(n)") },
        { prompt: { id: "Min-heap", en: "Min-heap" }, options: options("O(1)", "O(log n)", "O(n)") },
      ],
      explanation: {
        id: "Slice tanpa urutan harus memeriksa semua elemen untuk menemukan minimum, seperti slices.Min(items). Heap sudah tahu minimum ada di root, tetapi membuangnya butuh memperbaiki satu jalur setinggi log n. Melihat saja tanpa membuang baru O(1).",
        en: "An unordered slice has to check every element to find the minimum, as slices.Min(items) does. A heap already has it at the root, but removing it means repairing one path of height log n. Only looking without removing is O(1).",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "go-heap-2-max-order",
      prompt: {
        id: `${helper.id} Pada MaxHeap, yang terdepan adalah yang terbesar. Tulis semua output program.`,
        en: `${helper.en} In a MaxHeap, the front is the largest. Write everything the program prints.`,
      },
      ...varying(
        [70, 5],
        (int) => [int(61, 80), int(1, 5)],
        ([a, p]) => ({
          explanation: {
            id: `Pop pertama memberi ${a + 2 * p}. Setelah itu ${a + 3 * p} masuk, sehingga Pop kedua lebih besar daripada yang pertama. Heap hanya menjawab siapa yang terbesar di antara isi saat ini.`,
            en: `The first Pop gives ${a + 2 * p}. Then ${a + 3 * p} arrives, so the second Pop is larger than the first. A heap only answers who is the largest among what it holds now.`,
          },
          task: {
            type: "output",
            code: `${header}
${intHeap("MaxHeap", ">")}

func main() {
	h := &MaxHeap{}
	heap.Push(h, ${a})
	heap.Push(h, ${a + 2 * p})
	heap.Push(h, ${a + p})
	fmt.Println(heap.Pop(h))
	heap.Push(h, ${a + 3 * p})
	fmt.Println(heap.Pop(h))
	fmt.Println((*h)[0])
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-heap-2-cancel",
      prompt: {
        id: `${helper.id} Mengeluarkan angka dari tengah heap sulit, jadi angka yang batal hanya dicatat di cancelled. Tulis semua output program.`,
        en: `${helper.en} Taking a number out of the middle of a heap is hard, so a cancelled number is only written down in cancelled. Write everything the program prints.`,
      },
      ...varying(
        [7, 2],
        (int) => [int(1, 9), int(1, 5)],
        ([a, g]) => ({
          explanation: {
            id: `cancelled hanya diperiksa di dalam loop, jadi pop pertama tetap mencetak ${a} walaupun sudah batal. Melihat root tidak membuang apa pun, jadi ${a + g} muncul lagi di loop. ${a + 2 * g} baru dibuang saat di-pop dan tidak dicetak.`,
            en: `cancelled is only checked inside the loop, so the first pop still prints ${a} although it is cancelled. Looking at the root removes nothing, so ${a + g} appears again in the loop. ${a + 2 * g} is only thrown away when the loop pops it, and it is not printed.`,
          },
          task: {
            type: "output",
            code: `${header}
${intHeap("MinHeap", "<")}

func main() {
	h := &MinHeap{}
	for _, x := range []int{${a + 2 * g}, ${a}, ${a + g}, ${a + 3 * g}} {
		heap.Push(h, x)
	}
	cancelled := map[int]bool{${a}: true, ${a + 2 * g}: true}
	fmt.Println(heap.Pop(h))
	fmt.Println((*h)[0])
	for h.Len() > 0 {
		x := heap.Pop(h).(int)
		if !cancelled[x] {
			fmt.Println(x)
		}
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-heap-2-closest-first",
      prompt: {
        id: `${helper.id} Di program ini setiap isi heap adalah Item, dan Less membandingkan dist, lalu value. Tulis semua output program.`,
        en: `${helper.en} In this program every item in the heap is an Item, and Less compares dist, then value. Write everything the program prints.`,
      },
      ...varying(
        [40, 1],
        (int) => [int(20, 60), int(1, 4)],
        ([t, g]) => ({
          explanation: {
            id: `Yang keluar lebih dulu adalah dist terkecil ke ${t}, bukan value terkecil. ${t - 2 * g} dan ${t + 2 * g} sama jauhnya, jadi value yang menentukan dan ${t - 2 * g} keluar dulu, walaupun ${t + 2 * g} masuk lebih dulu.`,
            en: `The smallest dist to ${t} leaves first, not the smallest value. ${t - 2 * g} and ${t + 2 * g} are equally far, so value decides and ${t - 2 * g} leaves first, although ${t + 2 * g} arrived earlier.`,
          },
          task: {
            type: "output",
            code: `${header}
type Item struct {
	dist  int
	value int
}

type Items []Item

func (s Items) Len() int { return len(s) }
func (s Items) Less(a, b int) bool {
	if s[a].dist != s[b].dist {
		return s[a].dist < s[b].dist
	}
	return s[a].value < s[b].value
}
func (s Items) Swap(a, b int) { s[a], s[b] = s[b], s[a] }
func (s *Items) Push(x any)   { *s = append(*s, x.(Item)) }

func (s *Items) Pop() any {
	old := *s
	last := old[len(old)-1]
	*s = old[:len(old)-1]
	return last
}

func main() {
	items := &Items{}
	for _, x := range []int{${t + 3 * g}, ${t + 2 * g}, ${t - 2 * g}, ${t - g}} {
		heap.Push(items, Item{max(x-${t}, ${t}-x), x})
	}
	for items.Len() > 0 {
		fmt.Println(heap.Pop(items).(Item).value)
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-heap-2-smash",
      prompt: {
        id: `${helper.id} Program ini memakai MaxHeap dan berulang kali mengadu dua batu terberat, dan sisanya dikembalikan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `${helper.en} This program uses a MaxHeap, keeps smashing the two heaviest stones together and puts back what is left. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [2, 1, 3, 13],
        (int) => [int(1, 3), int(1, 3), int(1, 3), int(13, 18)],
        ([f, extra, g, big]) => {
          const d = f + extra;
          const c = d + f + g;
          return {
            explanation: {
              id: `Putaran pertama mengambil ${big + d} dan ${big}, lalu mengembalikan ${d}. Putaran kedua mengambil ${c} dan sisa ${d} itu, bukan batu awal ${f}. Jadi hasil yang dikembalikan ikut bersaing di putaran berikutnya.`,
              en: `The first round takes ${big + d} and ${big} and puts back ${d}. The second round takes ${c} and that leftover ${d}, not the original stone ${f}. So what is put back competes in later rounds.`,
            },
            task: {
              type: "trace",
              code: `${header}
${intHeap("MaxHeap", ">")}

func main() {
	h := &MaxHeap{}
	for _, s := range []int{${c}, ${big}, ${f}, ${big + d}} {
		heap.Push(h, s)
	}
	for h.Len() > 1 {
		y := heap.Pop(h).(int)
		x := heap.Pop(h).(int)
		if y > x {
			heap.Push(h, y-x)
		}
		count := len(*h)
		fmt.Println(count)
	}
}`,
              checkpoints: [
                { line: 33, visit: 1, variables: ["y", "x", "count"] },
                { line: 33, visit: 2, variables: ["y", "x", "count"] },
                { line: 33, visit: 3, variables: ["y", "x", "count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-heap-2-double-smallest",
      prompt: {
        id: `${helper.id} Tiga kali, program mengambil angka terkecil dan memasukkannya lagi dengan nilai dua kali lipat. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `${helper.en} Three times, the program takes the smallest number and puts it back doubled. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [3, 2, 5],
        (int) => [int(3, 7), int(1, 5), int(1, 5)],
        ([a, e, f]) => {
          const b = 2 * a + e;
          const c = 4 * a + f;
          return {
            explanation: {
              id: `${a} menjadi ${2 * a} dan masih yang terkecil, jadi diambil lagi dan menjadi ${4 * a}. Baru setelah itu ${b} menjadi yang terkecil. Angka yang dimasukkan lagi ditempatkan menurut nilai barunya.`,
              en: `${a} becomes ${2 * a} and is still the smallest, so it is taken again and becomes ${4 * a}. Only then is ${b} the smallest. A number that is put back is placed by its new value.`,
            },
            task: {
              type: "trace",
              code: `${header}
${intHeap("MinHeap", "<")}

func main() {
	h := &MinHeap{${c}, ${a}, ${b}}
	heap.Init(h)
	for i := 0; i < 3; i++ {
		taken := heap.Pop(h).(int)
		heap.Push(h, taken*2)
		smallest := (*h)[0]
		fmt.Println(smallest)
	}
}`,
              checkpoints: [
                { line: 28, visit: 1, variables: ["taken", "smallest"] },
                { line: 28, visit: 2, variables: ["taken", "smallest"] },
                { line: 28, visit: 3, variables: ["taken", "smallest"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-heap-2-tie-order",
      prompt: {
        id: "Less pada heap tugas hanya membandingkan priority: j[a].priority < j[b].priority. Di-push berurutan: write (2), email (2), call (1). Lalu semua di-pop. Jawab dua pertanyaan ini.",
        en: "The Less method of a job heap compares priority only: j[a].priority < j[b].priority. Pushed in this order: write (2), email (2), call (1). Then everything is popped. Answer these two questions.",
      },
      choices: [
        {
          prompt: { id: "Apa yang dijamin tentang urutan keluarnya?", en: "What is guaranteed about the order they leave?" },
          options: [
            {
              id: "call lebih dulu, urutan write dan email tidak dijamin",
              en: "call first, the order of write and email is not guaranteed",
            },
            { id: "call, email, write karena urutan abjad", en: "call, email, write by alphabetical order" },
            { id: "call, write, email", en: "call, write, email" },
          ],
        },
        {
          prompt: {
            id: "Apa yang membuat tugas dengan priority sama keluar sesuai urutan datang?",
            en: "What makes jobs with equal priority leave in arrival order?",
          },
          options: [
            { id: "Memanggil heap.Init sebelum setiap Pop", en: "Calling heap.Init before every Pop" },
            { id: "Menyimpan nomor urut di struct dan membandingkannya di Less saat priority sama", en: "Storing a sequence number in the struct and comparing it in Less when priorities are equal" },
            { id: "Mengganti < menjadi <= di Less", en: "Changing < to <= in Less" },
          ],
        },
      ],
      explanation: {
        id: "Heap tidak mengingat siapa yang datang lebih dulu, dan nama tidak dibandingkan sama sekali. Urutan datang hanya terjaga kalau disimpan sebagai data dan ikut dibandingkan.",
        en: "A heap does not remember who came first, and names are not compared at all. Arrival order is only kept when it is stored as data and compared.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "go-heap-2-when",
      prompt: {
        id: "Heap tidak selalu pilihan terbaik. Jawab dua pertanyaan ini.",
        en: "A heap is not always the best choice. Answer these two questions.",
      },
      choices: [
        {
          prompt: { id: "Tugas mana yang paling cocok memakai heap?", en: "Which task fits a heap best?" },
          options: [
            { id: "Membaca elemen ke-i berkali-kali", en: "Reading element i many times" },
            { id: "Membuang angka duplikat", en: "Removing duplicate numbers" },
            {
              id: "Berulang kali mengirim paket paling mendesak sementara paket baru terus masuk",
              en: "Sending the most urgent parcel again and again while new parcels keep coming in",
            },
          ],
        },
        {
          prompt: {
            id: "n angka sudah lengkap dan tidak berubah. Kamu hanya perlu yang terkecil, satu kali. Mana yang paling murah?",
            en: "All n numbers are known and do not change. You need only the smallest, once. Which is cheapest?",
          },
          options: [
            { id: "slices.Sort(nums), lalu ambil nums[0]", en: "slices.Sort(nums), then take nums[0]" },
            { id: "slices.Min(nums), yang memeriksa setiap angka sekali", en: "slices.Min(nums), which checks every number once" },
            { id: "heap.Push satu per satu, lalu baca index 0", en: "heap.Push them one by one, then read index 0" },
          ],
        },
      ],
      explanation: {
        id: "Heap berguna saat yang terdepan dibutuhkan berulang kali dan datanya terus berubah. Untuk satu minimum dari data tetap, slices.Min cukup dengan O(n). heap.Push satu per satu dan mengurutkan sama-sama O(n log n).",
        en: "A heap pays off when the front item is needed again and again while the data keeps changing. For one minimum of fixed data, slices.Min is enough at O(n). Pushing one by one and sorting both cost O(n log n).",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "go-heap-2-fix-kth",
      prompt: {
        id: `${helper.id} kthStream(nums, k) harus mengembalikan, untuk setiap angka, angka terbesar ke-k di antara angka sejauh ini, atau -1 jika belum ada k angka. Angka tidak negatif, nums berisi paling banyak 500 angka, k minimal 1, dan duplikat dihitung terpisah. Temukan dan perbaiki bug-nya. Package container/heap bisa dipakai tanpa import.`,
        en: `${helper.en} kthStream(nums, k) should return, for every number, the k-th largest among the numbers so far, or -1 while there are fewer than k. Numbers are not negative, nums holds at most 500 numbers, k is at least 1, and duplicates count separately. Find and fix the bug. The container/heap package works without an import.`,
      },
      starter: `${intHeap("TopHeap", "<")}

func kthStream(nums []int, k int) []int {
	top := &TopHeap{}
	result := []int{}
	for _, x := range nums {
		if top.Len() == k {
			heap.Pop(top)
		}
		heap.Push(top, x)
		if top.Len() == k {
			result = append(result, (*top)[0])
		} else {
			result = append(result, -1)
		}
	}
	return result
}`,
      solution: `${intHeap("TopHeap", "<")}

func kthStream(nums []int, k int) []int {
	top := &TopHeap{}
	result := []int{}
	for _, x := range nums {
		heap.Push(top, x)
		if top.Len() > k {
			heap.Pop(top)
		}
		if top.Len() == k {
			result = append(result, (*top)[0])
		} else {
			result = append(result, -1)
		}
	}
	return result
}`,
      explanation: {
        id: "Kode awal membuang root sebelum melihat angka baru, jadi kandidat bagus hilang walaupun angka barunya lebih kecil. Push dulu, lalu Pop jika ukurannya lebih dari k, sehingga yang terbuang selalu yang terkecil dari semua kandidat.",
        en: "The starting code drops the root before looking at the new number, so a good candidate is lost even when the new number is smaller. Push first, then Pop when the size is more than k, so the one thrown out is always the smallest of all candidates.",
      },
      task: {
        type: "code",
        tests: [
          { call: "kthStream([]int{5, 8, 2, 6}, 2)", expected: "[]int{-1, 5, 5, 6}" },
          { call: "kthStream([]int{4, 7, 7, 1}, 2)", expected: "[]int{-1, 4, 7, 7}" },
          { call: "kthStream([]int{}, 3)", expected: "[]int{}", hidden: true },
          { call: "kthStream([]int{2, 6}, 5)", expected: "[]int{-1, -1}", hidden: true },
          { call: "kthStream([]int{6, 2, 9}, 1)", expected: "[]int{6, 6, 9}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-heap-2-rooms",
      prompt: {
        id: `${helper.id} Setiap rapat ditulis {mulai, selesai} dengan mulai < selesai, dan ada paling banyak 500 rapat. Lengkapi minRooms(meetings) yang mengembalikan banyaknya ruang minimum agar tidak ada dua rapat berbarengan di satu ruang. Ruang bisa dipakai lagi tepat saat rapatnya selesai. Tanpa rapat, hasilnya 0. Jangan ubah meetings. Petunjuk: urutkan salinan dari slices.Clone(meetings) dengan slices.SortFunc menurut waktu mulai, lalu simpan waktu selesai di MinHeap. Package container/heap dan slices bisa dipakai tanpa import.`,
        en: `${helper.en} Every meeting is written {start, end} with start < end, and there are at most 500 meetings. Complete minRooms(meetings), which returns the smallest number of rooms so that no two meetings overlap in one room. A room can be used again exactly when its meeting ends. With no meetings, the result is 0. Do not change meetings. Hint: sort a copy from slices.Clone(meetings) by start time with slices.SortFunc, then keep the end times in a MinHeap. The container/heap and slices packages work without an import.`,
      },
      starter: `${intHeap("MinHeap", "<")}

func minRooms(meetings [][]int) int {
	return 0
}`,
      solution: `${intHeap("MinHeap", "<")}

func minRooms(meetings [][]int) int {
	byStart := slices.Clone(meetings)
	slices.SortFunc(byStart, func(a, b []int) int { return a[0] - b[0] })
	ends := &MinHeap{}
	for _, meeting := range byStart {
		if ends.Len() > 0 && (*ends)[0] <= meeting[0] {
			heap.Pop(ends)
		}
		heap.Push(ends, meeting[1])
	}
	return ends.Len()
}`,
      explanation: {
        id: "Ruang yang paling cepat kosong ada di (*ends)[0]. Jika sudah kosong saat rapat mulai, pakai lagi: Pop lalu Push waktu selesai baru. Jika belum, tidak ada ruang lain yang kosong, jadi tambah ruang. Ukuran heap adalah jumlah ruang.",
        en: "The room that becomes free first is at (*ends)[0]. If it is free when the meeting starts, reuse it: Pop, then Push the new end time. If not, no other room is free either, so add a room. The heap size is the number of rooms.",
      },
      task: {
        type: "code",
        tests: [
          { call: "minRooms([][]int{{0, 40}, {5, 15}, {20, 30}})", expected: "2" },
          { call: "minRooms([][]int{{2, 5}, {5, 8}})", expected: "1" },
          { call: "minRooms([][]int{})", expected: "0", hidden: true },
          { call: "minRooms([][]int{{2, 9}, {3, 8}, {4, 7}})", expected: "3", hidden: true },
          { call: "minRooms([][]int{{10, 12}, {1, 3}, {2, 4}})", expected: "2", hidden: true },
          { call: "minRooms([][]int{{1, 10}, {2, 3}, {4, 5}, {6, 7}})", expected: "2", hidden: true },
          { call: "minRooms([][]int{{14, 18}, {11, 15}, {10, 13}, {16, 17}})", expected: "2", hidden: true },
        ],
      },
    },
  ],
};

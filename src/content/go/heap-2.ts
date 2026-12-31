import type { LevelContent } from "../types";

const base = { version: 1, level: "heap-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const helper = {
  id: "heap.Push(h, x) menambah x, heap.Pop(h) membuang dan mengembalikan yang terdepan sebagai any (ubah dengan .(int)), dan (*h)[0] melihatnya. Pada MinHeap, yang terdepan adalah yang terkecil.",
  en: "heap.Push(h, x) adds x, heap.Pop(h) removes and returns the front as any (convert it with .(int)), and (*h)[0] looks at it. In a MinHeap, the front is the smallest.",
};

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
  ],
};

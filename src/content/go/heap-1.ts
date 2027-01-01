import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "heap-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const popRules = {
  id: "Elemen terakhir dipindah ke root, lalu selama ia lebih besar daripada anak terkecilnya, tukar dengan anak itu. Jika kedua anak sama, pilih anak kiri.",
  en: "The last element moves to the root, then while it is larger than its smallest child, swap it with that child. If both children are equal, pick the left one.",
};
const popHelper = `// Dipakai oleh test, jangan diubah. Used by the tests, do not change.
func popThenShow(values []int) string {
	heap := slices.Clone(values)
	top, ok := popMin(&heap)
	return fmt.Sprint(top, ok, heap)
}`;

export const heap1: LevelContent = {
  lesson: {
    level: "heap-1",
    sections: [
      {
        title: { id: "Yang terkecil selalu di atas", en: "The smallest is always on top" },
        body: {
          id: "Di ruang gawat darurat, pasien paling genting dilayani lebih dulu. Petugas tidak perlu mengurutkan seluruh antrean. Ia hanya perlu selalu tahu siapa yang berikutnya.\n\nHeap dibuat untuk itu. Min-heap adalah binary tree yang diisi penuh dari kiri ke kanan, dengan satu aturan: parent tidak lebih besar daripada anaknya. Jadi nilai terkecil selalu ada di root.\n\nHeap tidak terurut seluruhnya. Dua anak dari node yang sama boleh berurutan apa saja. Max-heap sama, hanya aturannya dibalik.",
          en: "In an emergency room, the most urgent patient is treated first. The staff do not need to sort the whole queue. They only need to always know who is next.\n\nA heap is built for that. A min-heap is a binary tree filled from left to right, with one rule: a parent is not larger than its children. So the smallest value is always at the root.\n\nA heap is not fully sorted. The two children of a node can be in any order. A max-heap is the same with the rule flipped.",
        },
      },
      {
        title: { id: "Tree di dalam slice", en: "A tree inside a slice" },
        body: {
          id: "Karena tree-nya penuh dari kiri, ia bisa disimpan di slice tanpa pointer. Untuk index `i`, anak kiri ada di `2 * i + 1`, anak kanan di `2 * i + 2`, dan parent di `(i - 1) / 2`. Pembagian bilangan bulat membuang pecahan.\n\nContoh `[3 6 4 8]`: root 3 punya anak 6 dan 4, lalu 6 punya anak 8.\n\nProgram ini mencetak setiap node beserta parent-nya. Outputnya `6 3`, `4 3`, dan `8 6`.",
          en: "Because the tree is filled from the left, it fits in a slice without pointers. For index `i`, the left child is at `2 * i + 1`, the right child at `2 * i + 2`, and the parent at `(i - 1) / 2`. Integer division drops the fraction.\n\nTake `[3 6 4 8]`: the root 3 has children 6 and 4, and 6 has the child 8.\n\nThis program prints each node with its parent. The output is `6 3`, `4 3`, and `8 6`.",
        },
        code: `package main

import "fmt"

func main() {
	heap := []int{3, 6, 4, 8}
	for i := 1; i < len(heap); i++ {
		parent := (i - 1) / 2
		fmt.Println(heap[i], heap[parent])
	}
}`,
      },
      {
        title: { id: "Push dan pop", en: "Push and pop" },
        body: {
          id: "Push: taruh elemen baru di akhir, lalu selama ia lebih kecil daripada parent, tukar. Ini disebut sift up.\n\nPop: simpan root, pindahkan elemen terakhir ke root, lalu selama ia lebih besar daripada anak terkecilnya, tukar dengan anak itu. Ini sift down.\n\n`append` menambah elemen di akhir slice, dan `heap[i], heap[p] = heap[p], heap[i]` menukar dua elemen. Program memasukkan 2 ke `[3 6 4 8]`. Angka 2 mulai di index 4, naik ke index 1, lalu ke index 0. Hasilnya `[2 3 4 8 6]`. Go punya package `container/heap` untuk pekerjaan ini. Di level ini kamu menulisnya sendiri dulu agar paham cara kerjanya.",
          en: "Push: put the new element at the end, then while it is smaller than its parent, swap. This is called sift up.\n\nPop: save the root, move the last element to the root, then while it is larger than its smallest child, swap with that child. This is sift down.\n\n`append` adds an element at the end of a slice, and `heap[i], heap[p] = heap[p], heap[i]` swaps two elements. The program pushes 2 into `[3 6 4 8]`. The 2 starts at index 4, climbs to index 1, then to index 0. The result is `[2 3 4 8 6]`. Go has the `container/heap` package for this job. At this level you write it yourself first, to understand how it works.",
        },
        code: `package main

import "fmt"

func main() {
	heap := []int{3, 6, 4, 8}
	heap = append(heap, 2)
	i := len(heap) - 1
	for i > 0 {
		p := (i - 1) / 2
		if heap[p] <= heap[i] {
			break
		}
		heap[i], heap[p] = heap[p], heap[i]
		i = p
	}
	fmt.Println(heap)
}`,
      },
      {
        title: { id: "Biaya dan checklist", en: "Cost and checklist" },
        body: {
          id: "Tinggi heap sekitar `log n`, dan push maupun pop hanya berjalan di satu jalur. Keduanya `O(log n)`. Melihat root `O(1)`. Mencari nilai sembarang tetap `O(n)`.\n\nHati-hati membuang elemen pertama sambil menggeser sisanya, misalnya dengan `slices.Delete(h, 0, 1)`. Itu menggeser semua elemen dan biayanya `O(n)`. Karena itu heap memindahkan elemen terakhir ke root, lalu memendekkan slice dengan `h[:len(h)-1]`.\n\nKesalahan umum: menganggap isi heap terurut, salah rumus index, dan saat sift down memilih anak yang lebih besar. Periksa juga apakah anak kanan benar-benar ada, dan tangani heap kosong.",
          en: "The height of a heap is about `log n`, and both push and pop walk only one path. Both are `O(log n)`. Reading the root is `O(1)`. Searching for an arbitrary value is still `O(n)`.\n\nBe careful when you remove the first element and shift the rest, as `slices.Delete(h, 0, 1)` does. It shifts every element and costs `O(n)`. That is why a heap moves the last element to the root and shortens the slice with `h[:len(h)-1]`.\n\nCommon mistakes: assuming the heap is sorted, using the wrong index formulas, and picking the larger child during sift down. Also check that the right child really exists, and handle the empty heap.",
        },
      },
      {
        title: { id: "Coba di kertas", en: "Try it on paper" },
        body: {
          id: "Ambil min-heap `[2 4 3 9]` lalu lakukan pop. Root 2 disimpan, dan 9 pindah ke root sehingga isinya menjadi `[9 4 3]`. Anak terkecil dari 9 adalah 3, jadi keduanya ditukar. Hasil akhirnya `[3 4 9]` dan nilai yang dikembalikan 2.\n\nGambar tree-nya di samping slice. Dengan begitu kamu cepat melihat apakah setiap parent masih tidak lebih besar daripada anaknya.",
          en: "Take the min-heap `[2 4 3 9]` and pop it. The root 2 is saved, and 9 moves to the root, so the contents become `[9 4 3]`. The smallest child of 9 is 3, so the two are swapped. The final contents are `[3 4 9]` and the returned value is 2.\n\nDraw the tree next to the slice. This lets you see quickly whether every parent is still not larger than its children.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-heap-1-property",
      prompt: {
        id: "Min-heap disimpan dalam slice dengan index mulai 0. Anak node i ada di 2i + 1 dan 2i + 2. Jawab kedua pertanyaan.",
        en: "A min-heap is stored in a slice with indexes starting at 0. The children of node i are at 2i + 1 and 2i + 2. Answer both questions.",
      },
      choices: [
        { prompt: { id: "Slice mana yang merupakan min-heap?", en: "Which slice is a min-heap?" }, options: options("[2 7 4 6 9]", "[2 4 3 9 5]", "[3 2 4 5 6]") },
        { prompt: { id: "Index parent dari index 8", en: "Index of the parent of index 8" }, options: options("3", "4", "5") },
      ],
      explanation: {
        id: "Di [2 4 3 9 5] setiap parent tidak lebih besar daripada anaknya, walaupun slice-nya tidak terurut. Parent index i adalah (i - 1) / 2 dengan pembagian bilangan bulat, jadi untuk 8 hasilnya 3.",
        en: "In [2 4 3 9 5] no parent is larger than its children, although the slice is not sorted. The parent of index i is (i - 1) / 2 with integer division, which gives 3 for 8.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-heap-1-sift-up",
      prompt: {
        id: "Angka 2 dimasukkan ke min-heap. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "The number 2 is inserted into a min-heap. Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      explanation: {
        id: "2 mulai di index 5, naik ke index 2, lalu ke root. Setiap tukar hanya melibatkan node dan parent-nya, jadi elemen di cabang lain tidak bergerak.",
        en: "The 2 starts at index 5, climbs to index 2, then to the root. Each swap involves only a node and its parent, so elements on other branches do not move.",
      },
      task: {
        type: "trace",
        code: `package main

func main() {
	heap := []int{3, 6, 5, 9, 7}
	heap = append(heap, 2)
	i := len(heap) - 1
	for i > 0 {
		parent := (i - 1) / 2
		if heap[parent] <= heap[i] {
			break
		}
		heap[i], heap[parent] = heap[parent], heap[i]
		i = parent
	}
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["i", "heap"] },
          { line: 13, visit: 1, variables: ["i", "heap"] },
          { line: 13, visit: 2, variables: ["i", "heap"] },
        ],
      },
    },
    {
      ...base,
      id: "go-heap-1-check",
      prompt: {
        id: "Lengkapi isMinHeap(a) yang mengembalikan true jika slice a memenuhi aturan min-heap: setiap elemen tidak lebih besar daripada anak-anaknya di index 2i + 1 dan 2i + 2. Nilai sama diperbolehkan. Slice boleh kosong atau berisi angka negatif.",
        en: "Complete isMinHeap(a), which returns true when the slice a follows the min-heap rule: no element is larger than its children at indexes 2i + 1 and 2i + 2. Equal values are allowed. The slice may be empty or contain negative numbers.",
      },
      starter: `func isMinHeap(a []int) bool {
	return false
}`,
      solution: `func isMinHeap(a []int) bool {
	for i := 1; i < len(a); i++ {
		if a[(i-1)/2] > a[i] {
			return false
		}
	}
	return true
}`,
      explanation: {
        id: "Lebih mudah memeriksa setiap anak terhadap parent-nya, karena setiap index mulai 1 punya tepat satu parent. Memeriksa apakah slice terurut itu salah: banyak heap yang tidak terurut.",
        en: "It is easiest to check every child against its parent, because each index from 1 has exactly one parent. Checking that the slice is sorted is wrong: many heaps are not sorted.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isMinHeap([]int{2, 5, 3, 8})", expected: "true" },
          { call: "isMinHeap([]int{4, 1, 2})", expected: "false" },
          { call: "isMinHeap([]int{})", expected: "true", hidden: true },
          { call: "isMinHeap([]int{7, 7, 7})", expected: "true", hidden: true },
          { call: "isMinHeap([]int{-5, -2, -4, 0, -1})", expected: "true", hidden: true },
          { call: "isMinHeap([]int{1, 2, 3, 4, 5, 6, 2})", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-heap-1-pop-output",
      prompt: {
        id: `Program ini membuang nilai terkecil dari min-heap. ${popRules.id} Tulis semua output program.`,
        en: `This program removes the smallest value from a min-heap. ${popRules.en} Write everything the program prints.`,
      },
      explanation: {
        id: "Root 2 keluar dan 7 pindah ke root. 7 ditukar dengan 3, lalu dengan 6. Elemen terakhir yang naik ke root bukan elemen terkecil berikutnya, jadi ia harus turun.",
        en: "The root 2 leaves and 7 moves to the root. The 7 swaps with 3, then with 6. The last element that moves to the root is not the next smallest, so it has to sink.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	heap := []int{2, 5, 3, 8, 9, 6, 7}
	fmt.Println(heap[0])
	last := heap[len(heap)-1]
	heap = heap[:len(heap)-1]
	heap[0] = last
	i := 0
	for 2*i+1 < len(heap) {
		child := 2*i + 1
		if child+1 < len(heap) && heap[child+1] < heap[child] {
			child++
		}
		if heap[i] <= heap[child] {
			break
		}
		heap[i], heap[child] = heap[child], heap[i]
		i = child
	}
	fmt.Println(heap)
}`,
      },
    },
    {
      ...base,
      id: "go-heap-1-height",
      prompt: {
        id: "Elemen baru di index n - 1 lebih kecil daripada semua elemen lain, jadi naik sampai root. Hitung hanya pemanggilan fmt.Println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 32, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "A new element at index n - 1 is smaller than all others, so it climbs to the root. Count only the fmt.Println() calls when work(n) is called once. How many are there for n = 32, what is the exact formula, and how does it grow?",
      },
      explanation: {
        id: "Setiap langkah naik satu level, dan index n - 1 berada di level floor(log n). Untuk n = 32 jalurnya 31, 15, 7, 3, 1, jadi 5 pemanggilan. Itu sebabnya push berharga O(log n).",
        en: "Each step climbs one level, and index n - 1 is on level floor(log n). For n = 32 the path is 31, 15, 7, 3, 1, so 5 calls. That is why push costs O(log n).",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	i := n - 1
	for i > 0 {
		fmt.Println(i)
		i = (i - 1) / 2
	}
}`,
        call: "work(n)",
        n: 32,
        formula: "floor(log n)",
        growth: "logarithmic",
      },
    },
    {
      ...base,
      id: "go-heap-1-pop",
      prompt: {
        id: `Lengkapi popMin(heap) untuk min-heap dalam slice, tanpa container/heap. heap adalah pointer ke slice (*[]int), jadi function ini bisa memendekkannya. Function membuang nilai terkecil, memperbaiki heap, lalu mengembalikan nilai itu dan true. ${popRules.id} Untuk heap kosong, kembalikan 0 dan false, dan biarkan slice kosong. popThenShow hanya dipakai oleh test. Package fmt dan slices bisa dipakai tanpa import.`,
        en: `Complete popMin(heap) for a min-heap stored in a slice, without container/heap. heap is a pointer to the slice (*[]int), so the function can shorten it. The function removes the smallest value, repairs the heap, then returns that value and true. ${popRules.en} For an empty heap, return 0 and false, and leave the slice empty. popThenShow is only for the tests. The packages fmt and slices work without an import.`,
      },
      starter: `func popMin(heap *[]int) (int, bool) {
	return 0, false
}

${popHelper}`,
      solution: `func popMin(heap *[]int) (int, bool) {
	h := *heap
	if len(h) == 0 {
		return 0, false
	}
	top := h[0]
	h[0] = h[len(h)-1]
	h = h[:len(h)-1]
	*heap = h
	i := 0
	for 2*i+1 < len(h) {
		child := 2*i + 1
		if child+1 < len(h) && h[child+1] < h[child] {
			child++
		}
		if h[i] <= h[child] {
			break
		}
		h[i], h[child] = h[child], h[i]
		i = child
	}
	return top, true
}

${popHelper}`,
      explanation: {
        id: "Heap kosong perlu ditangani lebih dulu. Jika tidak, simpan root, pindahkan elemen terakhir ke atas, pendekkan slice lewat *heap, lalu turunkan ke anak terkecil. Menukar dengan anak yang lebih besar merusak aturan heap.",
        en: "Handle the empty heap first. Otherwise save the root, move the last element to the top, shorten the slice through *heap, then sink the element toward the smallest child. Swapping with the larger child breaks the heap rule.",
      },
      task: {
        type: "code",
        tests: [
          { call: "popThenShow([]int{1, 3, 2})", expected: '"1 true [2 3]"' },
          { call: "popThenShow([]int{3, 5, 4, 9, 6})", expected: '"3 true [4 5 6 9]"' },
          { call: "popThenShow([]int{})", expected: '"0 false []"', hidden: true },
          { call: "popThenShow([]int{6})", expected: '"6 true []"', hidden: true },
          { call: "popThenShow([]int{-4, 1, 1, 6, 7, 8})", expected: '"-4 true [1 6 1 8 7]"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-heap-1-children",
      prompt: {
        id: "Program ini mencetak anak dari beberapa node. Tulis semua output program.",
        en: "This program prints the children of some nodes. Write everything the program prints.",
      },
      ...varying(
        [1, 5],
        (int) => [int(1, 9), int(3, 6)],
        ([a, d]) => ({
          explanation: {
            id: `Anak index i ada di 2i + 1 dan 2i + 2, asalkan index itu masih di dalam slice. Index 1 punya dua anak, index 2 hanya punya anak di index 5, dan index 3 tidak punya anak. Jadi baris output terakhir berisi ${a + d + 2} dan slice kosong.`,
            en: `The children of index i are at 2i + 1 and 2i + 2, as long as that index is inside the slice. Index 1 has two children, index 2 only has a child at index 5, and index 3 has none. So the last output line holds ${a + d + 2} and an empty slice.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	heap := []int{${a}, ${a + d}, ${a + 1}, ${a + d + 2}, ${a + d + 3}, ${a + 4}}
	for i := 1; i <= 3; i++ {
		kids := []int{}
		for c := 2*i + 1; c <= 2*i+2 && c < len(heap); c++ {
			kids = append(kids, heap[c])
		}
		fmt.Println(heap[i], kids)
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-heap-1-levels",
      prompt: {
        id: "Program ini mencetak heap per level tree, satu baris per level. Tulis semua output program.",
        en: "This program prints a heap level by level, one line per tree level. Write everything the program prints.",
      },
      ...varying(
        [3, 4],
        (int) => [int(1, 20), int(1, 4)],
        ([a, d]) => ({
          explanation: {
            id: `Level berisi 1, 2, lalu 4 node, berurutan di slice. Level terakhir hanya terisi 3 node, karena end dibatasi len(heap). Di level itu ${a + d + 5} ditulis sebelum ${a + 3}, karena heap tidak mengurutkan isi satu level.`,
            en: `The levels hold 1, 2, then 4 nodes, one after another in the slice. The last level has only 3 nodes, because end is capped at len(heap). In that level ${a + d + 5} comes before ${a + 3}, because a heap does not sort a level.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	heap := []int{${a}, ${a + 2}, ${a + 1}, ${a + d + 5}, ${a + 3}, ${a + 4}}
	start, width := 0, 1
	for start < len(heap) {
		end := start + width
		if end > len(heap) {
			end = len(heap)
		}
		fmt.Println(heap[start:end])
		start += width
		width *= 2
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-heap-1-positions",
      prompt: {
        id: "Sebuah min-heap berisi 12 angka berbeda di index 0 sampai 11. Kamu hanya tahu bahwa aturan min-heap dipenuhi. Di mana dua angka ini bisa berada?",
        en: "A min-heap holds 12 different numbers at indexes 0 to 11. You only know that the min-heap rule holds. Where can these two numbers be?",
      },
      choices: [
        {
          prompt: { id: "Angka terbesar", en: "The largest number" },
          options: [
            { id: "Di salah satu index 7 sampai 11", en: "At one of the indexes 7 to 11" },
            { id: "Pasti di index 11", en: "Always at index 11" },
            { id: "Di salah satu index 6 sampai 11", en: "At one of the indexes 6 to 11" },
          ],
        },
        {
          prompt: { id: "Angka terkecil kedua", en: "The second smallest number" },
          options: [
            { id: "Pasti di index 1", en: "Always at index 1" },
            { id: "Di index 1 atau 2", en: "At index 1 or 2" },
            { id: "Di index mana saja selain 0", en: "At any index except 0" },
          ],
        },
      ],
      explanation: {
        id: "Angka terbesar tidak boleh punya anak, jadi ia salah satu leaf. Index 5 masih punya anak di index 11, jadi leaf-nya index 6 sampai 11. Angka terkecil kedua hanya bisa punya root sebagai parent, jadi ia di index 1 atau 2.",
        en: "The largest number cannot have a child, so it is one of the leaves. Index 5 still has a child at index 11, so the leaves are indexes 6 to 11. The second smallest number can only have the root as its parent, so it is at index 1 or 2.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "go-heap-1-skip-branch",
      prompt: {
        id: "Program ini menjumlahkan angka di min-heap yang lebih kecil daripada limit, dan juga menghitung berapa elemen yang dibacanya. Tulis semua output program.",
        en: "This program adds up the numbers in a min-heap that are smaller than limit, and also counts how many elements it reads. Write everything the program prints.",
      },
      ...varying(
        [3, 4, 6],
        (int) => [int(1, 9), int(1, 4), int(2, 6)],
        ([a, g, k]) => {
          const limit = a + k * g;
          const total = k > 3 ? 3 * a + 5 * g : k > 2 ? 2 * a + 2 * g : a;
          const reads = k > 2 ? 5 : 3;
          return {
            explanation: {
              id: `Jika sebuah node tidak lebih kecil daripada ${limit}, semua di bawahnya juga tidak, jadi cabang itu dilewati. ${a + 6 * g} dibaca tetapi kedua anaknya tidak. Jumlahnya: ${total}. Elemen yang dibaca: ${reads} dari 7.`,
              en: `If a node is not smaller than ${limit}, nothing below it is either, so that branch is skipped. ${a + 6 * g} is read but its two children are not. The sum is ${total}. Elements read: ${reads} of 7.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

var heap = []int{${a}, ${a + 6 * g}, ${a + 2 * g}, ${a + 8 * g}, ${a + 9 * g}, ${a + 3 * g}, ${a + 7 * g}}
var reads = 0

func count(i, limit int) int {
	if i >= len(heap) {
		return 0
	}
	reads++
	if heap[i] >= limit {
		return 0
	}
	return heap[i] + count(2*i+1, limit) + count(2*i+2, limit)
}

func main() {
	fmt.Println(count(0, ${limit}))
	fmt.Println(reads)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-heap-1-build",
      prompt: {
        id: "Heap dibangun dari slice kosong dengan memasukkan angka satu per satu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "A heap is built from an empty slice by inserting numbers one at a time. Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      ...varying(
        [4, 3],
        (int) => [int(1, 9), int(1, 4)],
        ([a, g]) => ({
          explanation: {
            id: `Setiap angka baru hanya naik lewat jalur parent-nya sendiri. ${a} naik dua level sampai root. ${a + 6 * g} tetap di index 4 karena parent-nya ${a + 2 * g} lebih kecil, sehingga slice akhirnya tidak terurut.`,
            en: `Each new number only climbs along its own path of parents. ${a} climbs two levels to the root. ${a + 6 * g} stays at index 4 because its parent ${a + 2 * g} is smaller, so the final slice is not sorted.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	heap := []int{}
	pushed := 0
	for _, x := range []int{${a + 2 * g}, ${a + 7 * g}, ${a + 4 * g}, ${a}, ${a + 6 * g}} {
		heap = append(heap, x)
		i := len(heap) - 1
		for i > 0 {
			p := (i - 1) / 2
			if heap[p] <= heap[i] {
				break
			}
			heap[i], heap[p] = heap[p], heap[i]
			i = p
		}
		pushed++
	}
	fmt.Println(pushed)
}`,
            checkpoints: [
              { line: 19, visit: 3, variables: ["heap"] },
              { line: 19, visit: 4, variables: ["heap"] },
              { line: 19, visit: 5, variables: ["heap"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-heap-1-remove-middle",
      prompt: {
        id: "Program ini membuang elemen di index 3, bukan root. Elemen terakhir dipindah ke lubang itu, lalu posisinya diperbaiki. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2].",
        en: "This program removes the element at index 3, not the root. The last element moves into that hole, then its position is repaired. Fill in the variables right after the given line has run. Write a slice like [1 2].",
      },
      ...varying(
        [5, 1],
        (int) => [int(1, 20), int(1, 3)],
        ([a, g]) => ({
          explanation: {
            id: `${a + 3 * g} datang dari cabang kanan ke bawah ${a + 10 * g}. Ia lebih kecil daripada parent barunya, jadi harus naik, bukan turun. Di index 1 parent-nya ${a}, sehingga berhenti. Kalau hanya menjalankan sift down, aturan heap tetap rusak.`,
            en: `${a + 3 * g} comes from the right branch to a place under ${a + 10 * g}. It is smaller than its new parent, so it must move up, not down. At index 1 the parent is ${a}, so it stops. Running only sift down would leave the heap rule broken.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	heap := []int{${a}, ${a + 10 * g}, ${a + g}, ${a + 11 * g}, ${a + 12 * g}, ${a + 2 * g}, ${a + 3 * g}}
	k := 3
	heap[k] = heap[len(heap)-1]
	heap = heap[:len(heap)-1]
	i := k
	for i > 0 {
		p := (i - 1) / 2
		if heap[p] <= heap[i] {
			break
		}
		heap[i], heap[p] = heap[p], heap[i]
		i = p
	}
	fmt.Println(heap)
}`,
            checkpoints: [
              { line: 9, visit: 1, variables: ["heap"] },
              { line: 17, visit: 1, variables: ["i", "heap"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-heap-1-why-last",
      prompt: {
        id: "Sebuah min-heap berisi n angka disimpan dalam slice. Jawab dua pertanyaan ini.",
        en: "A min-heap of n numbers is stored in a slice. Answer these two questions.",
      },
      choices: [
        {
          prompt: {
            id: "Biaya worst case memeriksa apakah suatu angka ada di heap",
            en: "Worst case cost of checking whether some number is in the heap",
          },
          options: options("O(1)", "O(n)", "O(log n)"),
        },
        {
          prompt: { id: "Mengapa pop tidak membuang root dengan heap = heap[1:]?", en: "Why does pop not remove the root with heap = heap[1:]?" },
          options: [
            {
              id: "Karena semua elemen berpindah index, sehingga hubungan parent dan anak rusak",
              en: "Because every element gets a new index, which breaks the parent and child links",
            },
            { id: "Karena heap[1:] membuang elemen terakhir", en: "Because heap[1:] removes the last element" },
            { id: "Karena heap[1:] hanya bisa dipakai pada slice terurut", en: "Because heap[1:] only works on a sorted slice" },
          ],
        },
      ],
      explanation: {
        id: "Aturan heap tidak memberi tahu cabang mana berisi suatu angka, jadi pencarian bisa memeriksa semua elemen. heap[1:] memang murah, tetapi membuat setiap index turun satu, sehingga rumus parent dan anak menunjuk elemen yang salah.",
        en: "The heap rule does not say which branch holds a number, so a search may check every element. heap[1:] is cheap, but every index drops by one, so the parent and child formulas point at the wrong elements.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "go-heap-1-push-max",
      prompt: {
        id: "Lengkapi pushMax(heap, value) untuk max-heap dalam slice, yaitu parent tidak lebih kecil daripada anaknya. Tanpa container/heap. Masukkan value, perbaiki heap, lalu kembalikan slice-nya. Heap boleh kosong, angka boleh negatif, dan angka yang sama dengan parent tidak ditukar.",
        en: "Complete pushMax(heap, value) for a max-heap in a slice, where a parent is not smaller than its children. Do not use container/heap. Insert value, repair the heap, then return the slice. The heap may be empty, numbers may be negative, and a number equal to its parent is not swapped.",
      },
      starter: `func pushMax(heap []int, value int) []int {
	return heap
}`,
      solution: `func pushMax(heap []int, value int) []int {
	heap = append(heap, value)
	i := len(heap) - 1
	for i > 0 {
		p := (i - 1) / 2
		if heap[p] >= heap[i] {
			break
		}
		heap[i], heap[p] = heap[p], heap[i]
		i = p
	}
	return heap
}`,
      explanation: {
        id: "Sift up-nya sama, hanya perbandingannya dibalik: tukar selama node lebih besar daripada parent. Hasil append harus disimpan, karena bisa berupa slice baru.",
        en: "The sift up is the same with the comparison flipped: swap while the node is larger than its parent. The result of append must be stored, because it can be a new slice.",
      },
      task: {
        type: "code",
        tests: [
          { call: "pushMax([]int{8, 4, 6}, 7)", expected: "[]int{8, 7, 6, 4}" },
          { call: "pushMax([]int{5, 3}, 12)", expected: "[]int{12, 3, 5}" },
          { call: "pushMax([]int{}, 4)", expected: "[]int{4}", hidden: true },
          { call: "pushMax([]int{2, 2}, 2)", expected: "[]int{2, 2, 2}", hidden: true },
          { call: "pushMax([]int{-3, -8}, -1)", expected: "[]int{-1, -8, -3}", hidden: true },
          { call: "pushMax([]int{30, 25, 28, 3, 9, 11}, 35)", expected: "[]int{35, 25, 30, 3, 9, 11, 28}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-heap-1-fix-decrease",
      prompt: {
        id: "decreaseAt(heap, i, value) harus mengganti angka di index i pada min-heap dengan value yang lebih kecil atau sama, menaikkannya sampai aturan heap terpenuhi, lalu mengembalikan slice. i selalu index yang ada, dan angka yang sama dengan parent tidak ditukar. Temukan dan perbaiki bug-nya.",
        en: "decreaseAt(heap, i, value) should replace the number at index i of a min-heap with a value that is smaller or equal, move it up until the heap rule holds, then return the slice. i is always an existing index, and a number equal to its parent is not swapped. Find and fix the bug.",
      },
      starter: `func decreaseAt(heap []int, i int, value int) []int {
	heap[i] = value
	for i > 0 {
		p := i / 2
		if heap[p] <= heap[i] {
			break
		}
		heap[i], heap[p] = heap[p], heap[i]
		i = p
	}
	return heap
}`,
      solution: `func decreaseAt(heap []int, i int, value int) []int {
	heap[i] = value
	for i > 0 {
		p := (i - 1) / 2
		if heap[p] <= heap[i] {
			break
		}
		heap[i], heap[p] = heap[p], heap[i]
		i = p
	}
	return heap
}`,
      explanation: {
        id: "Parent index i adalah (i - 1) / 2. Rumus i / 2 kebetulan benar untuk index ganjil, tetapi untuk index genap menunjuk node yang salah, misalnya index 2 menunjuk sibling-nya di index 1.",
        en: "The parent of index i is (i - 1) / 2. The formula i / 2 happens to be right for odd indexes, but for even indexes it points at the wrong node: index 2 points at its sibling at index 1.",
      },
      task: {
        type: "code",
        tests: [
          { call: "decreaseAt([]int{2, 6, 9}, 2, 4)", expected: "[]int{2, 6, 4}" },
          { call: "decreaseAt([]int{3, 5, 7, 9, 8}, 4, 1)", expected: "[]int{1, 3, 7, 9, 5}" },
          { call: "decreaseAt([]int{5}, 0, 2)", expected: "[]int{2}", hidden: true },
          { call: "decreaseAt([]int{1, 4, 2}, 1, 0)", expected: "[]int{0, 1, 2}", hidden: true },
          { call: "decreaseAt([]int{3, 8, 5}, 2, 3)", expected: "[]int{3, 8, 3}", hidden: true },
          { call: "decreaseAt([]int{-2, 0, 4, 3, 5, 9, 8}, 6, -5)", expected: "[]int{-5, 0, -2, 3, 5, 9, 4}", hidden: true },
        ],
      },
    },
  ],
};
